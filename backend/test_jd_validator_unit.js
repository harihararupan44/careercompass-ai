const COMMON_JOB_WORDS = new Set([
  'engineer', 'developer', 'designer', 'architect', 'analyst', 'manager', 'lead', 'scientist', 'consultant',
  'intern', 'fresher', 'associate', 'specialist', 'administrator', 'programmer', 'technician', 'officer',
  'responsibilities', 'requirements', 'qualifications', 'experience', 'skills', 'duties', 'role', 'position',
  'degree', 'bachelor', 'bachelors', 'master', 'masters', 'phd', 'diploma', 'candidate', 'proficiency',
  'proficient', 'knowledge', 'hands-on', 'familiarity', 'competency', 'salary', 'benefits', 'job',
  'team', 'project', 'projects', 'software', 'hardware', 'full-time', 'part-time', 'contract', 'remote',
  'hybrid', 'on-site', 'onsite', 'company', 'organization', 'work', 'working', 'collaborate', 'deliver',
  'maintain', 'build', 'create', 'design', 'develop', 'implement', 'deploy', 'testing', 'tests', 'debug',
  'scalable', 'architecture', 'application', 'applications', 'system', 'systems', 'platform', 'services'
]);

const TECH_KEYWORDS = new Set([
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'c', 'go', 'golang', 'rust', 'ruby', 'php', 'swift',
  'react', 'angular', 'vue', 'next.js', 'node', 'node.js', 'express', 'django', 'flask', 'fastapi', 'spring',
  'html', 'css', 'tailwind', 'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'nosql', 'git', 'github',
  'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'ci/cd', 'linux', 'rest', 'api', 'graphql', 'dsa', 'oop'
]);

function validateJobDescription(input) {
  if (!input || typeof input !== 'string') {
    return { isValid: false, reason: 'Job description is empty or missing.' };
  }
  const clean = input.trim();
  if (clean.length < 35) {
    return { isValid: false, reason: 'Job description is too short (minimum 35 characters required).' };
  }
  if (/^[\s\d\W_]+$/.test(clean)) {
    return { isValid: false, reason: 'Job description contains only numbers, symbols, or whitespace.' };
  }
  const letters = clean.match(/[a-zA-Z]/g) || [];
  if (letters.length < 25) {
    return { isValid: false, reason: 'Job description contains insufficient alphabetic text.' };
  }
  if (letters.length / clean.length < 0.35) {
    return { isValid: false, reason: 'Job description contains an excessive ratio of non-alphabetic symbols.' };
  }

  // Dominant repeated character
  const cleanLetters = clean.toLowerCase().replace(/[^a-z]/g, '');
  const charFreq = {};
  for (const c of cleanLetters) {
    charFreq[c] = (charFreq[c] || 0) + 1;
    if (charFreq[c] / cleanLetters.length > 0.30 && cleanLetters.length > 15) {
      return { isValid: false, reason: 'Job description contains excessive repeated characters.' };
    }
  }

  // Check repeated character streaks of same letter 5+ times (e.g. aaaaaaa, xxxxxxx)
  if (/([a-zA-Z])\1{4,}/i.test(clean)) {
    return { isValid: false, reason: 'Job description contains meaningless character streaks.' };
  }

  const words = clean.toLowerCase().match(/[a-zA-Z]{2,}/g) || [];
  if (words.length < 6) {
    return { isValid: false, reason: 'Job description contains too few words (minimum 6 words required).' };
  }

  // Check for gibberish words
  let gibberishWords = 0;
  for (const w of words) {
    if (w.length >= 6 && !/[aeiouy]/.test(w)) gibberishWords++;
    if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(w)) gibberishWords++;
    if (w.length > 25) gibberishWords++;
  }
  if (gibberishWords > 0 && gibberishWords / words.length > 0.15) {
    return { isValid: false, reason: 'Job description contains excessive gibberish or unreadable words.' };
  }

  // Check job indicators and tech skills
  let jobWordMatches = 0;
  let techMatches = 0;
  for (const w of words) {
    if (COMMON_JOB_WORDS.has(w)) jobWordMatches++;
    if (TECH_KEYWORDS.has(w)) techMatches++;
  }

  const hasExplicitStructure = /\b(requirements?|qualifications?|responsibilities?|role|job description|about the job|what you will do|who you are|must have|preferred qualifications?)\b/i.test(clean);

  const isJobSufficient = (
    (hasExplicitStructure && (jobWordMatches >= 2 || techMatches >= 1)) ||
    (jobWordMatches >= 3) ||
    (techMatches >= 2 && jobWordMatches >= 1)
  );

  if (!isJobSufficient) {
    return {
      isValid: false,
      reason: 'Job description does not contain meaningful job role, responsibilities, or qualification requirements.'
    };
  }

  return { isValid: true, reason: null };
}

const testCases = [
  { input: 'jwsbd;fnesgfnosdvgnosd', shouldBeValid: false },
  { input: 'asdfghjkl', shouldBeValid: false },
  { input: '123456789', shouldBeValid: false },
  { input: '!!!!!!!!!', shouldBeValid: false },
  { input: 'hello world', shouldBeValid: false },
  { input: 'aaaaaaa', shouldBeValid: false },
  { input: '1234567890123456789012345678901234567890', shouldBeValid: false },
  { input: '!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!', shouldBeValid: false },
  { input: 'hello world hello world hello world hello world', shouldBeValid: false },
  { input: 'the quick brown fox jumps over the lazy dog and runs away', shouldBeValid: false },
  { input: 'qwertyuiop asdfghjkl zxcvbnm qwertyuiop asdfghjkl', shouldBeValid: false },
  { input: 'We are seeking a Software Engineer with experience in React and Node.js. Requirements include building web applications and collaborating with agile teams.', shouldBeValid: true },
  { input: 'Junior Frontend Developer needed. Qualifications: Proficiency in HTML, CSS, JavaScript. Responsibilities: Create UI components and fix bugs.', shouldBeValid: true },
  { input: 'Data Analyst position. Required: SQL, Python, Excel, dashboard creation. 1-2 years experience required.', shouldBeValid: true }
];

let failed = 0;
testCases.forEach((tc, idx) => {
  const res = validateJobDescription(tc.input);
  const ok = res.isValid === tc.shouldBeValid;
  if (!ok) {
    console.error(`FAIL Case ${idx}: expected ${tc.shouldBeValid}, got ${res.isValid} (${res.reason}) for: "${tc.input}"`);
    failed++;
  } else {
    console.log(`PASS Case ${idx}: ${tc.shouldBeValid ? 'VALID' : 'REJECTED: ' + res.reason}`);
  }
});

console.log(`\nTests finished: ${testCases.length - failed}/${testCases.length} passed.`);
if (failed > 0) process.exit(1);
