const mongoose = require('mongoose');
const axios = require('axios');
require('dotenv').config();

const BASE_URL = 'http://localhost:5000/api';

async function runTests() {
  console.log('====================================================');
  console.log('CAREER PILOT — MULTI-USER RESUME ISOLATION TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  [PASS] ${message}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${message}`);
      failed++;
    }
  }

  const timestamp = Date.now();
  const userAEmail = `user_a_${timestamp}@testcareerpilot.io`;
  const userBEmail = `user_b_${timestamp}@testcareerpilot.io`;
  const userCEmail = `user_c_${timestamp}@testcareerpilot.io`;
  const password = 'Password@123';

  let tokenA, tokenB, tokenC;
  let userAResume1Id, userAResume2Id, userBResume1Id;

  try {
    // 1. Register User A
    console.log('Step 1: Registering User A...');
    const regA = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'User A Tester',
      email: userAEmail,
      password
    });
    tokenA = regA.data.token || regA.data.accessToken;
    assert(Boolean(tokenA), 'User A registered and received auth token');

    // 2. Register User B
    console.log('Step 2: Registering User B...');
    const regB = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'User B Tester',
      email: userBEmail,
      password
    });
    tokenB = regB.data.token || regB.data.accessToken;
    assert(Boolean(tokenB), 'User B registered and received auth token');

    // 3. Register User C (User with no resumes)
    console.log('Step 3: Registering User C (Empty Resume Account)...');
    const regC = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'User C Empty',
      email: userCEmail,
      password
    });
    tokenC = regC.data.token || regC.data.accessToken;
    assert(Boolean(tokenC), 'User C registered and received auth token');

    // 4. User A uploads 2 distinct resumes
    console.log('\nStep 4: User A uploading 2 resumes...');
    const resA1 = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: 'Full Stack Engineer Resume',
        fileName: 'UserA_FullStack_2026.pdf',
        summary: 'Expert full stack developer with React and Node.js',
        skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
        isActive: true
      },
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    userAResume1Id = resA1.data.resume.id || resA1.data.resume._id;
    assert(resA1.data.success && Boolean(userAResume1Id), 'User A uploaded Resume 1 (UserA_FullStack_2026.pdf)');

    const resA2 = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: 'Backend Engineer Resume',
        fileName: 'UserA_Backend_v1.pdf',
        summary: 'Senior backend architect specializing in distributed systems',
        skills: ['Go', 'Node.js', 'PostgreSQL', 'Docker'],
        isActive: false
      },
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    userAResume2Id = resA2.data.resume.id || resA2.data.resume._id;
    assert(resA2.data.success && Boolean(userAResume2Id), 'User A uploaded Resume 2 (UserA_Backend_v1.pdf)');

    // 5. User B uploads 1 distinct resume
    console.log('\nStep 5: User B uploading 1 resume...');
    const resB1 = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: 'Frontend Specialist Resume',
        fileName: 'UserB_Frontend_2026.pdf',
        summary: 'Lead frontend engineer focusing on Next.js and UI systems',
        skills: ['React', 'Next.js', 'TailwindCSS', 'GraphQL'],
        isActive: true
      },
      { headers: { Authorization: `Bearer ${tokenB}` } }
    );
    userBResume1Id = resB1.data.resume.id || resB1.data.resume._id;
    assert(resB1.data.success && Boolean(userBResume1Id), 'User B uploaded Resume 1 (UserB_Frontend_2026.pdf)');

    // 6. Verify User A's resumes list
    console.log('\nStep 6: Verifying GET /api/resumes for User A...');
    const getA = await axios.get(`${BASE_URL}/resumes`, {
      headers: { Authorization: `Bearer ${tokenA}` }
    });
    const listA = getA.data.resumes || [];
    assert(listA.length === 2, `User A sees exactly 2 resumes (Got: ${listA.length})`);
    const listANames = listA.map(r => r.fileName);
    assert(listANames.includes('UserA_FullStack_2026.pdf') && listANames.includes('UserA_Backend_v1.pdf'), 'User A resumes contain both of User A files');
    assert(!listANames.includes('UserB_Frontend_2026.pdf'), "User A CANNOT see User B's resume (Strict Isolation)");

    // 7. Verify User B's resumes list
    console.log('\nStep 7: Verifying GET /api/resumes for User B...');
    const getB = await axios.get(`${BASE_URL}/resumes`, {
      headers: { Authorization: `Bearer ${tokenB}` }
    });
    const listB = getB.data.resumes || [];
    assert(listB.length === 1, `User B sees exactly 1 resume (Got: ${listB.length})`);
    assert(listB[0].fileName === 'UserB_Frontend_2026.pdf', "User B sees UserB_Frontend_2026.pdf");
    assert(!listB.some(r => r.fileName.includes('UserA')), "User B CANNOT see User A's resumes (Strict Isolation)");

    // 8. Verify User C's empty resume list
    console.log('\nStep 8: Verifying GET /api/resumes for User C (Empty State)...');
    const getC = await axios.get(`${BASE_URL}/resumes`, {
      headers: { Authorization: `Bearer ${tokenC}` }
    });
    const listC = getC.data.resumes || [];
    assert(listC.length === 0, `User C has 0 resumes (Got: ${listC.length})`);

    // 9. User A tracks an application with User A's resume
    console.log('\nStep 9: User A creating application with own resume...');
    const appA = await axios.post(
      `${BASE_URL}/applications`,
      {
        company: 'Stripe',
        jobTitle: 'Senior Backend Engineer',
        status: 'Applied',
        location: 'Remote',
        resume: userAResume1Id
      },
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    assert(appA.data.success === true, 'User A successfully created application linked to own resume');
    assert(
      (appA.data.application.resume?._id || appA.data.application.resume?.id || appA.data.application.resume) === userAResume1Id,
      'Application correctly stores reference to User A resume'
    );

    // 10. User A attempts cross-user attack (trying to use User B's resume ID)
    console.log('\nStep 10: Security check — User A attempting to use User B resume ID in application creation...');
    try {
      await axios.post(
        `${BASE_URL}/applications`,
        {
          company: 'Malicious Corp',
          jobTitle: 'Hacker',
          status: 'Applied',
          resume: userBResume1Id // Belongs to User B!
        },
        { headers: { Authorization: `Bearer ${tokenA}` } }
      );
      assert(false, 'Security check FAILED: Cross-user resume association was allowed!');
    } catch (err) {
      assert(
        err.response && err.response.status === 400,
        `Security check PASSED: Cross-user resume association rejected with 400 Bad Request (${err.response?.data?.message})`
      );
    }

    // 11. User C creates application without resume
    console.log('\nStep 11: User C creating application with no resume attached (null resume)...');
    const appC = await axios.post(
      `${BASE_URL}/applications`,
      {
        company: 'GitHub',
        jobTitle: 'Developer Advocate',
        status: 'Applied',
        resume: null
      },
      { headers: { Authorization: `Bearer ${tokenC}` } }
    );
    assert(appC.data.success === true, 'User C successfully created application without a resume');
    assert(appC.data.application.resume === null || appC.data.application.resume === undefined, 'Application saved with null resume');

  } catch (err) {
    console.error('Test execution error:', err.response?.data || err.message);
    failed++;
  }

  console.log('\n====================================================');
  console.log(`TEST SUMMARY: ${passed} PASSED | ${failed} FAILED`);
  console.log('====================================================\n');

  if (failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTests();
