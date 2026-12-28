// Tests for the offline helper (sw.js): what a learner gets to see online, offline, after an update and after a broken release.
// No browser, no server: caches and the internet are made up here.   npm run test:sw
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const ROOT = new URL('..', import.meta.url), NEW = readFileSync(new URL('sw.js', ROOT), 'utf8');
const LIVE = execFileSync('git', ['show', (process.env.LIVE_VERSION || '99f3949') + ':sw.js'], { cwd: ROOT, maxBuffer: 1e7 }).toString();   /* the helper learners had before this one */
const BASE = 'https://x.io/app/', html = v => `<!DOCTYPE html><title>Chinese Unlocked</title>${v}</body></html>\n`;
const wait = ms => new Promise(r => setTimeout(r, ms));

/* one device: its storage stays, the helper on it can be replaced */
function device() {
  const store = new Map(), D = { store, net: { page: 'v1', off: false, delay: 0, asked: [], body: null }, full: false };
  const url = r => new URL(typeof r === 'string' ? r : r.url, BASE).href;
  class Cache {
    constructor() { this.m = new Map(); }
    async match(r) { const x = this.m.get(url(r)); return x && x.clone(); }
    async put(r, res) { const b = await res.arrayBuffer(); if (D.full && b.byteLength > 1 && /app\/$/.test(url(r))) throw new Error('QuotaExceededError'); this.m.set(url(r), new Response(b, { headers: res.headers })); }
    async add(r) { const res = await D.fetch(r); if (!res.ok) throw new Error('add'); await this.put(r, res); }
    async addAll(l) { await Promise.all(l.map(r => this.add(r))); }
    async delete(r) { return this.m.delete(url(r)); }
    async keys() { return [...this.m.keys()].map(u => ({ url: u })); }
  }
  D.caches = {
    open: async n => { if (!store.has(n)) store.set(n, new Cache()); return store.get(n); }, keys: async () => [...store.keys()], delete: async n => store.delete(n),
    match: async r => { for (const c of store.values()) { const h = await c.match(r); if (h) return h; } },
  };
  D.fetch = async r => {
    const u = new URL(url(r)); D.net.asked.push(u.href); if (D.net.delay) await wait(D.net.delay); if (D.net.off) throw new TypeError('Failed to fetch');
    if (u.href === BASE || u.pathname === '/app/index.html') return new Response(D.net.body ?? html(D.net.page), { status: D.net.status || 200, headers: { etag: '"' + D.net.page + '"', 'Content-Type': 'text/html' } });
    return new Response('file ' + u.pathname);
  };
  const settle = async list => { for (let n = -1; n !== list.length;) { n = list.length; await Promise.all(list); } };
  D.install = async code => {
    const on = {}, self = { location: new URL('sw.js', BASE), registration: { scope: BASE }, addEventListener: (k, f) => { on[k] = f; }, skipWaiting() {}, clients: { claim: async () => {} } };
    vm.runInContext(code, vm.createContext({ self, location: self.location, caches: D.caches, fetch: D.fetch, URL, Response, Promise, setTimeout, console }));
    D.on = on; for (const k of ['install', 'activate']) { const l = []; on[k]({ waitUntil: p => l.push(p) }); await settle(l); }
  };
  D.raw = async (u, o = {}) => {
    const l = []; let r = null;
    D.on.fetch({ request: { url: url(u), method: 'GET', mode: 'cors', cache: 'default', headers: new Headers(), ...o }, respondWith: p => { r = p; l.push(Promise.resolve(p).catch(() => {})); }, waitUntil: p => l.push(p) });
    return { text: r ? await (await r).text() : null, rest: () => settle(l) };
  };
  /* opens the app; started = its first screen appeared */
  D.open = async (u = './', { started = true, ...o } = {}) => {
    const r = await D.raw(u, { mode: 'navigate', ...o }); await r.rest();
    if (started && D.on.message) { const l = []; D.on.message({ data: { zhUp: 1 }, waitUntil: p => l.push(p) }); await settle(l); }
    return (r.text.match(/<\/title>(.*?)<\/body>/) || [, r.text])[1];
  };
  return D;
}
const moved = async () => { const D = device(); await D.install(LIVE); await D.open(); await D.install(NEW); return D; };

test('the built page passes the check that lets it replace the saved copy', () => {
  const t = readFileSync(new URL('index.html', ROOT), 'utf8'), good = new Function(NEW.match(/function good\(t\) \{.*\}/)[0] + ';return good')();
  assert.ok(good(t)); assert.ok(!good(t.slice(0, -4000)), 'half a download'); assert.ok(!good('<html>Wi-Fi login</html>')); assert.match(t, /postMessage\(\{ zhUp: 1 \}\)/);
});
test('coming from the live version: opens, works offline, and gets the next release', async () => {
  const D = await moved(); assert.equal(await D.open(), 'v1');
  D.net.off = true; assert.equal(await D.open(), 'v1'); assert.equal(await D.open('./?go=friends'), 'v1'); assert.equal(await D.open('index.html'), 'v1');
  D.net.off = false; D.net.page = 'v2'; assert.equal(await D.open(), 'v1', 'the saved copy first'); assert.equal(await D.open(), 'v2', 'the new one at the next opening');
});
test('the update of the helper itself already brings the newest page', async () => {
  const D = device(); await D.install(LIVE); await D.open(); D.net.page = 'v2'; await D.install(NEW); assert.equal(await D.open(), 'v2');
});
test('helper updated while the internet fails: the page saved by the live version still opens offline', async () => {
  const D = device(); await D.install(LIVE); await D.open(); D.net.off = true; await D.install(NEW); assert.equal(await D.open(), 'v1');
});
test('the saved copy does not wait for a slow server', async () => {
  const D = await moved(); await D.open(); D.net.delay = 400; const t = Date.now(), r = await D.raw('./', { mode: 'navigate' }); assert.ok(Date.now() - t < 200); assert.match(r.text, /v1/); await r.rest();
});
test('nothing changed: the page is not saved again', async () => {
  const D = await moved(); await D.open(); const c = await D.caches.open('cu-core-v2'), put = c.put.bind(c); let n = 0; c.put = (k, r) => { if (String(k) === BASE) n++; return put(k, r); };
  await D.open(); assert.equal(n, 0);
});
test('a page that never got to its first screen: the next opening asks the server first', async () => {
  const D = await moved(); D.net.page = 'broken'; await D.open(); assert.equal(await D.open('./', { started: false }), 'broken');
  D.net.page = 'fixed'; assert.equal(await D.open(), 'fixed');
});
test('refresh by hand brings the newest page, or the saved one offline', async () => {
  const D = await moved(); D.net.page = 'v2'; assert.equal(await D.open('./', { cache: 'no-cache' }), 'v2'); D.net.off = true; assert.equal(await D.open('./', { cache: 'no-cache' }), 'v2');
});
test('refresh on a very slow line falls back to the saved copy after 3 seconds', async () => {
  const D = await moved(); D.net.page = 'v2'; D.net.delay = 4000; const t = Date.now(), r = await D.raw('./', { mode: 'navigate', cache: 'no-cache' });
  assert.match(r.text, /v1/); assert.ok(Date.now() - t < 3600); await r.rest(); D.net.delay = 0; assert.equal(await D.open(), 'v2', 'the download went on in the background');
});
test('error page, login page or half a page never replaces the saved copy', async () => {
  const D = await moved();
  for (const [body, status] of [['<html>404 Chinese Unlocked</html>', 404], ['<html>Wi-Fi login</html>', 200], [html('v2').slice(0, 60), 200]]) { D.net.page = 'x' + status + body.length; D.net.body = body; D.net.status = status; await D.open(); assert.equal(await D.open(), 'v1'); }
});
test('no room to save a new page: the learner is not stuck on the old one', async () => {
  const D = await moved(); D.full = true; D.net.page = 'v2'; await D.open(); assert.equal(await D.open(), 'v2');
  D.full = false; await D.open(); D.net.off = true; assert.equal(await D.open(), 'v2');
});
test('switch PAGE_FIRST off: the server is asked first again, offline still works', async () => {
  const D = await moved(); await D.install(NEW.replace('PAGE_FIRST = true', 'PAGE_FIRST = false')); D.net.page = 'v2'; assert.equal(await D.open(), 'v2'); D.net.off = true; assert.equal(await D.open(), 'v2');
});
test('new data version: the open old page keeps its data, then the old caches go', async () => {
  const D = await moved(); await D.open(); D.net.page = 'v2'; await D.install(NEW.replace("VERSION = 'v2'", "VERSION = 'v3'").replaceAll('?v=1', '?v=2'));
  D.net.asked.length = 0; await (await D.raw('data/db.bin?v=1')).rest(); assert.deepEqual(D.net.asked, []);
  assert.equal(await D.open(), 'v2'); assert.deepEqual((await D.caches.keys()).sort(), ['cu-big-v3', 'cu-core-v3']);
});
test('data already on the device is not downloaded again; page copies saved per link are removed', async () => {
  const D = device(); await D.install(LIVE); await D.open(); await D.open('./?invite=ABC'); D.net.asked.length = 0; await D.install(NEW);
  assert.ok(!D.net.asked.some(u => /data\//.test(u))); await D.open(); const k = (await (await D.caches.open('cu-core-v2')).keys()).map(r => r.url); assert.ok(k.includes(BASE)); assert.ok(!k.some(u => /invite/.test(u)));
});
