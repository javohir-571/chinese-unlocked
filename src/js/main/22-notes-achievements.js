/* ===== v12: plain Back labels, notes, achievements + certificates ===== */
(function () {
  function $(id) { return document.getElementById(id); }
  var RU_ = function () { return lang === 'ru'; };

  /* ---------- Back buttons never name their destination ---------- */
  ['back', 'backH', 'backL', 'backT', 'backLv', 'backV', 'backB'].forEach(function (k) { STR.en[k] = 'Back'; STR.ru[k] = 'Назад'; });
  (function () {
    var b = $('back'), d = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
    Object.defineProperty(b, 'textContent', { configurable: true, get: function () { return d.get.call(b); }, set: function () { d.set.call(b, RU_() ? 'Назад' : 'Back'); } });
    b.textContent = '';
    var _al = applyLang;
    applyLang = function () { _al.apply(this, arguments); b.textContent = ''; };
  })();

  Object.assign(STR.en, {
    ttl_notes: 'Notes', ttl_ach: 'Achievements', dr_notes: 'Notes', dr_ach: 'Achievements',
    n_save: 'Save', n_cancel: 'Cancel', n_nmt: 'Name your note', n_nmd: 'Keep the suggested name or type your own.',
    n_new: 'New note', n_ph: 'Start writing…', n_sub: 'Your notes stay on this device. Tap one to read or edit it.',
    n_empty: 'No notes yet.',
    n_add: 'New note', n_del: 'Delete note', n_saved: 'Saved', n_nothing: 'Write something first.',
    n_leave_t: 'Save this note?', n_leave_d: 'You have changes that are not saved yet.', n_keep: 'Keep writing', n_discard: 'Discard',
    n_del_t: 'Delete this note?', n_del_d: 'This cannot be undone.', n_default: 'Note ',
    a_earned: 'achievements earned', a_of: 'of', a_new: 'Achievement unlocked', a_new_n: 'achievements unlocked', a_view: 'View certificate',
    a_got: 'Earned', a_best: 'Best score', a_g_lv: 'Level certificates', a_g_st: 'Streaks', a_g_tm: 'Study time', a_g_wd: 'Words learned', a_g_pr: 'Practice', a_g_sp: 'Special',
    c_cert: 'Certificate', c_of_c: 'of completion', c_of_a: 'of achievement', c_this: 'This certifies that', c_close: 'Close',
    c_lv: 'has completed the HSK {n} course and passed the final exam with a score of', c_ac: 'has earned the achievement'
  });
  Object.assign(STR.ru, {
    ttl_notes: 'Заметки', ttl_ach: 'Достижения', dr_notes: 'Заметки', dr_ach: 'Достижения',
    n_save: 'Сохранить', n_cancel: 'Отмена', n_nmt: 'Назовите заметку', n_nmd: 'Оставьте предложенное название или введите своё.',
    n_new: 'Новая заметка', n_ph: 'Начните писать…', n_sub: 'Заметки хранятся на этом устройстве. Нажмите на заметку, чтобы прочитать или изменить её.',
    n_empty: 'Заметок пока нет.',
    n_add: 'Новая заметка', n_del: 'Удалить заметку', n_saved: 'Сохранено', n_nothing: 'Сначала что-нибудь напишите.',
    n_leave_t: 'Сохранить заметку?', n_leave_d: 'Есть изменения, которые ещё не сохранены.', n_keep: 'Продолжить писать', n_discard: 'Не сохранять',
    n_del_t: 'Удалить эту заметку?', n_del_d: 'Это действие нельзя отменить.', n_default: 'Заметка ',
    a_earned: 'достижений получено', a_of: 'из', a_new: 'Новое достижение', a_new_n: 'новых достижений', a_view: 'Открыть сертификат',
    a_got: 'Получено', a_best: 'Лучший результат', a_g_lv: 'Сертификаты уровней', a_g_st: 'Серии', a_g_tm: 'Время занятий', a_g_wd: 'Выученные слова', a_g_pr: 'Практика', a_g_sp: 'Особые',
    c_cert: 'Сертификат', c_of_c: 'об окончании', c_of_a: 'о достижении', c_this: 'Настоящим подтверждается, что', c_close: 'Закрыть',
    c_lv: 'прошёл(ла) курс HSK {n} и сдал(а) финальный экзамен с результатом', c_ac: 'получил(а) достижение'
  });

  function ld(k, d) { try { var x = JSON.parse(localStorage.getItem(k)); return x || d; } catch (e) { return d; } }
  function sv(k, v) { zhPut(k, v); }
  function fdate(ts) { return new Date(ts).toLocaleDateString(RU_() ? 'ru-RU' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function fdt(ts) { return new Date(ts).toLocaleDateString(RU_() ? 'ru-RU' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }); }

  /* ================= NOTES ================= */
  var NS = ld('zh-notes', { n: 0, list: [], draft: '' });
  if (!NS.list || !NS.list.push) NS = { n: 0, list: [], draft: '' };
  function saveNotes() { sv('zh-notes', NS); }
  var sheet = $('noteSheet'), ta = $('nText'), ED = { id: null, orig: '' };
  var notesEl = mk('div'); notesEl.id = 'notesEl'; notesEl.hidden = true; page.appendChild(notesEl);
  var fab = mk('button', 'nfab'); fab.id = 'nFab'; fab.hidden = true;
  fab.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>'; document.body.appendChild(fab);
  function defName() { return tr('n_default') + (NS.n + 1); }
  function byId(id) { for (var i = 0; i < NS.list.length; i++) if (NS.list[i].id === id) return NS.list[i]; return null; }
  function paintSheet() {
    ta.placeholder = tr('n_ph');
    var n = ED.id ? byId(ED.id) : null;
    $('nTitle').textContent = n ? n.title : tr('n_new');
    $('nMeta').textContent = n ? fdt(n.upd) : fdt(Date.now());
  }
  function openNote(id) {
    var n = id ? byId(id) : null;
    if (id && !n) return;
    ED = { id: id || null, orig: n ? n.body : '' };
    ta.value = n ? n.body : (NS.draft || '');
    paintSheet();
    sheet.hidden = false; document.body.style.overflow = 'hidden';
    if (!n) { try { ta.focus(); } catch (e) {} }
    ta.scrollTop = 0;
    try { document.dispatchEvent(new CustomEvent('zh-note-open')); } catch (e) {}
  }
  function closeNote() { sheet.hidden = true; document.body.style.overflow = ''; ED = { id: null, orig: '' }; if (current === 'notes') renderNotes(); try { document.dispatchEvent(new CustomEvent('zh-note-close')); } catch (e) {} }
  /* extras (highlights, drawing) kept by notes-tools.js */
  function XT() { return window.__zhNoteX || null; }
  var AFTER = null;   /* what to do once the note is saved or let go: close it, or open another one */
  function dirty() { return ta.value !== ED.orig || !!(XT() && XT().dirty()); }
  function empty() { return !ta.value.trim() && !(XT() && XT().has()); }
  ta.addEventListener('input', function () { if (!ED.id) { NS.draft = ta.value; saveNotes(); } });
  $('noteBtn').addEventListener('click', function () { $('drawer').classList.contains('on') && $('menuBtn').click(); openNote(null); });
  fab.addEventListener('click', function () { openNote(null); });

  function modal(id, on) { $(id).hidden = !on; }
  function ask(o) {
    $('ncI').textContent = o.icon; $('ncT').textContent = o.title; $('ncD').textContent = o.text;
    var a = $('ncA'), b = $('ncB'), c = $('ncC');
    a.textContent = o.a[0]; a.className = 'nbtn' + (o.dng ? ' dng' : ''); a.onclick = function () { modal('ncModal', false); o.a[1](); };
    b.hidden = !o.b; if (o.b) { b.textContent = o.b[0]; b.onclick = function () { modal('ncModal', false); o.b[1](); }; }
    c.textContent = o.c[0]; c.onclick = function () { modal('ncModal', false); if (o.c[1]) o.c[1](); };
    modal('ncModal', true); try { a.focus(); } catch (e) {}
  }
  function askName() {
    var n = ED.id ? byId(ED.id) : null, inp = $('nmInput');
    inp.value = n ? n.title : defName();
    modal('nmModal', true);
    setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
  }
  function commitSave() {
    var inp = $('nmInput'), n = ED.id ? byId(ED.id) : null, title = inp.value.trim() || (n ? n.title : defName()), now = Date.now();
    if (n && n.body !== ED.orig && n.body !== ta.value) NS.list.push(Object.assign({}, n, { id: n.id + '-' + (n.upd || 0).toString(36), title: n.title + ' (2)' }));   /* changed on another device while it was open here: keep that text as a copy */
    if (n) { n.title = title; n.body = ta.value; n.upd = now; }
    else { var useDef = title === defName(); NS.list.push({ id: now.toString(36) + Math.random().toString(36).slice(2, 6), title: title, body: ta.value, ts: now, upd: now }); if (useDef) NS.n++; NS.draft = ''; }
    var saved = n || NS.list[NS.list.length - 1];
    try { if (XT()) XT().put(saved); } catch (e) {}
    saveNotes(); modal('nmModal', false);
    ED.orig = ta.value;
    var f = AFTER; AFTER = null;
    if (f) f(); else if (XT() && XT().stay()) openNote(saved.id); else closeNote();
    try { toast(tr('n_saved') + ': ' + title); } catch (e) {}
    checkAch();
  }
  $('nSave').addEventListener('click', function () { if (empty()) { try { toast(tr('n_nothing')); } catch (e) {} ta.focus(); return; } askName(); });
  $('nmOk').addEventListener('click', commitSave);
  $('nmNo').addEventListener('click', function () { AFTER = null; modal('nmModal', false); });
  $('nmInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); commitSave(); } });
  /* leave the open note; then = what comes next (default: close the editor) */
  function tryClose(then) {
    var go = typeof then === 'function' ? then : closeNote;
    if (!dirty() || empty()) { if (!ED.id) { NS.draft = ''; saveNotes(); } go(); return; }
    ask({ icon: '📝', title: tr('n_leave_t'), text: tr('n_leave_d'),
      a: [tr('n_save'), function () { AFTER = typeof then === 'function' ? then : null; askName(); }], b: [tr('n_discard'), function () { if (!ED.id) { NS.draft = ''; saveNotes(); } go(); }], c: [tr('n_keep')] });
  }
  $('nBack').addEventListener('click', function () { tryClose(); });
  function renderNotes() {
    notesEl.textContent = '';
    if (!NS.list.length) { var e = mk('div', 'nempty'); e.append(mk('span', 'big', '📝'), document.createTextNode(tr('n_empty'))); notesEl.appendChild(e); return; }
    var box = mk('div', 'nlist');
    NS.list.slice().sort(function (a, b) { return b.upd - a.upd; }).forEach(function (n) {
      var c = mk('div', 'ncard'); c.setAttribute('role', 'button'); c.tabIndex = 0;
      var del = mk('button', 'ndel'); del.setAttribute('aria-label', tr('n_del'));
      del.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
      del.addEventListener('click', function (e) {
        e.stopPropagation();
        ask({ icon: '🗑️', title: tr('n_del_t'), text: '“' + n.title + '”. ' + tr('n_del_d'), dng: true, a: [tr('n_del'), function () { zhStore.mark('nd', n.id); NS.list = NS.list.filter(function (x) { return x.id !== n.id; }); saveNotes(); renderNotes(); }], c: [tr('n_cancel')] });
      });
      c.append(mk('b', '', n.title), mk('span', 'nprev', n.body.slice(0, 180)), mk('span', 'nwhen', fdt(n.upd)), del);
      c.addEventListener('click', function () { openNote(n.id); });
      c.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target === c) { e.preventDefault(); openNote(n.id); } });
      box.appendChild(c);
    });
    notesEl.appendChild(box);
    notesEl.appendChild(mk('div')).style.height = '70px';
  }

  /* ================= ACHIEVEMENTS ================= */
  var AS = ld('zh-ach', { got: {}, pc: 0, run: 0 });
  if (!AS.got) AS.got = {};
  function saveAch() { sv('zh-ach', AS); }
  window.__zhPr = function (ok, run) { if (ok) AS.pc = (AS.pc || 0) + 1; if (run > (AS.run || 0)) AS.run = run; saveAch(); };
  function actD() { return (window.__zh && window.__zh.ACT && window.__zh.ACT.d) || {}; }
  function metric(k) {
    var d = actD();
    if (k === 'secs') { var s = 0; Object.keys(d).forEach(function (x) { s += d[x].s || 0; }); return s; }
    if (k === 'days') { return Object.keys(d).filter(function (x) { return d[x].a > 0; }).length; }
    if (k === 'maxday') { var m = 0; Object.keys(d).forEach(function (x) { m = Math.max(m, d[x].s || 0); }); return m; }
    if (k === 'streak') return window.__zh ? window.__zh.bestStreak() : 0;
    if (k === 'words') return window.zhLearned ? zhLearned().total : 0;   /* ticked + finished bites: the same number as on the level pages */
    if (k === 'pc') return AS.pc || 0;
    if (k === 'run') return AS.run || 0;
    if (k === 'flawless') { var f = 0; Object.keys(TB || {}).forEach(function (x) { if (TB[x] >= 0.999) f++; }); return f; }
    if (k === 'notes') return NS.list.length;
    return 0;
  }
  function exam(n) { return Math.round((((PROG && PROG.exam) || {})[n] || 0) * 100); }
  function hrs(h) { return h * 3600; }
  var DEFS = [];
  function add(id, grp, ico, en, ru, den, dru, m, target, unit) { DEFS.push({ id: id, grp: grp, ico: ico, t: [en, ru], d: [den, dru], m: m, target: target, unit: unit }); }
  for (var L = 1; L <= 6; L++) (function (n) {
    DEFS.push({ id: 'lv' + n, grp: 'lv', lv: n, t: ['HSK ' + n + ' Certificate', 'Сертификат HSK ' + n], d: ['Pass the HSK ' + n + ' final exam with 80% or more.', 'Сдайте итоговый экзамен HSK ' + n + ' на 80% или выше.'], val: function () { return exam(n); }, target: 80, unit: '%' });
  })(L);
  [[14, 'Two Weeks Strong', 'Две крепкие недели'], [30, 'Month of Mandarin', 'Месяц с китайским'], [60, 'Unbreakable', 'Несгибаемый'], [100, 'Hundred-Day Flame', 'Сотня дней огня'], [365, 'A Whole Year', 'Целый год']].forEach(function (x) {
    add('st' + x[0], 'st', '🔥', x[1], x[2], 'Keep a streak going for ' + x[0] + ' days in a row.', 'Занимайтесь ' + x[0] + ' дней подряд.', 'streak', x[0]);
  });
  [[10, 'Getting Serious', 'Всерьёз'], [25, 'Dedicated Student', 'Прилежный ученик'], [50, 'Fifty Hours', 'Пятьдесят часов'], [100, 'Century of Study', 'Сотня часов'], [250, 'Master of Time', 'Мастер времени']].forEach(function (x) {
    add('tm' + x[0], 'tm', '⏳', x[1], x[2], 'Study in the app for a total of ' + x[0] + ' hours.', 'Проведите в приложении в сумме ' + x[0] + ' ч. за учёбой.', 'secs', hrs(x[0]), 'h');
  });
  add('marathon', 'sp', '🏃', 'Marathon Day', 'Марафонец', 'Study for 3 hours in a single day.', 'Занимайтесь 3 часа за один день.', 'maxday', hrs(3), 'h');
  [[100, 'Word Collector', 'Коллекционер слов'], [300, 'Growing Vocabulary', 'Растущий словарь'], [600, 'Word Builder', 'Строитель слов'], [1000, 'Thousand Words', 'Тысяча слов'], [2000, 'Walking Dictionary', 'Ходячий словарь'], [3500, 'Lexicon Master', 'Мастер лексики'], [5000, 'Living Dictionary', 'Живой словарь']].forEach(function (x) {
    add('wd' + x[0], 'wd', '📚', x[1], x[2], 'Learn ' + x[0] + ' words.', 'Выучите ' + x[0] + ' слов.', 'words', x[0]);
  });
  [[300, 'Sharp Mind', 'Острый ум'], [1000, 'Practice Pays Off', 'Практика приносит плоды'], [3000, 'Drill Sergeant', 'Мастер повторения'], [10000, 'Practice Legend', 'Легенда практики']].forEach(function (x) {
    add('pc' + x[0], 'pr', '🎯', x[1], x[2], 'Give ' + x[0] + ' correct answers in Practice.', 'Дайте ' + x[0] + ' правильных ответов в Практике.', 'pc', x[0]);
  });
  [[30, 'On a Roll', 'В ударе'], [75, 'Flawless Focus', 'Безупречный фокус']].forEach(function (x) {
    add('run' + x[0], 'pr', '⚡', x[1], x[2], 'Answer ' + x[0] + ' questions in a row correctly in Practice.', 'Ответьте верно на ' + x[0] + ' вопросов подряд в Практике.', 'run', x[0]);
  });
  [[10, 'Test Ace', 'Ас тестов'], [30, 'Perfectionist', 'Перфекционист']].forEach(function (x) {
    add('fl' + x[0], 'sp', '💎', x[1], x[2], 'Score 100% on ' + x[0] + ' topic tests.', 'Наберите 100% в ' + x[0] + ' тестах по темам.', 'flawless', x[0]);
  });
  add('notes15', 'sp', '✍️', 'Scribe', 'Писарь', 'Save 15 notes.', 'Сохраните 15 заметок.', 'notes', 15);
  DEFS.forEach(function (a) { a.cur = function () { return a.val ? a.val() : metric(a.m); }; });
  var GROUPS = ['lv', 'st', 'tm', 'wd', 'pr', 'sp'];
  function gotCount() { var n = 0; DEFS.forEach(function (a) { if (AS.got[a.id]) n++; }); return n; }
  var T0 = Date.now();
  function checkAch() {
    var p = loadProfile(); if (!p || !p.name) return;
    /* signed in: wait a moment for the online copy, so what was already earned on another device is not celebrated again here */
    if (Date.now() - T0 < 15000 && zhStore.owner() && navigator.onLine && !(window.__zhCloud && __zhCloud.ready())) return;
    var fresh = [];
    DEFS.forEach(function (a) { if (!AS.got[a.id] && a.cur() >= a.target) { AS.got[a.id] = Date.now(); fresh.push(a); } });
    if (!fresh.length) return;
    saveAch();
    if (window.__zhCelebrate) { try { __zhCelebrate(fresh); } catch (e) {} } else
    try { toast('🏆 ' + (fresh.length === 1 ? tr('a_new') + ': ' + fresh[0].t[RU_() ? 1 : 0] : fresh.length + ' ' + tr('a_new_n'))); } catch (e) {}
    if (current === 'ach') renderAch();
    paintProfAch();
  }
  function fmtVal(a, v) {
    if (a.unit === 'h') return (Math.round(v / 360) / 10) + ' / ' + (a.target / 3600) + ' ' + (RU_() ? 'ч' : 'h');
    if (a.unit === '%') return v + '% / ' + a.target + '%';
    return Math.min(v, a.target) + ' / ' + a.target;
  }
  var achEl = mk('div'); achEl.id = 'achEl'; achEl.hidden = true; page.appendChild(achEl);
  function renderAch() {
    achEl.textContent = '';
    var got = gotCount(), tot = DEFS.length, ri = RU_() ? 1 : 0;
    var hero = mk('div', 'achhero'), tx = mk('div'); tx.style.flex = '1';
    var n = mk('div', 'n'); n.append(document.createTextNode(String(got)), mk('small', '', ' ' + tr('a_of') + ' ' + tot));
    var bar = mk('div', 'abar'), fl = mk('i'); fl.style.width = Math.round(100 * got / tot) + '%'; bar.appendChild(fl);
    tx.append(n, mk('div', 'l', tr('a_earned')), bar);
    hero.append(mk('div', 'ico', '🏆'), tx); achEl.appendChild(hero);
    GROUPS.forEach(function (g) {
      var list = DEFS.filter(function (a) { return a.grp === g; });
      achEl.appendChild(mk('div', 'achg', tr('a_g_' + g)));
      list.forEach(function (a) {
        var done = !!AS.got[a.id], cur = a.cur(), c = mk(done ? 'button' : 'div', 'achcard' + (done ? ' got' : ''));
        var bd = mk('div', 'bd' + (a.lv ? ' lv' : ''), a.lv ? '' : a.ico), tx2 = mk('div', 'tx');
        if (a.lv) bd.append(document.createTextNode('HSK'), mk('b', '', String(a.lv)));
        tx2.append(mk('b', '', a.t[ri]), mk('span', '', a.d[ri]));
        if (done) tx2.appendChild(mk('div', 'ok', '✓ ' + tr('a_got') + ' · ' + fdt(AS.got[a.id])));
        else { var ap = mk('div', 'ap'), ab = mk('div', 'abar'), fi = mk('i'); fi.style.width = Math.min(100, Math.round(100 * cur / a.target)) + '%'; ab.appendChild(fi); ap.append(ab, mk('span', '', fmtVal(a, cur))); tx2.appendChild(ap); }
        c.append(bd, tx2);
        if (done) { c.appendChild(mk('span', 'chev', '›')); c.addEventListener('click', function () { openCert(a); }); }
        achEl.appendChild(c);
      });
    });
    achEl.appendChild(mk('div')).style.height = '20px';
  }
  function openCert(a) {
    var p = loadProfile() || {}, ri = RU_() ? 1 : 0, body = $('certBody'), when = AS.got[a.id] || Date.now();
    body.textContent = '';
    var cert = mk('div', 'cert'), cin = mk('div', 'cin'), top = mk('div', 'c-top'); top.innerHTML = '中<i>文</i> · CHINESE UNLOCKED';
    var seal = mk('div', 'c-seal' + (a.lv ? ' lv' : ''));
    if (a.lv) { seal.append(document.createTextNode('HSK'), mk('small', '', String(a.lv))); } else seal.textContent = a.ico;
    var line1 = a.lv ? tr('c_lv', a.lv) + ' ' + exam(a.lv) + '%.' : tr('c_ac');
    cin.append(top, mk('div', 'c-h', tr('c_cert')), mk('div', 'c-sub', a.lv ? tr('c_of_c') : tr('c_of_a')), mk('p', 'c-p', tr('c_this')), mk('div', 'c-name', p.name || '—'), mk('p', 'c-p', line1));
    if (!a.lv) { cin.appendChild(mk('div', 'c-title', '“' + a.t[ri] + '”')); cin.appendChild(mk('p', 'c-p', a.d[ri])); } else cin.appendChild(mk('div', 'c-title', a.t[ri]));
    var foot = mk('div', 'c-foot'); foot.append(mk('span', '', fdate(when)), mk('span', '', 'Chinese Unlocked'));
    cin.append(seal, foot); cert.appendChild(cin); body.appendChild(cert);
    modal('certModal', true);
  }
  $('certX').addEventListener('click', function () { modal('certModal', false); });
  $('certModal').addEventListener('click', function (e) { if (e.target === $('certModal')) modal('certModal', false); });
  function paintProfAch() { var b = $('profAch'); if (b) b.textContent = '🏆 ' + tr('dr_ach') + ' · ' + gotCount() + '/' + DEFS.length; }
  $('profAch').addEventListener('click', function () { show('ach'); });

  /* ---------- keyboard + routing ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('certModal').hidden) { modal('certModal', false); e.stopPropagation(); return; }
    if (!$('ncModal').hidden) { modal('ncModal', false); e.stopPropagation(); return; }
    if (!$('nmModal').hidden) { modal('nmModal', false); e.stopPropagation(); return; }
    if (!sheet.hidden) { e.stopPropagation(); tryClose(); }
  }, true);
  ['nmModal', 'ncModal'].forEach(function (id) { $(id).addEventListener('click', function (e) { if (e.target === $(id)) modal(id, false); }); });

  var _show12 = show;
  show = function (v) {
    _show12(v);
    var isN = v === 'notes', isA = v === 'ach';
    notesEl.hidden = !isN; achEl.hidden = !isA; fab.hidden = !isN;
    if (isN) renderNotes();
    if (isA) { checkAch(); renderAch(); }
    if (v === 'profile') paintProfAch();
  };
  setInterval(checkAch, 5000);
  setTimeout(checkAch, 1500);
  paintProfAch();
  Object.assign(window.__zh, { NS: NS, AS: AS, DEFS: DEFS, checkAch: checkAch, openNote: openNote, noteED: function () { return ED; }, noteLeave: tryClose, noteSave: saveNotes, noteDate: fdt, renderAch: renderAch, openCert: openCert, metric: metric });
})();

