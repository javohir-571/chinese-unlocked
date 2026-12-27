/* ===== Daily goal + reminder =====
   Every day there is a different goal (the type rotates, so two days in a row are never the same):
     min   learn for N minutes (the app's own study-time counter, window.__zh.ACT)
     bite  finish N lesson bites (lessons.js calls zhGoalEvent('bite'))
     rev   review N words in smart review (review.js calls zhGoalEvent('rev')); only when enough words are due
     prac  answer N Practice questions right (counted from window.__zhPr)
     stars earn N stars today (from the stars log)
   The learner picks the goal size (easy / normal / hard), which sets N. Tapping the card goes where the goal is done.
   Reminder: the app makes a calendar file with a daily repeating event at the chosen time.
   Stored in localStorage 'zh-goal' (synced):
     { z: size, t: "HH:MM" reminder time, h: { "YYYY-MM-DD": 1 } days the goal was reached,
       g: { d: day, k: type, n: amount } today's goal, c: { "YYYY-MM-DD": { bite, rev, prac } } counts (last days only),
       m: old minutes setting (kept only to pick the first size) } */
(function () {
  var KEY = 'zh-goal';
  S2('dg', 'Daily goal', 'Цель на день');
  S2('dg_today', 'Today’s goal', 'Цель на сегодня');
  S2('dg_g_min', 'Learn for %n% minutes', 'Учитесь %n% мин');
  S2('dg_g_bite1', 'Finish 1 lesson bite', 'Пройдите 1 часть урока');
  S2('dg_g_bite', 'Finish %n% lesson bites', 'Пройдите частей урока: %n%');
  S2('dg_g_rev', 'Review %n% words', 'Повторите слов: %n%');
  S2('dg_g_prac', 'Get %n% Practice answers right', 'Верных ответов в практике: %n%');
  S2('dg_g_stars', 'Earn %n% stars', 'Заработайте звёзд: %n%');
  S2('dg_of', '%a% of %b%', '%a% из %b%');
  S2('dg_go', 'Tap to start', 'Нажмите, чтобы начать');
  S2('dg_done', 'Goal reached! 🎉', 'Цель выполнена! 🎉');
  S2('dg_tmr', 'A new goal tomorrow', 'Завтра — новая цель');
  S2('dg_hit', '🎯 Daily goal reached! Great work.', '🎯 Цель на день выполнена! Отличная работа.');
  S2('dg_set', 'Goal settings', 'Настройки цели');
  S2('dg_size', 'Goal size', 'Размер цели');
  S2('dg_size_d', 'Every day you get a different goal: minutes, lesson bites, review, practice or stars.', 'Каждый день — новая цель: минуты, части уроков, повторение, практика или звёзды.');
  S2('dg_easy', 'Easy', 'Лёгкая');
  S2('dg_normal', 'Normal', 'Обычная');
  S2('dg_hard', 'Hard', 'Сложная');
  S2('dg_rem', 'Daily reminder', 'Ежедневное напоминание');
  S2('dg_rem_d', 'Choose a time. Your phone’s calendar will remind you every day.', 'Выберите время. Календарь телефона будет напоминать вам каждый день.');
  S2('dg_rem_add', 'Add to my calendar', 'Добавить в мой календарь');
  S2('dg_rem_ok', 'Open the downloaded file and tap “Add” to save the daily reminder in your calendar.', 'Откройте скачанный файл и нажмите «Добавить», чтобы сохранить напоминание в календаре.');
  S2('dg_rem_ttl', 'Chinese Unlocked: your daily goal', 'Chinese Unlocked: цель на день');
  S2('dg_rem_msg', 'Time to learn Chinese!', 'Время учить китайский!');
  S2('dg_close', 'Close', 'Закрыть');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }   /* %n% placeholders: tr() would eat {n} */

  var TYPES = ['min', 'bite', 'rev', 'prac', 'stars'];
  var SIZE = { min: [5, 10, 20], bite: [1, 2, 4], rev: [10, 20, 40], prac: [10, 20, 40], stars: [20, 40, 80] };
  var ICON = { min: '⏱️', bite: '📘', rev: '🔁', prac: '🎯', stars: '⭐' };
  var SZ = ['easy', 'normal', 'hard'];

  var css = document.createElement('style');
  css.textContent = '.dgc{position:relative;display:flex;align-items:center;gap:16px;width:100%;margin:0 0 14px;padding:16px 18px;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:0 1px 2px rgba(43,32,28,.05),0 14px 28px -20px rgba(43,32,28,.45);cursor:pointer;font:inherit;color:var(--ink);text-align:left}' +
    '.dgc:active{transform:scale(.98)}.dgc.ok{border-color:#3c9a5f}' +
    '.dgring{position:relative;flex:none;width:60px;height:60px}.dgring svg{width:100%;height:100%;transform:rotate(-90deg)}.dgring circle{fill:none;stroke-width:7}.dgring .bg{stroke:var(--line)}.dgring .fg{stroke:var(--seal);stroke-linecap:round;transition:stroke-dashoffset .6s}' +
    '.dgc.ok .dgring .fg{stroke:#3c9a5f}.dgring span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:24px}' +
    '.dgc .tx{flex:1;min-width:0}.dgc .t{font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.dgc .p{font-size:18px;font-weight:700;margin:2px 0}.dgc .s{font-size:14px;color:var(--muted)}' +
    '.dgset{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:var(--bg);font-size:16px;cursor:pointer;line-height:1}' +
    '.dgsz{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0 6px}.dgsz button{padding:12px 6px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}' +
    '.dgsz button[aria-pressed="true"]{background:var(--seal);border-color:var(--seal);color:#fff}' +
    '.dgsheet h4{margin:16px 0 4px;font-size:15px;text-align:left}.dgsheet .note{margin:0 0 8px;font-size:13px;color:var(--muted);text-align:left}' +
    '.dgsheet .rem{display:flex;gap:8px;align-items:center}.dgsheet input{flex:1;font:inherit;font-size:16px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}' +
    '.dgsheet .rem button{flex:none;width:auto;margin:0;padding:10px 14px;font-size:15px}';
  document.head.appendChild(css);

  function load() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : {};
    if (SZ.indexOf(o.z) < 0) o.z = !o.m || o.m <= 10 ? (o.m && o.m <= 5 ? 'easy' : 'normal') : 'hard';   /* from the old minutes setting */
    if (!o.t) o.t = '19:00'; o.h = o.h || {}; o.c = o.c || {}; return o;
  }
  function save(o) { zhPut(KEY, o); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dk(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function today() { return dk(new Date()); }
  function minsToday() { try { var A = window.__zh && window.__zh.ACT, r = A && A.d && A.d[today()]; return r ? Math.floor((r.s || 0) / 60) : 0; } catch (e) { return 0; } }
  function starsToday() {
    try { var o = JSON.parse(localStorage.getItem('zh-stars')) || {}, k = today(), n = 0; (o.log || []).forEach(function (x) { if (dk(new Date(x[0])) === k && String(x[1]).indexOf('goal') !== 0) n += +x[2] || 0; }); return n; } catch (e) { return 0; }
  }
  function lessonsLeft() { try { for (var n = 1; n <= 6; n++) { var T = TOPS[n] || []; for (var i = 0; i < T.length; i++) { var p = PROG[n > 1 ? n + ':' + i : i]; if (!(p && p.t && p.d >= p.t)) return true; } } } catch (e) {} return false; }

  /* today's goal: chosen once a day (the type moves 2 steps on in the list each day, so it never repeats two days in a row) */
  function goal() {
    var G = load(), k = today();
    if (G.g && G.g.d === k && SIZE[G.g.k]) return G.g;
    var day = Math.floor(new Date(k + 'T12:00:00').getTime() / 864e5), type = TYPES[(day * 2) % TYPES.length], zi = SZ.indexOf(G.z);
    var n = SIZE[type][zi], ready = !!window.zhLearned;   /* false while the page is still loading: the review words are not known yet */
    if (type === 'rev' && (window.zhReviewCount ? zhReviewCount() : 0) < n) type = 'bite';   /* not enough words due today */
    if (type === 'bite' && !lessonsLeft()) type = 'prac';
    G.g = { d: k, k: type, n: SIZE[type][zi] };
    Object.keys(G.c).forEach(function (d) { if (d < dk(new Date(Date.now() - 3 * 864e5))) delete G.c[d]; });   /* keep only recent counts */
    if (ready) save(G); return G.g;
  }
  function count(type) { var c = load().c[today()] || {}; return +c[type] || 0; }
  function have(g) {
    if (g.k === 'min') return minsToday();
    if (g.k === 'stars') return starsToday();
    return count(g.k);
  }
  /* something counted for a goal happened (a bite finished, a word reviewed, a Practice answer right) */
  window.zhGoalEvent = function (type) {
    var G = load(), k = today(); G.c[k] = G.c[k] || {}; G.c[k][type] = (+G.c[k][type] || 0) + 1; save(G); tick();
  };
  var _pr = window.__zhPr;   /* Practice answers (the achievements count them through the same function) */
  window.__zhPr = function (ok) { try { if (ok) window.zhGoalEvent('prac'); } catch (e) {} if (_pr) return _pr.apply(this, arguments); };

  function label(g) { return g.k === 'bite' && g.n === 1 ? t2('dg_g_bite1') : f(t2('dg_g_' + g.k), { n: g.n }); }
  /* tapping the card goes where the goal is done */
  function goDo(g) {
    var id = g.k === 'rev' ? 'rvBtn' : g.k === 'prac' ? 'pracBtn' : null, b = id && document.getElementById(id);
    if (b) { b.click(); return; }
    var go = document.querySelector('#menu .hmgo'); if (go) go.click(); else show('levels');
  }

  var card = mk('div', 'dgc');
  card.setAttribute('role', 'button'); card.tabIndex = 0;
  card.addEventListener('click', function (e) { if (e.target.closest('.dgset')) return; goDo(goal()); });
  function paint() {
    var g = goal(), a = Math.min(have(g), g.n), done = a >= g.n, frac = g.n ? a / g.n : 0, C = 2 * Math.PI * 26;
    card.className = 'dgc' + (done ? ' ok' : ''); card.innerHTML = '';
    var ring = mk('div', 'dgring');
    ring.innerHTML = '<svg viewBox="0 0 64 64"><circle class="bg" cx="32" cy="32" r="26"/><circle class="fg" cx="32" cy="32" r="26" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - frac)) + '"/></svg><span>' + (done ? '✅' : ICON[g.k]) + '</span>';
    var tx = mk('div', 'tx');
    tx.append(mk('div', 't', t2('dg_today')), mk('div', 'p', done ? t2('dg_done') : label(g)),
      mk('div', 's', done ? t2('dg_tmr') : f(t2('dg_of'), { a: a, b: g.n })));
    var st = mk('button', 'dgset', '⚙️'); st.title = t2('dg_set'); st.setAttribute('aria-label', t2('dg_set'));
    st.addEventListener('click', function (e) { e.stopPropagation(); settings(); });
    card.append(ring, tx, st);
  }
  /* goal size and the daily reminder, in a sheet */
  function settings() {
    var G = load(), sh = mk('div', 'pdsheet'), inn = mk('div', 'in dgsheet'); sh.appendChild(inn);
    sh.addEventListener('click', function (e) { if (e.target === sh) sh.remove(); });
    inn.append(mk('h3', '', '🎯 ' + t2('dg_set')), mk('h4', '', t2('dg_size')), mk('p', 'note', t2('dg_size_d')));
    var row = mk('div', 'dgsz');
    SZ.forEach(function (z) {
      var b = mk('button', '', t2('dg_' + z)); b.setAttribute('aria-pressed', String(G.z === z));
      b.addEventListener('click', function () {
        var g = load(), zi = SZ.indexOf(z); g.z = z; if (g.g && g.g.d === today()) g.g.n = SIZE[g.g.k][zi]; save(g);
        [].forEach.call(row.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); }); paint();
      });
      row.appendChild(b);
    });
    inn.appendChild(row);
    inn.append(mk('h4', '', '⏰ ' + t2('dg_rem')), mk('p', 'note', t2('dg_rem_d')));
    var rem = mk('div', 'rem'), tm = mk('input'); tm.type = 'time'; tm.value = G.t;
    var add = mk('button', 'start', t2('dg_rem_add'));
    add.addEventListener('click', function () { var g = load(); g.t = tm.value || '19:00'; save(g); calendar(g); say2(t2('dg_rem_ok')); sh.remove(); });
    rem.append(tm, add); inn.appendChild(rem);
    var x = mk('button', 'start ghost', t2('dg_close')); x.style.marginTop = '16px'; x.addEventListener('click', function () { sh.remove(); });
    inn.appendChild(x); document.body.appendChild(sh);
  }
  /* a calendar file (.ics) with one event that repeats every day and pops a reminder at that time */
  function calendar(G) {
    var hm = (G.t || '19:00').split(':'), d = new Date(); d.setHours(+hm[0] || 19, +hm[1] || 0, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
    function stamp(x, utc) { return utc ? x.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '') : x.getFullYear() + p2(x.getMonth() + 1) + p2(x.getDate()) + 'T' + p2(x.getHours()) + p2(x.getMinutes()) + '00'; }
    var url = location.origin + location.pathname;
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chinese Unlocked//Daily reminder//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:chinese-unlocked-daily-' + Date.now() + '@' + location.hostname, 'DTSTAMP:' + stamp(new Date(), true), 'DTSTART:' + stamp(d), 'DURATION:PT10M', 'RRULE:FREQ=DAILY',
      'SUMMARY:' + t2('dg_rem_ttl'), 'DESCRIPTION:' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + t2('dg_rem_msg'), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'chinese-unlocked-reminder.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    return ics;
  }
  window.zhGoalIcs = function () { return calendar(load()); };   /* used by tests */

  /* celebrate once a day when the goal is reached (stars.js gives stars for every day in h) */
  function tick() {
    var g = goal(), G = load(), k = today();
    if (!G.h[k] && have(g) >= g.n) { G.h[k] = 1; save(G); say2(t2('dg_hit')); }
    if (typeof current !== 'undefined' && !current) paint();
  }
  window.zhGoalTick = tick;
  window.zhGoalNow = function () { var g = goal(); return { type: g.k, need: g.n, have: have(g) }; };   /* used by tests */
  setInterval(tick, 20000);

  /* place the card on the home screen, under the word of the day */
  function place() { var m = document.getElementById('menu'), w = m && m.querySelector('.wotd'); if (!m) return; if (w) w.parentNode.insertBefore(card, w.nextSibling); else m.insertBefore(card, m.firstChild); }
  place(); if (window.zhLearned) paint(); else setTimeout(paint, 0);
  var _al = applyLang; applyLang = function () { _al.apply(this, arguments); paint(); };
  var _showDg = show;
  show = function (v) { _showDg(v); if (!v) { if (!card.parentNode) place(); paint(); } };
})();
