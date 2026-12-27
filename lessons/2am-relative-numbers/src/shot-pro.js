
const { spawn } = require('child_process');
const fs = require('fs');
const PORT = 9344;
const OUT = '/workspace/lessons/screenshots-pro/';
const URL = 'file:///workspace/lessons/algeria-2am-relative-numbers-lesson-pro.html';
const chrome = spawn('google-chrome', ['--headless=new','--disable-gpu','--no-sandbox','--hide-scrollbars','--remote-debugging-port='+PORT,'--user-data-dir=/tmp/lesson-chrome-pro','--window-size=1280,800','about:blank'], {stdio:'ignore'});
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function getWs(){ for(let i=0;i<40;i++){ try{ const r = await fetch('http://127.0.0.1:'+PORT+'/json'); const l = await r.json(); const p = l.find(t => t.type==='page'); if(p) return p.webSocketDebuggerUrl; }catch(e){} await sleep(250);} throw new Error('no chrome'); }
(async () => {
  const ws = new WebSocket(await getWs());
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}; const errors = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if(m.id && pending[m.id]){ pending[m.id](m); delete pending[m.id]; }
    if(m.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(m.params.exceptionDetails).slice(0,400));
    if(m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(JSON.stringify(m.params.args).slice(0,300)); };
  const send = (method, params={}) => new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({id:i, method, params})); });
  const evalJs = async (expr) => { const r = await send('Runtime.evaluate', {expression: expr, awaitPromise: true, returnByValue: true}); if(r.result && r.result.exceptionDetails) errors.push('EVAL ' + expr + ' :: ' + JSON.stringify(r.result.exceptionDetails).slice(0,300)); return r.result && r.result.result ? r.result.result.value : undefined; };
  const shot = async (name) => { const r = await send('Page.captureScreenshot', {format:'png'}); fs.writeFileSync(OUT + name, Buffer.from(r.result.data, 'base64')); console.log('shot', name); };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {width:1280, height:800, deviceScaleFactor:1, mobile:false});
  await send('Page.navigate', {url: URL}); await sleep(1500);
  const steps = JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
  for(const st of steps){
    if(st.js){ globalThis.__last = await evalJs(st.js); }
    if(st.wait) await sleep(st.wait);
    if(st.shot) await shot(st.shot);
  }
  console.log('LAST:', JSON.stringify(globalThis.__last)); console.log('ERRORS:', JSON.stringify(errors));
  ws.close(); chrome.kill(); process.exit(0);
})().catch(e => { console.error(e); chrome.kill(); process.exit(1); });
