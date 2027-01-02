/* ---- final exam: no answers shown while taking it; full review at the end ---- */
S2('exRev', 'Your answers', 'Ваши ответы'); S2('exYour', 'Your answer', 'Ваш ответ'); S2('exRight', 'Correct answer', 'Правильный ответ');
S2('exTabAll', 'All', 'Все'); S2('exWrong', 'Mistakes only', 'Только ошибки'); S2('exNoMist', 'No mistakes. Well done!', 'Ошибок нет. Отлично!');
S2('w_mean', '{w} ({p}) means “{m}”.', '{w} ({p}) — «{m}».');
S2('w_py', '{w} is read {p}.', '{w} читается {p}.');
S2('w_rev', '“{m}” is {w} ({p}).', '«{m}» — это {w} ({p}).');
S2('w_type', '{w} ({m}) is written in pinyin as {p}.', '{w} ({m}) пишется пиньинем как {p}.');
S2('w_match', 'Correct pairs: {x}.', 'Правильные пары: {x}.');
S2('w_fill', 'The missing word is {a} ({p}, {m}). Full sentence: {s}', 'Пропущено слово {a} ({p}, {m}). Целое предложение: {s}');
S2('w_order', 'Correct sentence: {s}', 'Правильное предложение: {s}');
S2('w_order2', 'Note: a time word can stand before or after the subject (明天我去 or 我明天去), but it always comes before the verb.', 'Примечание: слово времени может стоять до или после подлежащего (明天我去 или 我明天去), но всегда перед глаголом.');
function fmtq(s, o) { return s.replace(/\{(\w+)\}/g, function (a, k) { return o[k] == null ? '' : o[k]; }); }
function exOpts(host, prompt, opts, ans, onDone) {
  host.textContent = ''; host.appendChild(prompt);
  var box = mk('div', 'opts'), chosen = null, nb = mk('button', 'start', t2('cont')); nb.disabled = true; host.appendChild(box);
  function lab(o) { return o.l + (o.s ? ' · ' + o.s : ''); }
  var corr = opts.filter(function (o) { return o.v === ans; })[0] || opts[0];
  opts.forEach(function (o) {
    var b = mk('button', 'opt2'), l = mk('span', 'ol', o.l); if (o.z) l.lang = 'zh'; b.appendChild(l); if (o.s) b.appendChild(mk('span', 'os', o.s));
    b.addEventListener('click', function () { [].forEach.call(box.children, function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); chosen = o; nb.disabled = false; });
    box.appendChild(b);
  });
  nb.addEventListener('click', function () { if (!chosen) return; nb.disabled = true; onDone({ ok: chosen.v === ans, given: lab(chosen), right: lab(corr) }); });
  host.appendChild(nb);
}
function exType(host, w, onDone) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('typeQ'))); var big = mk('div', 'exz sent', w); big.lang = 'zh';
  var inp = mk('input', 'input'); inp.autocapitalize = 'off'; inp.autocomplete = 'off'; inp.spellcheck = false; var nb = mk('button', 'start', t2('cont'));
  nb.addEventListener('click', function () { nb.disabled = true; onDone({ ok: WORDS[w][1].split('/').some(function (p) { return norm(inp.value) === norm(p); }), given: inp.value.trim() || '—', right: WORDS[w][1] }); });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') nb.click(); });
  p.append(big, mk('div', 'mean', wm(w).split(';')[0]), inp); host.append(p, nb);
}
function exMatch(host, ws, onDone) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('matchQ')));
  var g = mk('div', 'opts'), A = mk('div'), B = mk('div'), sel = null, pairs = {}, lb = {}, rb = {}, nb = mk('button', 'start', t2('cont'));
  A.style.cssText = B.style.cssText = 'display:flex;flex-direction:column;gap:10px'; g.append(A, B); p.appendChild(g); host.append(p, nb);
  function repaint() {
    Object.keys(lb).forEach(function (w) { lb[w].tag.textContent = ''; rb[w].tag.textContent = ''; lb[w].b.classList.remove('sel'); });
    var k = 0; Object.keys(pairs).forEach(function (w) { k++; lb[w].tag.textContent = k + '·'; rb[pairs[w]].tag.textContent = k + '·'; });
    if (sel) lb[sel].b.classList.add('sel');
  }
  ws.forEach(function (w) {
    var b = mk('button', 'opt2'), tag = mk('span', 'os', ''), l = mk('span', 'ol', w); l.lang = 'zh'; b.append(l, mk('span', 'os', WORDS[w][1]), tag); lb[w] = { b: b, tag: tag };
    b.addEventListener('click', function () { sel = (sel === w) ? null : w; repaint(); }); A.appendChild(b);
  });
  shuf(ws).forEach(function (w) {
    var b = mk('button', 'opt2'), tag = mk('span', 'os', ''); b.append(mk('span', 'ol', wm(w).split(';')[0]), tag); rb[w] = { b: b, tag: tag };
    b.addEventListener('click', function () {
      if (!sel) return;
      Object.keys(pairs).forEach(function (k) { if (k === sel || pairs[k] === w) delete pairs[k]; });
      pairs[sel] = w; sel = null; repaint();
    }); B.appendChild(b);
  });
  nb.addEventListener('click', function () {
    nb.disabled = true;
    onDone({ ok: ws.every(function (w) { return pairs[w] === w; }),
      given: ws.map(function (w) { return w + ' = ' + (pairs[w] ? wm(pairs[w]).split(';')[0] : '—'); }).join('; '),
      right: ws.map(function (w) { return w + ' = ' + wm(w).split(';')[0]; }).join('; ') });
  });
}
function exOrder(host, toks, py, mean, onDone) {
  host.textContent = ''; var p = mk('div', 'qp'); p.appendChild(mk('p', 'qt', t2('orderQ'))); var m = mk('div', 'mean'); m.appendChild(typeof mean === 'string' ? tl(mean) : mean); p.appendChild(m); host.appendChild(p);
  var ans = mk('div', 'answer'), bank = mk('div', 'bank'), nb = mk('button', 'start', t2('cont')); nb.disabled = true; host.append(ans, bank);
  var order = shuf(toks); if (toks.length > 1 && order.join() === toks.join()) order.reverse();
  order.forEach(function (w) { var c = mk('button', 'chip', w); c.lang = 'zh'; c.addEventListener('click', function () { (c.parentNode === bank ? ans : bank).appendChild(c); nb.disabled = !ans.children.length; }); bank.appendChild(c); });
  nb.addEventListener('click', function () {
    nb.disabled = true; var g = [].map.call(ans.children, function (c) { return c.textContent; });
    onDone({ ok: validOrders(toks).indexOf(g.join(' ')) >= 0, given: g.join(''), right: toks.join('') + ' · ' + py });
  });
  host.appendChild(nb);
}
function examQs(n) {
  var Ts = TOPS[n], per = Math.max(1, Math.min(6, Math.floor(70 / Ts.length))), out = []; if (n > 1) { try { seedL2(); } catch (e) {} }
  Ts.forEach(function (T, i) {
    var kw = T[5].split(' ').filter(function (w) { return WORDS[w]; }), sents = [], used = {}, usedS = {}, mks = [], sig = {};
    (deepOf(i) || []).forEach(function (S) { exOf(i, S).forEach(function (e) { var a = e.split('|'), tk = a[0].split(' ').map(function (t) { return t.split(':')[0]; }).filter(function (w) { return w !== '，'; }); if (tk.length >= 2) sents.push({ tk: tk, py: a[1], m: a[2] }); }); });
    function fresh() { var c = kw.filter(function (w) { return !used[w]; }); var w = pick(c.length ? c : kw); used[w] = 1; return w; }
    function freshS(list) { var c = list.filter(function (s) { return !usedS[s.tk.join('')]; }); var s = pick(c.length ? c : list); usedS[s.tk.join('')] = 1; return s; }
    if (kw.length) { ['mean', 'rev', 'py', 'type'].forEach(function (t) { mks.push(function () { return { t: t, i: i, w: fresh() }; }); }); }
    if (kw.length >= 4) mks.push(function () { return { t: 'match', i: i, ws: uniqW(shuf(kw)).slice(0, 4) }; });
    var fs = sents.filter(function (s) { return s.tk.some(function (w) { return WORDS[w]; }); }), os = sents.filter(function (s) { return s.tk.length >= 3; });
    if (fs.length) mks.push(function () { var s = freshS(fs), c = s.tk.filter(function (w) { return WORDS[w]; }); return { t: 'fill', i: i, tk: s.tk, ans: pick(c), m: s.m, py: s.py }; });
    if (os.length) mks.push(function () { var s = freshS(os); return { t: 'order', i: i, tk: s.tk, py: s.py, m: s.m }; });
    var order = shuf(mks), made = 0, tries = 0;
    while (order.length && made < per && tries < per * 8) {
      var qn = order[tries % order.length](); tries++;
      var key = qn.t + ':' + (qn.w || (qn.ws || []).join('') || qn.tk.join('') + (qn.ans || ''));
      if (sig[key]) continue; sig[key] = 1; out.push(qn); made++;
    }
  });
  return out;
}
function startExam(n) {
  var qs = shuf(examQs(n)), qi = 0, recs = [], pool = LVW[n] || []; window.zhExamBusy = false;
  examEl.textContent = ''; var bar = mk('div', 'lbar'), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'), pc = mk('span', 'pc'), host = mk('div'); trk.appendChild(fl); bar.append(trk, pc); examEl.append(bar, host);
  function next() {
    if (qi >= qs.length) return finish();
    var q = qs[qi]; fl.style.width = Math.round(100 * qi / qs.length) + '%'; pc.textContent = (qi + 1) + '/' + qs.length; host.textContent = '';
    var pr = '', why = '', pq = mk('div', 'qp'), big, w = q.w;
    function done(r) { recs.push({ ok: r.ok, i: q.i, p: pr, given: r.given, right: r.right, why: r.ok ? '' : why }); qi++; window.zhExamBusy = true; next(); window.scrollTo(0, 0); }
    if (q.t === 'mean' || q.t === 'py') {
      pr = w + ' — ' + t2(q.t === 'mean' ? 'meanQ' : 'pyQ');
      why = q.t === 'mean' ? fmtq(t2('w_mean'), { w: w, p: WORDS[w][1], m: wm(w).split(';')[0] }) : fmtq(t2('w_py'), { w: w, p: WORDS[w][1] });
      pq.appendChild(mk('p', 'qt', t2(q.t === 'mean' ? 'meanQ' : 'pyQ'))); big = mk('div', 'exz sent', w); big.lang = 'zh'; pq.appendChild(big); if (q.t === 'mean') pq.appendChild(mk('div', 'py', WORDS[w][1]));
      var ops = shuf([w].concat(distract(w, 3, pool))).map(function (x) { return q.t === 'mean' ? { v: x, l: wm(x).split(';')[0] } : { v: x, l: WORDS[x][1] }; }); exOpts(host, pq, ops, w, done);
    } else if (q.t === 'rev') {
      pr = wm(w).split(';')[0] + ' — ' + t2('revQ'); why = fmtq(t2('w_rev'), { w: w, p: WORDS[w][1], m: wm(w).split(';')[0] });
      pq.appendChild(mk('p', 'qt', t2('revQ'))); pq.appendChild(mk('div', 'sec', wm(w).split(';')[0]));
      exOpts(host, pq, shuf([w].concat(distract(w, 3, pool))).map(function (x) { return { v: x, l: x, z: 1 }; }), w, done);
    } else if (q.t === 'type') {
      pr = w + ' — ' + t2('typeQ'); why = fmtq(t2('w_type'), { w: w, p: WORDS[w][1], m: wm(w).split(';')[0] }); exType(host, w, done);
    } else if (q.t === 'match') {
      pr = t2('matchQ') + ': ' + q.ws.join(' '); why = fmtq(t2('w_match'), { x: q.ws.map(function (x) { return x + ' = ' + wm(x).split(';')[0]; }).join('; ') }); exMatch(host, q.ws, done);
    } else if (q.t === 'order') {
      var sent = q.tk.join(''); pr = t2('orderQ') + ': ' + q.m;
      why = q.tk.some(function (x) { return TIMEW[x]; }) ? t2('w_order2') : '';
      exOrder(host, q.tk, q.py, q.m, done);
    } else {
      var blank = q.tk.map(function (x) { return x === q.ans ? '＿＿' : x; }).join(''); pr = t2('fillQ') + ': ' + blank;
      why = fmtq(t2('w_fill'), { a: q.ans, p: WORDS[q.ans][1], m: wm(q.ans).split(';')[0], s: q.tk.join('') + ' (' + q.py + ')' });
      pq.appendChild(mk('p', 'qt', t2('fillQ'))); var sn = mk('div', 'exz sent', blank); sn.lang = 'zh'; var mq = mk('div', 'mean'); mq.appendChild(tl(q.m)); pq.append(sn, mq);
      exOpts(host, pq, shuf([q.ans].concat(distract(q.ans, 3, pool))).map(function (x) { return { v: x, l: x, s: WORDS[x][1], z: 1 }; }), q.ans, done);
    }
    ruFill(examEl);
  }
  function finish() {
    window.zhExamBusy = false;
    var ok = recs.filter(function (r) { return r.ok; }).length, weak = {}; recs.forEach(function (r) { if (!r.ok) weak[r.i] = 1; });
    var sc = Math.round(100 * ok / qs.length), pass = sc >= 80; PROG.exam = PROG.exam || {}; if (sc / 100 > (PROG.exam[n] || 0)) PROG.exam[n] = sc / 100; sv2(); fl.style.width = '100%'; pc.textContent = '100%'; host.textContent = '';
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', pass ? '🏆' : '📚'), mk('h3', 'sec', t2('score') + ': ' + sc + '% (' + ok + '/' + qs.length + ')'), mk('div', 'bub', pass ? t2(n >= 6 ? 'exAll' : 'exPassed') : t2('exFail')));
    var wk = Object.keys(weak); if (wk.length) { c.appendChild(mk('p', 'qt', t2('weak'))); wk.forEach(function (i) { c.appendChild(mk('div', 'bub', TOPS[n][i][lang === 'ru' ? 2 : 1])); }); }
    var b1 = mk('button', 'start', pass ? t2('toLevel') : t2('retake')); b1.addEventListener('click', function () { if (pass) show('hsk' + n); else startExam(n); window.scrollTo(0, 0); });
    host.append(c, b1);
    if (pass) { var b2 = mk('button', 'start', t2('toLv')); b2.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)'; b2.addEventListener('click', function () { show('levels'); }); host.appendChild(b2); }
    /* review of every answer */
    host.appendChild(mk('h3', 'sec', t2('exRev')));
    var tabs = mk('div'); tabs.style.cssText = 'display:flex;gap:8px;margin:6px 0 12px'; var list = mk('div'); var showWrong = false;
    function tabBtn(k, wrongOnly) { var b = mk('button', 'chip', t2(k)); b.addEventListener('click', function () { showWrong = wrongOnly; [].forEach.call(list.children, function (d) { d.hidden = wrongOnly && d.dataset.ok === '1'; }); [].forEach.call(tabs.children, function (x) { x.style.borderColor = ''; }); b.style.borderColor = 'var(--ink)'; }); return b; }
    var tA = tabBtn('exTabAll', false), tW = tabBtn('exWrong', true); tA.style.borderColor = 'var(--ink)'; tabs.append(tA, tW); host.append(tabs, list);
    recs.forEach(function (r, k) {
      var d = mk('div', 'bub'); d.dataset.ok = r.ok ? '1' : '0'; d.style.cssText = 'margin-bottom:10px;border-left:4px solid ' + (r.ok ? '#1F8A4C' : '#C2362F');
      var h = mk('div', '', (r.ok ? '✓ ' : '✗ ') + (k + 1) + '. ' + r.p); h.style.fontWeight = '700'; h.lang = 'zh'; d.appendChild(h);
      var a1 = mk('div', 'kv', t2('exYour') + ': ' + r.given); a1.style.color = r.ok ? '#1F8A4C' : '#C2362F'; d.appendChild(a1);
      if (!r.ok) { d.appendChild(mk('div', 'kv', t2('exRight') + ': ' + r.right)); if (r.why) { var wy = mk('div', 'kv', r.why); wy.style.opacity = '.85'; d.appendChild(wy); } }
      list.appendChild(d);
    });
    if (!wk.length) host.insertBefore(mk('p', 'kv', t2('exNoMist')), tabs);
    ruFill(examEl);
  }
  next();
}

function examOpen(n) { return isAdm() || !!PASSED[n] || (PROG.exam || {})[n] != null || (!!window.zhLevelStats && pct(n) >= zhLevelStats(n).need) || oldPct(n) >= 80; }
function examLockText(n) { return t2('exLock').replace('%need%', window.zhLevelStats ? zhLevelStats(n).need : 80).replace('%now%', pct(n)); }
var _rh = renderHub;
renderHub = function () {
  _rh(); var n = curLv; if (!TOPS[n]) return;
  var open = examOpen(n), b = mk('button', 'item' + (open ? '' : ' locked')), z = mk('span', 'zh', '考试'), box = mk('span'), best = (PROG.exam || {})[n]; z.lang = 'zh';
  box.append(mk('span', 'name', t2('exam')), mk('span', 'desc', open ? (best != null ? tr('v2_exBest', Math.round(best * 100)) + ' · ' : '') + t2('exPass') : examLockText(n)));
  b.append(z, box); b.addEventListener('click', function () { show('exam:' + n); }); hub.appendChild(b);
};
var _show2 = show;
show = function (v) {
  var me = /^exam:(\d)$/.exec(v || '');
  if (me) {
    var n = +me[1]; if (!TOPS[n]) return;
    if (!examOpen(n)) { say2(examLockText(n)); return; }
    curLv = n; TOPICS = TOPS[n];
  }
  _show2(v);
  examEl.hidden = !me;
  if (me) { document.getElementById('title').textContent = t2('exam') + ' · HSK ' + curLv; back.textContent = t2('toLevel'); startExam(curLv); }
};
document.addEventListener('click', function (e) { if (e.target === back && (current || '').indexOf('exam:') === 0) { e.stopImmediatePropagation(); show('hsk' + curLv); } }, true);

/* ---- character card -> lessons that mention it ---- */
var LIDX = null;
function buildLIdx() {
  LIDX = {}; var sv = curLv, st = TOPICS;
  Object.keys(TOPS).forEach(function (k) {
    var n = +k; curLv = n; TOPICS = TOPS[n]; if (n > 1) { try { seedL2(); } catch (e) {} }
    TOPS[n].forEach(function (T, i) {
      var kws = {}; T[5].split('').forEach(function (c) { kws[c] = 1; });
      var txt = T[5] + ' ' + T[6].join(' '); (deepOf(i) || []).forEach(function (S) { txt += ' ' + S[0] + ' ' + S[1] + ' ' + S[2].join(' '); });
      var seen = {}; (txt.match(/[\u3400-\u9fff]/g) || []).forEach(function (c) { if (seen[c]) return; seen[c] = 1; (LIDX[c] = LIDX[c] || []).push([n, i, kws[c] ? 1 : 0]); });
    });
  });
  curLv = sv; TOPICS = st;
}
var _cc = charCard;
charCard = function (ch, multi) {
  var c = _cc(ch, multi); try { if (!LIDX) buildLIdx(); } catch (e) { return c; }
  /* first the lesson that teaches the word on this page (总理), then lessons with this character among their words, then the rest */
  var wd = /^hz:/.test(current || '') ? current.slice(3) : ch;
  function teaches(x) { return TOPS[x[0]][x[1]][5].split(' ').indexOf(wd) >= 0 ? 1 : 0; }
  var Ls = (LIDX[ch] || []).filter(function (x) { return unlocked(x[0]); }).sort(function (a, b) { return teaches(b) - teaches(a) || b[2] - a[2] || a[0] - b[0] || a[1] - b[1]; }).slice(0, 3);
  if (Ls.length) {
    c.appendChild(mk('h3', 'sec', t2('inlessons'))); var w = mk('div', 'menu'); w.style.gap = '8px';
    Ls.forEach(function (x) {
      var T = TOPS[x[0]][x[1]], b = mk('button', 'item'), bx = mk('span', 'lbox'), shut = window.zhCoursePath && !zhCoursePath.canOpen(x[0], x[1]); b.style.minHeight = '64px';
      bx.append(mk('span', 'name', T[lang === 'ru' ? 2 : 1]), mk('span', 'desc', 'HSK ' + x[0] + (shut ? ' 🔒' : ''))); b.append(mk('span', 'licon', topicIcon(T, x[1])), bx);
      b.addEventListener('click', function () { if (shut) { say2(t2('cp_locked')); return; } curLv = x[0]; TOPICS = TOPS[x[0]]; show('topic:' + x[1]); }); w.appendChild(b);
    });
    c.appendChild(w);
  }
  return c;
};

  /* ===== v4: status box + grammar ===== */
ADMIN_CODE = null;
S2('status', 'Status', 'Статус'); S2('stNow', 'Your current status is {n}.', 'Ваш текущий статус: {n}.'); S2('stHow', 'Your status is set by the app owner. Sign in with Google (Profile page) so the owner can give you a different status.', 'Статус назначает владелец приложения. Войдите через Google (страница «Профиль»), чтобы владелец мог изменить ваш статус.');
S2('wrongCode', 'Wrong code. Your status is still Student.', 'Неверный код. Ваш статус остаётся: студент.'); S2('okCode', 'Code accepted. You are now an Admin.', 'Код принят. Теперь вы админ.'); S2('enterB', 'Enter', 'Ввести'); S2('close', 'Close', 'Закрыть');
S2('gram', 'Grammar', 'Грамматика'); S2('gramD', 'sentence patterns', 'структуры предложений'); S2('gramSoon', 'Grammar for this level is coming soon.', 'Грамматика этого уровня скоро появится.'); S2('gramEx', 'Examples', 'Примеры'); S2('gramPrac', 'Practice', 'Практика'); S2('nextPt', 'Next pattern', 'Следующая тема'); S2('toList', 'Back to list', 'К списку'); S2('gramDone', 'patterns done', 'тем пройдено');
STR.en.ttl_gram = 'Grammar'; STR.ru.ttl_gram = 'Грамматика';

var roleBtns = mk('div'); document.getElementById('profile').appendChild(roleBtns);
function roleLabel() {
  if (ADM_OK) return CLOUD_ROLE === 'owner' ? t2('owner') : t2('admin');
  return t2('student');
}
function openStatus() {
  var ov = mk('div', 'ov'), m = mk('div', 'mdl'); ov.appendChild(m); function close() { ov.remove(); } ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  m.append(mk('h3', 'sec', t2('status')), mk('p', 'kv', tr('v2_stNow', roleLabel())), mk('p', 'kv', t2('stHow')));
  var fb = mk('p', 'fb'), cb = mk('button', 'start ghost', t2('close')); cb.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)'; cb.addEventListener('click', close);
  m.appendChild(cb); document.body.appendChild(ov);
}
function paintRole() {
  roleBox.textContent = ''; var row = mk('div'); row.style.cssText = 'display:flex;align-items:center;gap:12px';
  var lab = mk('span', 'qt', t2('status')); lab.style.margin = '0'; var val = mk('b', '', roleLabel()); val.style.cssText = 'font-size:20px;flex:1';
  var q = mk('button', 'qmark', '?'); q.addEventListener('click', openStatus); row.append(lab, val, q); roleBox.appendChild(row);
  roleBtns.textContent = '';
  var tRow = document.getElementById('trialRow'), tSw = document.getElementById('trialSwitch');
  if (tRow) {
    tRow.hidden = true; tRow.style.display = 'none';   /* the old student-view switch: student view is now the default, Test mode unlocks */
    document.getElementById('trialLbl').textContent = t2('trial');
    tSw.setAttribute('aria-checked', String(ADM_OK && ROLE === 'student'));
  }
}
(function () {
  var tSw = document.getElementById('trialSwitch');
  if (tSw) tSw.addEventListener('click', function () { if (!ADM_OK) return; ROLE = (ROLE === 'student') ? 'admin' : 'student'; sv2(); paintRole(); paintLevels(); });
})();

