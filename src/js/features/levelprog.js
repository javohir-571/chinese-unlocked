/* ===== Level page (HSK n): progress at a glance =====
   A summary card on top (the whole level) and a bar in every tile: lessons, grammar, vocabulary, final exam. */
(function () {
  S2('lp_title', 'Your progress in HSK %n%', 'Ваш прогресс в HSK %n%');
  S2('lp_less', 'Lessons', 'Уроки');
  S2('lp_gram', 'Grammar', 'Грамматика');
  S2('lp_words', 'Words', 'Слова');
  S2('lp_exam', 'Exam', 'Экзамен'); S2('lp_pass', 'Passed', 'Пройден'); S2('lp_pass2', 'passed', 'пройдено');
  S2('lp_ldone', '%a% of %b% lessons done', 'Пройдено уроков: %a% из %b%');
  S2('lp_wdone', '%a% of %b% words learned', 'Выучено слов: %a% из %b%');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }

  var css = document.createElement('style');
  css.textContent =
    '.lpcard{grid-column:1/-1;padding:16px 18px;margin:0 0 14px}' +
    '.lpcard .top{display:flex;align-items:baseline;justify-content:space-between;gap:10px;font-weight:800;font-size:16px}' +
    '.lpcard .top b{font-size:26px;color:var(--seal)}' +
    '.lpcard .big{height:12px;border-radius:7px;background:var(--line);overflow:hidden;margin:10px 0 12px}.lpcard .big i{display:block;height:100%;border-radius:7px;background:var(--seal);transition:width .8s}' +
    '.lpcard .parts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}' +
    '.lpcard .parts div{font-size:12px;color:var(--muted);font-weight:600}.lpcard .parts b{display:block;font-size:15px;color:var(--ink);margin-bottom:4px}' +
    '.lpcard .sm{display:block;height:5px;border-radius:3px;background:var(--line);overflow:hidden}.lpcard .sm i{display:block;height:100%;background:var(--seal)}' +
    '#hub .lpbar{display:block;height:5px;border-radius:3px;background:var(--line);margin-top:8px;overflow:hidden;max-width:260px}' +
    '#hub .lpbar i{display:block;height:100%;border-radius:3px;background:var(--seal);transition:width .7s}' +
    '@media (max-width:420px){.lpcard .parts{grid-template-columns:repeat(2,1fr)}}';
  document.head.appendChild(css);

  /* ---------- the words this learner has learned ----------
     = words ticked in Vocabulary + the words of finished lesson bites (a lesson that was only opened adds nothing).
     THE one list: level page, Smart review, "words learned" achievements, Practice and Writing all use it. */
  /* finished bites of a lesson; progress from the old lesson style ({d, t} only) counts as lessons.js carries it over */
  function bitesDone(p, nb) { return !p ? 0 : p.b != null ? p.b : p.t && p.d >= p.t ? nb : Math.min(nb, Math.floor(nb * (p.d || 0) / (p.t || 1))); }
  function eachLearned(add) {
    var ln = {}; try { ln = (typeof learned === 'object' && learned) || {}; } catch (e) {}
    Object.keys(ln).forEach(function (n) { (ln[n] || []).forEach(add); });
    for (var n = 1; n <= 6; n++) (TOPS[n] || []).forEach(function (T, i) {
      var p = PROG[n > 1 ? n + ':' + i : i]; if (!p || !(p.b || p.d)) return;
      try { var B = zhLessonPlan(n, i).bites, k = bitesDone(p, B.length); B.forEach(function (bt, j) { if (j < k) bt.words.forEach(add); }); } catch (e) {}
    });
  }
  var LVOF = null;
  /* {w: {word: 1}, n: {level: how many of its words}, total}: every word counts once, in the level it belongs to */
  window.zhLearned = function () {
    var K = window.zhSwipeShow; if (K && K.learned) return K.learned;   /* only while a swipe opens a page (it asks about 8 times): the same answer */
    if (!LVOF) { LVOF = {}; for (var n = 1; n <= 6; n++) (LVW[n] || []).forEach(function (w) { LVOF[w] = n; }); }
    var o = { w: {}, n: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }, total: 0 };
    eachLearned(function (w) { var l = LVOF[w]; if (!l || o.w[w]) return; o.w[w] = 1; o.n[l]++; o.total++; });
    if (K) K.learned = o;
    return o;
  };

  function pct(a, b) { return b ? Math.min(100, Math.round(100 * a / b)) : 0; }
  function stats(n) {
    var T = TOPS[n] || [], ld = 0, lsum = 0;
    T.forEach(function (x, i) { var p = PROG[n > 1 ? n + ':' + i : i]; if (p && p.t) { lsum += Math.min(1, p.d / p.t); if (p.d >= p.t) ld++; } });
    var G = (typeof GRAM === 'object' && GRAM[n]) || [], gd = G.length ? Object.keys((PROG.gram && PROG.gram[n]) || {}).length : 0;
    var W = (LVW[n] || []).length, wl = zhLearned().n[n];
    var ex = (PROG.exam || {})[n] || 0, passed = !!((typeof PASSED === 'object' && PASSED[n]) || ex >= 0.8);
    var o = {
      l: { a: ld, b: T.length, p: T.length ? Math.round(100 * lsum / T.length) : 0 },
      g: { a: gd, b: G.length, p: pct(gd, G.length) },
      w: { a: wl, b: W, p: pct(wl, W) },
      e: { p: passed ? 100 : Math.round(ex * 100) }
    };
    var parts = [o.l.p, o.w.p, o.e.p], wts = [5, 2, 2];   /* lessons count most */
    if (G.length) { parts.push(o.g.p); wts.push(2); }
    var s = 0, ws = 0; parts.forEach(function (v, i) { s += v * wts[i]; ws += wts[i]; });
    o.all = (typeof PASSED === 'object' && PASSED[n]) ? 100 : Math.round(s / ws);   /* a level below the chosen start is complete */
    o.done = passed;   /* display only: shown as “Passed”; the numbers above stay the real ones */
    o.need = Math.round(80 * (ws - 2) / ws);   /* the exam opens at 80% of everything except the exam itself (weight 2), in the same numbers as o.all */
    return o;
  }
  /* THE level percentage: the levels list (pct in 02-core-ui.js), this card and the exam lock all use it. Never work it out anywhere else. */
  window.zhLevelStats = stats;
  try { paintLevels(); if (window.zhPaintReview) zhPaintReview(); } catch (e) {}
  function bar(p, cls) { var b = mk('span', cls || 'lpbar'), i = mk('i'); i.style.width = p + '%'; b.appendChild(i); return b; }

  function paint() {
    var hub = document.getElementById('hub'); if (!hub || !/^hsk\d$/.test(current || '')) return;
    var n = curLv, s = stats(n);
    /* summary card */
    var old = document.getElementById('lpcard'); if (old) old.remove();
    var c = mk('div', 'tcard lpcard'); c.id = 'lpcard';
    var top = mk('div', 'top'); top.append(mk('span', '', f(t2('lp_title'), { n: n })), mk('b', '', s.done ? t2('lp_pass') : s.all + '%'));
    var big = mk('div', 'big'), bi = mk('i'); bi.style.width = (s.done ? 100 : s.all) + '%'; big.appendChild(bi);
    var parts = mk('div', 'parts');
    [['lp_less', s.l.p, s.l.a + '/' + s.l.b], (s.g.b ? ['lp_gram', s.g.p, s.g.a + '/' + s.g.b] : null), ['lp_words', s.w.p, s.w.a + '/' + s.w.b], ['lp_exam', s.e.p, s.e.p >= 100 ? '✓' : s.e.p ? s.e.p + '%' : '—']]
      .forEach(function (x) { if (!x) return; var d = mk('div'); d.append(mk('b', '', s.done ? '✓' : x[2]), document.createTextNode(t2(x[0])), bar(s.done ? 100 : x[1], 'sm')); d.lastChild.style.marginTop = '5px'; parts.appendChild(d); });
    c.append(top, big, parts);
    hub.parentNode.insertBefore(c, hub);
    /* a bar in every tile */
    [].forEach.call(hub.querySelectorAll(':scope > .item'), function (b) {
      var z = b.querySelector('.zh'), box = z && z.nextSibling; if (!z || !box) return;
      var old2 = box.querySelector('.lpbar'); if (old2) old2.remove();
      var k = z.textContent, p = null, d = box.querySelector('.desc');
      if (k === '课程') { p = s.l.p; if (d) d.textContent = 'kèchéng · ' + (s.done ? t2('lp_pass2') : f(t2('lp_ldone'), { a: s.l.a, b: s.l.b })); }
      else if (k === '语法') p = s.g.p;
      else if (k === '词汇') { p = s.w.p; if (d) d.textContent = 'cíhuì · ' + (s.done ? t2('lp_pass2') : f(t2('lp_wdone'), { a: s.w.a, b: s.w.b })); }
      else if (k === '考试') p = s.e.p;
      if (p != null) box.appendChild(bar(s.done ? 100 : p));
    });
  }
  /* ---------- the words this learner knows (used by Practice and the grammar pages) ----------
     = the learned words (above) + every word of a level passed
       (an exam of 80%+, or a level below the one chosen at the start) */
  var KN = null, KT = 0;
  window.zhKnown = function () {
    if (KN && Date.now() - KT < 1500) return KN;
    var K = {}, C = {};
    function add(w) { if (!w || K[w]) return; K[w] = 1; for (var i = 0; i < w.length; i++) C[w[i]] = 1; }
    eachLearned(add);
    for (var n = 1; n <= 6; n++) {
      var ex = (PROG.exam || {})[n] || 0;
      if ((typeof PASSED === 'object' && PASSED[n]) || ex >= 0.8) (LVW[n] || []).forEach(add);
    }
    KN = { w: K, c: C }; KT = Date.now(); return KN;
  };
  /* is this word known? An HSK word must be learned itself; another word (a name, a phrase) counts when all its characters are known */
  var HSKW = null;
  window.zhKnowsWord = function (w) {
    var k = zhKnown(); if (k.w[w]) return true;
    if (!HSKW) { HSKW = {}; for (var n = 1; n <= 6; n++) (LVW[n] || []).forEach(function (x) { HSKW[x] = 1; }); }
    if (HSKW[w]) return false;
    for (var i = 0; i < w.length; i++) if (!k.c[w[i]]) return false;
    return true;
  };

  var _sh = show;
  show = function (v) { _sh.apply(this, arguments); var o = document.getElementById('lpcard'); if (o && !/^hsk\d$/.test(v || '')) o.remove(); if (/^hsk\d$/.test(v || '')) setTimeout(paint, 0); };
})();
