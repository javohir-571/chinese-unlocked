/* ===== cloud: Google sign-in + online progress (Firebase). Does nothing until FIREBASE_CONFIG is filled in. ===== */
(function () {
  var CFG = window.FIREBASE_CONFIG, F = window.__fb;
  if (!CFG || !F) return;

  var ST = zhStore;   /* saving on the device and merging two copies: main/00-store.js (also has the list of synced keys) */

  Object.assign(STR.en, {
    cl_in: 'Sign in with Google',
    cl_out: 'Sign out',
    cl_as: 'Signed in as {n}', cl_chk: 'Checking sign-in…',
    cl_err: 'Sign-in did not work. Please try again.',
    cl_dom: 'This website is not yet allowed for sign-in. The site owner needs to add it in Firebase.',
    cl_off: 'Could not reach the online storage. Your progress is still saved on this device.',
    pv_title: 'Privacy',
    pv_intro: 'When you sign in with Google, this app stores in its online database:',
    pv_l1: 'your name and email',
    pv_l2: 'your status in the app (student or admin)',
    pv_l3: 'your current level and streak',
    pv_l4: 'the time you were last active',
    pv_l5: 'a copy of your progress (learned words, passed levels, notes, settings)',
    pv_l6: 'your learning statistics (lessons finished, time spent in the app, words learned, achievements, stars, exam results)',
    pv_who: 'Only you can see your progress copy and notes. The app owner and admins can see the rest of this list (not your notes); only the owner can change your status. It is not sold or shared with anyone else. Google handles the sign-in, and the app never sees your Google password. If you add friends, they see your name, level, streak and whether you studied today (nothing else). Gifts wait in the database only until your friend collects them.',
    ad_num: '#', ad_export: 'Download Excel table', ad_ann: 'Announcements', ad_ann_new: 'New announcement', ad_ann_title: 'Title', ad_ann_text: 'Message',
    ad_ann_ru: 'Russian version (optional)', ad_ann_save: 'Publish', ad_ann_upd: 'Save changes', ad_ann_edit: 'Edit', ad_ann_del: 'Delete',
    ad_ann_delq: 'Delete this announcement for everyone?', ad_ann_empty: 'No announcements yet.', ad_ann_need: 'Please write a message.', ad_ann_edited: 'edited',
    ad_hh: ' h', ad_mm: ' min', ad_level_now: 'Current level', ad_d_joined: 'Joined', ad_d_overall: 'Overall', ad_d_bylevel: 'By level',
    ad_d_lessons: 'Lessons completed', ad_d_lp: 'Progress through lessons', ad_d_tests: 'Topic tests (average best score)', ad_d_words: 'Words learned',
    ad_d_exam: 'Final exam', ad_d_none: 'No data available', ad_d_ach: 'Achievements unlocked', ad_d_noach: 'None yet.', ad_d_time: 'Time in the app', ad_d_days: 'Days studied',
    ad_d_best: 'Best streak', ad_d_pc: 'Pronunciation answers correct', ad_d_flaw: 'Perfect topic tests', ad_d_notes: 'Notes written',
    ad_d_nostats: 'No learning statistics yet. They appear after this student opens the updated app once while signed in.',
    pv_stop: 'You can sign out at any time. If you want your data deleted, contact the app owner through the Feedback button.',
    pv_cancel: 'Cancel',
    ad_btn: 'Admin panel',
    ad_title: 'Admin panel',
    ad_name: 'Name',
    ad_email: 'Email',
    ad_search: 'Search name or email',
    ad_users: 'Users',
    ad_admins: 'Admins',
    ad_week: 'Active, 7 days',
    ad_lvl: 'Level',
    ad_streak: 'Streak', ad_stars: 'Stars', ad_starsnow: 'Stars they have now', ad_starsall: 'Stars earned in total',
    ad_last: 'Last active',
    ad_status: 'Status',
    ad_never: 'never',
    ad_now: 'just now',
    ad_m: ' min ago',
    ad_h: ' h ago',
    ad_d: ' d ago',
    ad_load: 'Loading…',
    ad_fail: 'Could not load the other users. Check your connection, and that the latest Firestore rules are published.',
    ad_you: 'you',
    ad_savefail: 'Could not save the change.',
    ad_none: 'No users found.',
    ad_refresh: 'Refresh',
    ad_close: 'Close',
    ad_note: 'Only the status can be changed here. Name, level and streak come from the users themselves.',
    ad_note2: 'Only the owner can change statuses.'
  });
  Object.assign(STR.ru, {
    cl_in: 'Войти через Google',
    cl_out: 'Выйти',
    cl_as: 'Вы вошли как {n}', cl_chk: 'Проверяем вход…',
    cl_err: 'Не удалось войти. Попробуйте ещё раз.',
    cl_dom: 'Этот сайт пока не разрешён для входа. Владельцу нужно добавить его в Firebase.',
    cl_off: 'Не удалось связаться с онлайн-хранилищем. Прогресс по-прежнему сохранён на этом устройстве.',
    pv_title: 'Конфиденциальность',
    pv_intro: 'Когда вы входите через Google, приложение хранит в своей онлайн-базе:',
    pv_l1: 'ваше имя и почту',
    pv_l2: 'ваш статус в приложении (студент или админ)',
    pv_l3: 'ваш текущий уровень и серию',
    pv_l4: 'время последней активности',
    pv_l5: 'копию вашего прогресса (выученные слова, пройденные уровни, заметки, настройки)',
    pv_l6: 'ваша статистика обучения (пройденные уроки, время в приложении, выученные слова, достижения, звёзды, результаты экзаменов)',
    pv_who: 'Копию прогресса и заметки видите только вы. Владелец и админы приложения видят остальные данные из списка (но не ваши заметки); менять ваш статус может только владелец. Их не продают и не передают другим. Вход выполняет Google, приложение не видит ваш пароль от Google. Если вы добавите друзей, они видят ваше имя, уровень, серию и занимались ли вы сегодня (больше ничего). Подарки хранятся в базе, только пока друг их не получит.',
    ad_num: '№', ad_export: 'Скачать таблицу Excel', ad_ann: 'Объявления', ad_ann_new: 'Новое объявление', ad_ann_title: 'Заголовок', ad_ann_text: 'Сообщение',
    ad_ann_ru: 'Русская версия (по желанию)', ad_ann_save: 'Опубликовать', ad_ann_upd: 'Сохранить', ad_ann_edit: 'Изменить', ad_ann_del: 'Удалить',
    ad_ann_delq: 'Удалить это объявление для всех?', ad_ann_empty: 'Объявлений пока нет.', ad_ann_need: 'Напишите сообщение.', ad_ann_edited: 'изменено',
    ad_hh: ' ч', ad_mm: ' мин', ad_level_now: 'Текущий уровень', ad_d_joined: 'Дата регистрации', ad_d_overall: 'Всего', ad_d_bylevel: 'По уровням',
    ad_d_lessons: 'Пройдено уроков', ad_d_lp: 'Прогресс по урокам', ad_d_tests: 'Тесты по темам (средний лучший результат)', ad_d_words: 'Выучено слов',
    ad_d_exam: 'Итоговый экзамен', ad_d_none: 'Нет данных', ad_d_ach: 'Полученные достижения', ad_d_noach: 'Пока нет.', ad_d_time: 'Время в приложении', ad_d_days: 'Дней занятий',
    ad_d_best: 'Лучшая серия', ad_d_pc: 'Верных ответов в произношении', ad_d_flaw: 'Тестов без ошибок', ad_d_notes: 'Написано заметок',
    ad_d_nostats: 'Статистики пока нет. Она появится, когда этот ученик один раз откроет обновлённое приложение, войдя в аккаунт.',
    pv_stop: 'Вы можете выйти в любой момент. Если хотите удалить свои данные, напишите владельцу через кнопку «Обратная связь».',
    pv_cancel: 'Отмена',
    ad_btn: 'Панель админа',
    ad_title: 'Панель админа',
    ad_name: 'Имя',
    ad_email: 'Почта',
    ad_search: 'Поиск по имени или почте',
    ad_users: 'Пользователи',
    ad_admins: 'Админы',
    ad_week: 'Активны за 7 дней',
    ad_lvl: 'Уровень',
    ad_streak: 'Серия', ad_stars: 'Звёзды', ad_starsnow: 'Звёзд сейчас', ad_starsall: 'Всего заработано звёзд',
    ad_last: 'Последняя активность',
    ad_status: 'Статус',
    ad_never: 'никогда',
    ad_now: 'только что',
    ad_m: ' мин назад',
    ad_h: ' ч назад',
    ad_d: ' дн назад',
    ad_load: 'Загрузка…',
    ad_fail: 'Не удалось загрузить остальных пользователей. Проверьте соединение и что опубликованы последние правила Firestore.',
    ad_you: 'вы',
    ad_savefail: 'Не удалось сохранить изменение.',
    ad_none: 'Пользователи не найдены.',
    ad_refresh: 'Обновить',
    ad_close: 'Закрыть',
    ad_note: 'Здесь можно менять только статус. Имя, уровень и серия приходят от самих пользователей.',
    ad_note2: 'Статусы может менять только владелец.'
  });

  var app = F.initializeApp(CFG), auth = F.getAuth(app);
  var db = F.initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
  var reloading = false, user = null, cloudStatus = 'student', ready = false, offline = false, authKnown = false;

  /* ---------- helpers ---------- */
  var getLS = ST.get, setLS = ST.set, parse = ST.parse;
  function myLevel() {
    var m = 1;
    try {
      if (PROG && PROG.intro) {
        for (var k = 2; k <= 6; k++) {
          if (PASSED[k - 1] || (((PROG.exam || {})[k - 1]) || 0) >= 0.8) m = k; else break;
        }
      }
    } catch (e) {}
    return m;
  }
  /* a learner's streak as it is today: the saved number, or 0 if they have not studied since the day before yesterday */
  function liveStreak(x) {
    var n = +x.streak || 0, Z = window.__zh; if (!n || !Z) return n;
    var y = Z.dkey(Z.addD(new Date(), -1)), sd = x.stats && x.stats.sd;
    if (typeof sd === 'string') return sd && sd >= y ? n : 0;
    var la = x.lastActive && x.lastActive.toMillis ? x.lastActive.toMillis() : 0;   /* older copies of the app: judge by the last visit */
    return la ? (Z.dkey(new Date(la)) >= y ? n : 0) : n;
  }
  function myStreak() { try { return window.__zh.streakNow().n || 0; } catch (e) { return 0; } }
  function myName() {
    var p = parse(getLS('zh-profile'));
    return (p && p.name) || (user && user.displayName) || '';
  }

  /* ---------- status (student / admin) ---------- */
  function applyStatus(status) {
    cloudStatus = (status === 'admin' || status === 'owner') ? status : 'student';
    CLOUD_ROLE = cloudStatus;
    if (cloudStatus === 'student') {
      ADM_OK = false; ROLE = 'admin'; setLS('zh-cloud-adm', '0');
    } else {
      /* owner / admin: keep the saved student-trial choice (ROLE) as it is */
      ADM_OK = true; setLS('zh-cloud-adm', '1');
    }
    sv2();
    try { paintRole(); paintLevels(); } catch (e) {}
  }

  /* ---------- online storage ----------
     progress/{uid} = { data: text with a copy of every synced key, updated }: the same form as always, so older copies of the app
     can read and write it too. It is read and saved with plain requests (REST) because they can say "save only if nobody saved
     since I last looked" (updateTime). If somebody did, the online copy is read, merged and only then saved, so one device never
     wipes out what another one saved, and nothing old waits in a queue while offline.
     users/{uid} = the summary for the admin list. */
  var DOCS = (F.restHost || 'https://firestore.googleapis.com') + '/v1/projects/' + CFG.projectId + '/databases/(default)/documents';
  var MAX_BYTES = 1000000;   /* a Firestore document holds 1 MiB */
  function bytes(s) { try { return new TextEncoder().encode(s).length; } catch (e) { return s.length * 3; } }
  function rest(u, path, body, leavingNow) {
    function go(fresh) {
      return u.getIdToken(!!fresh).then(function (tok) {
        var o = { method: body ? 'POST' : 'GET', cache: 'no-store', headers: { Authorization: 'Bearer ' + tok } }, ctl = window.AbortController ? new AbortController() : null, t = null;
        if (body) { o.headers['Content-Type'] = 'application/json'; o.body = body; if (leavingNow && bytes(body) < 60000) o.keepalive = true; }   /* finishes even when the app is being closed */
        if (ctl) { o.signal = ctl.signal; t = setTimeout(function () { ctl.abort(); }, 25000); }
        return fetch(DOCS + path, o).then(function (r) {
          return r.text().then(function (x) {
            clearTimeout(t); var j = parse(x) || {}; if (r.ok) return j;
            var er = (Array.isArray(j) ? j[0] : j).error || {}, e = new Error(er.message || 'http ' + r.status); e.http = r.status; e.status = er.status || ''; throw e;
          });
        }).catch(function (e) { clearTimeout(t); throw e; });
      });
    }
    return go(false).catch(function (e) { if (e.http === 401) return go(true); throw e; });
  }
  /* the online copy: {data: {key: object} or null when there is none, ut: when it was last saved or null} */
  function readCloud(u) {
    return rest(u, '/progress/' + u.uid).then(function (d) {
      var t = d.fields && d.fields.data && d.fields.data.stringValue, o = null;
      if (t) { o = ST.unpack(t); if (!o) throw new Error('online copy unreadable'); }   /* never save over something we cannot read */
      return { data: o, ut: d.updateTime || null };
    }, function (e) { if (e.http === 404) return { data: null, ut: null }; throw e; });
  }
  function commit(u, text, ut, leavingNow) {
    var name = 'projects/' + CFG.projectId + '/databases/(default)/documents/progress/' + u.uid;
    return rest(u, ':commit', JSON.stringify({ writes: [{
      update: { name: name, fields: { data: { stringValue: text } } },
      updateTransforms: [{ fieldPath: 'updated', setToServerValue: 'REQUEST_TIME' }],
      currentDocument: ut ? { updateTime: ut } : { exists: false }
    }] }), leavingNow).then(function (j) { return (j.writeResults && j.writeResults[0] && j.writeResults[0].updateTime) || null; });
  }
  function changedMeanwhile(e) { return /FAILED_PRECONDITION|ALREADY_EXISTS|NOT_FOUND|ABORTED/.test(e.status || ''); }

  /* 'zh-sync' (on the device, shared by its tabs): u = account, ut = the online copy this device's data already contains,
     b = the settings both agreed on (see baseOf); before the first save, pf = whose settings win */
  function meta() { var m = parse(getLS('zh-sync')); return m && user && m.u === user.uid ? m : { u: user && user.uid }; }
  function setMeta(ut, data) { setLS('zh-sync', JSON.stringify({ u: user.uid, ut: ut, b: ST.baseOf(data) })); }

  var busy = null, savedKeys = null, savedSig = '', lastSave = 0, lastLook = 0, fails = 0, retryAt = 0, full = 0;
  function rawKeys() { return ST.OBJ.concat(ST.TXT).map(function (k) { return getLS(k); }); }
  function dirty() { if (!savedKeys) return true; var r = rawKeys(); return r.some(function (x, i) { return x !== savedKeys[i]; }); }
  /* what is worth saving soon: lessons, words, tests, notes, purchases, stars, a new study day... but not study seconds */
  function sig() {
    var Z = window.__zh || {}, g = parse(getLS('zh-goal')) || {}, A = Z.AS || {}, s = ['zh-prog', 'zh-learned', 'zh-passed', 'zh-tests', 'zh-shop', 'zh-stars', 'zh-profile'].map(getLS);
    try { s.push(Z.NS.list.map(function (n) { return n.id + n.upd; }).join(), Object.keys(A.got || {}).join(), JSON.stringify([A.wd, A.nd]), Z.streakNow().reached); } catch (e) {}
    s.push(Object.keys(g.h || {}).length, g.z, g.t); return s.join('|');
  }
  function saved(ut, text, keys, sg) {
    if (ut) setMeta(ut, ST.unpack(text)); savedKeys = keys; savedSig = sg; lastSave = lastLook = Date.now();
  }
  /* bring in the online copy c; returns what changed here and whether there is something to save */
  function absorb(c) {
    var L = ST.local(), C = c.data || {}, m = meta(), keep = ST.aside(user.uid), more = false;
    if (keep) L = ST.mergeAll(L, ST.unpack(JSON.stringify(keep.data)) || {}, undefined, 'a');   /* this account's data from an earlier time on this device */
    var M = ST.mergeAll(L, C, m.b, m.pf || 'a'), changed = ST.apply(M); M = ST.local();
    if (c.data) setMeta(c.ut, C);
    Object.keys(M).forEach(function (k) { if (ST.TXT.indexOf(k) >= 0 ? C[k] === undefined || (savedKeys && M[k] !== C[k] && savedKeys.indexOf(M[k]) < 0) : !ST.equal(k, M[k], C[k])) more = true; });
    if (M['zh-notes'] && (M['zh-notes'].draft || '') !== ((C['zh-notes'] || {}).draft || '')) more = true;
    lastLook = Date.now(); return { changed: changed, save: more };
  }
  /* save this device's data online. read: look at the online copy first even if nothing changed here */
  function sync(o) {
    o = o || {};
    if (!user || !ready || ST.stale()) return Promise.resolve();
    if (busy) return busy;
    var u = user, changed = [];
    function here() { if (user !== u || ST.stale()) throw new Error('account changed'); }
    function save(ut, tries) {
      var keys = rawKeys(), sg = sig(), text = ST.pack(ST.local());
      if (bytes(text) > MAX_BYTES) { var big = new Error('too big for the online copy'); big.big = true; throw big; }
      return commit(u, text, ut, o.leaving).then(function (ut2) { here(); saved(ut2, text, keys, sg); ST.dropAside(u.uid); }, function (e) {
        if (!changedMeanwhile(e) || tries >= 6) throw e;
        return new Promise(function (r) { setTimeout(r, tries ? Math.random() * 500 * tries : 0); }).then(function () { return look(tries + 1); });
      });
    }
    function look(tries) {
      return readCloud(u).then(function (c) {
        here(); var r = absorb(c); r.changed.forEach(function (k) { if (changed.indexOf(k) < 0) changed.push(k); });
        if (r.save) return save(c.ut, tries);
        savedKeys = rawKeys(); savedSig = sig(); lastSave = Date.now(); ST.dropAside(u.uid);
      });
    }
    var m = meta();
    busy = Promise.resolve().then(function () { return o.read || !m.ut ? look(0) : save(m.ut, 0); }).then(function () {
      fails = 0; retryAt = 0; full = 0; if (offline) { offline = false; paint(); }
      busy = null; if (changed.length && !o.quiet) repaint(changed);
      return changed;
    }, function (e) { busy = null; failed(e); if (changed.length && !o.quiet) repaint(changed); if (o.must) throw e; return changed; });
    return busy;
  }
  function failed(e) {
    if (!user || (e && e.seen)) return; if (e) e.seen = true;   /* the first sync reports the same problem twice */
    console.warn('cloud', e); fails++;
    if (e && (e.http === 429 || e.big)) full = retryAt = Date.now() + 15 * 60e3;   /* the database's free limit for today is used up, or the data is too big */
    else retryAt = Date.now() + Math.min(300e3, 10e3 * Math.pow(2, Math.min(fails, 6) - 1));   /* no connection: 10 s, 20 s ... 5 min */
    if (!offline) { offline = true; paint(); }
  }
  /* Saving online costs one database write, and the free limit is shared by all learners, so:
     something reached (a bite, a word, a note, a purchase): within a minute; only study time: every 5 minutes; and when the app is left. */
  var SOON = 60e3, LATER = 300e3;
  function tick() {
    if (!user || reloading) return; var now = Date.now();
    if (now < retryAt) return;
    if (!ready) { begin(); return; }
    if (fails) { sync({ read: true }); return; }
    if (busy || document.hidden || !dirty()) return;
    var age = now - lastSave;
    if (age >= LATER || (age >= SOON && sig() !== savedSig)) sync().then(function () { summary(false); });
  }
  function leave() {
    if (!user || !ready || full > Date.now()) return;
    if (busy) { busy.then(function () { if (document.hidden && !busy) leave(); }); return; }   /* something may have changed since that save began */
    if (!dirty()) return;
    if (sig() !== savedSig || Date.now() - lastSave >= SOON) { sync({ leaving: true }); summary(true); }
  }
  setInterval(tick, 10000);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { leave(); return; }
    if (user && ready && !busy && Date.now() - lastLook > LATER) sync({ read: true });   /* back after a while: another device may have saved */
    else tick();
  });
  window.addEventListener('pagehide', leave);
  window.addEventListener('online', function () { retryAt = 0; if (!ready) begin(); else if (offline) sync({ read: true }); });

  /* show what came from another device or tab, without a reload and without touching a lesson, note or window that is open */
  function repaint(changed) {
    try { paintLevels(); __zh.paintStreak(); if (window.zhPaintReview) zhPaintReview(); if (window.zhStarsPaint) zhStarsPaint(); } catch (e) {}
    var p = parse(getLS('zh-profile')); if (changed.indexOf('zh-profile') >= 0 && p && p.name) document.getElementById('who').textContent = p.name;
    if (!changed.some(function (k) { return k !== 'zh-act'; }) || !document.getElementById('welcome').hidden || !document.getElementById('place').hidden) return;
    var open = [].some.call(document.querySelectorAll('.ov,.btwrap,.gtw,.btsheet,.pdsheet,.gdov,#noteSheet,#certModal,#ncModal,#nmModal,#fbModal'), function (e) { return !e.hidden && e.getClientRects().length; });
    if (open || !/^(null|levels|profile|notes)$/.test(String(current))) return;
    var y = window.scrollY; try { show(current); window.scrollTo(0, y); } catch (e) {}
  }
  ST.onOther = function (k) { repaint([k]); };

  /* ---------- the summary for the admin list ---------- */
  function userRef() { return F.doc(db, 'users', user.uid); }
  var sumKey = '', sumAt = 0;
  function summaryData() {
    var d = { name: myName(), email: user.email || '', level: myLevel(), streak: myStreak() };
    try { if (window.__zhStats) d.stats = window.__zhStats(); } catch (e) {}
    /* sd = the last day the streak counts (today if studied today, else yesterday), so the admin panel can tell a streak that has since ended */
    try { var Z = window.__zh, sn = Z.streakNow(); d.stats = d.stats || {}; d.stats.sd = sn.reached ? Z.dkey(new Date()) : sn.n ? Z.dkey(Z.addD(new Date(), -1)) : ''; } catch (e) {}
    d.stats = d.stats || {}; d.stats.out = false;   /* signed in (the admin list shows "signed out" after Sign out) */
    try { var pf = loadProfile(); if (pf && pf.ob) d.stats.ob = pf.ob; } catch (e) {}   /* first-visit answers (onboard.js) */
    return d;
  }
  function keyOf(d) { var s = Object.assign({}, d.stats); delete s.secs; delete s.pc; return ST.stable([d.name, d.email, d.level, d.streak, s]); }
  function saveSummary(create) {
    var d = summaryData(), k = keyOf(d); d.lastActive = F.serverTimestamp();
    if (create) { d.status = 'student'; d.createdAt = F.serverTimestamp(); }
    var was = [sumKey, sumAt]; sumKey = k; sumAt = Date.now();
    return F.setDoc(userRef(), d, { merge: true }).catch(function (e) { sumKey = was[0]; sumAt = was[1]; throw e; });
  }
  /* also one write each time: at most every 5 minutes when something changed, every 20 minutes for the study time */
  function summary(leavingNow) {
    if (!user || !ready || offline) return; var age = Date.now() - sumAt;
    if (age >= 20 * 60e3 || (age >= (leavingNow ? SOON : LATER) && keyOf(summaryData()) !== sumKey)) saveSummary(false).catch(function (e) { console.warn('summary', e); });
  }

  /* ---------- whose data is on this device? ---------- */
  S2('ow_t', 'Is this your progress?', 'Это ваш прогресс?');
  S2('ow_d', 'This device has progress saved by %n%.', 'На этом устройстве сохранён прогресс: %n%.');
  S2('ow_d0', 'This device has progress saved from another account.', 'На этом устройстве сохранён прогресс другого аккаунта.');
  S2('ow_no', 'No, open my own', 'Нет, открыть мой');
  S2('ow_yes', 'Yes, add it to my account', 'Да, добавить в мой аккаунт');
  S2('ow_full', 'There is not enough free space on this device to switch accounts.', 'На устройстве не хватает места, чтобы сменить аккаунт.');
  var askBox = null, restored = '';   /* restored = the account that was already signed in when the page opened */
  function nameIn(o) { return String(((o && o['zh-profile']) || {}).name || '').trim(); }
  function askOwner(name) {
    return new Promise(function (done) {
      if (askBox) askBox.remove();
      var ov = askBox = mk('div', 'ov'), m = mk('div', 'mdl'); ov.id = 'ownerAsk'; ov.appendChild(m);   /* no way around it: closing it by mistake must not mix two people's data */
      var no = mk('button', 'start', t2('ow_no')), yes = mk('button', 'start ghost', t2('ow_yes'));
      yes.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line);margin-top:10px'; no.style.marginTop = '14px';
      function end(v) { ov.remove(); askBox = null; done(v); }
      no.addEventListener('click', function () { end(false); }); yes.addEventListener('click', function () { end(true); });
      var h = mk('h3', 'sec', t2('ow_t')); h.style.marginTop = '0'; m.append(h, mk('p', 'kv', name ? t2('ow_d').replace('%n%', name) : t2('ow_d0')), no, yes);
      document.body.appendChild(ov);
    });
  }
  /* before anything is saved for this account: does the data on the device belong to it? c = its online copy.
     Resolves to true when the page has to reload. */
  function settleOwner(u, c) {
    var own = ST.owner(), uid = u.uid, L = ST.local(), who = nameIn(L);
    function adopt(pf) { setLS('zh-sync', JSON.stringify({ u: uid, pf: pf })); ST.setOwner(uid); return false; }
    function swap() {   /* somebody else's: put it aside on this device (it returns when they sign in here) and open this account's own */
      var keep = ST.aside(uid), o = c.data || {};
      if (own !== '~' && !ST.putAside(own || 'old')) { say2(t2('ow_full')); throw new Error('no space to put the other account aside'); }
      if (keep) o = ST.mergeAll(ST.unpack(JSON.stringify(keep.data)) || {}, o, undefined, 'a');
      if (!o['zh-lang'] && getLS('zh-lang')) o['zh-lang'] = getLS('zh-lang'); if (!o['zh-theme'] && getLS('zh-theme')) o['zh-theme'] = getLS('zh-theme');
      ST.replace(uid, o, keep ? keep.dev : null); return true;
    }
    if (own === uid) return Promise.resolve(false);
    if (own === '~') return Promise.resolve(swap());   /* the browser was closed in the middle of a switch */
    if (own === null) {
      if (getLS('zh-cloud-adm') === null) return Promise.resolve(adopt('b'));   /* learned as a guest: it joins the account; an existing account keeps its own name and settings */
      if (restored === uid || !who || who.toLowerCase() === nameIn(c.data).toLowerCase()) return Promise.resolve(adopt('a'));   /* first start after the update */
    } else if (!who) return Promise.resolve(swap());
    return askOwner(who).then(function (mine) {
      if (user !== u || ST.owner() !== own) throw new Error('account changed');
      if (!mine) return swap();
      adopt('b'); fresh = true; return false;
    });
  }

  /* new account (first 3 days): the owner gets one phone notification (push.js). Tried on every start until the server
     confirms; the server checks the account's age and never sends twice. */
  var createdMs = 0;
  /* the learner just signed in with the button (not a page reload): the owner gets a phone notification; brand-new accounts get "new learner" instead */
  function tellSignIn() {
    var j = null; try { j = sessionStorage.getItem('zh-justin'); } catch (e) {}   /* kept over the reload that may follow the first sync */
    if (!j || !user) return; try { sessionStorage.removeItem('zh-justin'); } catch (e) {}
    try { if (Date.now() - createdMs > 10 * 60e3 && window.__zhPush) __zhPush.signin(); } catch (e) {}
  }
  function tellJoined() {
    try {
      if (!user || cloudStatus === 'owner' || Date.now() - createdMs > 3 * 864e5 || getLS('zh-joined') === user.uid || !window.__zhPush) return;
      var uid = user.uid;
      __zhPush.joined().then(function (j) { if (j && j.ok) setLS('zh-joined', uid); });
    } catch (e) {}
  }
  /* the owner's own app also notes new learners in the bell list, in case a phone notification was missed */
  function ownerNews() {
    if (cloudStatus !== 'owner' || !window.__zhNotify) return;
    var seen = +(getLS('zh-own-seen') || 0), now = Date.now();
    if (!seen) { setLS('zh-own-seen', String(now)); return; }
    F.getDocs(F.collection(db, 'users')).then(function (snap) {
      var top = seen;
      snap.forEach(function (d) {
        var x = d.data(), c = 0; try { c = x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : 0; } catch (e) {}
        if (!c || c <= seen || x.status === 'owner') return;
        top = Math.max(top, c);
        var nm = x.name || x.email || '?';
        __zhNotify({ id: 'join-' + d.id, ts: c, title: '🎉 New learner: ' + nm, titleRu: '🎉 Новый ученик: ' + nm, text: nm + ' just joined Chinese Unlocked.', textRu: nm + ' теперь учится в Chinese Unlocked.' });
      });
      setLS('zh-own-seen', String(top));
    }).catch(function (e) { console.warn('owner news', e); });
  }

  function within(p, ms) { return Promise.race([p, new Promise(function (r, no) { setTimeout(function () { no(new Error('timeout')); }, ms); })]); }
  function reloadPage() {
    try { var cv = typeof current === 'string' ? current : ''; if (/^(settings|profile|levels|practice|games|writing(:.*)?|speaking(:.*)?|trans|shop|friends|prod|notes|ach|review|search|panda)$/.test(cv)) sessionStorage.setItem('zh-cloud-view', cv); } catch (e) {}   /* come back to the same page after the reload */
    reloading = true; setTimeout(function () { location.reload(); }, 150);
  }
  var starting = false, fresh = false;   /* fresh = start the page again after the first sync, so nothing of another account stays in memory */
  /* once per sign-in; if it fails (no connection), tick() tries again */
  function begin() {
    if (!user || ready || starting || reloading || ST.stale()) return;
    starting = true; var u = user, noName = !nameIn(ST.local());
    function here() { if (user !== u) throw new Error('account changed'); }
    readCloud(u).then(function (c) { here(); return settleOwner(u, c); }).then(function (swapped) {
      if (swapped) { reloadPage(); return; }
      here();
      return within(F.getDoc(userRef()), 25000).then(function (us) {
        here(); var first = !us.exists(), x = first ? {} : us.data();
        try { createdMs = x.createdAt && x.createdAt.toMillis ? x.createdAt.toMillis() : Date.now(); } catch (e) { createdMs = Date.now(); }
        applyStatus(first ? 'student' : x.status);
        if (!first) { sumKey = keyOf(Object.assign({}, x, { stats: x.stats || {} })); try { sumAt = x.stats.out ? 0 : x.lastActive.toMillis(); } catch (e) { sumAt = 0; } }
        return first ? within(saveSummary(true), 25000) : null;
      }).then(function () { here(); ready = true; return sync({ read: true, must: true, quiet: true }); }).then(function (changed) {
        here(); starting = false;
        var lang2 = changed.indexOf('zh-lang') >= 0 || changed.indexOf('zh-theme') >= 0, tries = +(sessionStorage.getItem('zh-cloud-rl') || 0);
        /* a name, language or look that this page did not have yet: start again with it. Anything else is shown at once. */
        if (tries < 3 && (fresh || lang2 || (noName && changed.indexOf('zh-profile') >= 0))) { try { sessionStorage.setItem('zh-cloud-rl', String(tries + 1)); } catch (e) {} reloadPage(); return; }
        if (changed.length) repaint(changed);
        setTimeout(function () { try { sessionStorage.removeItem('zh-cloud-rl'); } catch (e) {} }, 8000);
        try { var rv = sessionStorage.getItem('zh-cloud-view'); if (rv) { sessionStorage.removeItem('zh-cloud-view'); if (!current) show(rv); } } catch (e) {}
        tellJoined(); tellSignIn(); ownerNews();
        if (Date.now() - sumAt > 60 * 60e3) saveSummary(false).catch(function () {}); else summary(false);
        paint();
      });
    }).catch(function (e) { starting = false; ready = false; if (user === u) failed(e); });
  }
  function stop() { ready = false; starting = false; offline = false; fails = 0; retryAt = 0; full = 0; savedKeys = null; savedSig = ''; sumKey = ''; sumAt = 0; if (askBox) { askBox.remove(); askBox = null; } }

  /* ---------- sign in / out ---------- */
  function signIn() {
    var prov = new F.GoogleAuthProvider();
    F.signInWithPopup(auth, prov).then(function () { try { sessionStorage.setItem('zh-justin', '1'); } catch (e) {} if (ready) tellSignIn(); }).catch(function (e) {
      console.warn('sign-in', e);
      var code = (e && e.code) || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') { /* user cancelled */ }
      else say2(code === 'auth/unauthorized-domain' ? tr('cl_dom') : tr('cl_err'));
      paint();
    });
  }
  S2('cl_out_q', 'Are you sure you want to sign out of Chinese Unlocked?', 'Вы уверены, что хотите выйти из Chinese Unlocked?');
  function signOut() {
    var u = user; if (!u) return Promise.resolve();
    function soon(p) { return within(p, 6000).catch(function () {}); }   /* without a connection signing out must not hang; what is not saved yet stays on the device for this account */
    return soon(Promise.resolve(busy).then(function () { return ready && dirty() ? sync() : null; })).then(function () {
      ready = false;
      return soon(F.setDoc(F.doc(db, 'users', u.uid), { stats: { out: true }, lastActive: F.serverTimestamp() }, { merge: true }));
    }).then(function () { return window.__zhPush ? soon(Promise.resolve(__zhPush.signout())) : null; }).then(function () {   /* the owner gets a phone notification (needs the sign-in, so before signing out) */
      if (getLS('zh-cloud-adm') === '1') { ADM_OK = false; ROLE = 'admin'; CLOUD_ROLE = 'student'; cloudStatus = 'student'; setLS('zh-cloud-adm', '0'); sv2(); }
      return F.signOut(auth);
    }).then(function () { try { paintRole(); paintLevels(); } catch (e) {} });
  }

  /* ---------- screen ---------- */
  var G_SVG = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  var gBtns = [];
  function googleBtn(onclick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'display:inline-flex;align-items:center;gap:10px;background:#fff;color:#3c4043;border:1px solid #dadce0;border-radius:999px;padding:9px 18px 9px 14px;font:inherit;font-size:15px;font-weight:600;line-height:1.2;cursor:pointer;width:auto;max-width:100%;box-shadow:0 1px 2px rgba(0,0,0,.08)';
    var ic = document.createElement('span'); ic.style.cssText = 'display:inline-flex'; ic.innerHTML = G_SVG;
    var tx = document.createElement('span');
    b.append(ic, tx); b.addEventListener('click', onclick);
    gBtns.push({ b: b, tx: tx }); tx.textContent = tr('cl_in');
    return b;
  }
  function relabel() { gBtns.forEach(function (g) { g.tx.textContent = tr('cl_in'); }); }

  function openPrivacy(force) {
    if (force !== true && window.zhInApp && zhInApp.open(function () { openPrivacy(true); })) return;   /* inside Instagram etc. Google refuses the sign-in (inapp.js) */
    var ov = mk('div', 'ov'), m = mk('div', 'mdl'); ov.appendChild(m);
    m.style.maxHeight = '90vh'; m.style.overflowY = 'auto';
    function close() { ov.remove(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    var ul = mk('ul', 'kv'); ul.style.cssText = 'margin:6px 0 10px;padding-left:20px';
    ['pv_l1', 'pv_l2', 'pv_l3', 'pv_l4', 'pv_l6', 'pv_l5'].forEach(function (k) { ul.appendChild(mk('li', '', tr(k))); });
    var go = googleBtn(function () { close(); signIn(); }); go.style.marginTop = '14px';
    var cb = mk('button', 'start ghost', tr('pv_cancel')); cb.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line);margin-top:10px';
    cb.addEventListener('click', close);
    var row = mk('div'); row.style.cssText = 'display:flex;justify-content:center'; row.appendChild(go);
    m.append(mk('h3', 'sec', tr('pv_title')), mk('p', 'kv', tr('pv_intro')), ul, mk('p', 'kv', tr('pv_who')), mk('p', 'kv', tr('pv_stop')), row, cb);
    document.body.appendChild(ov);
  }

  var box = mk('div'), prof = document.getElementById('profile');
  box.style.cssText = 'margin-top:14px';
  prof.appendChild(box);
  var wel = document.createElement('div'); wel.style.cssText = 'display:flex;justify-content:center;margin-top:14px';
  var startBtn = document.getElementById('start');
  if (startBtn && startBtn.parentNode) startBtn.parentNode.insertBefore(wel, startBtn.nextSibling);
  wel.appendChild(googleBtn(openPrivacy));

  function paint() {
    box.textContent = '';
    if (!user && !authKnown) { /* sign-in is still being restored from this device: don't show the button yet */
      box.appendChild(mk('p', 'kv', tr('cl_chk'))); wel.hidden = true; wel.style.display = 'none'; relabel(); return;
    }
    if (user) {
      var who = user.displayName || user.email || '';
      var c = mk('div', 'tcard');
      c.appendChild(mk('p', 'kv', tr('cl_as', who)));
      if (offline) c.appendChild(mk('p', 'kv', tr('cl_off')));
      var row = mk('div'); row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin-top:10px';
      if (cloudStatus !== 'student' && ADM_OK) {
        var ab = mk('button', 'start', tr('ad_btn')); ab.style.cssText = 'width:auto;margin:0;padding-left:18px;padding-right:18px';
        ab.addEventListener('click', openAdmin); row.appendChild(ab);
      }
      var o = mk('button', 'start', tr('cl_out')); o.style.cssText = 'width:auto;margin:0;padding-left:18px;padding-right:18px;background:transparent;color:var(--ink);border:1px solid var(--line)';
      o.addEventListener('click', function () { if (confirm(t2('cl_out_q'))) signOut(); }); row.appendChild(o);
      c.appendChild(row); box.appendChild(c);
    } else {
      var r2 = mk('div'); r2.style.cssText = 'display:flex;justify-content:flex-start';
      r2.appendChild(googleBtn(openPrivacy)); box.appendChild(r2);
    }
    wel.hidden = !!user; wel.style.display = user ? 'none' : 'flex';
    relabel();
  }

  /* ---------- admin panel (admins only) ---------- */
  function ago(ms) {
    if (!ms) return tr('ad_never');
    var sec = (Date.now() - ms) / 1000;
    if (sec < 90) return tr('ad_now');
    var m = sec / 60; if (m < 60) return Math.round(m) + tr('ad_m');
    var h = m / 60; if (h < 48) return Math.round(h) + tr('ad_h');
    return Math.round(h / 24) + tr('ad_d');
  }
  function tms(v) { try { return v && v.toMillis ? v.toMillis() : (v ? +new Date(v) : 0); } catch (e) { return 0; } }
  function dur(secs) {
    secs = Math.round(secs || 0);
    var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60);
    if (h) return h + tr('ad_hh') + ' ' + m + tr('ad_mm');
    return m + tr('ad_mm');
  }
  function dstr(ms) { try { return ms ? new Date(ms).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'; } catch (e) { return '—'; } }
  function btnCss(x) { return 'width:auto;margin:0;padding:8px 14px;background:transparent;color:var(--ink);border:1px solid var(--line);' + (x || ''); }
  function achName(id) {
    try {
      var D = (window.__zh && window.__zh.DEFS) || [];
      for (var i = 0; i < D.length; i++) if (D[i].id === id) return (D[i].ico || '') + ' ' + D[i].t[lang === 'ru' ? 1 : 0];
    } catch (e) {}
    return id;
  }

  /* ----- owner only: give or take away stars. Written to grants/{uid}/in/{id}; the learner's app adds it to the Store
     data the next time it is open (friends.js collects it), so syncing never counts it twice ----- */
  S2('ad_ob_why', 'Why learning Chinese', 'Зачем учит китайский'); S2('ad_ob_src', 'Heard about us from', 'Откуда узнал о нас'); S2('ad_ob_min', 'Time per day', 'Время в день');
  STR.en.ad_state = 'Signed in?'; STR.ru.ad_state = 'В аккаунте?';   /* column titles use tr() */
  S2('ad_st_on', '🟢 Signed in', '🟢 В аккаунте');
  S2('ad_st_off', '⚪ Signed out', '⚪ Вышел');
  S2('ad_st_t', '⭐ Change stars (owner only)', '⭐ Изменить звёзды (только владелец)');
  S2('ad_st_d', 'Type a number of stars. The change reaches the learner the next time they open the app.', 'Введите число звёзд. Изменение дойдёт до ученика, когда он в следующий раз откроет приложение.');
  S2('ad_st_give', '+ Give', '+ Дать');
  S2('ad_st_take', '− Take away', '− Забрать');
  S2('ad_st_q_give', 'Give %n% ⭐ to %t%?', 'Дать %n% ⭐ ученику %t%?');
  S2('ad_st_q_take', 'Take away %n% ⭐ from %t%?', 'Забрать %n% ⭐ у ученика %t%?');
  S2('ad_st_bad', 'Type a whole number from 1 to 100000.', 'Введите целое число от 1 до 100000.');
  S2('ad_st_ok', 'Done. %t% will get the change the next time they open the app.', 'Готово. %t% получит изменение, когда откроет приложение.');
  S2('ad_st_fail', 'Could not save. Check your connection.', 'Не удалось сохранить. Проверьте соединение.');
  S2('ad_st_msg', 'Send a message with it', 'Отправить сообщение вместе с этим');
  S2('ad_st_msgph', 'Your message, e.g. Congrats on your streak! Here are some stars for you.', 'Ваше сообщение, например: Поздравляю с серией! Вот вам несколько звёзд.');
  S2('ad_st_msgbad', 'Type the message or untick the box.', 'Напишите сообщение или снимите галочку.');
  function starEditor(r) {
    var box = mk('div', 'bub'); box.style.cssText = 'margin-top:12px;padding:12px 14px';
    var h = mk('div', '', t2('ad_st_t')); h.style.cssText = 'font-weight:800;margin-bottom:4px';
    var d = mk('div', '', t2('ad_st_d')); d.style.cssText = 'font-size:13px;opacity:.75;margin-bottom:8px';
    var row = mk('div'); row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
    var inp = document.createElement('input'); inp.type = 'number'; inp.min = '1'; inp.max = '100000'; inp.step = '1'; inp.placeholder = '100';
    inp.style.cssText = 'flex:1;min-width:90px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit';
    var give = mk('button', 'start', t2('ad_st_give')), take = mk('button', 'start ghost', t2('ad_st_take'));
    give.style.cssText = 'width:auto;margin:0;padding:10px 14px'; take.style.cssText = btnCss();
    function go(sign) {
      var n = Math.round(+inp.value);
      if (!(n >= 1 && n <= 100000) || String(inp.value).indexOf('.') >= 0) { say2(t2('ad_st_bad')); return; }
      var who = r.name || r.email || '?';
      if (!confirm(t2(sign > 0 ? 'ad_st_q_give' : 'ad_st_q_take').replace('%n%', n).replace('%t%', who))) return;
      var msg = mchk.checked ? mtx.value.trim().slice(0, 300) : '';
      if (mchk.checked && !msg) { say2(t2('ad_st_msgbad')); return; }
      give.disabled = take.disabled = true;
      var doc = { n: sign * n, t: Date.now() }; if (msg) doc.m = msg;   /* without a message the old rules still accept it */
      F.setDoc(F.doc(F.collection(db, 'grants', r.id, 'in')), doc)
        .then(function () { inp.value = ''; mtx.value = ''; mchk.checked = false; mtx.hidden = true; say2(t2('ad_st_ok').replace('%t%', who)); }, function (e) { console.warn('grant', e); say2(t2('ad_st_fail')); })
        .then(function () { give.disabled = take.disabled = false; });
    }
    give.addEventListener('click', function () { go(1); }); take.addEventListener('click', function () { go(-1); });
    var mrow = mk('label'); mrow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:10px;font-weight:700;cursor:pointer';
    var mchk = document.createElement('input'); mchk.type = 'checkbox'; mchk.style.cssText = 'width:20px;height:20px';
    mrow.append(mchk, mk('span', '', t2('ad_st_msg')));
    var mtx = document.createElement('textarea'); mtx.rows = 3; mtx.maxLength = 300; mtx.hidden = true; mtx.placeholder = t2('ad_st_msgph');
    mtx.style.cssText = 'width:100%;box-sizing:border-box;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;resize:vertical';
    mchk.addEventListener('change', function () { mtx.hidden = !mchk.checked; if (mchk.checked) mtx.focus(); });
    row.append(inp, give, take); box.append(h, d, row, mrow, mtx); return box;
  }

  /* ----- one student's details ----- */
  function openDetail(r) {
    var ov = mk('div', 'ov'), m = mk('div', 'mdl'); ov.appendChild(m);
    m.style.cssText = 'width:min(640px,96vw);max-width:96vw;max-height:92vh;overflow-y:auto';
    function close() { ov.remove(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    var head = mk('div'); head.style.cssText = 'display:flex;align-items:center;gap:10px';
    var ttl = mk('h3', 'sec', r.name || '—'); ttl.style.cssText = 'flex:1;margin:0;word-break:break-word';
    var cl = mk('button', 'start ghost', tr('ad_close')); cl.style.cssText = btnCss(); cl.addEventListener('click', close);
    head.append(ttl, cl); m.appendChild(head);
    var sub = mk('p', 'kv', r.email + '  ·  ' + t2(r.status)); sub.style.cssText = 'opacity:.8;margin:4px 0 0;word-break:break-all'; m.appendChild(sub);
    var s = r.stats;
    function item(label, value) {
      var d = mk('div'); d.style.cssText = 'display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid var(--line)';
      var a = mk('span', '', label), b = mk('span', '', value); b.style.cssText = 'font-weight:700;text-align:right'; d.append(a, b); return d;
    }
    var card = mk('div'); card.style.marginTop = '10px';
    card.append(item(tr('ad_level_now'), 'HSK ' + (r.level || 1)), item(tr('ad_d_joined'), dstr(r.created)), item(tr('ad_last'), ago(r.last)));
    var obt = s && s.ob && window.zhOnbText ? zhOnbText(s.ob) : null;   /* what they answered on their first visit */
    if (obt) { if (obt.why) card.appendChild(item(t2('ad_ob_why'), obt.why)); if (obt.src) card.appendChild(item(t2('ad_ob_src'), obt.src)); if (obt.mins) card.appendChild(item(t2('ad_ob_min'), obt.mins)); }
    m.appendChild(card);
    if (CLOUD_ROLE === 'owner') m.appendChild(starEditor(r));   /* only the owner (the database rules check this too) */
    if (!s || !s.L) { var ns = mk('p', 'kv', tr('ad_d_nostats')); ns.style.marginTop = '12px'; m.appendChild(ns); document.body.appendChild(ov); return; }
    var all = mk('div'); all.style.marginTop = '6px';
    all.append(
      item(tr('ad_starsnow'), '⭐ ' + (s.starsNow != null ? s.starsNow : (s.stars || 0))),
      item(tr('ad_starsall'), '⭐ ' + (s.stars || 0)),
      item(tr('ad_d_lessons'), s.ld + ' / ' + s.lt), item(tr('ad_d_lp'), s.lp + '%'), item(tr('ad_d_words'), String(s.words || 0)),
      item(tr('ad_d_time'), dur(s.secs)), item(tr('ad_d_days'), String(s.days || 0)), item(tr('ad_d_best'), String(s.best || 0)),
      item(tr('ad_d_pc'), String(s.pc || 0)), item(tr('ad_d_flaw'), String(s.fl || 0)));
    m.append(mk('h4', 'sec', tr('ad_d_overall')), all);
    m.appendChild(mk('h4', 'sec', tr('ad_d_bylevel')));
    for (var n = 1; n <= 6; n++) {
      var L = s.L[n]; if (!L || !L.lt) continue;
      var box = mk('div', 'bub'); box.style.cssText = 'margin-top:10px;padding:12px 14px';
      var h = mk('div', '', 'HSK ' + n); h.style.cssText = 'font-weight:800;margin-bottom:4px'; box.appendChild(h);
      box.append(
        item(tr('ad_d_lessons'), L.ld + ' / ' + L.lt), item(tr('ad_d_lp'), L.lp + '%'),
        item(tr('ad_d_tests'), L.ta >= 0 ? L.ta + '%' : tr('ad_d_none')),
        item(tr('ad_d_words'), String(L.w || 0)),
        item(tr('ad_d_exam'), L.ex >= 0 ? L.ex + '%' : tr('ad_d_none')));
      m.appendChild(box);
    }
    m.appendChild(mk('h4', 'sec', tr('ad_d_ach') + ' (' + (s.ach || []).length + ')'));
    if (!(s.ach || []).length) { var na = mk('p', 'kv', tr('ad_d_noach')); m.appendChild(na); }
    else { var ul = mk('ul', 'kv'); ul.style.cssText = 'margin:6px 0;padding-left:20px'; s.ach.forEach(function (id) { ul.appendChild(mk('li', '', achName(id))); }); m.appendChild(ul); }
    document.body.appendChild(ov);
  }

  /* ----- Excel (.xlsx) export: a real spreadsheet, so it opens as a table in any Excel language setting ----- */
  var XCRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function xCrc(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = XCRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function xZip(files) { /* files: [[name, string]] -> Blob (zip, stored, no compression) */
    var enc = new TextEncoder(), parts = [], cen = [], off = 0;
    function u16(v) { return [v & 255, (v >>> 8) & 255]; }
    function u32(v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; }
    files.forEach(function (f) {
      var nm = enc.encode(f[0]), data = enc.encode(f[1]), crc = xCrc(data);
      var common = [].concat(u16(20), u16(0x0800), u16(0), u16(0), u16(0x21), u32(crc), u32(data.length), u32(data.length), u16(nm.length), u16(0));
      var loc = new Uint8Array([].concat(u32(0x04034b50), common)); parts.push(loc, nm, data);
      cen.push(new Uint8Array([].concat(u32(0x02014b50), u16(20), common, u16(0), u16(0), u16(0), u32(0), u32(off))), nm);
      off += loc.length + nm.length + data.length;
    });
    var csize = cen.reduce(function (s, p) { return s + p.length; }, 0);
    var end = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(files.length), u16(files.length), u32(csize), u32(off), u16(0)));
    return new Blob(parts.concat(cen, [end]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  function xEsc(v) { return String(v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function xCol(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
  function xDate(ms) { if (!ms) return ''; var d = new Date(ms); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function exportCsv(rows) {
    var ru = lang === 'ru';
    var head = ru
      ? ['№', 'Имя', 'Почта', 'Статус', 'Уровень', 'Серия (дней)', 'Последняя активность', 'Регистрация', 'Уроков пройдено', 'Уроков всего', 'Прогресс уроков %', 'Слов выучено', 'Минут в приложении', 'Дней учёбы', 'Лучшая серия', 'Достижения', 'Звёзды', 'Экзамен HSK1 %', 'Экзамен HSK2 %', 'Экзамен HSK3 %', 'Экзамен HSK4 %', 'Экзамен HSK5 %', 'Экзамен HSK6 %']
      : ['#', 'Name', 'Email', 'Status', 'Level', 'Streak (days)', 'Last active', 'Joined', 'Lessons done', 'Lessons total', 'Lesson progress %', 'Words learned', 'Minutes in app', 'Days studied', 'Best streak', 'Achievements', 'Stars', 'Exam HSK1 %', 'Exam HSK2 %', 'Exam HSK3 %', 'Exam HSK4 %', 'Exam HSK5 %', 'Exam HSK6 %'];
    var widths = [5, 22, 30, 10, 8, 12, 19, 19, 10, 10, 12, 10, 12, 10, 10, 11, 9, 11, 11, 11, 11, 11, 11];
    var data = [head];
    rows.forEach(function (r, i) {
      var s = r.stats || null, L = s && s.L ? s.L : {};
      var row = [i + 1, r.name || '', r.email || '', r.status || '', r.level == null ? '' : r.level, r.streak == null ? '' : r.streak, xDate(r.last), xDate(r.created),
        s ? s.ld : '', s ? s.lt : '', s ? s.lp : '', s ? s.words : '', s ? Math.round((s.secs || 0) / 60) : '', s ? s.days : '', s ? s.best : '', s ? (s.ach || []).length : '', s ? (+s.stars || 0) : ''];
      for (var n = 1; n <= 6; n++) row.push(L[n] && L[n].ex >= 0 ? L[n].ex : '');
      data.push(row);
    });
    var sheet = data.map(function (row, ri) {
      return '<row r="' + (ri + 1) + '">' + row.map(function (v, ci) {
        var ref = xCol(ci) + (ri + 1), st = ri === 0 ? ' s="1"' : '';
        if (v === '' || v == null) return ri === 0 ? '<c r="' + ref + '"' + st + '/>' : '';
        if (typeof v === 'number' && isFinite(v)) return '<c r="' + ref + '"' + st + '><v>' + v + '</v></c>';
        /* text is stored as plain text, never as a formula */
        return '<c r="' + ref + '"' + st + ' t="inlineStr"><is><t xml:space="preserve">' + xEsc(v) + '</t></is></c>';
      }).join('') + '</row>';
    }).join('');
    var last = xCol(head.length - 1) + data.length;
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    var files = [
      ['[Content_Types].xml', X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + (ru ? 'Ученики' : 'Users') + '" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">\'' + (ru ? 'Ученики' : 'Users') + '\'!$A$1:$' + xCol(head.length - 1) + '$' + data.length + '</definedName></definedNames></workbook>'],
      ['xl/_rels/workbook.xml.rels', X + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', X + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3E3D3"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
      ['xl/worksheets/sheet1.xml', X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><dimension ref="A1:' + last + '"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>' + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join('') + '</cols><sheetData>' + sheet + '</sheetData><autoFilter ref="A1:' + last + '"/></worksheet>']
    ];
    var a = document.createElement('a'), d = new Date();
    a.href = URL.createObjectURL(xZip(files));
    a.download = 'chinese-unlocked-users-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.xlsx';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    return files;
  }

  /* ----- announcements (written here, shown in the bell) ----- */
  var ANNS = [];
  function loadAnn() {
    return F.getDocs(F.collection(db, 'announcements')).then(function (sn) {
      var list = [];
      sn.forEach(function (d) { var x = d.data() || {}; list.push({ id: d.id, title: x.title || '', titleRu: x.titleRu || '', text: x.text || '', textRu: x.textRu || '', ts: +x.ts || 0, upd: +x.upd || +x.ts || 0 }); });
      ANNS = list; if (window.__annSet) window.__annSet(list); return list;
    });
  }
  var annTick = Date.now();   /* every look costs database reads: at most every 20 minutes */
  function annSoon() { if (Date.now() - annTick > 20 * 60e3) { annTick = Date.now(); loadAnn().catch(function () {}); } }
  loadAnn().catch(function () {});
  setInterval(function () { if (!document.hidden) annSoon(); }, 300000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') annSoon(); });

  function annEditor(host, existing, done) {
    host.textContent = '';
    var box = mk('div', 'bub'); box.style.cssText = 'margin-top:10px;padding:14px 16px';
    function field(label, el) { var l = mk('div', '', label); l.style.cssText = 'font-size:13px;font-weight:700;margin:8px 0 4px'; box.append(l, el); return el; }
    var t = mk('input', 'input'); t.type = 'text'; t.maxLength = 120; t.value = existing ? existing.title : '';
    var x = mk('textarea', 'input'); x.rows = 7; x.maxLength = 4000; x.style.cssText = 'resize:vertical;min-height:120px;font:inherit'; x.value = existing ? existing.text : '';
    var tr2 = mk('input', 'input'); tr2.type = 'text'; tr2.maxLength = 120; tr2.value = existing ? existing.titleRu : '';
    var xr = mk('textarea', 'input'); xr.rows = 5; xr.maxLength = 4000; xr.style.cssText = 'resize:vertical;min-height:90px;font:inherit'; xr.value = existing ? existing.textRu : '';
    field(tr('ad_ann_title'), t); field(tr('ad_ann_text'), x);
    var det = document.createElement('details'); det.style.marginTop = '10px'; if (existing && (existing.titleRu || existing.textRu)) det.open = true;
    var sm = document.createElement('summary'); sm.textContent = tr('ad_ann_ru'); sm.style.cssText = 'cursor:pointer;font-weight:700;font-size:14px';
    det.appendChild(sm); box.appendChild(det);
    var keep = box; box = det; field(tr('ad_ann_title'), tr2); field(tr('ad_ann_text'), xr); box = keep;
    var err = mk('p', 'kv'); err.style.cssText = 'color:#C2362F;margin:8px 0 0'; box.appendChild(err);
    var row = mk('div'); row.style.cssText = 'display:flex;gap:10px;margin-top:12px;flex-wrap:wrap';
    var ok = mk('button', 'start', tr(existing ? 'ad_ann_upd' : 'ad_ann_save')); ok.style.cssText = 'width:auto;margin:0;padding:10px 18px';
    var no = mk('button', 'start ghost', tr('pv_cancel')); no.style.cssText = btnCss(); no.addEventListener('click', function () { done(false); });
    ok.addEventListener('click', function () {
      var title = t.value.trim(), text = x.value.trim();
      if (!text) { err.textContent = tr('ad_ann_need'); return; }
      ok.disabled = true; err.textContent = '';
      var newest = 0; ANNS.forEach(function (a) { newest = Math.max(newest, a.upd || a.ts || 0); });
      var now = Math.max(Date.now(), newest + 1);
      var data = { title: title, text: text, titleRu: tr2.value.trim(), textRu: xr.value.trim(), upd: now };
      var p = existing ? F.updateDoc(F.doc(db, 'announcements', existing.id), data)
        : F.setDoc(F.doc(F.collection(db, 'announcements')), Object.assign({ ts: now, author: user.uid }, data));
      p.then(function () { return loadAnn(); }).then(function () { if (window.__annSeenNow) window.__annSeenNow(); done(true); })
        .catch(function (e) { console.warn('announce', e); ok.disabled = false; err.textContent = tr('ad_savefail'); });
    });
    row.append(ok, no); box.appendChild(row); host.appendChild(box);
  }
  function annSection(parent) {
    var wrap = mk('div'); wrap.style.marginTop = '22px';
    var head = mk('div'); head.style.cssText = 'display:flex;align-items:center;gap:10px';
    var h = mk('h4', 'sec', tr('ad_ann')); h.style.cssText = 'flex:1;margin:0';
    var nb = mk('button', 'start', tr('ad_ann_new')); nb.style.cssText = 'width:auto;margin:0;padding:8px 14px';
    head.append(h, nb); wrap.appendChild(head);
    var ed = mk('div'), list = mk('div'); wrap.append(ed, list); parent.appendChild(wrap);
    function paintList() {
      list.textContent = '';
      var items = ANNS.slice().sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
      if (!items.length) { var e = mk('p', 'kv', tr('ad_ann_empty')); e.style.marginTop = '10px'; list.appendChild(e); return; }
      items.forEach(function (a) {
        var c = mk('div', 'bub'); c.style.cssText = 'margin-top:10px;padding:12px 14px';
        var t = mk('div', '', a.title || '—'); t.style.cssText = 'font-weight:800'; c.appendChild(t);
        var d = mk('div', '', dstr(a.ts) + (a.upd && a.upd !== a.ts ? '  ·  ' + tr('ad_ann_edited') + ' ' + dstr(a.upd) : '')); d.style.cssText = 'font-size:12px;opacity:.65;margin:2px 0 6px'; c.appendChild(d);
        var tx = mk('div', '', a.text.length > 240 ? a.text.slice(0, 240) + '…' : a.text); tx.style.cssText = 'white-space:pre-wrap;word-break:break-word;font-size:14px'; c.appendChild(tx);
        var row = mk('div'); row.style.cssText = 'display:flex;gap:8px;margin-top:10px';
        var eb = mk('button', 'start ghost', tr('ad_ann_edit')), db_ = mk('button', 'start ghost', tr('ad_ann_del'));
        eb.style.cssText = btnCss('padding:6px 12px'); db_.style.cssText = btnCss('padding:6px 12px;color:#C2362F;border-color:#C2362F');
        eb.addEventListener('click', function () { annEditor(ed, a, function () { ed.textContent = ''; paintList(); }); ed.scrollIntoView({ block: 'nearest' }); });
        db_.addEventListener('click', function () {
          if (!window.confirm(tr('ad_ann_delq'))) return;
          db_.disabled = true;
          F.deleteDoc(F.doc(db, 'announcements', a.id)).then(function () { return loadAnn(); }).then(function () { if (window.__annSeenNow) window.__annSeenNow(); paintList(); })
            .catch(function (e) { console.warn('announce del', e); db_.disabled = false; say2(tr('ad_savefail')); });
        });
        row.append(eb, db_); c.appendChild(row); list.appendChild(c);
      });
    }
    nb.addEventListener('click', function () { annEditor(ed, null, function () { ed.textContent = ''; paintList(); }); });
    loadAnn().catch(function () {}).then(paintList);
  }

  function openAdmin() {
    if (!user || cloudStatus === 'student' || !ADM_OK) return; /* the database rules also check this */
    var ov = mk('div', 'ov'), m = mk('div', 'mdl'); ov.appendChild(m);
    m.style.cssText = 'width:min(1040px,96vw);max-width:96vw;max-height:92vh;overflow-y:auto';
    function close() { ov.remove(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    var head = mk('div'); head.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap';
    var ttl = mk('h3', 'sec', tr('ad_title')); ttl.style.cssText = 'flex:1;margin:0';
    var ex = mk('button', 'start ghost', tr('ad_export')); ex.style.cssText = btnCss();
    var rf = mk('button', 'start ghost', tr('ad_refresh')); rf.style.cssText = btnCss();
    var cl = mk('button', 'start ghost', tr('ad_close')); cl.style.cssText = btnCss();
    cl.addEventListener('click', close);
    head.append(ttl, ex, rf, cl);
    var stats = mk('p', 'kv'); stats.style.marginTop = '10px';
    var q = mk('input', 'input'); q.type = 'search'; q.placeholder = tr('ad_search'); q.style.margin = '6px 0 10px';
    var msg = mk('p', 'kv', tr('ad_load'));
    var list = mk('div');
    var note = mk('p', 'kv', tr(cloudStatus === 'owner' ? 'ad_note' : 'ad_note2')); note.style.cssText = 'font-size:13px;opacity:.75;margin-top:12px';
    m.append(head, stats, q, msg, list, note);
    annSection(m);
    try { if (window.__zhReviewsAdmin) window.__zhReviewsAdmin(m); } catch (e) {}
    document.body.appendChild(ov);

    var rows = [], loadFailed = false, sortKey = 'num', sortDir = 1, shownNow = [];
    var COLS = [['num', 'ad_num'], ['name', 'ad_name'], ['email', 'ad_email'], ['status', 'ad_status'], ['level', 'ad_lvl'], ['streak', 'ad_streak'], ['stars', 'ad_stars'], ['last', 'ad_last'], ['state', 'ad_state']];
    function render() {
      var term = q.value.trim().toLowerCase();
      list.textContent = '';
      var shown = rows.filter(function (r) { return !term || (r.name + ' ' + r.email).toLowerCase().indexOf(term) >= 0; });
      shown.sort(function (a, b) {
        var x = a[sortKey], y = b[sortKey];
        if (typeof x === 'string') { x = x.toLowerCase(); y = y.toLowerCase(); }
        return (x < y ? -1 : x > y ? 1 : 0) * sortDir;
      });
      shownNow = shown;
      msg.textContent = shown.length ? (loadFailed ? tr('ad_fail') : '') : tr('ad_none');
      if (!shown.length) return;
      var wrap = mk('div'); wrap.style.cssText = 'overflow-x:auto;border:1px solid var(--line);border-radius:14px';
      var tb = document.createElement('table'); tb.style.cssText = 'width:100%;min-width:680px;border-collapse:collapse;font-size:14px';
      var thead = document.createElement('thead'), hr = document.createElement('tr');
      COLS.forEach(function (c) {
        var th = document.createElement('th');
        th.style.cssText = 'text-align:left;padding:10px 12px;border-bottom:2px solid var(--line);white-space:nowrap;cursor:pointer;user-select:none;font-weight:700;position:sticky;top:0;background:var(--surface)';
        th.textContent = tr(c[1]) + (sortKey === c[0] ? (sortDir > 0 ? ' ▲' : ' ▼') : '');
        th.addEventListener('click', function () { if (sortKey === c[0]) sortDir = -sortDir; else { sortKey = c[0]; sortDir = (c[0] === 'name' || c[0] === 'email' || c[0] === 'num') ? 1 : -1; } render(); });
        hr.appendChild(th);
      });
      thead.appendChild(hr); tb.appendChild(thead);
      var tbody = document.createElement('tbody');
      shown.forEach(function (r) {
        var tr_ = document.createElement('tr');
        function td(txt, extra) { var d = document.createElement('td'); d.style.cssText = 'padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:middle;' + (extra || ''); if (txt !== null) d.textContent = txt; tr_.appendChild(d); return d; }
        td(String(r.num), 'opacity:.7;width:1%');
        var nd = td(null, 'white-space:nowrap');
        var nl = mk('button', '', (r.name || '—') + (r.me ? '  (' + tr('ad_you') + ')' : ''));
        nl.type = 'button'; nl.style.cssText = 'background:none;border:0;padding:0;margin:0;font:inherit;font-weight:700;color:var(--accent,#C2362F);cursor:pointer;text-decoration:underline;text-underline-offset:3px';
        nl.addEventListener('click', function () { openDetail(r); }); nd.appendChild(nl);
        td(r.email, 'white-space:nowrap;opacity:.85');
        var sd = td(null, 'white-space:nowrap');
        if (cloudStatus === 'owner' && r.status !== 'owner') {
          var sel = document.createElement('select'); sel.className = 'input'; sel.style.cssText = 'width:auto;padding:4px 8px;font-size:14px;margin:0';
          ['student', 'admin'].forEach(function (v) { var o = document.createElement('option'); o.value = v; o.textContent = t2(v); if (r.status === v) o.selected = true; sel.appendChild(o); });
          var st = document.createElement('span'); st.style.cssText = 'margin-left:8px;font-size:13px';
          sel.addEventListener('change', function () {
            var v = sel.value; sel.disabled = true; st.textContent = '…';
            F.updateDoc(F.doc(db, 'users', r.id), { status: v }).then(function () { r.status = v; st.textContent = '✓'; sel.disabled = false; stat(); })
              .catch(function (e) { console.warn('status', e); sel.value = r.status; sel.disabled = false; st.textContent = tr('ad_savefail'); });
          });
          sd.append(sel, st);
        } else {
          sd.textContent = t2(r.status); sd.style.fontWeight = '700';
        }
        td(String(r.level), 'text-align:left');
        td(String(r.streak));
        td('⭐ ' + (r.stars || 0), 'white-space:nowrap');
        var ld = td(ago(r.last), 'white-space:nowrap'); if (r.last) ld.title = new Date(r.last).toLocaleString();
        td(t2(r.state === 'off' ? 'ad_st_off' : 'ad_st_on'), 'white-space:nowrap;' + (r.state === 'off' ? 'opacity:.6' : 'font-weight:700'));
        tbody.appendChild(tr_);
      });
      tb.appendChild(tbody); wrap.appendChild(tb); list.appendChild(wrap);
    }
    function stat() {
      var wk = Date.now() - 7 * 86400000;
      stats.textContent = tr('ad_users') + ': ' + rows.length + '   ·   ' + tr('ad_admins') + ': ' + rows.filter(function (r) { return r.status === 'admin'; }).length +
        '   ·   ' + tr('ad_week') + ': ' + rows.filter(function (r) { return r.last > wk; }).length;
    }
    function toRow(id, x) {
      return { id: id, name: x.name || '', email: x.email || '', status: (x.status === 'admin' || x.status === 'owner') ? x.status : 'student', level: x.level || 0, streak: liveStreak(x), last: tms(x.lastActive), created: tms(x.createdAt), stats: (x.stats && typeof x.stats === 'object') ? x.stats : null, state: (x.stats && x.stats.out) ? 'off' : 'on', stars: (x.stats && (x.stats.starsNow != null ? +x.stats.starsNow : +x.stats.stars)) || 0 };   /* what they have now */
    }
    function load() {
      msg.textContent = tr('ad_load'); list.textContent = '';
      loadFailed = false;
      Promise.all([
        F.getDocs(F.collection(db, 'users')).catch(function (e) { console.warn('admin load', e); loadFailed = true; return null; }),
        F.getDoc(userRef()).catch(function () { return null; })
      ]).then(function (res) {
        var snap = res[0], mine = res[1];
        rows = [];
        if (snap) snap.forEach(function (d) { rows.push(toRow(d.id, d.data())); });
        /* the signed-in user is always shown, even if the list could not be loaded */
        if (!rows.some(function (r) { return r.id === user.uid; })) {
          var x = (mine && mine.exists && mine.exists()) ? mine.data() : { name: myName(), email: user.email || '', status: cloudStatus, level: myLevel(), streak: myStreak() };
          rows.push(toRow(user.uid, x));
        }
        /* fixed user numbers: oldest account = 1 */
        rows.slice().sort(function (a, b) { return (a.created || 9e15) - (b.created || 9e15) || (a.email < b.email ? -1 : 1); }).forEach(function (r, i) { r.num = i + 1; });
        rows.forEach(function (r) { r.me = r.id === user.uid; });
        stat(); render();
      });
    }
    q.addEventListener('input', render); rf.addEventListener('click', load);
    ex.addEventListener('click', function () { exportCsv((shownNow.length ? shownNow : rows).slice().sort(function (a, b) { return a.num - b.num; })); });
    load();
  }

  var _al = applyLang;
  applyLang = function () { _al.apply(this, arguments); paint(); };
  var _sh = show;
  show = function (v) { _sh(v); if (v === 'profile') paint(); };

  /* friends and gifts live in friends.js; it uses these */
  window.__zhCloud = { F: F, db: db, user: function () { return user; }, ready: function () { return ready && !reloading; }, name: myName, level: myLevel, streak: myStreak };

  /* let the rest of the app know who is signed in (used by the sign-in locks in the "gate" script) */
  window.__zhUser = function () { return !!user; };
  window.__zhAuthKnown = function () { return authKnown; };
  window.__zhSignIn = openPrivacy;
  window.__zhSignOut = signOut;
  window.__zhGoogleBtn = googleBtn;
  var sawOut = false, authKnownReal = false, hadUser = '';   /* hadUser = the last account signed in while this page is open */
  F.onAuthStateChanged(auth, function (u) {
    /* signed out -> signed in while the app is open = a real sign-in (a reopened app that was already signed in is not) */
    if (u && !user && sawOut) { try { sessionStorage.setItem('zh-justin', '1'); } catch (e) {} }
    if (!u) sawOut = true;
    if (!authKnownReal) { authKnownReal = true; if (u) restored = u.uid; }
    if ((user && user.uid) !== (u && u.uid)) { stop(); if (hadUser && u && hadUser !== u.uid) fresh = true; }
    user = u || null; authKnown = true; if (u) hadUser = u.uid;
    paint();
    if (user) begin();
    try { if (window.__zhAuthHook) window.__zhAuthHook(); } catch (e) {}
  });
  setTimeout(function () { if (!authKnown) { authKnown = true; paint(); try { if (window.__zhAuthHook) window.__zhAuthHook(); } catch (e) {} } }, 8000);
  paint();
})();
