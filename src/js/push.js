/* Phone notifications (standard Web Push). The sender is a small free Cloudflare Worker (push-server/ in this repo).
   It sends: a friend request arrived; a new learner joined (owner only); a daily study reminder at the learner's
   chosen hour, only if they have not studied yet that day.
   Needs sign-in. Settings has the switch and the reminder time; the home screen asks once.
   This device's choice is kept in 'zh-push' (not synced: every phone decides for itself):
     { on: true/false, h: reminder hour (-1 = none), d: day last sent to the sender, l: language then,
       st: day "studied" was last reported, no: 1 = the home-screen question was dismissed }
   Called from elsewhere: __zhPush.friend(uid, code) after a friend request is sent (friends.js),
   __zhPush.joined() after a new account is made (cloud.js). */
(function () {
  var C = window.__zhCloud; if (!C) return;
  var API = 'https://chinese-unlocked-push.chinese-unlocked.workers.dev';
  var VAPID = 'BD7pLmddi7IW8SJqiY1_Zt1k0Wef-IRQp41HHb9HGqUZAc43D7_wxXM5hMI-J6Tah-bFqehLJWLiItyyMLDrs8Q';
  S2('nt_on', '🔔 Notifications', '🔔 Уведомления');
  S2('nt_time', 'Daily reminder', 'Напоминание');
  S2('nt_none', 'Off', 'Выкл.');
  S2('nt_ios', 'On iPhone: add the app to your Home Screen first.', 'На iPhone: сначала добавьте приложение на экран «Домой».');
  S2('nt_denied', 'Notifications are blocked in the browser settings.', 'Уведомления запрещены в настройках браузера.');
  S2('nt_fail', 'Could not turn on notifications.', 'Не удалось включить уведомления.');
  S2('nt_ask', 'Get a daily reminder to study?', 'Напоминать об учёбе каждый день?');
  S2('nt_yes', 'Turn on', 'Включить');
  S2('nt_how', 'The reminder comes at this time only on days you have not studied yet.', 'Напоминание приходит в это время только в дни, когда вы ещё не занимались.');
  S2('nt_test', 'Send a test notification', 'Отправить пробное уведомление');
  S2('nt_sent', 'Sent. It should appear on this device in a few seconds.', 'Отправлено. Через несколько секунд оно должно появиться на этом устройстве.');
  S2('nt_nodev', 'This device is not registered yet. Turn notifications off and on again.', 'Это устройство ещё не подключено. Выключите и снова включите уведомления.');
  S2('nt_wait', 'Too many tests. Try again in an hour.', 'Слишком много проверок. Попробуйте через час.');

  function st() { try { return JSON.parse(localStorage.getItem('zh-push')) || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem('zh-push', JSON.stringify(o)); } catch (e) {} }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function hourOf(o) { return typeof o.h === 'number' ? o.h : 19; }
  function ios() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function standalone() { return navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches); }
  function supported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && window.isSecureContext; }
  function studied() { try { return !!window.__zh.streakNow().reached; } catch (e) { return false; } }
  function keyBytes(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }

  function call(path, body, keep) {
    var u = C.user(); if (!u) return Promise.reject('signin');
    return u.getIdToken().then(function (tok) {
      body = body || {}; body.token = tok; body.lang = lang;
      return fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body), keepalive: !!keep });
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw j; return j; }); });
  }
  function reg() { return navigator.serviceWorker.getRegistration().then(function (r) { return r || navigator.serviceWorker.register('sw.js'); }).then(function () { return navigator.serviceWorker.ready; }); }
  function subscription(create) {
    return reg().then(function (r) {
      return r.pushManager.getSubscription().then(function (s) {
        if (s || !create) return s;
        return r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(VAPID) });
      });
    });
  }
  /* tell the sender about this device (first time: also send a "notifications are on" message) */
  function send(s, hello) {
    var o = st();
    return call('/sub', { sub: s.toJSON(), tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'), hour: o.on ? hourOf(o) : -1, hello: !!hello, studied: studied() ? today() : '' })
      .then(function () { var n = st(); n.d = today(); n.l = lang; if (studied()) n.st = today(); save(n); });
  }

  function enable() {
    if (!supported()) return Promise.reject('unsupported');
    return Notification.requestPermission().then(function (p) {
      if (p !== 'granted') throw 'denied';
      return subscription(true);
    }).then(function (s) {
      var o = st(); o.on = true; if (typeof o.h !== 'number') o.h = 19; o.no = 1; save(o);
      return send(s, true);
    });
  }
  function disable() {
    var o = st(); o.on = false; save(o);
    if (!supported()) return Promise.resolve();
    return subscription(false).then(function (s) {
      if (!s) return;
      return call('/unsub', { endpoint: s.endpoint }).catch(function () {}).then(function () { return s.unsubscribe(); });
    }).catch(function () {});
  }
  function failSay(e) { say2(t2(e === 'denied' || (supported() && Notification.permission === 'denied') ? 'nt_denied' : 'nt_fail')); }

  /* once a day (and when the language changes): refresh this device with the sender; report "studied today" */
  var syncing = false;
  function sync() {
    var o = st();
    if (!o.on || !C.user() || !C.ready() || syncing || !supported()) return;
    if (Notification.permission !== 'granted') { o.on = false; save(o); paintSet(); return; }
    if (o.d === today() && o.l === lang) {
      if (studied() && o.st !== today()) { syncing = true; call('/studied', { day: today() }).then(function () { var n = st(); n.st = today(); save(n); }).catch(function () {}).then(function () { syncing = false; }); }
      return;
    }
    syncing = true;
    subscription(true).then(function (s) { return send(s, false); }).catch(function (e) { console.warn('push sync', e); }).then(function () { syncing = false; });
  }
  setInterval(sync, 60e3);
  setTimeout(sync, 6000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') sync(); });

  /* ---------- Settings: switch + reminder time ---------- */
  var row = mk('div', 'set'), lbl = mk('span', 'setl'), sw = mk('button', 'switch'); lbl.id = 'ntLbl';
  sw.setAttribute('role', 'switch'); sw.setAttribute('aria-labelledby', 'ntLbl'); row.append(lbl, sw);
  var trow = mk('div', 'set'), tl = mk('span', 'setl'), sel = document.createElement('select'); trow.append(tl, sel);
  tl.style.cssText = 'font-size:15px;font-weight:500';
  sel.style.cssText = 'font:inherit;font-size:15px;padding:6px 10px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink)';
  var note = mk('p', 'kv'); note.style.cssText = 'font-size:13px;margin:-4px 0 14px';
  var how = mk('p', 'kv'); how.style.cssText = 'font-size:13px;margin:-4px 0 8px;opacity:.8';
  var tb = mk('button', 'start ghost'); tb.type = 'button'; tb.style.cssText = 'margin:0 0 14px;width:auto;padding:8px 16px;font-size:14px';
  tb.addEventListener('click', function () {
    tb.disabled = true;
    subscription(true).then(function (s) { return send(s, false); }).then(function () { return call('/test', {}); })
      .then(function (j) { say2(t2(j && j.ok ? ((j.sent || []).some(function (x) { return x >= 200 && x < 300; }) ? 'nt_sent' : 'nt_nodev') : j && j.err === 'wait' ? 'nt_wait' : 'nt_fail')); },
        function (e) { console.warn('push test', e); say2(t2(e && e.err === 'wait' ? 'nt_wait' : 'nt_fail')); })
      .then(function () { tb.disabled = false; });
  });
  sw.addEventListener('click', function () {
    var on = sw.getAttribute('aria-checked') === 'true'; sw.disabled = true;
    (on ? disable() : enable()).then(function () { paintSet(); paintAsk(); }, function (e) { console.warn('push', e); failSay(e); paintSet(); })
      .then(function () { sw.disabled = false; });
  });
  sel.addEventListener('change', function () {
    var o = st(); o.h = +sel.value; o.d = ''; save(o); sync();
  });
  function paintSet() {
    var dk = document.getElementById('darkSwitch'); dk = dk && dk.parentNode; if (!dk) return;
    if (row.parentNode !== dk.parentNode) { dk.parentNode.insertBefore(row, dk.nextSibling); row.parentNode.insertBefore(trow, row.nextSibling); trow.parentNode.insertBefore(how, trow.nextSibling); how.parentNode.insertBefore(tb, how.nextSibling); tb.parentNode.insertBefore(note, tb.nextSibling); }
    var o = st(), can = supported(), on = !!o.on && can && Notification.permission === 'granted';
    lbl.textContent = t2('nt_on'); tl.textContent = t2('nt_time');
    sw.setAttribute('aria-checked', String(on)); sw.disabled = !can;
    trow.style.display = on ? '' : 'none'; tb.style.display = on ? '' : 'none'; how.style.display = on && hourOf(o) >= 0 ? '' : 'none';
    how.textContent = t2('nt_how'); tb.textContent = '🔔 ' + t2('nt_test');
    var h = hourOf(o), opts = [-1, 7, 8, 9, 10, 12, 14, 16, 17, 18, 19, 20, 21, 22];
    if (opts.indexOf(h) < 0) opts.push(h);
    sel.textContent = '';
    opts.sort(function (a, b) { return a - b; }).forEach(function (v) { var op = document.createElement('option'); op.value = v; op.textContent = v < 0 ? t2('nt_none') : p2(v) + ':00'; if (v === h) op.selected = true; sel.appendChild(op); });
    var msg = '';
    if (ios() && !standalone()) msg = t2('nt_ios');
    else if (can && Notification.permission === 'denied') msg = t2('nt_denied');
    note.textContent = msg; note.style.display = msg ? '' : 'none';
  }

  /* ---------- home screen: ask once ---------- */
  var ask = mk('div', 'tcard ntask');
  (function () {
    var s = document.createElement('style');
    s.textContent = '.ntask{display:flex;align-items:center;gap:10px;padding:12px 14px;margin:0 0 14px}.ntask .q{flex:1;font-weight:600;font-size:15px;line-height:1.3}' +
      '.ntask button{flex:none;font:inherit;cursor:pointer;border-radius:999px}.ntask .y{background:var(--seal);color:#fff;border:0;padding:8px 14px;font-weight:700}' +
      '.ntask .x{background:transparent;border:0;color:var(--muted);font-size:20px;line-height:1;padding:4px 6px}';
    document.head.appendChild(s);
  })();
  var aq = mk('span', 'q'), ay = mk('button', 'y'), ax = mk('button', 'x', '×'); ask.append(mk('span', '', '🔔'), aq, ay, ax);
  ax.setAttribute('aria-label', 'Close');
  ax.addEventListener('click', function () { var o = st(); o.no = 1; save(o); paintAsk(); });
  ay.addEventListener('click', function () {
    ay.disabled = true;
    enable().then(function () { paintAsk(); paintSet(); }, function (e) { console.warn('push', e); failSay(e); var o = st(); o.no = 1; save(o); paintAsk(); }).then(function () { ay.disabled = false; });
  });
  function paintAsk() {
    var go = document.querySelector('#menu .hmgo');
    if (go && ask.parentNode !== go.parentNode) go.parentNode.insertBefore(ask, go.nextSibling);
    var o = st();
    var showIt = !!C.user() && C.ready() && supported() && Notification.permission === 'default' && !o.on && !o.no && !(ios() && !standalone());
    ask.style.display = showIt ? '' : 'none';
    aq.textContent = t2('nt_ask'); ay.textContent = t2('nt_yes');
  }

  var _showNt = show;
  show = function (v) { _showNt(v); if (v === 'settings') paintSet(); if (!v) paintAsk(); };
  setInterval(paintAsk, 5000); setTimeout(paintAsk, 1500);

  /* ---------- tapping a notification: open the right page ---------- */
  function go(where) { if (where === 'friends') { try { show('friends'); } catch (e) {} } }
  var gm = location.search.match(/[?&]go=([a-z]+)/);
  if (gm) { try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} setTimeout(function () { go(gm[1]); }, 1200); }
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.zhGo) go(e.data.zhGo); });

  window.__zhPush = {
    enable: enable, disable: disable, sync: sync,
    friend: function (to, code) { if (!to || !code) return; call('/friend', { to: to, code: code, name: (C.name && C.name()) || '' }).catch(function (e) { console.warn('push friend', e); }); },
    joined: function () { call('/joined', {}, true).catch(function (e) { console.warn('push joined', e); }); }
  };
})();
