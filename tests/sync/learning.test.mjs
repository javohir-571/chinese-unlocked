// What counts as learned, the two review lessons of HSK 4, Back from a word's page, and achievements, in the real app in a
// hidden Chrome with made-up guests (no account, no database):   npm run test:learn     (about 1 minute)
import { test, after } from 'node:test'; import assert from 'node:assert/strict';
import { device, sleep, finish, problems } from './harness.mjs';
after(finish); let no = 0;
async function guest(data, ver = 'new') { const t = await (await device('q' + ++no)).tab(ver); await t.go(ver, `localStorage.clear();Object.entries(${JSON.stringify({ 'zh-guide': '2', 'zh-lang': 'en', 'zh-profile': { name: 'Gus', level: 1 }, ...data })}).forEach(([k,v])=>localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v)))`); return t; }
const lessons = (n, k, f) => Object.fromEntries([...Array(k)].map((_, i) => [n > 1 ? n + ':' + i : i, f(i)])), DAY = 864e5;
const bites = t => t.ev('(()=>{const o={};for(let n=1;n<=6;n++)o[n]=TOPS[n].map((T,i)=>zhLessonPlan(n,i).bites.length);return o})()');

test('Smart review: only learned words; an opened lesson adds nothing; answered cards stay; nothing stored is changed', async () => {
  const now = Date.now(), cards = { 请: { d: now - 1, i: 3, e: 250, r: 2, l: 0 }, 我: { d: now - 1, i: 0, e: 230, r: 0, l: 1 }, 喂: { d: now - 1, i: 0, e: 250, r: 0, l: 0, t: now }, '~n': { '2026-12-27': 3 } }, open = { intro: true, 0: { b: 0, c: 0, d: 0, t: 4 } };
  let t = await guest({ 'zh-prog': open }); assert.equal(await t.ev('zhReviewCount()'), 0);
  t = await guest({ 'zh-prog': open, 'zh-srs': cards }); assert.equal(await t.ev('zhReviewCount()'), 2); await t.ev("show('review')"); assert.deepEqual((await t.ls())['zh-srs'], cards);
  t = await guest({ 'zh-prog': { intro: true, 0: { b: 1, c: 0, d: 1, t: 4 } }, 'zh-learned': { 1: ['茶'] } }); const n = await t.ev('zhLessonPlan(1,0).bites[0].words.length+1');
  assert.deepEqual(await t.ev("[zhReviewCount(),__zh.metric('words'),zhLevelStats(1).w.a,__zhStats().words]"), [n, n, n, n]);
});

test('HSK 4 lessons 17 and 32: filled with words already taught, no other lesson, word or total changes, no level number goes down', async () => {
  const a = await guest({}, 'prev'), b = await guest({}), all = "JSON.stringify([1,2,3,4,5,6].map(n=>[LVW[n].join(),TOPS[n].map((T,i)=>n===4&&(i===16||i===31)?0:T.slice(0,6))]))";
  assert.equal(await a.ev(all), await b.ev(all)); const B = await bites(b); assert.deepEqual([B[4][16], B[4][31]], [3, 3]);
  assert.equal(await b.ev("[16,31].every(i=>TOPS[4][i][5].split(' ').every(w=>LVW[4].includes(w)&&TOPS[4].findIndex(T=>T[5].split(' ').includes(w))<i)&&zhLessonPlan(4,i).allEx.length===12&&RULS[4][i].every((r,k)=>r[2].length===DEEPL[4][i][k][2].length))"), true);
  const nb = (n, i) => n === 4 && (i === 16 || i === 31) ? 1 : B[n][i], full = n => i => ({ b: nb(n, i), c: 1, d: nb(n, i) + 1, t: nb(n, i) + 1 }), P3 = { 1: 1, 2: 1, 3: 1 };
  for (const x of [{ 'zh-passed': P3, 'zh-prog': { intro: 1, ...lessons(4, 52, full(4)) } }, { 'zh-passed': P3, 'zh-prog': { intro: 1, ...lessons(4, 16, full(4)), '4:16': { b: 1, c: 0, d: 1, t: 2 } } }, { 'zh-prog': { intro: 1, 0: { d: 9, t: 9 }, 1: { d: 5, t: 10 } }, 'zh-learned': { 1: ['茶'] } }]) {
    const s = "[1,2,3,4,5,6].map(n=>{const s=zhLevelStats(n);return [s.all,s.l.p,s.l.a,s.w.a,examOpen(n)?1:0]})", o = await (await guest(x, 'prev')).ev(s), w = await guest(x), m = await w.ev(s); o.forEach((r, n) => r.forEach((v, k) => assert.ok(m[n][k] >= v, `HSK ${n + 1}: ${r} -> ${m[n]}`)));
    if (x['zh-prog']['4:16']?.c) { await w.ev("show('hsk4');show('topic:16')"); assert.deepEqual(await w.ev("PROG['4:16']"), { b: 3, c: 1, d: 4, t: 4 }); }
  }
});

test('Back from a word goes where it was opened, Smart review keeps its card', async () => {
  const t = await guest({ 'zh-prog': { intro: true, 0: { b: 3, c: 1, d: 4, t: 4 } } }), back = async () => { await t.ev('back.click()'); await sleep(200); };
  for (const v of ['vocab', 'search', 'practice', 'writing', 'lessons', 'topic:0', 'hsk1', null]) { await t.ev(`curLv=1;show(${JSON.stringify(v)});openHz('爱');openHz('好')`); await back(); assert.equal(await t.ev('current'), 'hz:爱'); await back(); assert.equal(await t.ev('current||null'), v); }
  await t.ev("show('review');[...document.querySelectorAll('.start')].find(b=>b.offsetParent).click()"); await t.ev("[...document.querySelectorAll('.start')].find(b=>b.offsetParent).click()"); const s = "document.querySelector('.rvz').textContent+document.querySelectorAll('.rvbtns button').length", c = await t.ev(s);
  await t.ev("document.querySelector('.rvcard .back').click()"); await back(); assert.equal(await t.ev('current'), 'review'); assert.equal(await t.ev(s), c);
});

test('achievements for words of lessons: several at once open one window, stars once', async () => {
  let t = await guest({}); const B = await bites(t), prog = { intro: 1 }; for (let n = 1; n <= 3; n++) Object.assign(prog, lessons(n, B[n].length, i => ({ b: B[n][i], c: 1, d: B[n][i] + 1, t: B[n][i] + 1 })));
  t = await guest({ 'zh-prog': prog }); await t.until("!document.getElementById('certModal').hidden", 'the certificate'); assert.match(await t.ev("document.getElementById('certBody').innerText"), /Thousand Words[\s\S]*\+3 more/);
  await t.ev("document.getElementById('certX').click()"); await sleep(4000); assert.ok(await t.ev("document.getElementById('certModal').hidden")); await t.ev('zhStarsScan()'); const n = await t.ev('zhStarsTotal()'); await t.go(); await sleep(3000); await t.ev('zhStarsScan()'); assert.equal(await t.ev('zhStarsTotal()'), n);
});

test('no code errors on any page', () => assert.deepEqual([...new Set(problems)], []));
