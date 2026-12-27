// Tests for merging and saving the learner's data (src/js/main/00-store.js). No browser, no account, no database:
//   npm run test:store
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../src/js/main/00-store.js', import.meta.url), 'utf8');
/* one "tab": tabs that share `ls` share the device's storage */
function tab(ls = new Map(), live = {}) {
  const on = {}, win = { addEventListener: (k, f) => { (on[k] = on[k] || []).push(f); }, __zh: live.__zh };
  const ctx = vm.createContext({
    window: win, document: { addEventListener() {}, visibilityState: 'visible' }, location: { reload() { ctx.reloaded = true; } }, console, ...live,
    localStorage: { getItem: k => (ls.has(k) ? ls.get(k) : null), setItem: (k, v) => { if (ls.full && !ls.has(k)) throw new Error('quota'); ls.set(k, String(v)); }, removeItem: k => { ls.delete(k); } },
  });
  vm.runInContext(code, ctx); ctx.fire = (k, e) => (on[k] || []).forEach(f => f(e)); ctx.S = ctx.zhStore; return ctx;
}
const S = tab().S, J = x => JSON.parse(JSON.stringify(x)), DAY = 864e5;
const eq = (a, b, m) => assert.deepEqual(J(a), J(b), m);

test('lessons, tests, words, stars, purchases and days from both copies stay', () => {
  const a = { 'zh-prog': { intro: true, 0: { b: 4, c: 1, d: 5, t: 5 }, exam: { 1: .9 } }, 'zh-learned': { 1: ['爱', '八'] }, 'zh-tests': { 0: .8 }, 'zh-stars': { got: { 'bite:1:0:0': 10 }, log: [[1, 'bite:1:0:0', 10]] }, 'zh-act': { d: { '2026-12-01': { a: 3, s: 100 } } }, 'zh-shop': { b: { x: [1, 'panda', 1, 200] }, u: {}, eq: {}, pd: {} } };
  const b = { 'zh-prog': { 1: { b: 2, c: 0, d: 2, t: 6 }, exam: { 1: .7, 2: .5 } }, 'zh-learned': { 1: ['八', '茶'], 2: ['吧'] }, 'zh-tests': { 0: .6, 1: 1 }, 'zh-stars': { got: { 'bite:1:1:0': 10 }, log: [[2, 'bite:1:1:0', 10]] }, 'zh-act': { d: { '2026-12-02': { a: 1, s: 50 } } }, 'zh-shop': { b: { y: [2, 'bamboo', 1, 10] }, u: { z: [3, 'bamboo'] }, eq: {}, pd: {} } };
  const m = S.mergeAll(a, b);
  eq(m['zh-prog'], { intro: true, 0: { b: 4, c: 1, d: 5, t: 5 }, 1: { b: 2, c: 0, d: 2, t: 6 }, exam: { 1: .9, 2: .5 } });
  eq(m['zh-learned'], { 1: ['爱', '八', '茶'], 2: ['吧'] }); eq(m['zh-tests'], { 0: .8, 1: 1 });
  eq(Object.keys(m['zh-stars'].got).length, 2); eq(Object.keys(m['zh-act'].d).length, 2); eq(Object.keys(m['zh-shop'].b).sort(), ['x', 'y']);
});

test('un-ticked word and deleted note stay away; ticked again or edited later they come back', () => {
  const T = Date.now(), stale = { 'zh-learned': { 1: ['爱', '八'] }, 'zh-ach': { got: {} }, 'zh-notes': { n: 1, list: [{ id: 'n1', title: 'A', body: 'x', ts: 1, upd: 10 }], draft: '' } };
  const mine = { 'zh-learned': { 1: ['八'] }, 'zh-ach': { got: {}, wd: { 爱: T }, nd: { n1: 20 } }, 'zh-notes': { n: 1, list: [], draft: '' } };
  let m = S.mergeAll(mine, stale); eq(m['zh-learned'], { 1: ['八'] }); eq(m['zh-notes'].list, []);
  m = S.mergeAll(stale, mine); eq(m['zh-learned'], { 1: ['八'] }); eq(m['zh-notes'].list, []);
  const again = J(m); again['zh-learned'][1].push('爱'); again['zh-ach'].wa = { 爱: T + 5 };
  eq(S.mergeAll(mine, again)['zh-learned'][1].sort(), ['八', '爱'].sort());
  stale['zh-notes'].list[0].upd = 30; eq(S.mergeAll(mine, stale)['zh-notes'].list.length, 1);
});

test('review cards: the latest answer counts, also between cards of older versions without a time', () => {
  const now = Date.now(), day0 = new Date(new Date().setHours(0, 0, 0, 0)).getTime();
  const known = { d: day0 - 2 * DAY + 10 * DAY + 4 * 3600e3, i: 10, e: 250, r: 3, l: 0 }, forgot = { d: now + 6e5, i: 0, e: 230, r: 0, l: 1, t: now };
  eq(S.mergeKey('zh-srs', { 爱: known }, { 爱: forgot }).爱, forgot); eq(S.mergeKey('zh-srs', { 爱: forgot }, { 爱: known }).爱, forgot);
  const old1 = { d: day0 - 5 * DAY + 1 * DAY + 4 * 3600e3, i: 1, e: 250, r: 1, l: 0 }, old2 = { d: day0 - 1 * DAY + 3 * DAY + 4 * 3600e3, i: 3, e: 250, r: 2, l: 0 };
  eq(S.mergeKey('zh-srs', { 爱: old1 }, { 爱: old2 }).爱, old2);
  /* what an old version makes of "forgot" + its own card: the highest of everything */
  const mixed = { d: known.d, i: 10, e: 250, r: 3, l: 1, t: now }; eq(S.mergeKey('zh-srs', { 爱: mixed }, { 爱: forgot }).爱, forgot);
});

test('best game time is the smaller one', () => { eq(S.mergeKey('zh-prog', { games: { '1_1': 40, '2_1': 9 } }, { games: { '1_1': 31, '3_1': 5 } }).games, { '1_1': 31, '2_1': 9, '3_1': 5 }); });

test('a lesson finished in the old lesson style stays finished next to new-style progress', () => {
  const m = S.mergeKey('zh-prog', { 3: { d: 12, t: 12 } }, { 3: { b: 1, c: 0, d: 1, t: 5 } })[3]; eq(m, { b: 4, c: 1, d: 5, t: 5 });
  const p = S.mergeKey('zh-prog', { 3: { b: 1, c: 0, d: 1, t: 5 } }, { 3: { d: 6, t: 12 } })[3]; eq(p, { b: 2, c: 0, d: 2, t: 5 });
});

test('settings: the side that changed them wins; without a base this device, or the account when a guest signs in', () => {
  const base = { 'zh-profile': { name: 'Ann', level: 1 }, 'zh-shop': { eq: { hat: 'hat' } }, 'zh-goal': { z: 'easy', t: '19:00' } };
  const here = { 'zh-profile': { name: 'Ann', level: 1 }, 'zh-shop': { b: {}, u: {}, eq: { hat: 'santa' } }, 'zh-goal': { z: 'easy', t: '19:00', h: {} } };
  const there = { 'zh-profile': { name: 'Anna', level: 1, ob: { why: 'x' } }, 'zh-shop': { b: {}, u: {}, eq: { hat: 'hat', house: 'h1' } }, 'zh-goal': { z: 'hard', t: '19:00', h: {} } };
  const m = S.mergeAll(here, there, base); eq(m['zh-profile'], { name: 'Anna', level: 1, ob: { why: 'x' } }); eq(m['zh-shop'].eq, { hat: 'santa', house: 'h1' }); eq(m['zh-goal'].z, 'hard');
  eq(S.mergeAll(here, there, undefined, 'a')['zh-profile'].name, 'Ann'); eq(S.mergeAll(here, there, undefined, 'b')['zh-profile'].name, 'Anna');
});

test('one note changed on two devices: both texts are kept, and both devices end up the same', () => {
  const n = (body, upd) => ({ n: 1, list: [{ id: 'q', title: 'T', body, ts: 1, upd }], draft: '' }), base = { 'zh-notes': { draft: '', u: { q: 5 } } };
  const A = { 'zh-notes': n('from A', 10) }, B = { 'zh-notes': n('from B', 12) };
  const cloud = S.mergeAll(A, B, base), b2 = S.mergeAll(B, cloud, base), l = cloud['zh-notes'].list;
  eq(l.map(x => x.body).sort(), ['from A', 'from B']); assert.ok(S.equal('zh-notes', cloud['zh-notes'], b2['zh-notes']));
  eq(S.mergeAll({ 'zh-notes': n('old', 5) }, B, base)['zh-notes'].list.length, 1, 'changed on one side only: no copy');
});

test('a draft that was saved as a note does not come back', () => {
  const nt = d => ({ n: 0, list: [], draft: d }), base = { 'zh-notes': { draft: 'abc', u: {} } };
  eq(S.mergeAll({ 'zh-notes': nt('') }, { 'zh-notes': nt('abc') }, base)['zh-notes'].draft, '');
  eq(S.mergeAll({ 'zh-notes': nt('abc') }, { 'zh-notes': nt('') }, base)['zh-notes'].draft, '');
  eq(S.mergeAll({ 'zh-notes': nt('mine') }, { 'zh-notes': nt('abc') }, base)['zh-notes'].draft, 'mine');
});

test('streak freeze: one per missed day on two devices, given back when the day was studied elsewhere', () => {
  const sh = u => ({ b: { f: [1, 'freeze', 2, 0] }, u, eq: {}, pd: {} });
  let m = S.mergeAll({ 'zh-shop': sh({ 'fz:2026-12-05': [5, 'freeze'] }) }, { 'zh-shop': sh({ 'fz:2026-12-05': [9, 'freeze'] }) }); eq(m['zh-shop'].u, { 'fz:2026-12-05': [5, 'freeze'] });
  m = S.mergeAll({ 'zh-shop': sh({ 'fz:2026-12-05': [5, 'freeze'] }), 'zh-act': { d: { '2026-12-05': { a: 0, s: 0, f: 1 } } } }, { 'zh-act': { d: { '2026-12-05': { a: 4, s: 60 } } } });
  eq(m['zh-shop'].u, {}); eq(m['zh-act'].d['2026-12-05'], { a: 4, s: 60, f: 1 });
});

/* random copies: the result must not depend on who merges first, merging again must change nothing, and nothing may get lost */
function rnd(seed) { return () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648; }
function copy(r, id) {
  const W = '爱八爸杯子北京本不菜茶吃'.split(''), pick = a => a[Math.floor(r() * a.length)], some = f => { const o = {}; for (let i = 0; i < 6; i++) if (r() < .6) f(o, i); return o; }, T = Date.now() - 1e6;
  const o = {
    'zh-prog': { ...some((o, i) => { const t = 3 + i, c = r() < .3 ? 1 : 0, b = c ? t - 1 : Math.floor(r() * t); o[i] = { b, c, d: b + c, t }; }), exam: some((o, i) => { o[i] = r(); }), games: some((o, i) => { o['1_' + i] = Math.floor(r() * 90); }) },
    'zh-learned': { 1: [...new Set([pick(W), pick(W), pick(W)])] }, 'zh-tests': some((o, i) => { o[i] = r(); }), 'zh-passed': some((o, i) => { o[i] = 1; }),
    'zh-act': { d: some((o, i) => { o['2026-12-0' + (i + 1)] = { a: Math.floor(r() * 9), s: Math.floor(r() * 900) }; }) },
    'zh-ach': { got: some((o, i) => { o['a' + i] = Math.floor(r() * 1e6); }), pc: Math.floor(r() * 50), run: Math.floor(r() * 9), wd: some((o, i) => { if (r() < .4) o[W[i]] = T + Math.floor(r() * 1e5); }), wa: some((o, i) => { if (r() < .4) o[W[i]] = T + Math.floor(r() * 1e5); }), nd: some((o, i) => { if (r() < .2) o['n' + i] = Math.floor(r() * 100); }) },
    'zh-notes': { n: Math.floor(r() * 5), list: Object.entries(some((o, i) => { o['n' + i] = 1; })).map(([k]) => { const u = Math.floor(r() * 100); return { id: k, title: k, body: k + u, ts: 1, upd: u }; }), draft: '' },
    'zh-srs': some((o, i) => { const iv = Math.floor(r() * 9), t = T - Math.floor(r() * 20) * DAY; o[W[i]] = { d: t + iv * DAY, i: iv, e: 250, r: 1, l: 0, t }; }),
    'zh-stars': { got: some((o, i) => { o['s' + i] = 10; }), log: [[Math.floor(r() * 1e6), 's1', 10]] },
    'zh-shop': { b: some((o, i) => { o[id + i] = [i, 'bamboo', 1, 5]; }), u: {}, eq: {}, pd: {} },
    'zh-goal': { h: some((o, i) => { o['2026-12-0' + (i + 1)] = 1; }), c: {} },
  };
  /* as on a real device: a word marked as ticked is ticked, one marked as removed is not; the same for notes */
  const M = o['zh-ach'], L = new Set(o['zh-learned'][1]);
  Object.keys({ ...M.wa, ...M.wd }).forEach(w => { if (M.wd[w] > (M.wa[w] || 0)) L.delete(w); else L.add(w); });
  o['zh-learned'][1] = [...L]; o['zh-notes'].list = o['zh-notes'].list.filter(n => !(M.nd[n.id] >= n.upd)); return o;
}
test('300 random triples: any order gives the same result, repeating changes nothing, nothing is lost', () => {
  const r = rnd(42), sameAll = (x, y, why) => S.OBJ.forEach(k => assert.ok(S.equal(k, x[k], y[k]), why + ' ' + k + '\n' + JSON.stringify(x[k]) + '\n' + JSON.stringify(y[k])));
  for (let i = 0; i < 300; i++) {
    const a = copy(r, 'a'), b = copy(r, 'b'), c = copy(r, 'c'), ab = S.mergeAll(a, b), m = S.mergeAll(ab, c);
    sameAll(ab, S.mergeAll(b, a), 'order'); sameAll(m, S.mergeAll(a, S.mergeAll(b, c)), 'grouping'); sameAll(m, S.mergeAll(m, a), 'again');
    for (const x of [a, b, c]) {
      Object.keys(x['zh-act'].d).forEach(d => assert.ok(m['zh-act'].d[d].a >= x['zh-act'].d[d].a));
      Object.keys(x['zh-prog']).filter(k => /^\d+$/.test(k)).forEach(k => assert.ok(m['zh-prog'][k].d >= x['zh-prog'][k].d && m['zh-prog'][k].c >= x['zh-prog'][k].c));
      Object.keys(x['zh-stars'].got).forEach(k => assert.ok(m['zh-stars'].got[k])); Object.keys(x['zh-shop'].b).forEach(k => assert.ok(m['zh-shop'].b[k]));
      const M = m['zh-ach']; x['zh-learned'][1].forEach(w => assert.ok(m['zh-learned'][1].includes(w) || M.wd[w] > (M.wa[w] || 0), 'word lost ' + w));
      x['zh-notes'].list.forEach(n => assert.ok(m['zh-notes'].list.some(y => y.id === n.id && y.upd >= n.upd) || M.nd[n.id] >= n.upd, 'note lost'));
    }
  }
});

test('two tabs: a tab with older memory does not wipe what the other tab saved', () => {
  const ls = new Map([['zh-prog', '{"0":{"b":1,"c":0,"d":1,"t":5}}']]), P1 = JSON.parse(ls.get('zh-prog')), P2 = JSON.parse(ls.get('zh-prog'));
  const t1 = tab(ls, { PROG: P1 }), t2 = tab(ls, { PROG: P2 });
  P1[0] = { b: 4, c: 1, d: 5, t: 5 }; t1.zhPut('zh-prog', P1); P2[1] = { b: 1, c: 0, d: 1, t: 4 }; t2.zhPut('zh-prog', P2);
  eq(JSON.parse(ls.get('zh-prog')), { 0: { b: 4, c: 1, d: 5, t: 5 }, 1: { b: 1, c: 0, d: 1, t: 4 } }); eq(P2[0].c, 1, 'the second tab now knows it too');
  t1.fire('storage', { key: 'zh-prog', newValue: ls.get('zh-prog') }); eq(P1[1].b, 1);
});
test('two tabs: un-ticking in one tab is not undone by the other', () => {
  const ls = new Map([['zh-learned', '{"1":["爱","八"]}']]), mk = () => ({ learned: JSON.parse(ls.get('zh-learned')), __zh: { AS: { got: {} } } }), a = mk(), b = mk(), t1 = tab(ls, a), t2 = tab(ls, b);
  a.learned[1] = ['八']; t1.S.mark('wd', '爱'); t1.zhPut('zh-learned', a.learned); b.learned[1].push('茶'); t2.S.mark('wa', '茶'); t2.zhPut('zh-learned', b.learned);
  eq(JSON.parse(ls.get('zh-learned'))[1], ['八', '茶']); eq(b.learned[1], ['八', '茶']);
});
test('another account opened here: the old page can no longer save, the data put aside is complete', () => {
  const ls = new Map([['zh-owner', 'A'], ['zh-prog', '{"0":{"d":5,"t":5}}'], ['zh-notes', '{"n":1,"list":[{"id":"s","body":"secret","upd":1}],"draft":""}'], ['zh-inbox', '[1]'], ['zh-lang', 'ru']]);
  const t1 = tab(ls, { PROG: JSON.parse(ls.get('zh-prog')) }), old = tab(ls, { PROG: JSON.parse(ls.get('zh-prog')) });
  assert.ok(t1.S.putAside('A')); t1.S.replace('B', { 'zh-profile': { name: 'B', level: 1 } });
  eq([ls.get('zh-owner'), ls.has('zh-prog'), ls.has('zh-notes'), ls.has('zh-inbox')], ['B', false, false, false]);
  assert.equal(old.zhPut('zh-prog', { 0: { d: 5, t: 5 } }), false); assert.ok(old.reloaded); assert.ok(!ls.has('zh-prog'));
  const k = t1.S.aside('A'); eq(JSON.parse(k.data['zh-notes']).list[0].body, 'secret'); eq(k.dev['zh-inbox'], '[1]');
});
test('no space to put data aside: nothing is reported as safe', () => { const ls = new Map([['zh-owner', 'A'], ['zh-prog', '{}']]), t = tab(ls); ls.full = true; const w = console.warn; console.warn = () => {}; assert.equal(t.S.putAside('A'), false); console.warn = w; });
