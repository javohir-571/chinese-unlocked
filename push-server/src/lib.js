/* Chinese Unlocked: phone notification sender (a free Cloudflare Worker).

   What it sends (standard Web Push, no Firebase Messaging needed):
     - "X wants to be your friend"         when someone sends a friend request (the app calls /friend)
     - "A new learner joined"               to the owner only, when a new account is made (the app calls /joined)
     - a daily study reminder               every hour a timer checks who has their reminder hour now
                                            and has not studied yet today (the app reports /studied)

   Every call carries the learner's Firebase sign-in token, checked here against Google's public keys.
   Facts are double-checked in Firestore with the caller's own token, so nothing has to be trusted:
     - owner?        users/{uid}.status == 'owner'
     - new account?  users/{uid}.createdAt is less than 30 minutes old (and only once per account)
     - friend code?  codes/{code}.uid is the person being asked (the same proof the Firestore rules ask for)
   Stored here (D1 database, see schema.sql): the browser's push address per device, language, time zone,
   reminder hour, and the last day the learner studied. Nothing else.

   Secrets (set with `wrangler secret put`): VAPID_PRIVATE.  Settings: wrangler.toml [vars]. */

const te = new TextEncoder();
const b64u = {
  enc(buf) { let s = ''; for (const x of new Uint8Array(buf)) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); },
  dec(str) { str = String(str).replace(/-/g, '+').replace(/_/g, '/'); while (str.length % 4) str += '='; const s = atob(str), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; },
};
function concat(...a) { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; }

/* ---------- texts (English / Russian) ---------- */
const TXT = {
  friend: [['👥 Friend request', '%n% wants to be your friend'], ['👥 Заявка в друзья', '%n% хочет добавить вас в друзья']],
  joined: [['🎉 New learner', '%n% just joined Chinese Unlocked'], ['🎉 Новый ученик', '%n% теперь учится в Chinese Unlocked']],
  signin: [['🔑 Signed in', '%n% signed in to Chinese Unlocked'], ['🔑 Вход в аккаунт', '%n% вошёл в Chinese Unlocked']],
  signout: [['🚪 Signed out', '%n% signed out of Chinese Unlocked'], ['🚪 Выход из аккаунта', '%n% вышел из Chinese Unlocked']],
  test: [['🔔 Test notification', 'Notifications work on this device.'], ['🔔 Проверка уведомлений', 'Уведомления на этом устройстве работают.']],
  hello: [['🔔 Notifications are on', 'You will get reminders and friend requests here.'], ['🔔 Уведомления включены', 'Сюда будут приходить напоминания и заявки в друзья.']],
  remind: [
    [['🐼 Time for Chinese!', 'A few minutes today keeps your streak alive.'], ['🐼 Время для китайского!', 'Несколько минут сегодня — и серия не прервётся.']],
    [['🐼 Your panda misses you', 'Come back and learn a few words today.'], ['🐼 Панда скучает', 'Загляните и выучите пару слов сегодня.']],
    [['🔥 Keep your streak going', 'One short lesson is enough for today.'], ['🔥 Не прерывайте серию', 'Сегодня хватит одного короткого урока.']],
    [['📚 你好! Ready to study?', 'Your next lesson is waiting.'], ['📚 你好! Готовы учиться?', 'Следующий урок уже ждёт.']],
  ],
};
function text(kind, lang, name, pick) {
  let t = TXT[kind]; if (kind === 'remind') t = t[pick % t.length];
  const x = t[lang === 'ru' ? 1 : 0], nm = String(name || '').slice(0, 40) || (lang === 'ru' ? 'Кто-то' : 'Someone');
  return { t: x[0], b: x[1].replace('%n%', nm) };
}

/* ---------- Firebase sign-in token check ---------- */
let JWKS = null, JWKS_T = 0;
async function googleKeys(force) {
  if (!force && JWKS && Date.now() - JWKS_T < 3600e3) return JWKS;
  const r = await fetch('https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com');
  JWKS = (await r.json()).keys || []; JWKS_T = Date.now(); return JWKS;
}
async function whoIs(token, env) {
  const parts = String(token || '').split('.'); if (parts.length !== 3) throw new Error('token');
  let hd, pl;
  try { hd = JSON.parse(new TextDecoder().decode(b64u.dec(parts[0]))); pl = JSON.parse(new TextDecoder().decode(b64u.dec(parts[1]))); } catch (e) { throw new Error('token'); }
  const now = Date.now() / 1000;
  if (hd.alg !== 'RS256' || pl.aud !== env.PROJECT || pl.iss !== 'https://securetoken.google.com/' + env.PROJECT
    || !(pl.exp > now) || !(pl.iat < now + 300) || !pl.sub || typeof pl.sub !== 'string') throw new Error('token');
  let jwk = (await googleKeys()).find(k => k.kid === hd.kid);
  if (!jwk) jwk = (await googleKeys(true)).find(k => k.kid === hd.kid);
  if (!jwk) throw new Error('token');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  let ok = false;
  try { ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64u.dec(parts[2]), te.encode(parts[0] + '.' + parts[1])); } catch (e) {}
  if (!ok) throw new Error('token');
  return { uid: pl.sub, name: pl.name || '' };
}
/* read one Firestore document as the caller (their own rules apply) */
async function fsGet(env, token, path) {
  const r = await fetch('https://firestore.googleapis.com/v1/projects/' + env.PROJECT + '/databases/(default)/documents/' + path, { headers: { Authorization: 'Bearer ' + token } });
  if (!r.ok) return null;
  const f = (await r.json()).fields || {}, o = {};
  for (const k in f) { const v = f[k]; o[k] = v.stringValue ?? v.timestampValue ?? v.integerValue ?? v.doubleValue ?? v.booleanValue ?? null; }
  return o;
}

/* ---------- Web Push (RFC 8291 payload encryption + RFC 8292 VAPID) ---------- */
let VKEY = null;
const JWT_CACHE = {};
async function vapidHeader(env, endpoint) {
  const aud = new URL(endpoint).origin, now = Math.floor(Date.now() / 1000), c = JWT_CACHE[aud];
  if (c && c.exp - now > 3600) return c.h;
  if (!VKEY) {
    const pub = b64u.dec(env.VAPID_PUBLIC);
    VKEY = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', d: env.VAPID_PRIVATE, x: b64u.enc(pub.slice(1, 33)), y: b64u.enc(pub.slice(33, 65)), ext: true },
      { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  }
  const exp = now + 12 * 3600;
  const unsigned = b64u.enc(te.encode(JSON.stringify({ typ: 'JWT', alg: 'ES256' }))) + '.' + b64u.enc(te.encode(JSON.stringify({ aud, exp, sub: env.VAPID_SUBJECT })));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, VKEY, te.encode(unsigned));
  const h = 'vapid t=' + unsigned + '.' + b64u.enc(sig) + ', k=' + env.VAPID_PUBLIC;
  JWT_CACHE[aud] = { h, exp }; return h;
}
async function hkdf(salt, ikm, info, len) {
  const k = await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, k, len * 8));
}
async function encrypt(p256dh, authSecret, payload) {
  const ua = b64u.dec(p256dh), auth = b64u.dec(authSecret);
  const uaKey = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const as = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const asPub = new Uint8Array(await crypto.subtle.exportKey('raw', as.publicKey));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: uaKey }, as.privateKey, 256));
  const ikm = await hkdf(auth, shared, concat(te.encode('WebPush: info\0'), ua, asPub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(salt, ikm, te.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(salt, ikm, te.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, concat(te.encode(payload), new Uint8Array([2]))));
  const rs = new Uint8Array([0, 0, 16, 0]);   /* record size 4096 */
  return concat(salt, rs, new Uint8Array([asPub.length]), asPub, ct);
}
/* send one notification to one device; a device that is gone (404 / 410) is forgotten */
async function push(env, row, msg) {
  try {
    const body = await encrypt(row.p256dh, row.auth, JSON.stringify(msg));
    const r = await fetch(row.endpoint, {
      method: 'POST', body,
      headers: { Authorization: await vapidHeader(env, row.endpoint), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream', TTL: '86400', Urgency: msg.hi ? 'high' : 'normal' },   /* high = delivered at once even when the phone sleeps */
    });
    if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM subs WHERE endpoint = ?').bind(row.endpoint).run();
    return r.status;
  } catch (e) { console.log('push failed', String(e)); return 0; }
}
async function pushToUid(env, uid, make) {
  const rows = (await env.DB.prepare('SELECT * FROM subs WHERE uid = ?').bind(uid).all()).results || [];
  return Promise.all(rows.map(r => push(env, r, make(r))));
}

/* ---------- small helpers ---------- */
const PUSH_HOST = /^https:\/\/([a-z0-9-]+\.)*(googleapis\.com|mozilla\.com|mozaws\.net|push\.apple\.com|notify\.windows\.com)\//i;
const DAY = /^\d{4}-\d\d-\d\d$/;
async function limited(env, k, max, secs) {   /* true when k was used max times within secs */
  const now = Math.floor(Date.now() / 1000);
  const r = await env.DB.prepare('SELECT n, until FROM rl WHERE k = ?').bind(k).first();
  if (r && r.until > now) { if (r.n >= max) return true; await env.DB.prepare('UPDATE rl SET n = n + 1 WHERE k = ?').bind(k).run(); return false; }
  await env.DB.prepare('INSERT OR REPLACE INTO rl (k, n, until) VALUES (?, 1, ?)').bind(k, now + secs).run();
  return false;
}
const fmts = {};
function localNow(tz) {
  let f = fmts[tz];
  if (!f) { try { f = fmts[tz] = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }); } catch (e) { f = fmts[tz] = fmts.UTC || (fmts.UTC = new Intl.DateTimeFormat('en-CA', { timeZone: 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' })); } }
  const p = {}; for (const x of f.formatToParts(new Date())) p[x.type] = x.value;
  return { day: p.year + '-' + p.month + '-' + p.day, hour: +p.hour % 24 };
}

/* a short record of owner alerts (kind, who, what the push service answered), so a missing alert can be traced; last 300 kept */
async function note(env, kind, uid, st) {
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS log (ts INTEGER, kind TEXT, uid TEXT, st TEXT)').run();
    await env.DB.prepare('INSERT INTO log (ts, kind, uid, st) VALUES (?, ?, ?, ?)').bind(Date.now(), kind, uid, (st || []).join(',')).run();
    await env.DB.prepare('DELETE FROM log WHERE rowid NOT IN (SELECT rowid FROM log ORDER BY ts DESC LIMIT 300)').run();
  } catch (e) { console.log('note', String(e)); }
}

/* ---------- the calls the app makes ---------- */
async function handle(path, q, env) {
  const me = await whoIs(q.token, env);
  const lang = q.lang === 'ru' ? 'ru' : 'en';

  if (path === '/sub') {   /* this device wants notifications (also sent again once a day to keep things fresh) */
    const s = q.sub || {}, k = s.keys || {};
    if (!PUSH_HOST.test(String(s.endpoint || '')) || String(s.endpoint).length > 1000 || !k.p256dh || !k.auth) return { ok: false, err: 'sub' };
    const u = await fsGet(env, q.token, 'users/' + me.uid);
    const owner = u && u.status === 'owner' ? 1 : 0;
    const hour = Number.isInteger(q.hour) && q.hour >= 0 && q.hour <= 23 ? q.hour : -1;
    const tz = String(q.tz || 'UTC').slice(0, 64);
    const old = await env.DB.prepare('SELECT uid FROM subs WHERE endpoint = ?').bind(s.endpoint).first();
    await env.DB.prepare('INSERT OR REPLACE INTO subs (endpoint, uid, p256dh, auth, lang, tz, hour, owner, sent_day, seen) VALUES (?, ?, ?, ?, ?, ?, ?, ?, (SELECT sent_day FROM subs WHERE endpoint = ?), ?)')
      .bind(s.endpoint, me.uid, String(k.p256dh).slice(0, 200), String(k.auth).slice(0, 100), lang, tz, hour, owner, s.endpoint, Date.now()).run();
    /* keep at most 10 devices per learner */
    await env.DB.prepare('DELETE FROM subs WHERE uid = ? AND endpoint NOT IN (SELECT endpoint FROM subs WHERE uid = ? ORDER BY seen DESC LIMIT 10)').bind(me.uid, me.uid).run();
    if (DAY.test(q.studied || '')) await env.DB.prepare('INSERT INTO users (uid, studied_day) VALUES (?, ?) ON CONFLICT(uid) DO UPDATE SET studied_day = excluded.studied_day').bind(me.uid, q.studied).run();
    let st = 0;
    if (q.hello && (!old || old.uid !== me.uid)) st = await push(env, { endpoint: s.endpoint, p256dh: k.p256dh, auth: k.auth }, Object.assign(text('hello', lang), { tag: 'hello' }));
    return { ok: true, owner, sent: st };
  }
  if (path === '/test') {   /* "send me a test notification" from Settings */
    if (await limited(env, 't:' + me.uid, 5, 3600)) return { ok: false, err: 'wait' };
    const r = await pushToUid(env, me.uid, row => Object.assign(text('test', row.lang), { tag: 'test' }));
    const c = await env.DB.prepare("SELECT n, until FROM rl WHERE k = 'cron:last'").first();
    return { ok: true, sent: r, cron: c ? c.until - 2 * 86400 : 0 };
  }
  if (path === '/unsub') {
    await env.DB.prepare('DELETE FROM subs WHERE endpoint = ? AND uid = ?').bind(String(q.endpoint || ''), me.uid).run();
    return { ok: true };
  }
  if (path === '/studied') {   /* studied today: no reminder needed today */
    if (!DAY.test(q.day || '')) return { ok: false };
    await env.DB.prepare('INSERT INTO users (uid, studied_day) VALUES (?, ?) ON CONFLICT(uid) DO UPDATE SET studied_day = excluded.studied_day').bind(me.uid, q.day).run();
    return { ok: true };
  }
  if (path === '/friend') {   /* I just sent a friend request to q.to using their code */
    const to = String(q.to || ''), code = String(q.code || '').toUpperCase();
    if (!/^[A-Za-z0-9]{10,128}$/.test(to) || !/^[A-Z0-9]{8}$/.test(code) || to === me.uid) return { ok: false };
    const c = await fsGet(env, q.token, 'codes/' + code);
    if (!c || c.uid !== to) return { ok: false, err: 'code' };
    if (await limited(env, 'f:' + me.uid + ':' + to, 1, 12 * 3600) || await limited(env, 'fs:' + me.uid, 30, 24 * 3600)) return { ok: true, sent: 0 };
    const name = String(q.name || me.name || '').slice(0, 40);
    const r = await pushToUid(env, to, row => Object.assign(text('friend', row.lang, name), { hi: 1, u: '?go=friends', tag: 'friend-' + me.uid }));
    return { ok: true, sent: r.length };
  }
  if (path === '/joined') {   /* my account was just made: tell the owner */
    const u = await fsGet(env, q.token, 'users/' + me.uid);
    if (!u || !u.createdAt || u.status === 'owner') return { ok: false };
    if (Date.now() - Date.parse(u.createdAt) > 3 * 864e5) return { ok: false, err: 'old' };   /* the app retries for 3 days */
    const seen = await env.DB.prepare('SELECT joined FROM users WHERE uid = ?').bind(me.uid).first();
    if (seen && seen.joined) return { ok: true, sent: 0 };
    await env.DB.prepare('INSERT INTO users (uid, joined) VALUES (?, 1) ON CONFLICT(uid) DO UPDATE SET joined = 1').bind(me.uid).run();
    const name = String(u.name || me.name || '').slice(0, 40);
    const rows = (await env.DB.prepare('SELECT * FROM subs WHERE owner = 1').all()).results || [];
    const st = await Promise.all(rows.map(r => push(env, r, Object.assign(text('joined', r.lang, name), { hi: 1, tag: 'joined-' + me.uid }))));
    await note(env, 'joined', me.uid, st);
    return { ok: true, sent: rows.length };
  }
  if (path === '/signin' || path === '/signout') {   /* a learner signed in / out: tell the owner */
    const kind = path.slice(1);
    if (await limited(env, kind + ':' + me.uid, 6, 3600)) { await note(env, kind, me.uid, ['limit']); return { ok: true, sent: 0 }; }
    const u = await fsGet(env, q.token, 'users/' + me.uid);
    if (!u) return { ok: false };
    const name = String(u.name || me.name || u.email || '').slice(0, 40);
    const rows = (await env.DB.prepare('SELECT * FROM subs WHERE owner = 1').all()).results || [];
    const st = await Promise.all(rows.map(r => push(env, r, Object.assign(text(kind, r.lang, name), { hi: 1, tag: kind + '-' + me.uid + '-' + Date.now() }))));
    await note(env, kind, me.uid, st);
    return { ok: true, sent: rows.length };
  }
  return { ok: false, err: 'path' };
}

/* ---------- every hour: daily reminders ---------- */
async function reminders(env) {
  const rows = (await env.DB.prepare('SELECT s.*, u.studied_day AS sd FROM subs s LEFT JOIN users u ON u.uid = s.uid WHERE s.hour >= 0').all()).results || [];
  const due = [];
  for (const r of rows) {
    const n = localNow(r.tz || 'UTC');
    if (n.hour === r.hour && r.sent_day !== n.day && r.sd !== n.day) due.push([r, n.day]);
  }
  const pick = Math.floor(Date.now() / 86400e3);   /* a different message each day */
  for (let i = 0; i < due.length; i += 20) {
    await Promise.all(due.slice(i, i + 20).map(async ([r, day]) => {
      await env.DB.prepare('UPDATE subs SET sent_day = ? WHERE endpoint = ?').bind(day, r.endpoint).run();
      await push(env, r, Object.assign(text('remind', r.lang, '', pick), { tag: 'remind' }));
    }));
  }
  /* note when the hourly timer last ran (kept for 2 days; shown by /test) */
  await env.DB.prepare('INSERT OR REPLACE INTO rl (k, n, until) VALUES (?, ?, ?)').bind('cron:last', due.length, Math.floor(Date.now() / 1000) + 2 * 86400).run();
  /* forget devices the app has not checked in from for 60 days */
  await env.DB.prepare('DELETE FROM subs WHERE seen < ?').bind(Date.now() - 60 * 86400e3).run();
  await env.DB.prepare('DELETE FROM rl WHERE until < ?').bind(Math.floor(Date.now() / 1000)).run();
  return due.length;
}

function cors(req, env) {
  const o = req.headers.get('Origin') || '', ok = String(env.ORIGINS || '').split(',').map(s => s.trim()).indexOf(o) >= 0;
  return { 'Access-Control-Allow-Origin': ok ? o : 'null', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' };
}

const worker = {
  async fetch(req, env) {
    const h = cors(req, env), url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    if (req.method === 'GET' && url.pathname === '/') return new Response('Chinese Unlocked notifications: OK', { headers: h });
    if (req.method !== 'POST') return new Response('', { status: 405, headers: h });
    let out, status = 200;
    try {
      const body = await req.text(); if (body.length > 8000) throw new Error('big');
      out = await handle(url.pathname, JSON.parse(body), env);
    } catch (e) { status = String(e && e.message) === 'token' ? 401 : 400; out = { ok: false, err: String(e && e.message || e) }; }
    return new Response(JSON.stringify(out), { status, headers: Object.assign({ 'Content-Type': 'application/json' }, h) });
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(reminders(env)); },
};
export { worker, encrypt, vapidHeader, localNow, text, reminders, handle, b64u };
