/**
 * CareerCompass AI - Strict Job Description Validator
 * Ensures job description input is genuine, meaningful, and contains sufficient
 * technical/role requirements before matching analysis can proceed.
 */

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

const USER_FACING_ERROR_MESSAGE = 'Invalid Job Description. Please enter a valid job description containing meaningful role requirements.';

/**
 * Validate a job description string strictly
 * @param {string} input
 * @returns {{ isValid: boolean, message: string|null, reason: string|null }}
 */
function validateJobDescription(input) {
  if (!input || typeof input !== 'string') {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description is empty or missing.'
    };
  }

  const clean = input.trim();
  if (clean.length < 35) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description is too short (minimum 35 characters required).'
    };
  }

  // 1. Only numbers, symbols, spaces
  if (/^[\s\d\W_]+$/.test(clean)) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains only numbers, symbols, or whitespace.'
    };
  }

  // 2. Letters count and ratio
  const letters = clean.match(/[a-zA-Z]/g) || [];
  if (letters.length < 25) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains insufficient alphabetic text.'
    };
  }

  if (letters.length / clean.length < 0.35) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains an excessive ratio of non-alphabetic symbols.'
    };
  }

  // 3. Dominant repeated character check (e.g. "aaaaaaaa", "xxxxxxx")
  const cleanLetters = clean.toLowerCase().replace(/[^a-z]/g, '');
  const charFreq = {};
  for (const c of cleanLetters) {
    charFreq[c] = (charFreq[c] || 0) + 1;
    if (charFreq[c] / cleanLetters.length > 0.30 && cleanLetters.length > 15) {
      return {
        isValid: false,
        message: USER_FACING_ERROR_MESSAGE,
        reason: 'Job description contains excessive repeated characters.'
      };
    }
  }

  // Check repeated letter streaks of same letter 5+ times (e.g. aaaaaaa, xxxxxxx)
  if (/([a-zA-Z])\1{4,}/i.test(clean)) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains meaningless character streaks.'
    };
  }

  // 4. Word-level analysis
  const words = clean.toLowerCase().match(/[a-zA-Z]{2,}/g) || [];
  if (words.length < 6) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains too few words (minimum 6 words required).'
    };
  }

  // 5. Check for gibberish words (long sequences without vowels or unnatural consonant clusters)
  let gibberishWords = 0;
  for (const w of words) {
    if (w.length >= 6 && !/[aeiouy]/.test(w)) gibberishWords++;
    if (/[bcdfghjklmnpqrstvwxyz]{6,}/i.test(w)) gibberishWords++;
    if (w.length > 25) gibberishWords++;
  }
  if (gibberishWords > 0 && gibberishWords / words.length > 0.15) {
    return {
      isValid: false,
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description contains excessive gibberish or unreadable words.'
    };
  }

  // 6. Check for job indicators and technical skills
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
      message: USER_FACING_ERROR_MESSAGE,
      reason: 'Job description does not contain meaningful job role, responsibilities, or qualification requirements.'
    };
  }

  return { isValid: true, message: null, reason: null };
}

module.exports = {
  validateJobDescription,
  USER_FACING_ERROR_MESSAGE
};
