/* ===== Speaking practice ===== (side menu "Speaking" + a home tile; page show('speaking'))
   1. Read the word: a word the learner knows (zhKnown), evenly shuffled; the learner says it into the microphone and gets
      a score 0-100 % with a short note on what was off (tone or sound).
   2. Dialogues: the hand-written HSK 1-2 dialogues (dialogues.js), one topic per lesson, or Random. The learner reads
      every line; a line read well turns green, a wrong one red, and the red ones come back at the end until all are green.
   How the score works (honestly): the browser's free speech recognition (Web Speech API, zh-CN) turns the voice into
   Chinese characters. We compare those with the expected text syllable by syllable using pinyin: same character or same
   syllable + tone = right, same syllable but another tone = half right ("tone"), other syllable = wrong ("sound").
   The recogniser hardly ever notices a wrong tone, so the tones are judged from the pitch of the voice (see "tones from the voice").
   A score above 85 % always means that the tones were measured too. */
(function () {
  S2('sp', 'Speaking', 'Говорение');
  S2('sp_ttl', 'Speaking practice', 'Практика говорения');
  S2('sp_read', 'Read the word', 'Прочитайте слово');
  S2('sp_read_d', 'Say a word you have learned. Get a score for pinyin and tones.', 'Произнесите выученное слово. Получите оценку за пиньинь и тоны.');
  S2('sp_dlg', 'Dialogues', 'Диалоги');
  S2('sp_dlg_d', 'Read a short dialogue aloud, line by line.', 'Читайте короткий диалог вслух, реплику за репликой.');
  S2('sp_how', 'How it works: your browser’s speech recognition (free, needs internet) writes down what it hears, and the app compares it with the right pinyin and tones. It is a helpful guide, not a perfect judge.', 'Как это работает: распознавание речи в браузере (бесплатно, нужен интернет) записывает услышанное, а приложение сравнивает это с правильным пиньинем и тонами. Это полезная подсказка, а не идеальный судья.');
  S2('sp_nosup', 'Speech recognition is not available in this browser. Please try Google Chrome (Android or computer) or Safari (iPhone). You can still read and listen here.', 'В этом браузере нет распознавания речи. Попробуйте Google Chrome (Android или компьютер) или Safari (iPhone). Читать и слушать здесь всё равно можно.');
  S2('sp_tap', 'Tap the microphone and say the word', 'Нажмите на микрофон и произнесите слово');
  S2('sp_listen', 'Listening… speak now', 'Слушаю… говорите');
  S2('sp_next', 'Next word', 'Следующее слово');
  S2('sp_again', 'Try again', 'Ещё раз');
  S2('sp_heard', 'We heard: %t%', 'Мы услышали: %t%');
  S2('sp_nothing', 'We didn’t hear anything. Tap the microphone and speak a little louder.', 'Мы ничего не услышали. Нажмите на микрофон и говорите чуть громче.');
  S2('sp_denied', 'The microphone is blocked. Allow the microphone for this site in your browser settings, then try again.', 'Микрофон заблокирован. Разрешите микрофон для этого сайта в настройках браузера и попробуйте снова.');
  S2('sp_net', 'Speech recognition needs an internet connection. Check your connection and try again.', 'Для распознавания речи нужен интернет. Проверьте подключение и попробуйте снова.');
  S2('sp_nomic', 'No microphone was found on this device.', 'На этом устройстве не найден микрофон.');
  S2('sp_nolang', 'This browser cannot recognise Chinese speech. Please try Google Chrome.', 'Этот браузер не распознаёт китайскую речь. Попробуйте Google Chrome.');
  S2('sp_err', 'Something went wrong with speech recognition. Please try again.', 'Что-то пошло не так с распознаванием речи. Попробуйте ещё раз.');
  S2('sp_ex', 'Excellent! Clear and correct.', 'Отлично! Чётко и правильно.');
  S2('sp_good', 'Good! Almost perfect.', 'Хорошо! Почти идеально.');
  S2('sp_tone', '%c% (%p%): it sounded like the %hn%, but it should be the %e%.', '%c% (%p%): прозвучало как %hn%, а нужно %e%.');
  S2('sp_s1', '1st tone', '1-й тон'); S2('sp_s2', '2nd tone', '2-й тон'); S2('sp_s3', '3rd tone', '3-й тон'); S2('sp_s4', '4th tone', '4-й тон'); S2('sp_s5', 'neutral tone', 'нейтральный тон');
  S2('sp_sound', '%c% (%p%): not quite clear. Say it again, slowly.', '%c% (%p%): не совсем чётко. Скажите ещё раз, медленнее.');
  S2('sp_miss', '%c% (%p%): this one was missing.', '%c% (%p%): этот слог пропущен.');
  S2('sp_t1', '1st tone (high and flat)', '1-й тон (высокий, ровный)');
  S2('sp_t2', '2nd tone (rising)', '2-й тон (восходящий)');
  S2('sp_t3', '3rd tone (low, dipping)', '3-й тон (низкий, с провалом)');
  S2('sp_t4', '4th tone (falling)', '4-й тон (нисходящий)');
  S2('sp_t5', 'neutral tone (short and light)', 'нейтральный тон (короткий, лёгкий)');
  S2('sp_pyshow', 'Show pinyin', 'Показать пиньинь');
  S2('sp_pyhide', 'Hide pinyin', 'Скрыть пиньинь');
  S2('sp_toneonly', 'The sounds could not be checked this time, so only your tones were judged.', 'В этот раз не удалось проверить звуки, поэтому оценены только тоны.');
  S2('sp_notone', 'The tones could not be checked this time. Try again, a little louder.', 'В этот раз не удалось проверить тоны. Попробуйте ещё раз, чуть громче.');
  S2('sp_twice', 'Good! Now say it once more to check the tones.', 'Хорошо! Теперь скажите ещё раз, чтобы проверить тоны.');
  S2('sp_dphone', 'On a phone only the sounds are checked here, not the tones (85% at most).', 'На телефоне здесь проверяются только звуки, без тонов (максимум 85%).');
  S2('sp_stat', 'Words: %n% · Average: %a%%', 'Слов: %n% · В среднем: %a%%');
  S2('sp_easy', 'You haven’t learned many words yet, so here are easy HSK 1 words.', 'Вы пока выучили мало слов, поэтому здесь простые слова HSK 1.');
  S2('sp_pick', 'Choose a topic', 'Выберите тему');
  S2('sp_rand', 'Random topic', 'Случайная тема');
  S2('sp_lesson', 'Lesson %n%', 'Урок %n%');
  S2('sp_dtap', 'Tap the microphone and read the highlighted line. Keep going line by line.', 'Нажмите на микрофон и прочитайте выделенную реплику. Продолжайте реплику за репликой.');
  S2('sp_redo', 'Now read the red lines again.', 'Теперь прочитайте красные реплики ещё раз.');
  S2('sp_help_on', 'Hide pinyin and translation', 'Скрыть пиньинь и перевод');
  S2('sp_help_off', 'Show pinyin and translation', 'Показать пиньинь и перевод');
  S2('sp_skip', 'Skip line', 'Пропустить');
  S2('sp_stop', 'Stop', 'Стоп');
  S2('sp_done', 'Well done! You read the whole dialogue.', 'Отлично! Вы прочитали весь диалог.');
  S2('sp_first', 'First-try accuracy: %n%%', 'Точность с первой попытки: %n%%');
  S2('sp_redo_all', 'Read it again', 'Прочитать ещё раз');
  S2('sp_other', 'Another topic', 'Другая тема');
  S2('sp_tapline', 'Tip: tap any line to read it now.', 'Совет: нажмите на любую реплику, чтобы прочитать её сейчас.');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }   /* %n% placeholders */
  var $ = function (id) { return document.getElementById(id); };
  var ru = function () { return lang === 'ru'; };

  var css = document.createElement('style');
  css.textContent =
    '#spkEl .spnote{color:var(--muted);font-size:13px;line-height:1.5;margin:14px 2px 0}' +
    '#spkEl .spwarn{background:color-mix(in srgb,#d08a1e 14%,var(--surface));border:1px solid color-mix(in srgb,#d08a1e 45%,var(--line));border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.5;margin-top:12px}' +
    '.spcard{text-align:center;padding:20px 16px 18px}' +
    '.spw{font-family:var(--serif);font-size:clamp(60px,20vw,104px);line-height:1.15;font-weight:600;word-break:keep-all}' +
    '.sppy{font-size:22px;color:var(--muted);min-height:32px;margin-top:2px}.spm{font-size:15px;color:var(--muted);margin-top:2px}' +
    '.sprow{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}' +
    '.sppill{padding:8px 14px;font:inherit;font-size:14px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}' +
    '.spmic{width:84px;height:84px;border-radius:50%;border:0;background:var(--seal);color:#fff;display:grid;place-items:center;margin:16px auto 6px;cursor:pointer;box-shadow:0 5px 0 color-mix(in srgb,var(--seal) 60%,black);transition:transform .15s}' +
    '.spmic:active{transform:translateY(3px);box-shadow:0 2px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.spmic svg{width:36px;height:36px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.spmic.on{animation:sppulse 1.1s ease-out infinite}.spmic.on svg{fill:rgba(255,255,255,.35)}' +
    '@keyframes sppulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--seal) 55%,transparent)}100%{box-shadow:0 0 0 24px transparent}}' +
    '.spmic:disabled{opacity:.35;cursor:default;animation:none}' +
    '.spst{text-align:center;color:var(--muted);font-size:14px;min-height:22px;margin:4px 0}' +
    '.spres{margin-top:14px;padding:16px;border-radius:18px;border:1px solid var(--line);background:var(--surface);text-align:center}' +
    '.sppct{font-size:46px;font-weight:800;line-height:1.1}.sppct.g{color:#2f8a52}.sppct.m{color:#c07a12}.sppct.r{color:#c9302c}' +
    '.spmsg{font-size:15px;line-height:1.5;margin-top:6px}.spmsg p{margin:4px 0}.sphd{color:var(--muted);font-size:14px;margin-top:6px}' +
    '.spsy{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}' +
    '.spsy span{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:6px 10px;border-radius:12px;border:1px solid var(--line);font-size:13px}' +
    '.spsy b{font-family:var(--serif);font-size:24px;line-height:1.2}' +
    '.spsy .sy-ok,.spln.spg{background:color-mix(in srgb,#2fa05a 34%,var(--surface));border-color:#2f9a55}' +
    '.spsy .sy-tone{background:color-mix(in srgb,#e0a02a 34%,var(--surface));border-color:#d08a1e}' +
    '.spsy .sy-sound,.spsy .sy-miss,.spln.spr{background:color-mix(in srgb,#d8463f 34%,var(--surface));border-color:#c9302c}' +
    '.spln.spg.cur{border-color:#2f9a55}.spln.spr.cur{border-color:#c9302c}' +
    '.sptwice{font-size:18px;font-weight:700;line-height:1.4;border-color:var(--seal)}' +
    '.spstat{text-align:center;color:var(--muted);font-size:13px;margin-top:10px}' +
    /* topics */
    '.sptops{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}' +
    '.sptop{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;font:inherit;text-align:left;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:14px;cursor:pointer}' +
    '.sptop:hover{border-color:var(--ink)}.sptop small{display:block;color:var(--muted);font-size:12px}.sptop b{display:block;font-size:15px;font-weight:800}' +
    '.sptop .n{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:color-mix(in srgb,var(--seal) 12%,var(--surface));color:var(--seal);font-weight:800;font-size:14px}' +
    '.splv{margin:18px 2px 0;font-size:13px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}' +
    '.sprand{margin-top:14px!important}' +
    /* dialogue */
    '.sphead{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:6px}.sphead h3{margin:0;font-size:18px}' +
    '.spln{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1.5px solid var(--line);border-radius:16px;background:var(--surface);margin-top:10px;cursor:pointer;transition:background-color .35s,border-color .35s,box-shadow .25s}' +
    '.spln.cur{border-color:var(--seal);box-shadow:0 0 0 3px color-mix(in srgb,var(--seal) 20%,transparent)}' +
    '.spln.b{margin-left:28px}.spln.a{margin-right:28px}' +
    '.spwho{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;color:#fff;background:#3d7ea6;margin-top:3px}.spln.b .spwho{background:#b9772a}' +
    '.spbody{flex:1;min-width:0}.spzh{font-family:var(--serif);font-size:22px;line-height:1.45}' +
    '.sppl{font-size:14px;color:var(--muted)}.sptl{font-size:14px}.spnohelp .sppl,.spnohelp .sptl{display:none}' +
    '.spsc{flex:none;font-weight:800;font-size:13px;margin-top:5px;min-width:36px;text-align:right}' +
    '.spheard{font-size:13px;color:var(--muted);margin-top:4px}' +
    '.spbar{position:sticky;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:5;margin-top:16px;display:flex;align-items:center;justify-content:center;gap:14px}' +
    '.spbar .spmic{width:68px;height:68px;margin:0;flex:none}.spbar .spmic svg{width:30px;height:30px}.spbar .spskip{height:68px;padding:0 30px;font-size:17px;font-weight:700;border-radius:999px;box-shadow:0 4px 14px -6px rgba(0,0,0,.35)}' +
    '.spdone{text-align:center}.spdone .tem{font-size:46px}' +
    '@media (min-width:700px){.sptops{grid-template-columns:1fr 1fr}}' +
    '@media (min-width:1024px){.spbar{bottom:16px}#spkEl{max-width:820px}}' +
    '.ic-sp .name::before{content:"🎙️"}' +
    /* with the Speaking tile the home grid has an odd number of tiles: the last one (Store) goes full width */
    '#menu>.menu>#shBtn:last-child:nth-child(odd){grid-column:1/-1;flex-direction:row;align-items:center}' +
    '#menu>.menu>#shBtn:last-child:nth-child(odd) .name{flex-direction:row;align-items:center}#menu>.menu>#shBtn:last-child:nth-child(odd) .name::before{margin-right:12px}';
  document.head.appendChild(css);

  var el = mk('div'); el.id = 'spkEl'; el.hidden = true; $('page').appendChild(el);
  var MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg>';

  /* ================= pinyin helpers ================= */
  var TM = { 'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4], 'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4], 'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4], 'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4], 'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4], 'ǖ': ['v', 1], 'ǘ': ['v', 2], 'ǚ': ['v', 3], 'ǜ': ['v', 4], 'ü': ['v', 5], 'ń': ['n', 2], 'ň': ['n', 3], 'ǹ': ['n', 4] };
  function isV(c) { return !!TM[c] && TM[c][0] !== 'n' || 'aeiouv'.indexOf(c) >= 0; }
  /* "nǐ hǎo" -> [{s:'nǐ', b:'ni', t:3}, {s:'hǎo', b:'hao', t:3}] (the same splitting rules as the app's Practice) */
  function sylls(str) {
    var s = String(str || '').normalize('NFC'), out = [], i = 0, n = s.length;
    function low(k) { return (s[k] || '').toLowerCase(); }
    function nv(k) { return k < n && isV(low(k)); }
    while (i < n) {
      var c = low(i);
      if (!/[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/.test(c)) { i++; continue; }
      var st = i, init = '', two = low(i) + low(i + 1);
      if (two === 'zh' || two === 'ch' || two === 'sh') { init = two; i += 2; }
      else if (!isV(c)) { init = c; i++; }
      var v = '', tone = 5;
      while (i < n && isV(low(i))) { var m = TM[low(i)]; if (m && m[1] < 5 && tone < 5) break; /* yúé = yú + é */ if (m) { v += m[0]; if (m[1] < 5) tone = m[1]; } else v += low(i); i++; }
      if (!v) { if (init === 'm' || init === 'n') { out.push({ s: s.slice(st, i), b: init, t: 5 }); } continue; }
      var fin = '', r1 = low(i) + low(i + 1);
      if (r1 === 'ng' && !nv(i + 2)) { fin = 'ng'; i += 2; }
      else if (low(i) === 'n' && !nv(i + 1)) { fin = 'n'; i++; }
      if (low(i) === 'r' && !nv(i + 1)) { fin += 'r'; i++; }
      var b = init + v + fin;
      if (/^(j|q|x|y)u/.test(b)) b = b.replace(/^(j|q|x|y)u/, '$1v');   /* ju = jü */
      out.push({ s: s.slice(st, i), b: b, t: tone });
    }
    return out;
  }
  window.zhPySyl = sylls;   /* also used by the camera scanner */
  var TB = { a: 'aāáǎà', e: 'eēéěè', i: 'iīíǐì', o: 'oōóǒò', u: 'uūúǔù', v: 'üǖǘǚǜ' };
  function marked(b, t) {   /* 'hao',3 -> 'hǎo' */
    var w = b.replace(/^(j|q|x|y)v/, '$1u');
    if (!t || t === 5) return w.replace('v', 'ü');
    var k = w.indexOf('a'); if (k < 0) k = w.indexOf('e'); if (k < 0 && w.indexOf('ou') >= 0) k = w.indexOf('o');
    if (k < 0) { for (var j = w.length - 1; j >= 0; j--) if ('iouv'.indexOf(w[j]) >= 0) { k = j; break; } }
    if (k < 0) return w;
    return (w.slice(0, k) + TB[w[k]].charAt(t) + w.slice(k + 1)).replace('v', 'ü');
  }
  var HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
  function hans(t) { return Array.from(String(t || '')).filter(function (c) { return HAN.test(c); }); }
  function inf(c) { try { return typeof info === 'function' ? info(c) : null; } catch (e) { return null; } }
  function readsOf(c) {   /* every known reading of one character */
    var out = [], seen = {};
    function add(p) { sylls(p).forEach(function (x) { var k = x.b + x.t; if (!seen[k]) { seen[k] = 1; out.push(x); } }); }
    if (WORDS[c]) add(WORDS[c][1]);
    if (typeof LPY === 'object' && LPY[c]) add(LPY[c]);
    var D = (typeof HZ === 'object' && HZ[c]) || inf(c);
    if (D && D.p) D.p.forEach(add);
    return out;
  }
  function wordPy(w) { return WORDS[w] ? WORDS[w][1] : (typeof LPY === 'object' && LPY[w]) || ''; }
  /* a run of characters -> one expected reading per character, using whole words where possible */
  function segReads(chs) {
    var out = [], i = 0;
    while (i < chs.length) {
      var L = Math.min(5, chs.length - i), w = null, s = null;
      for (; L > 1; L--) { var x = chs.slice(i, i + L).join(''), p = wordPy(x); if (p) { var sy = sylls(p); if (sy.length === L) { w = x; s = sy; break; } } }
      if (w) { for (var k = 0; k < L; k++) out.push({ c: chs[i + k], r: s[k] }); i += L; }
      else { var r = readsOf(chs[i]); out.push({ c: chs[i], r: r[0] || null }); i++; }
    }
    return out;
  }
  function expected(text, py) {
    var chs = hans(text), s = py ? sylls(py) : [];
    if (s.length === chs.length && chs.length) return chs.map(function (c, i) { return { c: c, r: s[i] }; });
    return segReads(chs);
  }
  window.zhPyOf = function (text) { return segReads(hans(text)).map(function (x) { return x.r ? x.r.s : ''; }); };   /* camera scanner */

  /* ---- what the recogniser wrote: digits become Chinese numbers, everything else but characters goes ---- */
  var DG = '零一二三四五六七八九';
  function numZh(d, nextCh) {
    if (d.length > 4 || (d.length === 4 && nextCh === '年') || /^0\d/.test(d)) return d.split('').map(function (x) { return DG[+x]; }).join('');
    var v = +d; if (!v) return '零';
    var U = ['', '十', '百', '千'], r = d.split('').reverse(), out = '', zero = false;
    for (var i = r.length - 1; i >= 0; i--) { var x = +r[i]; if (!x) { zero = true; continue; } if (zero && out) out += '零'; zero = false; out += DG[x] + U[i]; }
    return out.indexOf('一十') === 0 ? out.slice(1) : out;
  }
  function norm(t) {
    t = String(t || '').replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); });
    return t.replace(/\d+/g, function (d, at, all) { return numZh(d, all.charAt(at + d.length)); });
  }
  function heardChars(t) {
    var chs = hans(norm(t)), ctx = segReads(chs);
    return chs.map(function (c, i) { var rs = readsOf(c); if (ctx[i].r && !rs.some(function (x) { return x.b === ctx[i].r.b && x.t === ctx[i].r.t; })) rs.unshift(ctx[i].r); else if (ctx[i].r) { rs = [ctx[i].r].concat(rs.filter(function (x) { return !(x.b === ctx[i].r.b && x.t === ctx[i].r.t); })); } return { c: c, rs: rs }; });
  }

  /* ---- comparing one expected syllable with one heard character ---- */
  var INI = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'y', 'w'];
  function split(b) { for (var i = 0; i < INI.length; i++) if (b.indexOf(INI[i]) === 0) return [INI[i], b.slice(INI[i].length)]; return ['', b]; }
  var NEAR_I = { 'z|zh': 1, 'c|ch': 1, 's|sh': 1, 'n|l': 1, 'f|h': 1, 'l|r': 1, 'j|zh': 1, 'q|ch': 1, 'x|sh': 1, 'b|p': 1, 'd|t': 1, 'g|k': 1 };
  var NEAR_F = { 'in|ing': 1, 'en|eng': 1, 'an|ang': 1, 'ian|iang': 1, 'uan|uang': 1, 'un|ong': 1, 'e|ou': 1, 'i|v': 1, 'u|v': 1 };
  function near(a, b) {
    var A = split(a), B = split(b);
    var ni = A[0] === B[0] || NEAR_I[A[0] + '|' + B[0]] || NEAR_I[B[0] + '|' + A[0]], nf = A[1] === B[1] || NEAR_F[A[1] + '|' + B[1]] || NEAR_F[B[1] + '|' + A[1]];
    if (ni && nf) return 0.4;
    if (A[1] === B[1] || A[0] === B[0]) return 0.2;
    return 0;
  }
  var SAME = { '二两': 1, '两二': 1, '他她': 1, '她他': 1, '他它': 1, '它他': 1, '她它': 1, '它她': 1, '的地': 1, '地的': 1, '的得': 1, '得的': 1, '那哪': 0, '吗嘛': 1, '嘛吗': 1, '呀啊': 1, '啊呀': 1 };
  function sim(e, h) {
    if (e.c === h.c || SAME[e.c + h.c]) return { v: 1, k: 'ok', hr: h.rs[0] };
    if (!e.r) return { v: 0, k: 'sound', hr: h.rs[0] };
    var best = { v: 0, k: 'sound', hr: h.rs[0] };
    h.rs.forEach(function (r) {
      var o;
      if (r.b === e.r.b) {
        if (r.t === e.r.t || e.r.t === 5) o = { v: 1, k: 'ok', hr: r };
        else if (r.t === 5) o = { v: 0.8, k: 'tone', hr: r };
        else o = { v: 0.55, k: 'tone', hr: r };
      } else { var nv = near(e.r.b, r.b); o = { v: nv, k: 'sound', hr: r }; }
      if (o.v > best.v) best = o;
    });
    return best;
  }
  /* align expected and heard (best total), score 0-100. snd: line them up by the sounds alone (the tones are judged elsewhere or not at all) */
  var XTRA = 0.25;   /* what every extra word costs */
  function scoreOne(E, heard, snd) {
    var H = heardChars(heard), n = E.length, m = H.length, X = XTRA;
    if (!n) return { p: 0, d: [], heard: heard, H: H };
    var D = [], B = [], S = [];
    for (var i = 0; i <= n; i++) { D.push(new Array(m + 1)); B.push(new Array(m + 1)); S.push(new Array(m + 1)); }
    D[0][0] = 0;
    for (var j = 1; j <= m; j++) { D[0][j] = -X * j; B[0][j] = 'l'; }
    for (i = 1; i <= n; i++) { D[i][0] = 0; B[i][0] = 'u'; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var s = S[i][j] = sim(E[i - 1], H[j - 1]);
      var dg = D[i - 1][j - 1] + (snd && s.k === 'tone' ? 1 : s.v), up = D[i - 1][j], lf = D[i][j - 1] - X;
      if (dg >= up && dg >= lf) { D[i][j] = dg; B[i][j] = 'd'; } else if (up >= lf) { D[i][j] = up; B[i][j] = 'u'; } else { D[i][j] = lf; B[i][j] = 'l'; }
    }
    var d = []; i = n; j = m;
    while (i > 0) {
      var b = j > 0 ? B[i][j] : 'u';
      if (b === 'd') { var z = S[i][j]; d.unshift({ c: E[i - 1].c, r: E[i - 1].r, k: z.v >= 1 ? 'ok' : z.v > 0.1 || z.k === 'tone' ? z.k : 'sound', h: H[j - 1].c, hr: z.hr, v: z.v }); i--; j--; }
      else if (b === 'u') { d.unshift({ c: E[i - 1].c, r: E[i - 1].r, k: 'miss', v: 0 }); i--; }
      else j--;
    }
    return { p: Math.max(0, Math.min(100, Math.round(100 * D[n][m] / n))), d: d, heard: heard, H: H };
  }
  /* tones: what the voice itself did (judgeTones below), one entry per syllable; null = not measured; false = only the sounds count */
  function score(text, py, alts, tones) {
    var E = expected(text, py), best = null;
    if (tones && tones.length !== E.length) tones = null;
    (alts || []).forEach(function (a) { var r = scoreOne(E, a, tones || tones === false); if (!best || r.p > best.p) best = r; });
    if (!best) return { p: 0, d: E.map(function (x) { return { c: x.c, r: x.r, k: 'miss' }; }), heard: '' };
    var sum = 0, meant = 0, seen = 0, said = 0, unknown = false;
    best.d.forEach(function (x, i) {
      var v = x.v || 0, T = tones && tones[i];
      if (x.h) said++;
      if (allowed(E, i).length) meant++; else if (!x.r) unknown = true;
      if (tones === false && x.k === 'tone') { x.k = 'ok'; v = 1; }
      if (T && v >= 0.55) {      /* the right sound was heard: the tone is judged by the pitch */
        seen++;
        if (T.ok) { x.k = 'ok'; v = 1; } else { x.k = 'tone'; x.hr = { b: x.r.b, t: T.t }; v = 0.4 + 0.4 * T.m; }
      }
      sum += v;
    });
    if (E.length) best.p = Math.max(0, Math.min(100, Math.round(100 * (sum - XTRA * (best.H.length - said)) / E.length)));
    if ((tones === false || unknown || (meant < 3 ? seen < meant : seen * 2 < meant)) && best.p > 85) { best.p = 85; best.noTone = true; }   /* the tones were not measured: no full marks */
    return best;
  }
  /* the recogniser heard nothing, but the voice was measured: judge the tones alone (never more than 85%, the sounds are unchecked) */
  function toneOnly(text, py, tones) {
    var E = expected(text, py), sum = 0;
    var d = E.map(function (x, i) {
      var T = tones[i], bad = T && !T.ok, v = bad ? 0.4 + 0.4 * T.m : 1;
      sum += v; return { c: x.c, r: x.r, k: bad ? 'tone' : 'ok', hr: bad ? { b: x.r.b, t: T.t } : null, v: v };
    });
    return { p: Math.min(85, Math.max(0, Math.round(100 * sum / (E.length || 1)))), d: d, heard: '', toneOnly: true };
  }
  window.zhSpeakScore = score;   /* used by tests */


  /* ================= tones from the voice =================
     The speech recogniser mostly writes down the word it expects, so it hardly ever tells a wrong tone. So the pitch of the voice is
     measured as well (microphone -> pitch every 20 ms) and the shape of every syllable is compared with the four tones.
     Everything happens on the device; nothing is recorded or sent.
     Computers can give the microphone to both at once. Phones cannot (Android: "two ordinary apps can never capture audio at the
     same time", the recogniser is another app and then hears only silence; tried on 21 Dec 2026). So phones take turns (TURNS):
     first the recogniser alone, then the word once more for the tones; in dialogues only the sounds are checked.
     ?spk=both / ?spk=turns in the address tries the other way. */
  var TURNS = /[?&]spk=turns/.test(location.search) || (!/[?&]spk=both/.test(location.search) && (/Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)));
  var PT = { ok: true, seq: 0, ctx: null, stream: null, an: null, buf: null, timer: null, frames: [], sr: 44100 };
  function pitchOf(b, sr) {   /* the end of a piece of sound -> {rms: how loud, f: pitch in Hz, 0 = no clear pitch} */
    var q = Math.max(1, Math.round(sr / 8000)), r = sr / q, n = Math.round(r * 0.028), lo = Math.floor(r / 480), hi = Math.ceil(r / 60);
    var N = n + hi + 2, L = N + 8, st = b.length - L * q, y = new Float32Array(L), x = new Float32Array(N), i, k, l, s, m = 0;
    if (st < 0) return { rms: 0, f: 0 };
    for (i = 0; i < L; i++) { for (s = 0, k = 0; k < q; k++) s += b[st + i * q + k]; y[i] = s / q; m += y[i]; }
    m /= L;
    for (s = 0, i = 0; i < n; i++) { var c0 = y[i + (hi >> 1)] - m; s += c0 * c0; }
    var rms = Math.sqrt(s / n); if (rms < 0.003) return { rms: rms, f: 0 };
    var z = new Float32Array(L); for (i = 0; i < L - 4; i++) z[i] = (y[i] + y[i + 1] + y[i + 2] + y[i + 3] + y[i + 4]) / 5 - m;   /* only the deep part of the voice, */
    for (i = 0; i < N; i++) x[i] = (z[i] + z[i + 1] + z[i + 2] + z[i + 3] + z[i + 4]) / 5;                                         /* else a quickly falling tone is lost */
    var c = new Float32Array(hi + 2), mx = 0;
    for (l = lo - 1; l <= hi + 1; l++) {
      var a = (hi + 1 - l) >> 1, e1 = 0, e2 = 0; s = 0;
      for (i = a; i < a + n; i++) { var u = x[i], v = x[i + l]; s += u * v; e1 += u * u; e2 += v * v; }
      c[l] = s / Math.sqrt(e1 * e2 + 1e-9); if (l >= lo && l <= hi && c[l] > mx) mx = c[l];
    }
    if (mx < 0.5) return { rms: rms, f: 0 };
    for (l = lo; l <= hi; l++) if (c[l] >= 0.85 * mx && c[l] >= c[l - 1] && c[l] >= c[l + 1]) {   /* the first strong peak: avoids octave errors */
      var d = c[l - 1] - 2 * c[l] + c[l + 1]; return { rms: rms, f: r / (l + (d ? 0.5 * (c[l - 1] - c[l + 1]) / d : 0)) };
    }
    return { rms: rms, f: 0 };
  }
  function ptTick() {
    if (!PT.an) return;
    PT.an.getFloatTimeDomainData(PT.buf);
    var o = pitchOf(PT.buf, PT.sr); o.t = Date.now(); PT.frames.push(o);
    if (PT.frames.length > 1500) PT.frames.shift();
  }
  function ptStart(wait) {   /* opens the microphone for the pitch; resolves true when it is open, false when it could not be opened (in time) */
    ptStop(); PT.frames = [];
    var my = PT.seq;
    return new Promise(function (res) {
      if (!PT.ok || !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) { res(false); return; }
      setTimeout(function () { res(false); }, wait || 1500);
      (function open(again) {
        navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: true } }).then(function (st) {
          var AC = window.AudioContext || window.webkitAudioContext;
          function drop() { st.getTracks().forEach(function (t) { t.stop(); }); res(false); }
          if (my !== PT.seq) { drop(); return; }   /* stopped (or started anew) in the meantime */
          try {
            PT.stream = st; PT.ctx = new AC(); PT.sr = PT.ctx.sampleRate;
            if (PT.ctx.state === 'suspended' && PT.ctx.resume) PT.ctx.resume().catch(function () {});
            var src = PT.ctx.createMediaStreamSource(st); PT.an = PT.ctx.createAnalyser(); PT.an.fftSize = PT.sr > 64000 ? 8192 : 4096; src.connect(PT.an); PT.buf = new Float32Array(PT.an.fftSize);
            PT.timer = setInterval(ptTick, 20); res(true);
          } catch (e) { ptStop(); drop(); }
        }).catch(function (e) {
          if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) { if (my === PT.seq) PT.ok = false; res(false); }
          else if (again && my === PT.seq) setTimeout(function () { if (my === PT.seq) open(again - 1); else res(false); }, 400);   /* the recogniser may not have let go of it yet */
          else res(false);
        });
      })(2);
    });
  }
  function ptStop() {
    PT.seq++; clearInterval(PT.timer); PT.timer = null; PT.an = null;
    try { if (PT.stream) PT.stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    try { if (PT.ctx) PT.ctx.close(); } catch (e) {}
    PT.stream = null; PT.ctx = null;
  }
  function heardVoice(frames, ms) {   /* {n: pieces with a voice in the last ms, last: time of the newest one} */
    var from = Date.now() - ms, pk = 0, n = 0, last = 0;
    frames.forEach(function (x) { if (x.t > from && x.f > 0 && x.rms > pk) pk = x.rms; });
    frames.forEach(function (x) { if (x.t > from && x.f > 0 && x.rms > Math.max(0.01, 0.2 * pk)) { n++; last = x.t; } });
    return { n: n, last: last };
  }

  /* ---- judging: lenient on purpose, a tone is only called wrong when the voice clearly did something else ----
     One syllable alone: simple rules on the pitch curve. Several syllables: how likely the curve (slope, bend, S-shape, height) is
     for each tone; the numbers in TQ were worked out from 690 readings of HSK 1-2 words and lines read by six synthetic Mandarin voices
     (a = inside a word, b = last syllable, d = longer lines; per tone 4 averages, 10 weights, 1 constant). */
  var TQ = { a: [[0.02, -0.38, -0.32, 1.25, 1.014, 0.159, -1.2, 0.022, 0.805, 0.027, 0.069, 1.159, -0.011, 0.189, 2.11],
    [1.4, 0.22, 0.52, -0.78, 0.563, 0.01, -0.973, -0.104, 0.402, -0.248, 0.134, 1.1, -0.025, 0.158, 3.9],
    [-1.06, 0.49, -0.75, -1.92, 0.594, -0.142, -1.003, -0.07, 0.376, 0.012, 0.091, 0.95, -0.055, 0.214, 3.77],
    [-1.69, -0.54, -1.15, 1.42, 0.587, 0.048, -0.946, -0.037, 0.602, 0.083, 0.171, 1.152, -0.052, 0.178, 3.13]],
    b: [[-0.02, 0.03, -0.14, 0.55, 1.086, 0.092, -1.174, -0.129, 1.132, 0.159, -0.068, 1.259, -0.131, 0.386, 0.86],
    [0.33, 0.88, -0.11, -2.11, 0.427, 0.135, -0.641, -0.117, 0.31, -0.158, 0.052, 0.801, -0.16, 0.251, 4.19],
    [-1.19, 0.97, -0.94, -2.06, 0.352, 0.113, -0.745, -0.015, 0.312, -0.043, -0.055, 0.854, -0.045, 0.285, 4.29],
    [-2.15, -1.12, -1.44, -0.53, 0.795, 0.144, -1.21, -0.163, 0.588, -0.027, 0.244, 1.186, 0.016, 0.21, 2.89]],
    d: [[0.14, -0.26, -0.11, 1.26, 0.862, -0.07, -1.249, -0.039, 0.978, 0.031, 0.167, 1.285, -0.003, 0.159, 2.24],
    [0.43, -0.03, -0.02, -0.42, 0.42, 0.038, -0.77, -0.041, 0.313, -0.121, 0.15, 0.895, -0.017, 0.129, 4.87],
    [-0.9, 0.21, -0.78, -1.6, 0.438, -0.005, -0.785, -0.007, 0.333, -0.03, 0.104, 0.875, -0.018, 0.128, 4.7],
    [-1.18, -0.25, -0.82, 0.65, 0.645, -0.034, -1.266, -0.007, 0.618, -0.032, 0.169, 1.105, 0.016, 0.175, 3.46]] };
  function voiceLine(frames) {   /* pitch in semitones per piece, NaN = no voice; measuring mistakes removed */
    var pk = 0; frames.forEach(function (x) { if (x.f > 0 && x.rms > pk) pk = x.rms; });
    var lim = Math.max(0.008, 0.1 * pk), F = frames.map(function (x) { return x.f > 0 && x.rms >= lim ? 12 * Math.log(x.f / 55) / Math.LN2 : NaN; });
    var s = F.filter(function (v) { return v === v; }).sort(function (a, b) { return a - b; }); if (!s.length) return null;
    var mid = s[s.length >> 1];
    F = F.map(function (v) { if (v !== v) return v; while (v - mid > 8) v -= 12; while (mid - v > 8) v += 12; return Math.abs(v - mid) > 8 ? NaN : v; });
    return F.map(function (v, i) {
      if (v !== v) return v;
      var w = []; for (var k = -2; k <= 2; k++) if (k && F[i + k] === F[i + k] && F[i + k] !== undefined) w.push(F[i + k]);
      if (!w.length) return NaN;
      w.sort(function (a, b) { return a - b; });
      return Math.abs(v - (w[(w.length - 1) >> 1] + w[w.length >> 1]) / 2) > 3 ? NaN : v;
    });
  }
  function pointsOf(F, a, b) { var p = []; for (var i = a; i < b; i++) if (F[i] === F[i]) p.push(F[i]); return p; }
  function cutSyllables(frames, F, n) {   /* where the syllables begin and end: quiet moments, about equally long pieces; null = too little voice */
    var a = -1, b = -1, cnt = 0, i, j, g;
    F.forEach(function (v, k) { if (v === v) { cnt++; if (a < 0) a = k; b = k + 1; } });
    if (a < 0 || cnt < (n === 1 ? 5 : 4 * n)) return null;
    if (n === 1) return [a, b];
    function env(k) { var s = 0, c = 0; for (var q = -1; q <= 1; q++) if (frames[k + q]) { s += frames[k + q].rms; c++; } return s / c; }
    var cost = []; for (j = a; j < b; j++) { var m = 1e-6; for (i = Math.max(a, j - 9); i < Math.min(b, j + 9); i++) m = Math.max(m, frames[i].rms); cost[j] = env(j) / m + (F[j] === F[j] ? 0.25 : 0); }
    cost[b] = 0;
    var avg = (b - a) / n, lo = Math.max(4, Math.floor(avg * 0.4)), hi = Math.ceil(avg * 2), D = [{}], B = []; D[0][a] = 0;
    for (g = 0; g < n; g++) {
      var N = {}, K = {};
      Object.keys(D[g]).forEach(function (k) {
        k = +k;
        for (var e = k + lo; e <= Math.min(b, k + hi); e++) {
          if (g === n - 1 && e !== b) continue;
          var d = Math.log((e - k) * (g === n - 1 ? 0.85 : 1) / avg), sc = D[g][k] - 0.6 * d * d - cost[e];
          if (!(N[e] >= sc)) { N[e] = sc; K[e] = k; }
        }
      });
      D.push(N); B.push(K);
    }
    if (D[n][b] === undefined) return null;
    var cuts = [b]; for (g = n - 1; g >= 0; g--) cuts.unshift(B[g][cuts[0]]);
    return cuts;
  }
  function trim(p) { var c = p.length >= 8 ? 1 : 0; return p.slice(c, p.length - c); }
  function offBy(p) {   /* one syllable alone: how many semitones the curve is outside what each tone allows */
    p = trim(p); var n = p.length;
    p = p.map(function (v, i) { return (p[Math.max(0, i - 1)] + v + p[Math.min(n - 1, i + 1)]) / 3; });
    var s = p[0], e = p[n - 1], mx = -99, mn = 99, ni = 0, fall = 0, rise = 0;
    p.forEach(function (v, i) { if (v > mx) mx = v; if (v < mn) { mn = v; ni = i; } fall = Math.max(fall, mx - v); rise = Math.max(rise, v - mn); });
    var up = e - mn, down = s - mn, late = ni / (n - 1), o = function (x) { return Math.max(0, x); };
    return { 1: o(rise - 2.4) + o(fall - 5) + o(Math.min(down, up) - 0.7), 2: o(1.6 - rise) + o(down - up * 1.1 - 1) + (late > 0.8 ? o(down - 1) : 0),
      3: (up < 1 ? o(fall - 5) : 0) + o(1.3 - (mx - mn)) + (late < 0.2 ? o(rise - 5) : 0), 4: o(1.5 - (mx - e)) + o(e - s - 1) + o(rise - fall) };
  }
  function curve(p, mid) {   /* slope, bend, S-shape and height of one syllable */
    p = trim(p); var n = p.length, q = [], h = 0, s = 0, u = 0, w = 0, k;
    for (k = 0; k < 9; k++) { var x = k * (n - 1) / 8, i = Math.floor(x), j = Math.min(n - 1, i + 1); q.push(p[i] + (p[j] - p[i]) * (x - i)); h += q[k] / 9; }
    for (k = 0; k < 9; k++) { var y = k / 4 - 1, v = q[k] - h; s += v * y; u += v * (1.5 * y * y - 0.5); w += v * (2.5 * y * y * y - 1.5 * y); }
    function lim(v, m) { return Math.max(-m, Math.min(m, v)); }
    return [lim(s / 3.75, 6), lim(u / 2, 5.5), lim(w / 1.8, 3.5), lim(h - mid, 7)];
  }
  function likely(M, x) {   /* -> {1..4: how likely (log)} */
    var o = {};
    M.forEach(function (t, k) { var y = x.map(function (v, i) { return v - t[i]; }), q = 0, at = 4; for (var a = 0; a < 4; a++) for (var b = a; b < 4; b++) q += t[at++] * y[a] * y[b]; o[k + 1] = -0.5 * (q + t[14]); });
    return o;
  }
  function allowed(E, i) {   /* the tones that are right for this syllable; [] = not judged (neutral tone, no pinyin) */
    var x = E[i], nx = E[i + 1], nt = nx && nx.r ? nx.r.t : 0; if (!x.r || !(x.r.t >= 1 && x.r.t <= 4)) return [];
    if (x.c === '一') return nx ? [1, 2, 4] : [1];            /* yī alone and in numbers, yí before a 4th tone, else yì */
    if (x.c === '不') return nx ? [2, 4] : [4];               /* bù, before a 4th tone bú */
    if (x.r.t === 3 && nx) return nt === 3 ? [3, 1, 2] : [3, 1];   /* 3-3 becomes 2-3; before another syllable a 3rd tone is only its low part */
    return [x.r.t];
  }
  function judgeTones(frames, E) {   /* -> one {ok, t: what it sounded like, m: 0-1} or null (not judged) per syllable; null when the voice was too short or unclear */
    var n = E.length; if (!n || n > 16) return null;
    var fr = [], quiet = 0; frames.forEach(function (x) { if (x.f > 0) quiet = 0; else quiet++; if (quiet <= 6) fr.push(x); });   /* pauses are shortened */
    var F = voiceLine(fr), cuts = F && cutSyllables(fr, F, n); if (!cuts) return null;
    var A = E.map(function (_, i) { return allowed(E, i); }), T = [1, 2, 3, 4], i, any = false;
    if (n === 1) {
      if (!A[0].length) return [null];
      var P = offBy(pointsOf(F, cuts[0], cuts[1])), t0 = A[0][0], best = T.filter(function (t) { return t !== t0; }).sort(function (a, b) { return P[a] - P[b]; })[0];
      return [{ ok: P[t0] <= 0.5, t: P[t0] <= 0.5 ? t0 : best, m: Math.max(0, 1 - 0.3 * P[t0]) }];
    }
    var all = pointsOf(F, 0, F.length).sort(function (a, b) { return a - b; }), mid = all[all.length >> 1], sum = 0, cnt = 0;
    var L = A.map(function (acc, k) {
      var p = pointsOf(F, cuts[k], cuts[k + 1]); if (!acc.length || p.length < 4) return null;
      var l = likely(n > 4 ? TQ.d : k === n - 1 ? TQ.b : TQ.a, curve(p, mid)), top = function (ts) { return ts.reduce(function (a, t) { return l[t] > l[a] ? t : a; }, ts[0]); };
      var me = top(acc), ot = top(T.filter(function (t) { return acc.indexOf(t) < 0; }));
      any = true; cnt++; sum += Math.max(-3, Math.min(3, l[me] - l[ot])); return { me: me, ot: ot, gap: l[ot] - l[me] };
    });
    if (!any) return null;
    /* a single doubtful syllable passes; when the whole word or line leans to other tones, it is judged more strictly */
    var strict = cnt > 1 && sum / cnt < -0.5, max = strict ? (n > 4 ? 0.5 : 1) : 3;
    return L.map(function (x) { if (!x) return null; var ok = x.gap <= max; return { ok: ok, t: ok ? x.me : x.ot, m: ok ? 1 : Math.max(0, 0.6 - 0.1 * (x.gap - max)) }; });
  }
  window.zhTones = { pitchOf: pitchOf, judge: function (frames, text, py) { return judgeTones(frames, expected(text, py)); } };   /* used by tests */

  /* ================= speech recognition ================= */
  function RecCls() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  var REC = null, micSeq = 0;   /* micSeq: a new number for every start and stop, so that a late answer of an old one is ignored */
  function dropRec() { var r = REC; REC = null; if (r) { try { r.abort(); } catch (e) {} } }   /* only the recogniser */
  function stopRec() { micSeq++; dropRec(); ptStop(); }                                        /* everything that uses the microphone, also what is still opening */
  /* One listening session. The browser's recogniser stops by itself after a few quiet seconds, so it is started again until
     nothing has been said for idleMs. keep = true: stays on after a result and goes on listening (dialogues: line after line).
     The learner stops it by tapping the microphone.
     The pitch reader (ptStart) may already be running: it must not be stopped here.
     REC.flush() = the voice has ended, ask for the result now; REC.renew() = forget what is still on its way and listen on.
     o: {interim(text), result([alternatives]), error(code), end(gotResult, failed)} */
  function listen(o, idleMs, keep) {
    dropRec();
    var R = RecCls(); if (!R) { o.error('unsupported'); return; }
    idleMs = idleMs || 20000;
    var S = { dead: false, r: null, last: '', t0: Date.now(), got: false, fails: 0, turn: 0, over: false };
    function quit() { try { if (S.r) { S.r.onend = S.r.onresult = S.r.onerror = null; S.r.abort(); } } catch (e) {} }
    function kill() { S.dead = true; if (REC === S) REC = null; quit(); }
    function later(ms) { var my = ++S.turn; setTimeout(function () { if (my === S.turn && !S.over) one(); }, ms); }
    S.abort = kill;
    S.flush = function () {
      if (S.dead || S.over) return;
      S.over = true; try { S.r.stop(); } catch (e) {}
      setTimeout(function () { if (!S.dead) close(); }, 2500);
    };
    S.renew = function () { if (S.dead) return; quit(); S.last = ''; S.t0 = Date.now(); later(60); };
    function close() { if (S.last) { var l = S.last; S.last = ''; deliver([l]); if (S.dead) return; } finish(false); }
    REC = S;
    function finish(failed) { kill(); o.end(S.got, failed); }
    function deliver(alts) {
      S.got = true; S.last = ''; S.t0 = Date.now();
      if (!keep) { kill(); o.result(alts); o.end(true, false); return; }
      o.result(alts);
    }
    function one() {
      if (S.dead) return;
      var r, code = null, began = Date.now();
      try { r = new R(); } catch (e) { o.error('unsupported'); finish(true); return; }
      S.r = r; r.lang = 'zh-CN';
      try { if (o.phrases && window.SpeechRecognitionPhrase && 'phrases' in r) r.phrases = o.phrases.map(function (t) { return new SpeechRecognitionPhrase(t, 9); }); } catch (e) {}   /* newer Chrome: tell it which words to expect */
       r.interimResults = true; r.maxAlternatives = 8; r.continuous = true;
      r.onresult = function (e) {
        if (S.dead) return;
        S.t0 = Date.now();
        for (var i = e.resultIndex || 0; i < e.results.length; i++) {
          var res = e.results[i], alts = [];
          for (var k = 0; k < res.length; k++) if (res[k] && res[k].transcript) alts.push(res[k].transcript);
          if (res.isFinal) { if (alts.length) { deliver(alts); if (S.dead) return; } }
          else if (alts[0]) { S.last = alts[0]; o.interim(alts[0]); }
        }
      };
      r.onerror = function (e) { var c = (e && e.error) || 'error'; if (c === 'no-speech' || c === 'aborted') return; code = c; };
      r.onend = function () {
        if (S.dead) return;
        if (code) { o.error(code); finish(true); return; }
        if (S.last) { var lastTxt = S.last; S.last = ''; deliver([lastTxt]); if (S.dead) return; }     /* a very short word often only comes as a "maybe" */
        if (!keep && S.got) return;
        if (S.over) { finish(false); return; }
        if (Date.now() - S.t0 < idleMs) { S.fails = Date.now() - began < 700 ? S.fails + 1 : 0; if (S.fails > 25) { o.error('error'); finish(true); return; } later(S.fails ? 300 : 40); return; }
        finish(false);
      };
      try { r.start(); } catch (e) { if (Date.now() - S.t0 < idleMs) later(300); else finish(true); }
    }
    one();
  }
  function errText(code) {
    return t2({ 'no-speech': 'sp_nothing', 'not-allowed': 'sp_denied', 'service-not-allowed': 'sp_denied', network: 'sp_net', 'audio-capture': 'sp_nomic', 'language-not-supported': 'sp_nolang', unsupported: 'sp_nosup' }[code] || 'sp_err');
  }

  /* ================= pages ================= */
  function head(emo, ttl) { var c = mk('div', 'tcard'); c.append(mk('span', 'tem', emo), mk('h3', 'sec', ttl)); return c; }
  function noSupport() { return RecCls() ? null : mk('div', 'spwarn', t2('sp_nosup')); }
  function home() {
    el.textContent = '';
    [['说', 'read'], ['对', 'dlg']].forEach(function (x) {
      var b = mk('button', 'item'), z = mk('span', 'zh', x[0]), box = mk('span');
      z.lang = 'zh'; box.append(mk('span', 'name', t2('sp_' + x[1])), mk('span', 'desc', t2('sp_' + x[1] + '_d')));
      b.append(z, box); b.addEventListener('click', function () { show('speaking:' + x[1]); }); el.appendChild(b);
    });
    var w = noSupport(); if (w) el.appendChild(w);
  }
  function micBtn(on) {
    var b = mk('button', 'spmic'); b.type = 'button'; b.innerHTML = MIC; b.setAttribute('aria-label', 'Microphone');
    if (!RecCls()) b.disabled = true;
    b.addEventListener('click', on);
    return b;
  }

  /* ---------- 1. read the word ---------- */
  var onHide = null;   /* onHide: puts the microphone button of the open page back when the app goes to the background */
  var DECK = [], DPOS = 0, DSIG = '', RS = { n: 0, sum: 0 };
  function pool() {
    var K = {}; try { K = zhKnown().w; } catch (e) {}
    var ws = Object.keys(K).filter(function (w) { var h = hans(w); return h.length && h.length === w.length && w.length <= 4; });
    if (ws.length >= 6) return { ws: ws, easy: false };
    var e = [];
    (TOPS[1] || []).slice(0, 4).forEach(function (T) { String(T[5] || '').split(' ').forEach(function (w) { if (w && hans(w).length === w.length && e.indexOf(w) < 0) e.push(w); }); });
    if (e.length < 6) e = (LVW[1] || []).slice(0, 40);
    ws.forEach(function (w) { if (e.indexOf(w) < 0) e.push(w); });
    return { ws: e, easy: true };
  }
  function nextWord() {   /* every word once in a random order, then a new shuffle: all words come up equally often */
    var P = pool(), sig = P.ws.length + ':' + P.ws.slice(0, 3).join('');
    if (sig !== DSIG) { DSIG = sig; DECK = shuf(P.ws.slice()); DPOS = 0; }
    if (DPOS >= DECK.length) { var last = DECK[DECK.length - 1]; DECK = shuf(P.ws.slice()); if (DECK.length > 1 && DECK[0] === last) { DECK.push(DECK.shift()); } DPOS = 0; }
    return { w: DECK[DPOS++], easy: P.easy };
  }
  function pyHidden() { try { return localStorage.getItem('zh-spk-py') === '0'; } catch (e) { return false; } }
  function meanOf(w) {
    var m = WORDS[w] ? (ru() && RU[w]) || WORDS[w][2] : '';
    if (!m) { var D = inf(w); m = D && D.d || ''; }
    return m.length > 70 ? m.slice(0, 68) + '…' : m;
  }
  function readPage(word) {
    el.textContent = ''; window.scrollTo(0, 0); stopRec();
    var X = word ? { w: word, easy: false } : nextWord(), w = X.w;
    var E = expected(w, wordPy(w));
    var card = mk('div', 'tcard spcard');
    var big = mk('div', 'spw', w); big.lang = 'zh';
    var pyTxt = wordPy(w) || E.map(function (x) { return x.r ? x.r.s : ''; }).join(' ');
    var py = mk('div', 'sppy', pyHidden() ? '' : pyTxt);
    var mean = mk('div', 'spm', meanOf(w));
    var row = mk('div', 'sprow');
    var tg = mk('button', 'sppill', t2(pyHidden() ? 'sp_pyshow' : 'sp_pyhide')); tg.type = 'button';
    tg.addEventListener('click', function () { var h = !pyHidden(); try { localStorage.setItem('zh-spk-py', h ? '0' : '1'); } catch (e) {} py.textContent = h ? '' : pyTxt; tg.textContent = t2(h ? 'sp_pyshow' : 'sp_pyhide'); });
    row.appendChild(tg);
    if (typeof spkBtn === 'function') { try { row.appendChild(spkBtn(w)); } catch (e) {} }
    card.append(big, py, mean, row);
    el.appendChild(card);
    if (X.easy) el.appendChild(mk('p', 'spnote', t2('sp_easy')));
    var st = mk('div', 'spst', RecCls() ? t2('sp_tap') : '');
    var res = mk('div'), mic, second = null;   /* second: ends the "once more for the tones" step (phones) */
    function off() { mic.classList.remove('on'); st.textContent = t2('sp_tap'); }
    function cancel() { stopRec(); second = null; off(); }
    function show1(r) {   /* the result, or "we didn't hear anything" */
      cancel(); res.textContent = '';
      if (r) { showRes(res, r); RS.n++; RS.sum += r.p; stat.textContent = f(t2('sp_stat'), { n: RS.n, a: Math.round(RS.sum / RS.n) }); }
      else res.appendChild(mk('div', 'spwarn', errText('no-speech')));
    }
    function tonesNow() { try { return PT.timer && heardVoice(PT.frames, 30000).n >= 5 ? judgeTones(PT.frames, E) : null; } catch (e) { return null; } }
    function whenQuiet(my, ms, then) {   /* as soon as the voice has stopped for ms; then(false) = nothing said for 10 seconds or the microphone was closed */
      var t0 = Date.now(), w1 = setInterval(function () {
        if (my !== micSeq || !mic.isConnected) { clearInterval(w1); return; }
        if (!PT.timer) { if (second) { clearInterval(w1); then(false); } return; }
        var v = heardVoice(PT.frames, 8000), now = Date.now();
        if (v.n >= 5 && now - v.last > ms) { clearInterval(w1); then(true); }
        else if (second && now - t0 > 10000) { clearInterval(w1); then(v.n >= 5); }
      }, 100);
    }
    function onceMore(alts) {   /* phones: the recogniser is done and has let go of the microphone, now the pitch */
      var my = ++micSeq, tries = 0;
      second = function (tones) { show1(score(w, wordPy(w), alts, tones || null)); };
      ptStart(20000).then(function (ok) {
        if (my !== micSeq || !mic.isConnected) return;
        if (!ok) { second(); return; }
        setTimeout(function () {   /* the phone's own "stopped listening" sound must not count as the voice */
          if (my !== micSeq || !mic.isConnected) return;
          PT.frames = []; st.textContent = t2('sp_listen');
          res.textContent = ''; res.appendChild(mk('div', 'spres sptwice', t2('sp_twice')));
          (function wait() {
            whenQuiet(my, 800, function (spoke) {
              var T = spoke ? tonesNow() : null;
              if (T || !spoke || tries++) second(T); else { PT.frames = []; wait(); }
            });
          })();
        }, 400);
      });
    }
    function wantsTones(r) { return TURNS && PT.ok && navigator.mediaDevices && r.d.every(function (x) { return x.k === 'ok' || x.k === 'tone'; }) && E.some(function (_, i) { return allowed(E, i).length; }); }
    function begin() {
      res.textContent = ''; mic.classList.add('on'); st.textContent = t2('sp_listen');
      var my = ++micSeq;
      (TURNS ? Promise.resolve(false) : ptStart()).then(function () {
        if (my !== micSeq || !mic.isConnected) return;
        if (!TURNS) whenQuiet(my, E.length > 1 ? 1300 : 900, function () { if (REC) REC.flush(); });   /* a short word: do not wait until the recogniser notices the silence */
        listen({
          phrases: [w],
          interim: function () {},
          result: function (alts) {
            var tones = tonesNow(), r = score(w, wordPy(w), alts, tones);
            if (!tones && wantsTones(score(w, wordPy(w), alts, false))) onceMore(alts); else show1(r);
          },
          error: function (c) {
            cancel();
            if (c !== 'aborted') { st.textContent = ''; res.textContent = ''; res.appendChild(mk('div', 'spwarn', errText(c))); }
          },
          end: function (got, failed) {
            if (got || my !== micSeq) return;
            if (failed) { cancel(); return; }
            var tones = tonesNow();   /* the recogniser heard nothing: if the voice itself was there, judge the tones */
            show1(tones ? toneOnly(w, wordPy(w), tones) : null);
          }
        }, 12000);
      });
    }
    onHide = function () { if (mic.isConnected && mic.classList.contains('on')) { if (second) second(); else cancel(); } };
    mic = micBtn(function () {
      if (second) { second(); return; }
      if (REC || mic.classList.contains('on')) { cancel(); return; }
      begin();
    });
    var nb = mk('button', 'start', t2('sp_next')); nb.style.marginTop = '18px';
    nb.addEventListener('click', function () { readPage(); });
    var stat = mk('div', 'spstat', RS.n ? f(t2('sp_stat'), { n: RS.n, a: Math.round(RS.sum / RS.n) }) : '');
    el.append(mic, st);
    var w2 = noSupport(); if (w2) el.appendChild(w2);
    el.append(res, nb, stat);
  }
  function toneName(t) { return t2('sp_t' + (t || 5)); }
  function notesOf(r) {   /* what went wrong, in plain words */
    var notes = [];
    r.d.forEach(function (x) {
      var p = x.r ? x.r.s : '';
      if (x.k === 'tone' && x.r && x.hr) notes.push(f(t2('sp_tone'), { c: x.c, p: p, hn: t2('sp_s' + (x.hr.t || 5)), e: toneName(x.r.t) }));
      else if (x.k === 'sound') notes.push(f(t2('sp_sound'), { c: x.c, p: p }));
      else if (x.k === 'miss') notes.push(f(t2('sp_miss'), { c: x.c, p: p }));
    });
    return notes;
  }
  function feedback(r) {   /* friendly notes on what was off */
    var box = mk('div', 'spmsg');
    if (r.p >= 98 && !r.toneOnly) { box.appendChild(mk('p', '', t2('sp_ex'))); return box; }
    var notes = notesOf(r);
    if (!notes.length && !r.noTone) notes.push(t2('sp_good'));
    notes.slice(0, 4).forEach(function (n) { box.appendChild(mk('p', '', n)); });
    if (r.toneOnly || r.noTone) box.appendChild(mk('p', 'sphd', t2(r.toneOnly ? 'sp_toneonly' : 'sp_notone')));
    return box;
  }
  function heardLine(r) {
    var hz = (r.H || []).map(function (h) { return h.c; }).join('');
    var py = (r.H || []).map(function (h) { return h.rs[0] ? h.rs[0].s : ''; }).join(' ');
    return f(t2('sp_heard'), { t: hz ? hz + (py.trim() ? ' (' + py + ')' : '') : '—' });
  }
  function showRes(host, r) {
    host.textContent = '';
    var box = mk('div', 'spres');
    box.appendChild(mk('div', 'sppct ' + (r.p >= 80 ? 'g' : r.p >= 50 ? 'm' : 'r'), r.p + '%'));
    var sy = mk('div', 'spsy');
    r.d.forEach(function (x) { var s = mk('span', 'sy-' + x.k); var b = mk('b', '', x.c); b.lang = 'zh'; s.append(b, document.createTextNode(x.r ? x.r.s : '')); sy.appendChild(s); });
    box.append(sy, feedback(r));
    host.appendChild(box);
  }

  /* ---------- 2. dialogues ---------- */
  /* the learner's level: the level they chose or reached, passed levels, and any lesson they have started */
  function myLevel() {
    var lv = 1;
    try { var pr = loadProfile(); if (pr && +pr.level) lv = +pr.level; } catch (e) {}
    try { Object.keys(PASSED || {}).forEach(function (n) { if (PASSED[n]) lv = Math.max(lv, +n + 1); }); } catch (e) {}
    try { Object.keys(PROG || {}).forEach(function (k) { var m = /^(?:(\d):)?\d+$/.exec(k); if (m && PROG[k] && PROG[k].b) lv = Math.max(lv, +(m[1] || 1)); }); } catch (e) {}
    return Math.min(6, lv);
  }
  function topics() {   /* dialogues of the learner's level and the levels before it */
    var D = window.zhDialogues || {}, out = [], my = myLevel();
    Object.keys(D).forEach(function (k) { var p = k.split(':'), lv = +p[0], i = +p[1], T = (TOPS[lv] || [])[i]; if (lv <= my) out.push({ k: k, lv: lv, i: i, t: T ? (ru() ? T[2] : T[1]) || T[1] : k }); });
    out.sort(function (a, b) { return a.lv - b.lv || a.i - b.i; });
    return out;
  }
  function topicPage() {
    el.textContent = ''; stopRec();
    var rb = mk('button', 'start sprand', '🎲 ' + t2('sp_rand'));
    rb.addEventListener('click', function () { var T = topics(); if (T.length) show('speaking:dlg:' + T[Math.floor(Math.random() * T.length)].k); });
    el.appendChild(rb);
    var w = noSupport(); if (w) el.appendChild(w);
    var lv = 0, box = null;
    topics().forEach(function (t) {
      if (t.lv !== lv) { lv = t.lv; el.appendChild(mk('div', 'splv', 'HSK ' + lv)); box = mk('div', 'sptops'); el.appendChild(box); }
      var b = mk('button', 'sptop'), n = mk('span', 'n', String(t.i + 1)), tx = mk('span');
      tx.append(mk('small', '', f(t2('sp_lesson'), { n: t.i + 1 })), mk('b', '', t.t));
      b.append(n, tx); b.addEventListener('click', function () { show('speaking:dlg:' + t.k); });
      box.appendChild(b);
    });
  }
  function parseLine(s) { var p = String(s).split('|'); return { zh: p[0] || '', py: p[1] || '', en: p[2] || '', ru: p[3] || p[2] || '' }; }
  function buildLines(k) {
    var L = [];
    ((window.zhDialogues || {})[k] || []).forEach(function (e, n) {
      var a = n % 2 ? 'b' : 'a', b = n % 2 ? 'a' : 'b';   /* the two people take turns asking */
      (e[0] || []).forEach(function (q) { var x = parseLine(q); x.who = a; L.push(x); });
      var y = parseLine(e[1]); y.who = b; L.push(y);
    });
    return L;
  }
  function helpOn() { try { return localStorage.getItem('zh-spk-help') !== '0'; } catch (e) { return true; } }
  var DL = null;
  function dlgPage(k) {
    el.textContent = ''; window.scrollTo(0, 0); stopRec();
    var L = buildLines(k);
    if (!L.length) { topicPage(); return; }
    var T = topics().filter(function (t) { return t.k === k; })[0];
    DL = { k: k, L: L, st: L.map(function () { return null; }), first: L.map(function () { return null; }), p: 0, pass: false, auto: false, done: false };
    var st0 = mk('div', 'spst', '');
    var hd = mk('div', 'sphead'); hd.appendChild(mk('h3', '', T ? 'HSK ' + T.lv + ' · ' + T.t : ''));
    var tg = mk('button', 'sppill', t2(helpOn() ? 'sp_help_on' : 'sp_help_off')); tg.type = 'button';
    hd.appendChild(tg);
    el.appendChild(hd);
    var w = noSupport(); if (w) el.appendChild(w);
    if (TURNS && RecCls()) el.appendChild(mk('p', 'spnote', t2('sp_dphone')));
    el.appendChild(st0);
    var list = mk('div'); if (!helpOn()) list.classList.add('spnohelp');
    tg.addEventListener('click', function () { var on = !helpOn(); try { localStorage.setItem('zh-spk-help', on ? '1' : '0'); } catch (e) {} list.classList.toggle('spnohelp', !on); tg.textContent = t2(on ? 'sp_help_on' : 'sp_help_off'); });
    DL.rows = L.map(function (x, i) {
      var r = mk('div', 'spln ' + x.who), who = mk('span', 'spwho', x.who.toUpperCase()), body = mk('div', 'spbody');
      var zh = mk('div', 'spzh', x.zh); zh.lang = 'zh';
      body.append(zh, mk('div', 'sppl', x.py), mk('div', 'sptl', ru() ? x.ru : x.en));
      var heard = mk('div', 'spheard'); body.appendChild(heard);
      var sc = mk('span', 'spsc', '');
      r.append(who, body, sc);
      r.addEventListener('click', function () { if (DL.done) return; if (i !== DL.p) moved(); DL.p = i; DL.msg = ''; paintDlg(); });
      list.appendChild(r);
      return { r: r, heard: heard, sc: sc };
    });
    el.appendChild(list);
    var bar = mk('div', 'spbar'), st = mk('div', 'spst', '');
    var skip = mk('button', 'sppill spskip', t2('sp_skip')); skip.type = 'button';
    var mic = micBtn(function () { if (DL.auto || REC) { DL.auto = false; stopRec(); paintDlg(); } else { DL.auto = true; go(); } });
    skip.addEventListener('click', function () { if (DL.done) return; moved(); if (!DL.st[DL.p]) { DL.st[DL.p] = 'bad'; DL.rows[DL.p].r.classList.add('spr'); } advance(); paintDlg(); if (!DL.done) scrollTo(DL.p); });
    bar.append(mic, skip);
    el.appendChild(bar);
    DL.mic = mic; DL.stEl = st0; DL.bar = bar; DL.skip = skip;
    var endBox = mk('div'); el.appendChild(endBox); DL.end = endBox;
    paintDlg();
  }
  function moved() { PT.frames = []; if (REC) REC.renew(); }   /* another line was picked: what was said so far does not count for it */
  function advance() {   /* first through every line in order, then round the red ones until none is left */
    var n = DL.L.length;
    if (!DL.pass) { DL.p++; if (DL.p < n) return; DL.pass = true; DL.p = -1; }
    for (var s = 1; s <= n; s++) { var j = ((DL.p < 0 ? -1 : DL.p) + s + n) % n; if (DL.st[j] !== 'ok') { DL.p = j; return; } }
    DL.done = true;
  }
  function paintDlg() {
    if (!DL) return;
    DL.rows.forEach(function (x, i) { x.r.classList.toggle('cur', !DL.done && i === DL.p); });
    var reds = DL.st.filter(function (s) { return s === 'bad'; }).length;
    DL.mic.classList.toggle('on', !!REC || !!DL.auto);
    DL.mic.disabled = !RecCls() || DL.done;
    DL.skip.disabled = DL.done;
    if (!REC && !DL.done) DL.stEl.textContent = DL.msg || (DL.pass && reds ? t2('sp_redo') : '');
    if (DL.done) finish();
  }
  function scrollTo(i) { try { DL.rows[i].r.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
  function mark(i, r) {   /* colour the line, show the percentage and what went wrong */
    var row = DL.rows[i], ok = r.p >= 75;
    if (DL.first[i] == null) DL.first[i] = r.p;
    DL.st[i] = ok ? 'ok' : 'bad';
    row.r.classList.toggle('spg', ok); row.r.classList.toggle('spr', !ok);
    row.sc.textContent = r.p + '%';
    var n = r.p >= 98 ? [] : notesOf(r).slice(0, 2); if (r.toneOnly || (r.noTone && !TURNS)) n.push(t2(r.toneOnly ? 'sp_toneonly' : 'sp_notone')); row.heard.textContent = n.join('  ');
  }
  function go() {   /* one listening session for the whole dialogue: it stays on and moves from line to line by itself */
    if (!DL || DL.done) return;
    scrollTo(DL.p);
    DL.msg = ''; DL.stEl.textContent = '';
    var D0 = DL, my = ++micSeq, tick = null; if (DL.tick) clearInterval(DL.tick);
    function mine() { return DL === D0 && my === micSeq && !DL.done && DL.auto; }
    function voiceOfLine() {   /* takes the voice since the last line; a next line that was already begun stays in PT.frames */
      var F = PT.frames, now = Date.now(), k = F.length - 1, j, seen, cut = F.length;
      function v(x) { return x.f > 0 && x.rms > 0.01; }
      while (k >= 0 && !v(F[k])) k--;
      if (k >= 0 && now - F[k].t < 250) {
        for (seen = k, j = k; j >= 0; j--) if (v(F[j])) { if (F[seen].t - F[j].t > 600) { cut = seen; break; } seen = j; }
      }
      PT.frames = F.slice(cut); return F.slice(0, cut);
    }
    function tonesFor(i) { try { return PT.timer ? judgeTones(voiceOfLine(), expected(DL.L[i].zh, DL.L[i].py)) : null; } catch (e) { return null; } }
    (TURNS ? Promise.resolve(false) : ptStart()).then(function (ok) {
      if (!mine()) return;
      /* if the recogniser stays silent although the voice was there, the line is judged by its tones (see toneOnly) */
      if (ok || !TURNS) tick = DL.tick = setInterval(function () {
        if (!mine()) { clearInterval(tick); return; }
        if (!PT.timer || !REC || REC.last) return;
        var v = heardVoice(PT.frames, 8000), i = DL.p, n = expected(DL.L[i].zh, DL.L[i].py).length;
        if (v.n >= Math.max(8, n * 3) && Date.now() - v.last > 3500) {
          var T = tonesFor(i);
          REC.renew();      /* a very late answer must not land on the next line */
          if (T) { mark(i, toneOnly(DL.L[i].zh, DL.L[i].py, T)); advance(); paintDlg(); if (!DL.done) scrollTo(DL.p); }
        }
      }, 500);
      listen({
        phrases: DL.L.map(function (x) { return x.zh; }),
        interim: function () {},
        result: function (alts) {
          if (!DL || DL.done) return;
          var i = DL.p, x = DL.L[i], T = TURNS ? false : tonesFor(i);
          mark(i, score(x.zh, x.py, alts, T));
          advance(); paintDlg();
          if (!DL.done) scrollTo(DL.p);
        },
        error: function (c) {
          if (c === 'unsupported') { clearInterval(tick); ptStop(); }
          if (c === 'aborted' || !DL) return;
          DL.auto = false; DL.msg = errText(c); DL.stEl.textContent = DL.msg; try { say2(DL.msg); } catch (x) {}
        },
        end: function (got, failed) {
          clearInterval(tick); ptStop();
          if (!DL) return;
          DL.auto = false;
          if (!got && !failed) { DL.msg = errText('no-speech'); try { say2(DL.msg); } catch (x) {} }
          paintDlg();
        }
      }, 60000, true);
    });
    paintDlg();
  }
  function finish() {
    if (DL.fin) return; DL.fin = true; DL.auto = false; stopRec();
    DL.bar.hidden = true;
    var sum = 0; DL.first.forEach(function (v) { sum += v || 0; });
    var c = mk('div', 'tcard spdone'); c.append(mk('span', 'tem', '🎉'), mk('h3', 'sec', t2('sp_done')), mk('p', 'spnote', f(t2('sp_first'), { n: Math.round(sum / DL.L.length) })));
    var a = mk('button', 'start', t2('sp_redo_all')); a.addEventListener('click', function () { dlgPage(DL.k); });
    var r = mk('button', 'start', '🎲 ' + t2('sp_rand')); r.style.marginTop = '10px';
    r.addEventListener('click', function () { var T = topics().filter(function (t) { return t.k !== DL.k; }); show('speaking:dlg:' + T[Math.floor(Math.random() * T.length)].k); });
    var o = mk('button', 'sppill', t2('sp_other')); o.style.cssText = 'display:block;margin:12px auto 0';
    o.addEventListener('click', function () { show('speaking:dlg'); });
    a.style.marginTop = '16px';
    c.append(a, r, o);
    DL.end.appendChild(c);
    try { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    try { window.zhSfx && zhSfx.play('done'); } catch (e) {}
  }

  /* ================= wiring: page, Back, side menu, home tile ================= */
  function isSp(v) { return typeof v === 'string' && (v === 'speaking' || v.indexOf('speaking:') === 0); }
  var _showSp = show;
  show = function (v) {
    var on = isSp(v);
    if (!on || v !== current) { stopRec(); if (DL) DL.auto = false; }
    _showSp(v); el.hidden = !on;
    if (on) {
      $('title').textContent = t2(v === 'speaking:read' ? 'sp_read' : v.indexOf('speaking:dlg') === 0 ? 'sp_dlg' : 'sp_ttl');
      back.textContent = ru() ? 'Назад' : 'Back';
      try { ensureDB(); } catch (e) {}
      if (v === 'speaking') home();
      else if (v === 'speaking:read') readPage();
      else if (v === 'speaking:dlg') topicPage();
      else if (v.indexOf('speaking:dlg:') === 0) dlgPage(v.slice(13));
      else home();
    }
    paintItems();
  };
  document.addEventListener('click', function (e) {
    if (e.target === back && isSp(current)) {
      e.stopImmediatePropagation(); stopRec();
      show(current === 'speaking' ? null : current.indexOf('speaking:dlg:') === 0 ? 'speaking:dlg' : 'speaking');
      window.scrollTo(0, 0);
    }
  }, true);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (onHide) onHide(); stopRec(); if (DL) { DL.auto = false; paintDlg(); } } });

  /* side menu: after Practice */
  var di = null, pr = document.querySelector('#drawer .dr-item[data-go="practice"]'), list = document.querySelector('#drawer .dr-list');
  if (pr || list) {
    di = mk('button', 'dr-item'); di.type = 'button'; di.setAttribute('data-go', 'speaking');
    di.innerHTML = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/></svg><span></span>';
    if (pr) pr.parentNode.insertBefore(di, pr.nextSibling); else list.appendChild(di);
    di.addEventListener('click', function () {
      var d = $('drawer'), s = $('scrim'), m = $('menuBtn');
      if (d) { d.classList.remove('on'); d.setAttribute('aria-hidden', 'true'); } if (s) s.classList.remove('on'); if (m) m.setAttribute('aria-expanded', 'false');
      show('speaking');
    });
  }
  /* home tile (home.js puts it in order) */
  var tile = mk('button', 'lvhead ic-sp'); tile.id = 'speakTile';
  tile.innerHTML = '<span class="name"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  tile.addEventListener('click', function () { show('speaking'); });
  var wb = $('wrBtn'); if (wb && wb.parentNode) wb.parentNode.insertBefore(tile, wb.nextSibling);
  function paintItems() {
    if (di) { di.lastChild.textContent = t2('sp'); di.classList.toggle('on', isSp(current)); }
    tile.querySelector('.name').textContent = t2('sp');
  }
  var _alSp = applyLang; applyLang = function () { _alSp.apply(this, arguments); paintItems(); if (isSp(current)) show(current); };
  paintItems();
})();
