/* ===== Handwriting practice =====
   The learner writes a character stroke by stroke with a finger (or mouse). Each stroke is compared with the real
   stroke (Make Me a Hanzi median lines, already in the app's data): right place, right direction, right order.
   Like the stroke-order animations, it needs Google sign-in and an internet connection (see gate.js). */
(function () {
  S2('wr', 'Writing', 'Письмо');
  S2('wr_ttl', 'Handwriting practice', 'Практика письма');
  S2('wr_d', 'Write each character stroke by stroke. The app checks the order and direction of every stroke.', 'Пишите иероглиф черта за чертой. Приложение проверяет порядок и направление каждой черты.');
  S2('wr_pick', 'Characters from your words', 'Иероглифы из ваших слов');
  S2('wr_pick0', 'Characters of HSK %n%', 'Иероглифы HSK %n%');
  S2('wr_rand', 'Practise my words (endless)', 'Тренировать мои слова (без конца)');
  S2('wr_cnt', 'Written: %n%', 'Написано: %n%');
  S2('wr_done_n', '%a% of %b% done', '%a% из %b% готово');
  S2('wr_stop', 'Stop', 'Закончить');
  S2('wr_char_of', 'Character %a% of %b%', 'Иероглиф %a% из %b%');
  S2('wr_stroke', 'Stroke %a% of %b%', 'Черта %a% из %b%');
  S2('wr_try', 'Not quite. Try this stroke again.', 'Не совсем. Попробуйте эту черту ещё раз.');
  S2('wr_hintm', 'Watch the red stroke, then write it.', 'Посмотрите на красную черту и напишите её.');
  S2('wr_good', 'Well done! Mistakes: %n%.', 'Отлично! Ошибок: %n%.');
  S2('wr_perfect', 'Perfect! No mistakes.', 'Идеально! Без ошибок.');
  S2('wr_outline', 'Outline', 'Контур');
  S2('wr_hint', 'Hint', 'Подсказка');
  S2('wr_again', 'Again', 'Ещё раз');
  S2('wr_next', 'Next character', 'Следующий иероглиф');
  S2('wr_fin', 'All done! You wrote %n% characters.', 'Готово! Вы написали иероглифов: %n%.');
  S2('wr_nodata', 'No stroke data for this character.', 'Для этого иероглифа нет данных о чертах.');
  S2('wr_btn', 'Practise writing', 'Потренировать письмо');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }   /* %n% placeholders: tr() would eat {n} */

  var css = document.createElement('style');
  css.textContent = '.wrpad{position:relative;width:min(340px,86vw);aspect-ratio:1;margin:12px auto;border:1.5px solid var(--line);border-radius:18px;background:var(--surface);overflow:hidden;touch-action:none}' +
    '.wrpad svg,.wrpad canvas{position:absolute;inset:0;width:100%;height:100%}.wrpad canvas{cursor:crosshair}' +
    '.wrhd{text-align:center;margin-top:8px}.wrhd b{font-family:var(--serif);font-size:30px}.wrhd span{display:block;color:var(--muted);font-size:15px}' +
    '.wrmsg{text-align:center;min-height:22px;color:var(--muted);font-size:14px;margin:4px 0}.wrmsg.bad{color:#c9302c}.wrmsg.ok{color:#2f8a52;font-weight:600}' +
    '.wrtools{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}.wrtools button{padding:8px 14px;font:inherit;font-size:14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}.wrtools button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}' +
    '.wrchips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.wrchips button{width:48px;height:48px;font-family:var(--serif);font-size:24px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}' +
    '.wrpbtn{display:block;margin:16px auto 4px}' +
    '.wrprog{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0 0}.wrpbox{display:flex;gap:6px}' +
    '.wrpc{width:44px;height:44px;display:grid;place-items:center;font-family:var(--serif);font-size:26px;border:1.5px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);opacity:.28;transition:opacity .3s,border-color .3s}' +
    '.wrpc.cur{border-color:var(--seal);opacity:.4}.wrpc.done{opacity:1;border-color:var(--ink)}.wrpcnt{font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap}';
  document.head.appendChild(css);

  var ZH = /[㐀-鿿]/;
  function chars(text) { var s = {}, o = []; String(text).split('').forEach(function (c) { if (ZH.test(c) && !s[c]) { s[c] = 1; o.push(c); } }); return o; }
  /* characters from words the learner has learned (finished bites, ticked words), in the order of the lessons */
  function myChars() {
    var all = [], L = zhLearned().w;
    for (var n = 1; n <= 6; n++) {
      (TOPS[n] || []).forEach(function (T) { if (typeof T[5] === 'string') T[5].split(' ').forEach(function (w) { if (L[w]) all.push(w); }); });
      ((typeof learned !== 'undefined' && learned[n]) || []).forEach(function (w) { all.push(w); });
    }
    return chars(all.join(''));
  }

  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  var LIST = [], POS = 0, DONE = 0, ENDLESS = false, BAG = [], LAST = '';
  /* everything the learner has learned (words, also longer ones): every item comes once per round in random order, so all appear equally often */
  function wordPool() {
    var o = [], seen = {};
    function add(w) { if (w && !seen[w] && w.length <= 6 && /^[㐀-鿿]+$/.test(w)) { seen[w] = 1; o.push(w); } }
    try { Object.keys(zhKnown().w).forEach(add); } catch (e) {}
    myChars().forEach(add);
    if (o.length < 4) chars((LVW[curLv || 1] || []).slice(0, 40).join('')).forEach(add);
    return o;
  }
  function nextWord() {
    if (!BAG.length) {
      BAG = shuf(wordPool());
      if (BAG.length > 1 && BAG[BAG.length - 1] === LAST) { var t = BAG[0]; BAG[0] = BAG[BAG.length - 1]; BAG[BAG.length - 1] = t; }
    }
    LAST = BAG.pop(); return LAST;
  }

  function lockedBox() { return window.zhStrokesOK && !zhStrokesOK() ? zhStrokeLock() : null; }
  function home() {
    el.textContent = '';
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', '✍️'), mk('h3', 'sec', t2('wr_ttl'))); el.appendChild(c);
    var lk = lockedBox(); if (lk) { el.appendChild(lk); return; }
    var mine = myChars(), lv = curLv || 1, pool = mine.length >= 6 ? mine : chars((LVW[lv] || []).join(''));
    el.appendChild(mk('p', 'qt', mine.length >= 6 ? t2('wr_pick') : f(t2('wr_pick0'), { n: lv })));
    var box = mk('div', 'wrchips');
    pool.slice(0, 60).forEach(function (ch) { var b = mk('button', '', ch); b.lang = 'zh'; b.addEventListener('click', function () { show('writing:' + ch); }); box.appendChild(b); });
    el.appendChild(box);
    var r = mk('button', 'start', t2('wr_rand'));
    r.addEventListener('click', function () { show('writing:*'); });
    el.appendChild(r);
  }
  function start(text) { ENDLESS = text === '*'; BAG = []; LIST = ENDLESS ? [] : text.charAt(0) === '=' ? [text.slice(1).split('').filter(function (c) { return ZH.test(c); }).join('')] : chars(text); POS = 0; DONE = 0; step(); }
  function step() {
    el.textContent = ''; window.scrollTo(0, 0);
    var lk = lockedBox(); if (lk) { el.appendChild(lk); return; }
    if (!ENDLESS && POS >= LIST.length) {
      var c = mk('div', 'tcard'); c.append(mk('span', 'tem', '🎉'), mk('h3', 'sec', f(t2('wr_fin'), { n: DONE })));
      var b = mk('button', 'start', lang === 'ru' ? 'Выбрать другие' : 'Choose more'); b.addEventListener('click', function () { show('writing'); });
      el.append(c, b); return;
    }
    var ch = ENDLESS ? nextWord() : LIST[POS];
    if (ch.length > 1) { phrase(ch); return; }
    ensureDB().then(function () {
      var D = info(ch);
      if (!D || !D.m || !D.m.length) { el.appendChild(mk('div', 'bub', ch + ' — ' + t2('wr_nodata'))); var nb = mk('button', 'start', t2('wr_next')); nb.addEventListener('click', function () { POS++; step(); }); el.appendChild(nb); return; }
      pad(ch, D);
    });
  }

  /* a whole word or phrase on one big board: one square per character, written in order, left to right */
  function phrase(word) {
    var cs = word.split('');
    ensureDB().then(function () {
      var Ds = cs.map(function (c) { return info(c); });
      if (Ds.some(function (D) { return !D || !D.m || !D.m.length; })) { POS++; if (ENDLESS) step(); else { el.appendChild(mk('div', 'bub', word + ' — ' + t2('wr_nodata'))); } return; }
      var n = cs.length, wide = window.innerWidth >= 1024, cols = n <= 2 ? n : (n === 3 && wide ? 3 : 2), rows = Math.ceil(n / cols);
      /* where each character's square sits (in square units): 3 characters on a phone = two on top, the third centred below */
      function cell(i) { return n === 3 && !wide ? [[0, 0], [1, 0], [0.5, 1]][i] : [i % cols, Math.floor(i / cols)]; }
      var head = mk('div', 'rvtop'); head.append(mk('span', '', ENDLESS ? f(t2('wr_cnt'), { n: DONE }) : (POS + 1) + ' / ' + LIST.length), mk('span', '', ''));
      var py = (WORDS[word] && WORDS[word][1]) || Ds.map(function (D, i) { return (D.p && D.p[0]) || ''; }).join(' ');
      var mean = (lang === 'ru' && RU[word]) || (WORDS[word] && WORDS[word][2]) || '';
      var hd = mk('div', 'wrhd'); hd.append(mk('b', '', py), mk('span', '', String(mean).split(';')[0]));
      var prog = mk('div', 'wrprog'), pbox = mk('div', 'wrpbox'), pcount = mk('span', 'wrpcnt', '');
      var pcs = cs.map(function (c) { var b = mk('span', 'wrpc', c); b.lang = 'zh'; pbox.appendChild(b); return b; });
      prog.append(pbox, pcount);
      function paintProg(done) {
        pcs.forEach(function (b, i) { b.classList.toggle('done', i < done); b.classList.toggle('cur', i === done); });
        pcount.textContent = f(t2('wr_done_n'), { a: done, b: n });
      }
      paintProg(0);
      var NS = 'http://www.w3.org/2000/svg';
      var wrap = mk('div', 'wrpad wrbig'); wrap.style.cssText = 'aspect-ratio:' + cols + '/' + rows + ';width:100%;max-width:' + (cols * 230) + 'px';
      var cells = [], gs = [], ink = [], hint = [];
      cs.forEach(function (c, i) {
        var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 1024 1024');
        svg.style.cssText = 'position:absolute;width:' + (100 / cols) + '%;height:' + (100 / rows) + '%;left:' + (cell(i)[0] * 100 / cols) + '%;top:' + (cell(i)[1] * 100 / rows) + '%;border:1px solid var(--line);box-sizing:border-box';
        svg.innerHTML = '<g stroke="var(--line)" stroke-width="4" stroke-dasharray="18 14"><line x1="0" y1="512" x2="1024" y2="512"/><line x1="512" y1="0" x2="512" y2="1024"/></g><g class="wro" transform="scale(1,-1) translate(0,-900)"></g><g class="wri" transform="scale(1,-1) translate(0,-900)"></g><g class="wrh" transform="scale(1,-1) translate(0,-900)"></g>';
        wrap.appendChild(svg); cells.push(svg); gs.push(svg.querySelector('.wro')); ink.push(svg.querySelector('.wri')); hint.push(svg.querySelector('.wrh'));
      });
      function med(m) { return 'M' + m.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
      var outline = true;
      function path(D, i, fill, stroke, w) {
        var p = document.createElementNS(NS, 'path');
        if (D.s && D.s[i]) { p.setAttribute('d', D.s[i]); p.setAttribute('fill', fill); }
        else { p.setAttribute('d', med(D.m[i])); p.setAttribute('fill', 'none'); p.setAttribute('stroke', stroke); p.setAttribute('stroke-width', w); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); }
        return p;
      }
      function drawOutline() { Ds.forEach(function (D, ci) { gs[ci].innerHTML = ''; if (!outline) return; D.m.forEach(function (_, i) { var p = path(D, i, 'var(--line)', 'var(--line)', 60); p.setAttribute('opacity', '.55'); gs[ci].appendChild(p); }); }); }
      var ci = 0, k = 0, miss = 0, missHere = 0, finished = false;
      function mark() { cells.forEach(function (c, i) { c.style.background = i === ci && !finished ? 'color-mix(in srgb,var(--seal) 7%,transparent)' : ''; }); }
      drawOutline(); mark();
      var cv = mk('canvas'); cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; wrap.appendChild(cv);
      var msg = mk('div', 'wrmsg', f(t2('wr_char_of'), { a: 1, b: n }));
      var tools = mk('div', 'wrtools'), bO = mk('button', '', t2('wr_outline')), bH = mk('button', '', t2('wr_hint')), bR = mk('button', '', t2('wr_again'));
      bO.setAttribute('aria-pressed', 'true'); tools.append(bO, bH, bR);
      bO.addEventListener('click', function () { outline = !outline; bO.setAttribute('aria-pressed', String(outline)); drawOutline(); });
      bR.addEventListener('click', function () { el.textContent = ''; phrase(word); });
      function showHint() {
        if (finished) return; var g = hint[ci]; g.innerHTML = '';
        var p = document.createElementNS(NS, 'path'); p.setAttribute('d', med(Ds[ci].m[k])); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--seal)'); p.setAttribute('stroke-width', '84'); p.setAttribute('opacity', '.8'); g.appendChild(p);
        setTimeout(function () { if (p.parentNode) p.remove(); }, 2600);
      }
      bH.addEventListener('click', showHint);
      el.append(head, hd, prog, wrap, msg, tools);
      var ctx = cv.getContext('2d'), pts = null, dpr = window.devicePixelRatio || 1, cellR = null;
      function size() { var r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
      setTimeout(size, 0);
      function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
      cv.addEventListener('pointerdown', function (e) {
        if (finished) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
        if (!cv.width) size(); pts = [pos(e)];
        ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink') || '#222'; ctx.lineWidth = Math.max(5, cv.width * 0.03 / cols * 1.6);
      });
      cv.addEventListener('pointermove', function (e) {
        if (!pts) return; e.preventDefault(); var p = pos(e), q = pts[pts.length - 1]; pts.push(p);
        ctx.beginPath(); ctx.moveTo(q[0] * cv.width, q[1] * cv.height); ctx.lineTo(p[0] * cv.width, p[1] * cv.height); ctx.stroke();
      });
      function up() {
        if (!pts) return; var raw = pts; pts = null;
        setTimeout(function () { ctx.clearRect(0, 0, cv.width, cv.height); }, 120);
        /* the stroke is read inside the square of the character being written */
        var cx0 = cell(ci)[0] / cols, cy0 = cell(ci)[1] / rows;
        var user = raw.map(function (p) { return [((p[0] - cx0) * cols) * 1024, 900 - ((p[1] - cy0) * rows) * 1024]; });
        if (user.length < 2) user.push([user[0][0] + 1, user[0][1]]);
        var D = Ds[ci];
        if (fits(user, D.m, k)) {
          ink[ci].appendChild(path(D, k, 'var(--ink)', 'var(--ink)', 60)); k++; missHere = 0; hint[ci].innerHTML = '';
          if (k >= D.m.length) {
            ci++; k = 0; paintProg(ci);
            if (ci >= n) {
              finished = true; mark(); tools.remove();
              msg.className = 'wrmsg ok'; msg.textContent = miss ? f(t2('wr_good'), { n: miss }) : t2('wr_perfect');
              try { if (!miss && window.zhStarEvent) window.zhStarEvent('write'); } catch (x) {}
              DONE++; try { if (window.zhGoalTick) window.zhGoalTick(); } catch (x) {}
              var nb = mk('button', 'start', ENDLESS || POS + 1 < LIST.length ? t2('wr_next') : (lang === 'ru' ? 'Готово' : 'Finish'));
              nb.addEventListener('click', function () { POS++; step(); }); el.appendChild(nb);
              if (ENDLESS) { var sb = mk('button', 'start', t2('wr_stop')); sb.style.cssText = 'background:none;color:var(--muted);border:1px solid var(--line)'; sb.addEventListener('click', function () { show('writing'); }); el.appendChild(sb); }
              return;
            }
            mark(); msg.className = 'wrmsg'; msg.textContent = f(t2('wr_char_of'), { a: ci + 1, b: n });
          } else { msg.className = 'wrmsg'; }
        } else {
          miss++; missHere++; msg.className = 'wrmsg bad'; msg.textContent = missHere >= 2 ? t2('wr_hintm') : t2('wr_try');
          if (missHere >= 2) showHint();
          wrap.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 220 });
        }
      }
      cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    });
  }

  /* host: where to draw (default: the Writing screen); onDone(mistakes): called when used inside a lesson
     o (optional, the Finish the Character game): from = strokes already written, outline = show the outline at start,
     onMiss() = called for every wrong stroke and every hint, noRedo = no "Again" button */
  function pad(ch, D, host, onDone, o) {
    host = host || el; o = o || {};
    var N = D.m.length, k = 0, miss = 0, missHere = 0, outline = o.outline !== false, from = Math.min(o.from || 0, N - 1);
    var hd = mk('div', 'wrhd'), py = (D.p && D.p[0]) || (WORDS[ch] && WORDS[ch][1]) || '', mean = (lang === 'ru' && RU[ch]) || (WORDS[ch] && WORDS[ch][2]) || D.d || '';
    hd.append(mk('b', '', py), mk('span', '', String(mean).split(';')[0]));
    var wrap = mk('div', 'wrpad'), NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 1024 1024');
    var grid = '<g stroke="var(--line)" stroke-width="4" stroke-dasharray="18 14"><line x1="0" y1="512" x2="1024" y2="512"/><line x1="512" y1="0" x2="512" y2="1024"/><line x1="0" y1="0" x2="1024" y2="1024"/><line x1="1024" y1="0" x2="0" y2="1024"/></g>';
    svg.innerHTML = grid + '<g class="wro" transform="scale(1,-1) translate(0,-900)"></g><g class="wri" transform="scale(1,-1) translate(0,-900)"></g><g class="wrh" transform="scale(1,-1) translate(0,-900)"></g>';
    var gO = svg.querySelector('.wro'), gI = svg.querySelector('.wri'), gH = svg.querySelector('.wrh');
    function med(m) { return 'M' + m.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
    function drawOutline() {
      gO.innerHTML = '';
      if (!outline) return;
      if (D.s) D.s.forEach(function (d) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'var(--line)'); p.setAttribute('opacity', '.55'); gO.appendChild(p); });
      else D.m.forEach(function (m) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', med(m)); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--line)'); p.setAttribute('stroke-width', '60'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); gO.appendChild(p); });
    }
    function ink(i) {
      var p = document.createElementNS(NS, 'path');
      if (D.s && D.s[i]) { p.setAttribute('d', D.s[i]); p.setAttribute('fill', 'var(--ink)'); }
      else { p.setAttribute('d', med(D.m[i])); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--ink)'); p.setAttribute('stroke-width', '60'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); }
      if (i >= from && from) { p.setAttribute('fill', D.s && D.s[i] ? 'var(--seal)' : 'none'); if (!(D.s && D.s[i])) p.setAttribute('stroke', 'var(--seal)'); }   /* the learner's own strokes */
      gI.appendChild(p);
    }
    function hint() {
      gH.innerHTML = ''; if (k >= N) return;
      var p = document.createElementNS(NS, 'path'); p.setAttribute('d', med(D.m[k])); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--seal)'); p.setAttribute('stroke-width', '84'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('opacity', '.8');
      gH.appendChild(p);
      try { var L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 500 + L * 0.8, fill: 'forwards', easing: 'ease-in-out' }); } catch (e) {}
      setTimeout(function () { if (p.parentNode) p.remove(); }, 2600);
    }
    drawOutline();
    for (; k < from; k++) ink(k);   /* the strokes already given */
    var cv = mk('canvas'); wrap.append(svg, cv);
    var msg = mk('div', 'wrmsg', f(t2('wr_stroke'), { a: k + 1, b: N }));
    var tools = mk('div', 'wrtools'), bO = mk('button', '', t2('wr_outline')), bH = mk('button', '', t2('wr_hint')), bR = mk('button', '', t2('wr_again'));
    bO.setAttribute('aria-pressed', String(outline)); if (!from) tools.appendChild(bO); tools.appendChild(bH); if (!o.noRedo) tools.appendChild(bR);   /* in the game the full outline would give the answer away */
    bO.addEventListener('click', function () { outline = !outline; bO.setAttribute('aria-pressed', String(outline)); drawOutline(); });
    bH.addEventListener('click', function () { if (o.onMiss && k < N) o.onMiss(); hint(); });   /* in the game a hint costs like a mistake */
    bR.addEventListener('click', function () { pad0(); });
    if (!onDone) { var head = mk('div', 'rvtop'); head.append(mk('span', '', ENDLESS ? f(t2('wr_cnt'), { n: DONE }) : (POS + 1) + ' / ' + LIST.length), mk('span', '', '')); host.appendChild(head); }
    host.append(hd, wrap, msg, tools);
    function pad0() { host.textContent = ''; pad(ch, D, host, onDone, o); }

    /* ---- drawing ---- */
    var ctx = cv.getContext('2d'), pts = null, dpr = window.devicePixelRatio || 1;
    function size() { var r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
    setTimeout(size, 0);
    function pos(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    cv.addEventListener('pointerdown', function (e) {
      if (k >= N) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      if (!cv.width) size(); pts = [pos(e)];
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--ink') || '#222'; ctx.lineWidth = Math.max(6, cv.width * 0.045);
    });
    cv.addEventListener('pointermove', function (e) {
      if (!pts) return; e.preventDefault(); var p = pos(e), q = pts[pts.length - 1]; pts.push(p);
      ctx.beginPath(); ctx.moveTo(q[0] * cv.width, q[1] * cv.height); ctx.lineTo(p[0] * cv.width, p[1] * cv.height); ctx.stroke();
    });
    function up() {
      if (!pts) return; var user = pts.map(function (p) { return [p[0] * 1024, 900 - p[1] * 1024]; }); pts = null;
      setTimeout(function () { ctx.clearRect(0, 0, cv.width, cv.height); }, 120);
      if (user.length < 2) user.push([user[0][0] + 1, user[0][1]]);
      if (fits(user, D.m, k)) {
        ink(k); k++; missHere = 0; gH.innerHTML = '';
        if (k >= N) {
          msg.className = 'wrmsg ok'; msg.textContent = miss ? f(t2('wr_good'), { n: miss }) : t2('wr_perfect');
          if (onDone) { tools.remove(); onDone(miss); return; }
          try { if (!miss && window.zhStarEvent) window.zhStarEvent('write'); } catch (x) {}
          DONE++;
          try { if (window.zhGoalTick) window.zhGoalTick(); } catch (x) {}
          var nb = mk('button', 'start', ENDLESS || POS + 1 < LIST.length ? t2('wr_next') : (lang === 'ru' ? 'Готово' : 'Finish'));
          nb.addEventListener('click', function () { POS++; step(); }); el.appendChild(nb);
          if (ENDLESS) { var sb = mk('button', 'start', t2('wr_stop')); sb.style.cssText = 'background:none;color:var(--muted);border:1px solid var(--line)'; sb.addEventListener('click', function () { show('writing'); }); el.appendChild(sb); }
        } else { msg.className = 'wrmsg'; msg.textContent = f(t2('wr_stroke'), { a: k + 1, b: N }); }
      } else {
        miss++; missHere++; msg.className = 'wrmsg bad'; if (o.onMiss) o.onMiss();
        msg.textContent = missHere >= 2 ? t2('wr_hintm') : t2('wr_try');
        if (missHere >= 2) hint();
        wrap.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 220 });
      }
    }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }

  /* ---- stroke checking ---- */
  function resample(p, n) {
    var d = [0]; for (var i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    var L = d[d.length - 1] || 1, out = [], j = 0;
    for (var s = 0; s < n; s++) {
      var t = L * s / (n - 1); while (j < d.length - 2 && d[j + 1] < t) j++;
      var seg = (d[j + 1] - d[j]) || 1, u = Math.min(1, Math.max(0, (t - d[j]) / seg));
      out.push([p[j][0] + (p[j + 1] ? (p[j + 1][0] - p[j][0]) * u : 0), p[j][1] + (p[j + 1] ? (p[j + 1][1] - p[j][1]) * u : 0)]);
    }
    return { pts: out, len: L };
  }
  function avgDist(user, median) {
    var A = resample(user, 16), B = resample(median, 16), sum = 0;
    for (var i = 0; i < 16; i++) sum += Math.hypot(A.pts[i][0] - B.pts[i][0], A.pts[i][1] - B.pts[i][1]);
    return sum / 16;
  }
  /* right stroke = close enough to the expected stroke AND closer to it than to any stroke not written yet (stroke order) */
  function fits(user, M, k) {
    if (!matches(user, M[k])) return false;
    var dk = avgDist(user, M[k]);
    for (var j = k + 1; j < M.length; j++) if (avgDist(user, M[j]) < dk * 0.8) return false;
    return true;
  }
  window.zhWriteFits = fits;   /* used by tests */
  /* a writing pad inside another screen (lessons): onDone(mistakes), or onDone(null) when there is no stroke data */
  window.zhWritePad = function (host, ch, onDone, o) {
    ensureDB().then(function () { var D = info(ch); if (!D || !D.m || !D.m.length) onDone(null); else pad(ch, D, host, onDone, o); });
  };
  function matches(user, median) {
    var A = resample(user, 16), B = resample(median, 16), sum = 0;
    for (var i = 0; i < 16; i++) sum += Math.hypot(A.pts[i][0] - B.pts[i][0], A.pts[i][1] - B.pts[i][1]);
    var avg = sum / 16;
    var sD = Math.hypot(A.pts[0][0] - B.pts[0][0], A.pts[0][1] - B.pts[0][1]), eD = Math.hypot(A.pts[15][0] - B.pts[15][0], A.pts[15][1] - B.pts[15][1]);
    if (B.len < 140) return avg < 260 && Math.min(sD, eD) < 220;          /* dots and tiny strokes: right place is enough */
    var ux = A.pts[15][0] - A.pts[0][0], uy = A.pts[15][1] - A.pts[0][1], mx = B.pts[15][0] - B.pts[0][0], my = B.pts[15][1] - B.pts[0][1];
    var cos = (ux * mx + uy * my) / ((Math.hypot(ux, uy) || 1) * (Math.hypot(mx, my) || 1));
    return avg < 230 && sD < 300 && eD < 320 && cos > 0.45 && A.len > B.len * 0.35 && A.len < B.len * 2.8;
  }
  window.zhWriteMatch = matches;   /* used by tests */

  /* ---- home menu entry ---- */
  var mb = mk('button', 'lvhead ic-w'); mb.id = 'wrBtn';
  mb.innerHTML = '<span class="name"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var tb = document.getElementById('trBtn'); if (tb) tb.parentNode.insertBefore(mb, tb);
  mb.addEventListener('click', function () { show('writing'); });
  function label() { mb.querySelector('.name').textContent = t2('wr'); }
  label();

  /* ---- "Practise writing" button at the end of every word page ---- */
  var hzEl = document.getElementById('hzEl');
  if (hzEl) new MutationObserver(function () {
    if (typeof current !== 'string' || current.indexOf('hz:') !== 0 || hzEl.querySelector('.wrpbtn') || !hzEl.firstChild) return;
    var cs = chars(current.slice(3)); if (!cs.length) return;
    var b = mk('button', 'start wrpbtn', '✍️ ' + t2('wr_btn') + ' ' + cs.join('')); b.lang = lang;
    b.addEventListener('click', function () { show('writing:=' + current.slice(3)); });
    hzEl.appendChild(b);
  }).observe(hzEl, { childList: true });

  var wrFrom = null;
  var _showWr = show;
  show = function (v) {
    var on = typeof v === 'string' && (v === 'writing' || v.indexOf('writing:') === 0);
    if (on && typeof current === 'string' && current.indexOf('hz:') === 0) wrFrom = current; else if (on && v === 'writing') wrFrom = null;
    _showWr(v); el.hidden = !on;
    if (on) {
      document.getElementById('title').textContent = t2('wr_ttl'); back.textContent = lang === 'ru' ? 'Назад' : 'Back';
      if (v === 'writing') home(); else start(v.slice(8));
    }
    if (!v) label();
  };
  document.addEventListener('click', function (e) {
    if (e.target === back && typeof current === 'string' && (current === 'writing' || current.indexOf('writing:') === 0)) {
      e.stopImmediatePropagation(); if (current !== 'writing') show(wrFrom || 'writing'); else show(null); window.scrollTo(0, 0);
    }
  }, true);
})();
