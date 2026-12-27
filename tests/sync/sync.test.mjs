// Two devices, two accounts, offline, and old and new versions of the app next to each other, against the local Firestore
// emulator with the real rules. No account, nothing online:   npm run test:sync     (needs Chrome; about 5 minutes)
import { test as nodeTest, after, beforeEach } from 'node:test'; import assert from 'node:assert/strict';
import { device, wipe, cloud, userDoc, seed, net, N, sleep, eventually, finish, problems, DO } from './harness.mjs';
after(finish); beforeEach(wipe);
const test = (name, f) => nodeTest(name, { skip: !!process.env.ONLY && !new RegExp(process.env.ONLY).test(name) }, f);   /* ONLY="two tabs" runs just those */
const SHOT = process.env.SHOTS, has = (o, w, m) => assert.ok(JSON.stringify(o).includes(w), m || 'missing ' + w), no = (o, w, m) => assert.ok(!JSON.stringify(o).includes(w), m || 'should not contain ' + w);
const A0 = { 'zh-profile': { name: 'Ann', level: 1 }, 'zh-prog': { intro: true, 0: { b: 4, c: 1, d: 5, t: 5 } }, 'zh-learned': { 1: ['爱', '八'] }, 'zh-act': { d: { '2026-12-01': { a: 3, s: 100 } } }, 'zh-notes': { n: 1, list: [{ id: 'nA', title: 'Ann note', body: 'ANN-SECRET', ts: 1, upd: 1 }], draft: '' }, 'zh-lang': 'en' };
const B0 = { 'zh-profile': { name: 'Bob', level: 2 }, 'zh-prog': { intro: true, 5: { b: 4, c: 1, d: 5, t: 5 } }, 'zh-learned': { 1: ['茶'] }, 'zh-notes': { n: 1, list: [{ id: 'nB', title: 'Bob note', body: 'BOB-SECRET', ts: 1, upd: 1 }], draft: '' }, 'zh-lang': 'en' };
/* a device where this account is already signed in and up to date */
async function signedIn(name, uid, ver = 'new', o) { const d = await device(name), t = await d.tab(ver, o); await t.ev("localStorage.setItem('zh-guide','2')"); await t.signIn(uid); await t.synced(); await sleep(1500); await t.synced(); return Object.assign(t, { dev: d }); }
const saveNow = async t => { await t.hide(); await sleep(700); await t.unhide(); };   /* leaving the app saves */
const until = (uid, f, why, ms) => eventually(async () => { const c = await cloud(uid); return c && f(c); }, why, ms);

test('update from the published version: everything stays, the online form is unchanged, nothing is written needlessly', async () => {
  await seed('A', A0); const t = await signedIn('mig', 'A', 'old');
  await t.ev(DO.lesson(1) + DO.tick('茶') + DO.day('2026-12-02')); await t.hide(); await until('A', c => c['zh-prog'][1] && c['zh-act'].d['2026-12-02'], 'old version saved'); await t.unhide(); await sleep(500);
  const before = await cloud('A'), w0 = N('mig').writes.progress || 0; await t.go('new'); await t.synced(); await sleep(1500);
  const ls = await t.ls(), c = await cloud('A'); assert.equal(ls['zh-owner'], 'A'); assert.equal(await t.ev("!!document.getElementById('ownerAsk')"), false);
  for (const k of ['zh-prog', 'zh-learned', 'zh-notes', 'zh-profile', 'zh-act']) { assert.deepEqual(c[k], before[k], k + ' online'); assert.deepEqual(ls[k], before[k], k + ' on the device'); }
  assert.ok((N('mig').writes.progress || 0) - w0 <= 1);
  await t.go('old'); await t.synced(); has(await t.ls(), 'ANN-SECRET', 'the old version still reads it'); await t.dev.end();
});

test('two devices: neither erases the other, streak days included; both show everything without a restart', async () => {
  await seed('A', A0); const a = await signedIn('d1', 'A', 'new', { speed: 20 }), b = await signedIn('d2', 'A', 'new', { speed: 20 });
  await a.ev(DO.lesson(1) + DO.day('2026-12-10')); await saveNow(a); await until('A', c => c['zh-prog'][1], 'device 1 saved');
  await b.ev(DO.lesson(2) + DO.day('2026-12-11')); await saveNow(b);
  await until('A', c => c['zh-prog'][1] && c['zh-prog'][2] && c['zh-act'].d['2026-12-10'] && c['zh-act'].d['2026-12-11'], 'both online');
  assert.ok(await b.ev("!!PROG['1'] && !!__zh.ACT.d['2026-12-10']"), 'device 2 has it in the open page'); const n = a.loads;
  await a.hide(); await sleep(16000); await a.unhide(); await a.until("!!PROG['2'] && !!__zh.ACT.d['2026-12-11']", 'device 1 to see it after coming back'); assert.equal(a.loads, n, 'no reload');
  await a.dev.end(); await b.dev.end();
});

test('un-ticked word, deleted note and "Forgot" on one device are not undone by the other', async () => {
  const card = { d: Date.now() + 9 * 864e5, i: 10, e: 250, r: 3, l: 0 }; await seed('A', { ...A0, 'zh-srs': { 爱: card } });
  const a = await signedIn('u1', 'A'), b = await signedIn('u2', 'A');
  await a.ev(DO.untick('爱') + "zhStore.mark('nd','nA');__zh.NS.list=[];__zh.noteSave();var S=JSON.parse(localStorage['zh-srs']);S['爱']={d:Date.now()+6e5,i:0,e:230,r:0,l:1,t:Date.now()};zhPut('zh-srs',S);"); await saveNow(a);
  await until('A', c => !c['zh-learned'][1].includes('爱') && !c['zh-notes'].list.length, 'saved'); await b.ev(DO.lesson(3) + DO.tick('茶')); await saveNow(b); await until('A', c => c['zh-prog'][3], 'device 2 saved');
  const c = await cloud('A'), l = await b.ls(); for (const x of [c, l]) { assert.deepEqual(x['zh-learned'][1].slice().sort(), ['八', '茶'].sort()); assert.equal(x['zh-notes'].list.length, 0); assert.equal(x['zh-srs']['爱'].i, 0); }
  await b.ev(DO.tick('爱')); await saveNow(b); await until('A', c => c['zh-learned'][1].includes('爱'), 'ticked again on purpose'); await a.go(); await a.synced(); await a.until("learned[1].includes('爱')"); await a.dev.end(); await b.dev.end();
});

test('an old version left open on another device overwrites the online copy: the new version puts it right, nothing is lost', async () => {
  await seed('A', A0); const old = await signedIn('o1', 'A', 'old'), a = await signedIn('o2', 'A');
  await a.ev(DO.lesson(1) + DO.day('2026-12-10') + DO.note('nX', 'from new')); await saveNow(a); await until('A', c => c['zh-prog'][1], 'new saved');
  await old.ev(DO.lesson(2) + DO.day('2026-12-11') + DO.note('nY', 'from old')); await old.hide(); await until('A', c => c['zh-prog'][2] && !c['zh-prog'][1], 'the old version overwrote it (as it always did)');
  await a.ev(DO.tick('茶')); await saveNow(a);
  const all = c => c['zh-prog'][0] && c['zh-prog'][1] && c['zh-prog'][2] && c['zh-act'].d['2026-12-10'] && c['zh-act'].d['2026-12-11'] && c['zh-notes'].list.length === 3 && c['zh-learned'][1].includes('茶'); await until('A', all, 'everything online again');
  await old.unhide(); await old.go('old'); await old.synced(); await sleep(1500); await old.synced(); assert.ok(all(await old.ls()), 'the old version reads what the new one saved'); await old.go('new'); await old.synced(); await sleep(800); assert.ok(all(await old.ls())); assert.ok(all(await cloud('A'))); await a.dev.end(); await old.dev.end();
});

test('two accounts on one device: "No" gives the second person their own data only; the first one gets everything back', async () => {
  await seed('A', A0, 'Ann'); await seed('B', B0, 'Bob'); const t = await signedIn('p1', 'A'); await t.ev("zhStore.set('zh-inbox','[{\"id\":\"x\",\"title\":\"ANN-BELL\"}]')");
  await t.ev('__zhSignOut()'); await t.until('!__test.me()', 'signed out'); await t.ev(DO.lesson(7));   /* still learning after signing out: not online yet */
  await t.ev("window.__nextUser='B';__zhSignIn(true)"); await t.ev("[...document.querySelectorAll('.ov button')].find(b=>/Google/.test(b.textContent)).click()"); await t.until("!!document.getElementById('ownerAsk')", 'the question');
  if (SHOT) { await sleep(500); await t.shot(SHOT + '/01-question-en.png'); await t.ev("setLang('ru');document.getElementById('ownerAsk').remove()"); }
  await t.ev('zhBackStep()'); await sleep(300); no(await cloud('B'), 'ANN', 'nothing before the answer'); assert.equal((await userDoc('B')).name.stringValue, 'Bob');
  if (SHOT) { await t.go(); await t.until("!!document.getElementById('ownerAsk')", 'asked again after a restart'); await sleep(500); await t.shot(SHOT + '/02-question-ru.png'); await t.ev("setLang('en')"); }
  await t.ev("document.querySelectorAll('#ownerAsk button')[0].click()"); await t.until("zhStore.owner()==='B'"); await sleep(3000); await t.synced(); await sleep(1000);
  const visible = Object.fromEntries(Object.entries(await t.ls()).filter(([k]) => !k.startsWith('zh-keep-'))); no(visible, 'ANN'); no(visible, 'Ann'); has(visible, 'BOB-SECRET'); assert.equal(await t.ev("document.getElementById('who').textContent"), 'Bob'); assert.ok(!(await t.ev("!!PROG['0']||!!PROG['7']")));
  await t.ev(DO.lesson(6)); await saveNow(t); await until('B', c => c['zh-prog'][6], 'B saves'); const cb = await cloud('B'); no(cb, 'ANN'); no(cb, 'Ann'); assert.deepEqual(Object.keys(cb['zh-prog']).sort(), ['5', '6', 'intro']); no(await userDoc('B'), 'Ann');
  await t.ev('__zhSignOut()'); await t.until('!__test.me()'); await t.signIn('A'); await t.until("!!document.getElementById('ownerAsk')"); await t.ev("document.querySelectorAll('#ownerAsk button')[0].click()"); await t.until("zhStore.owner()==='A'"); await sleep(3000); await t.synced();
  await until('A', c => c['zh-prog'][7] && c['zh-prog'][0], 'what Ann did after signing out reaches her account'); const ca = await cloud('A'); no(ca, 'BOB'); no(ca, 'Bob'); has(ca, 'ANN-SECRET'); has(await t.ls(), 'ANN-BELL'); assert.ok(!(await t.ls())['zh-keep-A']); await t.dev.end();
});

test('the same person with a second Google account: "Yes" takes everything along', async () => {
  await seed('A', A0); const t = await signedIn('p2', 'A'); await t.ev('__zhSignOut()'); await t.until('!__test.me()'); await t.signIn('NEW1'); await t.until("!!document.getElementById('ownerAsk')"); await t.ev("document.querySelectorAll('#ownerAsk button')[1].click()");
  await until('NEW1', c => c['zh-prog'][0] && c['zh-notes'].list.length === 1 && c['zh-profile'].name === 'Ann', 'in the new account'); has(await cloud('A'), 'ANN-SECRET', 'and still in the old one'); await t.dev.end();
});

test('second person with a brand-new account: starts empty, sees the welcome page, no name of the first one anywhere', async () => {
  await seed('A', A0); const t = await signedIn('p3', 'A'); await t.ev('__zhSignOut()'); await t.until('!__test.me()'); await t.signIn('NEW2'); await t.until("!!document.getElementById('ownerAsk')"); await t.ev("document.querySelectorAll('#ownerAsk button')[0].click()"); await t.until("zhStore.owner()==='NEW2'"); await sleep(3000); await t.synced().catch(() => {});
  assert.ok(await t.ev("!document.getElementById('welcome').hidden")); await eventually(() => userDoc('NEW2'), 'account made'); no(await userDoc('NEW2'), 'Ann'); no(await cloud('NEW2'), 'ANN'); await t.dev.end();
});

test('guest, then sign-in: a new account gets the guest progress; an existing one gets it added and keeps its own name', async () => {
  let d = await device('g1'), t = await d.tab(); await t.go('new', DO.profile('Gus') + "localStorage.setItem('zh-learned','{\"1\":[\"茶\"]}')"); await t.ev(DO.lesson(2) + DO.note('nG', 'GUEST')); await t.signIn('G'); await until('G', c => c['zh-prog'][2] && c['zh-learned'][1][0] === '茶' && c['zh-notes'].list.length === 1 && c['zh-profile'].name === 'Gus', 'guest progress online'); assert.equal((await userDoc('G')).name.stringValue, 'Gus'); assert.equal(await t.ev("!!document.getElementById('ownerAsk')"), false); await d.end();
  await seed('A', A0); d = await device('g2'); t = await d.tab(); await t.go('new', DO.profile('Quick')); await t.ev(DO.lesson(2)); await t.signIn('A'); await until('A', c => c['zh-prog'][2] && c['zh-prog'][0], 'added'); const c = await cloud('A'); assert.equal(c['zh-profile'].name, 'Ann'); has(c, 'ANN-SECRET'); await d.end();
  await seed('A', A0); d = await device('g3'); t = await d.tab(); N('g3').off = false; await t.signIn('A'); await sleep(3500); await t.synced(); assert.equal(await t.ev("document.getElementById('who').textContent"), 'Ann', 'a new phone, signing in on the welcome page'); await d.end();
});

test('device signed out by the old version, then updated: same person goes on without a question, another person is asked', async () => {
  await seed('A', A0); await seed('B', B0);
  for (const [who, asked] of [['A', false], ['B', true]]) { const t = await signedIn('l' + who, 'A', 'old'); await t.ev('__zhSignOut()'); await t.until('!__test.me()'); await t.go('new'); await t.ev(DO.lesson(8)); await t.signIn(who); await sleep(3000); assert.equal(await t.ev("!!document.getElementById('ownerAsk')"), asked); if (!asked) await until('A', c => c['zh-prog'][8], 'merged'); else no(await cloud('B'), 'ANN'); await t.dev.end(); }
});

test('started offline: saved as soon as the connection is back, without a restart, and nothing newer online is lost', async () => {
  await seed('A', A0); const t = await signedIn('off', 'A'), b = await signedIn('off2', 'A'); N('off').off = true; await t.go(); await sleep(1500); assert.ok(!(await t.ev('__zhCloud.ready()'))); await t.ev(DO.lesson(1) + DO.day('2026-12-10')); const n = t.loads;
  await b.ev(DO.lesson(2)); await saveNow(b); await until('A', c => c['zh-prog'][2], 'other device'); N('off').off = false;   /* no "online" event: the app must notice by itself */
  await until('A', c => c['zh-prog'][1] && c['zh-prog'][2] && c['zh-act'].d['2026-12-10'], 'saved after the connection came back', 60000); assert.ok(await t.ev("!!PROG['2']")); assert.equal(t.loads, n, 'no reload');
  N('off').off = true; await t.ev(DO.lesson(3)); await saveNow(t); await sleep(500); await b.ev(DO.lesson(4)); await saveNow(b); await until('A', c => c['zh-prog'][4], 'other device'); N('off').off = false; await t.ev("window.dispatchEvent(new Event('online'))"); await until('A', c => c['zh-prog'][3] && c['zh-prog'][4], 'connection lost in between'); await t.dev.end(); await b.dev.end();
});

test('signing out without a connection does not hang, and the unsaved part is saved at the next sign-in', async () => {
  await seed('A', A0); const t = await signedIn('so', 'A'); N('so').off = true; await t.ev(DO.lesson(1)); await t.ev('__zhSignOut()'); await t.until('!__test.me()', 'signed out', 25000); N('so').off = false; await t.signIn('A'); await until('A', c => c['zh-prog'][1], 'saved'); assert.equal(await t.ev("!!document.getElementById('ownerAsk')"), false); await t.dev.end();
});

test('the answer to a save gets lost, and four devices save at the same moment, five times: everything arrives', async () => {
  await seed('A', A0); const D = []; for (let i = 0; i < 4; i++) D.push(await signedIn('s' + i, 'A')); N('s0').lose = 1; N('s1').delay = 150; N('s2').delay = 60;
  for (let r = 0; r < 5; r++) await Promise.all(D.map(async (t, i) => { await t.ev(DO.lesson(`2:${r * 4 + i}`) + DO.day(`2026-11-${String(r * 4 + i + 1).padStart(2, '0')}`)); await t.hide(); await sleep(900); await t.unhide(); }));
  await eventually(async () => { const c = await cloud('A'); for (let k = 0; k < 20; k++) if (!c['zh-prog']['2:' + k] || !c['zh-act'].d[`2026-11-${String(k + 1).padStart(2, '0')}`]) return false; return true; }, 'all 20 lessons and days', 100000); for (const t of D) await t.dev.end();
});

test('two tabs on one device: nothing lost for a guest; switching the account in one tab restarts the other', async () => {
  const d = await device('tabs'), a = await d.tab(); await a.go('new', DO.profile('Gus')); const b = await d.tab(); await b.go('new'); await a.ev(DO.lesson(1)); await b.ev(DO.lesson(2) + DO.tick('茶')); await a.ev(DO.lesson(3) + DO.day('2026-12-10')); await b.ev(DO.day('2026-12-11'));
  const l = await a.ls(); for (const k of ['1', '2', '3']) assert.ok(l['zh-prog'][k]); assert.ok(l['zh-act'].d['2026-12-10'] && l['zh-act'].d['2026-12-11']);
  await seed('A', A0); await seed('B', B0); await a.signIn('A'); await a.synced(); await sleep(2500); await b.synced(); await a.ev('__zhSignOut()'); await b.until('!__test.me()'); await a.signIn('B'); await a.until("!!document.getElementById('ownerAsk')"); const n = b.loads; await a.ev("document.querySelectorAll('#ownerAsk button')[0].click()"); await eventually(() => b.loads > n, 'the other tab restarts'); await sleep(2500); await b.synced(); await b.ev(DO.lesson(9)); await saveNow(b); await until('B', c => c['zh-prog'][9], 'saved'); no(await cloud('B'), 'ANN'); assert.ok(!(await cloud('B'))['zh-prog'][1]); await d.end();
});

test('another device deletes an account copy or the copy is unreadable: never overwritten blindly', async () => {
  await seed('A', A0); const t = await signedIn('bad', 'A'); await seed('A', { 'zh-profile': 'x' }); const H = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
  const host = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080'; await fetch(`http://${host}/v1/projects/demo-chinese-unlocked/databases/(default)/documents/progress/A`, { method: 'PATCH', headers: H, body: JSON.stringify({ fields: { data: { stringValue: '{broken' } } }) });
  await t.ev(DO.lesson(1)); await saveNow(t); await sleep(1500); const r = await (await fetch(`http://${host}/v1/projects/demo-chinese-unlocked/databases/(default)/documents/progress/A`, { headers: H })).json(); assert.equal(r.fields.data.stringValue, '{broken');
  await fetch(`http://${host}/v1/projects/demo-chinese-unlocked/databases/(default)/documents/progress/A`, { method: 'DELETE', headers: H }); await t.go(); await until('A', c => c['zh-prog'][0] && c['zh-prog'][1], 'saved again from the device', 30000); await t.dev.end();
});

test('database writes in 20 minutes of studying (5 bites): old and new version', async () => {
  const out = {};
  for (const ver of ['old', 'new']) {
    await wipe(); await seed('A', A0); const name = 'w' + ver, t = await signedIn(name, 'A', ver, { speed: 20 }); await sleep(1000); N(name).writes = {}; N(name).reads = 0; await t.ev("show('practice')");
    for (let m = 0; m < 20; m++) {   /* one minute = 3 seconds; the app counts the study time itself, as long as the learner touches something */
      for (let k = 0; k < 3; k++) { await t.ev("document.dispatchEvent(new KeyboardEvent('keydown'));document.getElementById('page').dispatchEvent(new Event('click'))"); await sleep(1000); }
      if (m % 4 === 3) await t.ev(DO.lesson(10 + m) + `zhStarAward([['bite:1:${m}:0',10]])`);
    }
    await t.hide(); await sleep(1000); const c = await cloud('A'); assert.ok(c['zh-prog'][29], 'the last bite is online'); const min = Math.max(...Object.values(c['zh-act'].d).map(d => d.s)) / 60; out[ver] = { studyMinutes: Math.round(min), ...N(name).writes, reads: N(name).reads, total: Object.values(N(name).writes).reduce((a, b) => a + b, 0) }; await t.dev.end();
  }
  console.log('# writes in 20 minutes', JSON.stringify(out)); assert.ok(out.old.studyMinutes >= 10 && out.new.studyMinutes >= 10, 'study time counted'); assert.ok(out.new.total <= out.old.total / 6);
});

test('review lessons and learned words next to the version before them (still cached on another device)', async () => {
  const p4 = { 'zh-passed': { 1: 1, 2: 1, 3: 1 } }, card = { d: Date.now() - 1, i: 3, e: 250, r: 2, l: 0, t: 5 }, l0 = { b: 2, c: 1, d: 3, t: 3 };
  await seed('A', { ...A0, ...p4, 'zh-prog': { intro: true, '4:0': l0, '4:20': { b: 0, c: 0, d: 0, t: 6 } }, 'zh-srs': { 垃圾: card } });
  const prev = await signedIn('v1', 'A', 'prev'), a = await signedIn('v2', 'A');
  /* the empty lesson finished on the old version = finished here too; two bites done here = never less there */
  await prev.ev("PROG['4:16']={b:1,c:1,d:2,t:2};sv2()"); await a.ev("PROG['4:31']={b:2,c:0,d:2,t:4};sv2()"); await saveNow(prev); await saveNow(a); await until('A', c => c['zh-prog']['4:16'] && c['zh-prog']['4:31'], 'both online');
  await a.go(); await a.synced(); await a.ev("show('hsk4');show('topic:16')"); assert.deepEqual(await a.ev("PROG['4:16']"), { b: 3, c: 1, d: 4, t: 4 }); await saveNow(a); await until('A', c => c['zh-prog']['4:16'].t === 4, 'carried over');
  await prev.go('prev'); await prev.synced(); await prev.ev("show('hsk4');show('topic:16');show('topic:31')"); await prev.ev(DO.lesson('4:1')); await saveNow(prev); await until('A', c => c['zh-prog']['4:1'], 'the old version saved'); await a.go(); await a.synced();
  const c = await cloud('A'); assert.deepEqual(c['zh-prog']['4:16'], { b: 3, c: 1, d: 4, t: 4 }); assert.deepEqual(c['zh-prog']['4:31'], { b: 2, c: 0, d: 2, t: 4 }); assert.deepEqual(c['zh-srs']['垃圾'], card, 'the review card is untouched');
  assert.ok(await a.ev("(show('review'),document.getElementById('page').innerText.length>0&&zhReviewCount()>0)"));
  /* an achievement earned here reaches the old version, and the old version does not take it back */
  await a.ev("for(let i=0;i<14;i++){const b=zhLessonPlan(4,i).bites.length;PROG['4:'+i]={b:b,c:1,d:b+1,t:b+1}}sv2();__zh.checkAch()"); assert.ok(await a.ev('!!__zh.AS.got.wd100')); await saveNow(a); await until('A', c => c['zh-ach'].got.wd100, 'online');
  await prev.go('prev'); await prev.synced(); await prev.ev(DO.lesson('4:2') + '__zh.checkAch();'); await saveNow(prev); await sleep(1500); assert.ok((await cloud('A'))['zh-ach'].got.wd100 && (await prev.ls())['zh-ach'].got.wd100); await prev.dev.end(); await a.dev.end();
});

test('an achievement already earned on one device is not celebrated again on another', async () => {
  const B = {}; for (let i = 0; i < 14; i++) B[i] = { b: 4, c: 1, d: 5, t: 5 }; await seed('A', { ...A0, 'zh-prog': { intro: true, ...B } }); const a = await signedIn('c1', 'A', 'prev'), b = await signedIn('c2', 'A', 'prev'); await b.hide();
  await a.go('new'); await a.until('!!__zh.AS.got.wd100', 'earned after the update'); await saveNow(a); await until('A', c => c['zh-ach'].got.wd100, 'online'); const t = (await cloud('A'))['zh-ach'].got.wd100;
  await b.go('new', "sessionStorage.x=1"); await b.synced(); await sleep(8000); assert.equal(await b.ev("document.getElementById('certModal').hidden"), true); assert.equal((await b.ls())['zh-ach'].got.wd100, t); await a.dev.end(); await b.dev.end();
});

test('no code errors on any page', () => assert.deepEqual([...new Set(problems)], []));
