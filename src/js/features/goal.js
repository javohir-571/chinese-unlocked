/* ===== Daily goal + reminder =====
   Goal = minutes of study per day (uses the app's own study-time counter, window.__zh.ACT).
   A card on the home screen shows today's progress; reaching the goal shows a small celebration once a day.
   Reminder: the app makes a calendar file with a daily repeating event at the chosen time, so the phone's own
   calendar reminds the learner every day (free, works on Android and iPhone, no server needed).
   Stored in localStorage 'zh-goal' (synced): { m: minutes per day, t: "HH:MM" reminder time, h: { "YYYY-MM-DD": 1 } days the goal was reached } */
(function () {
  var KEY = 'zh-goal', CHOICES = [5, 10, 15, 20, 30];
  S2('dg', 'Daily goal', 'Цель на день');
  S2('dg_prog', '%a% of %b% min today', 'Сегодня %a% из %b% мин');
  S2('dg_done', 'Goal reached today! 🎯', 'Цель на сегодня выполнена! 🎯');
  S2('dg_hit', '🎯 Daily goal reached! Great work.', '🎯 Цель на день выполнена! Отличная работа.');
  S2('dg_week', 'Goal reached %n% of the last 7 days', 'Цель выполнена %n% из последних 7 дней');
  S2('dg_change', 'Change goal', 'Изменить цель');
  S2('dg_pick', 'How many minutes a day?', 'Сколько минут в день?');
  S2('dg_min', '%n% min', '%n% мин');
  S2('dg_rem', 'Daily reminder', 'Ежедневное напоминание');
  S2('dg_rem_d', 'Choose a time. Your phone’s calendar will remind you every day.', 'Выберите время. Календарь телефона будет напоминать вам каждый день.');
  S2('dg_rem_add', 'Add to my calendar', 'Добавить в мой календарь');
  S2('dg_rem_ok', 'Open the downloaded file and tap “Add” to save the daily reminder in your calendar.', 'Откройте скачанный файл и нажмите «Добавить», чтобы сохранить напоминание в календаре.');
  S2('dg_rem_ttl', 'Chinese Unlocked: %n% min practice', 'Chinese Unlocked: %n% мин практики');
  S2('dg_rem_msg', 'Time to learn Chinese!', 'Время учить китайский!');
  S2('dg_review', 'Words to review: %n%', 'Слов к повторению: %n%');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }   /* %n% placeholders: tr() would eat {n} */

  var css = document.createElement('style');
  css.textContent = '.dgc{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;align-items:center;width:100%;margin:0 0 14px;padding:16px 18px;background:var(--surface);border:1px solid var(--line);border-radius:22px;box-shadow:0 1px 2px rgba(43,32,28,.05),0 14px 28px -20px rgba(43,32,28,.45)}' +
    '.dgring{grid-row:span 3;width:64px;height:64px}.dgring circle{fill:none;stroke-width:8}.dgring .bg{stroke:var(--line)}.dgring .fg{stroke:var(--seal);stroke-linecap:round;transition:stroke-dashoffset .6s}' +
    '.dgc .t{font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}.dgc .p{font-size:17px;font-weight:600}.dgc .s{font-size:13px;color:var(--muted)}' +
    '.dgl{display:flex;flex-wrap:wrap;gap:8px;grid-column:1/-1;margin-top:8px}.dgl button{padding:7px 12px;font:inherit;font-size:13px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}' +
    '.dgl button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}.dgx{grid-column:1/-1;margin-top:8px;padding-top:10px;border-top:1px dashed var(--line)}.dgx p{margin:0 0 8px;font-size:14px;color:var(--muted)}' +
    '.dgx input{font:inherit;font-size:16px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);margin-right:8px}';
  document.head.appendChild(css);

  function load() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : {}; if (!o.m) o.m = 10; if (!o.t) o.t = '19:00'; o.h = o.h || {}; return o; }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dk(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function minsToday() { try { var A = window.__zh && window.__zh.ACT, r = A && A.d && A.d[dk(new Date())]; return r ? Math.floor((r.s || 0) / 60) : 0; } catch (e) { return 0; } }
  function week(G) { var n = 0, d = new Date(); for (var i = 0; i < 7; i++) { if (G.h[dk(d)]) n++; d.setDate(d.getDate() - 1); } return n; }

  var card = mk('div', 'dgc'), open = '';
  function paint() {
    var G = load(), m = minsToday(), done = m >= G.m, frac = Math.min(1, m / G.m), C = 2 * Math.PI * 26;
    card.innerHTML = '';
    var ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); ring.setAttribute('viewBox', '0 0 64 64'); ring.setAttribute('class', 'dgring');
    ring.innerHTML = '<circle class="bg" cx="32" cy="32" r="26"/><circle class="fg" cx="32" cy="32" r="26" transform="rotate(-90 32 32)" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - frac)) + '"/><text x="32" y="37" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">' + (done ? '✓' : Math.round(frac * 100) + '%') + '</text>';
    card.append(ring, mk('div', 't', t2('dg')), mk('div', 'p', done ? t2('dg_done') : f(t2('dg_prog'), { a: m, b: G.m })));
    var rv = window.zhReviewCount ? window.zhReviewCount() : 0;
    card.appendChild(mk('div', 's', f(t2('dg_week'), { n: week(G) }) + (rv ? ' · ' + f(t2('dg_review'), { n: rv }) : '')));
    var row = mk('div', 'dgl'), b1 = mk('button', '', '🎯 ' + t2('dg_change')), b2 = mk('button', '', '⏰ ' + t2('dg_rem'));
    b1.setAttribute('aria-pressed', String(open === 'goal')); b2.setAttribute('aria-pressed', String(open === 'rem'));
    b1.addEventListener('click', function () { open = open === 'goal' ? '' : 'goal'; paint(); });
    b2.addEventListener('click', function () { open = open === 'rem' ? '' : 'rem'; paint(); });
    row.append(b1, b2); card.appendChild(row);
    if (open === 'goal') {
      var x = mk('div', 'dgx'); x.appendChild(mk('p', '', t2('dg_pick'))); var l = mk('div', 'dgl'); l.style.marginTop = '0';
      CHOICES.forEach(function (n) { var b = mk('button', '', f(t2('dg_min'), { n: n })); b.setAttribute('aria-pressed', String(G.m === n)); b.addEventListener('click', function () { var g = load(); g.m = n; save(g); open = ''; paint(); }); l.appendChild(b); });
      x.appendChild(l); card.appendChild(x);
    }
    if (open === 'rem') {
      var y = mk('div', 'dgx'); y.appendChild(mk('p', '', t2('dg_rem_d')));
      var tm = mk('input'); tm.type = 'time'; tm.value = G.t; var add = mk('button', 'start', t2('dg_rem_add')); add.style.cssText = 'width:auto;display:inline-block;margin:0;padding:8px 16px;font-size:15px';
      add.addEventListener('click', function () { var g = load(); g.t = tm.value || '19:00'; save(g); calendar(g); say2(t2('dg_rem_ok')); open = ''; paint(); });
      y.append(tm, add); card.appendChild(y);
    }
  }
  /* a calendar file (.ics) with one event that repeats every day and pops a reminder at that time */
  function calendar(G) {
    var hm = (G.t || '19:00').split(':'), d = new Date(); d.setHours(+hm[0] || 19, +hm[1] || 0, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1);
    function stamp(x, utc) { return utc ? x.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '') : x.getFullYear() + p2(x.getMonth() + 1) + p2(x.getDate()) + 'T' + p2(x.getHours()) + p2(x.getMinutes()) + '00'; }
    var url = location.origin + location.pathname;
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chinese Unlocked//Daily reminder//EN', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
      'UID:learn-chinese-daily-' + Date.now() + '@' + location.hostname, 'DTSTAMP:' + stamp(new Date(), true), 'DTSTART:' + stamp(d), 'DURATION:PT' + G.m + 'M', 'RRULE:FREQ=DAILY',
      'SUMMARY:' + f(t2('dg_rem_ttl'), { n: G.m }), 'DESCRIPTION:' + url, 'URL:' + url,
      'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + t2('dg_rem_msg'), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); a.download = 'learn-chinese-reminder.ics';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    return ics;
  }
  window.zhGoalIcs = function () { return calendar(load()); };   /* used by tests */

  /* celebrate once a day when the goal is reached */
  function tick() {
    var G = load(), k = dk(new Date());
    if (!G.h[k] && minsToday() >= G.m) { G.h[k] = 1; save(G); say2(t2('dg_hit')); }
    if (typeof current !== 'undefined' && !current && !open) paint();
  }
  window.zhGoalTick = tick;
  setInterval(tick, 20000);

  /* place the card on the home screen, under the word of the day */
  function place() { var m = document.getElementById('menu'), w = m && m.querySelector('.wotd'); if (!m) return; if (w) w.parentNode.insertBefore(card, w.nextSibling); else m.insertBefore(card, m.firstChild); }
  place(); paint();
  var _showDg = show;
  show = function (v) { _showDg(v); if (!v) { if (!card.parentNode) place(); paint(); } };
})();
