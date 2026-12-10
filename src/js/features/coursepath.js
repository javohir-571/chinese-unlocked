/* ===== One lessons path: lessons and grammar in one order (like a game map) =====
   The level's "Lessons" page (renderLessons) becomes a winding path of round steps. Lessons keep their own bite path
   (tap a lesson step = its page, as before); grammar patterns are spread over the level, each one no earlier than the
   lesson whose words its examples need (zhGramSlot in grammar.js). A step opens once the step before it is done
   (or it was already started, the level is passed, or test mode is on). The Grammar tile on the level page is gone;
   a "Grammar review" button on the path opens the list of all patterns of the level (ones not reached yet are locked). */
(function () {
  S2('cp_title', 'Lessons & grammar', 'Уроки и грамматика');
  S2('cp_rev', 'Grammar review', 'Повторить грамматику');
  S2('cp_revd', 'All grammar patterns of HSK %n%', 'Все грамматические темы HSK %n%');
  S2('cp_locked', 'Finish the step before this one first.', 'Сначала пройдите предыдущий шаг.');
  S2('cp_revlock', 'You will reach this pattern on the lessons path.', 'Эта тема откроется на пути уроков.');
  S2('cp_cont', 'Continue', 'Продолжить');
  S2('cp_start', 'Start', 'Начать');
  S2('cp_gram', 'Grammar', 'Грамматика');
  S2('cp_les', 'Lesson %n%', 'Урок %n%');
  S2('cp_hubd', 'Lessons and grammar in one path', 'Уроки и грамматика на одном пути');
  S2('cp_done', '%d% of %t% steps done', 'Пройдено шагов: %d% из %t%');

  var css = document.createElement('style');
  css.textContent =
    '.cphead{background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin:4px 0 8px}' +
    '.cphead .t{font-weight:800;font-size:18px}.cphead .s{font-size:13px;color:var(--muted);margin-top:2px}' +
    '.cphead .bar{height:8px;border-radius:9px;background:color-mix(in srgb,var(--ink) 10%,transparent);margin-top:10px;overflow:hidden}.cphead .bar i{display:block;height:100%;background:var(--seal);border-radius:9px}' +
    '.cprev{display:flex;align-items:center;gap:12px;width:100%;margin-top:12px;padding:11px 14px;font:inherit;color:var(--ink);text-align:left;background:color-mix(in srgb,#7C3AED 9%,var(--surface));border:1.5px solid color-mix(in srgb,#7C3AED 35%,transparent);border-radius:14px;cursor:pointer}' +
    '.cprev .ic{font-size:22px}.cprev b{display:block;font-size:15px}.cprev small{display:block;font-size:12.5px;color:var(--muted)}.cprev .ch{margin-left:auto;font-size:20px;color:#7C3AED}' +
    '.cppath{position:relative;display:flex;flex-direction:column;align-items:center;padding:18px 0 40px}' +
    '.cprow{position:relative;display:flex;flex-direction:column;align-items:center;margin:0 0 18px;transition:transform .2s}' +
    '.cpn{position:relative;width:74px;height:70px;border:0;border-radius:50%;padding:0;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent;' +
      'background:var(--c);box-shadow:0 7px 0 var(--d);display:flex;align-items:center;justify-content:center;font-size:30px;color:#fff;transition:transform .1s,box-shadow .1s}' +
    '.cpn:active{transform:translateY(5px);box-shadow:0 2px 0 var(--d)}' +
    '.cpn.l{--c:#D8443F;--d:#9E2A26}.cpn.g{--c:#8B5CF6;--d:#5B34B8;border-radius:22px}' +
    '.cpn.done.l{--c:#E3A72F;--d:#A87412}.cpn.done.g{--c:#E3A72F;--d:#A87412}' +
    '.cpn.lock{--c:#CFC6BC;--d:#A99F94;filter:saturate(.3);cursor:default}' +
    '[data-theme="dark"] .cpn.lock{--c:#4A4440;--d:#2F2B28}' +
    '.cpn .ok{position:absolute;right:-4px;bottom:-4px;width:24px;height:24px;border-radius:50%;background:#2E9E5B;color:#fff;font-size:14px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px var(--bg)}' +
    '.cpn .lk{position:absolute;right:-4px;bottom:-4px;font-size:16px}' +
    '.cpn .ring{position:absolute;inset:-7px;border-radius:50%;background:conic-gradient(#E3A72F var(--p),color-mix(in srgb,var(--ink) 12%,transparent) 0);-webkit-mask:radial-gradient(circle,transparent 41px,#000 42px);mask:radial-gradient(circle,transparent 41px,#000 42px)}' +
    '.cpn.g .ring{display:none}' +
    '.cplab{margin-top:12px;max-width:190px;text-align:center;font-size:13px;font-weight:700;line-height:1.25;color:var(--ink)}' +
    '.cplab small{display:block;font-weight:600;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:1px}' +
    '.cplab small.g{color:#7C3AED}.cprow.lock .cplab{opacity:.55}' +
    '.cpbub{position:absolute;top:-40px;left:50%;transform:translateX(-50%);white-space:nowrap;padding:6px 12px;border-radius:10px;font-weight:900;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--c0,#D8443F);background:var(--surface);border:2px solid var(--line);animation:cpbob 1.4s ease-in-out infinite;z-index:2}' +
    '.cpbub:after{content:"";position:absolute;left:50%;bottom:-7px;width:10px;height:10px;background:var(--surface);border-right:2px solid var(--line);border-bottom:2px solid var(--line);transform:translateX(-50%) rotate(45deg)}' +
    '.cprow.g .cpbub{--c0:#7C3AED}' +
    '@keyframes cpbob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-5px)}}' +
    '.cprow.cur .cpn{animation:cppulse 2s ease-in-out infinite}' +
    '@keyframes cppulse{0%,100%{filter:none}50%{filter:brightness(1.12)}}' +
    '#gramEl .item.cplock{opacity:.55}' +
    '@media (min-width:1024px){#lessonsEl.cpon{display:block!important;max-width:640px;margin-left:auto!important;margin-right:auto!important}}' +
    '@media (prefers-reduced-motion:reduce){.cpbub,.cprow.cur .cpn{animation:none}}';
  document.head.appendChild(css);

  /* ---------- the order ---------- */
  function lkey(n, i) { return n > 1 ? n + ':' + i : i; }
  function lp(n, i) { return PROG[lkey(n, i)] || null; }
  function lessonDone(n, i) { var p = lp(n, i); return !!(p && p.t && p.d >= p.t) || ((typeof TB === 'object' && TB[lkey(n, i)]) || 0) >= 0.8; }
  function lessonPct(n, i) { var p = lp(n, i); return p && p.t ? Math.min(100, Math.round(p.d / p.t * 100)) : 0; }
  function gDone(n, gi) { return !!((PROG.gram && PROG.gram[n]) || {})[gi]; }
  function passed(n) { return !!((typeof PASSED === 'object' && PASSED[n]) || (((PROG.exam || {})[n]) || 0) >= 0.8); }
  var ORDER = {};
  function order(n) {
    if (ORDER[n]) return ORDER[n];
    var T = TOPS[n] || [], G = GRAM[n] || [], at = [], out = [];
    /* spread the patterns over the first ~85% of the lessons, but never before the lesson their example words need */
    G.forEach(function (g, gi) {
      var even = Math.floor((gi + 0.5) * T.length * 0.85 / Math.max(1, G.length));
      var need = window.zhGramSlot ? zhGramSlot(n, gi) : -1;
      at.push(Math.min(Math.max(even, need, 0), Math.max(0, T.length - 1)));
    });
    T.forEach(function (t, i) {
      out.push({ k: 'l', i: i });
      G.forEach(function (g, gi) { if (at[gi] === i) out.push({ k: 'g', i: gi }); });
    });
    if (T.length) ORDER[n] = out;
    return out;
  }
  function isDone(n, x) { return x.k === 'l' ? lessonDone(n, x.i) : gDone(n, x.i); }
  /* every step with its state: done / open / cur / lock */
  function steps(n) {
    var o = order(n), first = -1, all = passed(n) || isAdm();
    o.forEach(function (x, j) { x.done = isDone(n, x); if (!x.done && first < 0) first = j; });
    o.forEach(function (x, j) {
      var started = x.k === 'l' && !!lp(n, x.i);
      x.st = x.done ? 'done' : j === first ? 'cur' : (all || started || first < 0 || j < first) ? 'open' : 'lock';
    });
    return { list: o, first: first };
  }

  /* ---------- opening a grammar pattern from the path ---------- */
  var FROM = false, REV = false;   /* REV: the review list was opened from the path */
  function openG(gi) {
    show('gram'); FROM = true;
    GS = gi; renderGram(); window.scrollTo(0, 0);
  }
  function backToPath() { FROM = false; show('lessons'); }
  window.zhCoursePath = {
    from: function () { return FROM && current === 'gram'; },
    back: backToPath,
    openG: openG,
    steps: steps,
    next: function (n) { var s = steps(n); return s.first < 0 ? null : s.list[s.first]; }
  };
  var _shCp = show;
  show = function (v) {
    if (v !== 'gram' && !(typeof v === 'string' && v.indexOf('hz:') === 0)) FROM = REV = false;
    _shCp(v);
  };
  /* Back on a pattern opened from the path goes to the path (window capture runs before the grammar page's own handler) */
  window.addEventListener('click', function (e) {
    if (current !== 'gram' || e.target !== back) return;
    if (FROM || (REV && GS == null)) { e.stopImmediatePropagation(); e.preventDefault(); REV = false; backToPath(); }
  }, true);

  /* ---------- the path page ---------- */
  var ZIG = [0, 58, 88, 58, 0, -58, -88, -58];
  renderLessons = function () {
    lessonsEl.textContent = ''; lessonsEl.classList.add('cpon');
    var n = curLv, T = TOPS[n] || [], G = GRAM[n] || [], S = steps(n), ru = lang === 'ru';
    var nd = S.list.filter(function (x) { return x.done; }).length, tot = S.list.length;
    var head = mk('div', 'cphead');
    head.append(mk('div', 't', t2('cp_title') + ' · HSK ' + n), mk('div', 's', t2('cp_done').replace('%d%', nd).replace('%t%', tot)));
    var bar = mk('div', 'bar'), bi = mk('i'); bi.style.width = Math.round(100 * nd / Math.max(1, tot)) + '%'; bar.appendChild(bi); head.appendChild(bar);
    if (G.length) {
      var rv = mk('button', 'cprev'); rv.type = 'button';
      var tx = mk('span'); tx.append(mk('b', '', t2('cp_rev')), mk('small', '', t2('cp_revd').replace('%n%', n)));
      rv.append(mk('span', 'ic', '📘'), tx, mk('span', 'ch', '›'));
      rv.addEventListener('click', function () { FROM = false; show('gram'); REV = true; });
      head.appendChild(rv);
    }
    lessonsEl.appendChild(head);
    var path = mk('div', 'cppath'), curEl = null;
    S.list.forEach(function (x, j) {
      var row = mk('div', 'cprow ' + x.k + ' ' + x.st); row.style.transform = 'translateX(' + ZIG[j % ZIG.length] + 'px)';
      var b = mk('button', 'cpn ' + x.k + ' ' + x.st); b.type = 'button';
      var lab = mk('div', 'cplab');
      if (x.k === 'l') {
        var Tl = T[x.i]; b.appendChild(document.createTextNode(typeof topicIcon === 'function' ? topicIcon(Tl, x.i) : '📖'));
        var pc = lessonPct(n, x.i);
        if (!x.done && pc > 0) { var ring = mk('span', 'ring'); ring.style.setProperty('--p', pc + '%'); b.appendChild(ring); }
        lab.append(mk('small', '', t2('cp_les').replace('%n%', x.i + 1)), document.createTextNode(Tl[ru ? 2 : 1] || ''));
        b.setAttribute('aria-label', t2('cp_les').replace('%n%', x.i + 1) + ': ' + (Tl[ru ? 2 : 1] || ''));
      } else {
        var g = G[x.i]; b.appendChild(document.createTextNode(g[0]));
        lab.append(mk('small', 'g', t2('cp_gram')), document.createTextNode(L2(g[1])));
        b.setAttribute('aria-label', t2('cp_gram') + ': ' + L2(g[1]));
      }
      if (x.done) b.appendChild(mk('span', 'ok', '✓'));
      if (x.st === 'lock') b.appendChild(mk('span', 'lk', '🔒'));
      if (x.st === 'cur') { row.appendChild(mk('div', 'cpbub', t2((x.k === 'l' && lp(n, x.i)) ? 'cp_cont' : 'cp_start'))); curEl = row; }
      b.addEventListener('click', function () {
        if (x.st === 'lock') { say2(t2('cp_locked')); return; }
        if (x.k === 'l') show('topic:' + x.i); else openG(x.i);
      });
      row.append(b, lab); path.appendChild(row);
    });
    lessonsEl.appendChild(path);
    if (curEl) setTimeout(function () { try { if (curEl.getBoundingClientRect().top > innerHeight * 0.7) curEl.scrollIntoView({ block: 'center' }); } catch (e) {} }, 60);
  };

  /* ---------- grammar review list: patterns not reached yet are locked ---------- */
  var _rgCp = renderGram;
  renderGram = function () {
    _rgCp.apply(this, arguments);
    if (GS != null || !GRAM[curLv]) return;
    var S = steps(curLv), reach = {};
    S.list.forEach(function (x, j) { if (x.k === 'g' && x.st !== 'lock') reach[x.i] = 1; });
    [].forEach.call(gramEl.querySelectorAll(':scope > button.item'), function (b, gi) {
      if (reach[gi]) return;
      var c = b.cloneNode(true); c.classList.add('cplock'); c.appendChild(mk('span', 'lk', '🔒'));
      c.addEventListener('click', function () { say2(t2('cp_revlock')); });
      b.parentNode.replaceChild(c, b);
    });
  };

  /* ---------- level page: no separate Grammar tile; the Lessons tile says it holds both ---------- */
  var _rhCp = renderHub;
  renderHub = function () {
    _rhCp.apply(this, arguments);
    [].forEach.call(hub.querySelectorAll('.item'), function (b) {
      var z = b.querySelector('.zh'); if (!z) return;
      if (z.textContent === '语法') b.remove();
      else if (z.textContent === '课程') { var d = b.querySelector('.desc'); if (d) d.textContent = 'kèchéng · ' + t2('cp_hubd'); }
    });
  };
})();
