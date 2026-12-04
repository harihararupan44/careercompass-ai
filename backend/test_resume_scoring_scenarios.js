/**
 * CareerCompass AI - Test Suite: Resume Intelligence & Job Match Scoring Scenarios
 * Validates all 6 mandatory scenarios and constraints specified in Master Prompt:
 * 1. Junior candidate with Java, C, DSA, OOP, DBMS, MySQL, Git, basic HTML/CSS/JS + projects vs Junior Full Stack JD
 * 2. Experienced MERN candidate with React, Node, Express, MongoDB, REST APIs, Docker, AWS vs Full Stack JD
 * 3. Java backend candidate vs Java backend JD
 * 4. Unrelated candidate (Executive Chef) vs Full Stack JD
 * 5. Two different resumes compared with the same JD (differential scoring)
 * 6. Same resume compared with two substantially different JDs
 * Monotonicity: Adding demonstrated skill increases score, removing decreases
 * Determinism: Same inputs yield exact identical results
 * Transparent breakdown: 5-pillar mathematical model & evidence rationales
 */

const assert = require('assert');
const matchingEngine = require('./services/matchingEngine');

const runScenarioTests = () => {
  console.log('================================================================');
  console.log('CAREERCOMPASS AI — RESUME SCORING & INTELLIGENCE AUDIT SUITE');
  console.log('================================================================\n');

  let passed = 0;
  let failed = 0;

  const testPass = (name, detail = '') => {
    passed++;
    console.log(`  ✅ [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  };

  const testFail = (name, error) => {
    failed++;
    console.error(`  ❌ [FAIL] ${name} — ${error.message || error}`);
  };

  // =========================================================================
  // SCENARIO 1: JUNIOR CS CANDIDATE VS JUNIOR FULL STACK JD
  // =========================================================================
  console.log('--- SCENARIO 1: JUNIOR CANDIDATE VS JUNIOR FULL STACK JD ---');
  let res1 = null;
  const juniorResume = {
    title: 'Junior Candidate Resume',
    summary: 'Motivated Computer Science graduate with strong foundation in DSA, OOP, and web development.',
    skills: ['Java', 'C', 'DSA', 'OOP', 'DBMS', 'MySQL', 'Git', 'GitHub', 'HTML', 'CSS', 'JavaScript'],
    experience: [],
    projects: [
      {
        title: 'Full Stack Student Portal',
        description: 'Built a responsive web application using HTML, CSS, JavaScript, MySQL, and Java backend to manage course enrollments.',
        technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Java'],
        githubUrl: 'https://github.com/candidate/student-portal'
      },
      {
        title: 'Algorithm Visualizer',
        description: 'Implemented interactive visualizer for sorting and graph algorithms in Java and JavaScript with Git version control.',
        technologies: ['Java', 'JavaScript', 'DSA', 'Git']
      }
    ],
    education: [
      {
        degree: 'B.Tech in Computer Science and Engineering',
        institution: 'State University',
        startYear: '2022',
        endYear: '2026'
      }
    ]
  };

  const juniorFullStackJd = {
    title: 'Junior Full Stack Software Engineer',
    description: `
      Job Title: Junior Full Stack Software Engineer (0-2 years experience)
      About the Role:
      We are seeking a Junior Full Stack Software Engineer to build and scale user-facing web applications.
      Requirements:
      - JavaScript, HTML, CSS
      - React
      - Node.js, Express.js
      - MongoDB, MySQL, REST APIs
      - Git version control
      - Core understanding of Data Structures & Algorithms (DSA) and OOP
      - Bachelor's degree in Computer Science or related engineering field (completed or ongoing)
      Preferred:
      - Docker
      - AWS
      - TypeScript
    `
  };

  try {
    res1 = matchingEngine.calculateJobMatch(juniorResume, juniorFullStackJd);
    assert(res1.matchScore >= 68 && res1.matchScore <= 76, `Score must be accurate and non-inflated (68-76%), got: ${res1.matchScore}%`);
    assert.strictEqual(res1.targetRole, 'Junior Full Stack Software Engineer');
    assert(res1.directMatches.some(d => d.skill === 'JAVASCRIPT'), 'JavaScript must be direct match');
    assert(res1.directMatches.some(d => d.skill === 'HTML'), 'HTML must be direct match');
    assert(res1.directMatches.some(d => d.skill === 'CSS'), 'CSS must be direct match');
    assert(res1.directMatches.some(d => d.skill === 'GIT'), 'Git must be direct match');
    assert(res1.directMatches.some(d => d.skill === 'MYSQL'), 'MySQL must be direct match');
    assert(res1.partialMatches.some(p => p.skill === 'REACT'), 'React must be partial match via JS/HTML/CSS');
    assert(res1.partialMatches.some(p => p.skill === 'NODE.JS'), 'Node.js must be partial match via Java OOP backend');
    assert(res1.categoryBreakdown.projectEvidence.score >= 15, 'Project evidence must score >= 15 for 2 documented projects');
    assert(res1.categoryBreakdown.csFoundations.score >= 12, 'CS foundations must score >= 12');
    assert(res1.categoryBreakdown.educationExperience.score === 10, 'Education & experience must be 100% satisfied for junior candidate');
    assert(res1.recommendations.length >= 3 && res1.recommendations.length <= 5, 'Must provide 3 to 5 learning recommendations');

    testPass('Scenario 1: Junior CS Candidate vs Junior Full Stack JD',
      `Score: ${res1.matchScore}% | Direct Matches: ${res1.directMatches.length} | Partial: ${res1.partialMatches.length} | Projects: ${res1.categoryBreakdown.projectEvidence.score}/20 | CS Foundations: ${res1.categoryBreakdown.csFoundations.score}/15`);
  } catch (err) {
    testFail('Scenario 1: Junior CS Candidate vs Junior Full Stack JD', err);
  }

  // =========================================================================
  // SCENARIO 2: EXPERIENCED MERN CANDIDATE VS FULL STACK JD
  // =========================================================================
  console.log('\n--- SCENARIO 2: EXPERIENCED MERN CANDIDATE VS FULL STACK JD ---');
  let res2 = null;
  const mernResume = {
    title: 'Full Stack MERN Engineer Resume',
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Docker', 'AWS', 'Git'],
    experience: [
      {
        role: 'Full Stack Developer',
        company: 'Tech Solutions Inc',
        description: 'Engineered high-throughput web applications using React, Node.js, Express, and MongoDB. Deployed on AWS with Docker.'
      }
    ],
    projects: [
      {
        title: 'E-Commerce Microservices',
        description: 'Architected scalable e-commerce store with React frontend, Express REST APIs, MongoDB cluster, Dockerized on AWS ECS.',
        technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker', 'REST APIs']
      }
    ],
    education: [{ degree: 'B.S. in Computer Science', institution: 'Tech University' }]
  };

  try {
    res2 = matchingEngine.calculateJobMatch(mernResume, juniorFullStackJd);
    assert(res2.matchScore >= 85, `Experienced MERN resume should score >= 85%, got: ${res2.matchScore}%`);
    assert(res2.directMatches.some(d => d.skill === 'REACT'), 'React directly matched');
    assert(res2.directMatches.some(d => d.skill === 'NODE.JS'), 'Node.js directly matched');
    assert(res2.directMatches.some(d => d.skill === 'MONGODB'), 'MongoDB directly matched');

    testPass('Scenario 2: Experienced MERN Candidate vs Full Stack JD',
      `Score: ${res2.matchScore}% | Direct: ${res2.directMatches.length} | Required Skills: ${res2.categoryBreakdown.requiredSkills.score}/45`);
  } catch (err) {
    testFail('Scenario 2: Experienced MERN Candidate vs Full Stack JD', err);
  }

  // =========================================================================
  // SCENARIO 3: JAVA BACKEND CANDIDATE VS JAVA BACKEND JD
  // =========================================================================
  console.log('\n--- SCENARIO 3: JAVA BACKEND CANDIDATE VS JAVA BACKEND JD ---');
  let res3 = null;
  const javaBackendResume = {
    title: 'Java Backend Engineer',
    skills: ['Java', 'Spring Boot', 'PostgreSQL', 'Microservices', 'REST APIs', 'Docker', 'Kafka', 'Git'],
    experience: [
      {
        role: 'Java Backend Developer',
        company: 'Fintech Corp',
        description: 'Built distributed banking microservices using Java, Spring Boot, PostgreSQL, Kafka, and Docker.'
      }
    ],
    projects: [
      {
        title: 'Payment Gateway Integration',
        description: 'Designed secure payment orchestration service using Spring Boot, Hibernate, PostgreSQL, and REST APIs.',
        technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs']
      }
    ],
    education: [{ degree: 'Bachelor of Computer Science', institution: 'Engineering College' }]
  };

  const javaBackendJd = {
    title: 'Java Backend Engineer',
    description: `
      Requirements:
      - Java, Spring Boot
      - PostgreSQL, SQL
      - REST APIs, Microservices
      - Docker, Git
      - Strong Computer Science fundamentals, OOP, DSA
      Preferred:
      - Kafka
      - AWS
    `
  };

  try {
    res3 = matchingEngine.calculateJobMatch(javaBackendResume, javaBackendJd);
    assert(res3.matchScore >= 80, `Java Backend resume against Java JD should score >= 80%, got: ${res3.matchScore}%`);
    assert(res3.directMatches.some(d => d.skill === 'JAVA'), 'Java directly matched');
    assert(res3.directMatches.some(d => d.skill === 'SPRING BOOT'), 'Spring Boot directly matched');

    testPass('Scenario 3: Java Backend Candidate vs Java Backend JD',
      `Score: ${res3.matchScore}% | Direct: ${res3.directMatches.length} | Required: ${res3.categoryBreakdown.requiredSkills.score}/45`);
  } catch (err) {
    testFail('Scenario 3: Java Backend Candidate vs Java Backend JD', err);
  }

  // =========================================================================
  // SCENARIO 4: UNRELATED CANDIDATE (EXECUTIVE CHEF) VS SWE JD
  // =========================================================================
  console.log('\n--- SCENARIO 4: UNRELATED RESUME (EXECUTIVE CHEF) VS SWE JD ---');
  let res4 = null;
  const chefResume = {
    title: 'Executive Chef Resume',
    skills: ['Menu Design', 'Food Safety', 'Kitchen Management', 'Inventory Control', 'Pastry'],
    experience: [
      {
        role: 'Head Chef',
        company: 'Grand Gourmet Bistro',
        description: 'Managed kitchen brigade of 14 cooks, created seasonal tasting menus, and maintained health inspections.'
      }
    ],
    projects: [],
    education: [{ degree: 'Culinary Arts Diploma', institution: 'Culinary Academy' }]
  };

  try {
    res4 = matchingEngine.calculateJobMatch(chefResume, juniorFullStackJd);
    assert(res4.matchScore <= 15, `Chef resume against SWE JD should score <= 15%, got: ${res4.matchScore}%`);
    assert.strictEqual(res4.directMatches.length, 0, 'No software engineering skills should be matched');

    testPass('Scenario 4: Unrelated Resume vs SWE JD',
      `Score: ${res4.matchScore}% (No hallucinated engineering qualifications)`);
  } catch (err) {
    testFail('Scenario 4: Unrelated Resume vs SWE JD', err);
  }

  // =========================================================================
  // SCENARIO 5: TWO DIFFERENT RESUMES VS SAME JD (DIFFERENTIAL SCORING)
  // =========================================================================
  console.log('\n--- SCENARIO 5: TWO DIFFERENT RESUMES VS SAME JD ---');
  try {
    assert(res2.matchScore > res1.matchScore, 'Experienced MERN resume should score higher than Junior CS candidate');
    assert(res1.matchScore > res4.matchScore, 'Junior CS candidate should score substantially higher than Chef resume');
    const diffMernJunior = res2.matchScore - res1.matchScore;
    const diffJuniorChef = res1.matchScore - res4.matchScore;

    testPass('Scenario 5: Differential Scoring on Same JD',
      `MERN (${res2.matchScore}%) > Junior CS (${res1.matchScore}%, +${diffMernJunior}%) > Chef (${res4.matchScore}%, +${diffJuniorChef}%)`);
  } catch (err) {
    testFail('Scenario 5: Differential Scoring on Same JD', err);
  }

  // =========================================================================
  // SCENARIO 6: SAME RESUME VS TWO DIFFERENT JDS
  // =========================================================================
  console.log('\n--- SCENARIO 6: SAME RESUME VS TWO DIFFERENT JDS ---');
  try {
    const embeddedJd = {
      title: 'Embedded Systems Engineer',
      description: `
        Requirements:
        - ARM Cortex-M, STM32 microcontrollers
        - FreeRTOS, Bare-metal firmware
        - Embedded C, C++
        - UART, SPI, I2C, CAN protocols
        - Logic analyzer, Oscilloscope
      `
    };
    const res6 = matchingEngine.calculateJobMatch(juniorResume, embeddedJd);
    const domainDiff = res1.matchScore - res6.matchScore;
    assert(domainDiff >= 35, `Web-focused resume should score much higher on Web JD than Embedded JD (diff: ${domainDiff}%)`);

    testPass('Scenario 6: Same Resume vs Two Different JDs',
      `Web Full Stack JD: ${res1.matchScore}% vs Embedded Systems JD: ${res6.matchScore}% (Domain divergence: ${domainDiff}%)`);
  } catch (err) {
    testFail('Scenario 6: Same Resume vs Two Different JDs', err);
  }

  // =========================================================================
  // MONOTONICITY & DETERMINISM CHECKS
  // =========================================================================
  console.log('\n--- MONOTONICITY & DETERMINISM AUDIT ---');
  try {
    // 1. Adding demonstrated skill React strictly increases score
    const enrichedJunior = JSON.parse(JSON.stringify(juniorResume));
    enrichedJunior.skills.push('React');
    enrichedJunior.projects[0].technologies.push('React');
    enrichedJunior.projects[0].description += ' Built interactive UI components with React.';
    const resPlus = matchingEngine.calculateJobMatch(enrichedJunior, juniorFullStackJd);
    assert(resPlus.matchScore > res1.matchScore, `Adding React must strictly increase score: ${res1.matchScore}% -> ${resPlus.matchScore}%`);

    // 2. Removing critical skill Git strictly decreases score
    const reducedJunior = JSON.parse(JSON.stringify(juniorResume));
    reducedJunior.skills = reducedJunior.skills.filter(s => s !== 'Git' && s !== 'GitHub');
    reducedJunior.projects[1].technologies = reducedJunior.projects[1].technologies.filter(t => t !== 'Git');
    reducedJunior.projects[1].description = 'Implemented interactive visualizer for sorting and graph algorithms in Java and JavaScript.';
    const resMinus = matchingEngine.calculateJobMatch(reducedJunior, juniorFullStackJd);
    assert(resMinus.matchScore < res1.matchScore, `Removing Git must strictly decrease score: ${res1.matchScore}% -> ${resMinus.matchScore}%`);

    // 3. Determinism
    const runA = matchingEngine.calculateJobMatch(juniorResume, juniorFullStackJd);
    const runB = matchingEngine.calculateJobMatch(juniorResume, juniorFullStackJd);
    assert.strictEqual(runA.matchScore, runB.matchScore, 'Deterministic scoring: runs must match exactly');
    assert.deepStrictEqual(runA.scoreBreakdown, runB.scoreBreakdown, 'Score breakdowns must be identical');

    // 4. Guards
    const emptyMatch = matchingEngine.calculateJobMatch({}, juniorFullStackJd);
    assert.strictEqual(emptyMatch.matchScore, 0, 'Empty resume must score 0%');

    const lessonPlanMatch = matchingEngine.calculateJobMatch({ documentType: 'lesson_plan' }, juniorFullStackJd);
    assert.strictEqual(lessonPlanMatch.matchScore, 0, 'Lesson plan must score 0%');

    testPass('Monotonicity, Determinism & Guard Boundaries',
      `+React (+${resPlus.matchScore - res1.matchScore}%) | -Git (-${res1.matchScore - resMinus.matchScore}%) | Determinism: Exact | Guards: Verified`);
  } catch (err) {
    testFail('Monotonicity, Determinism & Guard Boundaries', err);
  }

  console.log('\n================================================================');
  console.log(`TEST SUMMARY: ${passed + failed} SCENARIOS RUN | ${passed} PASSED | ${failed} FAILED`);
  console.log('================================================================');

  if (failed > 0) process.exit(1);
};

runScenarioTests();
