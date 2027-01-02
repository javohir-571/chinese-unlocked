/* ===== Smart review (spaced repetition) =====
   Every word the learner has learned (zhLearned in levelprog.js: words of finished lesson bites + words they ticked) becomes a card.
   A word of a lesson that was only opened does not; cards the learner has already answered stay, whatever they came from.
   Each card comes back after a growing number of days: forgotten words come back soon, well-known words rarely.
   Stored in localStorage 'zh-srs' (synced to the cloud for signed-in users):
     { "<word>": { d: due time (ms), i: interval (days), e: ease (x100), r: correct in a row, l: times forgotten, t: time of the last answer }, "~n": { "<day>": new cards started that day } } */
(function () {
  var KEY = 'zh-srs', NEW_PER_DAY = 20, DAY = 864e5;
  S2('rv', 'Review', 'Повторение');
  S2('rv_ttl', 'Smart review', 'Умное повторение');
  S2('rv_d', 'Words come back just before you would forget them.', 'Слова возвращаются как раз перед тем, как вы бы их забыли.');
  S2('rv_due', '%n% words to review', 'Слов к повторению: %n%');
  S2('rv_none', 'Nothing to review right now.', 'Сейчас повторять нечего.');
  S2('rv_empty', 'Nothing to review yet.', 'Пока нечего повторять.');
  S2('rv_start', 'Start review', 'Начать повторение');
  S2('rv_show', 'Show answer', 'Показать ответ');
  S2('rv_q', 'Do you remember this word?', 'Помните это слово?');
  S2('rv_again', 'Forgot', 'Забыл');
  S2('rv_hard', 'Hard', 'Трудно');
  S2('rv_good', 'Knew it', 'Знал');
  S2('rv_left', '%n% left', 'Осталось: %n%');
  S2('rv_done', 'Done for now! You reviewed %n% words.', 'На сейчас всё! Вы повторили слов: %n%.');
  S2('rv_next', 'Next review: %t%', 'Следующее повторение: %t%');
  S2('rv_tomorrow', 'tomorrow', 'завтра');
  S2('rv_today', 'later today', 'сегодня позже');
  S2('rv_days', 'in %n% days', 'через %n% дн.');
  S2('rv_min', '10 min', '10 мин');
  S2('rv_d1', '1 day', '1 дн.');
  S2('rv_dn', '%n% days', '%n% дн.');
  S2('rv_stats', 'In your deck: %a% words · well known: %b%', 'В колоде: %a% слов · хорошо знаете: %b%');
  S2('rv_menu', 'Review', 'Повторение');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }   /* %n% placeholders: tr() would eat {n} */

  var css = document.createElement('style');
  css.textContent = '#menu .ic-r .name::before{content:"🔁"}#menu .ic-w .name::before{content:"✍️"}' +
    '.rvbadge{margin-left:auto;margin-right:10px;min-width:26px;height:26px;padding:0 8px;border-radius:13px;background:var(--seal);color:#fff;font-size:14px;font-weight:700;display:inline-flex;align-items:center;justify-content:center}' +
    '.rvcard{margin:14px 0;padding:26px 20px;text-align:center;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:0 12px 26px -18px rgba(43,32,28,.4)}' +
    '.rvz{font-family:var(--serif);font-size:56px;font-weight:700;line-height:1.15;word-break:break-all}.rvpy{margin-top:10px;font-size:20px;color:var(--muted)}' +
    '.rvm{margin-top:8px;font-size:18px;line-height:1.4}.rvq{color:var(--muted);font-size:14px;margin:0 0 10px}' +
    '.rvbtns{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}.rvbtns button{padding:12px 6px;font:inherit;font-weight:600;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}' +
    '.rvbtns button small{font-weight:400;color:var(--muted);font-size:12px}.rvbtns .rv0{border-color:#d9534f}.rvbtns .rv2{border-color:#3c9a5f}' +
    '.rvtop{display:flex;justify-content:space-between;align-items:center;color:var(--muted);font-size:14px;margin-top:6px}';
  document.head.appendChild(css);

  function load() { try { var o = JSON.parse(localStorage.getItem(KEY)); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
  function save(o) { zhPut(KEY, o); }
  function today0() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function dayKey() { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* the words of the deck, in the order of the lessons */
  function metWords() {
    if (!window.zhLearned) return [];   /* the page is still loading; levelprog.js paints the badge again */
    var seen = {}, out = [], L = zhLearned().w, S = load();
    function add(w) { if (w && WORDS[w] && !seen[w]) { seen[w] = 1; out.push(w); } }
    /* 你好 is taught by the first bite but is not in the HSK word lists (there it is 你 and 好): it has a card once a lesson put it here */
    if (S['你好'] && own('你好')) { seen['你好'] = 1; out.push('你好'); }
    for (var n = 1; n <= 6; n++) {
      (TOPS[n] || []).forEach(function (T, i) {
        var open = !!PROG[n > 1 ? n + ':' + i : i]; if (typeof T[5] !== 'string') return;
        /* earlier versions put the words of every opened lesson here: those already answered (r right, l forgotten) stay */
        T[5].split(' ').forEach(function (w) { if (L[w] || (open && S[w] && (S[w].r || S[w].l))) add(w); });
      });
      ((typeof learned !== 'undefined' && learned[n]) || []).forEach(add);
    }
    return out;
  }
  function own(w) { return window.zhOwnWord ? zhOwnWord(w) : null; }
  /* cards due now (end of today; a forgotten card, i = 0, only when its 10 minutes are over) + new cards (limited per day) */
  function queue() {
    var S = load(), now = Date.now(), end = today0() + DAY, due = [], fresh = [];
    var nToday = ((S['~n'] || {})[dayKey()]) || 0;
    metWords().forEach(function (w) { var c = S[w]; if (c && c.d) { if (c.d <= (c.i ? end : now)) due.push([w, c.d]); } else fresh.push(w); });
    due.sort(function (a, b) { return a[1] - b[1]; });
    return due.map(function (x) { return x[0]; }).concat(fresh.slice(0, Math.max(0, NEW_PER_DAY - nToday)));
  }
  window.zhReviewCount = function () { try { return queue().length; } catch (e) { return 0; } };

  /* scheduling: 0 = forgot, 1 = hard, 2 = knew it */
  function next(c, g) {
    c = c ? Object.assign({}, c) : { i: 0, e: 250, r: 0, l: 0 };
    if (g === 0) { c.r = 0; c.l = (c.l || 0) + 1; c.i = 0; c.e = Math.max(130, (c.e || 250) - 20); c.d = Date.now() + 10 * 60e3; return c; }
    if (g === 1) { c.i = c.r ? Math.max(1, Math.round((c.i || 1) * 1.2)) : 1; c.e = Math.max(130, (c.e || 250) - 15); }
    else c.i = !c.r ? 1 : c.r === 1 ? 3 : Math.max(c.i + 1, Math.round(c.i * (c.e || 250) / 100));
    c.r = (c.r || 0) + 1; c.d = today0() + c.i * DAY + 4 * 3600e3;   /* due from 4 am on that day */
    return c;
  }
  function label(c, g) { var x = next(c, g); return g === 0 ? t2('rv_min') : x.i <= 1 ? t2('rv_d1') : f(t2('rv_dn'), { n: x.i }); }

  /* ---- screen ---- */
  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  var Q = [], done = 0, again = {}, cardLang = '';
  function meaning(w) { if (!WORDS[w]) return (own(w) || {}).m || ''; return (lang === 'ru' && RU[w]) || WORDS[w][2] || ''; }
  function home() {
    el.textContent = '';
    var S = load(), met = metWords(), q = queue(), known = met.filter(function (w) { return S[w] && S[w].i >= 21; }).length;
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', '🔁'), mk('h3', 'sec', t2('rv_ttl')));
    if (!met.length) { c.appendChild(mk('div', 'bub', t2('rv_empty'))); el.appendChild(c); return; }
    c.appendChild(mk('p', 'qt', q.length ? f(t2('rv_due'), { n: q.length }) : t2('rv_none')));
    c.appendChild(mk('p', 'rvq', f(t2('rv_stats'), { a: met.length, b: known })));
    el.appendChild(c);
    if (q.length) { var b = mk('button', 'start', t2('rv_start')); b.addEventListener('click', function () { Q = q.slice(); done = 0; again = {}; card(); }); el.appendChild(b); }
    else el.appendChild(mk('p', 'rvq', nextText(S, met)));
  }
  function nextText(S, met) {
    var t = Infinity; met.forEach(function (w) { if (S[w] && S[w].d && S[w].d > Date.now() && S[w].d < t) t = S[w].d; });
    if (t === Infinity) return '';
    var days = t < today0() + DAY ? 0 : Math.round((t - today0()) / DAY - 0.17);
    return f(t2('rv_next'), { t: days <= 0 ? t2('rv_today') : days === 1 ? t2('rv_tomorrow') : f(t2('rv_days'), { n: days }) });
  }
  function card() {
    el.textContent = ''; window.scrollTo(0, 0);
    if (!Q.length) { finish(); return; }
    var w = Q[0], S = load(), c0 = S[w]; cardLang = lang;
    var top = mk('div', 'rvtop'); top.append(mk('span', '', f(t2('rv_left'), { n: Q.length })), mk('span', '', 'HSK ' + lvOf(w)));
    var box = mk('div', 'rvcard'), z = mk('div', 'rvz', w); z.lang = 'zh';
    box.append(mk('p', 'rvq', t2('rv_q')), z);
    try { if (typeof spkBtn === 'function') { var sp = spkBtn(w); if (sp) { sp.style.marginTop = '10px'; box.appendChild(sp); } } } catch (e) {}
    var sb = mk('button', 'start', t2('rv_show'));
    sb.addEventListener('click', function () {
      sb.remove();
      box.append(mk('div', 'rvpy', WORDS[w] ? WORDS[w][1] : (own(w) || {}).p || ''), mk('div', 'rvm', meaning(w)));
      var more = mk('button', 'back', '→ ' + (lang === 'ru' ? 'Подробнее о слове' : 'Word details')); more.style.margin = '12px auto 0'; more.addEventListener('click', function () { openHz(w); });
      box.appendChild(more);
      var row = mk('div', 'rvbtns');
      [[0, 'rv_again'], [1, 'rv_hard'], [2, 'rv_good']].forEach(function (g) {
        var b = mk('button', 'rv' + g[0]); b.append(mk('span', '', t2(g[1])), mk('small', '', label(c0, g[0])));
        b.addEventListener('click', function () { grade(w, g[0]); });
        row.appendChild(b);
      });
      el.appendChild(row);
    });
    el.append(top, box, sb);
  }
  function lvOf(w) { for (var n = 1; n <= 6; n++) if ((LVW[n] || []).indexOf(w) >= 0) return n; return own(w) ? 1 : '?'; }
  function grade(w, g) {
    var S = load(), isNew = !S[w];
    S[w] = next(S[w], g); S[w].t = Date.now();   /* when it was answered: on two devices the latest answer counts */
    if (isNew) { var dk = dayKey(), cnt = ((S['~n'] || {})[dk]) || 0; S['~n'] = {}; S['~n'][dk] = cnt + 1; }   /* only today's count is kept */
    save(S); Q.shift(); done++;
    if (g === 0 && !again[w] && Q.length) { again[w] = 1; Q.push(w); }   /* forgotten words come back once more at the end of this session (the last card does not: it would be there again at once) */
    try { if (window.zhGoalEvent) window.zhGoalEvent('rev'); } catch (e) {}   /* counts for the daily goal "review N words" */
    paintBadge(); card();
  }
  function finish() {
    try { if (done && window.zhStarEvent) window.zhStarEvent('review'); } catch (e) {}
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', '🎉'), mk('h3', 'sec', f(t2('rv_done'), { n: done })));
    var nt = nextText(load(), metWords()); if (nt) c.appendChild(mk('div', 'bub', nt));
    var b = mk('button', 'start', lang === 'ru' ? 'В меню' : 'Back to menu'); b.addEventListener('click', function () { show(null); });
    el.append(c, b);
  }

  /* ---- home menu entry with a badge ---- */
  var mb = mk('button', 'lvhead ic-r'); mb.id = 'rvBtn';
  mb.innerHTML = '<span class="name"></span><span class="rvbadge" hidden></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var gm = document.getElementById('gmBtn') || document.getElementById('trBtn'); if (gm) gm.parentNode.insertBefore(mb, gm);
  mb.addEventListener('click', function () { show('review'); });
  function paintBadge() {
    mb.querySelector('.name').textContent = t2('rv_menu');
    var n = window.zhReviewCount(), bd = mb.querySelector('.rvbadge'); bd.hidden = !n; bd.textContent = n > 99 ? '99+' : n;
  }
  window.zhPaintReview = paintBadge;

  var _showRv = show;
  show = function (v) {
    var on = v === 'review';
    _showRv(v); el.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('rv_ttl'); back.textContent = lang === 'ru' ? 'Назад' : 'Back';
      /* back from a word's page: the same card, answer still open */
      if (!hzReturn || !el.querySelector('.rvcard')) home(); else if (cardLang !== lang) card(); }
    if (!v) paintBadge();
  };
  document.addEventListener('click', function (e) {
    if (e.target === back && current === 'review') { e.stopImmediatePropagation(); if (el.querySelector('.rvcard')) home(); else show(null); window.scrollTo(0, 0); }
  }, true);
  paintBadge();
})();
