/**
 * CareerCompass AI - Test Suite: Document Classification & Deterministic Scoring
 * Verifies all 8 critical test cases specified in Master Audit:
 * 1. Non-resume document (Lesson plan classification & 0% suitability)
 * 2. Relevant resume (Full Stack SWE matching full stack JD)
 * 3. Unrelated resume (Executive Chef vs SWE JD -> Low score, no hallucinated skills)
 * 4. Preferred vs Required skills weighting (Required skills prioritized; missing preferred does not destroy score)
 * 5. Empty or invalid input handling
 * 6. Repeatability & Determinism (identical inputs yield identical results)
 * 7. User isolation (Cross-user data protection)
 * 8. Application consistency (Shared matching engine accuracy)
 */

const assert = require('assert');
const axios = require('axios');
const mongoose = require('mongoose');
const { classifyDocument } = require('./services/documentClassifier');
const matchingEngine = require('./services/matchingEngine');
const { parseAndClassifyDocument } = require('./services/documentParser');

const BASE_URL = 'http://localhost:5000/api';

const runTests = async () => {
  console.log('================================================================');
  console.log('CAREERCOMPASS AI — DOCUMENT CLASSIFICATION & SCORING TEST SUITE');
  console.log('================================================================\n');

  let passedCount = 0;
  let failedCount = 0;

  const testPass = (name, detail = '') => {
    passedCount++;
    console.log(`  ✅ [PASS] ${name}${detail ? ` — ${detail}` : ''}`);
  };

  const testFail = (name, error) => {
    failedCount++;
    console.error(`  ❌ [FAIL] ${name} — ${error.message || error}`);
  };

  // =========================================================================
  // TEST 1: NON-RESUME DOCUMENT (LESSON PLAN)
  // =========================================================================
  console.log('--- TEST 1: NON-RESUME DOCUMENT (SUBJECT LESSON PLAN) ---');
  try {
    const lessonPlanText = `
      High School Science Department - Unit 4
      Subject: AP Biology - Cellular Respiration & Photosynthesis
      Grade Level: 11th - 12th Grade
      Course Code: BIO-301
      Semester Plan & Syllabus: Fall 2026
      
      Unit Overview:
      This 3-week instructional unit covers cellular metabolism, glycolysis, and ATP synthesis.
      
      Learning Objectives (SWBAT):
      1. Students will be able to explain the chemical stages of cellular respiration.
      2. Students will be able to compare aerobic and anaerobic respiration in mitochondria.
      3. Students will be able to design a lab experiment measuring yeast fermentation rates.
      
      Classroom Schedule & Lecture Outline:
      - Week 1: Introduction to Cellular Energy and Glycolysis.
      - Week 2: Krebs Cycle and Electron Transport Chain in inner mitochondrial membrane.
      - Week 3: Laboratory Investigation & Summative Assessment.
      
      Teaching Strategies & Instructional Materials:
      - Direct instruction with interactive diagrams.
      - Formative assessment quizzes every Friday.
      - Homework assignment: Chapter 8 review questions pages 142-148.
      - Assessment Rubric: 40% lab report, 30% unit exam, 30% weekly problem sets.
      - Textbook: Campbell Biology 12th Edition.
    `;

    // 1. Direct classification
    const classification = classifyDocument(lessonPlanText, 'Biology_Lesson_Plan_Unit4.pdf');
    assert.strictEqual(classification.isResume, false, 'Lesson plan must be classified as non-resume');
    assert.strictEqual(classification.documentType, 'lesson_plan', 'Document type must be lesson_plan');
    assert(classification.warningMessage.includes('lesson plan'), 'Warning message must explicitly identify lesson plan');

    // 2. Parser integration
    const parseResult = await parseAndClassifyDocument({
      textContent: lessonPlanText,
      fileName: 'Biology_Lesson_Plan_Unit4.pdf'
    });
    assert.strictEqual(parseResult.isResume, false, 'Parser must flag isResume false');
    assert.strictEqual(parseResult.parsedData.skills.length, 0, 'No fake skills should be extracted from lesson plan');

    // 3. Match against Software Engineer JD
    const sweJd = {
      title: 'Full Stack Engineer',
      description: 'Requirements: React, Node.js, PostgreSQL, Docker, AWS. Experience building web apps.'
    };
    const matchResult = matchingEngine.calculateJobMatch(parseResult.parsedData, sweJd);
    assert.strictEqual(matchResult.matchScore, 0, 'Suitability score for lesson plan must be 0%, not 40%');
    assert.strictEqual(matchResult.isResume, false, 'Match result must indicate non-resume document');

    testPass('Test 1: Non-resume Document Classification', `Classified as ${classification.documentType}, match score: ${matchResult.matchScore}%`);
  } catch (err) {
    testFail('Test 1: Non-resume Document Classification', err);
  }

  // =========================================================================
  // TEST 2: RELEVANT RESUME MATCHING
  // =========================================================================
  console.log('\n--- TEST 2: RELEVANT RESUME MATCHING ---');
  try {
    const strongSweResume = {
      documentType: 'resume',
      title: 'Alex Rivera - Senior Full Stack Engineer',
      summary: 'Senior Software Engineer with 4+ years experience building low-latency microservices with React, Node.js, and PostgreSQL.',
      skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS', 'REST APIs', 'Git'],
      experience: [
        {
          role: 'Full Stack Engineer',
          company: 'Acme Cloud',
          description: 'Architected scalable services with Node.js and React. Optimized PostgreSQL queries reducing latency by 45%.'
        },
        {
          role: 'Software Developer',
          company: 'FinTech Labs',
          description: 'Deployed Docker microservices to AWS ECS. Built responsive frontend dashboards with React and TypeScript.'
        }
      ],
      projects: [
        {
          title: 'Distributed Analytics Platform',
          description: 'Full-stack telemetry dashboard built with React, Node.js, and PostgreSQL handling 50k events/sec.',
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker']
        }
      ],
      education: [
        { institution: 'State University', degree: 'B.S. in Computer Science', startYear: 2018, endYear: 2022 }
      ],
      certifications: [
        { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services' }
      ]
    };

    const targetJd = {
      title: 'Senior Full Stack Engineer',
      description: `
        We are seeking a Full Stack Engineer to lead our platform team.
        Requirements:
        - Strong proficiency in React, Node.js, and TypeScript.
        - Experience with PostgreSQL and relational database optimization.
        - Hands-on experience with Docker and AWS.
        Preferred:
        - Experience with GraphQL, Redis, and Kubernetes.
      `
    };

    const match = matchingEngine.calculateJobMatch(strongSweResume, targetJd);
    assert(match.matchScore >= 75, `Relevant resume must achieve high match score, got: ${match.matchScore}%`);
    assert(match.matchedSkills.includes('REACT'), 'Must detect React');
    assert(match.matchedSkills.includes('NODE.JS'), 'Must detect Node.js');
    assert(match.matchedSkills.includes('POSTGRESQL'), 'Must detect PostgreSQL');
    assert(match.relevantProjects.length >= 1, 'Must recognize relevant project implementation');
    assert(match.scoreBreakdown.requiredSkillsScore >= 35, 'Required skills score must be strong');
    assert(match.scoreBreakdown.experienceAlignmentScore >= 15, 'Experience alignment score must be strong');

    testPass('Test 2: Relevant Resume Matching', `Score: ${match.matchScore}% | Matched skills: ${match.matchedSkills.slice(0, 4).join(', ')}`);
  } catch (err) {
    testFail('Test 2: Relevant Resume Matching', err);
  }

  // =========================================================================
  // TEST 3: UNRELATED RESUME (EXECUTIVE CHEF VS SOFTWARE ENGINEER)
  // =========================================================================
  console.log('\n--- TEST 3: UNRELATED RESUME MATCHING ---');
  try {
    const chefResume = {
      documentType: 'resume',
      title: 'Chef Marcus - Executive Sous Chef',
      summary: 'Experienced Culinary Professional with 8 years overseeing high-volume Michelin-star kitchen operations, French pastry, and inventory control.',
      skills: ['Culinary Arts', 'Menu Design', 'French Pastry', 'Kitchen Management', 'Inventory Control', 'Food Safety', 'Staff Training'],
      experience: [
        {
          role: 'Executive Sous Chef',
          company: 'Le Petit Gourmet',
          description: 'Managed kitchen team of 18 cooks. Designed 5-course seasonal tasting menus and maintained 99% sanitation inspection ratings.'
        }
      ],
      projects: [],
      education: [
        { institution: 'Culinary Institute', degree: 'Associate in Culinary Arts', startYear: 2014, endYear: 2016 }
      ]
    };

    const sweJd = {
      title: 'Senior Backend Engineer',
      description: `
        Requirements:
        - 3+ years experience with Node.js, Go, or Java.
        - Experience with PostgreSQL, Redis, and distributed systems.
        - Containerization with Docker and Kubernetes.
      `
    };

    const chefMatch = matchingEngine.calculateJobMatch(chefResume, sweJd);
    assert(chefMatch.matchScore <= 15, `Unrelated resume must score <= 15%, got: ${chefMatch.matchScore}%`);
    assert.strictEqual(chefMatch.matchedSkills.length, 0, 'No software engineering skills should match');
    assert(chefMatch.missingRequiredSkills.length >= 3, 'Must report missing required technical skills');

    testPass('Test 3: Unrelated Resume Matching', `Score: ${chefMatch.matchScore}% (No hallucinated engineering qualifications)`);
  } catch (err) {
    testFail('Test 3: Unrelated Resume Matching', err);
  }

  // =========================================================================
  // TEST 4: PREFERRED VS REQUIRED SKILLS WEIGHTING
  // =========================================================================
  console.log('\n--- TEST 4: PREFERRED VS REQUIRED SKILLS WEIGHTING ---');
  try {
    // Candidate has ALL 5 required skills, but 0 preferred skills
    const candidateWithAllRequired = {
      documentType: 'resume',
      title: 'Mid-Level Full Stack Engineer',
      skills: ['React', 'Node.js', 'PostgreSQL', 'TypeScript', 'REST APIs'],
      experience: [
        {
          role: 'Full Stack Developer',
          company: 'Tech Corp',
          description: 'Developed applications with React, Node.js, TypeScript, and PostgreSQL REST APIs.'
        }
      ],
      projects: [
        {
          title: 'Web Application',
          description: 'Full stack project in React and Node.js with PostgreSQL.',
          technologies: ['React', 'Node.js', 'PostgreSQL']
        }
      ],
      education: [{ institution: 'Tech University', degree: 'B.S.' }]
    };

    const jdWithRequiredAndPreferred = {
      title: 'Full Stack Engineer',
      description: `
        Requirements:
        - React
        - Node.js
        - PostgreSQL
        - TypeScript
        - REST APIs
        
        Preferred Qualifications:
        - Kubernetes
        - Terraform
        - Apache Kafka
        - GraphQL
        - AWS
      `
    };

    const match4 = matchingEngine.calculateJobMatch(candidateWithAllRequired, jdWithRequiredAndPreferred);
    // Required skills are 45 points max. Candidate with all required + experience + project should achieve ~65-75%
    assert(match4.matchScore >= 60, `Candidate matching 100% of required skills must score >= 60%, got: ${match4.matchScore}%`);
    assert(match4.scoreBreakdown.requiredSkillsScore >= 40, 'Required skills score should be near max 45');
    assert.strictEqual(match4.missingRequiredSkills.length, 0, 'Zero required skills missing');
    assert(match4.missingPreferredSkills.length >= 4, 'Preferred skills missing should be recorded');

    testPass('Test 4: Preferred vs Required Weighting', `Score: ${match4.matchScore}% (Required: ${match4.scoreBreakdown.requiredSkillsScore}/45, Preferred missing: ${match4.missingPreferredSkills.length})`);
  } catch (err) {
    testFail('Test 4: Preferred vs Required Weighting', err);
  }

  // =========================================================================
  // TEST 5: EMPTY OR INVALID INPUT HANDLING
  // =========================================================================
  console.log('\n--- TEST 5: EMPTY OR INVALID INPUT HANDLING ---');
  try {
    // 1. Empty resume
    const emptyMatch = matchingEngine.calculateJobMatch({}, { title: 'Engineer', description: 'React, Node.js' });
    assert.strictEqual(emptyMatch.matchScore, 0, 'Empty resume must score 0%');
    assert.strictEqual(emptyMatch.confidence, 'low', 'Confidence must be low');

    // 2. Empty text to classifier
    const emptyClass = classifyDocument('', '');
    assert.strictEqual(emptyClass.isResume, false, 'Empty text must not be classified as resume');
    assert(emptyClass.warningMessage.length > 0, 'Must provide warning message');

    // 3. Short random text
    const randomClass = classifyDocument('Hello world this is some random notes about shopping groceries milk bread eggs', 'notes.txt');
    assert.strictEqual(randomClass.isResume, false, 'Random notes must not be classified as resume');

    testPass('Test 5: Empty & Invalid Input Handling', 'Safe validation, zero fabricated scores, no crashes');
  } catch (err) {
    testFail('Test 5: Empty & Invalid Input Handling', err);
  }

  // =========================================================================
  // TEST 6: REPEATABILITY & DETERMINISM
  // =========================================================================
  console.log('\n--- TEST 6: REPEATABILITY & DETERMINISM ---');
  try {
    const resumeSample = {
      documentType: 'resume',
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      experience: [{ role: 'Backend Engineer', company: 'DataCo', description: 'Built Django APIs with PostgreSQL.' }]
    };
    const jdSample = {
      title: 'Python Backend Engineer',
      description: 'Requirements: Python, Django, PostgreSQL, Docker.'
    };

    const run1 = matchingEngine.calculateJobMatch(resumeSample, jdSample);
    const run2 = matchingEngine.calculateJobMatch(resumeSample, jdSample);

    assert.strictEqual(run1.matchScore, run2.matchScore, 'Scores must be identical across runs');
    assert.deepStrictEqual(run1.scoreBreakdown, run2.scoreBreakdown, 'Score breakdowns must be identical');
    assert.deepStrictEqual(run1.matchedSkills, run2.matchedSkills, 'Matched skills must be identical');

    testPass('Test 6: Repeatability & Determinism', `Run 1: ${run1.matchScore}% === Run 2: ${run2.matchScore}% (Exact match)`);
  } catch (err) {
    testFail('Test 6: Repeatability & Determinism', err);
  }

  // =========================================================================
  // TEST 7: USER ISOLATION VIA REAL BACKEND API
  // =========================================================================
  console.log('\n--- TEST 7: USER ISOLATION VIA LIVE API ---');
  try {
    const ts = Date.now();
    // Register User A
    const resA = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'User A Isolation',
      email: `user_a_${ts}@test.com`,
      password: 'Password123!'
    });
    const tokenA = resA.data.token;

    // Register User B
    const resB = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'User B Isolation',
      email: `user_b_${ts}@test.com`,
      password: 'Password123!'
    });
    const tokenB = resB.data.token;

    // User A creates resume
    const createResumeA = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: "User A Confidential Resume",
        skills: ['React', 'Node.js'],
        summary: 'Private resume of User A'
      },
      { headers: { Authorization: `Bearer ${tokenA}` } }
    );
    const resumeIdA = createResumeA.data.resume._id || createResumeA.data.resume.id;

    // User B tries to access User A's resume -> Must be 404
    let userBAccessBlocked = false;
    try {
      await axios.get(`${BASE_URL}/resumes/${resumeIdA}`, {
        headers: { Authorization: `Bearer ${tokenB}` }
      });
    } catch (e) {
      if (e.response && e.response.status === 404) {
        userBAccessBlocked = true;
      }
    }
    assert(userBAccessBlocked, 'User B must not be able to access User A resume (404 expected)');

    testPass('Test 7: User Isolation', 'Cross-user data isolation verified with HTTP 404 barrier');
  } catch (err) {
    testFail('Test 7: User Isolation', err);
  }

  // =========================================================================
  // TEST 8: APPLICATION CONSISTENCY
  // =========================================================================
  console.log('\n--- TEST 8: APPLICATION CONSISTENCY ---');
  try {
    const ts = Date.now();
    const resUser = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'App Consistency User',
      email: `app_consist_${ts}@test.com`,
      password: 'Password123!'
    });
    const token = resUser.data.token;

    // Upload a Lesson Plan through the parse-and-classify endpoint
    const lessonPlanText = `
      High School Syllabus: AP Computer Science Principles
      Course Outline & Lecture Schedule
      Learning Objectives: SWBAT write pseudocode algorithms.
      Textbook: Intro to Computing.
      Homework due every Tuesday.
    `;

    const parseRes = await axios.post(
      `${BASE_URL}/resumes/parse-and-classify`,
      {
        textContent: lessonPlanText,
        fileName: 'AP_CS_Syllabus_Lesson_Plan.pdf',
        fileType: 'application/pdf'
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    assert.strictEqual(parseRes.data.isResume, false, 'API must classify lesson plan as isResume: false');
    assert.strictEqual(parseRes.data.documentType, 'lesson_plan', 'documentType must be lesson_plan');
    assert(parseRes.data.warningMessage.includes('lesson plan'), 'Warning message must specify lesson plan');

    // Create the resume entry
    const createRes = await axios.post(
      `${BASE_URL}/resumes`,
      {
        title: 'AP CS Lesson Plan',
        fileName: 'AP_CS_Syllabus_Lesson_Plan.pdf',
        summary: parseRes.data.parsedData.summary,
        skills: parseRes.data.parsedData.skills,
        documentType: parseRes.data.documentType,
        classificationWarning: parseRes.data.warningMessage
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const resumeId = createRes.data.resume._id || createRes.data.resume.id;

    // Analyze resume via AI endpoint
    const analyzeRes = await axios.post(
      `${BASE_URL}/ai/resume/analyze`,
      { resumeId },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    assert.strictEqual(analyzeRes.data.data.overallScore, 0, 'Lesson plan overallScore must be 0');
    assert.strictEqual(analyzeRes.data.data.isResume, false, 'Lesson plan isResume must be false');
    assert(analyzeRes.data.data.warningMessage.includes('lesson plan'), 'Warning message must be preserved');

    // Match resume against JD via AI endpoint
    const matchRes = await axios.post(
      `${BASE_URL}/ai/job/match`,
      {
        resumeId,
        jobTitle: 'Frontend Engineer',
        jobDescription: 'Requirements: React, TypeScript, CSS, HTML'
      },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    assert.strictEqual(matchRes.data.data.matchScore, 0, 'Lesson plan matchScore must be 0% (no 40% floor!)');
    assert.strictEqual(matchRes.data.data.isResume, false, 'Match must indicate isResume: false');

    testPass('Test 8: Application Consistency', `Lesson Plan in DB -> Analysis Score: ${analyzeRes.data.data.overallScore}% | Match Score: ${matchRes.data.data.matchScore}%`);
  } catch (err) {
    testFail('Test 8: Application Consistency', err);
  }

  // =========================================================================
  // SUMMARY
  // =========================================================================
  console.log('\n================================================================');
  console.log(`TEST SUMMARY: ${passedCount + failedCount} TESTS RUN | ${passedCount} PASSED | ${failedCount} FAILED`);
  console.log('================================================================\n');

  if (failedCount > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
};

runTests().catch(err => {
  console.error('Test Suite Fatal Error:', err);
  process.exit(1);
});
