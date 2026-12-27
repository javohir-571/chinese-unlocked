/* ===== the learner's saved data on this device: safe saving, and merging two copies =====
   Two copies of the same learner's data meet in three places: two devices (through the online copy, cloud.js), two tabs or
   the installed app next to a browser tab (one shared localStorage), and a phone used by several accounts.
   Rules: never replace a copy blindly, always merge; what was reached on any copy stays; when in doubt, keep.
   A thing disappears only when the learner removed it, which is remembered as a mark in 'zh-ach' (older versions of the app
   carry these marks along without using them):
     wd {word: time un-ticked}   wa {word: time ticked, last 90 days}   nd {note id: time deleted}
   Settings (name, goal size, what the panda wears) have no "more" or "less": the side that changed them since both copies
   last agreed (the base) wins.
   Everything that saves learner data goes through zhPut(key, object). Pure functions + localStorage only, tested in
   tests/store.test.mjs. The formats of the keys are unchanged, so older copies of the app can read and write them too. */
var zhStore = (function () {
  var OBJ = ['zh-learned', 'zh-passed', 'zh-prog', 'zh-act', 'zh-ach', 'zh-notes', 'zh-profile', 'zh-tests', 'zh-srs', 'zh-goal', 'zh-stars', 'zh-shop'];
  var TXT = ['zh-lang', 'zh-theme'];
  /* belongs to the account but stays on the device; put aside together with the rest when another account opens here */
  var DEV = ['zh-inbox', 'zh-fr-seen', 'zh-fr-sent', 'zh-joined', 'zh-onb', 'zh-own-seen', 'zh-guide', 'zh-sync'];
  var DROP = ['zh-wotd', 'zh-pd-ch', 'zh-testmode', 'zh-shop-test', 'zh-test-fdays', 'zh-cloud-adm', 'zh-role', 'zh-admin-ok'];
  var OWNER = 'zh-owner', EPOCH = 'zh-epoch', ASIDE = 'zh-keep-', DAY = 864e5;

  /* these are read once when the page opens and then live in memory: another tab may have saved something newer */
  var LIVE = {
    'zh-learned': function () { return typeof learned === 'object' ? learned : null; },
    'zh-passed': function () { return typeof PASSED === 'object' ? PASSED : null; },
    'zh-prog': function () { return typeof PROG === 'object' ? PROG : null; },
    'zh-tests': function () { return typeof TB === 'object' ? TB : null; },
    'zh-act': function () { return (window.__zh && window.__zh.ACT) || null; },
    'zh-notes': function () { return (window.__zh && window.__zh.NS) || null; },
    'zh-ach': function () { return (window.__zh && window.__zh.AS) || null; }
  };

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  function set(k, v) {
    try { localStorage.setItem(k, v); return true; } catch (e) {}
    ['zh-rutr', 'zh-wotd', 'zh-ann-cache'].forEach(del);   /* the device's storage is full: these can be loaded again */
    try { localStorage.setItem(k, v); return true; } catch (e) { console.warn('storage full', k); return false; }
  }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return null; } }
  function isO(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function none(x) { return x === undefined || x === null; }
  function obj(x) { return isO(x) ? x : {}; }
  /* the same text for the same content, whatever the order of the keys */
  function stable(x) {
    if (Array.isArray(x)) return '[' + x.map(stable).join(',') + ']';
    if (isO(x)) return '{' + Object.keys(x).sort().filter(function (k) { return x[k] !== undefined; }).map(function (k) { return JSON.stringify(k) + ':' + stable(x[k]); }).join(',') + '}';
    return JSON.stringify(x === undefined ? null : x);
  }
  function same(a, b) { return a === b || stable(a) === stable(b); }
  function keys2(a, b) { var s = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { s[k] = 1; }); return Object.keys(s); }

  /* ---------- merging: a = this copy, b = the other copy, base = what both last agreed on (if known) ----------
     pf: which side wins a different setting when there is no base ('a' or 'b') */
  function pick(a, b, base, pf) {
    if (none(a)) return b; if (none(b) || same(a, b)) return a;
    if (!none(base)) return same(a, base) ? b : a;
    return pf === 'b' ? b : a;
  }
  function pickAll(a, b, base, pf) { var o = {}; a = obj(a); b = obj(b); base = obj(base); keys2(a, b).forEach(function (k) { o[k] = pick(a[k], b[k], base[k], pf); }); return o; }
  function mg(a, b, base, pf) {
    if (none(a)) return b; if (none(b)) return a;
    if (Array.isArray(a) && Array.isArray(b)) {
      var seen = {}, out = [];
      a.concat(b).forEach(function (x) { var k = stable(x); if (!seen[k]) { seen[k] = 1; out.push(x); } });
      return out;
    }
    if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
    if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
    if (isO(a) && isO(b)) { var o = {}; keys2(a, b).forEach(function (k) { o[k] = mg(a[k], b[k], isO(base) ? base[k] : undefined, pf); }); return o; }
    return pick(a, b, base, pf);
  }
  function lastKeys(o, n) { var r = {}; Object.keys(o).sort().slice(-n).forEach(function (k) { r[k] = o[k]; }); return r; }

  function marksOf() { var m = { wa: {}, wd: {}, nd: {} }; [].slice.call(arguments).forEach(function (x) { x = obj(x); ['wa', 'wd', 'nd'].forEach(function (k) { m[k] = mg(m[k], obj(x[k])); }); }); return m; }
  function gone(w, m) { return !!m.wd[w] && m.wd[w] > (m.wa[w] || 0); }

  /* one lesson: {b, c, d, t} (bites done, checkpoint passed, done, total), or {d, t} from the old lesson style */
  function lesson(a, b) {
    if (!isO(a) || !isO(b)) return mg(a, b);
    if (none(a.b) !== none(b.b) && a.t && b.t) {   /* old style meets new style: carry the old one over, as lessons.js does */
      var o = none(a.b) ? a : b, n = none(a.b) ? b : a, full = o.d >= o.t, nb = Math.max(0, n.t - 1);
      a = n; b = { b: full ? nb : Math.min(nb, Math.floor(nb * (o.d || 0) / o.t)), c: full ? 1 : 0, t: n.t }; b.d = b.b + b.c;
    }
    var x = mg(a, b);
    if (x.c && x.t && !none(x.b)) { x.b = Math.max(x.b, x.t - 1); x.d = Math.max(x.d || 0, x.t); }
    return x;
  }
  /* a review card: the latest answer counts, not the highest number. t = time of the answer; cards from older versions
     have none, there it is worked out from the due time (due = day of the answer + interval, at 4 am; forgotten = 10 minutes) */
  function answered(c) { var d = +c.d || 0; return Math.max(+c.t || 0, c.i > 0 ? d - c.i * DAY - 4 * 3600e3 : d - 6e5); }
  function reviewCard(a, b) {
    if (!isO(a) || !isO(b)) return none(a) ? b : a;
    if (same(a, b)) return a;
    var x = answered(a), y = answered(b); if (x !== y) return x > y ? a : b;
    if ((a.i || 0) !== (b.i || 0)) return (a.i || 0) < (b.i || 0) ? a : b;   /* same moment: the sooner one, an older version may have mixed two cards */
    return stable(a) < stable(b) ? a : b;
  }
  /* a Store entry [time, item, ...] never changes; if two copies differ (or an older version joined them), the first one counts */
  function entry(a, b) {
    if (none(a)) return b; if (none(b) || same(a, b)) return a;
    if (a.length !== b.length) return a.length < b.length ? a : b;
    if (a[0] !== b[0]) return a[0] < b[0] ? a : b;
    return stable(a) < stable(b) ? a : b;
  }
  function entries(a, b) { var o = {}; a = obj(a); b = obj(b); keys2(a, b).forEach(function (k) { o[k] = entry(a[k], b[k]); }); return o; }

  function mergeNotes(a, b, base, m) {
    a = obj(a); b = obj(b); var by = {}, bs = {}, A = Array.isArray(a.list) ? a.list : [], B = Array.isArray(b.list) ? b.list : [];
    if (isO(base)) { if (isO(base.u)) bs = base.u; else (Array.isArray(base.list) ? base.list : []).forEach(function (x) { if (x) bs[x.id] = x.upd || 0; }); }
    B.forEach(function (x) { if (x && x.id) by[x.id] = x; });
    A.forEach(function (x) {
      if (!x || !x.id) return;
      var y = by[x.id]; if (!y || same(x, y)) { by[x.id] = x; return; }
      var ux = x.upd || 0, uy = y.upd || 0, win = ux !== uy ? (ux > uy ? x : y) : (stable(x) > stable(y) ? x : y), lost = win === x ? y : x, was = bs[x.id];
      by[x.id] = win;
      /* the same note was changed on both sides since they last agreed: the newer text stays, the other one is kept as a copy */
      if (was && ux > was && uy > was && ux !== uy && (x.body !== y.body || !same(x.ink || [], y.ink || []))) {
        var c = {}; Object.keys(lost).forEach(function (k) { c[k] = lost[k]; });
        c.id = lost.id + '-' + (lost.upd || 0).toString(36); c.title = (lost.title || '') + ' (2)'; if (!by[c.id]) by[c.id] = c;
      }
    });
    var list = Object.keys(by).map(function (k) { return by[k]; }).filter(function (x) { return !(m.nd[x.id] >= (x.upd || 0)); })
      .sort(function (p, q) { return (p.ts || 0) - (q.ts || 0) || (p.id < q.id ? -1 : 1); });
    var da = a.draft || '', db = b.draft || '', d;
    if (isO(base) && typeof base.draft === 'string') d = da === base.draft ? db : da; else d = da || db;
    return { n: Math.max(a.n || 0, b.n || 0), list: list, draft: d };
  }

  var MERGE = {
    'zh-learned': function (a, b, base, pf, m) {
      var o = {}; a = obj(a); b = obj(b);
      keys2(a, b).forEach(function (n) { o[n] = (mg(a[n], b[n]) || []).filter(function (w) { return !gone(w, m); }); }); return o;
    },
    'zh-prog': function (a, b, base, pf) {
      var o = {}; a = obj(a); b = obj(b);
      keys2(a, b).forEach(function (k) {
        if (/^(\d:)?\d+$/.test(k)) { o[k] = none(a[k]) ? b[k] : none(b[k]) ? a[k] : lesson(a[k], b[k]); return; }
        if (k === 'games') {   /* best times: the smaller one is the record */
          var x = obj(a[k]), y = obj(b[k]); o[k] = {}; keys2(x, y).forEach(function (g) { o[k][g] = none(x[g]) ? y[g] : none(y[g]) ? x[g] : Math.min(x[g], y[g]); }); return;
        }
        o[k] = mg(a[k], b[k], undefined, pf);
      }); return o;
    },
    'zh-ach': function (a, b, base, pf) {
      var o = mg(obj(a), obj(b), undefined, pf), old = Date.now() - 90 * DAY;
      if (o.wa) Object.keys(o.wa).forEach(function (w) { if (o.wa[w] < old && !(o.wd && o.wd[w])) delete o.wa[w]; });
      return o;
    },
    'zh-notes': function (a, b, base, pf, m) { return mergeNotes(a, b, base, m); },
    'zh-profile': pickAll,
    'zh-srs': function (a, b) {
      var o = {}; a = obj(a); b = obj(b);
      keys2(a, b).forEach(function (w) { if (w !== '~n') o[w] = reviewCard(a[w], b[w]); });
      if (a['~n'] || b['~n']) {   /* new cards per day: only the last days matter */
        var c = mg(obj(a['~n']), obj(b['~n'])), ks = Object.keys(c).sort(function (x, y) { return num(x) - num(y); }).slice(-3); o['~n'] = {}; ks.forEach(function (k) { o['~n'][k] = c[k]; });
      }
      function num(d) { var p = d.split('-'); return +p[0] * 1e4 + p[1] * 100 + +p[2]; }
      return o;
    },
    'zh-goal': function (a, b, base, pf) {
      a = obj(a); b = obj(b); base = obj(base);
      var o = mg(a, b, undefined, pf);
      ['z', 't', 'm'].forEach(function (k) { var v = pick(a[k], b[k], base[k], pf); if (!none(v)) o[k] = v; });
      if (a.g && b.g) {   /* today's goal: one of the two, never a mix */
        o.g = a.g.d !== b.g.d ? (a.g.d > b.g.d ? a.g : b.g) : a.z !== b.z ? (o.z === a.z ? a.g : b.g) : stable(a.g) <= stable(b.g) ? a.g : b.g;
      }
      if (o.c) o.c = lastKeys(o.c, 4);
      return o;
    },
    'zh-stars': function (a, b) {
      a = obj(a); b = obj(b); var o = mg({ got: obj(a.got) }, { got: obj(b.got) });
      o.log = mg(Array.isArray(a.log) ? a.log : [], Array.isArray(b.log) ? b.log : []).sort(function (x, y) { return y[0] - x[0] || (String(x[1]) < String(y[1]) ? -1 : 1); }).slice(0, 60);
      return o;
    },
    'zh-shop': function (a, b, base, pf) {
      a = obj(a); b = obj(b); base = obj(base);
      var o = mg(a, b, base, pf), nm, ks;
      o.b = entries(a.b, b.b); o.u = entries(a.u, b.u); o.eq = pickAll(a.eq, b.eq, base.eq, pf);
      nm = o.pd && o.pd.nm; if (nm) { ks = Object.keys(nm).sort(function (x, y) { return y - x; }); o.pd.nm = {}; if (ks.length) o.pd.nm[ks[0]] = nm[ks[0]]; }
      return o;
    }
  };
  function mergeKey(k, a, b, base, pf, m) {
    if (none(a) && k !== 'zh-learned' && k !== 'zh-notes') return b;
    if (none(b) && k !== 'zh-learned' && k !== 'zh-notes') return a;
    if (none(a) && none(b)) return a;
    return MERGE[k] ? MERGE[k](a, b, base, pf || 'a', m || marksOf()) : mg(a, b, undefined, pf);
  }
  /* whole copies: {key: object}. Keys this version does not know are carried along. */
  function mergeAll(a, b, base, pf) {
    var o = {}, m = marksOf(a['zh-ach'], b['zh-ach']); base = obj(base);
    keys2(a, b).forEach(function (k) {
      if (OBJ.indexOf(k) >= 0) { var v = mergeKey(k, a[k], b[k], base[k], pf, m); if (!none(v)) o[k] = v; }
      else o[k] = none(a[k]) ? b[k] : a[k];
    });
    /* a streak freeze used for a day that was in fact studied on another device is given back (ids 'fz:day', shop.js) */
    var u = o['zh-shop'] && o['zh-shop'].u, d = (o['zh-act'] && o['zh-act'].d) || {};
    if (u) Object.keys(u).forEach(function (k) { if (k.indexOf('fz:') === 0 && d[k.slice(3)] && d[k.slice(3)].a > 0) delete u[k]; });
    return o;
  }
  /* same content? (order of ticked words and an unsaved note draft do not count) */
  function norm(k, v) {
    if (k === 'zh-learned' && isO(v)) { var o = {}; Object.keys(v).forEach(function (n) { if (v[n] && v[n].length) o[n] = v[n].slice().sort(); }); return stable(o); }
    if (k === 'zh-notes' && isO(v)) return stable({ n: v.n || 0, list: (v.list || []).slice().sort(function (x, y) { return x.id < y.id ? -1 : 1; }) });
    return stable(v);
  }
  function equal(k, a, b) { return norm(k, a) === norm(k, b); }
  /* the small part of a copy that must be remembered to see later which side changed a setting */
  function baseOf(o) {
    var g = obj(o['zh-goal']), n = obj(o['zh-notes']), u = {};
    (Array.isArray(n.list) ? n.list : []).forEach(function (x) { if (x) u[x.id] = x.upd || 0; });
    return { 'zh-profile': o['zh-profile'], 'zh-goal': { z: g.z, t: g.t, m: g.m }, 'zh-shop': { eq: obj(o['zh-shop']).eq }, 'zh-notes': { draft: n.draft || '', u: u } };
  }

  /* ---------- saving on this device ---------- */
  var known = {};   /* the stored text that this page's memory already contains */
  var epoch = get(EPOCH), leaving = false;
  /* another account was opened on this device (in this or another tab): what this page has in memory belongs to someone else */
  function stale() { return leaving || get(EPOCH) !== epoch; }
  function checkEpoch() { if (!leaving && stale()) { leaving = true; location.reload(); } }
  function fill(k, m) {   /* put m into the object the page works with */
    var o = LIVE[k] && LIVE[k](); if (!o || o === m) return;
    if (k === 'zh-notes') { var by = {}; (o.list || []).forEach(function (x) { by[x.id] = x; }); m.list = m.list.map(function (x) { return by[x.id] && same(by[x.id], x) ? by[x.id] : x; }); }
    Object.keys(o).forEach(function (x) { if (!(x in m)) delete o[x]; });
    Object.keys(m).forEach(function (x) { o[x] = m[x]; });
  }
  function put(k, o) {
    if (stale()) { checkEpoch(); return false; }
    var raw = get(k), s = JSON.stringify(o);
    if (LIVE[k] && raw !== null && raw !== s && raw !== known[k]) {   /* another tab saved something since */
      var m = mergeKey(k, o, parse(raw), parse(known[k]) || undefined, 'a', marksOf(LIVE['zh-ach'](), parse(get('zh-ach')), k === 'zh-ach' ? o : null));
      s = JSON.stringify(m); fill(k, m);
    } else if (LIVE[k] && LIVE[k]() !== o) fill(k, parse(s));
    var ok = set(k, s); if (ok) known[k] = s; return ok;
  }
  /* the learner ticked ('wa') or un-ticked ('wd') a word, or deleted a note ('nd') */
  function mark(kind, id) {
    var A = LIVE['zh-ach']() || parse(get('zh-ach')) || { got: {}, pc: 0, run: 0 }, other = kind === 'wa' ? 'wd' : kind === 'wd' ? 'wa' : null;
    A[kind] = A[kind] || {}; A[kind][id] = Math.max(Date.now(), other && A[other] && A[other][id] ? A[other][id] + 1 : 0);
    put('zh-ach', A);
  }
  function testDays(act, f) { if (get('zh-testmode') === '1' && act && act.d) (parse(get('zh-test-fdays')) || []).forEach(function (d) { if (act.d[d]) f(act.d[d]); }); }
  /* everything saved here, as objects. Streak days repaired in test mode do not count. */
  function local() {
    var o = {}; OBJ.forEach(function (k) { var v = parse(get(k)); if (!none(v)) o[k] = v; });
    TXT.forEach(function (k) { var v = get(k); if (v !== null) o[k] = v; });
    testDays(o['zh-act'], function (r) { delete r.f; });
    return o;
  }
  /* the online form: {key: text}, the same as always */
  function pack(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = typeof o[k] === 'string' ? o[k] : JSON.stringify(o[k]); }); return JSON.stringify(r); }
  function unpack(s) {
    var r = parse(s), o = {}; if (!isO(r)) return null;
    Object.keys(r).forEach(function (k) { if (OBJ.indexOf(k) >= 0) { var v = parse(r[k]); if (!none(v)) o[k] = v; } else o[k] = r[k]; });
    return o;
  }
  /* write a merged copy to the device and into the open page; returns the keys that changed */
  function apply(o) {
    var ch = []; if (stale()) return ch;
    OBJ.concat(TXT).forEach(function (k) {
      if (none(o[k])) return; if (k === 'zh-act') testDays(o[k], function (r) { r.f = 1; }); var txt = TXT.indexOf(k) >= 0, raw = get(k), old = txt ? raw : parse(raw);
      if (txt ? raw !== null : !none(old) && equal(k, old, o[k]) && (k !== 'zh-notes' || (old.draft || '') === (o[k].draft || ''))) return;
      var s = txt ? o[k] : JSON.stringify(o[k]); if (!set(k, s)) return;
      ch.push(k); if (LIVE[k]) { fill(k, parse(s)); known[k] = s; }
    });
    return ch;
  }
  /* another tab saved: take it into this page's memory straight away */
  window.addEventListener('storage', function (e) {
    if (e.key === EPOCH || e.key === null) { checkEpoch(); return; }
    var k = e.key; if (!LIVE[k] || !e.newValue || stale()) return;
    var o = LIVE[k](), n = parse(e.newValue); if (!o || !n) return;
    fill(k, parse(JSON.stringify(mergeKey(k, o, n, parse(known[k]) || undefined, 'a', marksOf(LIVE['zh-ach'](), parse(get('zh-ach')))))));
    known[k] = e.newValue;
    if (api.onOther) try { api.onOther(k); } catch (x) {}
  });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') checkEpoch(); });
  window.addEventListener('pageshow', checkEpoch);

  /* ---------- several accounts on one device ----------
     'zh-owner' = the account the data on this device belongs to (missing: a guest's, it will join the first account that signs in).
     Another account's data is put aside whole under 'zh-keep-<account>' and comes back when that account signs in here again. */
  function owner() { return get(OWNER); }
  function setOwner(uid) { set(OWNER, uid); }
  function aside(uid) { var x = parse(get(ASIDE + uid)); return isO(x) && isO(x.data) ? x : null; }
  function putAside(uid) {
    var L = local(), box = { t: Date.now(), data: {}, dev: {} }, old = aside(uid);
    if (old) L = mergeAll(L, unpack(JSON.stringify(old.data)) || {}, undefined, 'a');
    box.data = parse(pack(L)); DEV.forEach(function (k) { var v = get(k); if (v !== null) box.dev[k] = v; });
    var s = JSON.stringify(box); return set(ASIDE + uid, s) && get(ASIDE + uid) === s;
  }
  /* open another account's data here. Everything of the account before must be put aside first. The page has to reload after. */
  function replace(uid, o, dev) {
    set(EPOCH, String(Date.now())); leaving = true;   /* from now on no tab saves what it has in memory */
    set(OWNER, '~');   /* half done, in case the browser is closed right now */
    OBJ.concat(DEV, DROP).forEach(del);
    var r = parse(pack(o)); Object.keys(r).forEach(function (k) { if (OBJ.indexOf(k) >= 0 || TXT.indexOf(k) >= 0) set(k, r[k]); });
    Object.keys(dev || {}).forEach(function (k) { if (DEV.indexOf(k) >= 0) set(k, dev[k]); });
    var p = parse(get('zh-push')); if (isO(p)) { p.d = ''; set('zh-push', JSON.stringify(p)); }   /* push.js: tell the sender again whose device this is */
    set(OWNER, uid);
  }

  var api = {
    OBJ: OBJ, TXT: TXT, put: put, mark: mark, get: get, set: set, del: del, parse: parse, stable: stable, stale: stale,
    mergeAll: mergeAll, mergeKey: mergeKey, equal: equal, baseOf: baseOf, local: local, pack: pack, unpack: unpack, apply: apply,
    owner: owner, setOwner: setOwner, aside: aside, putAside: putAside, dropAside: function (uid) { del(ASIDE + uid); }, replace: replace, onOther: null
  };
  return api;
})();
function zhPut(k, o) { return zhStore.put(k, o); }

