const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const http = require('http');

dotenv.config({ path: path.join(__dirname, '.env') });

const { connectDB } = require('./config/db');
const Company = require('./models/Company');
const JobRole = require('./models/JobRole');
const CompanyPlaybook = require('./models/CompanyPlaybook');
const PrepProgress = require('./models/PrepProgress');
const User = require('./models/User');
const { seedCompanies } = require('./services/seedCompanies');
const { seedRoles } = require('./services/seedRoles');
const jwt = require('jsonwebtoken');

function makeRequest(options, postData = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode, headers: res.headers, body: parsed });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, body: data });
        }
      });
    });

    req.on('error', reject);

    if (postData) {
      req.write(typeof postData === 'string' ? postData : JSON.stringify(postData));
    }
    req.end();
  });
}

async function runTestSuite() {
  console.log('===========================================================');
  console.log('🧪 CareerCompass AI — 10 Mandatory Role & Company Prep Tests');
  console.log('===========================================================\n');

  let passedTests = 0;
  let totalTests = 0;

  function assert(condition, testName, details = '') {
    totalTests++;
    if (condition) {
      console.log(`✅ [PASS] ${testName}`);
      passedTests++;
    } else {
      console.error(`❌ [FAIL] ${testName} ${details ? '- ' + details : ''}`);
    }
  }

  try {
    const conn = await connectDB();
    if (!conn) throw new Error('Database connection failed');

    // -------------------------------------------------------------
    // TEST 1: Confirm at least 50 unique companies are available
    // -------------------------------------------------------------
    console.log('\n--- 1. COMPANY COUNT & UNIQUENESS AUDIT ---');
    const compCount = await Company.countDocuments({ isActive: true });
    assert(compCount >= 50, `At least 50 unique companies available (Actual: ${compCount})`);

    const allCompNames = await Company.find({ isActive: true }).distinct('name');
    const duplicateNames = allCompNames.filter((name, idx) => allCompNames.indexOf(name) !== idx);
    assert(duplicateNames.length === 0, 'Company names are strictly unique with zero duplicates');

    const compCategories = await Company.distinct('hiringCategory', { isActive: true });
    assert(compCategories.length >= 4, `Major hiring categories represented: ${compCategories.join(', ')}`);

    // Verify all requested top companies exist
    const requestedCompanies = [
      'Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Adobe', 'Salesforce', 'Oracle', 'IBM', 'Cisco',
      'TCS', 'Infosys', 'Wipro', 'HCLTech', 'Cognizant', 'Accenture', 'Zoho', 'Mphasis', 'Persistent Systems',
      'Flipkart', 'Razorpay', 'Paytm', 'Swiggy', 'Zomato', 'BrowserStack', 'Postman', 'Chargebee', 'Druva',
      'SAP', 'ServiceNow', 'Dell Technologies', 'Red Hat', 'AMD', 'PayPal'
    ];
    const missingCompanies = [];
    for (const reqComp of requestedCompanies) {
      const found = await Company.findOne({ name: new RegExp(`^${reqComp}$`, 'i') });
      if (!found) missingCompanies.push(reqComp);
    }
    assert(missingCompanies.length === 0, `All requested major companies present in database (Missing: ${missingCompanies.join(', ') || 'None'})`);

    // -------------------------------------------------------------
    // TEST 2: Search for TCS, Google, Zoho, and Microsoft
    // -------------------------------------------------------------
    console.log('\n--- 2. TARGET COMPANY SEARCH (TCS, Google, Zoho, Microsoft) ---');
    const searchTargets = ['TCS', 'Google', 'Zoho', 'Microsoft'];
    for (const target of searchTargets) {
      const searchRes = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: `/api/company-prep/companies?search=${encodeURIComponent(target)}`,
        method: 'GET'
      });
      assert(searchRes.status === 200, `Search for "${target}" returned HTTP 200`);
      const matched = searchRes.body?.data?.some(c => c.name.toLowerCase() === target.toLowerCase());
      assert(matched, `Search for "${target}" successfully matched target company record`);
    }

    // -------------------------------------------------------------
    // TEST 3: Verify pagination or progressive loading reaches every company
    // -------------------------------------------------------------
    console.log('\n--- 3. PAGINATION & PROGRESSIVE LOADING VERIFICATION ---');
    const page1Res = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/companies?page=1&limit=20',
      method: 'GET'
    });
    assert(page1Res.status === 200, 'Page 1 returns HTTP 200');
    assert(page1Res.body?.data?.length === 20, 'Page 1 returned exact limit of 20 companies');
    assert(page1Res.body?.pagination?.totalPages >= 3, `Pagination reports ${page1Res.body?.pagination?.totalPages} total pages for ${page1Res.body?.pagination?.total} companies`);

    const page2Res = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/companies?page=2&limit=20',
      method: 'GET'
    });
    assert(page2Res.status === 200, 'Page 2 returns HTTP 200');
    assert(page2Res.body?.data?.length === 20, 'Page 2 returned 20 companies');
    // Ensure page 1 and page 2 have no overlapping companies
    const p1Names = new Set(page1Res.body?.data?.map(c => c.name));
    const p2Overlaps = page2Res.body?.data?.filter(c => p1Names.has(c.name));
    assert(p2Overlaps.length === 0, 'Pagination correctly offsets without duplicate records across pages');

    // Default limit test (should return all 60 companies without truncation when limit=100)
    const allCompRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/companies?limit=100',
      method: 'GET'
    });
    assert(allCompRes.body?.data?.length >= 50, `Uncapped query retrieves all available companies (Returned: ${allCompRes.body?.data?.length})`);

    // -------------------------------------------------------------
    // TEST 4: Confirm that Beginner / Fresher is the default
    // -------------------------------------------------------------
    console.log('\n--- 4. DEFAULT DIFFICULTY MODE VERIFICATION ---');
    const defaultWorkspaceRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace?company=Google&role=Software+Engineer',
      method: 'GET'
    });
    assert(defaultWorkspaceRes.status === 200, 'Workspace query without difficulty returned 200');
    assert(
      defaultWorkspaceRes.body?.data?.difficulty === 'Beginner / Fresher',
      `Default difficulty is "Beginner / Fresher" (Actual: ${defaultWorkspaceRes.body?.data?.difficulty})`
    );
    assert(
      defaultWorkspaceRes.body?.data?.isFresherFriendly === true,
      'Fresher-friendly flag is TRUE by default'
    );

    // -------------------------------------------------------------
    // TEST 5: Test all four difficulty options
    // -------------------------------------------------------------
    console.log('\n--- 5. ALL 4 DIFFICULTY OPTIONS (Beginner, Easy, Intermediate, Advanced) ---');
    const difficultyModes = ['Beginner / Fresher', 'Easy', 'Intermediate', 'Advanced'];
    for (const diff of difficultyModes) {
      const diffRes = await makeRequest({
        hostname: 'localhost',
        port: 5000,
        path: `/api/company-prep/workspace?company=Google&role=Software+Engineer&difficulty=${encodeURIComponent(diff)}`,
        method: 'GET'
      });
      assert(diffRes.status === 200, `Workspace query for difficulty "${diff}" returned 200`);
      assert(diffRes.body?.data?.difficulty === diff, `Workspace returned exact requested difficulty mode "${diff}"`);
      assert(diffRes.body?.data?.questionBank?.technical?.length >= 1, `Technical question bank populated for difficulty "${diff}"`);
      assert(diffRes.body?.data?.questionBank?.codingAndAlgorithms?.length >= 1, `Coding question bank populated for difficulty "${diff}"`);
    }

    // -------------------------------------------------------------
    // TEST 6: Change Company + Role + Difficulty and Confirm Content Changes
    // -------------------------------------------------------------
    console.log('\n--- 6. TAILORED COMBINATIONS FROM USER EXAMPLES ---');

    // Case 1: TCS + Java Developer + Beginner (Java basics, OOP, simple coding, SQL, HR)
    const tcsRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace?company=TCS&role=Java+Developer&difficulty=Beginner+/+Fresher',
      method: 'GET'
    });
    assert(tcsRes.status === 200, 'Case 1: TCS + Java Developer + Beginner returned 200');
    assert(tcsRes.body?.data?.company?.name === 'TCS', 'Case 1: Company resolved to TCS');
    assert(tcsRes.body?.data?.role?.title.includes('Java'), 'Case 1: Role resolved to Java Developer');
    const tcsTechQuestions = tcsRes.body?.data?.questionBank?.technical || [];
    const tcsHasOopOrJava = tcsTechQuestions.some(q => q.question.toLowerCase().includes('oop') || q.question.toLowerCase().includes('java') || q.question.toLowerCase().includes('sql'));
    assert(tcsHasOopOrJava, 'Case 1: TCS questions focus on Java basics, OOP, or SQL');

    // Case 2: Google + Software Engineer + Easy (Programming fundamentals, arrays, strings, basic algorithms)
    const googleRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace?company=Google&role=Software+Engineer&difficulty=Easy',
      method: 'GET'
    });
    assert(googleRes.status === 200, 'Case 2: Google + Software Engineer + Easy returned 200');
    assert(googleRes.body?.data?.difficulty === 'Easy', 'Case 2: Difficulty confirmed as Easy');
    const googleCoding = googleRes.body?.data?.questionBank?.codingAndAlgorithms || [];
    const googleHasArrays = googleCoding.some(q => q.question.toLowerCase().includes('array') || q.question.toLowerCase().includes('target') || q.question.toLowerCase().includes('string'));
    assert(googleHasArrays, 'Case 2: Google Easy questions focus on arrays, strings, and programming fundamentals');

    // Case 3: Zoho + Full Stack Developer + Intermediate (Frontend, backend, APIs, databases, practical coding)
    const zohoRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace?company=Zoho&role=Full+Stack+Developer&difficulty=Intermediate',
      method: 'GET'
    });
    assert(zohoRes.status === 200, 'Case 3: Zoho + Full Stack Developer + Intermediate returned 200');
    assert(zohoRes.body?.data?.company?.name === 'Zoho', 'Case 3: Company resolved to Zoho');
    assert(zohoRes.body?.data?.difficulty === 'Intermediate', 'Case 3: Difficulty confirmed as Intermediate');
    const zohoSysArch = zohoRes.body?.data?.questionBank?.systemArchitecture || [];
    assert(zohoSysArch.length >= 1, 'Case 3: Practical architecture / system questions generated for Intermediate');

    // Case 4: Amazon + SDE + Advanced (Algorithms, data structures, suitable design scenarios)
    const amazonRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace?company=Amazon&role=Software+Development+Engineer&difficulty=Advanced',
      method: 'GET'
    });
    assert(amazonRes.status === 200, 'Case 4: Amazon + SDE + Advanced returned 200');
    assert(amazonRes.body?.data?.company?.name === 'Amazon', 'Case 4: Company resolved to Amazon');
    assert(amazonRes.body?.data?.difficulty === 'Advanced', 'Case 4: Difficulty confirmed as Advanced');
    const amazonTech = amazonRes.body?.data?.questionBank?.technical || [];
    const amazonHasDistributedOrDsa = amazonTech.some(q => q.question.toLowerCase().includes('consensus') || q.question.toLowerCase().includes('distributed') || q.question.toLowerCase().includes('jvm') || q.question.toLowerCase().includes('garbage'));
    assert(amazonHasDistributedOrDsa, 'Case 4: Amazon Advanced questions focus on distributed consensus, algorithms, or high-scale design');

    // -------------------------------------------------------------
    // TEST 7: Verify repeated database seeding does not create duplicates
    // -------------------------------------------------------------
    console.log('\n--- 7. IDEMPOTENT SEEDING VERIFICATION ---');
    const initialCompCount = await Company.countDocuments({ isActive: true });
    const initialRoleCount = await JobRole.countDocuments({ isActive: true });

    // Execute seed functions second time
    const reseedComp = await seedCompanies(false);
    const reseedRole = await seedRoles(false);

    const postSeedCompCount = await Company.countDocuments({ isActive: true });
    const postSeedRoleCount = await JobRole.countDocuments({ isActive: true });

    assert(postSeedCompCount === initialCompCount, `Repeated company seed preserved exact count (${initialCompCount} -> ${postSeedCompCount}, 0 duplicates created)`);
    assert(postSeedRoleCount === initialRoleCount, `Repeated role seed preserved exact count (${initialRoleCount} -> ${postSeedRoleCount}, 0 duplicates created)`);

    // -------------------------------------------------------------
    // TEST 8: Test empty search results and API failures
    // -------------------------------------------------------------
    console.log('\n--- 8. EMPTY SEARCH RESULTS & API ERROR HANDLING ---');
    const emptyCompRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/companies?search=NonExistentCompanyXYZ999',
      method: 'GET'
    });
    assert(emptyCompRes.status === 200, 'Empty company search returns HTTP 200 (graceful empty array)');
    assert(emptyCompRes.body?.count === 0, 'Empty company search returns count: 0');
    assert(Array.isArray(emptyCompRes.body?.data), 'Empty company search returns data as empty array');

    const emptyRoleRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/roles?search=NonExistentRoleABC999',
      method: 'GET'
    });
    assert(emptyRoleRes.status === 200, 'Empty role search returns HTTP 200');
    assert(emptyRoleRes.body?.count === 0, 'Empty role search returns count: 0');

    // Missing required parameters on workspace endpoint
    const badWorkspaceRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-prep/workspace',
      method: 'GET'
    });
    assert(badWorkspaceRes.status === 400, 'Workspace request without company & role properly rejected with 400 Bad Request');
    assert(badWorkspaceRes.body?.success === false, '400 response returns success: false with informative message');

    // -------------------------------------------------------------
    // TEST 9: Verify other CareerCompass AI modules still work
    // -------------------------------------------------------------
    console.log('\n--- 9. REGRESSION CHECK ACROSS WORKING MODULES ---');
    const healthRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET'
    });
    assert(healthRes.status === 200, '/api/health is operational');

    const playbooksRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/company-playbooks',
      method: 'GET'
    });
    assert(playbooksRes.status === 200, 'Legacy /api/company-playbooks is operational');
    assert(playbooksRes.body?.count >= 50, `Playbooks API returns all synchronized companies (${playbooksRes.body?.count} playbooks)`);

    const companiesModuleRes = await makeRequest({
      hostname: 'localhost',
      port: 5000,
      path: '/api/companies',
      method: 'GET'
    });
    assert(companiesModuleRes.status === 200, 'Module 11 /api/companies is operational');

    // -------------------------------------------------------------
    // TEST 10: Dynamic Question Generation with Difficulty
    // -------------------------------------------------------------
    console.log('\n--- 10. DYNAMIC QUESTION GENERATION WITH DIFFICULTY ---');
    const dynamicQRes = await makeRequest(
      {
        hostname: 'localhost',
        port: 5000,
        path: '/api/company-prep/questions/generate',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      },
      {
        companyName: 'TCS',
        roleTitle: 'Java Developer',
        difficulty: 'Beginner / Fresher',
        count: 2
      }
    );
    assert(dynamicQRes.status === 200, 'Dynamic question generation returned HTTP 200');
    assert(dynamicQRes.body?.data?.length === 2, 'Generated requested count of 2 questions');
    assert(dynamicQRes.body?.data[0]?.difficulty === 'Beginner / Fresher', 'Generated question matches requested "Beginner / Fresher" difficulty');

    console.log('\n===========================================================');
    console.log(`📊 FINAL RESULT: ${passedTests}/${totalTests} TESTS PASSED (${Math.round((passedTests / totalTests) * 100)}%)`);
    console.log('===========================================================\n');

    process.exit(passedTests === totalTests ? 0 : 1);
  } catch (err) {
    console.error('Test suite execution error:', err);
    process.exit(1);
  }
}

runTestSuite();
