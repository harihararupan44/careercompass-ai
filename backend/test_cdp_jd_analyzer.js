const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const jwt = require(path.join(__dirname, 'node_modules/jsonwebtoken'));

async function run() {
  const token = jwt.sign({ id: '6abb87ed2ef5890eaee22789' }, 'careerpilot_dev_jwt_secret_key_2026', { expiresIn: '30d' });
  const user = {
    id: '6abb87ed2ef5890eaee22789',
    _id: '6abb87ed2ef5890eaee22789',
    name: 'HHR',
    email: 'harihara@gmail.com',
    role: 'student'
  };

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const userDataDir = `C:\\Users\\HARIHARA RUPAN\\AppData\\Local\\Temp\\chrome_debug_${Date.now()}`;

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

  ws.onopen = async () => {
    send('Runtime.enable');
    send('Console.enable');
    send('Page.enable');
    send('Page.navigate', { url: 'http://localhost:5173/login' });
  };

  let step = 0;

  ws.onmessage = async (evt) => {
    const msg = JSON.parse(evt.data);

    if (msg.method === 'Runtime.consoleAPICalled') {
      const args = (msg.params.args || []).map(a => a.value || a.description || JSON.stringify(a)).join(' ');
      console.log(`[BROWSER CONSOLE ${msg.params.type.toUpperCase()}]`, args);
    }

    if (msg.method === 'Runtime.exceptionThrown') {
      console.error('[BROWSER RUNTIME EXCEPTION CAUGHT!]:', JSON.stringify(msg.params.exceptionDetails, null, 2));
    }

    if (msg.method === 'Page.loadEventFired') {
      if (step === 0) {
        step = 1;
        console.log('Login loaded. Injecting localStorage for harihara@gmail.com...');
        send('Runtime.evaluate', {
          expression: `
            localStorage.setItem('careerpilot_token', ${JSON.stringify(token)});
            localStorage.setItem('careerpilot_user', ${JSON.stringify(JSON.stringify(user))});
          `
        });

        setTimeout(() => {
          console.log('Navigating directly to /jd-analyzer as harihara@gmail.com...');
          send('Page.navigate', { url: 'http://localhost:5173/jd-analyzer' });
        }, 500);
      } else if (step === 1) {
        step = 2;
        console.log('JD Analyzer loaded for harihara@gmail.com!');

        setTimeout(() => {
          send('Runtime.evaluate', {
            expression: `
              ({
                title: document.title,
                url: window.location.href,
                rootHtmlLength: document.getElementById('root')?.innerHTML?.length || 0,
                rootTextSnippet: document.getElementById('root')?.innerText?.slice(0, 300) || '',
                bodySnippet: document.body?.innerText?.slice(0, 300) || ''
              })
            `,
            returnByValue: true
          });
        }, 2000);

        setTimeout(() => {
          chromeProc.kill();
          process.exit(0);
        }, 5000);
      }
    }

    if (msg.result && msg.result.result && msg.result.result.value) {
      console.log('[PAGE INSPECTION RESULT]:', msg.result.result.value);
    }
  };
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
