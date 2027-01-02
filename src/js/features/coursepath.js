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
    '.cppath{position:relative;box-sizing:border-box;width:100%;margin:6px auto 10px;max-width:460px;border-radius:28px;overflow:hidden;background:#bddb9f;border:1px solid color-mix(in srgb,#5f8a46 35%,var(--line));box-shadow:0 10px 28px -14px rgba(40,60,20,.45)}' +
    '.cppath .lnbg,.cppath .cptrail{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}' +
    '.cpdeco{position:absolute;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(40,50,20,.18))}.cpdeco svg{width:100%;height:100%;overflow:visible}' +
    '.cprow{position:absolute;width:128px;display:flex;flex-direction:column;align-items:center;z-index:1}' +
    '.cpn{position:relative;width:72px;height:72px;border:0;border-radius:50%;padding:0;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent;' +
      'background:var(--c);box-shadow:0 7px 0 var(--d),0 10px 14px -4px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;font-size:30px;color:#fff;transition:transform .1s,box-shadow .1s}' +
    '.cpn .em{position:relative;z-index:1}' +
    '.cpn:active{transform:translateY(5px);box-shadow:0 2px 0 var(--d)}' +
    '.cpn.l{--c:#D8443F;--d:#9E2A26}.cpn.g{--c:#8B5CF6;--d:#5B34B8;border-radius:22px}' +
    '.cpn.done.l{--c:#E3A72F;--d:#A87412}.cpn.done.g{--c:#E3A72F;--d:#A87412}' +
    '.cpn.lock{--c:#D9D2C7;--d:#ABA195;cursor:default}.cpn.lock .em{filter:grayscale(1);opacity:.55}' +
    '.cpn .ok{position:absolute;right:-4px;bottom:-4px;z-index:2;width:26px;height:26px;border-radius:50%;background:#2E9E5B;color:#fff;font-size:15px;font-weight:900;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 3px #fff}' +
    '.cpn .lk{position:absolute;right:-6px;bottom:-6px;z-index:2;font-size:18px}' +
    /* lesson partly done: a thick green ring + the percent */
    '.cpn .ring{position:absolute;inset:-13px;border-radius:50%;background:conic-gradient(#12B76A var(--p),rgba(255,255,255,.85) 0);-webkit-mask:radial-gradient(circle,transparent 39px,#000 40px);mask:radial-gradient(circle,transparent 39px,#000 40px);box-shadow:0 0 0 1px rgba(0,0,0,.06)}' +
    '.cpn .pct{position:absolute;left:50%;top:-20px;transform:translateX(-50%);z-index:2;padding:2px 8px;border-radius:999px;background:#12B76A;color:#fff;font-size:12.5px;font-weight:900;box-shadow:0 2px 0 #0A7A47}' +
    '.cprow.cur .cpn .pct{display:none}' +
    '.cplab{margin-top:13px;max-width:128px;padding:4px 9px;border-radius:12px;text-align:center;font-size:12.5px;font-weight:700;line-height:1.22;color:#2b2420;background:rgba(255,253,246,.9);box-shadow:0 2px 6px rgba(40,50,20,.15);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}' +
    '.cplab small{display:block;font-weight:700;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#8a7a68;margin-bottom:1px}' +
    '.cplab small.g{color:#7C3AED}.cprow.lock .cplab{opacity:.75}' +
    '.cpbub{position:absolute;top:22px;white-space:nowrap;padding:6px 12px;border-radius:10px;font-weight:900;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--c0,#D8443F);background:#fff;border:2px solid #eadfcf;animation:cpbob 1.4s ease-in-out infinite;z-index:3}' +
    '.cpbub.r{left:112px}.cpbub.l{right:112px}' +
    '.cpbub:after{content:"";position:absolute;top:50%;width:10px;height:10px;background:#fff;border:2px solid #eadfcf;transform:translateY(-50%) rotate(45deg)}' +
    '.cpbub.r:after{left:-7px;border-top:0;border-right:0}.cpbub.l:after{right:-7px;border-bottom:0;border-left:0}' +
    '.cprow.g .cpbub{--c0:#7C3AED}' +
    '@keyframes cpbob{0%,100%{transform:translateX(0)}50%{transform:translateX(var(--bx,4px))}}.cpbub.l{--bx:-4px}' +
    '.cprow.cur .cpn{animation:cppulse 2s ease-in-out infinite}' +
    '@keyframes cppulse{0%,100%{filter:none}50%{filter:brightness(1.12)}}' +
    '#gramEl .item.cplock{opacity:.55}' +
    '@media (min-width:1024px){#lessonsEl.cpon:not([hidden]){display:block!important;max-width:640px;margin-left:auto!important;margin-right:auto!important}}' +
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
    /* may this lesson be opened now? (links to lessons from other pages must not go around the path) */
    canOpen: function (n, i) { return unlocked(n) && !steps(n).list.some(function (x) { return x.k === 'l' && x.i === i && x.st === 'lock'; }); },
    next: function (n) { var s = steps(n); return s.first < 0 ? null : s.list[s.first]; }
  };
  var _shCp = show;
  show = function (v) {
    if (v !== 'gram' && !/^(hz:|writing:=)/.test(v || '')) FROM = REV = false;
    _shCp(v);
  };
  /* Back on a pattern opened from the path goes to the path (window capture runs before the grammar page's own handler) */
  window.addEventListener('click', function (e) {
    if (current !== 'gram' || e.target !== back) return;
    if (FROM || (REV && GS == null)) { e.stopImmediatePropagation(); e.preventDefault(); REV = false; backToPath(); }
  }, true);

  /* ---------- the path page ----------
     The steps stand on a painted landscape (pathart.js: sky, mountains, meadow) with big landmarks in the free spaces,
     joined by a dirt trail. The route is made of mixed pieces (sweeps left / right, waves, side steps, loops that turn
     back up), checked so that no step or label overlaps another. Same level + same width = same route. */
  function layout(cnt, W, seed) {
    var r = seed; function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    var R = Math.max(60, Math.min(W / 2 - 66, 150)), TOPY = ((window.zhPathArt && zhPathArt.TOP) || 150) + 64;
    var pts = [], boxes = [], maxY = TOPY - 120, last = '';
    function px(x) { return W / 2 + x * R; }
    function bx(x, y) { var c = px(x); return [[c - 44, y - 46, c + 44, y + 46], [c - 66, y + 46, c + 66, y + 102]]; }
    function hit(list) { return list.some(function (b) { return boxes.some(function (c) { return b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]; }); }); }
    function gen(k, lx, ly) {
      var o = [], i, s = lx >= 0 ? 1 : -1, m;
      if (k === 'right' || k === 'left') { var d = k === 'right' ? 1 : -1; m = 2 + Math.floor(rnd() * 2); for (i = 1; i <= m; i++) { var nx = Math.max(-.92, Math.min(.92, lx + d * .62 * i)); o.push([nx, ly + 150 * i]); if (Math.abs(nx) >= .92) break; } }
      else if (k === 'wave') { var ph = rnd() * 6; for (i = 1; i <= 4; i++) o.push([.8 * Math.sin(ph + i * 1.15), ly + 152 * i]); }
      else if (k === 'side') o.push([-s * .92, ly + 52]);
      else if (k === 'loop') { if (Math.abs(lx) < .55) return null; o.push([s * .2, ly + 152], [-s * .95, ly + 96], [-s * .5, ly + 304]); }
      else if (k === 'zig') { for (i = 1; i <= 4; i++) o.push([(i % 2 ? -1 : 1) * s * .68, ly + 82 * i]); }
      return o;
    }
    var KINDS = ['right', 'left', 'wave', 'side', 'loop', 'zig', 'wave', 'side', 'loop'];
    while (pts.length < cnt) {
      if (!pts.length) { pts.push([0, TOPY]); boxes = boxes.concat(bx(0, TOPY)); maxY = TOPY; last = 'start'; continue; }
      var lp0 = pts[pts.length - 1], ok = null, tries = 0;
      while (!ok && tries++ < 8) {
        var k = KINDS[Math.floor(rnd() * KINDS.length)]; if (k === last) continue;
        var c = gen(k, lp0[0], lp0[1]); if (!c || !c.length) continue;
        c = c.slice(0, cnt - pts.length);
        var save = boxes.slice(), good = true;
        for (var q = 0; q < c.length && good; q++) { var b2 = bx(c[q][0], c[q][1]); if (hit(b2)) good = false; else boxes = boxes.concat(b2); }
        if (good) { ok = c; last = k; } else boxes = save;
      }
      if (!ok) { ok = [[lp0[0] * .4, maxY + 152]]; boxes = boxes.concat(bx(ok[0][0], ok[0][1])); last = 'down'; }
      ok.forEach(function (p) { pts.push(p); maxY = Math.max(maxY, p[1]); });
    }
    /* landmarks in free places, away from steps and labels */
    var deco = [], A = window.zhPathArt, names = A ? A.ORDER.slice() : [];
    for (var j = names.length - 1; j > 0; j--) { var t = Math.floor(rnd() * (j + 1)), tmp = names[j]; names[j] = names[t]; names[t] = tmp; }
    for (var yy = TOPY + 10; names.length && yy < maxY + 40; yy += 70) {
      var side = rnd() < .5 ? -1 : 1, size = 84 + Math.floor(rnd() * 26);
      for (var tr = 0; tr < 2; tr++, side = -side) {
        var cx = side < 0 ? 6 + size / 2 + rnd() * 18 : W - 6 - size / 2 - rnd() * 18, b3 = [[cx - size / 2 + 6, yy - size / 2, cx + size / 2 - 6, yy + size / 2]];
        if (!hit(b3)) { boxes = boxes.concat(b3); deco.push({ n: names[deco.length % names.length], x: cx, y: yy, s: size, f: rnd() < .5 }); yy += 50; break; }
      }
    }
    return { pts: pts.map(function (p) { return [px(p[0]), p[1]]; }), H: maxY + 130, deco: deco };
  }
  function trail(pts, upto) {
    function d(list) {
      if (!list.length) return '';
      var s = 'M' + list[0][0] + ' ' + list[0][1];
      for (var i = 1; i < list.length; i++) { var a = list[i - 1], b = list[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; s += 'Q' + a[0] + ' ' + a[1] + ' ' + mx + ' ' + my + (i === list.length - 1 ? 'T' + b[0] + ' ' + b[1] : ''); }
      return s;
    }
    var all = d(pts), done = upto > 0 ? d(pts.slice(0, upto + 1)) : '';
    return '<path d="' + all + '" stroke="#b99a63" stroke-opacity=".35" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + all + '" stroke="#f1e2bc" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      (done ? '<path d="' + done + '" stroke="#ffd45c" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>' : '') +
      '<path d="' + all + '" stroke="#c7a86c" stroke-width="2.5" stroke-dasharray="2 11" fill="none" stroke-linecap="round"/>';
  }
  function decoSvg(name, flip) { var A = window.zhPathArt; if (!A || !A.ART[name]) return ''; return '<svg viewBox="0 0 120 120" aria-hidden="true"' + (flip ? ' style="transform:scaleX(-1)"' : '') + '>' + A.ART[name] + '</svg>'; }
  var lastW = 0;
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
    lessonsEl.appendChild(path);
    var W = Math.round(path.clientWidth || Math.min(innerWidth - 32, 460)); lastW = W;
    var LY = layout(S.list.length, W, n * 7919 + 13);
    path.style.height = LY.H + 'px';
    var A = window.zhPathArt;
    if (A) path.insertAdjacentHTML('beforeend', A.DEFS + A.background(W, LY.H, n * 131 + 29));
    var upto = S.first < 0 ? S.list.length - 1 : S.first;
    path.insertAdjacentHTML('beforeend', '<svg class="cptrail" viewBox="0 0 ' + W + ' ' + LY.H + '" aria-hidden="true">' + trail(LY.pts, upto) + '</svg>');
    LY.deco.forEach(function (d) {
      var e = mk('div', 'cpdeco'); e.style.cssText = 'left:' + (d.x - d.s / 2) + 'px;top:' + (d.y - d.s / 2) + 'px;width:' + d.s + 'px;height:' + d.s + 'px';
      e.innerHTML = decoSvg(d.n, d.f); path.appendChild(e);
    });
    S.list.forEach(function (x, j) {
      var P = LY.pts[j], row = mk('div', 'cprow ' + x.k + ' ' + x.st);
      row.style.left = (P[0] - 64) + 'px'; row.style.top = (P[1] - 36) + 'px';
      var b = mk('button', 'cpn ' + x.k + ' ' + x.st); b.type = 'button';
      var lab = mk('div', 'cplab');
      if (x.k === 'l') {
        var Tl = T[x.i]; b.appendChild(mk('span', 'em', typeof topicIcon === 'function' ? topicIcon(Tl, x.i) : '📖'));
        var pc = lessonPct(n, x.i);
        if (!x.done && pc > 0) {
          var ring = mk('span', 'ring'); ring.style.setProperty('--p', pc + '%'); b.appendChild(ring);
          b.appendChild(mk('span', 'pct', pc + '%'));
        }
        lab.append(mk('small', '', t2('cp_les').replace('%n%', x.i + 1)), document.createTextNode(Tl[ru ? 2 : 1] || ''));
        b.setAttribute('aria-label', t2('cp_les').replace('%n%', x.i + 1) + ': ' + (Tl[ru ? 2 : 1] || '') + (pc && !x.done ? ' · ' + pc + '%' : ''));
      } else {
        var g = G[x.i]; b.appendChild(mk('span', 'em', g[0]));
        lab.append(mk('small', 'g', t2('cp_gram')), document.createTextNode(L2(g[1])));
        b.setAttribute('aria-label', t2('cp_gram') + ': ' + L2(g[1]));
      }
      if (x.done) b.appendChild(mk('span', 'ok', '✓'));
      if (x.st === 'lock') b.appendChild(mk('span', 'lk', '🔒'));
      if (x.st === 'cur') { row.appendChild(mk('div', 'cpbub ' + (P[0] > W / 2 ? 'l' : 'r'), t2((x.k === 'l' && lp(n, x.i)) ? 'cp_cont' : 'cp_start'))); curEl = row; }
      b.addEventListener('click', function () {
        if (x.st === 'lock') { try { window.zhSfx && zhSfx.play('lock'); } catch (e) {} say2(t2('cp_locked')); return; }
        if (x.k === 'l') show('topic:' + x.i); else openG(x.i);
      });
      row.append(b, lab); path.appendChild(row);
    });
    if (curEl) setTimeout(function () { try { if (curEl.getBoundingClientRect().top > innerHeight * 0.7) curEl.scrollIntoView({ block: 'center' }); } catch (e) {} }, 60);
  };
  /* a new width (phone turned, window resized): draw the route again */
  var rzT = 0;
  addEventListener('resize', function () {
    clearTimeout(rzT);
    rzT = setTimeout(function () {
      if (current !== 'lessons' || lessonsEl.hidden) return;
      var p = lessonsEl.querySelector('.cppath'); if (p && Math.abs(p.clientWidth - lastW) > 8) { var y = scrollY; renderLessons(); scrollTo(0, y); }
    }, 250);
  });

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
