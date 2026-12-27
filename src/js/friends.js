/* ===== Friends 👥 (needs Google sign-in) =====
   Every signed-in learner gets a friend code (8 letters/digits) and an invite link (…/?invite=CODE). No emails are shown or typed.
   Firestore:
     codes/{code}              { uid, name }                       look up a code (only by knowing it)
     pub/{uid}                 { name, level, streak, day, code }  what friends see (only people who are your friends can read it)
     requests/{uid}/in/{fid}   { name, code, t }                   a friend request from fid (made with uid's code); uid accepts or declines
     friends/{uid}/list/{fid}  { name, since }                     your friends list (the one who accepts writes both sides)
     gifts/{uid}/in/{id}       { from, fromName, item, t }         a streak freeze from a friend, deleted when collected
     grants/{uid}/in/{id}      { n, t, m? }                          stars given (+) or taken (-) by the owner in the admin panel
   Requests I sent are remembered on this device ('zh-fr-sent') to show them as waiting and to say when they are accepted;
   requests I received and already announced are in 'zh-fr-seen'.
   The rules (firestore.rules) and their tests (tests/rules.test.mjs) check all of this. */
(function () {
  var C = window.__zhCloud; if (!C) return;
  var F = C.F, db = C.db;
  S2('dr_friends', 'Friends', 'Друзья');
  S2('fr_ttl', 'Friends', 'Друзья');
  S2('fr_sign', 'Sign in with Google to add friends, see their streaks and send them gifts.', 'Войдите через Google, чтобы добавлять друзей, видеть их серии и отправлять подарки.');
  S2('fr_signbtn', 'Sign in with Google', 'Войти через Google');
  S2('fr_code', 'Your friend code', 'Ваш код друга');
  S2('fr_code_d', 'Share your invite link or code. Your friend sends you a request, and you become friends when you accept it.', 'Поделитесь ссылкой-приглашением или кодом. Друг отправит вам заявку, и вы станете друзьями, когда примете её.');
  S2('fr_share', '📤 Share invite link', '📤 Поделиться ссылкой');
  S2('fr_copy', '📋 Copy code', '📋 Скопировать код');
  S2('fr_copied', 'Copied!', 'Скопировано!');
  S2('fr_msg', 'Let’s learn Chinese together on Chinese Unlocked! Open this link to become my friend:', 'Давай учить китайский вместе в Chinese Unlocked! Открой ссылку, чтобы стать моим другом:');
  S2('fr_add', 'Add a friend by code', 'Добавить друга по коду');
  S2('fr_add_ph', 'Friend code, e.g. K7M2QP9X', 'Код друга, напр. K7M2QP9X');
  S2('fr_add_btn', 'Add', 'Добавить');
  S2('fr_list', 'Your friends (%n%)', 'Ваши друзья (%n%)');
  S2('fr_none', 'No friends yet.', 'Друзей пока нет.');
  S2('fr_load', 'Loading…', 'Загрузка…');
  S2('fr_fail', 'Could not load. Check your connection.', 'Не удалось загрузить. Проверьте соединение.');
  S2('fr_bad', 'No one has this code. Check it and try again.', 'Такого кода нет. Проверьте и попробуйте снова.');
  S2('fr_self', 'This is your own code.', 'Это ваш собственный код.');
  S2('fr_already', '%t% is already your friend.', '%t% уже ваш друг.');
  S2('fr_ask', 'Send a friend request to %t%?', 'Отправить заявку в друзья: %t%?');
  S2('fr_ask_d', 'When %t% accepts, you will see each other’s name, level and streak, and can send each other streak freezes.', 'Когда %t% примет заявку, вы будете видеть имя, уровень и серию друг друга и сможете дарить друг другу заморозки серии.');
  S2('fr_yes', 'Send request', 'Отправить заявку');
  S2('fr_no', 'Not now', 'Не сейчас');
  S2('fr_sent', 'Request sent! You will become friends when %t% accepts it.', 'Заявка отправлена! Вы станете друзьями, когда %t% её примет.');
  S2('fr_sent_already', 'You already sent a request to %t%. Waiting for an answer.', 'Вы уже отправили заявку: %t%. Ждём ответа.');
  S2('fr_added', '%t% is now your friend! 🎉', '%t% теперь ваш друг! 🎉');
  S2('fr_invite_sign', 'Sign in to send a friend request from your friend’s invite.', 'Войдите, чтобы отправить заявку в друзья по приглашению.');
  S2('fr_reqs', 'Friend requests (%n%)', 'Заявки в друзья (%n%)');
  S2('fr_req_d', 'wants to be your friend', 'хочет добавить вас в друзья');
  S2('fr_accept', 'Accept', 'Принять');
  S2('fr_decline', 'Decline', 'Отклонить');
  S2('fr_declined', 'Request declined.', 'Заявка отклонена.');
  S2('fr_waiting', 'Waiting for an answer (%n%)', 'Ждут ответа (%n%)');
  S2('fr_wait_d', 'request sent, not accepted yet', 'заявка отправлена, ещё не принята');
  S2('fr_cancel', 'Cancel request', 'Отменить заявку');
  S2('fr_req_new', '👋 %t% wants to be your friend!', '👋 %t% хочет добавить вас в друзья!');
  S2('fr_rm', 'Remove %t% from your friends?', 'Удалить %t% из друзей?');
  S2('fr_today', 'studied today ✓', 'занимался сегодня ✓');
  S2('fr_notyet', 'not yet today', 'сегодня ещё нет');
  S2('fr_gift', 'Send a streak freeze', 'Подарить заморозку серии');
  S2('fr_remove', 'Remove', 'Удалить');
  S2('fr_gift_got', '🎁 %t% sent you a streak freeze!', '🎁 %t% прислал(а) вам заморозку серии!');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function me() { return C.user(); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function newCode() { var A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', s = '', r = new Uint32Array(8); crypto.getRandomValues(r); for (var i = 0; i < 8; i++) s += A[r[i] % A.length]; return s; }
  function nm() { return String(C.name() || '').slice(0, 60) || '?'; }

  /* ---------- my code and public card ---------- */
  var myCode = null, lastPub = '';
  function pubText(d) { return JSON.stringify([d.name, d.level, d.streak, d.day, d.code]); }
  function pubData() { return { name: nm(), level: C.level() || 1, streak: C.streak() || 0, day: (window.__zh && __zh.streakNow().reached) ? today() : '', code: myCode }; }
  function ensureCode() {
    if (myCode) return Promise.resolve(myCode);
    var u = me(); if (!u) return Promise.reject(new Error('signed out'));
    return F.getDoc(F.doc(db, 'pub', u.uid)).then(function (ds) {
      var d = ds.exists() ? ds.data() : null; if (d && d.code) { myCode = d.code; lastPub = pubText(d); return myCode; }   /* unchanged: no need to save it again */
      return make(0);
    });
    function make(tries) {
      var c = newCode();
      return F.setDoc(F.doc(db, 'codes', c), { uid: u.uid, name: nm() }).then(function () {
        myCode = c; var pd = pubData(); return F.setDoc(F.doc(db, 'pub', u.uid), pd).then(function () { lastPub = pubText(pd); return c; });
      }, function (e) { if (tries < 4) return make(tries + 1); throw e; });
    }
  }
  function syncPub() {
    if (!me() || !C.ready() || !myCode) return;
    var d = pubData(), s = pubText(d), was = lastPub; if (s === was) return;
    lastPub = s; F.setDoc(F.doc(db, 'pub', me().uid), d).catch(function (e) { lastPub = was; console.warn('pub', e); });
  }

  /* ---------- gifts ---------- */
  window.__zhGift = {
    send: function (to, item) {
      if (!me()) return Promise.reject(new Error('signed out'));
      var id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      return F.setDoc(F.doc(db, 'gifts', to, 'in', id), { from: me().uid, fromName: nm(), item: item, t: Date.now() });
    }
  };
  function collectGifts() {
    if (!me() || !C.ready() || !window.zhShop) return;
    var u = me().uid;
    F.getDocs(F.collection(db, 'gifts', u, 'in')).then(function (qs) {
      qs.forEach(function (d) {
        var x = d.data() || {};
        try { zhShop.receive(d.id, x.item, x.fromName); } catch (e) { return; }   /* keep it if it could not be added */
        F.deleteDoc(F.doc(db, 'gifts', u, 'in', d.id)).catch(function () {});
      });
    }).catch(function (e) { console.warn('gifts', e); });
  }

  /* stars from the owner (admin panel): added to the Store data once, by the id of the grant */
  function collectGrants() {
    if (!me() || !C.ready() || !window.zhShop || !zhShop.receiveGrant) return;
    var u = me().uid;
    F.getDocs(F.collection(db, 'grants', u, 'in')).then(function (qs) {
      qs.forEach(function (d) {
        var x = d.data() || {};
        try { zhShop.receiveGrant(d.id, x.n, typeof x.m === 'string' ? x.m.slice(0, 300) : ''); } catch (e) { return; }
        F.deleteDoc(F.doc(db, 'grants', u, 'in', d.id)).catch(function () {});
      });
    }).catch(function (e) { console.warn('grants', e); });
  }

  /* ---------- friend requests ---------- */
  function jget(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var REQS = [];   /* requests waiting for my answer: [{id, name, t}] */
  var NOTE = {
    en: { t: '%t% wants to be your friend', x: '%t% sent you a friend request. Open the Friends page to accept or decline it.' },
    ru: { t: '%t% хочет добавить вас в друзья', x: '%t% отправил(а) вам заявку в друзья. Откройте страницу «Друзья», чтобы принять или отклонить её.' },
    aen: { t: '%t% accepted your friend request', x: 'You and %t% are now friends! 🎉 You can see each other’s streak and send streak freezes.' },
    aru: { t: '%t% принял(а) вашу заявку', x: 'Теперь вы с %t% друзья! 🎉 Вы видите серии друг друга и можете дарить заморозки.' }
  };
  function notify(id, en, ru, name) {
    try { if (window.__zhNotify) __zhNotify({ id: id, go: 'friends', title: '👥 ' + f(en.t, { t: name }), titleRu: '👥 ' + f(ru.t, { t: name }), text: f(en.x, { t: name }), textRu: f(ru.x, { t: name }) }); } catch (e) {}
  }
  function collectRequests() {
    if (!me() || !C.ready()) return Promise.resolve();
    var u = me().uid;
    return F.getDocs(F.collection(db, 'requests', u, 'in')).then(function (qs) {
      var list = [], seen = jget('zh-fr-seen'), fresh = [];
      qs.forEach(function (d) { var x = d.data() || {}; list.push({ id: d.id, name: String(x.name || '?').slice(0, 60), t: x.t || 0 }); });
      list.forEach(function (r) { var k = r.id + ':' + r.t; if (!seen[k]) { seen[k] = 1; fresh.push(r); notify('fr' + r.id + r.t, NOTE.en, NOTE.ru, r.name); } });
      jset('zh-fr-seen', seen); REQS = list; paintBadge();
      if (fresh.length) say2(f(t2('fr_req_new'), { t: fresh.map(function (r) { return r.name; }).join(', ') }));
    }).catch(function (e) { console.warn('requests', e); });
  }
  /* requests I sent: tell me when they were accepted */
  function checkSent() {
    var sent = jget('zh-fr-sent'); if (!me() || !C.ready() || !Object.keys(sent).length) return;
    F.getDocs(F.collection(db, 'friends', me().uid, 'list')).then(function (qs) {
      var changed = false;
      qs.forEach(function (d) { if (sent[d.id]) { var n = sent[d.id].name; delete sent[d.id]; changed = true; notify('fa' + d.id, NOTE.aen, NOTE.aru, n); say2(f(t2('fr_added'), { t: n })); } });
      if (changed) { jset('zh-fr-sent', sent); if (current === 'friends') page(); }
    }).catch(function () {});
  }
  function accept(r, btns) {
    btns.forEach(function (b) { b.disabled = true; });
    var u = me().uid, t = Date.now();
    /* first my place in their list (allowed because their request exists), then mine, then the request goes */
    F.setDoc(F.doc(db, 'friends', r.id, 'list', u), { name: nm(), since: t })
      .then(function () { return F.setDoc(F.doc(db, 'friends', u, 'list', r.id), { name: r.name, since: t }); })
      .then(function () { return F.deleteDoc(F.doc(db, 'requests', u, 'in', r.id)).catch(function () {}); })
      .then(function () { say2(f(t2('fr_added'), { t: r.name })); REQS = REQS.filter(function (x) { return x.id !== r.id; }); paintBadge(); if (current === 'friends') page(); },
        function (e) { console.warn('accept', e); btns.forEach(function (b) { b.disabled = false; }); say2(t2('fr_fail')); });
  }
  function decline(r, btns) {
    btns.forEach(function (b) { b.disabled = true; });
    F.deleteDoc(F.doc(db, 'requests', me().uid, 'in', r.id))
      .then(function () { say2(t2('fr_declined')); REQS = REQS.filter(function (x) { return x.id !== r.id; }); paintBadge(); page(); },
        function () { btns.forEach(function (b) { b.disabled = false; }); say2(t2('fr_fail')); });
  }
  function cancelSent(id) {
    var sent = jget('zh-fr-sent');
    F.deleteDoc(F.doc(db, 'requests', id, 'in', me().uid)).then(function () { delete sent[id]; jset('zh-fr-sent', sent); page(); }, function () { say2(t2('fr_fail')); });
  }

  /* ---------- adding friends ---------- */
  (function () {   /* an invite link was opened: remember the code, clean the address bar */
    var m = location.search.match(/[?&]invite=([A-Za-z0-9]{8})/);
    if (m) { try { localStorage.setItem('zh-invite', m[1].toUpperCase()); history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }
  })();
  function handleInvite() {
    var code = null; try { code = localStorage.getItem('zh-invite'); } catch (e) {}
    if (!code) return;
    if (!me()) { if (window.__zhAuthKnown && __zhAuthKnown()) say2(t2('fr_invite_sign')); return; }
    if (!C.ready()) return;
    try { localStorage.removeItem('zh-invite'); } catch (e) {}
    addByCode(code);
  }
  function addByCode(code) {
    code = String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length !== 8) { say2(t2('fr_bad')); return; }
    F.getDoc(F.doc(db, 'codes', code)).then(function (ds) {
      if (!ds.exists()) { say2(t2('fr_bad')); return; }
      var x = ds.data(); if (x.uid === me().uid) { say2(t2('fr_self')); return; }
      return F.getDoc(F.doc(db, 'friends', me().uid, 'list', x.uid)).then(function (fs) {
        if (fs.exists()) { say2(f(t2('fr_already'), { t: x.name })); return; }
        var theirs = REQS.filter(function (r) { return r.id === x.uid; })[0];
        if (theirs) { accept(theirs, []); return; }   /* they already asked me: just accept */
        if (jget('zh-fr-sent')[x.uid]) { say2(f(t2('fr_sent_already'), { t: x.name })); return; }
        askAdd(x, code);
      });
    }).catch(function (e) { console.warn('friend', e); say2(t2('fr_fail')); });
  }
  function askAdd(x, code) {
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'); sh.appendChild(inn);
    if (window.zhPanda) { var b = mk('div'); b.innerHTML = zhPanda.svg({ mood: 'party' }); inn.appendChild(b.firstChild); }
    inn.append(mk('h3', '', f(t2('fr_ask'), { t: x.name })), mk('p', '', f(t2('fr_ask_d'), { t: x.name })));
    var yes = mk('button', 'start', t2('fr_yes')), no = mk('button', 'start ghost', t2('fr_no')), btns = mk('div', 'btns'); btns.append(yes, no); inn.appendChild(btns);
    no.addEventListener('click', function () { sh.remove(); });
    yes.addEventListener('click', function () {
      yes.disabled = true;
      ensureCode().then(function () {
        return F.setDoc(F.doc(db, 'requests', x.uid, 'in', me().uid), { name: nm(), code: code, t: Date.now() });
      }).then(function () {
        var sent = jget('zh-fr-sent'); sent[x.uid] = { name: String(x.name || '?').slice(0, 60), t: Date.now() }; jset('zh-fr-sent', sent);
        try { if (window.__zhPush) __zhPush.friend(x.uid, code); } catch (e) {}   /* a notification on their phone (push.js) */
        sh.remove(); say2(f(t2('fr_sent'), { t: x.name })); if (current === 'friends') page();
      },
        function (e) { console.warn('add friend', e); yes.disabled = false; say2(t2('fr_fail')); });
    });
    document.body.appendChild(sh);
  }
  function removeFriend(fid, name) {
    if (!confirm(f(t2('fr_rm'), { t: name }))) return;
    var u = me().uid;
    Promise.all([F.deleteDoc(F.doc(db, 'friends', u, 'list', fid)), F.deleteDoc(F.doc(db, 'friends', fid, 'list', u)).catch(function () {})])
      .then(function () { page(); }, function () { say2(t2('fr_fail')); });
  }
  function share() {
    ensureCode().then(function (c) {
      var url = location.origin + location.pathname + '?invite=' + c, text = t2('fr_msg');
      if (navigator.share) navigator.share({ title: 'Chinese Unlocked', text: text, url: url }).catch(function () {});
      else copy(text + ' ' + url);
    }, function () { say2(t2('fr_fail')); });
  }
  function copy(t) {
    var done = function () { say2(t2('fr_copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { prompt('', t); });
    else prompt('', t);
  }

  /* ---------- the Friends page ---------- */
  var css = document.createElement('style');
  css.textContent = '.frcode{font-family:ui-monospace,Menlo,monospace;font-size:30px;font-weight:800;letter-spacing:.12em;text-align:center;margin:8px 0 4px;color:var(--seal)}' +
    '.frbtns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.frbtns button,.fradd button{padding:12px 8px;border-radius:14px;border:1px solid var(--line);background:var(--surface);font:inherit;font-weight:600;color:var(--ink);cursor:pointer}' +
    '.frbtns button:first-child,.fradd button{background:var(--seal);color:#fff;border-color:var(--seal)}' +
    '.fradd{display:flex;gap:8px;margin-top:8px}.fradd input{flex:1;min-width:0;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;text-transform:uppercase}' +
    '.frrow{display:flex;align-items:center;gap:12px;padding:12px 14px;margin-bottom:10px;background:var(--surface);border:1px solid var(--line);border-radius:18px}' +
    '.frav{width:46px;height:46px;flex:none;border-radius:50%;background:color-mix(in srgb,var(--seal) 14%,var(--surface));display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;color:var(--seal)}' +
    '.frtx{flex:1;min-width:0}.frtx b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.frtx small{color:var(--muted);font-size:13px}.frrow button{width:42px;height:42px;flex:none;border-radius:12px;border:1px solid var(--line);background:var(--bg);font-size:18px;cursor:pointer}' +
    '#drawer .dr-item[data-go="friends"] svg{fill:none}' +
    '.frreq{flex-wrap:wrap;border:2px solid var(--seal)}.frans{display:flex;gap:8px;flex-basis:100%}.frrow .frans button{flex:1;width:auto;height:auto;padding:10px;font:inherit;font-weight:700;font-size:15px;color:var(--ink)}' +
    '.frrow .frans .frok{background:var(--seal);color:#fff;border-color:var(--seal)}' +
    '.frbadge{display:inline-block;min-width:20px;height:20px;padding:0 6px;margin-left:8px;border-radius:10px;background:var(--seal);color:#fff;font-size:12px;font-weight:800;line-height:20px;text-align:center;vertical-align:middle}';
  document.head.appendChild(css);
  var el = mk('div', 'frwrap'); el.hidden = true; document.getElementById('page').appendChild(el);
  function page() {
    el.textContent = '';
    if (!me()) {
      var c0 = mk('div', 'tcard'); c0.append(mk('span', 'tem', '👥'), mk('h3', 'sec', t2('fr_ttl')), mk('div', 'bub', t2('fr_sign')));
      var sb = mk('button', 'start', t2('fr_signbtn')); sb.addEventListener('click', function () { if (window.__zhSignIn) __zhSignIn(); });
      el.append(c0, sb); return;
    }
    var c = mk('div', 'tcard'), code = mk('div', 'frcode', '········');
    c.append(mk('span', 'tem', '👥'), mk('h3', 'sec', t2('fr_code')), code);
    var bt = mk('div', 'frbtns'), b1 = mk('button', '', t2('fr_share')), b2 = mk('button', '', t2('fr_copy'));
    b1.addEventListener('click', share); b2.addEventListener('click', function () { if (myCode) copy(myCode); }); bt.append(b1, b2); c.appendChild(bt);
    el.appendChild(c);
    ensureCode().then(function (cd) { code.textContent = cd; }, function () { code.textContent = '—'; });
    var a = mk('div', 'tcard'); a.appendChild(mk('h3', 'sec', t2('fr_add')));
    var row = mk('div', 'fradd'), inp = document.createElement('input'), ab = mk('button', '', t2('fr_add_btn'));
    inp.placeholder = t2('fr_add_ph'); inp.maxLength = 12; inp.autocomplete = 'off'; inp.setAttribute('autocapitalize', 'characters');
    ab.addEventListener('click', function () { addByCode(inp.value); }); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') addByCode(inp.value); });
    row.append(inp, ab); a.appendChild(row); el.appendChild(a);
    var rq = mk('div'); el.insertBefore(rq, c);   /* requests for me: at the very top */
    function paintReqs() {
      rq.textContent = ''; if (!REQS.length) return;
      rq.appendChild(mk('h3', 'shh', f(t2('fr_reqs'), { n: REQS.length })));
      REQS.forEach(function (r) {
        var row = mk('div', 'frrow frreq'), tx = mk('div', 'frtx'); tx.append(mk('b', '', r.name), mk('small', '', t2('fr_req_d')));
        var ok = mk('button', 'frok', t2('fr_accept')), no = mk('button', 'frno', t2('fr_decline'));
        ok.addEventListener('click', function () { accept(r, [ok, no]); }); no.addEventListener('click', function () { decline(r, [ok, no]); });
        row.append(mk('div', 'frav', r.name.charAt(0).toUpperCase()), tx); var bb = mk('div', 'frans'); bb.append(ok, no); row.appendChild(bb); rq.appendChild(row);
      });
    }
    paintReqs(); collectRequests().then(function () { if (rq.isConnected) paintReqs(); });
    var sent = jget('zh-fr-sent'), wt = mk('div');
    var h = mk('h3', 'shh', f(t2('fr_list'), { n: '…' })), list = mk('div', 'frlist'); list.appendChild(mk('p', 'kv', t2('fr_load'))); el.append(h, list, wt);
    function paintWaiting(friendIds) {
      wt.textContent = ''; var changed = false;
      Object.keys(sent).forEach(function (id) { if (friendIds.indexOf(id) >= 0) { var n = sent[id].name; delete sent[id]; changed = true; notify('fa' + id, NOTE.aen, NOTE.aru, n); say2(f(t2('fr_added'), { t: n })); } });
      if (changed) jset('zh-fr-sent', sent);
      var ids = Object.keys(sent); if (!ids.length) return;
      wt.appendChild(mk('h3', 'shh', f(t2('fr_waiting'), { n: ids.length })));
      ids.forEach(function (id) {
        var x = sent[id], row = mk('div', 'frrow'), tx = mk('div', 'frtx'); tx.append(mk('b', '', x.name), mk('small', '', '⏳ ' + t2('fr_wait_d')));
        var cx = mk('button', '', '✕'); cx.title = t2('fr_cancel'); cx.setAttribute('aria-label', t2('fr_cancel')); cx.addEventListener('click', function () { cancelSent(id); });
        row.append(mk('div', 'frav', String(x.name).charAt(0).toUpperCase()), tx, cx); wt.appendChild(row);
      });
    }
    F.getDocs(F.collection(db, 'friends', me().uid, 'list')).then(function (qs) {
      var fr = []; qs.forEach(function (d) { fr.push({ id: d.id, d: d.data() || {} }); });
      h.textContent = f(t2('fr_list'), { n: fr.length }); list.textContent = '';
      paintWaiting(fr.map(function (x) { return x.id; }));
      if (!fr.length) { list.appendChild(mk('p', 'kv', t2('fr_none'))); return; }
      fr.sort(function (x, y) { return (x.d.since || 0) - (y.d.since || 0); });
      fr.forEach(function (x) {
        var r = mk('div', 'frrow'), name = x.d.name || '?', av = mk('div', 'frav', name.charAt(0).toUpperCase()), tx = mk('div', 'frtx'), info = mk('small', '', '…');
        tx.append(mk('b', '', name), info);
        var g = mk('button', '', '🎁'), rm = mk('button', '', '✕'); g.title = t2('fr_gift'); rm.title = t2('fr_remove');
        g.addEventListener('click', function () { if (window.zhShop) zhShop.giftTo(x.id, g); });
        rm.addEventListener('click', function () { removeFriend(x.id, name); });
        r.append(av, tx, g, rm); list.appendChild(r);
        F.getDoc(F.doc(db, 'pub', x.id)).then(function (ps) {
          if (!ps.exists()) { info.textContent = ''; return; }
          var p = ps.data(); info.textContent = 'HSK ' + (p.level || 1) + ' · 🔥 ' + (p.streak || 0) + ' · ' + (p.day === today() ? t2('fr_today') : t2('fr_notyet'));
        }).catch(function () { info.textContent = ''; });
      });
    }).catch(function (e) { console.warn('friends', e); list.textContent = ''; list.appendChild(mk('p', 'kv', t2('fr_fail'))); });
  }

  /* drawer entry (next to Practice) */
  var di = document.querySelector('#drawer .dr-item[data-go="friends"] span');
  function paintDr() { if (di) di.textContent = t2('dr_friends'); paintBadge(); }
  function paintBadge() {   /* how many requests wait for me, next to "Friends" in the side menu */
    if (!di) return; var b = di.parentNode.querySelector('.frbadge');
    if (!REQS.length) { if (b) b.remove(); return; }
    if (!b) { b = mk('span', 'frbadge'); di.parentNode.insertBefore(b, di.nextSibling); } b.textContent = String(REQS.length);
  }
  paintDr();
  var _al2 = applyLang; applyLang = function () { _al2.apply(this, arguments); paintDr(); if (current === 'friends') { document.getElementById('title').textContent = t2('fr_ttl'); page(); } };
  var _showFr = show;
  show = function (v) {
    var on = v === 'friends';
    _showFr(v); el.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('fr_ttl'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; window.scrollTo(0, 0); page(); }
  };
  document.addEventListener('click', function (e) { if (e.target === back && current === 'friends') { e.stopImmediatePropagation(); show(null); window.scrollTo(0, 0); } }, true);

  /* background work once signed in and synced */
  var begun = false;
  setInterval(function () {
    if (!me() || !C.ready()) { begun = false; if (!me()) { myCode = null; lastPub = ''; REQS = []; } return; }
    if (!begun) { begun = true; ensureCode().then(syncPub).catch(function (e) { console.warn('code', e); }); collectGifts(); collectGrants(); collectRequests(); checkSent(); handleInvite(); if (current === 'friends') page(); }
    else syncPub();
  }, 3000);
  /* gifts, stars from the owner, requests: right after the start, then every 15 minutes while the app is on screen (each look costs database reads) */
  var looked = Date.now();
  function lookAgain() { if (document.hidden || !begun || Date.now() - looked < 15 * 60e3) return; looked = Date.now(); collectRequests(); checkSent(); collectGrants(); collectGifts(); }
  setInterval(lookAgain, 60e3);
  document.addEventListener('visibilitychange', lookAgain);
  setTimeout(handleInvite, 9000);   /* not signed in: remind about the invite */
})();
