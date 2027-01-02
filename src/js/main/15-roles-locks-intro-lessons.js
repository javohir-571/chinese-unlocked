  /* ===== v2: roles, level locks, introduction, interactive lessons ===== */
var ADMIN_CODE = null, ADM_OK = false, ROLE = 'admin', CLOUD_ROLE = 'student', PROG = {};
try { ADM_OK = localStorage.getItem('zh-cloud-adm') === '1'; ROLE = localStorage.getItem('zh-role') || 'admin'; PROG = JSON.parse(localStorage.getItem('zh-prog')) || {}; } catch (e) {}
function sv2() { try { localStorage.setItem('zh-admin-ok', ADM_OK ? '1' : '0'); localStorage.setItem('zh-role', ROLE); } catch (e) {} zhPut('zh-prog', PROG); }
/* everything unlocked: only for the owner and admins, and only while Test mode is on (Settings). Otherwise everyone sees the app as a student. */
function isAdm() { var t = false; try { t = localStorage.getItem('zh-testmode') === '1'; } catch (e) {} return ADM_OK && t; }
function unlocked(n) { return isAdm() || (!!PROG.intro && (n === 1 || !!PASSED[n - 1] || ((PROG.exam || {})[n - 1] || 0) >= 0.8)); }
function S2(k, e, r) { STR.en['v2_' + k] = e; STR.ru['v2_' + k] = r; }
function t2(k) { return tr('v2_' + k); }
function say2(m) { try { toast(m); } catch (e) { alert(m); } }
S2('cont', 'Continue', 'Продолжить'); S2('good', 'Correct!', 'Верно!'); S2('tryag', 'Not quite. Try again.', 'Не совсем. Попробуйте ещё.');
S2('locked', 'Locked: finish the previous level first.', 'Закрыто: сначала завершите предыдущий уровень.'); S2('intro', 'Introduction', 'Введение'); S2('check', 'Check', 'Проверить');
S2('fillQ', 'Fill in the missing word', 'Вставьте пропущенное слово'); S2('orderQ', 'Build the sentence', 'Составьте предложение'); S2('meanQ', 'What does it mean?', 'Что это значит?');
S2('trial', 'Student trial mode', 'Режим «студент»'); S2('owner', 'Owner', 'Владелец'); S2('studentTrial', 'Student (trial mode)', 'Студент (пробный режим)'); S2('restart', 'Restart lesson', 'Пройти заново'); S2('next', 'Next', 'Далее'); S2('prev', 'Back', 'Назад'); S2('role', 'Your role', 'Ваша роль'); S2('student', 'Student', 'Студент'); S2('admin', 'Admin', 'Админ');
S2('acode', 'Admin code', 'Код админа'); S2('unl', 'Unlock admin', 'Открыть админ-доступ'); S2('asw', 'Switch between Admin and Student view', 'Переключить вид Админ / Студент'); S2('toLv', 'Go to levels', 'К уровням');
S2('again', 'Try again', 'Ещё раз'); S2('passed', 'Introduction complete! HSK 1 is now unlocked.', 'Введение пройдено! HSK 1 открыт.'); S2('failed', 'Almost there. Look through the pages again and retry.', 'Почти. Просмотрите страницы ещё раз и попробуйте снова.'); S2('qz', 'Quick check', 'Мини-тест'); S2('score', 'Score', 'Результат');
STR.en.ttl_intro = 'Introduction'; STR.ru.ttl_intro = 'Введение';
var L2 = function (p) { return p[lang === 'ru' ? 1 : 0]; };

/* ---- locks + intro button on the levels screen ---- */
(function () {
  var ib = mk('button', 'item lv'), nmI = mk('span', 'name', ''), row = mk('span', 'lvrow'), trk = mk('span', 'track'), fl = mk('span', 'fill'), pc = mk('span', 'pct');
  trk.appendChild(fl); row.append(trk, pc); ib.append(nmI, row); ib._n = nmI; ib._f = fl; ib._p = pc;
  ib.addEventListener('click', function () { show('intro'); });
  lvs.insertBefore(ib, lvs.firstChild); window._introBtn = ib;
  for (var k = 1; k <= 6; k++) lvs.children[k].querySelector('.name').appendChild(mk('span', 'lk', '🔒'));
})();
function paintLevels() {
  var ib = window._introBtn; ib._n.textContent = '📖 ' + t2('intro'); ib._f.style.width = (PROG.intro ? 100 : 0) + '%'; ib._p.textContent = PROG.intro ? '100%' : '0%';
  for (var k = 1; k <= 6; k++) {
    var p = pct(k), b = lvs.children[k], ok = unlocked(k);
    var done = !!(window.zhLevelStats && zhLevelStats(k).done);   /* finished, or below the chosen start: “Passed” instead of a percentage */
    fills[k].style.width = (done ? 100 : p) + '%'; pcts[k].textContent = done ? t2('lp_pass') : p + '%';
    b.classList.toggle('locked', !ok); b.querySelector('.lk').hidden = ok;
  }
}
var introEl = mk('div'); introEl.hidden = true; document.getElementById('page').appendChild(introEl);
var _show = show;
show = function (v) {
  var m = /^hsk(\d)$/.exec(v || '');
  if (m && !unlocked(+m[1])) { say2(t2('locked')); return; }
  _show(v);
  introEl.hidden = v !== 'intro';
  if (v === 'intro') { document.getElementById('title').textContent = t2('intro'); back.textContent = tr('back').replace(/menu|меню/i, ''); back.textContent = lang === 'ru' ? 'К уровням' : 'Back to levels'; IS = 0; renderIntro(); }
  if (v === 'profile') paintRole();
};
document.addEventListener('click', function (e) { if (e.target === back && current === 'intro') { e.stopImmediatePropagation(); show('levels'); } }, true);

/* ---- roles ---- */
var roleBox = mk('div', 'tcard'); document.getElementById('profile').appendChild(roleBox);
function paintRole() {
  roleBox.textContent = ''; roleBox.appendChild(mk('p', 'qt', t2('role'))); roleBox.appendChild(mk('h3', 'sec', isAdm() ? t2('admin') : t2('student')));
  if (!ADM_OK) {
    var inp = mk('input', 'input'); inp.type = 'password'; inp.placeholder = t2('acode'); inp.style.marginTop = '12px';
    var b = mk('button', 'start', t2('unl'));
    b.addEventListener('click', function () { if (inp.value.trim().toLowerCase() === ADMIN_CODE) { ADM_OK = true; ROLE = 'admin'; sv2(); paintRole(); paintLevels(); } else say2(t2('tryag')); });
    roleBox.append(inp, b);
  } else {
    var b2 = mk('button', 'start', t2('asw'));
    b2.addEventListener('click', function () { ROLE = isAdm() ? 'student' : 'admin'; sv2(); paintRole(); paintLevels(); });
    roleBox.appendChild(b2);
  }
}

/* ---- shared exercise helpers ---- */
function quiz(host, prompt, opts, ans, done) {
  host.textContent = ''; host.appendChild(prompt);
  var box = mk('div', 'opts'), fb = mk('p', 'fb'), wrong = 0; host.append(box, fb);
  opts.forEach(function (o) {
    var b = mk('button', 'opt2'), l = mk('span', 'ol', o.l); if (o.z) l.lang = 'zh'; b.appendChild(l); if (o.s) b.appendChild(mk('span', 'os', o.s));
    b.addEventListener('click', function () {
      if (b.disabled) return;
      if (o.v === ans) { b.classList.add('ok'); [].forEach.call(box.children, function (x) { x.disabled = true; }); fb.textContent = '✓ ' + t2('good'); fb.className = 'fb ok'; host.appendChild(done(wrong === 0)); }
      else { b.classList.add('bad'); b.disabled = true; wrong++; fb.textContent = t2('tryag'); fb.className = 'fb bad'; }
    });
    box.appendChild(b);
  });
}
function orderEx(host, toks, py, mean, done) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('orderQ'))); var m = mk('div', 'mean'); m.appendChild(typeof mean === 'string' ? tl(mean) : mean); p.appendChild(m); host.appendChild(p);
  var ans = mk('div', 'answer'), bank = mk('div', 'bank'), fb = mk('p', 'fb'), wrong = 0; host.append(ans, bank, fb);
  var order = shuf(toks); if (toks.length > 1 && order.join() === toks.join()) order.reverse();
  var chk = mk('button', 'start', t2('check')); chk.disabled = true;
  order.forEach(function (w) {
    var c = mk('button', 'chip', w); c.lang = 'zh';
    c.addEventListener('click', function () { if (c.disabled) return; (c.parentNode === bank ? ans : bank).appendChild(c); chk.disabled = !ans.children.length; fb.textContent = ''; });
    bank.appendChild(c);
  });
  chk.addEventListener('click', function () {
    var g = [].map.call(ans.children, function (c) { return c.textContent; }).join(' ');
    if (validOrders(toks).indexOf(g) >= 0) { [].forEach.call(host.querySelectorAll('.chip'), function (c) { c.disabled = true; }); fb.textContent = '✓ ' + t2('good') + '  ' + (g === toks.join(' ') ? py : g.replace(/ /g, '')); fb.className = 'fb ok'; host.replaceChild(done(wrong === 0), chk); }
    else { wrong++; fb.textContent = t2('tryag'); fb.className = 'fb bad'; }
  });
  host.appendChild(chk);
}
function gl(w) { var x = WORDS[w]; return ((x[2] || '').split(';')[0] + '|' + ((typeof RU !== 'undefined' && RU[w]) || '').split(';')[0]).toLowerCase().replace(/\s+/g, ' ').trim(); }
function distract(ans, n, pool) {
  var g0 = WORDS[ans] ? gl(ans).split('|') : ['', ''], p0 = WORDS[ans] ? WORDS[ans][1].toLowerCase() : '';
  var u = shuf(pool.filter(function (w, i, a) { if (w === ans || !WORDS[w] || a.indexOf(w) !== i) return false; var g = gl(w).split('|'); return g[0] !== g0[0] && (!g[1] || g[1] !== g0[1]) && WORDS[w][1].toLowerCase() !== p0; })); return u.slice(0, n);
}
/* words whose first meaning is different in English and in Russian (for matching pairs) */
function uniqW(ws) { var seen = {}; return ws.filter(function (w) { var g = gl(w).split('|'), e = 'e' + g[0], r = 'r' + (g[1] || w); if (seen[e] || seen[r]) return false; seen[e] = seen[r] = 1; return true; }); }

/* ---- lesson list: translated name + icon + progress ---- */
var EMO = [[/greet|polite/i, '👋'], [/number|count|measure/i, '🔢'], [/introduc|name|yourself/i, '🙋'], [/family|people|friend/i, '👨‍👩‍👧'], [/time|date|day|calendar/i, '🕒'], [/food|eat|drink|restaurant|meal/i, '🍜'], [/place|direction|where|location|position/i, '📍'], [/verb|action|do\b/i, '🏃'], [/question|ask|how/i, '❓'], [/descri|adjective|weather|opposite/i, '🌤️'], [/shop|money|buy|price/i, '🛍️'], [/travel|transport|trip/i, '🚆'], [/health|body|doctor|hospital/i, '🩺'], [/work|job|office|business/i, '💼'], [/school|study|learn|educat/i, '📚'], [/home|house|room/i, '🏠'], [/hobby|sport|music|free/i, '🎵'], [/feel|emotion|mood/i, '😊'], [/nature|animal|plant/i, '🌳']];
function topicIcon(T, i) { if (T.rev) return '🔁'; for (var k = 0; k < EMO.length; k++) if (EMO[k][0].test(T[1])) return EMO[k][1]; return ['✨', '📖', '🧩', '💬', '🌟'][i % 5]; }
function lessonPct(i) { var p = PROG[tbk(i)]; return p && p.t ? Math.min(100, Math.round(p.d / p.t * 100)) : 0; }
function renderLessons() {
  lessonsEl.textContent = '';
  TOPICS.forEach(function (T, i) {
    var b = mk('button', 'item'), box = mk('span', 'lbox'), pc = lessonPct(i), trk = mk('span', 'mini'), f = mk('span', 'minif'); f.style.width = pc + '%'; trk.appendChild(f);
    box.append(mk('span', 'name', T[lang === 'ru' ? 2 : 1]), mk('span', 'desc', tr('words_n', T[5].split(' ').length) + ' · ' + pc + '%'), trk);
    b.append(mk('span', 'licon', topicIcon(T, i)), box);
    if (pc >= 100 || TB[tbk(i)] >= 0.8) b.appendChild(mk('span', 'tick'));
    b.addEventListener('click', function () { show('topic:' + i); });
    lessonsEl.appendChild(b);
  });
}

/* ---- interactive lesson: short theory -> practice -> theory -> practice ---- */
var STEP = {};
function exCard(e) {
  var a = e.split('|'), toks = a[0].split(' '), c = mk('div', 'ex');
  var z = mk('div', 'exz', toks.map(function (t) { return t.split(':')[0]; }).join('') + (PUNCT[a[1].slice(-1)] || '')); z.lang = 'zh';
  var mm = mk('div', 'mean'); mm.appendChild(tl(a[2])); c.append(z, mk('div', 'py', a[1]), mm);
  var bd = mk('div', 'bd');
  toks.forEach(function (t) {
    var p = t.split(':'), w = p[0]; if (w === '，') return;
    var k = mk('button', 'tk'); k.addEventListener('click', function () { openHz(w); });
    var zz = mk('span', 'tkz', w); zz.lang = 'zh'; var known = WORDS[w], tkm = mk('span', 'tkm');
    if (known) tkm.textContent = wm(w).split(';')[0]; else tkm.appendChild(tl((p[2] || '').replace(/_/g, ' ')));
    k.append(zz, mk('span', 'tkp', known ? known[1] : (p[1] || '').replace(/_/g, ' ')), tkm); bd.appendChild(k);
  });
  c.appendChild(bd); return c;
}
S2('wordsHead', 'Words in this lesson', 'Слова этого урока'); S2('wordsSub', 'Meet these words first. Every example below uses only words you have met so far. Tap a word to see how it is written.', 'Сначала познакомьтесь с этими словами. В примерах ниже используются только слова, которые вы уже встретили. Нажмите на слово, чтобы увидеть, как оно пишется.');
function lessonSteps(i) {
  var T = TOPICS[i], ru = lang === 'ru', st = [{ k: 'intro', text: T[ru ? 4 : 3] }];
  if (curLv === 1) st.push({ k: 'words' });
  if (curLv > 1) seedL2(); else seedL1();
  var D = deepOf(i) || [], kw = T[5].split(' ').filter(function (w) { return WORDS[w]; });
  D.forEach(function (S) {
    st.push({ k: 'theory', S: S, ex: exOf(i, S) });
    exOf(i, S).slice(0, 2).forEach(function (e, j) {
      var a = e.split('|'), toks = a[0].split(' ').map(function (t) { return t.split(':')[0]; }).filter(function (w) { return w !== '，'; }), c = toks.filter(function (w) { return WORDS[w]; });
      if (j === 0 && c.length) st.push({ k: 'fill', toks: toks, ans: c[Math.floor(c.length / 2)], mean: a[2] });
      if (toks.length >= 2 && (toks.length >= 3 || j === 1)) st.push({ k: 'order', toks: toks, py: a[1], mean: a[2] });
    });
  });
  kw.slice(0, 5).forEach(function (w) { st.push({ k: 'mean', w: w }); });
  st.push({ k: 'chars' }, { k: 'review' }); return st;
}
function renderTopic(i) {
  var st = lessonSteps(i), key = tbk(i), N = st.length - 1, idx = STEP[key];
  if (idx == null) { var pr = PROG[key]; idx = pr && pr.d < N ? pr.d : 0; }
  topicEl.textContent = '';
  var bar = mk('div', 'lbar'), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'), pc = mk('span', 'pc'), stage = mk('div'), pool = (TOPICS[i][5].split(' ')).concat((curLv === 1 && i < 10) || (curLv >= 2 && curLv <= 5) ? Object.keys(knownL(curLv, i).w).filter(function (w) { return WORDS[w]; }) : (LVW[curLv] || []));
  trk.appendChild(fl); bar.append(trk, pc); topicEl.append(bar, stage);
  if (isAdm()) bar.addEventListener('click', function () { go(Math.min(idx + 1, N)); });
  var solo = null;
  function backBtn() { var pv = mk('button', 'start ghost', t2('prev')); pv.addEventListener('click', function () { go(idx - 1); window.scrollTo(0, 0); }); return pv; }
  function cont(first) {
    var b = mk('button', 'start', t2('cont')); b.addEventListener('click', function () { go(idx + 1); window.scrollTo(0, 0); });
    if (!(idx > 0)) return b;
    if (solo && solo.parentNode) solo.parentNode.removeChild(solo);   // the lone Back button gives way to the Back + Continue pair
    var nav = mk('div', 'nav2'); nav.append(backBtn(), b); return nav;
  }
  function go(k) {
    idx = STEP[key] = k; solo = null; var old = PROG[key] || { d: 0 }; PROG[key] = { d: Math.max(k, old.d), t: N }; sv2();
    var p = Math.round(100 * k / N); fl.style.width = p + '%'; pc.textContent = p + '%'; stage.textContent = '';
    var s = st[k], card = mk('div', 'tcard');
    if (s.k === 'intro') {
      card.append(mk('span', 'tem', topicIcon(TOPICS[i], i)), mk('h3', 'sec', TOPICS[i][lang === 'ru' ? 2 : 1]));
      var b0 = mk('div', 'bub'); b0.appendChild(tl(annot(s.text))); card.appendChild(b0); stage.append(card, cont());
    } else if (s.k === 'words') {
      card.append(mk('span', 'tem', '🔤'), mk('h3', 'sec', t2('wordsHead'))); card.appendChild(mk('div', 'bub', t2('wordsSub')));
      var ulw = mk('ul', 'list'); TOPICS[i][5].split(' ').forEach(function (w) { if (!WORDS[w]) return; var li = mk('li', 'kw'), hz = mk('span', 'hz', w); hz.lang = 'zh'; var d = mk('span'); d.append(mk('span', 'py', WORDS[w][1]), mk('span', 'mean', wm(w))); li.append(hz, d); li.style.cursor = 'pointer'; li.addEventListener('click', function () { openHz(w); }); ulw.appendChild(li); });
      stage.append(card, ulw, cont());
    } else if (s.k === 'theory') {
      var h = mk('h3', 'sec'); h.appendChild(tl(annot(s.S[0]))); card.append(mk('span', 'tem', '💡'), h);
      s.S[1].split('\n').forEach(function (part) {
        var ss = part.match(/[^.!?]+[.!?]+[”’)]*\s*|[^.!?]+$/g) || [part];
        for (var q = 0; q < ss.length; q += 2) { var bb = mk('div', 'bub'); bb.appendChild(tl(annot(ss.slice(q, q + 2).join(' ').trim()))); card.appendChild(bb); }
      });
      stage.appendChild(card); s.ex.forEach(function (e) { stage.appendChild(exCard(e)); }); stage.appendChild(cont());
    } else if (s.k === 'fill') {
      var pr2 = mk('div', 'qp'); pr2.appendChild(mk('p', 'qt', t2('fillQ'))); var sn = mk('div', 'exz sent', s.toks.map(function (w) { return w === s.ans ? '＿＿' : w; }).join('')); sn.lang = 'zh'; var mq = mk('div', 'mean'); mq.appendChild(tl(s.mean)); pr2.append(sn, mq);
      var op = shuf([s.ans].concat(distract(s.ans, 3, pool))).map(function (w) { return { v: w, l: w, s: WORDS[w][1], z: 1 }; });
      var host = mk('div'); stage.appendChild(host); quiz(host, pr2, op, s.ans, function () { sn.textContent = s.toks.join(''); return cont(); });
    } else if (s.k === 'order') {
      var h2 = mk('div'); stage.appendChild(h2); orderEx(h2, s.toks, s.py, s.mean, cont);
    } else if (s.k === 'mean') {
      var pq = mk('div', 'qp'); pq.appendChild(mk('p', 'qt', t2('meanQ'))); var big = mk('div', 'exz sent', s.w); big.lang = 'zh'; pq.append(big, mk('div', 'py', WORDS[s.w][1]));
      var cor = wm(s.w).split(';')[0], op2 = shuf([s.w].concat(distract(s.w, 3, pool))).map(function (w) { return { v: w, l: wm(w).split(';')[0] }; });
      var h3 = mk('div'); stage.appendChild(h3); quiz(h3, pq, op2, s.w, cont);
    } else if (s.k === 'chars') {
      var n0 = topicEl.childNodes.length; whySec(i); while (topicEl.childNodes.length > n0) stage.appendChild(topicEl.childNodes[n0]); stage.appendChild(cont());
    } else {
      stage.appendChild(mk('div', 'tcard')).append(mk('span', 'tem', '🎉'), mk('h3', 'sec', TOPICS[i][lang === 'ru' ? 2 : 1]));
      stage.appendChild(mk('h3', 'sec', tr('kw'))); var ul = mk('ul', 'list');
      TOPICS[i][5].split(' ').forEach(function (w) { if (!WORDS[w]) return; var li = mk('li', 'kw'), hz = mk('span', 'hz', w); hz.lang = 'zh'; var d = mk('span'); d.append(mk('span', 'py', WORDS[w][1]), mk('span', 'mean', wm(w))); li.append(hz, d); ul.appendChild(li); });
      stage.appendChild(ul); stage.appendChild(mk('h3', 'sec', tr('exs'))); TOPICS[i][6].forEach(function (e) { var a = e.split('|'), c = mk('div', 'ex'), z = mk('div', 'exz', a[0]); z.lang = 'zh'; c.append(z, mk('div', 'py', a[1]), mk('div', 'mean', a[lang === 'ru' ? 3 : 2])); stage.appendChild(c); });
      var n1 = topicEl.childNodes.length; addTestBtn(i); while (topicEl.childNodes.length > n1) stage.appendChild(topicEl.childNodes[n1]);
      var rs = mk('button', 'start ghost', t2('restart')); rs.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)'; rs.addEventListener('click', function () { go(0); window.scrollTo(0, 0); }); var nv = mk('div', 'nav2'); nv.append(backBtn(), rs); stage.appendChild(nv);
    }
    if (k > 0 && (s.k === 'fill' || s.k === 'order' || s.k === 'mean')) { solo = mk('div', 'nav2'); solo.appendChild(backBtn()); stage.appendChild(solo); }   // Back stays available before the exercise is answered
    ruFill(topicEl);
  }
  go(idx);
}

/* ---- Introduction ---- */
var IS = 0;
var IP = [
  { e: '🌏', t: ['What is Chinese?', 'Что такое китайский?'], b: ['Chinese (Mandarin, 普通话 pǔtōnghuà) is spoken by over a billion people. It is the main language of China and Taiwan and one of the official languages of Singapore.\nSpoken dialects differ a lot, but everyone reads and writes the same characters.\nHSK is the official Chinese exam. This app follows its levels, from HSK 1 (beginner) upward.', 'Китайский (путунхуа, 普通话 pǔtōnghuà) — язык более миллиарда людей. Это основной язык Китая и Тайваня и один из официальных языков Сингапура.\nУстные диалекты сильно различаются, но читают и пишут все одними и теми же иероглифами.\nHSK — официальный экзамен по китайскому. Приложение построено по его уровням: от HSK 1 (начальный) и выше.'] },
  { e: '✍️', t: ['Characters, not letters', 'Иероглифы, а не буквы'], b: ['Chinese has no alphabet. It is written with characters (汉字 hànzì). One character is one syllable and usually carries a meaning.\nWords are built from characters like blocks. About 3,000 characters cover almost everything in daily life, so you never need to learn “all of them”.', 'В китайском нет алфавита. Пишут иероглифами (汉字 hànzì). Один иероглиф — один слог, и обычно у него есть значение.\nСлова строятся из иероглифов, как из кубиков. Около 3000 иероглифов покрывают почти всё в повседневной жизни, так что учить «все» не нужно.'] },
  { e: '🖼️', t: ['Characters began as pictures', 'Иероглифы начинались с рисунков'], b: ['Many old characters were drawings of real things. Over time the drawings became simple strokes, but you can still see the picture.\n人 looks like a person standing on two legs. 山 has three peaks. 口 is an open mouth. 日 is the sun and 月 a crescent moon.\nOther characters join pictures to make an idea: sun + moon = bright, two trees = woods, woman + child = good.', 'Многие древние иероглифы были рисунками реальных предметов. Со временем рисунки превратились в простые черты, но картинку всё ещё видно.\n人 похож на стоящего человека на двух ногах. У 山 три вершины. 口 — открытый рот. 日 — солнце, а 月 — месяц.\nДругие иероглифы соединяют картинки в идею: солнце + луна = яркий, два дерева = роща, женщина + ребёнок = хорошо.'], v: [['人', '🧍', ['person', 'человек']], ['山', '⛰️', ['mountain', 'гора']], ['口', '👄', ['mouth', 'рот']], ['日', '☀️', ['sun', 'солнце']], ['月', '🌙', ['moon', 'луна']], ['木', '🌳', ['tree', 'дерево']], ['火', '🔥', ['fire', 'огонь']], ['水', '💧', ['water', 'вода']]], w: [['明', '日 + 月', ['bright', 'яркий']], ['林', '木 + 木', ['woods', 'роща']], ['好', '女 + 子', ['good', 'хороший']]] },
  { e: '🧩', t: ['Strokes and keys', 'Черты и ключи'], b: ['Every character is drawn with strokes in a fixed order: generally left to right and top to bottom.\nCharacters are made of smaller parts. The part that hints at the meaning is called the key (radical).\nMost characters combine a meaning part and a sound part. For example 妈 (mā, mom) = 女 (woman, the meaning) + 马 (mǎ, the sound). This app shows you these parts in every lesson.', 'Каждый иероглиф пишется чертами в определённом порядке: как правило, слева направо и сверху вниз.\nИероглифы состоят из более мелких частей. Часть, подсказывающая смысл, называется ключом (радикалом).\nБольшинство иероглифов соединяют часть-смысл и часть-звук. Например, 妈 (mā, мама) = 女 (женщина, смысл) + 马 (mǎ, звук). В каждом уроке приложение показывает эти части.'], v: [['妈', '女 + 马', ['mom', 'мама']]] },
  { e: '🔤', t: ['Pinyin: how to read it', 'Пиньинь: как читать'], b: ['Pinyin (拼音) writes Chinese sounds with Latin letters. It is a pronunciation guide, not a different language. Learners use it to read characters aloud.\nThe letters do not always sound like they do in English or Russian, and a letter can sound different depending on where it stands in a syllable. You do not need to memorize a pronunciation chart now: in every lesson each word comes with its pinyin, and you can listen to it with the speaker button, so the sounds become familiar step by step.\nThe small marks above vowels (ā á ǎ à) are tone marks. You will meet them on the next page.', 'Пиньинь (拼音) записывает звуки китайского латинскими буквами. Это подсказка по произношению, а не другой язык. По нему учатся читать иероглифы вслух.\nБуквы не всегда звучат так, как в английском или русском, а одна и та же буква может звучать по-разному в зависимости от места в слоге. Заучивать таблицу произношения сейчас не нужно: в каждом уроке у слова есть пиньинь, и его можно послушать кнопкой с динамиком, так что звуки станут привычными шаг за шагом.\nМаленькие знаки над гласными (ā á ǎ à) — это знаки тонов. Вы познакомитесь с ними на следующей странице.'] },
  { e: '🎵', t: ['The four tones', 'Четыре тона'], b: ['Chinese is a tonal language: the pitch of your voice changes the meaning. Mandarin has four tones and a light neutral tone.\n1st: high and flat. 2nd: rises, like a question. 3rd: low, dips down (and rises again only when said alone or slowly). 4th: falls sharply, like a command. The tone mark sits over the vowel.\nSame syllable, different tone, different word. When two 3rd tones meet, the first one becomes a 2nd: nǐ hǎo is said “ní hǎo”.', 'Китайский — тональный язык: высота голоса меняет значение. В путунхуа четыре тона и лёгкий нейтральный.\n1-й: высокий ровный. 2-й: растёт, как в вопросе. 3-й: низкий, идёт вниз (и снова вверх, только если слово говорят отдельно или медленно). 4-й: резко падает, как команда. Знак тона ставится над гласной.\nОдин слог, разный тон — разное слово. Когда рядом два 3-х тона, первый становится 2-м: nǐ hǎo произносят «ní hǎo».'], v: [['mā', '<svg viewBox="0 0 44 30"><path d="M4 6H40"/></svg>', ['妈 mom', '妈 мама']], ['má', '<svg viewBox="0 0 44 30"><path d="M4 24L40 6"/></svg>', ['麻 hemp', '麻 конопля']], ['mǎ', '<svg viewBox="0 0 44 30"><path d="M4 8Q14 32 22 26T40 4"/></svg>', ['马 horse', '马 лошадь']], ['mà', '<svg viewBox="0 0 44 30"><path d="M4 5L40 25"/></svg>', ['骂 scold', '骂 ругать']], ['ma', '<svg viewBox="0 0 44 30"><circle cx="22" cy="20" r="3"/></svg>', ['吗 (particle)', '吗 (частица)']]] },
  { e: '🧱', t: ['Grammar is simpler than you think', 'Грамматика проще, чем кажется'], b: ['Verbs never change: no tenses, no “he goes / I go”. Nouns look the same for one or many (only words for people can take 们 men), and there are no articles (a / the).\nThe basic order is like English: subject + verb + object. Time words come before the verb. To ask a yes/no question, add 吗 (ma) at the end.\nWhen counting, a measure word goes between the number and the noun, like “three sheets of paper”.', 'Глаголы не изменяются: нет времён и спряжений. Существительные одинаковы для одного и многих (только слова о людях могут получить 们 men), артиклей нет.\nБазовый порядок слов как в английском: подлежащее + глагол + дополнение. Слова времени стоят перед глаголом. Чтобы задать вопрос «да/нет», добавьте 吗 (ma) в конце.\nПри счёте между числом и существительным ставится счётное слово, как в «три листа бумаги».'] },
  { e: '📱', t: ['How this app works', 'Как работает приложение'], b: ['Each lesson gives a little theory, then practice: fill the gap, build the sentence, pick the meaning. Your progress bar fills as you go.\nCharacter breakdowns show how each character is built.\nLevels unlock in order: finish this introduction to open HSK 1, then pass a level’s final exam (80%+) to open the next.', 'Каждый урок — немного теории, затем практика: вставить пропуск, составить предложение, выбрать значение. Полоса прогресса заполняется по ходу.\nРазборы иероглифов показывают, как устроен каждый знак.\nУровни открываются по порядку: пройдите введение, чтобы открыть HSK 1, затем сдайте итоговый экзамен уровня (80%+), чтобы открыть следующий.'] }
];
var IQ = [
  { q: ['How many main tones does Mandarin have?', 'Сколько основных тонов в путунхуа?'], o: [['2', '2'], ['4', '4'], ['6', '6'], ['8', '8']], a: 1 },
  { q: ['The character 人 looks like…', 'Иероглиф 人 похож на…'], o: [['a standing person', 'стоящего человека'], ['a tree', 'дерево'], ['a mountain', 'гору'], ['the sun', 'солнце']], a: 0 },
  { q: ['What is pinyin?', 'Что такое пиньинь?'], o: [['Latin letters that show pronunciation', 'Латинские буквы, показывающие произношение'], ['A type of character', 'Вид иероглифа'], ['A dialect', 'Диалект'], ['A tone', 'Тон']], a: 0 },
  { q: ['mā, má, mǎ, mà differ by…', 'mā, má, mǎ, mà отличаются…'], o: [['tone', 'тоном'], ['speed', 'скоростью'], ['volume', 'громкостью'], ['nothing', 'ничем']], a: 0 },
  { q: ['Do Chinese verbs change for tense?', 'Меняются ли китайские глаголы по временам?'], o: [['Yes, like English', 'Да, как в английском'], ['No, they stay the same', 'Нет, остаются неизменными'], ['Only in questions', 'Только в вопросах'], ['Only with numbers', 'Только с числами']], a: 1 },
  { q: ['In 妈, what do the two parts show?', 'Что показывают две части в 妈?'], o: [['Meaning and sound', 'Смысл и звук'], ['Only the tone', 'Только тон'], ['Two numbers', 'Два числа'], ['Nothing', 'Ничего']], a: 0 }
];
function tiles(arr) {
  var g = mk('div', 'tiles');
  arr.forEach(function (t) {
    var d = mk('div', 'tile'), b = mk('b', null, t[0]); b.lang = 'zh'; d.appendChild(b);
    var i = mk('i'); if (t[1].indexOf('<svg') === 0) { i.innerHTML = t[1]; } else i.textContent = t[1]; d.append(i, mk('small', null, L2(t[2]))); g.appendChild(d);
  });
  return g;
}
function renderIntro() {
  introEl.textContent = ''; var N = IP.length + 1, bar = mk('div', 'lbar'), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'), pc = mk('span', 'pc');
  var p = Math.round(100 * IS / N); fl.style.width = p + '%'; pc.textContent = p + '%'; trk.appendChild(fl); bar.append(trk, pc); introEl.appendChild(bar);
  if (IS < IP.length) {
    var P = IP[IS], c = mk('div', 'tcard'); c.append(mk('span', 'tem', P.e), mk('h3', 'sec', L2(P.t)));
    L2(P.b).split('\n').forEach(function (x) { c.appendChild(mk('div', 'bub', x)); });
    if (P.v) c.appendChild(tiles(P.v)); if (P.w) c.appendChild(tiles(P.w)); introEl.appendChild(c);
    var nav = mk('div', 'nav2');
    if (IS > 0) { var pv = mk('button', 'start ghost', t2('prev')); pv.addEventListener('click', function () { IS--; renderIntro(); window.scrollTo(0, 0); }); nav.appendChild(pv); }
    var nx = mk('button', 'start', t2('next')); nx.addEventListener('click', function () { IS++; renderIntro(); window.scrollTo(0, 0); }); nav.appendChild(nx); introEl.appendChild(nav);
  } else introQuiz();
}
function introQuiz() {
  var qi = 0, score = 0, host = mk('div'); introEl.appendChild(host);
  function bar(f) { var p = Math.round(100 * (IP.length + f) / (IP.length + 1)) + '%'; introEl.querySelector('.pbf').style.width = p; introEl.querySelector('.pc').textContent = p; }
  function ask() {
    bar(qi < IQ.length ? qi / IQ.length : score >= 4 ? 1 : 0);
    if (qi >= IQ.length) {
      var ok = score >= 4, c = mk('div', 'tcard'); c.append(mk('span', 'tem', ok ? '🎉' : '📚'), mk('h3', 'sec', t2('score') + ': ' + score + '/' + IQ.length), mk('div', 'bub', ok ? t2('passed') : t2('failed')));
      if (ok) { PROG.intro = true; sv2(); paintLevels(); }
      var b = mk('button', 'start', ok ? t2('toLv') : t2('again')); b.addEventListener('click', function () { if (ok) show('levels'); else { IS = 0; renderIntro(); window.scrollTo(0, 0); } });
      host.textContent = ''; host.append(c, b); return;
    }
    var Q = IQ[qi], pq = mk('div', 'qp'); pq.append(mk('p', 'qt', t2('qz') + ' ' + (qi + 1) + '/' + IQ.length), mk('h3', 'sec', L2(Q.q)));
    var ops = Q.o.map(function (o, k) { return { v: k, l: L2(o) }; });
    quiz(host, pq, ops, Q.a, function (first) { if (first) score++; var b = mk('button', 'start', t2('cont')); b.addEventListener('click', function () { qi++; ask(); window.scrollTo(0, 0); }); return b; });
  }
  ask();
}

  /* ===== v3: exams, lesson links, stroke fix ===== */
S2('locked', 'Locked: pass the previous level’s final exam (80%+) first.', 'Закрыто: сначала сдайте итоговый экзамен предыдущего уровня на 80%+.');
S2('exam', 'Final exam', 'Итоговый экзамен'); S2('exLock', '🔒 Unlocks at %need%% level progress (now %now%%)', '🔒 Откроется при %need%% прогресса уровня (сейчас %now%%)');
S2('exBest', 'Best: {n}%', 'Лучший: {n}%'); S2('exPass', 'Score 80%+ to unlock the next level', 'Наберите 80%+, чтобы открыть следующий уровень');
S2('revQ', 'Which character matches this meaning?', 'Какой иероглиф подходит к этому значению?'); S2('pyQ', 'Choose the correct pinyin', 'Выберите правильный пиньинь');
S2('typeQ', 'Type the pinyin (tone marks optional)', 'Введите пиньинь (знаки тона необязательны)'); S2('matchQ', 'Match the pairs', 'Соедините пары');
S2('inlessons', 'Learn it in a lesson', 'Изучить в уроке'); S2('weak', 'Review these lessons:', 'Повторите эти уроки:'); S2('exPassed', 'Exam passed! The next level is unlocked.', 'Экзамен сдан! Следующий уровень открыт.'); S2('exAll', 'Congratulations! You passed the HSK 6 exam, the last level of the app. You have completed every level from HSK 1 to HSK 6!', 'Поздравляем! Вы сдали экзамен HSK 6 — последний уровень приложения. Вы прошли все уровни с HSK 1 по HSK 6!');
S2('exFail', 'You need 80% to pass. Review and try again.', 'Для сдачи нужно 80%. Повторите материал и попробуйте снова.'); S2('retake', 'Retake exam', 'Пересдать'); S2('toLevel', 'Back to level', 'К уровню');

var examEl = mk('div'); examEl.hidden = true; document.getElementById('page').appendChild(examEl);
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ü|v/g, 'u').replace(/[^a-z]/g, ''); }
function typeEx(host, w, done) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('typeQ'))); var big = mk('div', 'exz sent', w); big.lang = 'zh';
  var inp = mk('input', 'input'); inp.autocapitalize = 'off'; inp.autocomplete = 'off'; inp.spellcheck = false; var fb = mk('p', 'fb'), wrong = 0, chk = mk('button', 'start', t2('check'));
  chk.addEventListener('click', function () {
    if (norm(inp.value) === norm(WORDS[w][1])) { fb.textContent = '✓ ' + WORDS[w][1]; fb.className = 'fb ok'; inp.disabled = true; p.replaceChild(done(wrong === 0), chk); }
    else { wrong++; if (wrong >= 2) { fb.textContent = WORDS[w][1]; fb.className = 'fb bad'; inp.disabled = true; p.replaceChild(done(false), chk); } else { fb.textContent = t2('tryag'); fb.className = 'fb bad'; } }
  });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk.click(); });
  p.append(big, mk('div', 'mean', wm(w).split(';')[0]), inp, fb, chk); host.appendChild(p);
}
function matchEx(host, ws, done) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('matchQ')));
  var g = mk('div', 'opts'), A = mk('div'), B = mk('div'), fb = mk('p', 'fb'), sel = null, left = ws.length, wrong = 0; A.style.cssText = B.style.cssText = 'display:flex;flex-direction:column;gap:10px'; g.append(A, B); p.append(g, fb); host.appendChild(p);
  ws.forEach(function (w) { var b = mk('button', 'opt2'), l = mk('span', 'ol', w); l.lang = 'zh'; b.append(l, mk('span', 'os', WORDS[w][1])); b._w = w; b.addEventListener('click', function () { if (b.disabled) return; if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); }); A.appendChild(b); });
  shuf(ws).forEach(function (w) {
    var b = mk('button', 'opt2'); b.appendChild(mk('span', 'ol', wm(w).split(';')[0]));
    b.addEventListener('click', function () {
      if (b.disabled || !sel) return;
      if (sel._w === w) { sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); sel.disabled = b.disabled = true; sel = null; if (--left === 0) { fb.textContent = '✓ ' + t2('good'); fb.className = 'fb ok'; host.appendChild(done(wrong === 0)); } }
      else { wrong++; fb.textContent = t2('tryag'); fb.className = 'fb bad'; sel.classList.remove('sel'); sel = null; }
    });
    B.appendChild(b);
  });
}
/* ---- HSK 1 lessons: only use words the learner has met so far ---- */
var KNOWN1 = null;
function known1(i) {
  if (!KNOWN1) { KNOWN1 = []; var s = {}, c = {}; TOPS[1].forEach(function (T) { T[5].split(' ').forEach(function (w) { s[w] = 1; for (var k = 0; k < w.length; k++) c[w[k]] = 1; }); KNOWN1.push({ w: Object.assign({}, s), c: Object.assign({}, c) }); });
    /* the extra lessons (11 and later) come after all the main HSK 1 words have been taught */
    KNOWN1.forEach(function (K, ix) { if (ix >= 10 && LVW[1]) LVW[1].forEach(function (w) { K.w[w] = 1; for (var k = 0; k < w.length; k++) K.c[w[k]] = 1; }); }); }
  return KNOWN1[Math.min(i, KNOWN1.length - 1)];
}
/* HSK 2-5: words the learner has met = all words of the earlier levels + words taught in this level's lessons so far */
var KNOWNL = {};
function knownL(lv, i) {
  if (lv === 1) return known1(i);
  if (!KNOWNL[lv]) {
    var s = {}, c = {}; function add(w) { s[w] = 1; for (var k = 0; k < w.length; k++) c[w[k]] = 1; }
    for (var n = 1; n < lv; n++) (LVW[n] || []).forEach(add);
    KNOWNL[lv] = (TOPS[lv] || []).map(function (T) { (T[5] || '').split(' ').forEach(function (w) { if (w) add(w); }); return { w: Object.assign({}, s), c: Object.assign({}, c) }; });
  }
  return KNOWNL[lv][Math.min(i, KNOWNL[lv].length - 1)];
}
function exOf(i, S) {
  if (curLv < 1 || curLv > 5 || !TOPS[curLv] || !TOPS[curLv][i] || !S[2]) return S[2];
  var kn = knownL(curLv, i), txt = (S[0] || '') + ' ' + (S[1] || '');
  function unknown(e) {
    return e.split('|')[0].split(' ').filter(function (t) {
      var w = t.split(':')[0];
      if (!w || /^[，。？！、,.?!]+$/.test(w) || kn.w[w] || txt.indexOf(w) >= 0) return false;
      return !(w.length > 1 && [].every.call(w, function (ch) { return kn.c[ch] && kn.w[ch]; }));
    }).length;
  }
  var ok = S[2].filter(function (e) { return unknown(e) === 0; });
  if (curLv === 1 || ok.length || !S[2].length) return ok;
  /* HSK 2-5: never leave a section without examples - keep the one or two that are closest to what the learner knows */
  var sc = S[2].map(function (e) { return [e, unknown(e)]; }), best = Math.min.apply(null, sc.map(function (x) { return x[1]; }));
  return sc.filter(function (x) { return x[1] === best; }).slice(0, 2).map(function (x) { return x[0]; });
}

/* ---- word orders that are also correct (time words, 和) ---- */
var TIMEW = {}, NUMW = {}, SUBJW = {};
'今天 明天 昨天 现在 后天 前天 每天 早上 晚上 上午 下午 中午 今年 明年 去年 周末 今晚 明晚 昨晚 星期一 星期二 星期三 星期四 星期五 星期六 星期日 星期天 周一 周二 周三 周四 周五 周六 周日'.split(' ').forEach(function (w) { TIMEW[w] = 1; });
'一 二 两 三 四 五 六 七 八 九 十 十一 十二'.split(' ').forEach(function (w) { NUMW[w] = 1; });
'我 你 他 她 它 我们 你们 他们 她们 大家 您'.split(' ').forEach(function (w) { SUBJW[w] = 1; });
function tbEnd(t, i) {
  var j = i;
  while (j < t.length) {
    if (TIMEW[t[j]]) { j++; continue; }
    if (t[j] === '每' && t[j + 1] === '天') { j += 2; continue; }
    if (NUMW[t[j]] && t[j + 1] === '点') { j += 2; if (t[j] === '半') j++; else if (NUMW[t[j]] && t[j + 1] === '分') j += 2; continue; }
    break;
  }
  return j;
}
function validOrders(t) {
  var out = [t.join(' ')], j = tbEnd(t, 0), k;
  if (t.length === 2 && t[0] === '谢谢' && SUBJW[t[1]]) out.push('谢谢');   /* “Thank you.”: 谢谢 alone is right too */
  if (j > 0 && j < t.length && SUBJW[t[j]] && t[j + 1] !== '的' && !SUBJW[t[j + 1]]) out.push([t[j]].concat(t.slice(0, j), t.slice(j + 1)).join(' '));
  else if (t.length > 2 && SUBJW[t[0]]) { k = tbEnd(t, 1); if (k > 1 && k < t.length) out.push(t.slice(1, k).concat([t[0]], t.slice(k)).join(' ')); }
  if (t.length > 3 && SUBJW[t[0]] && t[1] === '和' && SUBJW[t[2]]) out.push([t[2], '和', t[0]].concat(t.slice(3)).join(' '));
  /* noun subjects too: 这 批 货 明天 到 = 明天 这 批 货 到 (a time word may stand before or after the subject) */
  var m = tbEnd(t, 0), p;
  if (m > 0 && m < t.length) { p = subjEnd(t, m); if (p > m && p < t.length) out.push(t.slice(m, p).concat(t.slice(0, m), t.slice(p)).join(' ')); }
  else {
    for (k = 1; k <= 4 && k < t.length; k++) { if (TIMEW[t[k]] || (t[k] === '每' && t[k + 1] === '天') || (NUMW[t[k]] && t[k + 1] === '点')) break; }
    if (k <= 4 && k < t.length && subjEnd(t, 0) === k) { m = tbEnd(t, k); if (m > k && m < t.length) out.push(t.slice(k, m).concat(t.slice(0, k), t.slice(m)).join(' ')); }
  }
  return out.filter(function (s, i) { return out.indexOf(s) === i; });
}
/* where a subject that starts at token i ends: 1-4 tokens of nouns, pronouns, numbers, measure words, 的, 这/那;
   it must end on a noun or pronoun and be followed by the rest of the sentence. Returns i when there is no clear subject. */
var SUBJX = {}; '这 那 哪 这个 那个 这些 那些 的 个 位 本 张 只 件 条 批 家 辆 台 些 每'.split(' ').forEach(function (w) { SUBJX[w] = 1; });
function nounW(w) {
  var P = (window.PSX || {})[w]; if (P) return P === 'n'; if (!WORDS[w] || TIMEW[w] || w.length < 2 || /^(凌晨|深夜|按摩|一般来说)$/.test(w)) return false;
  /* most HSK 5-6 words have no part of speech in the data: a Russian gloss without a verb, adjective or adverb ending is a noun */
  var r = ((typeof RU !== 'undefined' && RU[w]) || '').split(/[;,(]/)[0].trim(), e = WORDS[w][2] || '';
  return !/^to |^be /.test(e) && !!r && !/(ть|ти|чь|ться|тись|чься|[ыио]й|ый|ее|о|ски|ом)$/.test(r.split(' ')[0]);
}
function subjEnd(t, i) {
  var j = i; if (t[i] === '的') return i;
  while (j < t.length && j - i < 4) {
    var w = t[j];
    if (TIMEW[w] || (w === '每' && t[j + 1] === '天') || (NUMW[w] && t[j + 1] === '点')) break;
    if (SUBJW[w] || nounW(w) || SUBJX[w] || NUMW[w]) { j++; continue; }
    break;
  }
  while (j > i && !(SUBJW[t[j - 1]] || nounW(t[j - 1]))) j--;   /* the subject must end on a noun or pronoun */
  if (j > i && (TIMEW[t[j - 1]] || TIMEW[t[i]])) return i;            /* a time word is not a subject */
  return j;
}

