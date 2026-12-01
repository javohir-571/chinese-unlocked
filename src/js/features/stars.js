/* ===== Stars ⭐ =====
   Learners earn stars for lessons, tests, exams, daily habits, skills, achievements and signing in.
   Every award has a unique key, so nothing is ever counted twice (also after syncing between devices).
   Stored in localStorage 'zh-stars' (synced): { got: { "<key>": stars }, log: [[time, key, stars], ...] (last 60) }.
   Total = sum of got. The total is also sent with the learning statistics, so the owner and admins see it in the admin panel.
   On first start, learners get stars for the progress they already made (same rules). */
(function () {
  var KEY = 'zh-stars';
  S2('st_ttl', 'Stars', 'Звёзды');
  S2('st_total', '%n% stars', 'Звёзд: %n%');
  S2('st_have', 'You have %n% ⭐', 'У вас %n% ⭐');
  S2('st_earned', 'Earned in total: %n% ⭐ · spend them in the Store', 'Всего заработано: %n% ⭐ · тратьте их в магазине');
  S2('st_gift', 'From Chinese Unlocked', 'От Chinese Unlocked');
  S2('st_taken', 'Changed by Chinese Unlocked', 'Изменено Chinese Unlocked');
  S2('st_more', 'Read more', 'Подробнее');
  S2('st_recent', 'Recently earned', 'Недавно получено');
  S2('st_none', 'No stars yet. Finish a lesson to earn your first ones!', 'Звёзд пока нет. Пройдите урок, чтобы получить первые!');
  S2('st_how', 'How to earn stars', 'Как получать звёзды');
  S2('st_toast', '+%n% ⭐ %t%', '+%n% ⭐ %t%');
  S2('st_toastm', '+%n% ⭐ for your progress', '+%n% ⭐ за ваш прогресс');
  /* names of the reasons (also used in the "how to earn" list) */
  var WHY = {
    lesson: ['Lesson finished', 'Урок пройден', 10], perfect: ['Perfect lesson test (100%)', 'Тест урока на 100%', 5],
    test: ['Lesson test passed (80%+)', 'Тест урока сдан (80%+)', 25], exam: ['Final exam passed', 'Итоговый экзамен сдан', 100],
    exam100: ['Final exam with 100%', 'Итоговый экзамен на 100%', 50], level: ['Whole level completed', 'Уровень пройден полностью', 200],
    goal: ['Daily goal reached', 'Цель на день выполнена', 10], goal7: ['Daily goal 7 days in a row', 'Цель на день 7 дней подряд', 50],
    review: ['Smart review session', 'Сеанс умного повторения', 5], streak: ['Streak of %n% days', 'Серия %n% дней', 0],
    write: ['Character written perfectly', 'Иероглиф написан без ошибок', 2], known: ['%n% words well known', 'Хорошо знаете %n% слов', 30],
    game: ['New game record', 'Новый рекорд в игре', 5], ach: ['Achievement: %t%', 'Достижение: %t%', 0], signin: ['Signed in with Google', 'Вход через Google', 50],
    bite: ['Bite finished', 'Часть урока пройдена', 10], bperf: ['Perfect bite (no mistakes)', 'Часть без ошибок', 5], bcombo: ['5 correct in a row', '5 верных подряд', 2]
  };
  var STREAK = { 3: 20, 7: 50, 14: 100, 30: 200, 60: 400, 100: 700, 365: 2000 };
  /* achievement difficulty: easy 25, medium 75, hard 150 */
  var EASY = { wd100: 1, wd300: 1, tm10: 1, pc300: 1, notes15: 1 };
  var HARD = { lv3: 1, lv4: 1, lv5: 1, lv6: 1, st60: 1, st100: 1, st365: 1, tm100: 1, tm250: 1, wd2000: 1, pc3000: 1, pc10000: 1, run75: 1, fl30: 1 };
  function achStars(id) { if (EASY[id]) return 25; if (HARD[id] || /^wd(3|4|5)\d\d\d$/.test(id)) return 150; return 75; }
  var CAP = { review: 3, write: 10, game: 3 };   /* most stars of this kind per day */

  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function load() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : {}; o.got = o.got || {}; o.log = Array.isArray(o.log) ? o.log : []; return o; }
  function save(o) { o.log.sort(function (a, b) { return b[0] - a[0]; }); o.log = o.log.slice(0, 60); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function total(o) { o = o || load(); var t = 0; Object.keys(o.got).forEach(function (k) { t += +o.got[k] || 0; }); return t; }
  window.zhStarsTotal = function () { return total(); };
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function day(d) { d = d || new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }

  /* label of an award key, in the current language */
  function label(key) {
    var a = key.split(':'), k = a[0], w = WHY[k], ru = lang === 'ru' ? 1 : 0; if (!w) return key;
    if (k === 'streak' || k === 'known') return f(w[ru], { n: a[1] });
    if (k === 'ach') { var D = ((window.__zh || {}).DEFS || []).filter(function (x) { return x.id === a[1]; })[0]; return f(w[ru], { t: D ? D.t[ru] : a[1] }); }
    if (k === 'lesson' || k === 'perfect' || k === 'test' || k === 'bite' || k === 'bperf' || k === 'bcombo') { var T = (TOPS[+a[1]] || [])[+a[2]]; return w[ru] + (T ? ' · HSK ' + a[1] + ' · ' + T[ru ? 2 : 1] : ''); }
    if (k === 'exam' || k === 'exam100' || k === 'level') return w[ru] + ' · HSK ' + a[1];
    return w[ru];
  }

  /* give stars once per key; returns stars given (0 if already had) */
  var batch = null;
  function give(o, key, n) {
    if (!n || o.got[key] != null) return 0;
    o.got[key] = n; o.log.push([Date.now(), key, n]);
    if (batch) batch.push([key, n]); return n;
  }
  function announce(list) {
    if (!list.length) return;
    try { if (window.zhPanda) zhPanda.cheer(); } catch (e) {}   /* the panda celebrates every new star */
    var sum = list.reduce(function (a, x) { return a + x[1]; }, 0);
    try { say2(list.length === 1 ? f(t2('st_toast'), { n: sum, t: label(list[0][0]) }) : f(t2('st_toastm'), { n: sum })); } catch (e) {}
    paintProfile();
  }

  /* ---- awards worked out from the learner's progress (also gives stars for past progress on first start) ---- */
  function scan() {
    var p = null; try { p = loadProfile(); } catch (e) {} if (!p || !p.name) return;
    var o = load(); batch = [];
    var tb = {}; try { tb = JSON.parse(localStorage.getItem('zh-tests')) || {}; } catch (e) {}
    for (var n = 1; n <= 6; n++) {
      var Ts = TOPS[n] || [], allDone = Ts.length > 0;
      Ts.forEach(function (T, i) {
        var key = n > 1 ? n + ':' + i : i, pr = PROG[key], done = !!(pr && pr.t && pr.d >= pr.t), sc = tb[key];
        if (done) give(o, 'lesson:' + n + ':' + i, 10); else allDone = false;
        if (sc != null && sc >= 0.8) give(o, 'test:' + n + ':' + i, 25);
        if (sc != null && sc >= 0.999) give(o, 'perfect:' + n + ':' + i, 5);
      });
      var ex = (PROG.exam || {})[n] || 0;
      if (ex >= 0.8) give(o, 'exam:' + n, 100);   /* levels skipped by the placement test give no exam stars */
      if (ex >= 0.999) give(o, 'exam100:' + n, 50);
      if (allDone && ex >= 0.8) give(o, 'level:' + n, 200);
    }
    try { var Z = window.__zh || {}, best = Math.max(Z.bestStreak ? Z.bestStreak() : 0, Z.streakNow ? Z.streakNow().n : 0); Object.keys(STREAK).forEach(function (d) { if (best >= +d) give(o, 'streak:' + d, STREAK[d]); }); } catch (e) {}
    try { var got = (window.__zh && window.__zh.AS && window.__zh.AS.got) || {}; Object.keys(got).forEach(function (id) { give(o, 'ach:' + id, achStars(id)); }); } catch (e) {}
    try {
      var G = JSON.parse(localStorage.getItem('zh-goal')) || {}, H = G.h || {};
      Object.keys(H).forEach(function (d) { give(o, 'goal:' + d, 10); });
      Object.keys(H).sort().forEach(function (d) {   /* every full run of 7 goal days in a row */
        var x = new Date(d + 'T12:00:00'), run = 0; for (var i = 0; i < 7; i++) { if (H[day(x)]) run++; x.setDate(x.getDate() - 1); }
        if (run === 7) { var prev = new Date(d + 'T12:00:00'); prev.setDate(prev.getDate() - 7); if (!o.got['goal7:' + day(prev)]) give(o, 'goal7:' + d, 50); }
      });
    } catch (e) {}
    try { var S = JSON.parse(localStorage.getItem('zh-srs')) || {}, wk = 0; Object.keys(S).forEach(function (w) { if (S[w] && S[w].i >= 21) wk++; }); for (var m = 50; m <= wk; m += 50) give(o, 'known:' + m, 30); } catch (e) {}
    try { if (window.__zhUser && window.__zhUser()) give(o, 'signin', 50); } catch (e) {}
    var list = batch; batch = null;
    if (list.length) { save(o); announce(list); }
  }

  /* ---- awards from lessons: list of [key, stars]; each key only once (replaying a bite gives nothing). Returns stars given. ---- */
  window.zhStarAward = function (list) {
    var o = load(); batch = [];
    (list || []).forEach(function (x) { if (x) give(o, x[0], x[1]); });
    var got = batch; batch = null;
    if (got.length) { save(o); announce(got); }
    return got.reduce(function (a, x) { return a + x[1]; }, 0);
  };
  /* ---- awards from events (called by review, writing and games) ---- */
  window.zhStarEvent = function (kind) {
    var w = WHY[kind]; if (!w) return;
    var o = load(), d = day(), used = Object.keys(o.got).filter(function (k) { return k.indexOf(kind + ':' + d + ':') === 0; }).length;
    if (CAP[kind] && used >= CAP[kind]) return;
    batch = []; give(o, kind + ':' + d + ':' + (used + 1), w[2]); var list = batch; batch = null;
    save(o); announce(list);
  };

  /* ---- Profile: total, recent stars, how to earn ---- */
  var css = document.createElement('style');
  css.textContent = '.stc{margin:0 0 14px;padding:16px 18px;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:0 14px 28px -20px rgba(43,32,28,.45)}' +
    '.stc .big{display:flex;align-items:center;gap:12px;font-size:28px;font-weight:800}.stc .big span{font-size:36px}.stc h4{margin:14px 0 6px;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}' +
    '.stc .row{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px dashed var(--line);font-size:14px}.stc .row b{white-space:nowrap}' +
    '.stc details{margin-top:12px}.stc summary{cursor:pointer;font-weight:600}.stc .how{font-size:14px}';
  document.head.appendChild(css);
  var card = mk('div', 'stc'), cardOpen = false; card.id = 'starsCard';
  function paintProfile() {
    if (typeof current === 'undefined' || current !== 'profile') return;
    var prof = document.getElementById('profile'); if (!prof) return;
    if (card.parentNode !== prof) prof.insertBefore(card, prof.firstChild);
    var o = load(), t = total(o), S = window.zhShop; card.textContent = '';
    /* the big number is what the learner has now (the same as in the Store: earned − spent ± changes by the owner) */
    var have = S ? S.fmt(S.balance()) : t.toLocaleString();
    var big = mk('div', 'big'); big.append(mk('span', '', '⭐'), mk('div', '', f(t2('st_have'), { n: have }))); card.appendChild(big);
    var sub = mk('p', 'kv', f(t2('st_earned'), { n: t.toLocaleString() })); sub.style.cssText = 'margin:4px 0 0;font-size:13px;cursor:pointer'; sub.addEventListener('click', function () { show('shop'); }); card.appendChild(sub);
    /* the details (recent stars, how to earn) are folded away behind "Read more" */
    var more = document.createElement('details'), ms = document.createElement('summary'); ms.textContent = t2('st_more'); more.appendChild(ms); more.open = cardOpen;
    more.addEventListener('toggle', function () { cardOpen = more.open; });
    var hold = card; card = more;
    card.appendChild(mk('h4', '', t2('st_recent')));
    var rows = o.log.map(function (x) { return [x[0], label(x[1]), x[2]]; });
    if (S && S.grants) S.grants().forEach(function (g) { rows.push([g[0], t2(g[1] > 0 ? 'st_gift' : 'st_taken'), g[1]]); });
    rows.sort(function (a, b) { return b[0] - a[0]; });
    if (!rows.length) card.appendChild(mk('p', 'kv', t2('st_none')));
    rows.slice(0, 8).forEach(function (x) {
      var r = mk('div', 'row'), when = new Date(x[0]); r.append(mk('span', '', x[1] + ' · ' + when.toLocaleDateString()), mk('b', '', (x[2] > 0 ? '+' : '−') + Math.abs(x[2]) + ' ⭐')); card.appendChild(r);
    });
    card.appendChild(mk('h4', '', t2('st_how'))); var dt = card;
    var how = mk('div', 'how'), ru = lang === 'ru' ? 1 : 0;
    [['lesson'], ['perfect'], ['test'], ['exam'], ['exam100'], ['level'], ['goal'], ['goal7'], ['review'], ['write'], ['known', '50'], ['game'], ['signin']].forEach(function (k) {
      var w = WHY[k[0]], r = mk('div', 'row'); r.append(mk('span', '', f(w[ru], { n: k[1] || '' })), mk('b', '', '+' + w[2] + ' ⭐')); how.appendChild(r);
    });
    var r1 = mk('div', 'row'); r1.append(mk('span', '', ru ? 'Серия 3 / 7 / 14 / 30 / 60 / 100 / 365 дней' : 'Streak of 3 / 7 / 14 / 30 / 60 / 100 / 365 days'), mk('b', '', '20 – 2000 ⭐')); how.appendChild(r1);
    var r2 = mk('div', 'row'); r2.append(mk('span', '', ru ? 'Достижения: лёгкое / среднее / трудное' : 'Achievements: easy / medium / hard'), mk('b', '', '25 / 75 / 150 ⭐')); how.appendChild(r2);
    dt.appendChild(how); card = hold; card.appendChild(more);
  }

  var _showSt = show;
  show = function (v) { _showSt(v); if (v === 'profile') paintProfile(); try { scan(); } catch (e) {} };
  setInterval(function () { try { scan(); } catch (e) {} }, 15000);
  setTimeout(function () { try { scan(); } catch (e) {} }, 1500);
  window.zhStarsScan = scan;   /* used by tests */
  window.zhStarsPaint = paintProfile;   /* the Store repaints the profile when the number of stars changes */
})();
