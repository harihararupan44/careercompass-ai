const { spawn } = require('child_process');
const http = require('http');

async function testBrowser() {
  const timestamp = Date.now();
  const testEmail = `cdp_user_${timestamp}@test.careercompass.ai`;
  const testPass = 'Password123!';

  // 1. Register candidate via backend API
  const regRes = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'CDP Candidate',
      email: testEmail,
      password: testPass,
      targetRole: 'Full Stack Developer'
    })
  });
  const regData = await regRes.json();
  const token = regData.token;
  console.log('Registered candidate:', regData.user?.email);

  // 2. Add verified skills to profile so profile matching succeeds
  await fetch('http://localhost:5000/api/users/profile', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Express'],
      bio: 'Full Stack Engineer with 2 years of experience in JavaScript, React, and Node.js.',
      experience: [
        { title: 'Full Stack Developer', company: 'WebTech', description: 'Built React apps and Node.js APIs' }
      ],
      projects: [
        { title: 'React E-Commerce', description: 'Full stack app with React and Node.js' }
      ],
      education: [
        { degree: 'Bachelor of Computer Science', field: 'Computer Science' }
      ]
    })
  });

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const userDataDir = `C:\\Users\\HARIHARA RUPAN\\AppData\\Local\\Temp\\chrome_jd_test_${Date.now()}`;

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9235',
    `--user-data-dir=${userDataDir}`,
    '--disable-gpu',
    '--no-first-run',
    'http://localhost:5173/login'
  ]);

  await new Promise(r => setTimeout(r, 2000));

  const targets = await new Promise((resolve, reject) => {
    http.get('http://localhost:9235/json', (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });

  const pageTarget = targets.find(t => t.type === 'page');
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);

  let msgId = 1;
  const send = (method, params = {}) => {
    return new Promise((resolve) => {
      const id = msgId++;
      const handler = (evt) => {
        const msg = JSON.parse(evt.data);
        if (msg.id === id) {
          ws.removeEventListener('message', handler);
          resolve(msg.result);
        }
      };
      ws.addEventListener('message', handler);
      ws.send(JSON.stringify({ id, method, params }));
    });
  };

  await new Promise(resolve => ws.onopen = resolve);
  await send('Runtime.enable');
  await send('Page.enable');

  // Wait for login page inputs
  for (let i = 0; i < 20; i++) {
    const check = await send('Runtime.evaluate', {
      expression: `!!document.querySelector('input[type="email"]')`,
      returnByValue: true
    });
    if (check.result?.value === true) break;
    await new Promise(r => setTimeout(r, 500));
  }

  // Fill login form
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const emailInput = document.querySelector('input[type="email"]');
        const passInput = document.querySelector('input[type="password"]');
        const emailSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        emailSetter.call(emailInput, ${JSON.stringify(testEmail)});
        emailInput.dispatchEvent(new Event('input', { bubbles: true }));
        emailInput.dispatchEvent(new Event('change', { bubbles: true }));

        const passSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        passSetter.call(passInput, ${JSON.stringify(testPass)});
        passInput.dispatchEvent(new Event('input', { bubbles: true }));
        passInput.dispatchEvent(new Event('change', { bubbles: true }));

        const submitBtn = document.querySelector('button[type="submit"]');
        submitBtn.click();
      })()
    `
  });

  // Wait for redirection after login (up to 15 seconds)
  for (let i = 0; i < 30; i++) {
    const check = await send('Runtime.evaluate', {
      expression: `window.location.pathname !== '/login'`,
      returnByValue: true
    });
    if (check.result?.value === true) break;
    await new Promise(r => setTimeout(r, 500));
  }

  console.log('Login successful! Navigating to /jd-analyzer...');
  await send('Page.navigate', { url: 'http://localhost:5173/jd-analyzer' });

  // Wait for JD Analyzer page to render
  for (let i = 0; i < 20; i++) {
    const check = await send('Runtime.evaluate', {
      expression: `!!document.querySelector('textarea')`,
      returnByValue: true
    });
    if (check.result?.value === true) break;
    await new Promise(r => setTimeout(r, 500));
  }

  // STEP 1: Empty JD initial state
  const step1 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
        return {
          h1: document.querySelector('h1')?.innerText,
          textareaPresent: !!document.querySelector('textarea'),
          btnDisabled: btn ? btn.disabled : null
        };
      })()
    `,
    returnByValue: true
  });
  console.log('✅ Step 1 (Empty JD Initial State):', step1.result?.value);

  // STEP 2: Gibberish input verification
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const ta = document.querySelector('textarea');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
        setter.call(ta, '123456789 !!!!! asdfghjkl');
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      })()
    `
  });
  await new Promise(r => setTimeout(r, 600));

  const step2 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
        return {
          hasBanner: document.body.innerText.includes('Invalid Job Description. Please enter a valid job description containing meaningful role requirements.'),
          btnDisabled: btn ? btn.disabled : null
        };
      })()
    `,
    returnByValue: true
  });
  console.log('✅ Step 2 (Gibberish Input State):', step2.result?.value);

  // STEP 3: Valid JD input verification
  const validJdText = `We are looking for a Full Stack Software Engineer to join our core product engineering team.
Responsibilities:
- Build and maintain modern user interfaces with React and Tailwind CSS.
- Develop robust REST APIs using Node.js, Express, and SQL databases.
- Write unit tests and participate in technical design reviews.
Requirements:
- Bachelor's degree in Computer Science or related technical discipline.
- Strong knowledge of JavaScript, React, Node.js, and SQL.`;

  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const ta = document.querySelector('textarea');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value").set;
        setter.call(ta, ${JSON.stringify(validJdText)});
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      })()
    `
  });
  await new Promise(r => setTimeout(r, 600));

  const step3 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
        return {
          hasBanner: document.body.innerText.includes('Invalid Job Description. Please enter a valid job description containing meaningful role requirements.'),
          btnDisabled: btn ? btn.disabled : null
        };
      })()
    `,
    returnByValue: true
  });
  console.log('✅ Step 3 (Valid JD Input State):', step3.result?.value);

  // STEP 4: Click Analyze button and verify 4-pillar scoring card
  await send('Runtime.evaluate', {
    expression: `
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze JD & Match'));
        btn.click();
      })()
    `
  });

  // Poll for 4-pillar scoring card in UI
  for (let i = 0; i < 25; i++) {
    const checkResults = await send('Runtime.evaluate', {
      expression: `document.body.innerText.toLowerCase().includes('4-pillar weighted scoring breakdown')`,
      returnByValue: true
    });
    if (checkResults.result?.value === true) break;
    await new Promise(r => setTimeout(r, 500));
  }

  const step4 = await send('Runtime.evaluate', {
    expression: `
      (() => {
        const text = document.body.innerText;
        return {
          bodyHas4Pillars: text.toLowerCase().includes('4-pillar weighted scoring breakdown'),
          hasTechSkills: text.includes('Required Tech Skills (45%)'),
          hasExperience: text.includes('Relevant Experience (25%)'),
          hasProjects: text.includes('Project Evidence (20%)'),
          hasEducation: text.includes('Education & Qualifications (10%)')
        };
      })()
    `,
    returnByValue: true
  });
  console.log('✅ Step 4 (4-Pillar Results Rendered in UI):', step4.result?.value);

  ws.close();
  chromeProc.kill();

  const allPassed = (
    step1.result?.value?.btnDisabled === true &&
    step2.result?.value?.hasBanner === true &&
    step2.result?.value?.btnDisabled === true &&
    step3.result?.value?.hasBanner === false &&
    step3.result?.value?.btnDisabled === false &&
    step4.result?.value?.bodyHas4Pillars === true &&
    step4.result?.value?.hasTechSkills === true &&
    step4.result?.value?.hasExperience === true &&
    step4.result?.value?.hasProjects === true &&
    step4.result?.value?.hasEducation === true
  );

  console.log(allPassed ? '\n🎉 FULL END-TO-END BROWSER TEST PASSED!' : '\n❌ FULL END-TO-END BROWSER TEST FAILED!');
  process.exit(allPassed ? 0 : 1);
}

testBrowser().catch(err => {
  console.error(err);
  process.exit(1);
});
