const { spawn } = require('child_process');
const http = require('http');

async function test() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const userDataDir = `C:\\Users\\HARIHARA RUPAN\\AppData\\Local\\Temp\\chrome_jd_debug_${Date.now()}`;

  const chromeProc = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9229',
    `--user-data-dir=${userDataDir}`,
    '--disable-gpu',
    '--no-first-run',
    'http://localhost:5173/jd-analyzer'
  ]);

  await new Promise(r => setTimeout(r, 2000));

  const targets = await new Promise((resolve, reject) => {
    http.get('http://localhost:9229/json', (res) => {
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

  await new Promise(r => setTimeout(r, 3000));

  const check = await send('Runtime.evaluate', {
    expression: `
      ({
        href: window.location.href,
        pathname: window.location.pathname,
        hasTextarea: !!document.querySelector('textarea'),
        hasH1: document.querySelector('h1')?.innerText || null,
        bodyTextSnippet: document.body.innerText.slice(0, 200)
      })
    `,
    returnByValue: true
  });

  console.log('Direct Navigation Result:', check.result?.value);

  ws.close();
  chromeProc.kill();
}

test().catch(console.error);
