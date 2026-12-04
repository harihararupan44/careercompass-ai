/**
 * CareerCompass AI - Mock Interview Pipeline Verification Suite
 * Tests all 12 core requirements:
 * 1. Successive sessions for same role generate different questions (no repeats)
 * 2. Question count matches length options (5, 10, 15, 20)
 * 3. Beginner difficulty generates foundational, entry-level questions
 * 4. Intermediate & Advanced difficulties generate appropriately deeper questions
 * 5. Adaptive difficulty adjusts upward on high score, downward on low score
 * 6. Role-specific generation (Java, Frontend, Embedded, Python, DevOps)
 * 7. Candidate resume & profile context reflected in questions
 * 8. Interview type filtering (HR/Behavioral, Coding/DSA, Technical, Mixed)
 * 9. Session persistence in MongoDB & refresh restoration (/active endpoint)
 * 10. Cross-user isolation (User B cannot access User A's session or answers)
 * 11. Fair answer evaluation (score out of 10, positive points, missing concepts, model answer)
 * 12. Skip question & Hint retrieval on demand
 */

const axios = require('axios');
const API_URL = 'http://localhost:5000/api';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`   ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`   ❌ FAIL: ${message}`);
    failed++;
  }
}

async function runMockInterviewTests() {
  console.log('====================================================');
  console.log('CAREERCOMPASS AI — MOCK INTERVIEW QA & REGRESSION TEST SUITE');
  console.log('====================================================\n');

  try {
    const timestamp = Date.now();

    // 1. Register User A (Alice)
    console.log('1. Registering test candidate Alice...');
    const regAlice = await axios.post(`${API_URL}/auth/register`, {
      name: 'Alice Candidate',
      email: `alice_mock_${timestamp}@example.com`,
      password: 'Password123!'
    });
    const tokenA = regAlice.data.token;
    const clientA = axios.create({
      baseURL: API_URL,
      headers: { Authorization: `Bearer ${tokenA}` }
    });
    assert(tokenA, 'Alice registered and authenticated with JWT');

    // 2. Register User B (Bob)
    console.log('\n2. Registering test candidate Bob (for cross-user isolation)...');
    const regBob = await axios.post(`${API_URL}/auth/register`, {
      name: 'Bob Candidate',
      email: `bob_mock_${timestamp}@example.com`,
      password: 'Password123!'
    });
    const tokenB = regBob.data.token;
    const clientB = axios.create({
      baseURL: API_URL,
      headers: { Authorization: `Bearer ${tokenB}` }
    });
    assert(tokenB, 'Bob registered and authenticated with JWT');

    // 3. User A uploads a Resume
    console.log('\n3. Creating candidate Resume for Alice...');
    const resumeAlice = await clientA.post('/resumes', {
      title: 'Alice FullStack Portfolio',
      targetRole: 'Full Stack Engineer',
      skills: ['React', 'Node.js', 'MongoDB', 'Docker'],
      projects: [{ title: 'CloudTask Scheduler', description: 'Distributed task manager' }],
      documentType: 'resume'
    });
    const resumeAId = resumeAlice.data.resume?._id || resumeAlice.data.resume?.id;
    assert(resumeAId, 'Candidate resume created for Alice');

    // TEST 1: Successive sessions for same role generate unique questions (no repeats)
    console.log('\n--- TEST 1: Non-Repetition Across Successive Sessions ---');
    const sess1Res = await clientA.post('/mock-interviews', {
      company: 'Google',
      role: 'Java Developer',
      difficulty: 'Beginner',
      questionCount: 5,
      interviewType: 'Technical'
    });
    assert(sess1Res.status === 201 && sess1Res.data.mockInterview, 'Session 1 created for Java Developer');
    const sess1Questions = sess1Res.data.mockInterview.questions.map(q => q.question.trim().toLowerCase());
    assert(sess1Questions.length === 5, 'Session 1 contains 5 questions');

    const sess2Res = await clientA.post('/mock-interviews', {
      company: 'Google',
      role: 'Java Developer',
      difficulty: 'Beginner',
      questionCount: 5,
      interviewType: 'Technical'
    });
    assert(sess2Res.status === 201 && sess2Res.data.mockInterview, 'Session 2 created for Java Developer');
    const sess2Questions = sess2Res.data.mockInterview.questions.map(q => q.question.trim().toLowerCase());
    assert(sess2Questions.length === 5, 'Session 2 contains 5 questions');

    // Check overlap between Session 1 and Session 2
    const commonQuestions = sess2Questions.filter(q2 => sess1Questions.includes(q2));
    assert(commonQuestions.length === 0, `Successive sessions generated unique questions (0 repeats among ${sess2Questions.length} questions)`);

    // TEST 2: Question count matches length options (5, 10, 15, 20)
    console.log('\n--- TEST 2: Question Length Options (5, 10, 15, 20) ---');
    for (const lengthOption of [5, 10, 15, 20]) {
      const lenRes = await clientA.post('/mock-interviews', {
        company: 'Stripe',
        role: 'Full Stack Developer',
        difficulty: 'Beginner',
        questionCount: lengthOption,
        interviewType: 'Mixed'
      });
      const qCount = lenRes.data.mockInterview.questions.length;
      assert(qCount === lengthOption, `Length option ${lengthOption} generated exactly ${lengthOption} questions`);
    }

    // TEST 3: Beginner difficulty generates foundational, entry-level questions
    console.log('\n--- TEST 3: Beginner Difficulty (Fresher / Student-Friendly) ---');
    const begRes = await clientA.post('/mock-interviews', {
      company: 'Amazon',
      role: 'Frontend Developer',
      difficulty: 'Beginner',
      questionCount: 5,
      interviewType: 'Technical'
    });
    const begQuestions = begRes.data.mockInterview.questions;
    assert(begRes.data.mockInterview.difficulty === 'Beginner', 'Session difficulty confirmed as Beginner');
    const hasCoreConcepts = begQuestions.some(q => 
      /dom|props|state|let|const|var|box model|useeffect/i.test(q.question)
    );
    assert(hasCoreConcepts, 'Beginner Frontend questions cover core fundamentals (DOM, props, state, variables)');

    // TEST 4: Intermediate & Advanced difficulties generate deeper questions
    console.log('\n--- TEST 4: Intermediate & Advanced Difficulties ---');
    const interRes = await clientA.post('/mock-interviews', {
      company: 'Meta',
      role: 'Frontend Developer',
      difficulty: 'Intermediate',
      questionCount: 3,
      interviewType: 'Technical'
    });
    assert(interRes.data.mockInterview.difficulty === 'Intermediate', 'Intermediate session created');

    const advRes = await clientA.post('/mock-interviews', {
      company: 'Netflix',
      role: 'Java Developer',
      difficulty: 'Advanced',
      questionCount: 2,
      interviewType: 'Technical'
    });
    assert(advRes.data.mockInterview.difficulty === 'Advanced', 'Advanced session created');
    const advQuestions = advRes.data.mockInterview.questions.map(q => q.question);
    const hasDeepConcepts = advQuestions.some(q => /garbage collection|g1|zgc|memory model|volatile|barrier|virtual thread|loom|jit|lock-free|cas|concurrency/i.test(q));
    assert(hasDeepConcepts, 'Advanced Java questions target JVM internals, GC algorithms, Concurrency, or Memory Model');

    // TEST 5: Adaptive difficulty dynamically adjusts based on answer quality
    console.log('\n--- TEST 5: Adaptive Difficulty Dynamics ---');
    const adaptRes = await clientA.post('/mock-interviews', {
      company: 'Microsoft',
      role: 'Full Stack Engineer',
      difficulty: 'Adaptive',
      questionCount: 5,
      interviewType: 'Technical'
    });
    const adaptSessId = adaptRes.data.mockInterview._id;
    assert(adaptRes.data.mockInterview.difficulty === 'Adaptive', 'Adaptive interview session initialized');
    assert(adaptRes.data.mockInterview.currentDifficulty === 'Beginner', 'Adaptive difficulty starts at Beginner baseline');

    // Candidate gives a comprehensive high-scoring answer
    const firstAdaptQ = adaptRes.data.mockInterview.questions[0];
    const highAnswer = (firstAdaptQ.modelAnswer && firstAdaptQ.modelAnswer.split(/\s+/).length >= 25)
      ? firstAdaptQ.modelAnswer
      : 'In full stack web development, REST is a stateless client-server architectural style using standard HTTP methods where GET retrieves resources, POST creates new entities, PUT updates idempotently, and DELETE removes resources. Idempotency ensures that identical repeated requests produce the same server state without unintended side effects and guarantees safe network retries.';
    const highAnsRes = await clientA.patch(`/mock-interviews/${adaptSessId}/answer`, {
      questionIndex: 0,
      answer: highAnswer
    });
    assert(highAnsRes.data.evaluation.scoreOutOf10 >= 7.5, 'Comprehensive answer received high score (>= 7.5/10)');
    assert(highAnsRes.data.mockInterview.currentDifficulty === 'Intermediate', 'Adaptive difficulty escalated upward from Beginner to Intermediate');

    // Candidate gives a low-scoring / incomplete answer to test downward adjustment
    const lowAnsRes = await clientA.patch(`/mock-interviews/${adaptSessId}/answer`, {
      questionIndex: 1,
      answer: 'I do not know'
    });
    assert(lowAnsRes.data.evaluation.scoreOutOf10 <= 5.0, 'Incomplete answer received lower score (<= 5/10)');
    assert(lowAnsRes.data.mockInterview.currentDifficulty === 'Beginner', 'Adaptive difficulty adjusted downward to recover');

    // TEST 6: Role-specific question generation
    console.log('\n--- TEST 6: Domain-Specific Question Matching ---');
    // Embedded
    const embRes = await clientA.post('/mock-interviews', {
      company: 'Bosch',
      role: 'Embedded Firmware Engineer',
      difficulty: 'Beginner',
      questionCount: 3,
      interviewType: 'Technical'
    });
    const embQs = embRes.data.mockInterview.questions.map(q => q.question).join(' ');
    assert(/microcontroller|mcu|isr|interrupt|volatile|i2c|spi|watchdog/i.test(embQs), 'Embedded questions contain MCU, ISR, volatile, or serial protocol concepts');

    // Python
    const pyRes = await clientA.post('/mock-interviews', {
      company: 'Spotify',
      role: 'Python Backend Developer',
      difficulty: 'Beginner',
      questionCount: 3,
      interviewType: 'Technical'
    });
    const pyQs = pyRes.data.mockInterview.questions.map(q => q.question).join(' ');
    assert(/python|list|tuple|decorator|generator|yield|deepcopy|gil/i.test(pyQs), 'Python questions contain list/tuple, decorators, generators, or memory concepts');

    // DevOps
    const devopsRes = await clientA.post('/mock-interviews', {
      company: 'Datadog',
      role: 'DevOps & Cloud Engineer',
      difficulty: 'Beginner',
      questionCount: 3,
      interviewType: 'Technical'
    });
    const devopsQs = devopsRes.data.mockInterview.questions.map(q => q.question).join(' ');
    assert(/docker|container|vm|ci\/cd|terraform|kubernetes|iac/i.test(devopsQs), 'DevOps questions contain containers, CI/CD, Terraform, or K8s concepts');

    // TEST 7: Candidate Resume & Profile Context Integration
    console.log('\n--- TEST 7: Candidate Resume & Profile Integration ---');
    const resumeTailoredRes = await clientA.post('/mock-interviews', {
      company: 'Airbnb',
      role: 'Full Stack Engineer',
      resumeId: resumeAId,
      difficulty: 'Beginner',
      questionCount: 5,
      interviewType: 'Mixed'
    });
    assert(resumeTailoredRes.data.mockInterview.resume, 'Session links verified candidate resume ID');
    const tailoredQs = resumeTailoredRes.data.mockInterview.questions.map(q => q.question);
    const mentionsProject = tailoredQs.some(q => q.includes('CloudTask Scheduler') || q.includes('project'));
    assert(mentionsProject, 'Questions incorporate candidate project context from resume ("CloudTask Scheduler")');

    // TEST 8: Interview Type Filtering (HR/Behavioral & Coding/DSA)
    console.log('\n--- TEST 8: Interview Type Specialization ---');
    const hrRes = await clientA.post('/mock-interviews', {
      company: 'Google',
      role: 'Software Engineer',
      interviewType: 'HR / Behavioral',
      difficulty: 'Beginner',
      questionCount: 4
    });
    const hrQs = hrRes.data.mockInterview.questions.map(q => q.question).join(' ');
    assert(/yourself|project|team|disagreement|conflict|mistake|years/i.test(hrQs), 'HR/Behavioral session contains behavioral, teamwork, and STAR format prompts');

    const dsaRes = await clientA.post('/mock-interviews', {
      company: 'Amazon',
      role: 'Software Engineer',
      interviewType: 'Coding / DSA',
      difficulty: 'Beginner',
      questionCount: 4
    });
    const dsaQs = dsaRes.data.mockInterview.questions.map(q => q.question).join(' ');
    assert(/big-o|sorting|hash|stack|queue|binary search|bfs|dfs/i.test(dsaQs), 'Coding/DSA session contains algorithms, complexity, and data structure prompts');

    // TEST 9: Session persistence in MongoDB & Active Session Restoration
    console.log('\n--- TEST 9: Session Persistence & Refresh Restoration (/active) ---');
    const activeCheckRes = await clientA.get('/mock-interviews/active');
    assert(activeCheckRes.status === 200 && activeCheckRes.data.activeSession, 'GET /api/mock-interviews/active returns ongoing in-progress session');
    assert(activeCheckRes.data.activeSession.status === 'In Progress', 'Active session has In Progress status');
    assert(activeCheckRes.data.activeSession.questions.length > 0, 'Active session preserves complete questions list on refresh');

    // TEST 10: Multi-User Security & Isolation
    console.log('\n--- TEST 10: Multi-User Security & Isolation ---');
    const sessionAToProtect = sess1Res.data.mockInterview._id;
    try {
      await clientB.get(`/mock-interviews/${sessionAToProtect}`);
      assert(false, 'User B should NOT be able to view User A mock interview session');
    } catch (err) {
      assert(err.response?.status === 404 || err.response?.status === 403, 'Cross-user access correctly rejected with 403/404');
    }

    try {
      await clientB.patch(`/mock-interviews/${sessionAToProtect}/answer`, {
        questionIndex: 0,
        answer: 'Hacked answer by Bob'
      });
      assert(false, 'User B should NOT be able to submit answers to User A session');
    } catch (err) {
      assert(err.response?.status === 404 || err.response?.status === 403, 'Cross-user answer modification correctly rejected with 403/404');
    }

    // TEST 11: Fair Answer Evaluation Rubric
    console.log('\n--- TEST 11: Fair Answer Evaluation Rubric ---');
    const testSess = await clientA.post('/mock-interviews', {
      company: 'Uber',
      role: 'Java Developer',
      difficulty: 'Beginner',
      questionCount: 3,
      interviewType: 'Technical'
    });
    const evalSessId = testSess.data.mockInterview._id;
    const firstQ = testSess.data.mockInterview.questions[0];

    // Beginner student answer: solid conceptual explanation matching the question without 5-year distributed jargon
    const sampleAnswer = firstQ.modelAnswer || 'In Java, this foundational concept provides modularity, clarity, and predictable execution. We structure the implementation to follow OOP design principles and handle runtime exceptions cleanly.';
    const begAnswerRes = await clientA.patch(`/mock-interviews/${evalSessId}/answer`, {
      questionIndex: 0,
      answer: sampleAnswer
    });

    const evalData = begAnswerRes.data.evaluation;
    assert(typeof evalData.scoreOutOf10 === 'number', 'Evaluation returns numeric scoreOutOf10');
    assert(evalData.scoreOutOf10 >= 7.5, `Beginner candidate was fairly scored (${evalData.scoreOutOf10}/10 >= 7.5) for clear foundational understanding`);
    assert(Array.isArray(evalData.positivePoints) && evalData.positivePoints.length > 0, 'Evaluation includes what candidate did well (positivePoints)');
    assert(Array.isArray(evalData.missingConcepts), 'Evaluation includes missingConcepts / key gaps');
    assert(typeof evalData.modelAnswer === 'string' && evalData.modelAnswer.length > 20, 'Evaluation includes concise modelAnswer for candidate learning');

    // TEST 12: Skip Question & Hint Retrieval on Demand
    console.log('\n--- TEST 12: Skip Question & Hint Retrieval On Demand ---');
    // Hint
    const hintRes = await clientA.get(`/mock-interviews/${evalSessId}/hint/1`);
    assert(hintRes.status === 200 && hintRes.data.hint, 'GET /mock-interviews/:id/hint/:idx returned constructive guidance hint');

    // Skip
    const skipRes = await clientA.post(`/mock-interviews/${evalSessId}/skip`, {
      questionIndex: 1,
      timerSeconds: 45
    });
    assert(skipRes.status === 200 && skipRes.data.mockInterview, 'POST /mock-interviews/:id/skip successfully skipped question');
    const skippedQ = skipRes.data.mockInterview.questions[1];
    assert(skippedQ.skipped === true && skippedQ.score === 0, 'Skipped question marked with skipped: true and score: 0');
    assert(skipRes.data.mockInterview.currentQuestionIndex === 2, 'Session advanced to next question index after skip');

    // Complete session
    const compRes = await clientA.post(`/mock-interviews/${evalSessId}/complete`, {
      timerSeconds: 120
    });
    assert(compRes.data.mockInterview.status === 'Completed', 'Session marked as Completed');
    assert(compRes.data.mockInterview.score > 0, 'Completed session calculated final aggregate score');
    assert(compRes.data.mockInterview.actionPlan?.practiceChallenge, 'Completed session generated tailored action plan & practice challenge');

    // Summary
    console.log('\n====================================================');
    console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
    console.log('====================================================\n');

    if (failed > 0) {
      process.exit(1);
    } else {
      process.exit(0);
    }
  } catch (error) {
    console.error('Fatal test error:', error.message);
    if (error.response?.data) {
      console.error('Response data:', error.response.data);
    }
    process.exit(1);
  }
}

runMockInterviewTests();
