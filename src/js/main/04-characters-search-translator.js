  var STRUCT = {
    '⿰': ['left and right', 'слева и справа'], '⿱': ['top and bottom', 'сверху и снизу'], '⿲': ['left, middle and right', 'слева, в центре и справа'], '⿳': ['top, middle and bottom', 'сверху, в центре и снизу'],
    '⿴': ['one part inside another', 'одна часть внутри другой'], '⿵': ['enclosed from above', 'охватывает сверху'], '⿶': ['enclosed from below', 'охватывает снизу'], '⿷': ['enclosed from the left', 'охватывает слева'],
    '⿸': ['wraps from the upper left', 'охватывает сверху слева'], '⿹': ['wraps from the upper right', 'охватывает сверху справа'], '⿺': ['wraps from the lower left', 'охватывает снизу слева'], '⿻': ['parts overlap', 'части накладываются']
  };
  var ETY = {
    pictographic: ['Pictograph: the character started as a picture of the thing.', 'Пиктограмма: знак начинался как рисунок предмета.'],
    ideographic: ['Ideograph: the meaning comes from combining its parts.', 'Идеограмма: смысл рождается из сочетания частей.'],
    pictophonetic: ['Pictophonetic: one part hints at the meaning, another at the sound.', 'Фоно-семантический знак: одна часть подсказывает смысл, другая — звучание.']
  };
  var IDCS = '⿰⿱⿲⿳⿴⿵⿶⿷⿸⿹⿺⿻？';
  /* the page a word was opened from (also word -> part of a character -> ...): Back returns there, to the same place on it */
  var hzTrail = [], hzReturn = false, wid = 0;
  function openHz(w) {
    var from = !current || current === 'menu' ? null : current;
    if (!from || from.indexOf('hz:') !== 0) hzTrail = [];
    if (from !== 'hz:' + w) hzTrail.push([from, window.scrollY]);
    show('hz:' + w);
  }
  function hzBack() {
    var f = hzTrail.pop() || [null, 0];
    hzReturn = true;   /* pages that would start from the beginning (review.js) can go on where they were */
    try { show(f[0]); } finally { hzReturn = false; }
    if (f[1]) setTimeout(function () { if ((current || null) === f[0]) window.scrollTo(0, f[1]); }, 0);
  }
  function nz(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/v/g, 'u').replace(/[^a-z0-9]/g, ''); }
  function tn(s) { var n = s.normalize('NFD'); return /\u0304/.test(n) ? 1 : /\u0301/.test(n) ? 2 : /\u030c/.test(n) ? 3 : /\u0300/.test(n) ? 4 : 5; }
  function oi(c) { var i = ORDER.indexOf(c); return i < 0 ? 999 : i; }
  function search(q) {
    var raw = q.trim().toLowerCase(), want = 0, out = [];
    var md = raw.match(/[1-5]$/);
    if (md) { want = +md[0]; raw = raw.slice(0, -1); } else if (tn(raw) !== 5) want = tn(raw);
    var k = nz(raw);
    if (!k) return out;
    function sc(py) { return py === k ? 0 : py.indexOf(k) === 0 ? 1 : 9; }
    Object.keys(HZ).forEach(function (c) {
      var best = 9;
      HZ[c].p.forEach(function (r) { if (!want || tn(r) === want) best = Math.min(best, sc(nz(r))); });
      if (best < 9) out.push([c, best]);
    });
    Object.keys(WORDS).forEach(function (w) {
      if (w.length > 1 && !want) { var s = sc(nz(WORDS[w][1])); if (s < 9) out.push([w, s]); }
    });
    out.sort(function (a, b) { return a[1] - b[1] || oi(a[0]) - oi(b[0]); });
    return out.slice(0, 40).map(function (x) { return x[0]; });
  }
  var qIn = document.getElementById('qIn');
  var qOut = document.getElementById('qOut');
  var qNone = document.getElementById('qNone');
  var searchEl = document.getElementById('searchEl');
  var hzEl = document.getElementById('hzEl');
  function renderSearch() {
    var q = qIn.value.trim();
    qOut.textContent = '';
    qOut.hidden = qNone.hidden = true;
    if (!q) return;
    var res = search(q);
    if (!res.length) { qNone.textContent = tr('qnone'); qNone.hidden = false; return; }
    res.forEach(function (w) {
      var b = mk('button', 'sr');
      var h = mk('span', 'hz', w); h.lang = 'zh';
      var d = mk('span');
      var pyt = WORDS[w] && w.length > 1 ? WORDS[w][1] : HZ[w].p.join(', ');
      d.append(mk('span', 'py', pyt), mk('span', 'mean', WORDS[w] ? wm(w) : HZ[w].d));
      b.append(h, d);
      b.addEventListener('click', function () { openHz(w); });
      qOut.appendChild(b);
    });
    qOut.hidden = false;
  }
  qIn.addEventListener('input', renderSearch);
  document.getElementById('searchBtn').addEventListener('click', function () { show('search'); });
  document.getElementById('trBtn').addEventListener('click', function () { show('translator'); });
  var lvToggle = document.getElementById('lvToggle');
  lvToggle.addEventListener('click', function () { show('levels'); });
  function kv(k, text) { var p = mk('p', 'kv'); p.append(mk('b', '', tr(k) + ': '), document.createTextNode(text)); return p; }
  function cpText(x) { var e = CP[x]; return e ? ((e[0] ? e[0] + ' · ' : '') + (e[1] || '')) : ''; }
  function renderHz(w) {
    hzEl.textContent = '';
    var top = mk('div', 'hzc');
    var big = mk('div', 'hzbig', w); big.lang = 'zh';
    top.append(big, mk('div', 'py', WORDS[w] ? WORDS[w][1] : (HZ[w] ? HZ[w].p.join(', ') : '')), mk('div', 'mean', WORDS[w] ? wm(w) : (HZ[w] ? HZ[w].d : '')));
    hzEl.appendChild(top);
    if (lang === 'ru') hzEl.appendChild(mk('p', 'explain mute', tr('enonly2')));
    w.split('').forEach(function (ch) { if (HZ[ch]) hzEl.appendChild(charCard(ch, w.length > 1)); });
  }
  function charCard(ch, multi) {
    var D = HZ[ch], ru = lang === 'ru', c = mk('div', 'hzc');
    if (multi) { var h = mk('div', 'hzbig', ch); h.lang = 'zh'; h.style.fontSize = '44px'; c.appendChild(h); }
    c.appendChild(kv('pinyin', D.p.join(', ')));
    var m1 = (ru && RU[ch]) || (WORDS[ch] && WORDS[ch][2]) || '';
    c.appendChild(kv('meaning', m1 ? m1 + ' — ' + D.d : D.d));
    c.appendChild(kv('strokesn', String(D.s.length)));
    if (D.r) c.appendChild(kv('rad', D.r + ' — ' + cpText(D.r)));
    var parts = D.i.split('').filter(function (x) { return IDCS.indexOf(x) < 0; });
    c.appendChild(kv('struct', STRUCT[D.i.charAt(0)] ? STRUCT[D.i.charAt(0)][ru ? 1 : 0] : tr('basic')));
    if (parts.length) {
      c.appendChild(mk('h3', 'sec', tr('built')));
      var wrap = mk('div', 'parts');
      parts.forEach(function (x) {
        var row = mk('div', 'part');
        var z = mk('span', 'partz', x); z.lang = 'zh';
        var t = mk('span');
        t.appendChild(mk('span', 'mean', cpText(x) || '—'));
        var sub = (CP[x] && CP[x][2]) || [];
        if (sub.length) t.appendChild(mk('span', 'psub', tr('mades') + ' ' + sub.map(function (y) { return y + ' (' + ((CP[y] && CP[y][1]) || '?') + ')'; }).join(' + ')));
        row.append(z, t); wrap.appendChild(row);
      });
      c.appendChild(wrap);
    }
    var E = D.e;
    if (E) {
      c.appendChild(mk('h3', 'sec', tr('etym')));
      if (ETY[E.type]) c.appendChild(mk('p', 'kv', ETY[E.type][ru ? 1 : 0]));
      if (E.hint) c.appendChild(mk('p', 'kv', E.hint));
      if (E.semantic) c.appendChild(kv('semp', E.semantic + ' — ' + cpText(E.semantic)));
      if (E.phonetic) c.appendChild(kv('phop', E.phonetic + ' — ' + cpText(E.phonetic)));
    }
    c.appendChild(mk('h3', 'sec', tr('strokes')));
    if (window.zhStrokesOK && !zhStrokesOK()) c.appendChild(zhStrokeLock()); else writer(c, D);
    return c;
  }
  function writer(c, D) {
    var id = 'w' + (++wid), g = '<g transform="scale(1,-1) translate(0,-900)">';
    D.s.forEach(function (d) { g += '<path d="' + d + '" fill="var(--line)"/>'; });
    D.s.forEach(function (d, k) { g += '<clipPath id="' + id + 'c' + k + '"><path d="' + d + '"/></clipPath>'; });
    D.m.forEach(function (m, k) { g += '<path class="med" d="M' + m.map(function (p) { return p.join(' '); }).join(' L') + '" clip-path="url(#' + id + 'c' + k + ')" fill="none" stroke="currentColor" stroke-width="140" stroke-linecap="round" stroke-linejoin="round"/>'; });
    var box = mk('div');
    box.innerHTML = '<svg class="wr" viewBox="0 0 1024 1024">' + g + '</g></svg>';
    c.appendChild(box);
    var meds = box.querySelectorAll('.med');
    function play() {
      var t = 0;
      meds.forEach(function (el) {
        if (!el.animate || !el.getTotalLength) return;
        var L = el.getTotalLength(), dur = 350 + L * 0.9, S0 = L + 300;
        el.style.strokeDasharray = L + ' ' + (L + 700); el.style.strokeDashoffset = S0;
        el.getAnimations().forEach(function (a) { a.cancel(); });
        el.animate([{ strokeDashoffset: S0 }, { strokeDashoffset: 0 }], { duration: dur, delay: t, fill: 'both', easing: 'ease-in-out' });
        t += dur + 150;
      });
    }
    var pb = mk('button', 'back', tr('play'));
    pb.style.margin = '12px 0 0';
    pb.addEventListener('click', play);
    c.appendChild(pb);
    var st = mk('div', 'steps');
    D.s.forEach(function (_, k) {
      var s = '<svg class="stk" viewBox="0 0 1024 1024"><g transform="scale(1,-1) translate(0,-900)">';
      D.s.forEach(function (d, j) { s += '<path d="' + d + '" fill="' + (j === k ? 'var(--seal)' : j < k ? 'currentColor' : 'var(--line)') + '"/>'; });
      var cell = mk('div', 'step');
      cell.innerHTML = s + '</g></svg>' + (k + 1);
      st.appendChild(cell);
    });
    c.appendChild(st);
    setTimeout(play, 80);
  }
  var trIn = document.getElementById('trIn');
  var trOut = document.getElementById('trOut');
  var trZh = document.getElementById('trZh');
  var trPy = document.getElementById('trPy');
  var trMean = document.getElementById('trMean');
  var trSpeak = document.getElementById('trSpeak');
  var LN = { zh: ['中文', 'zh-CN', 'Chinese'], en: ['English', 'en-US', 'English'], ru: ['Русский', 'ru-RU', 'Russian'] };
  var src = 'zh', dst = 'en', seq = 0, lastOut = '', lastPy = '';
  var srcSel = document.getElementById('srcLang');
  var dstSel = document.getElementById('dstLang');
  var trSrcSpeak = document.getElementById('trSrcSpeak');
  var trPySrc = document.getElementById('trPySrc');
  STR.en.trph = 'Enter text'; STR.ru.trph = 'Введите текст';
  STR.en.trerr = 'Full translation needs an internet connection. See the word-by-word meaning below.';
  STR.ru.trerr = 'Для полного перевода нужен интернет. Значения по словам смотрите ниже.';
  STR.en.trerr2 = 'Translation is not available right now. Please try again later.';
  STR.ru.trerr2 = 'Перевод сейчас недоступен. Попробуйте позже.';
  STR.en.trlim = 'Today’s free translation limit is used up. See the word-by-word meaning below.';
  STR.ru.trlim = 'Бесплатный лимит переводов на сегодня исчерпан. Значения по словам смотрите ниже.';
  STR.en.trbrk = 'Word by word'; STR.ru.trbrk = 'По словам';
  STR.en.trnote = 'Sentence translation: MyMemory, a free online service (your text is sent to it). Word meanings come from the app’s own dictionary and work offline. Tap a word to open it.';
  STR.ru.trnote = 'Перевод предложений: MyMemory, бесплатный онлайн-сервис (ваш текст отправляется туда). Значения слов берутся из словаря приложения и работают офлайн. Нажмите на слово, чтобы открыть его.';
  STR.en.trans_d = 'Chinese, English and Russian, with audio'; STR.ru.trans_d = 'Китайский, английский и русский, с озвучкой';
  STR.en.levels = 'Levels'; STR.ru.levels = 'Уровни';
  function syncLang() { srcSel.value = src; dstSel.value = dst; trIn.lang = src; trZh.lang = dst; }
  function retry() { if (trIn.value.trim()) translate(); else showTr('', '', false); }
  srcSel.addEventListener('change', function () { var v = srcSel.value; if (v === dst) dst = src; src = v; syncLang(); retry(); });
  dstSel.addEventListener('change', function () { var v = dstSel.value; if (v === src) src = dst; dst = v; syncLang(); retry(); });
  document.getElementById('swap').addEventListener('click', function () {
    var t = src; src = dst; dst = t; syncLang();
    if (lastOut) { var a = trIn.value; trIn.value = lastOut; showTr(a, lastPy, true); } else retry();
  });
  function showTr(text, py, real) {
    lastOut = real ? text : ''; lastPy = real ? py : '';
    trZh.textContent = text;
    trZh.classList.toggle('dim', !real && !!text);
    trPySrc.textContent = real && src === 'zh' ? py : '';
    trPy.textContent = real && dst === 'zh' ? py : '';
  }
  function lookup(txt) {
    if (src === 'zh' && WORDS[txt]) return [dst === 'ru' ? (RU[txt] || WORDS[txt][2]) : WORDS[txt][2], WORDS[txt][1]];
    if (dst === 'zh' && src !== 'zh') {
      var q = txt.toLowerCase().replace(/^to /, '');
      for (var h in WORDS) {
        var m = src === 'ru' ? RU[h] : WORDS[h][2];
        if (!m) continue;
        var parts = m.toLowerCase().split(/;\s*/).map(function (p) { return p.replace(/^to /, ''); });
        if (parts.indexOf(q) >= 0) return [h, WORDS[h][1]];
      }
    }
    return null;
  }
  /* ---- word-by-word breakdown from the built-in dictionary (offline) ---- */
  var trBrk = document.getElementById('trBrk'), trNote = document.getElementById('trNote');
  var ZH_RE = /[㐀-鿿豈-﫿]/;
  function trSeg(text) {
    var out = [], i = 0, j, w, D;
    while (i < text.length) {
      if (!ZH_RE.test(text[i])) { i++; continue; }
      w = null;
      for (j = Math.min(text.length, i + 6); j > i + 1; j--) { if (WORDS[text.slice(i, j)]) { w = text.slice(i, j); break; } }
      if (!w) { w = text[i]; j = i + 1; }
      if (WORDS[w]) out.push({ w: w, py: (LPY && LPY[w]) || WORDS[w][1], en: WORDS[w][2], ru: RU[w] || '', known: true });
      else { D = null; try { D = info(w); } catch (e) {} out.push({ w: w, py: (LPY && LPY[w]) || (D && D.p && D.p[0]) || '', en: (D && D.d) || '', ru: '', known: false }); }
      i = j;
    }
    return out;
  }
  function trPyOf(text) { return trSeg(text).map(function (t) { return t.py; }).filter(Boolean).join(' '); }
  function showBrk(zhText, mlang) {
    trBrk.textContent = ''; var segs = zhText ? trSeg(zhText) : [];
    trBrk.hidden = !segs.length; trNote.hidden = true;
    if (!segs.length) return;
    var h = document.createElement('h4'); h.textContent = tr('trbrk'); var box = document.createElement('div'); box.className = 'tws';
    segs.forEach(function (t) {
      var b = document.createElement(t.known ? 'button' : 'div'); b.className = 'tw';
      var m = (mlang === 'ru' && t.ru) || t.en || '';
      var z = document.createElement('b'); z.lang = 'zh'; z.textContent = t.w; b.appendChild(z);
      if (t.py) { var p = document.createElement('i'); p.textContent = t.py; b.appendChild(p); }
      if (m) { var s = document.createElement('span'); s.textContent = m.length > 60 ? m.slice(0, 58) + '…' : m; b.appendChild(s); }
      if (t.known) b.addEventListener('click', function () { openHz(t.w); });
      box.appendChild(b);
    });
    trBrk.append(h, box);
  }
  /* ---- sentence translation through MyMemory (free, no key, about 5000 characters a day) ---- */
  var MM = { zh: 'zh-CN', en: 'en', ru: 'ru' }, trCache = {};
  function trChunks(text) {
    var enc = new TextEncoder(), parts = text.match(/[^。！？!?.\n]+[。！？!?.\n]*/g) || [text], out = [], cur = '';
    parts.forEach(function (p) {
      while (enc.encode(p).length > 450) { var cut = Math.floor(p.length / 2); if (cur) { out.push(cur); cur = ''; } out.push(p.slice(0, cut)); p = p.slice(cut); }
      if (enc.encode(cur + p).length > 450) { out.push(cur); cur = p; } else cur += p;
    });
    if (cur) out.push(cur);
    return out.filter(function (c) { return c.trim(); });
  }
  function unEnt(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }
  function mmOne(q, from, to) {
    var key = from + '|' + to + '|' + q;
    if (trCache[key]) return Promise.resolve(trCache[key]);
    return fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + MM[from] + '|' + MM[to])
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var t = j && j.responseData && j.responseData.translatedText;
        if (+j.responseStatus === 429 || /MYMEMORY WARNING|USED ALL AVAILABLE FREE/i.test(t || '')) throw new Error('limit');
        if (+j.responseStatus !== 200 || !t) throw new Error('bad');
        t = unEnt(t); trCache[key] = t; return t;
      });
  }
  function translate() {
    var txt = trIn.value.trim();
    if (!txt) { showTr('', '', false); showBrk('', dst); return; }
    var my = ++seq, zhSrc = src === 'zh', mlang = zhSrc ? dst : src;
    var hit = lookup(txt);
    if (hit) { showTr(hit[0], hit[1], true); showBrk(zhSrc && txt.length > 1 && trSeg(txt).length > 1 ? txt : '', mlang); return; }
    if (zhSrc) showBrk(txt, mlang); else showBrk('', mlang);
    trPySrc.textContent = zhSrc ? trPyOf(txt) : '';
    trZh.textContent = tr('trwait'); trZh.classList.add('dim'); trPy.textContent = '';
    Promise.all(trChunks(txt).map(function (c) { return mmOne(c, src, dst); })).then(function (res) {
      if (my !== seq) return;
      var out = res.join(dst === 'zh' ? '' : ' ').trim();
      showTr(out, dst === 'zh' ? trPyOf(out) : '', true);
      if (zhSrc) trPySrc.textContent = trPyOf(txt);
      if (dst === 'zh') showBrk(out, src);
    }).catch(function (e) {
      if (my !== seq) return;
      var hasBrk = zhSrc && !trBrk.hidden;
      showTr(e && e.message === 'limit' && hasBrk ? tr('trlim') : hasBrk ? tr('trerr') : tr('trerr2'), '', false);
      if (zhSrc) trPySrc.textContent = trPyOf(txt);
    });
  }
  trNote.hidden = true;
  document.getElementById('trGo').addEventListener('click', translate);
  trIn.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); translate(); } });
  document.getElementById('trClear').addEventListener('click', function () { trIn.value = ''; seq++; showTr('', '', false); showBrk('', dst); trIn.focus(); });
  function speak(text, code) {
    if (window.zhNoAudio && zhNoAudio()) return;
    if (!text) return;
    if (!('speechSynthesis' in window)) { toast(tr('nospeech')); return; }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = code; u.rate = 0.9;
    var v = speechSynthesis.getVoices().filter(function (x) { return x.lang.replace('_', '-').toLowerCase().indexOf(code.slice(0, 2)) === 0; })[0];
    if (v) u.voice = v; else if (speechSynthesis.getVoices().length) toast(tr('novoice'));
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }

  trSrcSpeak.addEventListener('click', function () { speak(trIn.value.trim(), LN[src][1]); });
  trSpeak.addEventListener('click', function () { speak(lastOut, LN[dst][1]); });
  syncLang();
  var toastEl = document.getElementById('toast');
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { toastEl.hidden = true; }, 2800);
  }
  STR.en.nospeech = 'Audio is not supported on this device or browser.';
  STR.ru.nospeech = 'Озвучка не поддерживается на этом устройстве или в браузере.';
  STR.en.novoice = 'No voice for this language is installed on your device.';
  STR.ru.novoice = 'На вашем устройстве нет голоса для этого языка.';
  STR.en.fontl = 'Chinese font'; STR.ru.fontl = 'Китайский шрифт';
  STR.en.f1 = 'Classic'; STR.ru.f1 = 'Классический';
  STR.en.f2 = 'Simple'; STR.ru.f2 = 'Простой';
  var fontBtns = document.querySelectorAll('.fopt');
  function setHz(v) {
    document.documentElement.setAttribute('data-hz', v);
    try { localStorage.setItem('zh-hz', v); } catch (e) {}
    fontBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.hz === v)); });
  }
  fontBtns.forEach(function (b) { b.addEventListener('click', function () { setHz(b.dataset.hz); }); });
  var hz0 = 'serif';
  try { var hzs = localStorage.getItem('zh-hz'); if (hzs === 'sans' || hzs === 'system') hz0 = hzs; } catch (e) {}
  setHz(hz0);
  applyLang();
  Object.assign(STR.en, { test: 'Test', taketest: 'Take the test', retake: 'Take the test again', best: 'Best score: {n}%', next: 'Next', finish: 'Finish', qmean: 'What does this word mean?', qpin: 'Choose the pinyin for this word.', qzh: 'Choose the Chinese word for:', qfill: 'Fill in the missing word:', qsent: 'Choose the Chinese sentence that means:', result: 'Your result', newbest: 'New best score!', mistakes: 'Your mistakes', perfect: 'No mistakes. Perfect!', yours: 'Your answer', correct: 'Correct answer', retry: 'Try again', backT: 'Back to lesson', backLv: 'Back to levels', loading: 'Loading…', nostroke: 'Stroke order is not available for this rare character.' });
  Object.assign(STR.ru, { test: 'Тест', taketest: 'Пройти тест', retake: 'Пройти тест ещё раз', best: 'Лучший результат: {n}%', next: 'Далее', finish: 'Завершить', qmean: 'Что означает это слово?', qpin: 'Выберите пиньинь для этого слова.', qzh: 'Выберите китайское слово для:', qfill: 'Вставьте пропущенное слово:', qsent: 'Выберите китайское предложение со значением:', result: 'Ваш результат', newbest: 'Новый лучший результат!', mistakes: 'Ваши ошибки', perfect: 'Ошибок нет. Отлично!', yours: 'Ваш ответ', correct: 'Правильный ответ', retry: 'Пройти ещё раз', backT: 'К уроку', backLv: 'К уровням', loading: 'Загрузка…', nostroke: 'Порядок черт для этого редкого иероглифа недоступен.' });
