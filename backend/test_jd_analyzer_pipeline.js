/**
 * CareerCompass AI - Comprehensive JD Analyzer & Matcher Regression Test Suite
 * Covers Tests A through H as specified in prompt.
 */

const axios = require('axios');
const assert = require('assert');

const API_BASE = 'http://localhost:5000/api';

const runTests = async () => {
  console.log('================================================================');
  console.log('CAREERCOMPASS AI — JD ANALYZER & MATCHER REGRESSION TEST SUITE');
  console.log('================================================================\n');

  let testsPassed = 0;
  let testsFailed = 0;

  const pass = (name, detail = '') => {
    testsPassed++;
    console.log(`  ✅ [PASS] ${name}${detail ? ' — ' + detail : ''}`);
  };

  const fail = (name, error) => {
    testsFailed++;
    console.error(`  ❌ [FAIL] ${name} — ${error.message || error}`);
  };

  // 1. Setup two test accounts (User A and User B) for complete isolation testing
  const timestamp = Date.now();
  const userAData = {
    name: 'Alex FullStack',
    email: `alex_fs_${timestamp}@test.com`,
    password: 'Password123!'
  };

  const userBData = {
    name: 'Blake Embedded',
    email: `blake_emb_${timestamp}@test.com`,
    password: 'Password123!'
  };

  let tokenA = null;
  let tokenB = null;
  let clientA = null;
  let clientB = null;
  let userAId = null;

  try {
    const regARes = await axios.post(`${API_BASE}/auth/register`, userAData);
    tokenA = regARes.data.token;
    userAId = regARes.data.user?._id || regARes.data.user?.id;
    clientA = axios.create({
      baseURL: API_BASE,
      headers: { Authorization: `Bearer ${tokenA}` }
    });

    const regBRes = await axios.post(`${API_BASE}/auth/register`, userBData);
    tokenB = regBRes.data.token;
    clientB = axios.create({
      baseURL: API_BASE,
      headers: { Authorization: `Bearer ${tokenB}` }
    });
  } catch (e) {
    console.error('Registration failed:', e.response?.data || e.message);
    process.exit(1);
  }

  // Common Profile/Resume for User A (Full Stack Profile)
  const fullStackProfileData = {
    title: 'Alex FullStack - Senior Web Engineer',
    fileName: 'Alex_SWE_Resume.pdf',
    summary: 'Experienced Full Stack Engineer with expertise in modern TypeScript, React, Node.js, and microservices.',
    skills: [
      'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js',
      'Express.js', 'FastAPI', 'PostgreSQL', 'MongoDB', 'Redis', 'Docker',
      'AWS', 'GitHub Actions', 'GraphQL', 'REST APIs'
    ],
    experience: [
      {
        role: 'Full Stack Engineer',
        company: 'Cloud Scale Inc',
        description: 'Architected Node.js and React web platform using PostgreSQL and Redis caching. Deployed with Docker on AWS.'
      }
    ],
    projects: [
      {
        title: 'Microservices E-Commerce Platform',
        description: 'Built with React, Express.js, PostgreSQL, and GraphQL handling high concurrent user traffic.'
      }
    ],
    education: [
      {
        institution: 'Tech Institute',
        degree: 'B.S. in Computer Science',
        fieldOfStudy: 'Computer Science'
      }
    ]
  };

  let resumeAId = null;
  try {
    const resA = await clientA.post('/resumes', fullStackProfileData);
    resumeAId = resA.data.resume?._id || resA.data.resume?.id;
  } catch (e) {
    console.error('Could not create User A resume:', e.message);
  }

  // Embedded Systems Resume for User B
  const embeddedResumeData = {
    title: 'Blake Embedded - Firmware Engineer',
    fileName: 'Blake_Embedded_Resume.pdf',
    summary: 'Embedded systems engineer specializing in ARM Cortex-M microcontrollers, FreeRTOS, and device driver development.',
    skills: [
      'C', 'C++', 'ARM Cortex-M', 'STM32', 'FreeRTOS', 'UART', 'SPI',
      'I2C', 'CAN', 'JTAG/SWD', 'Device Drivers', 'Bare-Metal Firmware',
      'Microcontrollers', 'Embedded C', 'Oscilloscope'
    ],
    experience: [
      {
        role: 'Embedded Systems Engineer',
        company: 'Robotics Dynamics',
        description: 'Developed bare-metal firmware and FreeRTOS tasks for STM32 microcontrollers. Implemented CAN and SPI drivers.'
      }
    ],
    projects: [
      {
        title: 'Autonomous Drone Flight Controller',
        description: 'Engineered real-time flight telemetry on ARM Cortex-M using UART, I2C sensor bus, and JTAG debugging.'
      }
    ],
    education: [
      {
        institution: 'State Poly',
        degree: 'B.S. in Electrical Engineering'
      }
    ]
  };

  let resumeBId = null;
  try {
    const resB = await clientB.post('/resumes', embeddedResumeData);
    resumeBId = resB.data.resume?._id || resB.data.resume?.id;
  } catch (e) {
    console.error('Could not create User B resume:', e.message);
  }

  const fullStackJd = {
    title: 'Junior Full Stack Engineer',
    company: 'Fintech Solutions',
    description: `
      We are seeking a Junior Full Stack Engineer to join our core product team.
      Requirements:
      - Hands-on experience with React, TypeScript, and Node.js.
      - Strong foundation in REST APIs, PostgreSQL, and MongoDB.
      - Experience with Docker, AWS, and Git workflow.
      Preferred:
      - Familiarity with Redis, GraphQL, and CI/CD pipelines.
      Responsibilities:
      - Build interactive responsive user interfaces.
      - Design scalable backend microservices.
    `
  };

  const embeddedJd = {
    title: 'Embedded Systems Engineer',
    company: 'Avionics IoT Corp',
    description: `
      Job Title: Embedded Systems Engineer
      We are looking for an Embedded Systems Engineer to design flight control hardware modules.
      Requirements:
      - Strong proficiency in C and Embedded C for microcontrollers.
      - In-depth hands-on experience with ARM Cortex-M and STM32 architecture.
      - Real-time operating systems experience with FreeRTOS.
      - Hardware protocol development: UART, SPI, I2C, CAN bus.
      - Device drivers and bare-metal firmware development.
      - Board bring-up and JTAG/SWD debugging with oscilloscopes.
      Preferred:
      - DSP filtering and BLE wireless integration.
    `
  };

  // =========================================================================
  // TEST A: STRONG MATCH
  // =========================================================================
  console.log('--- TEST A: STRONG MATCH ---');
  let strongMatchResult = null;
  try {
    const res = await clientA.post('/ai/job/match', {
      resumeId: resumeAId,
      jobData: fullStackJd
    });
    strongMatchResult = res.data.data;
    assert.strictEqual(res.status, 200);
    assert(strongMatchResult.matchScore >= 75, `Strong candidate must score >= 75%, got: ${strongMatchResult.matchScore}%`);
    assert(strongMatchResult.matchedSkills.length >= 5, `Must match at least 5 skills, got: ${strongMatchResult.matchedSkills.length}`);
    assert(strongMatchResult.matchedSkills.includes('REACT'), 'Must detect REACT match');
    assert(strongMatchResult.matchedSkills.includes('NODE.JS'), 'Must detect NODE.JS match');
    assert(strongMatchResult.missingRequiredSkills.length <= 2, 'Should have few missing required skills');
    assert.strictEqual(strongMatchResult.targetRole, 'Junior Full Stack Engineer');
    assert(strongMatchResult.scoreBreakdown.technicalSkillCoverage >= 70, 'Technical skill coverage must be high');
    pass('Test A: Strong Match', `Score: ${strongMatchResult.matchScore}% | Target Role: ${strongMatchResult.targetRole} | Matched: ${strongMatchResult.matchedSkills.length} skills`);
  } catch (e) {
    fail('Test A: Strong Match', e);
  }

  // =========================================================================
  // TEST B: WEAK MATCH (SAME PROFILE VS EMBEDDED JD)
  // =========================================================================
  console.log('\n--- TEST B: WEAK MATCH (SAME PROFILE VS EMBEDDED SYSTEMS JD) ---');
  let weakMatchResult = null;
  try {
    const res = await clientA.post('/ai/job/match', {
      resumeId: resumeAId,
      jobData: embeddedJd
    });
    weakMatchResult = res.data.data;
    assert.strictEqual(res.status, 200);
    assert(weakMatchResult.matchScore <= 20, `Unrelated candidate must score <= 20%, got: ${weakMatchResult.matchScore}%`);
    assert.strictEqual(weakMatchResult.matchedSkills.length, 0, `Candidate with web skills must match 0 embedded skills, got: ${weakMatchResult.matchedSkills.length}`);
    assert.strictEqual(weakMatchResult.targetRole, 'Embedded Systems Engineer', `Must infer target role as Embedded Systems Engineer, got: ${weakMatchResult.targetRole}`);
    assert(weakMatchResult.missingRequiredSkills.includes('ARM CORTEX-M'), 'Must report ARM CORTEX-M as missing');
    assert(weakMatchResult.missingRequiredSkills.includes('STM32'), 'Must report STM32 as missing');
    assert(weakMatchResult.missingRequiredSkills.includes('FREERTOS'), 'Must report FREERTOS as missing');
    pass('Test B: Weak Match', `Score: ${weakMatchResult.matchScore}% | Inferred Role: ${weakMatchResult.targetRole} | Missing: ${weakMatchResult.missingRequiredSkills.length} embedded requirements`);
  } catch (e) {
    fail('Test B: Weak Match', e);
  }

  // =========================================================================
  // TEST C: CHANGE ONLY THE JD
  // =========================================================================
  console.log('\n--- TEST C: CHANGE ONLY THE JD ---');
  try {
    assert(strongMatchResult && weakMatchResult, 'Previous tests must have run');
    const scoreDiff = strongMatchResult.matchScore - weakMatchResult.matchScore;
    assert(scoreDiff >= 55, `Score must adjust dynamically when JD changes (diff: ${scoreDiff}%)`);
    assert.notStrictEqual(strongMatchResult.targetRole, weakMatchResult.targetRole, 'Target role must update based on current JD');
    assert.notStrictEqual(strongMatchResult.matchedSkills.length, weakMatchResult.matchedSkills.length, 'Matched skills must differ');
    pass('Test C: Dynamic JD Update', `Target role successfully updated: "${strongMatchResult.targetRole}" -> "${weakMatchResult.targetRole}" (Score: ${strongMatchResult.matchScore}% -> ${weakMatchResult.matchScore}%)`);
  } catch (e) {
    fail('Test C: Dynamic JD Update', e);
  }

  // =========================================================================
  // TEST D: CHANGE THE RESUME
  // =========================================================================
  console.log('\n--- TEST D: CHANGE THE RESUME ---');
  try {
    // Keep JD unchanged as Embedded JD, but test with User B's Embedded Resume
    const res = await clientB.post('/ai/job/match', {
      resumeId: resumeBId,
      jobData: embeddedJd
    });
    const embeddedMatch = res.data.data;
    assert.strictEqual(res.status, 200);
    assert(embeddedMatch.matchScore >= 75, `Embedded resume against Embedded JD must score >= 75%, got: ${embeddedMatch.matchScore}%`);
    assert(embeddedMatch.matchedSkills.includes('STM32'), 'Must match STM32');
    assert(embeddedMatch.matchedSkills.includes('FREERTOS'), 'Must match FREERTOS');
    assert(embeddedMatch.matchedSkills.includes('ARM CORTEX-M'), 'Must match ARM CORTEX-M');
    pass('Test D: Resume Switching', `Embedded Resume scored ${embeddedMatch.matchScore}% against Embedded JD (vs ${weakMatchResult.matchScore}% for Web Resume)`);
  } catch (e) {
    fail('Test D: Resume Switching', e);
  }

  // =========================================================================
  // TEST E: DIFFERENT USERS / CROSS-USER ISOLATION
  // =========================================================================
  console.log('\n--- TEST E: DIFFERENT USERS & DATA ISOLATION ---');
  try {
    // User B attempts to analyze using User A's resumeId
    let crossAccessBlocked = false;
    try {
      await clientB.post('/ai/job/match', {
        resumeId: resumeAId,
        jobData: fullStackJd
      });
    } catch (err) {
      crossAccessBlocked = err.response?.status === 404 || err.response?.status === 403;
    }
    assert(crossAccessBlocked, 'User B must be forbidden from accessing User A resume');
    pass('Test E: User Isolation', 'Cross-user resume access safely blocked with HTTP 404/403 barrier');
  } catch (e) {
    fail('Test E: User Isolation', e);
  }

  // =========================================================================
  // TEST F: REPEATABILITY & DETERMINISM
  // =========================================================================
  console.log('\n--- TEST F: REPEATABILITY & DETERMINISM ---');
  try {
    const [run1, run2] = await Promise.all([
      clientA.post('/ai/job/match', { resumeId: resumeAId, jobData: fullStackJd }),
      clientA.post('/ai/job/match', { resumeId: resumeAId, jobData: fullStackJd })
    ]);

    const score1 = run1.data.data.matchScore;
    const score2 = run2.data.data.matchScore;
    assert.strictEqual(score1, score2, `Scores must be identical: Run 1 (${score1}%) === Run 2 (${score2}%)`);
    assert.deepStrictEqual(run1.data.data.matchedSkills, run2.data.data.matchedSkills, 'Matched skills must be identical');
    pass('Test F: Determinism & Repeatability', `Run 1 (${score1}%) === Run 2 (${score2}%) without random fluctuations`);
  } catch (e) {
    fail('Test F: Determinism & Repeatability', e);
  }

  // =========================================================================
  // TEST G: INVALID INPUT & SERVICE FAILURE
  // =========================================================================
  console.log('\n--- TEST G: INVALID INPUT & SERVICE FAILURE ---');
  try {
    // 1. Empty JD
    let emptyJdBlocked = false;
    try {
      await clientA.post('/ai/job/match', {
        resumeId: resumeAId,
        jobData: { title: 'Engineer', description: '' }
      });
    } catch (err) {
      emptyJdBlocked = err.response?.status === 400;
    }
    assert(emptyJdBlocked, 'Empty JD must be rejected with HTTP 400');

    // 2. Short / Irrelevant JD
    let shortJdBlocked = false;
    try {
      await clientA.post('/ai/job/match', {
        resumeId: resumeAId,
        jobData: { title: 'Engineer', description: 'Too short' }
      });
    } catch (err) {
      shortJdBlocked = err.response?.status === 400;
    }
    assert(shortJdBlocked, 'Short JD (< 20 chars) must be rejected with HTTP 400');

    pass('Test G: Input Validation & Error Handling', 'Empty and insufficient JDs correctly rejected with actionable HTTP 400 responses');
  } catch (e) {
    fail('Test G: Input Validation & Error Handling', e);
  }

  // =========================================================================
  // TEST H: PERSISTENCE & HISTORY RETRIEVAL
  // =========================================================================
  console.log('\n--- TEST H: PERSISTENCE & HISTORY RETRIEVAL ---');
  try {
    const histRes = await clientA.get('/ai/job/history');
    assert.strictEqual(histRes.status, 200);
    assert(Array.isArray(histRes.data.data), 'History response must be an array');
    assert(histRes.data.data.length >= 2, `User A should have recorded history, found: ${histRes.data.data.length}`);

    const latest = histRes.data.data[0];
    assert(latest.analysisId, 'Saved analysis must have an analysisId');
    assert.strictEqual(latest.user.toString(), userAId.toString(), 'History record must belong to authenticated User A');

    // Fetch individual analysis by ID
    const singleRes = await clientA.get(`/ai/job/history/${latest.analysisId}`);
    assert.strictEqual(singleRes.status, 200);
    assert.strictEqual(singleRes.data.data.matchScore, latest.matchScore);

    // Cross-user history isolation (User B cannot read User A's history record)
    let historyLeakBlocked = false;
    try {
      await clientB.get(`/ai/job/history/${latest.analysisId}`);
    } catch (err) {
      historyLeakBlocked = err.response?.status === 404;
    }
    assert(historyLeakBlocked, 'User B must not be able to access User A analysis history');

    pass('Test H: Analysis Persistence & Isolation', `Successfully retrieved ${histRes.data.data.length} saved analyses for User A with cross-user barrier`);
  } catch (e) {
    fail('Test H: Analysis Persistence & Isolation', e);
  }

  console.log('\n================================================================');
  console.log(`TEST SUMMARY: ${testsPassed + testsFailed} TESTS RUN | ${testsPassed} PASSED | ${testsFailed} FAILED`);
  console.log('================================================================\n');

  if (testsFailed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
};

runTests();
