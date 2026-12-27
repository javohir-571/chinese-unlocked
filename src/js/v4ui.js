(function () {
  var $ = function (id) { return document.getElementById(id); };
  Object.assign(STR.en, {
    bell: 'Notifications', bell_none: 'No notifications yet.', bell_close: 'Close', bell_new: 'New'
  });
  Object.assign(STR.ru, {
    bell: 'Уведомления', bell_none: 'Пока нет уведомлений.', bell_close: 'Закрыть', bell_new: 'Новое'
  });

  /* ---------- notes button: only while studying ---------- */
  var NOTE_VIEWS = /^(topic:|gram|vocab|cards|hz:|intro)/;
  var _sh4 = show;
  show = function (v) { _sh4(v); var nb = $('noteBtn'); if (nb) nb.hidden = !NOTE_VIEWS.test(v || ''); };
  if ($('noteBtn')) $('noteBtn').hidden = true;

  /* ---------- notifications (announcements from the admin panel) ---------- */
  var SEEN = 'zh-ann-seen', CACHE = 'zh-ann-cache', ANN = [], panel = null;
  try { ANN = JSON.parse(localStorage.getItem(CACHE)) || []; } catch (e) { ANN = []; }
  var btn = $('bellBtn'), dot = btn ? btn.querySelector('.bdot') : null;
  /* personal notifications (for example a gift from a friend), kept on this device: 'zh-inbox' */
  var INBOX = 'zh-inbox';
  function inbox() { try { return JSON.parse(localStorage.getItem(INBOX)) || []; } catch (e) { return []; } }
  function all() { return ANN.concat(inbox()); }
  function newest() { var m = 0; all().forEach(function (a) { m = Math.max(m, a.upd || a.ts || 0); }); return m; }
  function seen() { try { return +(localStorage.getItem(SEEN) || 0); } catch (e) { return 0; } }
  function paintDot() { if (dot) dot.hidden = !(all().length && newest() > seen()); if (btn) btn.setAttribute('aria-label', tr('bell') + (dot && !dot.hidden ? ' (' + tr('bell_new') + ')' : '')); }
  function fdate(ms) { try { return new Date(ms).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { return ''; } }
  function renderPanel() {
    if (!panel) return;
    var m = panel.m; m.textContent = '';
    var head = mk('div'); head.style.cssText = 'display:flex;align-items:center;gap:10px';
    var h = mk('h3', 'sec', tr('bell')); h.style.cssText = 'flex:1;margin:0';
    var x = mk('button', 'start ghost', tr('bell_close')); x.style.cssText = 'width:auto;margin:0;padding:8px 14px;background:transparent;color:var(--ink);border:1px solid var(--line)';
    x.addEventListener('click', closePanel); head.append(h, x); m.appendChild(head);
    var items = all().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
    if (!items.length) { var e = mk('p', 'kv', tr('bell_none')); e.style.marginTop = '14px'; m.appendChild(e); return; }
    var ru = lang === 'ru';
    items.forEach(function (a) {
      var c = mk('div', 'bub'); c.style.cssText = 'margin-top:12px;padding:14px 16px' + (a.mine ? ';border-left-color:#3c9a5f' : '');
      var t = (ru && a.titleRu) || a.title;
      if (t) { var tt = mk('div', '', t); tt.style.cssText = 'font-weight:800;font-size:16px;margin-bottom:2px'; c.appendChild(tt); }
      var dd = mk('div', '', fdate(a.ts)); dd.style.cssText = 'font-size:12px;opacity:.65;margin-bottom:8px'; c.appendChild(dd);
      var tx = mk('div', '', (ru && a.textRu) || a.text || ''); tx.style.cssText = 'white-space:pre-wrap;word-break:break-word;line-height:1.5'; c.appendChild(tx);
      if (a.go) { c.style.cursor = 'pointer'; c.setAttribute('role', 'button'); c.tabIndex = 0; c.addEventListener('click', function () { closePanel(); show(a.go); }); }   /* e.g. a friend request opens the Friends page */
      m.appendChild(c);
    });
  }
  function closePanel() { if (panel) { panel.ov.remove(); panel = null; } }
  function openPanel() {
    closePanel();
    var ov = mk('div', 'ov'), m = mk('div', 'mdl'); m.style.cssText = 'max-height:88vh;overflow-y:auto'; ov.appendChild(m);
    ov.addEventListener('click', function (e) { if (e.target === ov) closePanel(); });
    document.body.appendChild(ov); panel = { ov: ov, m: m }; renderPanel();
    try { localStorage.setItem(SEEN, String(newest())); } catch (e) {} paintDot();
  }
  if (btn) btn.addEventListener('click', function () { var d = $('drawer'); if (d && d.classList.contains('on')) $('menuBtn').click(); openPanel(); });
  window.__annSet = function (list) {
    ANN = (list || []).slice(); try { localStorage.setItem(CACHE, JSON.stringify(ANN)); } catch (e) {}
    paintDot(); if (panel) { renderPanel(); try { localStorage.setItem(SEEN, String(newest())); } catch (e) {} paintDot(); }
  };
  window.__zhNotify = function (n) {
    var list = inbox(); if (list.some(function (x) { return x.id === n.id; })) return;
    n.mine = 1; n.ts = n.ts || Date.now(); n.upd = n.ts; list.unshift(n);
    try { localStorage.setItem(INBOX, JSON.stringify(list.slice(0, 30))); } catch (e) {}
    paintDot(); if (panel) renderPanel();
  };
  window.__annSeenNow = function () { try { localStorage.setItem(SEEN, String(newest())); } catch (e) {} paintDot(); };
  var _al4 = applyLang; applyLang = function () { _al4.apply(this, arguments); paintDot(); if (panel) renderPanel(); };
  paintDot();

  /* ---------- statistics for the admin panel ---------- */
  window.__zhStats = function () {
    var o = { v: 1, L: {}, secs: 0, days: 0, best: 0, pc: 0, fl: 0, words: 0, ach: [], ld: 0, lt: 0, lp: 0 };
    try {
      var tb = {}; try { tb = JSON.parse(localStorage.getItem('zh-tests')) || {}; } catch (e) {}
      var sumAll = 0, cntAll = 0;
      for (var n = 1; n <= 6; n++) {
        var Ts = TOPS[n] || [], done = 0, sum = 0, td = 0, ts = 0;
        Ts.forEach(function (T, i) {
          var key = n > 1 ? n + ':' + i : i, p = PROG[key], pc = p && p.t ? Math.min(100, Math.round(p.d / p.t * 100)) : 0;
          sum += pc; if (pc >= 100) done++;
          if (tb[key] != null) { td++; ts += tb[key]; }
        });
        var ex = (PROG.exam || {})[n];
        o.L[n] = { lt: Ts.length, ld: done, lp: Ts.length ? Math.round(sum / Ts.length) : 0, td: td, ta: td ? Math.round(100 * ts / td) : -1, w: window.zhLearned ? zhLearned().n[n] : 0, ex: ex != null ? Math.round(ex * 100) : -1 };
        o.ld += done; o.lt += Ts.length; sumAll += sum; cntAll += Ts.length;
      }
      o.lp = cntAll ? Math.round(sumAll / cntAll) : 0;
      var Z = window.__zh || {}, m = Z.metric || function () { return 0; };
      o.secs = m('secs'); o.days = m('days'); o.best = m('streak'); o.pc = m('pc'); o.fl = m('flawless'); o.words = m('words');
      o.ach = Object.keys((Z.AS && Z.AS.got) || {});
      o.stars = window.zhStarsTotal ? window.zhStarsTotal() : 0;   /* earned in total */
      o.starsNow = window.zhShop ? window.zhShop.realBalance() : o.stars;   /* left after the Store */
    } catch (e) { console.warn('stats', e); }
    return o;
  };
})();
