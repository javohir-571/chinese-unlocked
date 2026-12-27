// Helpers for sync.test.mjs: serves the app (this version and the one published before step 3) with a made-up sign-in and the
// local Firestore emulator, and drives separate "devices" in a hidden Chrome. Nothing here can reach the real database.
import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import os from 'node:os'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..'), PROJECT = 'demo-chinese-unlocked', EMU = { host: '127.0.0.1', port: +(process.env.FIRESTORE_EMULATOR_HOST || ':8080').split(':').pop() };
export const OLD = process.env.OLD_VERSION || 'de17d08';   /* the last version before safe sync */
export const PREV = process.env.PREV_VERSION || 'faabb04';   /* the last version before review lessons / learned words (learning.test.mjs) */
export const sleep = ms => new Promise(r => setTimeout(r, ms));
const sdk = fs.readFileSync(ROOT + '/src/vendor/firebase-sdk.html', 'utf8'), fake = fs.readFileSync(HERE + '/fake-firebase.js', 'utf8'), clock = fs.readFileSync(HERE + '/fake-clock.js', 'utf8');
function page(html) {
  if (html.split(sdk).length !== 2) throw new Error('sign-in part not found'); if (!html.includes('projectId:"learn-chinese-57861"')) throw new Error('project not found');
  if (!html.includes('<head>')) throw new Error('head not found');
  return Buffer.from(html.replace('<head>', () => '<head><script>' + clock + '</script>').split(sdk).join('<script>' + fake.replace(/<\/script/gi, '<\\/script') + '</script>\n').replace('projectId:"learn-chinese-57861"', `projectId:"${PROJECT}"`));
}
const past = v => page(execFileSync('git', ['-C', ROOT, 'show', v + ':index.html'], { maxBuffer: 3e7 }).toString('utf8'));
const pages = { new: page(fs.readFileSync(ROOT + '/index.html', 'utf8')), old: past(OLD), prev: past(PREV) };
export const net = {};   /* per device: {off, reads, writes, delay, lose} */
export const N = d => (net[d] = net[d] || { off: false, reads: 0, writes: {}, log: [] });
const srv = http.createServer((q, s) => {
  const u = new URL(q.url, 'http://x'), m = /^\/db\/([^/]+)(\/v1\/.*)$/.exec(u.pathname);
  if (m) {
    const n = N(m[1]); if (n.off) { q.resume(); q.socket.destroy(); return; }
    const chunks = []; q.on('data', c => chunks.push(c)); q.on('end', async () => {
      const body = Buffer.concat(chunks); if (n.delay) await sleep(n.delay);
      const r = http.request({ ...EMU, path: m[2] + u.search, method: q.method, headers: { ...q.headers, host: 'localhost', 'content-length': body.length } }, x => {
        const out = []; x.on('data', c => out.push(c)); x.on('end', () => {
          if (q.method === 'GET') n.reads++; else if (x.statusCode === 200) { const names = q.method === 'DELETE' ? [m[2]] : (JSON.parse(body || '{}').writes || []).map(w => w.update.name); names.forEach(nm => { const c = nm.split('/documents/')[1].split('/')[0]; n.writes[c] = (n.writes[c] || 0) + 1; n.log.push([Date.now(), c]); }); }
          if (n.lose && /:commit$/.test(m[2]) && /\/progress\//.test(body)) { n.lose--; s.socket.destroy(); return; }   /* saved, but the answer never arrives */
          s.writeHead(x.statusCode, { 'Content-Type': 'application/json' }); s.end(Buffer.concat(out));
        });
      }); r.on('error', () => s.destroy()); r.end(body);
    }); return;
  }
  const p = decodeURIComponent(u.pathname).slice(1) || 'new.html', v = /^(new|old|prev)\.html$/.exec(p);
  if (v) { s.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); return s.end(pages[v[1]]); }
  const f = path.resolve(ROOT, p); if (!/^(data|icons)[\\/]/.test(path.relative(ROOT, f)) || !fs.existsSync(f)) { s.writeHead(404); return s.end(); }
  s.writeHead(200); s.end(fs.readFileSync(f));
});
await new Promise(r => srv.listen(0, '127.0.0.1', r));
const BASE = `http://localhost:${srv.address().port}/`;

/* ---------- the stand-in database, seen from the test (as administrator) ---------- */
const DOCS = `http://${EMU.host}:${EMU.port}/v1/projects/${PROJECT}/databases/(default)/documents`, H = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
export async function wipe() { await fetch(`http://${EMU.host}:${EMU.port}/emulator/v1/projects/${PROJECT}/databases/(default)/documents`, { method: 'DELETE' }); }
export async function cloud(uid) { const r = await fetch(DOCS + '/progress/' + uid, { headers: H }); if (r.status === 404) return null; const d = JSON.parse((await r.json()).fields.data.stringValue), o = {}; for (const k in d) { try { o[k] = JSON.parse(d[k]); } catch { o[k] = d[k]; } } return o; }
export async function userDoc(uid) { const r = await fetch(DOCS + '/users/' + uid, { headers: H }); return r.status === 404 ? null : (await r.json()).fields; }
export async function seed(uid, data, name) {
  const pack = {}; for (const k in data) pack[k] = typeof data[k] === 'string' ? data[k] : JSON.stringify(data[k]);
  const w = [{ update: { name: `projects/${PROJECT}/databases/(default)/documents/progress/${uid}`, fields: { data: { stringValue: JSON.stringify(pack) }, updated: { timestampValue: new Date().toISOString() } } } },
    { update: { name: `projects/${PROJECT}/databases/(default)/documents/users/${uid}`, fields: { name: { stringValue: name || uid }, email: { stringValue: uid.toLowerCase() + '@example.com' }, status: { stringValue: 'student' }, level: { integerValue: '1' }, streak: { integerValue: '0' }, createdAt: { timestampValue: '2026-11-01T00:00:00Z' }, lastActive: { timestampValue: '2026-12-01T00:00:00Z' } } } }];
  const r = await fetch(DOCS + ':commit', { method: 'POST', headers: H, body: JSON.stringify({ writes: w }) }); if (!r.ok) throw new Error(await r.text());
}

/* ---------- a hidden Chrome; every device = its own storage ---------- */
const CHROME = process.env.CHROME || ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f => fs.existsSync(f));
const tmp = process.env.SYNC_TMP || path.join(ROOT, '.claude'), prof = fs.mkdtempSync(path.join(fs.existsSync(tmp) ? tmp : os.tmpdir(), 'sync-test-'));
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: 'ignore' });
let port; for (let i = 0; i < 75 && !port; i++) { await sleep(200); try { port = fs.readFileSync(prof + '/DevToolsActivePort', 'utf8').split('\n'); } catch {} }
if (!port) throw new Error('Chrome did not start');
const ws = new WebSocket(`ws://127.0.0.1:${port[0]}${port[1]}`); await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pend = new Map(), sess = new Map();
ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); return; } const t = sess.get(d.sessionId); if (t) t.event(d); });
const send = (method, params = {}, sessionId) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
export const problems = [];   /* code errors seen on any page */

export async function device(name) {
  const c = (await send('Target.createBrowserContext')).result.browserContextId; N(name);
  const dev = { name, async tab(ver = 'new', o = {}) {
    const url = `${BASE}${ver}.html?dev=${name}${o.speed ? '&speed=' + o.speed : ''}`, t = (await send('Target.createTarget', { url: 'about:blank', browserContextId: c, width: 390, height: 844, newWindow: true })).result.targetId;
    const s = (await send('Target.attachToTarget', { targetId: t, flatten: true })).result.sessionId, x = { loads: 0, t };
    x.event = d => {
      if (d.method === 'Page.loadEventFired') x.loads++;
      if (d.method === 'Runtime.exceptionThrown') problems.push(name + ' ' + ver + ': ' + (d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text).split('\n')[0]);
      if (d.method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: true }, s);
    };
    sess.set(s, x); for (const m of ['Page.enable', 'Runtime.enable', 'Network.enable']) await send(m, {}, s);
    await send('Network.setBlockedURLs', { urls: ['*googleapis.com*', '*gstatic.com*', '*workers.dev*', '*jsdelivr*', '*mymemory*'] }, s);
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true }, s); await send('Emulation.setFocusEmulationEnabled', { enabled: true }, s);
    x.ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }, s); if (r.result?.exceptionDetails) throw new Error(name + ': ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text) + '\n in ' + e); if (r.error) throw new Error(r.error.message); return r.result?.result?.value; };
    x.until = async (e, why, ms = 20000) => { const t0 = Date.now(); for (;;) { let v; try { v = await x.ev(e); } catch (er) { v = null; } if (v) return v; if (Date.now() - t0 > ms) throw new Error(`${name}: waited for ${why || e}`); await sleep(150); } };
    x.go = async (v2 = ver, setup) => { ver = v2; const n = x.loads; if (setup) await x.ev(setup); await send('Page.navigate', { url: `${BASE}${v2}.html?dev=${name}${o.speed ? '&speed=' + o.speed : ''}` }, s); for (let i = 0; i < 200 && x.loads === n; i++) await sleep(100); await x.until("typeof __zhCloud === 'object' && !!window.__zh", 'the app'); };
    x.synced = () => x.until('__zhCloud.ready()' + (ver !== 'old' ? " && !!zhStore.get('zh-sync') && !!JSON.parse(zhStore.get('zh-sync')).ut" : ''), 'the first sync');
    x.signIn = async uid => { await x.ev(`__test.signIn(${JSON.stringify(uid)})`); };
    x.hide = async () => { await x.ev("Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>'hidden'});Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))"); };
    x.unhide = async () => { await x.ev("delete document.visibilityState;delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))"); };
    x.ls = async () => JSON.parse(await x.ev("JSON.stringify(Object.fromEntries(Object.keys(localStorage).map(k=>{let v=localStorage[k];try{v=JSON.parse(v)}catch(e){}return [k,v]})))"));
    x.shot = async f => { const r = await send('Page.captureScreenshot', { format: 'png' }, s); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(r.result.data, 'base64')); };
    x.close = async () => { await send('Target.closeTarget', { targetId: t }); };
    await x.go(ver); return x;
  } };
  dev.end = () => send('Target.disposeBrowserContext', { browserContextId: c });
  return dev;
}
export async function finish() { const gone = new Promise(r => ch.once('exit', r)); send('Browser.close').catch(() => {}); await Promise.race([gone, sleep(15000)]); ch.kill(); ws.close(); srv.close(); srv.closeAllConnections(); await sleep(800); for (let i = 0; i < 6; i++) { try { fs.rmSync(prof, { recursive: true, force: true }); break; } catch { await sleep(700); } } }
/* waits until f() is true */
export async function eventually(f, why, ms = 20000) { const t0 = Date.now(); let last; for (;;) { try { last = await f(); if (last) return last; } catch (e) { last = e.message; } if (Date.now() - t0 > ms) throw new Error('waited for: ' + why + ' (last: ' + JSON.stringify(last) + ')'); await sleep(200); } }

/* ---------- things a learner does (the app's own functions) ---------- */
export const DO = {
  profile: (n, lv = 1) => `localStorage.setItem('zh-profile', '${JSON.stringify({ name: n, level: lv })}');localStorage.setItem('zh-guide','2');`,
  lesson: k => `PROG.intro=true;PROG['${k}']={b:4,c:1,d:5,t:5};sv2();`,
  tick: w => `curLv=1;if((learned[1]||[]).indexOf('${w}')<0)toggleWord('${w}');`, untick: w => `curLv=1;if((learned[1]||[]).indexOf('${w}')>=0)toggleWord('${w}');`,
  day: d => `__zh.ACT.d['${d}']={a:5,s:300};__zh.saveAct();`,
  note: (id, body, upd) => `__zh.NS.list=__zh.NS.list.filter(n=>n.id!=='${id}').concat([{id:'${id}',title:'${id}',body:'${body}',ts:1,upd:${upd || 'Date.now()'}}]);__zh.noteSave();`,
};
