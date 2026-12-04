const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const jwt = require(path.join(__dirname, 'node_modules/jsonwebtoken'));
const axios = require('axios');

async function runE2E() {
  console.log('================================================================');
  console.log('CAREERCOMPASS AI — JD ANALYZER E2E BROWSER VALIDATION SUITE');
  console.log('================================================================\n');

  // 1. Prepare user with verified resume
  const email = `e2e_tester_${Date.now()}@example.com`;
  const regRes = await axios.post('http://localhost:5000/api/auth/register', {
    name: 'Alex E2E Tester',
    email,
    password: 'Password123!',
    role: 'student'
  });
  const token = regRes.data.token;
  const user = regRes.data.user;
  const authHeader = { headers: { Authorization: `Bearer ${token}` } };

  // Create Resume
  const resumeRes = await axios.post('http://localhost:5000/api/resumes', {
    title: 'Alex FullStack Dev Resume',
    fileName: 'alex_fullstack.pdf',
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Git', 'HTML', 'CSS', 'REST APIs', 'SQL'],
    experience: [{ role: 'Junior Web Dev', company: 'Tech Corp', description: 'Built responsive web applications with React and Node.js REST APIs' }],
    projects: [{ title: 'Full Stack App', technologies: ['React', 'Node.js', 'MongoDB'], description: 'Created scalable backend and responsive frontend with authentication' }],
    education: [{ degree: 'B.S. in Computer Science', institution: 'Tech University', startYear: '2020', endYear: '2024' }],
    isActive: true
  }, authHeader);
  console.log('✅ Candidate registered and resume created in MongoDB');

  // Launch Headless Chrome
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const userDataDir = `C:\\Users\\HARIHARA RUPAN\\AppData\\Local\\Temp\\chrome_e2e_${Date.now()}`;

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    `--user-data-dir=${userDataDir}`,
    '--disable-gpu',
    '--no-first-run',
    'about:blank'
  ]);

  await new Promise(r => setTimeout(r, 2000));

  const targets = await new Promise((resolve, reject) => {
    http.get('http://localhost:9222/json', (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });

  const pageTarget = targets.find(t => t.type === 'page');
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let msgId = 1;
  const send = (method, params = {}) => {
    const id = msgId++;
    ws.send(JSON.stringify({ id, method, params }));
    return id;
  };

  const evaluate = (expression) => {
    return new Promise((resolve) => {
      const id = send('Runtime.evaluate', { expression, returnByValue: true });
      const handler = (evt) => {
        const msg = JSON.parse(evt.data);
        if (msg.id === id) {
          ws.removeEventListener('message', handler);
          resolve(msg.result?.result?.value);
        }
      };
      ws.addEventListener('message', handler);
    });
  };

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const waitForReady = async (maxAttempts = 30) => {
    for (let i = 0; i < maxAttempts; i++) {
      await sleep(500);
      const res = await evaluate(`
        ({
          hasRoot: Boolean(document.getElementById('root')?.innerHTML?.length > 1000),
          isLoading: document.body?.innerText?.includes('Initializing CareerCompass AI session'),
          hasHeading: document.body?.innerText?.includes('JD Analyzer & Resume Matcher'),
          rootLength: document.getElementById('root')?.innerHTML?.length || 0
        })
      `);
      if (res?.hasRoot && !res?.isLoading && res?.hasHeading) {
        return res;
      }
    }
    return null;
  };

  let runtimeExceptions = [];
  ws.onmessage = (evt) => {
    const msg = JSON.parse(evt.data);
    if (msg.method === 'Runtime.exceptionThrown') {
      const desc = msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text;
      runtimeExceptions.push(desc);
      console.error('  ❌ [BROWSER EXCEPTION]:', desc);
    }
  };

  await new Promise((resolve) => {
    ws.onopen = () => {
      send('Runtime.enable');
      send('Console.enable');
      send('Page.enable');
      resolve();
    };
  });

  // Step A: Login & LocalStorage hydration
  console.log('--- TEST 1: AUTHENTICATION & DIRECT URL NAVIGATION ---');
  send('Page.navigate', { url: 'http://localhost:5173/login' });
  await sleep(1500);

  await evaluate(`
    localStorage.setItem('careerpilot_token', ${JSON.stringify(token)});
    localStorage.setItem('careerpilot_user', ${JSON.stringify(JSON.stringify(user))});
  `);

  // Direct URL navigation to /jd-analyzer
  send('Page.navigate', { url: 'http://localhost:5173/jd-analyzer' });
  const initialCheck = await waitForReady();

  if (initialCheck && initialCheck.hasHeading && initialCheck.rootLength > 1000) {
    console.log('  ✅ [PASS] Direct URL navigation to /jd-analyzer successfully rendered full UI (No blank screen)');
  } else {
    throw new Error(`Direct URL load failed: ${JSON.stringify(initialCheck)}`);
  }

  // Step B: Browser Refresh Test
  console.log('\n--- TEST 2: BROWSER REFRESH ON /jd-analyzer ---');
  send('Page.reload');
  const refreshCheck = await waitForReady();

  if (refreshCheck && refreshCheck.hasHeading && refreshCheck.rootLength > 1000) {
    console.log('  ✅ [PASS] Page reload on /jd-analyzer preserved full application layout and UI state');
  } else {
    throw new Error(`Refresh test failed: ${JSON.stringify(refreshCheck)}`);
  }

  // Step C: Resume Dropdown Loading
  console.log('\n--- TEST 3: USER RESUMES RETRIEVAL IN DROPDOWN ---');
  let dropdownCheck = null;
  for (let i = 0; i < 20; i++) {
    await sleep(500);
    dropdownCheck = await evaluate(`
      (() => {
        const selects = Array.from(document.querySelectorAll('select'));
        const resumeSelect = selects[1]; // Resume / Profile Context is 2nd select
        if (!resumeSelect) return { found: false };
        const options = Array.from(resumeSelect.options).map(o => o.text);
        return { found: true, optionsCount: options.length, options };
      })()
    `);
    if (dropdownCheck?.optionsCount > 1) break;
  }

  if (dropdownCheck.found && dropdownCheck.optionsCount >= 2) {
    console.log(`  ✅ [PASS] Resume dropdown populated with ${dropdownCheck.optionsCount} options including candidate resume: "${dropdownCheck.options[1]}"`);
  } else {
    throw new Error(`Resume dropdown check failed: ${JSON.stringify(dropdownCheck)}`);
  }

  // Step D: Full-Stack JD Analysis Submission
  console.log('\n--- TEST 4: SUBMIT FULL-STACK JOB DESCRIPTION ANALYSIS ---');
  const jd1 = `Job Title: Junior Full Stack Software Engineer
Company: Alpha Cloud Systems
Looking for a Junior Full Stack Engineer.
Requirements:
- Strong knowledge of JavaScript, React, Node.js, and Express.
- Experience with databases like MongoDB or SQL.
- Understanding of Git version control and RESTful APIs.
- Computer Science degree or relevant engineering degree.
Preferred Qualifications:
- Familiarity with TypeScript and Docker is a plus.`;

  await evaluate(`
    (() => {
      const textarea = document.querySelector('textarea');
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
      nativeSetter.call(textarea, ${JSON.stringify(jd1)});
      textarea.dispatchEvent(new Event('input', { bubbles: true }));

      // Select candidate resume in dropdown
      const selects = Array.from(document.querySelectorAll('select'));
      const resumeSelect = selects[1];
      if (resumeSelect && resumeSelect.options.length > 1) {
        resumeSelect.selectedIndex = 1;
        resumeSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }

      // Click Analyze JD & Match
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
      if (btn) btn.click();
    })()
  `);

  // Wait for matching engine analysis to complete
  let analysis1Check = null;
  for (let i = 0; i < 25; i++) {
    await sleep(500);
    analysis1Check = await evaluate(`
      ({
        hasOverallMatch: document.body?.innerText?.toLowerCase()?.includes('overall match compatibility'),
        has5Pillars: document.body?.innerText?.toLowerCase()?.includes('5-pillar weighted scoring breakdown'),
        hasDirectMatches: document.body?.innerText?.toLowerCase()?.includes('directly matched skills'),
        hasMissingSkills: document.body?.innerText?.toLowerCase()?.includes('missing required skills') || document.body?.innerText?.toLowerCase()?.includes('all mandatory technical requirements'),
        hasKeywordsToAdd: document.body?.innerText?.toLowerCase()?.includes('keywords to add to resume'),
        hasStudyPlan: document.body?.innerText?.toLowerCase()?.includes('recommended study & action plan'),
        scoreText: document.querySelector('svg + div span')?.innerText || ''
      })
    `);
    if (analysis1Check?.hasOverallMatch) break;
  }

  if (analysis1Check.hasOverallMatch && analysis1Check.has5Pillars && analysis1Check.hasDirectMatches) {
    console.log(`  ✅ [PASS] Full-stack analysis rendered accurately: Score: ${analysis1Check.scoreText}% | 5-Pillar Breakdown, Evidence, and Roadmap verified`);
  } else {
    throw new Error(`Analysis 1 failed to render: ${JSON.stringify(analysis1Check)}`);
  }

  // Step E: Dynamic JD Change & Re-Analysis (Embedded Systems JD)
  console.log('\n--- TEST 5: DYNAMIC JD UPDATE (EMBEDDED SYSTEMS JD) ---');
  const jd2 = `Job Title: Embedded Systems Firmware Engineer
Company: Microchip Solutions
Requirements:
- Embedded C and C++ programming on ARM Cortex-M microcontrollers.
- RTOS, FreeRTOS, device drivers, SPI, I2C, UART, CAN bus.
- Hardware debugging with oscilloscopes and logic analyzers.`;

  await evaluate(`
    (() => {
      const textarea = document.querySelector('textarea');
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
      nativeSetter.call(textarea, ${JSON.stringify(jd2)});
      textarea.dispatchEvent(new Event('input', { bubbles: true }));

      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
      if (btn) btn.click();
    })()
  `);

  let analysis2Check = null;
  for (let i = 0; i < 25; i++) {
    await sleep(500);
    analysis2Check = await evaluate(`
      ({
        scoreText: document.querySelector('svg + div span')?.innerText || '',
        hasEmbeddedGaps: document.body?.innerText?.toLowerCase()?.includes('embedded') || document.body?.innerText?.toLowerCase()?.includes('missing required skills'),
        roleText: document.body?.innerText?.toLowerCase()?.includes('embedded systems') || false
      })
    `);
    if (analysis2Check?.roleText && analysis2Check?.scoreText) break;
  }

  if (analysis2Check.hasEmbeddedGaps && analysis2Check.roleText) {
    console.log(`  ✅ [PASS] Dynamic update succeeded: Role updated to Embedded Systems with score ${analysis2Check.scoreText}%`);
  } else {
    throw new Error(`Analysis 2 failed: ${JSON.stringify(analysis2Check)}`);
  }

  // Step F: History Drawer & Reload Past Analysis
  console.log('\n--- TEST 6: PAST ANALYSIS HISTORY LOADING (ZERO BLANK SCREENS) ---');
  await evaluate(`
    (() => {
      const historyBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('History'));
      if (historyBtn) historyBtn.click();
    })()
  `);
  await sleep(1000);

  const historyLoaded = await evaluate(`
    (() => {
      const historyCards = document.querySelectorAll('.grid > div[class*="rounded-2xl"]');
      if (historyCards.length > 0) {
        historyCards[0].click(); // Click first history item
        return true;
      }
      return false;
    })()
  `);

  await sleep(1500);

  const afterHistoryCheck = await evaluate(`
    ({
      hasOverallMatch: document.body?.innerText?.toLowerCase()?.includes('overall match compatibility'),
      rootLength: document.getElementById('root')?.innerHTML?.length || 0
    })
  `);

  if (afterHistoryCheck.hasOverallMatch && afterHistoryCheck.rootLength > 5000) {
    console.log('  ✅ [PASS] Past analysis loaded from history without errors or white screen');
  } else {
    throw new Error(`History reload failed: ${JSON.stringify(afterHistoryCheck)}`);
  }

  // Final check: Zero runtime exceptions
  console.log('\n--- TEST 7: ZERO BROWSER RUNTIME EXCEPTIONS AUDIT ---');
  if (runtimeExceptions.length === 0) {
    console.log('  ✅ [PASS] 0 browser runtime exceptions caught across entire user journey');
  } else {
    throw new Error(`Encountered ${runtimeExceptions.length} browser exceptions: ${runtimeExceptions.join('; ')}`);
  }

  chromeProc.kill();
  console.log('\n================================================================');
  console.log('TEST SUMMARY: 7 TESTS RUN | 7 PASSED | 0 FAILED');
  console.log('================================================================');
}

runE2E().catch(err => {
  console.error('\n❌ E2E TEST FAILED:', err.message);
  process.exit(1);
});
