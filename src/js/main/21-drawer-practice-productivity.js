/* ===== v11: drawer, streak + study time, feedback, practice, productivity ===== */
(function () {
  function $(id) { return document.getElementById(id); }
  Object.assign(STR.en, {
    ttl_practice: 'Practice', ttl_prod: 'Productivity',
    dr_settings: 'Settings', dr_practice: 'Practice', dr_prod: 'Productivity', dr_feedback: 'Feedback', dr_profile: 'Profile',
    fb_title: 'Share your feedback', fb_text: 'You will be redirected to Telegram to chat with the owner of the app. Write your review, ideas, or any problems you found. Every message helps make this app better.', fb_go: 'Continue to Telegram', fb_cancel: 'Not now',
    st_label: 'Streak', tm_s: 's', tm_m: 'min', tm_h: 'h',
    pr_sub: 'Choose what you want to practice. The questions never run out: stop whenever you like.',
    pr_hz: 'Hieroglyphs', pr_hz_d: 'Find the right character', pr_py: 'Pinyin', pr_py_d: 'Match words with their sound', pr_tn: 'Tones', pr_tn_d: 'Recognize the tone of a word', pr_tr: 'Translations', pr_tr_d: 'Words and their meanings', pr_ty: 'Type the pinyin', pr_ty_d: 'See the characters, type how they sound',
    pr_finish: 'Finish', pr_next: 'Next', pr_right: 'Correct!', pr_wrong: 'Not quite. Correct answer:', pr_done: 'Nice work!', pr_answered: 'Answered', pr_correct: 'Correct', pr_acc: 'Accuracy', pr_best: 'Best run', pr_more: 'Keep practicing', pr_other: 'Other topics', pr_few: 'Not enough learned words yet. Finish a few lesson bites or tick words in Vocabulary, then come back.',
    pr_q_hz1: 'Which characters match this meaning?', pr_q_hz2: 'Which characters are read like this?', pr_q_py: 'Choose the correct pinyin', pr_q_tn1: 'What tone does this syllable have?', pr_q_tn2: 'Which tones does this word have?', pr_q_tr1: 'What does this word mean?', pr_q_tr2: 'Which word means this?',
    pr_ty_q: 'Type the pinyin of this word. No tones needed.', pr_ty_ph: 'pinyin', pr_ty_chk: 'Check', pr_ty_idk: 'I don’t know', pr_ty_bad: 'Wrong. Correct answer:', pr_ty_lat: 'Use Latin letters, for example: ni hao', pr_ty_v: 'For ü type v', pr_ty_few: 'You have learned only a few words so far, so some easy HSK 1 words are added.',
    tn1: '1st tone · flat', tn2: '2nd tone · rising', tn3: '3rd tone · dipping', tn4: '4th tone · falling', tn5: 'Neutral · light',
    pd_streak: 'day streak', pd_ok: 'Today’s streak is reached. Come back tomorrow!', pd_no: 'Study anything today to keep your streak alive.', pd_zero: 'Study anything today to start your streak.',
    pd_time: 'Time studied', pd_streakd: 'Streak', pd_nostreak: 'No streak this day', pd_best: 'Best streak', pd_days: 'Active days', pd_total: 'Total time', pd_today: 'Today'
  });
  Object.assign(STR.ru, {
    ttl_practice: 'Практика', ttl_prod: 'Продуктивность',
    dr_settings: 'Настройки', dr_practice: 'Практика', dr_prod: 'Продуктивность', dr_feedback: 'Обратная связь', dr_profile: 'Профиль',
    fb_title: 'Поделитесь отзывом', fb_text: 'Вы перейдёте в Telegram, чтобы написать владельцу приложения. Оставьте отзыв, идеи или сообщите о найденных проблемах. Каждое сообщение помогает сделать приложение лучше.', fb_go: 'Перейти в Telegram', fb_cancel: 'Не сейчас',
    st_label: 'Серия', tm_s: 'с', tm_m: 'мин', tm_h: 'ч',
    pr_sub: 'Выберите, что хотите потренировать. Вопросы не заканчиваются: остановитесь, когда захотите.',
    pr_hz: 'Иероглифы', pr_hz_d: 'Найдите нужный иероглиф', pr_py: 'Пиньинь', pr_py_d: 'Сопоставьте слова и звучание', pr_tn: 'Тоны', pr_tn_d: 'Определите тон слова', pr_tr: 'Переводы', pr_tr_d: 'Слова и их значения', pr_ty: 'Напишите пиньинь', pr_ty_d: 'Смотрите на иероглифы и пишите, как они звучат',
    pr_finish: 'Закончить', pr_next: 'Дальше', pr_right: 'Верно!', pr_wrong: 'Не совсем. Правильный ответ:', pr_done: 'Отличная работа!', pr_answered: 'Ответов', pr_correct: 'Верно', pr_acc: 'Точность', pr_best: 'Лучшая серия', pr_more: 'Продолжить', pr_other: 'Другие темы', pr_few: 'Пока мало выученных слов. Пройдите несколько частей урока или отметьте слова в словаре и возвращайтесь.',
    pr_q_hz1: 'Какие иероглифы подходят к этому значению?', pr_q_hz2: 'Какие иероглифы читаются так?', pr_q_py: 'Выберите правильный пиньинь', pr_q_tn1: 'Какой тон у этого слога?', pr_q_tn2: 'Какие тоны у этого слова?', pr_q_tr1: 'Что означает это слово?', pr_q_tr2: 'Какое слово означает это?',
    pr_ty_q: 'Напишите пиньинь этого слова. Тоны не нужны.', pr_ty_ph: 'пиньинь', pr_ty_chk: 'Проверить', pr_ty_idk: 'Не знаю', pr_ty_bad: 'Неверно. Правильный ответ:', pr_ty_lat: 'Пишите латинскими буквами, например: ni hao', pr_ty_v: 'Вместо ü пишите v', pr_ty_few: 'Вы выучили пока мало слов, поэтому добавлены простые слова HSK 1.',
    tn1: '1-й тон · ровный', tn2: '2-й тон · восходящий', tn3: '3-й тон · нисх.-восх.', tn4: '4-й тон · нисходящий', tn5: 'Нейтральный · лёгкий',
    pd_streak: 'дней подряд', pd_ok: 'Серия на сегодня выполнена. Приходите завтра!', pd_no: 'Позанимайтесь сегодня, чтобы сохранить серию.', pd_zero: 'Позанимайтесь сегодня, чтобы начать серию.',
    pd_time: 'Время занятий', pd_streakd: 'Серия', pd_nostreak: 'В этот день серии нет', pd_best: 'Лучшая серия', pd_days: 'Дней с занятиями', pd_total: 'Всего времени', pd_today: 'Сегодня'
  });

  /* ---------- flame icon ---------- */
  function flameSvg() { return '<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.6 2.2c.4 3.1-1 4.7-2.6 6.5C8.3 10.6 6.5 12.6 6.5 15.4a5.6 5.6 0 0 0 11.2 0c0-2.4-1-4-2.1-5.4-.3 1.1-.9 1.8-1.8 2.2.5-3.4-.2-7.7-1.2-10z"/><path class="in" d="M12.1 21.3a3.1 3.1 0 0 1-3.1-3.1c0-1.7 1.1-2.6 2.1-3.9.4 1 1 1.5 1.8 1.8 1 .4 2.3 1 2.3 2.1a3.1 3.1 0 0 1-3.1 3.1z"/></svg>'; }

  /* ---------- activity store (per-day actions + seconds) ---------- */
  var ACTKEY = 'zh-act', ACT = { d: {} };
  try { var _a = JSON.parse(localStorage.getItem(ACTKEY)); if (_a && _a.d) ACT = _a; } catch (e) {}
  function saveAct() { try { localStorage.setItem(ACTKEY, JSON.stringify(ACT)); } catch (e) {} }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function dkey(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function pkey(k) { var a = k.split('-'); return new Date(+a[0], +a[1] - 1, +a[2], 12); }
  function addD(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function dayRec(k) { return ACT.d[k] || (ACT.d[k] = { a: 0, s: 0 }); }
  function hit(k) { var x = ACT.d[k]; return !!(x && x.a > 0); }
  function kept(k) { var x = ACT.d[k]; return !!(x && (x.a > 0 || x.f > 0)); }   /* active, or saved by a streak freeze / repair (f) */
  function streakAt(k) { var n = 0, d = pkey(k); while (kept(dkey(d))) { n++; d = addD(d, -1); } return n; }
  function streakNow() { var t0 = new Date(), tk = dkey(t0), r = hit(tk); return { reached: r, n: r ? streakAt(tk) : streakAt(dkey(addD(t0, -1))) }; }
  function bestStreak() {
    var ks = Object.keys(ACT.d).filter(kept).sort(), best = 0, run = 0, prev = null;
    ks.forEach(function (k) { run = (prev && dkey(addD(pkey(prev), 1)) === k) ? run + 1 : 1; if (run > best) best = run; prev = k; });
    return best;
  }
  var streakBtn = $('streakBtn');
  streakBtn.innerHTML = flameSvg() + '<b id="streakNum">0</b>';
  function paintStreak(pulse) {
    var s = streakNow(), was = streakBtn.classList.contains('on');
    streakBtn.classList.toggle('on', s.reached);
    $('streakNum').textContent = s.n;
    streakBtn.setAttribute('aria-label', tr('st_label') + ': ' + s.n);
    streakBtn.title = tr('st_label') + ': ' + s.n;
    if (pulse && s.reached && !was) { streakBtn.classList.add('pop'); setTimeout(function () { streakBtn.classList.remove('pop'); }, 900); }
  }
  function learning() { var v = current; return !!v && v !== 'settings' && v !== 'profile' && v !== 'prod' && v !== 'notes' && v !== 'ach' && v !== 'credits'; }
  var lastAct = 0;
  function noteAction() {
    lastAct = Date.now();
    var k = dkey(new Date()), r = dayRec(k), first = r.a === 0;
    r.a++; saveAct();
    if (first) paintStreak(true);
  }
  page.addEventListener('click', function () { if (learning()) noteAction(); }, true);
  page.addEventListener('input', function () { if (learning()) noteAction(); }, true);
  ['pointerdown', 'keydown', 'touchmove'].forEach(function (ev) { document.addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true, capture: true }); });
  window.addEventListener('scroll', function () { lastAct = Date.now(); }, { passive: true });
  setInterval(function () {
    if (!document.hidden && learning() && Date.now() - lastAct < 60000) { dayRec(dkey(new Date())).s += 5; saveAct(); }
    paintStreak(false);
  }, 5000);
  streakBtn.addEventListener('click', function () { show('prod'); });

  /* ---------- drawer ---------- */
  var drawer = $('drawer'), scrim = $('scrim'), menuBtn = $('menuBtn'), fbModal = $('fbModal');
  function openDrawer() { drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); menuBtn.setAttribute('aria-expanded', 'true'); paintDrawer(); setTimeout(function () { try { drawer.querySelector('.dr-item').focus({ preventScroll: true }); } catch (e) {} }, 60); }
  function closeDrawer() { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); menuBtn.setAttribute('aria-expanded', 'false'); }
  function paintDrawer() { [].forEach.call(drawer.querySelectorAll('.dr-item'), function (b) { b.classList.toggle('on', b.dataset.go === current); }); }
  menuBtn.addEventListener('click', function (e) { e.stopPropagation(); if (drawer.classList.contains('on')) closeDrawer(); else openDrawer(); });
  scrim.addEventListener('click', closeDrawer);
  $('drClose').addEventListener('click', closeDrawer);
  [].forEach.call(drawer.querySelectorAll('.dr-item'), function (b) {
    b.addEventListener('click', function () {
      closeDrawer();
      var g = b.dataset.go;
      if (g === 'feedback') { fbModal.hidden = false; try { $('fbGo').focus(); } catch (e) {} return; }
      if (g === 'practice') PR = { mode: null };   // opening Practice from the drawer always starts at the topic list
      show(g);
    });
  });
  function closeFb() { fbModal.hidden = true; }
  $('fbCancel').addEventListener('click', closeFb);
  $('fbGo').addEventListener('click', function () { setTimeout(closeFb, 150); });   // the link itself opens Telegram
  fbModal.addEventListener('click', function (e) { if (e.target === fbModal) closeFb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { if (!fbModal.hidden) closeFb(); else if (drawer.classList.contains('on')) { closeDrawer(); menuBtn.focus(); } } });

  /* ---------- pinyin helpers ---------- */
  var TM = { 'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4], 'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4], 'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4], 'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4], 'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4], 'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4] };
  var TB = { a: 'aāáǎà', e: 'eēéěè', i: 'iīíǐì', o: 'oōóǒò', u: 'uūúǔù', 'ü': 'üǖǘǚǜ' };
  function isV(c) { return !!TM[c] || 'aeiouü'.indexOf(c) >= 0; }
  function pyTok(s) {
    var out = [], i = 0, n = s.length;
    function nv(k) { return k < n && isV(s[k].toLowerCase()); }
    while (i < n) {
      var c = s[i].toLowerCase();
      if (c === ' ' || c === "'" || c === '’' || c === '-') { out.push({ sep: s[i] }); i++; continue; }
      var up = s[i] !== s[i].toLowerCase(), init = '', two = s.substr(i, 2).toLowerCase();
      if (two === 'zh' || two === 'ch' || two === 'sh') { init = two; i += 2; }
      else if (!isV(c)) { init = c; i++; }
      var v = '', tone = 5;
      while (i < n && isV(s[i].toLowerCase())) { var ch = s[i].toLowerCase(), m = TM[ch]; if (m) { v += m[0]; tone = m[1]; } else v += ch; i++; }
      if (!v) return null;
      var f = '', r1 = s.substr(i, 2).toLowerCase();
      if (r1 === 'ng' && !nv(i + 2)) { f = 'ng'; i += 2; }
      else if (r1[0] === 'n' && !nv(i + 1)) { f = 'n'; i++; }
      if (s[i] && s[i].toLowerCase() === 'r' && !nv(i + 1)) { f += 'r'; i++; }   // “er” and erhua (nǎr, yìdiǎnr)
      out.push({ i: init, v: v, t: tone, f: f, up: up });
    }
    return out;
  }
  function applyTone(v, t) {
    if (t === 5) return v;
    var k = v.indexOf('a'); if (k < 0) k = v.indexOf('e'); if (k < 0 && v.indexOf('ou') >= 0) k = v.indexOf('o'); if (k < 0) k = v.length - 1;
    return v.slice(0, k) + TB[v[k]].charAt(t) + v.slice(k + 1);
  }
  function pyBuild(tk) { return tk.map(function (x) { if (x.sep) return x.sep; var z = x.i + applyTone(x.v, x.t) + x.f; return x.up ? z.charAt(0).toUpperCase() + z.slice(1) : z; }).join(''); }
  function sylOf(tk) { return tk.filter(function (x) { return !x.sep; }); }
  function copyTk(tk) { return tk.map(function (x) { var y = {}; for (var k in x) y[k] = x[k]; return y; }); }

  /* ---------- practice ---------- */
  var pracEl = mk('div'); pracEl.id = 'pracEl'; pracEl.hidden = true; page.appendChild(pracEl);
  var PR = { mode: null };
  var CLEAN = /^[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s'’]+$/i;
  function shuf2(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function mean1(w) { return wm(w).split(/[;；]/)[0].trim(); }
  function toneOK(w) { var tk = pyTok(WORDS[w][1]); if (!tk) return false; var s = sylOf(tk); return s.length === w.length && s.length <= 3 && pyBuild(tk) === WORDS[w][1]; }
  function prPool(mode) {
    /* only words the learner has learned: ticked in Vocabulary, met in finished lesson bites, or from a passed level */
    var K = window.zhKnown ? zhKnown().w : null, seen = {}, out = [];
    for (var n = 1; n <= 6; n++) (LVW[n] || []).forEach(function (w) { if (!seen[w] && WORDS[w] && (!K || K[w]) && CLEAN.test(WORDS[w][1])) { seen[w] = 1; out.push(w); } });
    if (mode === 'tn') out = out.filter(toneOK);
    else if (mode === 'py') out = out.filter(function (w) { var tk = pyTok(WORDS[w][1]); return tk && pyBuild(tk) === WORDS[w][1]; });
    return out;
  }
  function shares(a, b) { for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) return true; return false; }
  function distract(w, k, pool, byHanzi) {
    var res = [], used = {}; used[w] = 1; used[mean1(w)] = 1;
    var cand = shuf2(pool.filter(function (x) { return x !== w; }));
    function take(list) { for (var i = 0; i < list.length && res.length < k; i++) { var x = list[i], key = byHanzi ? x : mean1(x); if (used[key] || (!byHanzi && used[x])) continue; used[key] = 1; res.push(x); } }
    if (byHanzi) { take(cand.filter(function (x) { return x.length === w.length && shares(x, w); }).slice(0, 2)); take(cand.filter(function (x) { return x.length === w.length; })); }
    take(cand);
    return res;
  }
  var SW = { b: 'p', p: 'b', d: 't', t: 'd', g: 'k', k: 'g', j: 'q', q: 'j', z: 'c', c: 'z', zh: 'ch', ch: 'zh', sh: 's', s: 'sh', l: 'n', n: 'l' };
  function pyVariants(py, k, pool) {
    var tk = pyTok(py), tones = [], swaps = [], seen = {}; seen[py] = 1;
    if (!tk) return [];
    tk.forEach(function (x, idx) {
      if (x.sep) return;
      for (var t1 = 1; t1 <= 4; t1++) if (t1 !== x.t) { var c = copyTk(tk); c[idx].t = t1; var s = pyBuild(c); if (!seen[s]) { seen[s] = 1; tones.push(s); } }
      if (SW[x.i]) { var c2 = copyTk(tk); c2[idx].i = SW[x.i]; var s2 = pyBuild(c2); if (!seen[s2]) { seen[s2] = 1; swaps.push(s2); } }
    });
    tones = shuf2(tones); swaps = shuf2(swaps);
    var res = tones.slice(0, k - (swaps.length ? 1 : 0));
    if (swaps.length && res.length < k) res.push(swaps[0]);
    var rest = tones.slice(res.length).concat(swaps.slice(1));
    while (res.length < k && rest.length) res.push(rest.shift());
    return shuf2(res);
  }
  function glyph(t) { return 'āáǎàa'.charAt(t - 1); }
  function mkQ(w) { return { w: w, py: WORDS[w][1], mean: mean1(w) }; }
  function qHz(w) {
    var ws = [w].concat(distract(w, 3, PR.pool, true)), q = mkQ(w);
    q.opts = shuf2(ws.map(function (x) { return { zh: x, ok: x === w }; }));
    if (Math.random() < 0.6) { q.p = tr('pr_q_hz1'); q.big = q.mean; q.bigc = 'prbig'; q.sub = q.py; }
    else { q.p = tr('pr_q_hz2'); q.big = q.py; q.bigc = 'prbig'; q.sub = ''; }
    q.ans = w; return q;
  }
  function qPy(w) {
    var q = mkQ(w), vs = pyVariants(q.py, 3, PR.pool), all = [q.py].concat(vs);
    q.opts = shuf2(all.map(function (x) { return { txt: x, ok: x === q.py }; }));
    q.p = tr('pr_q_py'); q.big = w; q.bigc = 'hz'; q.sub = q.mean; q.ans = q.py; return q;
  }
  function qTn(w) {
    var q = mkQ(w), tk = pyTok(q.py), syl = sylOf(tk), seq = syl.map(function (x) { return x.t; });
    var base = pyBuild(tk.map(function (x) { return x.sep ? x : { i: x.i, v: x.v, t: 5, f: x.f }; }));
    q.big = w; q.bigc = 'hz'; q.sub = base;
    if (seq.length === 1) {
      q.p = tr('pr_q_tn1');
      q.opts = [1, 2, 3, 4, 5].map(function (t1) { return { tone: glyph(t1), cap: tr('tn' + t1), ok: t1 === seq[0] }; });
      q.ans = glyph(seq[0]) + ' (' + tr('tn' + seq[0]) + ')';
    } else {
      q.p = tr('pr_q_tn2');
      var seen = {}, list = [seq.join('')]; seen[list[0]] = 1;
      shuf2(seq.map(function (_, idx) { return idx; })).forEach(function (idx) { shuf2([1, 2, 3, 4, 5]).forEach(function (t1) { if (list.length >= 4 || t1 === seq[idx]) return; var c = seq.slice(); c[idx] = t1; var key = c.join(''); if (!seen[key]) { seen[key] = 1; list.push(key); } }); });
      q.opts = shuf2(list).map(function (key) { return { tone: key.split('').map(function (d) { return glyph(+d); }).join(' · '), ok: key === seq.join('') }; });
      q.ans = seq.map(glyph).join(' · ');
    }
    return q;
  }
  function qTr(w) {
    var q = mkQ(w), ds = distract(w, 3, PR.pool, false);
    if (Math.random() < 0.7) {
      q.p = tr('pr_q_tr1'); q.big = w; q.bigc = 'hz'; q.sub = q.py;
      q.opts = shuf2([w].concat(ds).map(function (x) { return { txt: mean1(x), ok: x === w }; })); q.ans = q.mean;
    } else {
      q.p = tr('pr_q_tr2'); q.big = q.mean; q.bigc = 'prbig'; q.sub = '';
      q.opts = shuf2([w].concat(ds).map(function (x) { return { zh: x, py: WORDS[x][1], ok: x === w }; })); q.ans = w + ' ' + q.py;
    }
    return q;
  }
  function prMake() {
    var w, tries = 0; do { w = PR.pool[Math.floor(Math.random() * PR.pool.length)]; tries++; } while (w === PR.last && tries < 6);
    PR.last = w;
    return { hz: qHz, py: qPy, tn: qTn, tr: qTr }[PR.mode](w);
  }
  function modeName() { return tr('pr_' + PR.mode); }
  function prMenu() {
    PR = { mode: null };
    pracEl.textContent = '';
    [['汉', 'hz'], ['拼', 'py'], ['调', 'tn'], ['译', 'tr'], ['打', 'ty']].forEach(function (x) {
      var b = mk('button', 'item'), z = mk('span', 'zh', x[0]), box = mk('span');
      z.lang = 'zh'; box.append(mk('span', 'name', tr('pr_' + x[1])), mk('span', 'desc', tr('pr_' + x[1] + '_d')));
      b.append(z, box); b.addEventListener('click', function () { prStart(x[1]); }); pracEl.appendChild(b);
    });
    back.textContent = tr('back');
    document.getElementById('title').textContent = tr('ttl_practice');
  }
  function prStart(mode) {
    if (mode === 'ty') { tyStart(); return; }
    var pool = prPool(mode);
    if (pool.length < 8) { var o0 = pracEl.querySelector('.explain.mute'); if (o0) o0.remove(); var n = mk('p', 'explain mute', tr('pr_few')); pracEl.appendChild(n); return; }
    PR = { mode: mode, pool: pool, asked: 0, ok: 0, run: 0, best: 0, token: 0, locked: false, last: null };
    window.scrollTo(0, 0); prAsk();
  }
  function prExit() { prMenu(); window.scrollTo(0, 0); }
  function prScore() { return '✓ ' + PR.ok + ' / ' + PR.asked; }
  function prAsk() {
    if (PR.mode === 'ty') { tyPage(); return; }
    PR.locked = false; PR.token++;
    var q = PR.q = prMake();
    pracEl.textContent = '';
    document.getElementById('title').textContent = tr('ttl_practice') + ' · ' + modeName();
    back.textContent = t2('prev');   // inside a session, Back returns to the topic list
    var top = mk('div', 'prtop'), sc = mk('span', 'prscore', prScore()), fin = mk('button', 'start ghost prfin', tr('pr_finish'));
    fin.addEventListener('click', prFinish); top.append(sc, fin);
    pracEl.append(top, mk('p', 'explain', q.p));
    var big = mk('div', q.bigc === 'hz' ? 'hzbig' : q.bigc, q.big); if (q.bigc === 'hz') big.lang = 'zh';
    pracEl.appendChild(big);
    if (q.sub) pracEl.appendChild(mk('p', 'prsub', q.sub));
    var btns = [];
    q.opts.forEach(function (o) {
      var b = mk('button', 'pqo' + (o.tone ? ' tone' : ''));
      if (o.zh) { var h = mk('span', 'pz', o.zh); h.lang = 'zh'; b.appendChild(h); if (o.py) b.appendChild(mk('span', 'pp', o.py)); }
      else if (o.tone) { b.appendChild(mk('span', 'pz', o.tone)); if (o.cap) b.appendChild(mk('span', 'pp', o.cap)); }
      else b.textContent = o.txt;
      b.addEventListener('click', function () { prPick(o, b, btns, sc); });
      btns.push({ o: o, b: b }); pracEl.appendChild(b);
    });
    PR.fbw = mk('div'); pracEl.appendChild(PR.fbw);
  }
  function prPick(o, b, btns, sc) {
    if (PR.locked) return; PR.locked = true; PR.asked++;
    btns.forEach(function (x) { x.b.disabled = true; if (x.o.ok) x.b.classList.add('ok'); });
    if (o.ok) { PR.ok++; PR.run++; if (PR.run > PR.best) PR.best = PR.run; } else { PR.run = 0; b.classList.add('bad'); }
    try { if (window.__zhPr) window.__zhPr(!!o.ok, PR.run); } catch (e) {}
    sc.textContent = prScore();
    var q = PR.q, fb = mk('p', 'prfb ' + (o.ok ? 'ok' : 'bad'), o.ok ? tr('pr_right') : tr('pr_wrong') + ' ' + q.ans);
    var ext = mk('p', 'prext', q.w + ' · ' + q.py + ' · ' + q.mean), nx = mk('button', 'start prnext', tr('pr_next'));
    nx.addEventListener('click', function () { PR.token++; prAsk(); window.scrollTo(0, 0); });
    PR.fbw.append(fb, ext, nx);
    if (o.ok) { var tok = PR.token; setTimeout(function () { if (PR.token === tok && PR.mode && current === 'practice') { prAsk(); } }, 1100); }
  }
  /* ----- type the pinyin: only the characters are shown, the learner types how they sound (tones do not matter) ----- */
  /* other correct readings of single characters (without tones); the main one comes from WORDS */
  var TYALT = { 长: 'zhang', 调: 'tiao', 地: 'di', 都: 'du', 重: 'chong', 了: 'liao', 的: 'di', 着: 'zhao zhuo', 行: 'hang', 率: 'shuai', 会: 'kuai', 大: 'dai', 差: 'chai ci', 角: 'jue', 和: 'huo hu', 薄: 'bo', 给: 'ji', 还: 'huan', 得: 'dei', 谁: 'shui', 那: 'nei', 哪: 'nei', 这: 'zhei', 便: 'pian', 血: 'xie', 露: 'lou', 落: 'la lao', 藏: 'zang', 熟: 'shou', 车: 'ju', 色: 'shai', 系: 'ji', 曾: 'zeng', 省: 'xing', 传: 'zhuan', 降: 'xiang', 朝: 'zhao', 说: 'shui', 盛: 'cheng', 圈: 'juan', 折: 'she', 咳: 'hai', 吓: 'xia', 强: 'jiang', 查: 'zha', 塞: 'se', 卡: 'qia', 单: 'shan chan', 弹: 'dan', 解: 'xie', 嗯: 'n ng', 数: 'shuo', 俩: 'liang', 称: 'chen', 提: 'di', 臭: 'xiu', 呢: 'ni', 埋: 'man', 度: 'duo', 哦: 'e', 亲: 'qing' };
  /* what was typed or the dictionary pinyin -> plain letters: no tones (marks or numbers), spaces, apostrophes or capitals; ü, u: and v are the same */
  function tyKey(s) {
    return String(s || '').normalize('NFKD').toLowerCase().replace(/u:/g, 'v').replace(/u([\u0300-\u036f]*)\u0308/g, 'v').replace(/[\u0300-\u036f]/g, '')
      .replace(/ɡ/g, 'g').replace(/ɑ/g, 'a').replace(/[\d\s.,;:'’‘ʼ`´"“”_·-]/g, '').replace(/([jqxy])v/g, '$1u');
  }
  function tyOK(w, typed) {
    var ok = {}, t1 = tyKey(typed);
    function add(k) { if (!k) return; ok[k] = 1; ok[k.replace(/v/g, 'u')] = 1; }   /* nü: nv or nu */
    WORDS[w][1].split('/').forEach(function (p) {
      var k = tyKey(p); add(k);
      if (w.length > 1 && w.slice(-1) === '儿' && /r$/.test(k)) add(k.slice(0, -1) + 'er');   /* nǎr: nar or naer */
    });
    if (TYALT[w]) TYALT[w].split(' ').forEach(add);
    return !!ok[t1];
  }
  function tyStart() {
    var K = window.zhKnown ? zhKnown().w : {}, pool = Object.keys(K).filter(function (w) { return WORDS[w]; }), few = pool.length < 8;
    if (few) {
      var add = function (w) { if (WORDS[w] && pool.indexOf(w) < 0) pool.push(w); };
      (TOPS[1] || []).slice(0, 4).forEach(function (T) { if (typeof T[5] === 'string') T[5].split(' ').forEach(add); });
      if (pool.length < 8) (LVW[1] || []).slice(0, 40).forEach(add);
    }
    PR = { mode: 'ty', pool: pool, few: few, bag: [], asked: 0, ok: 0, run: 0, best: 0, token: 0, locked: false, last: null, w: null };
    window.scrollTo(0, 0); prAsk();
  }
  function tyNext() {   /* every word once in random order, then a new round: all come up equally often */
    if (!PR.bag.length) { PR.bag = shuf2(PR.pool); if (PR.bag.length > 1 && PR.bag[PR.bag.length - 1] === PR.last) PR.bag.unshift(PR.bag.pop()); }
    return (PR.last = PR.w = PR.bag.pop());
  }
  function tyPage() {   /* the text box stays the same one for every word, so the phone keyboard stays open */
    pracEl.textContent = '';
    document.getElementById('title').textContent = modeName(); back.textContent = t2('prev');
    var top = mk('div', 'prtop'), sc = mk('span', 'prscore', prScore()), fin = mk('button', 'start ghost prfin', tr('pr_finish'));
    fin.addEventListener('click', prFinish); top.append(sc, fin);
    var big = mk('div', 'tybig'), form = mk('form', 'tyform'), inp = mk('input'), go = mk('button', 'start', ''), res = mk('div', 'tyres');
    big.lang = 'zh'; inp.type = 'text'; inp.placeholder = tr('pr_ty_ph'); inp.setAttribute('aria-label', tr('pr_ty_q'));
    [['autocomplete', 'off'], ['autocorrect', 'off'], ['autocapitalize', 'none'], ['spellcheck', 'false'], ['enterkeyhint', 'go']].forEach(function (a) { inp.setAttribute(a[0], a[1]); });
    go.type = 'submit'; res.setAttribute('aria-live', 'polite');
    form.append(inp, go); pracEl.append(top, mk('p', 'explain tyq', tr('pr_ty_q')), big, form, res);
    if (PR.few) pracEl.appendChild(mk('p', 'tynote', tr('pr_ty_few')));
    var sp = mk('div'), vv = window.visualViewport; pracEl.appendChild(sp);
    var typed = '', at = 0;
    function focus() { try { inp.focus({ preventScroll: true }); } catch (e) {} }
    /* small phones: when the open keyboard would hide the result, move the page up just enough (sp gives it room to move) */
    function fit() {
      if (!vv || !inp.isConnected) return;
      var kb = window.innerHeight - vv.height * vv.scale; sp.style.height = kb > 120 ? kb + 'px' : '';
      if (!PR.locked) return;
      var over = res.getBoundingClientRect().bottom + 6 - (vv.offsetTop + vv.height);
      if (over > 0) window.scrollBy(0, over);
    }
    if (vv) vv.addEventListener('resize', function f0() { if (inp.isConnected) fit(); else vv.removeEventListener('resize', f0); });
    function ask() {
      if (!PR.w || PR.locked) tyNext();   /* a language change redraws the page: the same word stays */
      PR.locked = false; typed = '';
      big.textContent = PR.w; big.style.fontSize = 'min(66px,' + Math.floor(80 / PR.w.length) + 'vw)';
      inp.value = ''; inp.className = ''; go.textContent = tr('pr_ty_chk');
      res.textContent = '';
      var idk = mk('button', 'tyidk', tr('pr_ty_idk')); idk.type = 'button'; keep(idk);
      idk.addEventListener('click', function () { answer(true); }); res.append(idk, mk('span', 'tynote', tr('pr_ty_v')));
      window.scrollTo(0, 0); focus();
    }
    function nudge(text) {
      var m = res.querySelector('.tynote'); if (m && text) { m.textContent = text; m.classList.add('bad'); }
      if (inp.animate) inp.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 220 });
      focus();
    }
    function answer(giveUp) {
      if (PR.locked) return;
      var k = tyKey(inp.value);
      if (!giveUp) { if (!k) { nudge(''); return; } if (/[^a-z]/.test(k)) { nudge(tr('pr_ty_lat')); return; } }   /* nothing typed, or Russian letters / characters: not counted as a mistake */
      var ok = !giveUp && tyOK(PR.w, inp.value);
      PR.locked = true; at = Date.now(); typed = inp.value; PR.asked++;
      if (ok) { PR.ok++; PR.run++; if (PR.run > PR.best) PR.best = PR.run; } else PR.run = 0;
      try { if (window.__zhPr) window.__zhPr(ok, PR.run); } catch (e) {}
      sc.textContent = prScore(); inp.className = ok ? 'ok' : 'bad'; go.textContent = tr('pr_next');
      var m = wm(PR.w); if (m.length > 90) m = m.slice(0, 88) + '…';
      res.textContent = '';
      res.append(mk('p', 'prfb ' + (ok ? 'ok' : 'bad'), tr(ok ? 'pr_right' : 'pr_ty_bad')), mk('p', 'typy', WORDS[PR.w][1].replace(/\d/g, '').replace('/', ' / ')), mk('p', 'prext', m));
      focus();
      fit();
    }
    /* buttons must not take the focus away from the text box, or the phone keyboard would close and open again */
    function keep(b) { b.addEventListener('mousedown', function (e) { e.preventDefault(); }); }
    keep(go);
    inp.addEventListener('input', function () { if (PR.locked) inp.value = typed; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!PR.locked) answer(false); else if (Date.now() - at > 300) ask();   /* a held Enter key must not skip the result */
    });
    ask();
  }
  function prFinish() {
    PR.token++;
    if (!PR.asked) { prExit(); return; }
    var mode = PR.mode, st = { a: PR.asked, ok: PR.ok, best: PR.best };
    pracEl.textContent = '';
    var c = mk('div', 'prsum'), g = mk('div', 'prgrid4');
    [[st.a, 'pr_answered'], [st.ok, 'pr_correct'], [Math.round(100 * st.ok / st.a) + '%', 'pr_acc'], [st.best, 'pr_best']].forEach(function (x) { var d = mk('div'); d.append(mk('b', '', String(x[0])), mk('span', '', tr(x[1]))); g.appendChild(d); });
    var more = mk('button', 'start', tr('pr_more')), other = mk('button', 'start ghost', tr('pr_other'));
    more.addEventListener('click', function () { prStart(mode); }); other.addEventListener('click', prExit);
    c.append(mk('div', 'big', '🎉'), mk('h3', '', tr('pr_done')), g); pracEl.append(c, more, other);
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', function (e) {
    if (current === 'practice' && PR.mode && e.target.closest && e.target.closest('#back')) { e.stopPropagation(); e.preventDefault(); prExit(); }
  }, true);

  /* ---------- productivity ---------- */
  var prodEl = mk('div'); prodEl.id = 'prodEl'; prodEl.hidden = true; page.appendChild(prodEl);
  var pdSel = null;
  function fmtDur(s) {
    s = Math.round(s || 0);
    if (s < 60) return s + ' ' + tr('tm_s');
    var m = Math.round(s / 60); if (m < 60) return m + ' ' + tr('tm_m');
    var h = Math.floor(m / 60); m = m % 60; return h + ' ' + tr('tm_h') + (m ? ' ' + m + ' ' + tr('tm_m') : '');
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function renderProd() {
    prodEl.textContent = '';
    var loc = lang === 'ru' ? 'ru-RU' : 'en-US', now = new Date(), tk = dkey(now), sn = streakNow();
    if (!pdSel || pdSel > tk) pdSel = tk;
    var hero = mk('div', 'pdhero' + (sn.reached ? ' on' : '')), hb = mk('div');
    hero.innerHTML = flameSvg();
    hb.append(mk('div', 'pdn', String(sn.n)), mk('div', 'pdl', tr('pd_streak')), mk('div', 'pdm', sn.reached ? tr('pd_ok') : (sn.n ? tr('pd_no') : tr('pd_zero'))));
    hero.appendChild(hb); prodEl.appendChild(hero);
    var month = mk('div', 'pdmonth'), strip = mk('div', 'pdstrip'), cells = {};
    prodEl.append(month, strip);
    for (var i = 89; i >= 0; i--) {
      (function (d) {
        var k = dkey(d), c = mk('button', 'dcell' + (hit(k) ? ' hit' : '') + (k === tk ? ' today' : ''));
        c.append(mk('span', 'dw', d.toLocaleDateString(loc, { weekday: 'short' })), mk('span', 'dn', String(d.getDate())));
        var di = mk('span', 'di'); if (hit(k)) di.innerHTML = flameSvg(); else di.appendChild(mk('i')); c.appendChild(di);
        c.dataset.k = k; c.addEventListener('click', function () { pdSel = k; paintSel(false); });
        cells[k] = c; strip.appendChild(c);
      })(addD(now, -i));
    }
    var card = mk('div', 'pdcard'); prodEl.appendChild(card);
    var all = Object.keys(ACT.d), total = 0, act = 0;
    all.forEach(function (k) { total += ACT.d[k].s || 0; if (hit(k)) act++; });
    var stats = mk('div', 'pdstats');
    [[String(bestStreak()), 'pd_best'], [String(act), 'pd_days'], [fmtDur(total), 'pd_total']].forEach(function (x) { var d = mk('div'); d.append(mk('b', '', x[0]), mk('span', '', tr(x[1]))); stats.appendChild(d); });
    prodEl.appendChild(stats);
    function paintSel(initial) {
      Object.keys(cells).forEach(function (k) { cells[k].classList.toggle('sel', k === pdSel); });
      var d = pkey(pdSel), r = ACT.d[pdSel] || { a: 0, s: 0 }, sk = hit(pdSel) ? streakAt(pdSel) : 0;
      month.textContent = cap(d.toLocaleDateString(loc, { month: 'long', year: 'numeric' }));
      card.textContent = '';
      var h = mk('h3', '', cap(d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' })) + (pdSel === tk ? ' · ' + tr('pd_today') : ''));
      var row = mk('div', 'pdrow'), a = mk('div'), b = mk('div', 'pdstreak' + (sk ? ' on' : ''));
      a.append(mk('div', 'k', tr('pd_time')), mk('div', 'v', fmtDur(r.s)));
      var bv = mk('div'); bv.append(mk('div', 'k', tr('pd_streakd')), mk('div', 'v', String(sk)));
      if (!sk) bv.appendChild(mk('div', 'vs', tr('pd_nostreak')));
      b.innerHTML = flameSvg(); b.appendChild(bv);
      row.append(a, b); card.append(h, row);
      var c = cells[pdSel]; if (c) strip.scrollLeft = c.offsetLeft - (strip.clientWidth - c.offsetWidth) / 2;
    }
    paintSel(true);
    requestAnimationFrame(function () { var c = cells[pdSel]; if (c) strip.scrollLeft = c.offsetLeft - (strip.clientWidth - c.offsetWidth) / 2; });
  }

  /* ---------- wire into show() ---------- */
  var _show11 = show;
  show = function (v) {
    var wasPrac = current === 'practice';
    _show11(v);
    var isP = v === 'practice', isD = v === 'prod';
    pracEl.hidden = !isP; prodEl.hidden = !isD;
    if (isP) { if (PR.mode && wasPrac) prAsk(); else prMenu(); }
    if (isD) { pdSel = null; renderProd(); back.textContent = tr('back'); }
    if (!isP && PR.mode) PR = { mode: null };
    paintDrawer(); paintStreak(false);
  };
  var _apply11 = applyLang;
  paintStreak(false);
  window.__zh = { ACT: ACT, streakNow: streakNow, bestStreak: bestStreak, kept: kept, saveAct: saveAct, paintStreak: paintStreak, dkey: dkey, addD: addD, pyTok: pyTok, pyBuild: pyBuild, toneOK: toneOK, prPool: prPool, setMode: function (m) { PR = { mode: m, pool: prPool(m), asked: 0, ok: 0, run: 0, best: 0, token: 0, locked: false, last: null }; return PR.pool.length; }, mk: function () { return prMake(); }, paintStreak: paintStreak };
})();

