/* ===== Speaking practice ===== (side menu "Speaking" + a home tile; page show('speaking'))
   1. Read the word: a word the learner knows (zhKnown), evenly shuffled; the learner says it into the microphone and gets
      a score 0-100 % with a short note on what was off (tone or sound).
   2. Dialogues: the hand-written HSK 1-2 dialogues (dialogues.js), one topic per lesson, or Random. The learner reads
      every line; a line read well turns green, a wrong one red, and the red ones come back at the end until all are green.
   How the score works (honestly): the browser's free speech recognition (Web Speech API, zh-CN) turns the voice into
   Chinese characters. We compare those with the expected text syllable by syllable using pinyin: same character or same
   syllable + tone = right, same syllable but another tone = half right ("tone"), other syllable = wrong ("sound").
   It is not an acoustic analysis, so a clear but slightly off tone may still be "understood" as the right word. */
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
  S2('sp_tone', '%c%: we heard %h% (%hn%), but it should be %p% – %e%.', '%c%: мы услышали %h% (%hn%), а нужно %p% – %e%.');
  S2('sp_s1', '1st tone', '1-й тон'); S2('sp_s2', '2nd tone', '2-й тон'); S2('sp_s3', '3rd tone', '3-й тон'); S2('sp_s4', '4th tone', '4-й тон'); S2('sp_s5', 'neutral tone', 'нейтральный тон');
  S2('sp_sound', '%c% %p%: it sounded like “%h%”.', '%c% %p%: прозвучало как «%h%».');
  S2('sp_miss', '%c% %p%: we didn’t hear this one.', '%c% %p%: этот слог мы не услышали.');
  S2('sp_t1', '1st tone (high and flat)', '1-й тон (высокий, ровный)');
  S2('sp_t2', '2nd tone (rising)', '2-й тон (восходящий)');
  S2('sp_t3', '3rd tone (low, dipping)', '3-й тон (низкий, с провалом)');
  S2('sp_t4', '4th tone (falling)', '4-й тон (нисходящий)');
  S2('sp_t5', 'neutral tone (short and light)', 'нейтральный тон (короткий, лёгкий)');
  S2('sp_pyshow', 'Show pinyin', 'Показать пиньинь');
  S2('sp_pyhide', 'Hide pinyin', 'Скрыть пиньинь');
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
    '.spstat{text-align:center;color:var(--muted);font-size:13px;margin-top:10px}' +
    /* topics */
    '.sptops{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}' +
    '.sptop{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;font:inherit;text-align:left;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:14px;cursor:pointer}' +
    '.sptop:hover{border-color:var(--ink)}.sptop small{display:block;color:var(--muted);font-size:12px}.sptop b{display:block;font-size:15px;font-weight:600}' +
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
    '.spbar{position:sticky;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:5;margin-top:16px;padding:10px 12px;border-radius:20px;border:1px solid var(--line);background:color-mix(in srgb,var(--surface) 92%,transparent);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);display:flex;align-items:center;gap:12px;box-shadow:0 12px 30px -18px rgba(0,0,0,.45)}' +
    '.spbar .spmic{width:62px;height:62px;margin:0;flex:none}.spbar .spmic svg{width:28px;height:28px}.spbar .spst{flex:1;text-align:left;margin:0}' +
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
      while (i < n && isV(low(i))) { var m = TM[low(i)]; if (m) { v += m[0]; if (m[1] < 5) tone = m[1]; } else v += low(i); i++; }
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
  /* align expected and heard (best total), score 0-100 */
  function scoreOne(E, heard) {
    var H = heardChars(heard), n = E.length, m = H.length, X = 0.25;
    if (!n) return { p: 0, d: [], heard: heard, H: H };
    var D = [], B = [], S = [];
    for (var i = 0; i <= n; i++) { D.push(new Array(m + 1)); B.push(new Array(m + 1)); S.push(new Array(m + 1)); }
    D[0][0] = 0;
    for (var j = 1; j <= m; j++) { D[0][j] = -X * j; B[0][j] = 'l'; }
    for (i = 1; i <= n; i++) { D[i][0] = 0; B[i][0] = 'u'; }
    for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
      var s = S[i][j] = sim(E[i - 1], H[j - 1]);
      var dg = D[i - 1][j - 1] + s.v, up = D[i - 1][j], lf = D[i][j - 1] - X;
      if (dg >= up && dg >= lf) { D[i][j] = dg; B[i][j] = 'd'; } else if (up >= lf) { D[i][j] = up; B[i][j] = 'u'; } else { D[i][j] = lf; B[i][j] = 'l'; }
    }
    var d = []; i = n; j = m;
    while (i > 0) {
      var b = j > 0 ? B[i][j] : 'u';
      if (b === 'd') { var z = S[i][j]; d.unshift({ c: E[i - 1].c, r: E[i - 1].r, k: z.v >= 1 ? 'ok' : z.v > 0.1 || z.k === 'tone' ? z.k : 'sound', h: H[j - 1].c, hr: z.hr }); i--; j--; }
      else if (b === 'u') { d.unshift({ c: E[i - 1].c, r: E[i - 1].r, k: 'miss' }); i--; }
      else j--;
    }
    return { p: Math.max(0, Math.min(100, Math.round(100 * D[n][m] / n))), d: d, heard: heard, H: H };
  }
  function score(text, py, alts) {
    var E = expected(text, py), best = null;
    (alts || []).forEach(function (a) { var r = scoreOne(E, a); if (!best || r.p > best.p) best = r; });
    return best || { p: 0, d: E.map(function (x) { return { c: x.c, r: x.r, k: 'miss' }; }), heard: '' };
  }
  window.zhSpeakScore = score;   /* used by tests */

  /* ================= speech recognition ================= */
  function RecCls() { return window.SpeechRecognition || window.webkitSpeechRecognition || null; }
  var REC = null;
  function stopRec() { var r = REC; REC = null; if (r) { try { r.onend = r.onresult = r.onerror = null; r.abort(); } catch (e) {} } }
  /* o: {interim(text), result([alternatives]), error(code), end(gotResult)} */
  function listen(o) {
    stopRec();
    var R = RecCls(); if (!R) { o.error('unsupported'); return; }
    var r, got = false, failed = false;
    try { r = new R(); } catch (e) { o.error('unsupported'); return; }
    r.lang = 'zh-CN'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = function (e) {
      for (var i = e.resultIndex || 0; i < e.results.length; i++) {
        var res = e.results[i], alts = [];
        for (var k = 0; k < res.length; k++) if (res[k] && res[k].transcript) alts.push(res[k].transcript);
        if (res.isFinal) { if (!got && alts.length) { got = true; o.result(alts); } }
        else if (alts[0]) o.interim(alts[0]);
      }
    };
    r.onerror = function (e) { if (REC !== r) return; failed = true; o.error(e && e.error || 'error'); };
    r.onend = function () { if (REC !== r) return; REC = null; o.end(got, failed); };
    REC = r;
    try { r.start(); } catch (e) { REC = null; o.error('error'); }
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
    el.appendChild(mk('p', 'spnote', t2('sp_how')));
  }
  function micBtn(on) {
    var b = mk('button', 'spmic'); b.type = 'button'; b.innerHTML = MIC; b.setAttribute('aria-label', 'Microphone');
    if (!RecCls()) b.disabled = true;
    b.addEventListener('click', on);
    return b;
  }

  /* ---------- 1. read the word ---------- */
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
    var res = mk('div'); var mic;
    mic = micBtn(function () {
      if (REC) { stopRec(); mic.classList.remove('on'); st.textContent = t2('sp_tap'); return; }
      res.textContent = ''; mic.classList.add('on'); st.textContent = t2('sp_listen');
      listen({
        interim: function (t) { st.textContent = '… ' + t; },
        result: function (alts) { var r = score(w, wordPy(w), alts); showRes(res, r); RS.n++; RS.sum += r.p; stat.textContent = f(t2('sp_stat'), { n: RS.n, a: Math.round(RS.sum / RS.n) }); },
        error: function (c) { mic.classList.remove('on'); if (c !== 'aborted') { st.textContent = ''; res.textContent = ''; res.appendChild(mk('div', 'spwarn', errText(c))); } },
        end: function (got, failed) { mic.classList.remove('on'); st.textContent = t2('sp_tap'); if (!got && !failed) { res.textContent = ''; res.appendChild(mk('div', 'spwarn', errText('no-speech'))); } }
      });
    });
    var nb = mk('button', 'start', t2('sp_next')); nb.style.marginTop = '18px';
    nb.addEventListener('click', function () { readPage(); });
    var stat = mk('div', 'spstat', RS.n ? f(t2('sp_stat'), { n: RS.n, a: Math.round(RS.sum / RS.n) }) : '');
    el.append(mic, st);
    var w2 = noSupport(); if (w2) el.appendChild(w2);
    el.append(res, nb, stat);
  }
  function toneName(t) { return t2('sp_t' + (t || 5)); }
  function feedback(r) {   /* friendly notes on what was off */
    var box = mk('div', 'spmsg');
    if (r.p >= 90) { box.appendChild(mk('p', '', t2('sp_ex'))); return box; }
    var notes = [];
    r.d.forEach(function (x) {
      var p = x.r ? x.r.s : '';
      if (x.k === 'tone' && x.r && x.hr) notes.push(f(t2('sp_tone'), { c: x.c, p: p, h: marked(x.hr.b, x.hr.t), hn: t2('sp_s' + (x.hr.t || 5)), e: toneName(x.r.t) }));
      else if (x.k === 'sound' && x.hr) notes.push(f(t2('sp_sound'), { c: x.c, p: p, h: marked(x.hr.b, x.hr.t) + ' ' + x.h }));
      else if (x.k === 'miss') notes.push(f(t2('sp_miss'), { c: x.c, p: p }));
    });
    if (!notes.length) notes.push(t2('sp_good'));
    notes.slice(0, 4).forEach(function (n) { box.appendChild(mk('p', '', n)); });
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
    box.append(sy, feedback(r), mk('div', 'sphd', heardLine(r)));
    host.appendChild(box);
  }

  /* ---------- 2. dialogues ---------- */
  function topics() {
    var D = window.zhDialogues || {}, out = [];
    Object.keys(D).forEach(function (k) { var p = k.split(':'), lv = +p[0], i = +p[1], T = (TOPS[lv] || [])[i]; out.push({ k: k, lv: lv, i: i, t: T ? (ru() ? T[2] : T[1]) || T[1] : k }); });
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
    var hd = mk('div', 'sphead'); hd.appendChild(mk('h3', '', T ? 'HSK ' + T.lv + ' · ' + T.t : ''));
    var tg = mk('button', 'sppill', t2(helpOn() ? 'sp_help_on' : 'sp_help_off')); tg.type = 'button';
    hd.appendChild(tg);
    el.appendChild(hd);
    var w = noSupport(); if (w) el.appendChild(w);
    var list = mk('div'); if (!helpOn()) list.classList.add('spnohelp');
    tg.addEventListener('click', function () { var on = !helpOn(); try { localStorage.setItem('zh-spk-help', on ? '1' : '0'); } catch (e) {} list.classList.toggle('spnohelp', !on); tg.textContent = t2(on ? 'sp_help_on' : 'sp_help_off'); });
    DL.rows = L.map(function (x, i) {
      var r = mk('div', 'spln ' + x.who), who = mk('span', 'spwho', x.who.toUpperCase()), body = mk('div', 'spbody');
      var zh = mk('div', 'spzh', x.zh); zh.lang = 'zh';
      body.append(zh, mk('div', 'sppl', x.py), mk('div', 'sptl', ru() ? x.ru : x.en));
      var heard = mk('div', 'spheard'); body.appendChild(heard);
      var sc = mk('span', 'spsc', '');
      r.append(who, body, sc);
      r.addEventListener('click', function () { if (DL.done) return; DL.p = i; DL.msg = ''; paintDlg(); });
      list.appendChild(r);
      return { r: r, heard: heard, sc: sc };
    });
    el.appendChild(list);
    el.appendChild(mk('p', 'spnote', t2('sp_tapline')));
    var bar = mk('div', 'spbar'), st = mk('div', 'spst', t2('sp_dtap'));
    var skip = mk('button', 'sppill', t2('sp_skip')); skip.type = 'button';
    var mic = micBtn(function () { if (DL.auto || REC) { DL.auto = false; stopRec(); paintDlg(); } else { DL.auto = true; go(); } });
    skip.addEventListener('click', function () { if (DL.done) return; var was = !!REC; stopRec(); if (!DL.st[DL.p]) { DL.st[DL.p] = 'bad'; DL.rows[DL.p].r.classList.add('spr'); } advance(); paintDlg(); if (DL.auto && was && !DL.done) go(); });
    bar.append(mic, st, skip);
    el.appendChild(bar);
    DL.mic = mic; DL.stEl = st; DL.bar = bar; DL.skip = skip;
    var endBox = mk('div'); el.appendChild(endBox); DL.end = endBox;
    paintDlg();
  }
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
    DL.mic.classList.toggle('on', !!REC);
    DL.mic.disabled = !RecCls() || DL.done;
    DL.skip.disabled = DL.done;
    if (!REC && !DL.done) DL.stEl.textContent = DL.msg || (DL.pass && reds ? t2('sp_redo') : t2('sp_dtap'));
    if (DL.done) finish();
  }
  function go() {
    if (!DL || DL.done) return;
    var i = DL.p, row = DL.rows[i];
    try { row.r.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    DL.msg = ''; DL.stEl.textContent = t2('sp_listen');
    listen({
      interim: function (t) { row.heard.textContent = '… ' + t; },
      result: function (alts) {
        var x = DL.L[i], r = score(x.zh, x.py, alts), ok = r.p >= 75;
        if (DL.first[i] == null) DL.first[i] = r.p;
        DL.st[i] = ok ? 'ok' : 'bad';
        row.r.classList.toggle('spg', ok); row.r.classList.toggle('spr', !ok);
        row.sc.textContent = r.p + '%';
        row.last = row.heard.textContent = ok ? '' : heardLine(r);
        if (i === DL.p) advance();
      },
      error: function (c) {
        if (c === 'aborted') return;
        DL.auto = false; row.heard.textContent = row.last || '';
        DL.msg = errText(c); DL.stEl.textContent = DL.msg;
      },
      end: function (got, failed) {
        if (!DL) return;
        if (!got && !failed) { DL.auto = false; row.heard.textContent = row.last || ''; DL.msg = errText('no-speech'); paintDlg(); return; }
        paintDlg();
        if (failed) { DL.mic.classList.remove('on'); return; }
        if (DL.auto && !DL.done) setTimeout(function () { if (DL && DL.auto && !REC && !DL.done && current && current.indexOf('speaking:dlg:') === 0) go(); }, 250);
      }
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
  document.addEventListener('visibilitychange', function () { if (document.hidden) { stopRec(); if (DL) { DL.auto = false; paintDlg(); } } });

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
