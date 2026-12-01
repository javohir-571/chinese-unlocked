/* ===== Friends 👥 (needs Google sign-in) =====
   Every signed-in learner gets a friend code (8 letters/digits) and an invite link (…/?invite=CODE). No emails are shown or typed.
   Firestore:
     codes/{code}              { uid, name }                       look up a code (only by knowing it)
     pub/{uid}                 { name, level, streak, day, code }  what friends see (only people who are your friends can read it)
     friends/{uid}/list/{fid}  { name, since, code? }              your friends list (adding works both ways, using the inviter's code)
     gifts/{uid}/in/{id}       { from, fromName, item, t }         a streak freeze from a friend, deleted when collected
   The rules (firestore.rules) and their tests (tests/rules.test.mjs) check all of this. */
(function () {
  var C = window.__zhCloud; if (!C) return;
  var F = C.F, db = C.db;
  S2('dr_friends', 'Friends', 'Друзья');
  S2('fr_ttl', 'Friends', 'Друзья');
  S2('fr_sign', 'Sign in with Google to add friends, see their streaks and send them gifts.', 'Войдите через Google, чтобы добавлять друзей, видеть их серии и отправлять подарки.');
  S2('fr_signbtn', 'Sign in with Google', 'Войти через Google');
  S2('fr_code', 'Your friend code', 'Ваш код друга');
  S2('fr_code_d', 'Share your invite link or code. When your friend opens it, you become friends.', 'Поделитесь ссылкой-приглашением или кодом. Когда друг его откроет, вы станете друзьями.');
  S2('fr_share', '📤 Share invite link', '📤 Поделиться ссылкой');
  S2('fr_copy', '📋 Copy code', '📋 Скопировать код');
  S2('fr_copied', 'Copied!', 'Скопировано!');
  S2('fr_msg', 'Let’s learn Chinese together on Chinese Unlocked! Open this link to become my friend:', 'Давай учить китайский вместе в Chinese Unlocked! Открой ссылку, чтобы стать моим другом:');
  S2('fr_add', 'Add a friend by code', 'Добавить друга по коду');
  S2('fr_add_ph', 'Friend code, e.g. K7M2QP9X', 'Код друга, напр. K7M2QP9X');
  S2('fr_add_btn', 'Add', 'Добавить');
  S2('fr_list', 'Your friends (%n%)', 'Ваши друзья (%n%)');
  S2('fr_none', 'No friends yet. Share your invite link!', 'Друзей пока нет. Поделитесь ссылкой-приглашением!');
  S2('fr_load', 'Loading…', 'Загрузка…');
  S2('fr_fail', 'Could not load. Check your connection.', 'Не удалось загрузить. Проверьте соединение.');
  S2('fr_bad', 'No one has this code. Check it and try again.', 'Такого кода нет. Проверьте и попробуйте снова.');
  S2('fr_self', 'This is your own code.', 'Это ваш собственный код.');
  S2('fr_already', '%t% is already your friend.', '%t% уже ваш друг.');
  S2('fr_ask', 'Add %t% as a friend?', 'Добавить %t% в друзья?');
  S2('fr_ask_d', 'You will see each other’s name, level and streak, and can send each other streak freezes.', 'Вы будете видеть имя, уровень и серию друг друга и сможете дарить друг другу заморозки серии.');
  S2('fr_yes', 'Add friend', 'Добавить в друзья');
  S2('fr_no', 'Not now', 'Не сейчас');
  S2('fr_added', '%t% is now your friend! 🎉', '%t% теперь ваш друг! 🎉');
  S2('fr_invite_sign', 'Sign in to accept your friend’s invite.', 'Войдите, чтобы принять приглашение друга.');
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
  function pubData() { return { name: nm(), level: C.level() || 1, streak: C.streak() || 0, day: (window.__zh && __zh.streakNow().reached) ? today() : '', code: myCode }; }
  function ensureCode() {
    if (myCode) return Promise.resolve(myCode);
    var u = me(); if (!u) return Promise.reject(new Error('signed out'));
    return F.getDoc(F.doc(db, 'pub', u.uid)).then(function (ds) {
      var d = ds.exists() ? ds.data() : null; if (d && d.code) { myCode = d.code; return myCode; }
      return make(0);
    });
    function make(tries) {
      var c = newCode();
      return F.setDoc(F.doc(db, 'codes', c), { uid: u.uid, name: nm() }).then(function () {
        myCode = c; var pd = pubData(); return F.setDoc(F.doc(db, 'pub', u.uid), pd).then(function () { lastPub = JSON.stringify(pd); return c; });
      }, function (e) { if (tries < 4) return make(tries + 1); throw e; });
    }
  }
  function syncPub() {
    if (!me() || !C.ready() || !myCode) return;
    var d = pubData(), s = JSON.stringify(d); if (s === lastPub) return;
    F.setDoc(F.doc(db, 'pub', me().uid), d).then(function () { lastPub = s; }).catch(function (e) { console.warn('pub', e); });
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
        askAdd(x, code);
      });
    }).catch(function (e) { console.warn('friend', e); say2(t2('fr_fail')); });
  }
  function askAdd(x, code) {
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'); sh.appendChild(inn);
    if (window.zhPanda) { var b = mk('div'); b.innerHTML = zhPanda.svg({ mood: 'party' }); inn.appendChild(b.firstChild); }
    inn.append(mk('h3', '', f(t2('fr_ask'), { t: x.name })), mk('p', '', t2('fr_ask_d')));
    var yes = mk('button', 'start', t2('fr_yes')), no = mk('button', 'start ghost', t2('fr_no')), btns = mk('div', 'btns'); btns.append(yes, no); inn.appendChild(btns);
    no.addEventListener('click', function () { sh.remove(); });
    yes.addEventListener('click', function () {
      yes.disabled = true;
      ensureCode().then(function () {
        var t = Date.now(), u = me().uid;
        return Promise.all([
          F.setDoc(F.doc(db, 'friends', u, 'list', x.uid), { name: String(x.name || '?').slice(0, 60), since: t }),
          F.setDoc(F.doc(db, 'friends', x.uid, 'list', u), { name: nm(), since: t, code: code })
        ]);
      }).then(function () { sh.remove(); say2(f(t2('fr_added'), { t: x.name })); if (current === 'friends') page(); },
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
    '#drawer .dr-item[data-go="friends"] svg{fill:none}';
  document.head.appendChild(css);
  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  function page() {
    el.textContent = '';
    if (!me()) {
      var c0 = mk('div', 'tcard'); c0.append(mk('span', 'tem', '👥'), mk('h3', 'sec', t2('fr_ttl')), mk('div', 'bub', t2('fr_sign')));
      var sb = mk('button', 'start', t2('fr_signbtn')); sb.addEventListener('click', function () { if (window.__zhSignIn) __zhSignIn(); });
      el.append(c0, sb); return;
    }
    var c = mk('div', 'tcard'), code = mk('div', 'frcode', '········');
    c.append(mk('span', 'tem', '👥'), mk('h3', 'sec', t2('fr_code')), code, mk('div', 'bub', t2('fr_code_d')));
    var bt = mk('div', 'frbtns'), b1 = mk('button', '', t2('fr_share')), b2 = mk('button', '', t2('fr_copy'));
    b1.addEventListener('click', share); b2.addEventListener('click', function () { if (myCode) copy(myCode); }); bt.append(b1, b2); c.appendChild(bt);
    el.appendChild(c);
    ensureCode().then(function (cd) { code.textContent = cd; }, function () { code.textContent = '—'; });
    var a = mk('div', 'tcard'); a.appendChild(mk('h3', 'sec', t2('fr_add')));
    var row = mk('div', 'fradd'), inp = document.createElement('input'), ab = mk('button', '', t2('fr_add_btn'));
    inp.placeholder = t2('fr_add_ph'); inp.maxLength = 12; inp.autocomplete = 'off'; inp.setAttribute('autocapitalize', 'characters');
    ab.addEventListener('click', function () { addByCode(inp.value); }); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') addByCode(inp.value); });
    row.append(inp, ab); a.appendChild(row); el.appendChild(a);
    var h = mk('h3', 'shh', f(t2('fr_list'), { n: '…' })), list = mk('div'); list.appendChild(mk('p', 'kv', t2('fr_load'))); el.append(h, list);
    F.getDocs(F.collection(db, 'friends', me().uid, 'list')).then(function (qs) {
      var fr = []; qs.forEach(function (d) { fr.push({ id: d.id, d: d.data() || {} }); });
      h.textContent = f(t2('fr_list'), { n: fr.length }); list.textContent = '';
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
  function paintDr() { if (di) di.textContent = t2('dr_friends'); }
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
    if (!me() || !C.ready()) { begun = false; return; }
    if (!begun) { begun = true; ensureCode().then(syncPub).catch(function (e) { console.warn('code', e); }); collectGifts(); handleInvite(); if (current === 'friends') page(); }
    else syncPub();
  }, 3000);
  setInterval(collectGifts, 10 * 60e3);
  setTimeout(handleInvite, 9000);   /* not signed in: remind about the invite */
})();
