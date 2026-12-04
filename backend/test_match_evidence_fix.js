/**
 * CareerCompass AI - Test Suite: Match Evidence & Non-Zero Score Verification
 * Verifies that candidate skills matching a valid Job Description properly yield proportional non-zero fit scores,
 * eliminating false 0% collapsed matches while preserving strict 0% guards for completely unrelated candidates and invalid JDs.
 */

const assert = require('assert');
const { calculateJobMatch, extractRequirementsFromJd, normalizeSkill } = require('./services/matchingEngine');
const { validateJobDescription, USER_FACING_ERROR_MESSAGE } = require('./utils/jdValidator');

console.log('================================================================');
console.log('CAREERCOMPASS AI — MATCH EVIDENCE & NON-ZERO VERIFICATION SUITE');
console.log('================================================================\n');

let passed = 0;
let failed = 0;

function testPass(name, detail = '') {
  passed++;
  console.log(`  ✅ [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
}

function testFail(name, error) {
  failed++;
  console.error(`  ❌ [FAIL] ${name} — ${error.message || error}`);
}

// -----------------------------------------------------------------------------
// TEST 1: Common Technical Aliases in JD vs Resume (Node, Express, Postgres)
// -----------------------------------------------------------------------------
try {
  const jd = {
    title: 'Full Stack Engineer',
    description: 'Requirements: 1+ year experience building scalable web applications with Node, Express, and Postgres.'
  };
  const candidate = {
    title: 'Web Developer Profile',
    skills: ['Node', 'Express', 'Postgres']
  };

  const res = calculateJobMatch(candidate, jd);

  assert(res.matchScore >= 35, `Score must be >= 35% for matching stack, got: ${res.matchScore}%`);
  assert(res.matchedSkills.includes('NODE.JS'), 'Must recognize Node as NODE.JS');
  assert(res.matchedSkills.includes('EXPRESS.JS'), 'Must recognize Express as EXPRESS.JS');
  assert(res.matchedSkills.includes('POSTGRESQL'), 'Must recognize Postgres as POSTGRESQL');
  assert.strictEqual(res.matchedSkills.length, 3, 'Must match all 3 core skills');

  testPass('Test 1: Technical Aliases (Node, Express, Postgres)', `Score: ${res.matchScore}% | Matched: ${res.matchedSkills.join(', ')}`);
} catch (err) {
  testFail('Test 1: Technical Aliases (Node, Express, Postgres)', err);
}

// -----------------------------------------------------------------------------
// TEST 2: Preferred Section Skills Promotion (React, Node.js, Python, SQL)
// -----------------------------------------------------------------------------
try {
  const jd = {
    title: 'Full Stack Developer',
    description: 'Preferred skills: React, Node.js, Python, and SQL for our development stack.'
  };
  const candidate = {
    title: 'Software Developer',
    skills: ['React', 'Node.js', 'Python', 'SQL']
  };

  const res = calculateJobMatch(candidate, jd);

  assert(res.matchScore >= 30, `Score must be >= 30% for matching preferred skills, got: ${res.matchScore}%`);
  assert(res.matchedSkills.length >= 4, `Must match all 4 skills, got: ${res.matchedSkills.length}`);
  assert(res.categoryBreakdown.requiredSkills.score > 0, 'Required skills pillar must receive positive score');

  testPass('Test 2: Preferred Section Skills Promotion', `Score: ${res.matchScore}% | Matched: ${res.matchedSkills.join(', ')}`);
} catch (err) {
  testFail('Test 2: Preferred Section Skills Promotion', err);
}

// -----------------------------------------------------------------------------
// TEST 3: Modern QA & Testing Tools (Postman, Jest, Cypress, Selenium)
// -----------------------------------------------------------------------------
try {
  const jd = {
    title: 'QA Automation Engineer',
    description: 'Requirements: Comprehensive automated testing experience using Postman, Jest, Cypress, and Selenium.'
  };
  const candidate = {
    title: 'QA Tester',
    skills: ['Postman', 'Jest', 'Cypress', 'Selenium']
  };

  const res = calculateJobMatch(candidate, jd);

  assert(res.matchScore >= 35, `Score must be >= 35% for QA tools match, got: ${res.matchScore}%`);
  assert(res.matchedSkills.includes('POSTMAN'), 'Must match Postman');
  assert(res.matchedSkills.includes('JEST'), 'Must match Jest');
  assert(res.matchedSkills.includes('CYPRESS'), 'Must match Cypress');
  assert(res.matchedSkills.includes('SELENIUM'), 'Must match Selenium');

  testPass('Test 3: Testing Tools (Postman, Jest, Cypress, Selenium)', `Score: ${res.matchScore}% | Matched: ${res.matchedSkills.join(', ')}`);
} catch (err) {
  testFail('Test 3: Testing Tools (Postman, Jest, Cypress, Selenium)', err);
}

// -----------------------------------------------------------------------------
// TEST 4: Profile Skills Without Prior Job Experience (Junior / Student)
// -----------------------------------------------------------------------------
try {
  const jd = {
    title: 'Junior Web Developer',
    description: `Looking for a Junior Web Developer.
      Requirements:
      - JavaScript, React, Node.js, Express, MongoDB.
      - Bachelor's degree in Computer Science or Software Engineering.`
  };
  const candidate = {
    title: 'CS Graduate Profile',
    skills: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB'],
    education: [{ degree: 'B.Tech', fieldOfStudy: 'Computer Science' }],
    experience: [],
    projects: []
  };

  const res = calculateJobMatch(candidate, jd);

  assert(res.matchScore >= 45, `Fresher with CS degree and matching skills must score >= 45%, got: ${res.matchScore}%`);
  assert(res.categoryBreakdown.requiredSkills.score >= 35, 'Required skills score must be >= 35');
  assert(res.categoryBreakdown.educationQualifications.score === 10, 'Education score must be 10');

  testPass('Test 4: Fresher with Matching Skills & CS Degree', `Score: ${res.matchScore}% | Required: ${res.categoryBreakdown.requiredSkills.score}/45 | Edu: ${res.categoryBreakdown.educationQualifications.score}/10`);
} catch (err) {
  testFail('Test 4: Fresher with Matching Skills & CS Degree', err);
}

// -----------------------------------------------------------------------------
// TEST 5: Completely Unrelated Profile (Chef vs SWE JD) strictly returns 0%
// -----------------------------------------------------------------------------
try {
  const jd = {
    title: 'Senior Python Distributed Systems Engineer',
    description: `We are looking for a Senior Python Distributed Systems Engineer.
      Responsibilities:
      - Design microservices with Python, FastAPI, and gRPC.
      - Architect distributed caching systems with Redis and PostgreSQL.
      Requirements:
      - Bachelor's degree in Computer Science.
      - 5+ years experience with Python, Docker, Kubernetes, and PostgreSQL.`
  };
  const chefCandidate = {
    title: 'Executive Chef Resume',
    summary: 'Experienced Culinary Chef specializing in French cuisine, restaurant kitchen management, food preparation, and banquet planning.',
    skills: ['Culinary Arts', 'Pastry', 'Menu Planning', 'Kitchen Management', 'Food Safety', 'Knife Skills', 'Inventory'],
    experience: [{ role: 'Executive Chef', company: 'Le Petit Bistro', description: 'Managed kitchen brigade of 15 cooks.' }],
    projects: [{ title: 'Artisanal Bread Fermentation Project', description: 'Developed sourdough fermentation schedule.' }],
    education: [{ degree: 'Diploma in Culinary Arts', field: 'Gastronomy', institution: 'Culinary Academy' }]
  };

  const res = calculateJobMatch(chefCandidate, jd);

  assert.strictEqual(res.matchScore, 0, `Unrelated profile must return exactly 0%, got: ${res.matchScore}%`);
  assert.strictEqual(res.matchedSkills.length, 0, 'Must have 0 matched skills');
  assert.strictEqual(res.categoryBreakdown.requiredSkills.score, 0, 'Required skills score must be 0');

  testPass('Test 5: Unrelated Candidate (Chef vs SWE) strictly returns 0%', `Score: ${res.matchScore}% (Zero-match guard verified)`);
} catch (err) {
  testFail('Test 5: Unrelated Candidate (Chef vs SWE) strictly returns 0%', err);
}

// -----------------------------------------------------------------------------
// TEST 6: Invalid Gibberish Job Description rejected with exact message
// -----------------------------------------------------------------------------
try {
  const invalidJds = [
    'jwsbd;fnesgfnosdvgnosd',
    'asdfghjkl',
    '123456789',
    '!!!!!!!!!',
    'hello world'
  ];

  for (const text of invalidJds) {
    const val = validateJobDescription(text);
    assert.strictEqual(val.isValid, false, `Must reject "${text}"`);
    assert.strictEqual(val.message, USER_FACING_ERROR_MESSAGE, `Must return exact user-facing error message for "${text}"`);

    const matchRes = calculateJobMatch({ skills: ['JavaScript', 'React'] }, { description: text });
    assert.strictEqual(matchRes.isJdValid, false, 'calculateJobMatch must flag isJdValid: false');
    assert.strictEqual(matchRes.matchScore, 0, 'calculateJobMatch must set score to 0%');
  }

  testPass('Test 6: Invalid & Gibberish JD Rejection', `All ${invalidJds.length} invalid samples rejected with 0% score and exact message`);
} catch (err) {
  testFail('Test 6: Invalid & Gibberish JD Rejection', err);
}

// -----------------------------------------------------------------------------
// TEST 7: Determinism & Monotonicity
// -----------------------------------------------------------------------------
try {
  const baseJd = {
    title: 'Full Stack Engineer',
    description: 'Requirements: JavaScript, React, Node.js, Express, MongoDB, Git. Preferred: Docker, AWS.'
  };
  const baseCandidate = {
    skills: ['JavaScript', 'React', 'Node.js']
  };
  const expandedCandidate = {
    skills: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git']
  };

  const score1a = calculateJobMatch(baseCandidate, baseJd).matchScore;
  const score1b = calculateJobMatch(baseCandidate, baseJd).matchScore;
  const score2 = calculateJobMatch(expandedCandidate, baseJd).matchScore;

  assert.strictEqual(score1a, score1b, `Identical runs must produce identical scores: ${score1a} === ${score1b}`);
  assert(score2 > score1a, `Adding demonstrated matching skills must increase score: ${score2}% > ${score1a}%`);

  testPass('Test 7: Determinism & Monotonicity', `Determinism: Exact (${score1a}% === ${score1b}%) | Monotonicity: +Skills (+${score2 - score1a}%)`);
} catch (err) {
  testFail('Test 7: Determinism & Monotonicity', err);
}

// -----------------------------------------------------------------------------
// SUMMARY
// -----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`TEST SUMMARY: ${passed + failed} TESTS RUN | ${passed} PASSED | ${failed} FAILED`);
console.log('================================================================\n');

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
