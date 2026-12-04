const axios = require('axios');
require('dotenv').config();

const BASE_URL = 'http://localhost:5000/api';

async function testTargetRoleFlow() {
  console.log('====================================================');
  console.log('CAREER PILOT — TARGET ROLE & AI SUGGESTED ROLE VERIFICATION');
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
  const email = `target_role_user_${timestamp}@testcareerpilot.io`;
  const password = 'Password@123';

  try {
    // 1. Register user
    const reg = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Sarah DataScientist',
      email,
      password
    });
    const token = reg.data.token || reg.data.accessToken;
    assert(Boolean(token), 'User registered successfully');

    // 2. Update user profile to have a specific custom user-defined target role: "Lead Machine Learning Engineer"
    console.log('\nSetting custom user target role in Profile...');
    const profRes = await axios.put(
      `${BASE_URL}/users/profile`,
      {
        targetRole: 'Lead Machine Learning Engineer',
        skills: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-Learn', 'Data Science', 'Pandas']
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    assert(profRes.data.profile.targetRole === 'Lead Machine Learning Engineer', 'User Profile targetRole saved as "Lead Machine Learning Engineer"');

    // 3. Upload a specialized Data Science Resume
    console.log('\nUploading Resume...');
    const resumeRes = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: 'Machine Learning Specialist Resume',
        fileName: 'Sarah_ML_2026.pdf',
        summary: 'Machine learning specialist with deep neural networks experience',
        skills: ['Python', 'PyTorch', 'TensorFlow', 'Data Science', 'Pandas', 'NumPy'],
        projects: [
          {
            title: 'LLM Fine-tuning Pipeline',
            description: 'Architected distributed fine-tuning pipeline reducing GPU training latency by 45%.',
            technologies: ['Python', 'PyTorch', 'HuggingFace']
          }
        ],
        isActive: true
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const resumeId = resumeRes.data.resume.id || resumeRes.data.resume._id;
    assert(Boolean(resumeId), 'Resume uploaded successfully');

    // 4. Run AI Resume Analysis
    console.log('\nRunning AI Resume Analysis POST /api/ai/resume/analyze...');
    const aiRes = await axios.post(
      `${BASE_URL}/ai/resume/analyze`,
      { resumeId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    assert(aiRes.data.success === true, 'AI Resume Analysis returned 200 OK');
    const aiData = aiRes.data.data;
    assert(Boolean(aiData.suggestedRole), `AI dynamically returned suggestedRole: "${aiData.suggestedRole}"`);
    assert(typeof aiData.overallScore === 'number', `AI overall score: ${aiData.overallScore}`);

    // 5. Verify User Profile targetRole is untouched (NOT overwritten by AI)
    console.log('\nVerifying User Profile targetRole is preserved...');
    const checkProf = await axios.get(
      `${BASE_URL}/users/profile`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    assert(
      checkProf.data.profile.targetRole === 'Lead Machine Learning Engineer',
      `User Profile targetRole remained "${checkProf.data.profile.targetRole}" (Preserved & Not Overwritten)`
    );

  } catch (err) {
    console.error('Test error:', err.response?.data || err.message);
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

testTargetRoleFlow();
