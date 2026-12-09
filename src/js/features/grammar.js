/* ===== Grammar pattern pages: pinyin on every Chinese word, tap a word for its full page, more practice =====
   Works on top of renderGram (main/17-grammar-games.js); only the page of one pattern (GS != null) is changed:
   - every Chinese word in the pattern card, the explanation, the examples and the warning shows its pinyin;
     in the examples the pinyin is taken from the sentence's own pinyin line (so 不 shows bú where it is said bú)
   - tapping a word opens its character page (strokes, parts, meaning); Back returns to the same pattern
   - Practice is a short set (about 6-8) instead of one exercise: build the sentence, pick the correct sentence,
     fill in the missing word, pick the meaning. Extra sentences come from the app's example sentences (data/ex.bin,
     the same ones the word pages use) that contain the pattern's key word, from words of this level or lower.
   Finishing the set marks the pattern done (PROG.gram, as before). */
(function () {
  if (typeof renderGram !== 'function' || typeof GRAM === 'undefined') return;
  S2('gx_n', 'Exercise %n% of %t%', 'Упражнение %n% из %t%');
  S2('gx_ok', 'Correct!', 'Правильно!');
  S2('gx_bad', 'Not quite. Right answer:', 'Не совсем. Правильный ответ:');
  S2('gx_next', 'Continue', 'Дальше');
  S2('gx_which', 'Which sentence is correct?', 'Какое предложение правильное?');
  S2('gx_fill', 'Fill in the missing word', 'Вставьте пропущенное слово');
  S2('gx_mean', 'What does this sentence mean?', 'Что значит это предложение?');
  S2('gx_done', 'Practice finished: %n% of %t% right on the first try.', 'Практика окончена: %n% из %t% правильно с первого раза.');
  S2('gx_again', 'Practice again', 'Ещё раз');
  S2('gx_tap', 'Tap any Chinese word to see its full breakdown.', 'Нажмите на любое китайское слово, чтобы открыть его разбор.');
  S2('gx_new', 'Purple words are new for you: tap one to learn it.', 'Фиолетовые слова для вас новые: нажмите, чтобы изучить.');
  S2('gx_rec', 'Best after Lesson %l%: %t%', 'Лучше после урока %l%: %t%');
  S2('gx_rec2', 'Best after HSK %n%, Lesson %l%: %t%', 'Лучше после HSK %n%, урок %l%: %t%');
  S2('gx_recs', 'After Lesson %l%', 'После урока %l%');
  S2('gx_recs2', 'After HSK %n%, Lesson %l%', 'После HSK %n%, урок %l%');
  S2('gx_recok', 'done', 'пройден');
  S2('gx_recno', 'not done yet', 'ещё не пройден');
  function fm(s, o) { return s.replace(/%(\w+)%/g, function (a, k) { return o[k] == null ? '' : o[k]; }); }

  var HAN = /[㐀-鿿]/, HANS = /[㐀-鿿]+/g;
  /* ---------- pinyin ---------- */
  var SYL = {};
  'a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hm hng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve m ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu n na nai nan nang nao ne nei nen neng ng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nv nve o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun r ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo'.split(' ').forEach(function (s) { SYL[s] = 1; });
  function base(ch) { var n = ch.normalize('NFD').toLowerCase(); return n.indexOf('̈') >= 0 ? 'v' : n.replace(/[̀-ͯ]/g, ''); }
  /* "Wǒ yǒu yí ge gēge" -> ['Wǒ','yǒu','yí','ge','gē','ge'] ; "nǎr" -> ['nǎ','r'] */
  function syllables(py) {
    var out = [];
    String(py || '').normalize('NFC').split(/[^A-Za-zÀ-ɏ̀-ͯ]+/).forEach(function (w) {
      if (!w) return;
      var ch = Array.from(w), b = ch.map(base), n = ch.length, best = null;
      (function go(i, acc) {   /* longest syllable first, back off when the rest does not split */
        if (best) return; if (i === n) { best = acc.slice(); return; }
        for (var L = Math.min(6, n - i); L >= 1; L--) { if (SYL[b.slice(i, i + L).join('')]) { acc.push(ch.slice(i, i + L).join('')); go(i + L, acc); acc.pop(); if (best) return; } }
      })(0, []);
      if (best) out.push.apply(out, best); else out.push(w);
    });
    return out;
  }
  /* one pinyin per Chinese character of the tokens, from the sentence's pinyin; null if they do not line up */
  function alignPy(tokens, py) {
    var s = syllables(py), k = 0, out = [], nh = tokens.join('').replace(/[^㐀-鿿]/g, '').length;
    if (s.length !== nh) return null;
    tokens.forEach(function (t) { var p = []; Array.from(t).forEach(function (c) { if (HAN.test(c)) p.push(s[k++]); }); out.push(p.join('')); });
    /* the sentence's capital letter belongs to the sentence, not the word (unless the word is a name, like Zhōngguó) */
    var d0 = dictPy(tokens[0]) || '';
    if (out[0] && !(d0 && d0.charAt(0) !== d0.charAt(0).toLowerCase())) out[0] = out[0].charAt(0).toLowerCase() + out[0].slice(1);
    return out;
  }
  var CHPY = {};   /* extra character readings from the dictionary file (only needed for rare characters) */
  function dictPy(w) {
    if (WORDS[w]) return WORDS[w][1];
    if (typeof LPY === 'object' && LPY[w]) return LPY[w];
    if (w.length === 1) return (HZ[w] && HZ[w].p && HZ[w].p[0]) || CHPY[w] || '';
    var p = Array.from(w).map(dictPy); return p.every(Boolean) ? p.join('') : '';
  }
  var dbLoad = null;
  function loadDb() {
    if (dbLoad) return dbLoad;
    var src = typeof DBZ === 'string' && /^data\//.test(DBZ) ? DBZ : 'data/db.bin';
    dbLoad = fetch(src).then(function (r) { return r.arrayBuffer(); })
      .then(function (b) { return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).text(); })
      .then(function (t) { var D = JSON.parse(t); Object.keys(D).forEach(function (c) { var p = D[c] && D[c][0]; if (p) CHPY[c] = p.split(',')[0]; }); })
      .catch(function () {});
    return dbLoad;
  }
  /* split a run of characters into dictionary words (longest first) */
  function known(w) { return !!(WORDS[w] || (typeof LPY === 'object' && LPY[w] && w.length < 5)); }
  function segment(run, extra) {
    var out = [], i = 0, ch = Array.from(run);
    while (i < ch.length) {
      var L = Math.min(4, ch.length - i);
      for (; L > 1; L--) { var w = ch.slice(i, i + L).join(''); if (known(w) || (extra && extra[w])) break; }
      out.push(ch.slice(i, i + L).join('')); i += L;
    }
    return out;
  }

  /* ---------- words the learner has not learned yet: purple, tappable ---------- */
  var CUR = {};   /* the grammar words the open pattern teaches (把, 如果 …): never "new", never needed beforehand */
  function knows(w) { if (CUR[w]) return true; try { return !window.zhKnowsWord || zhKnowsWord(w); } catch (e) { return true; } }
  function teach(g) { var o = {}; keysOf(g).concat(String(g[1][0]).match(HANS) || []).forEach(function (w) { o[w] = 1; segment(w).forEach(function (x) { o[x] = 1; }); }); return o; }
  function newWord(w) { var b = mk('button', 'gzw gnew', w); b.type = 'button'; b.lang = 'zh'; b.addEventListener('click', function (e) { e.stopPropagation(); openWord(w); }); return b; }
  /* a sentence as plain text, with the new words purple */
  function markToks(el, toks) { toks.forEach(function (t) { el.appendChild(HAN.test(t) && !knows(t) ? newWord(t) : document.createTextNode(t)); }); }

  /* ---------- which lesson teaches the words of a pattern ---------- */
  var WHERE = null;
  function where() {
    if (WHERE) return WHERE; WHERE = {};
    for (var n = 1; n <= 6; n++) (TOPS[n] || []).forEach(function (T, i) { String(T[5] || '').split(' ').forEach(function (w) { if (w && !WHERE[w]) WHERE[w] = [n, i]; }); });
    return WHERE;
  }
  /* the latest lesson (of this level or below) that teaches a word of the pattern's examples */
  function recOf(n, g) {
    var W = where(), best = null, T = teach(g);
    function look(t) { var x = W[t]; if (T[t] || !x || x[0] > n) return; if (!best || x[0] > best[0] || (x[0] === best[0] && x[1] > best[1])) best = x; }
    g[4].forEach(function (e) { parseEx(e).toks.forEach(function (t) { if (W[t]) look(t); else segment(t).forEach(look); }); });
    keysOf(g).forEach(look);
    return best;
  }
  function lessonDone(n, i) {
    if ((typeof PASSED === 'object' && PASSED[n]) || ((PROG.exam || {})[n] || 0) >= 0.8) return true;   /* the whole level is passed */
    var p = PROG[n > 1 ? n + ':' + i : i]; if (!p) return false;
    if (p.t && p.d >= p.t) return true;
    try { var P = window.zhLessonPlan && zhLessonPlan(n, i); return !!(P && P.bites && p.b >= P.bites.length); } catch (e) { return false; }
  }
  function recText(n, r, short) {
    var T = TOPS[r[0]][r[1]], o = { n: r[0], l: r[1] + 1, t: lang === 'ru' ? T[2] : T[1] };
    return fm(t2(short ? (r[0] < n ? 'gx_recs2' : 'gx_recs') : (r[0] < n ? 'gx_rec2' : 'gx_rec')), o);
  }

  /* ---------- tapping a word: its character page; Back comes back here ---------- */
  var BACK = null;
  function openWord(w) {
    BACK = { lv: curLv, gs: GS, y: window.scrollY };
    try { openHz(w); hzFrom = 'gram'; } catch (e) { BACK = null; }
  }
  var _showG = show;
  show = function (v) {
    var b = v === 'gram' && BACK && BACK.lv === curLv ? BACK : null;
    if (v !== 'gram' && !(typeof v === 'string' && v.indexOf('hz:') === 0)) BACK = null;
    _showG(v);
    if (b) { BACK = null; GS = b.gs; renderGram(); setTimeout(function () { window.scrollTo(0, b.y); }, 0); }
  };

  /* a word with its pinyin above it, tappable */
  function rubyWord(w, p) {
    var b = mk('button', 'gzw'); b.type = 'button'; b.lang = 'zh';
    var r = document.createElement('ruby'); r.appendChild(document.createTextNode(w));
    var rt = document.createElement('rt'); rt.textContent = p || ''; r.appendChild(rt); b.appendChild(r);
    if (!p) b.dataset.need = w;
    if (!knows(w)) b.classList.add('gnew');
    b.addEventListener('click', function (e) { e.stopPropagation(); openWord(w); });
    return b;
  }
  /* plain text with every Chinese word turned into a ruby word */
  function annotate(el) {
    var txt = el.textContent, frag = document.createDocumentFragment(), last = 0;
    if (!HAN.test(txt)) return;
    txt.replace(HANS, function (run, at) {
      if (at > last) frag.appendChild(document.createTextNode(txt.slice(last, at)));
      segment(run).forEach(function (w) { frag.appendChild(rubyWord(w, dictPy(w))); });
      last = at + run.length; return run;
    });
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    el.textContent = ''; el.appendChild(frag);
  }
  function fillMissing(root) {
    var need = root.querySelectorAll('[data-need]'); if (!need.length) return;
    loadDb().then(function () { [].forEach.call(need, function (b) { var p = dictPy(b.dataset.need); if (p) { var rt = b.querySelector('rt'); (rt || b).textContent = p; delete b.dataset.need; } }); });
  }
  /* a chip (span.gp > b + small): pinyin above the word, tappable */
  function chipPy(chip, p) {
    var b = chip.querySelector('b'); if (!b || !HAN.test(b.textContent)) return;
    var w = b.textContent, i = mk('i', 'gpy', p || dictPy(w)); if (!i.textContent) i.dataset.need = w;
    chip.insertBefore(i, b); chip.classList.add('gtap'); if (!knows(w)) chip.classList.add('gnew'); chip.setAttribute('role', 'button'); chip.tabIndex = 0;
    chip.addEventListener('click', function () { openWord(w); });
    chip.addEventListener('keydown', function (e) { if (e.key === 'Enter') openWord(w); });
  }

  var css = document.createElement('style');
  css.textContent =
    '.gp.gtap{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s}.gp.gtap:active{transform:scale(.95)}' +
    '.gp .gpy{display:block;font-style:normal;font-size:11px;font-weight:600;line-height:1.2;color:var(--muted);text-align:center;white-space:nowrap}' +
    '.gzw{display:inline-block;margin:0 1px;padding:0 2px;font:inherit;color:inherit;background:none;border:0;border-bottom:1.5px dotted color-mix(in srgb,var(--seal) 55%,transparent);border-radius:2px;cursor:pointer;line-height:inherit;vertical-align:baseline}' +
    '.gzw:hover{background:color-mix(in srgb,var(--seal) 8%,transparent)}.gzw ruby{ruby-position:over}.gzw rt{font-size:.62em;font-weight:600;color:var(--muted);letter-spacing:0}' +
    '.bub:has(.gzw){line-height:2.1}.gxtap{margin:-4px 2px 12px;font-size:13px;color:var(--muted)}' +
    '.gxhead{display:flex;align-items:center;gap:10px;margin:2px 0 10px;font-size:13px;font-weight:700;color:var(--muted)}.gxhead .pbt{flex:1}' +
    '.gxfb{margin:12px 0 0;padding:12px 14px;border-radius:14px;font-weight:600;line-height:1.5}.gxfb.ok{background:#e7f5ec;color:#1d5e36}.gxfb.bad{background:#fbeaea;color:#8a1f1c}' +
    ':root[data-theme="dark"] .gxfb.ok{background:#1d3a28;color:#bfe8cd}:root[data-theme="dark"] .gxfb.bad{background:#3e1f1f;color:#f3c4c2}' +
    '.gxs{font-size:22px;line-height:1.5;margin:6px 0 2px}.gxs .gap{display:inline-block;min-width:2.2em;border-bottom:2px solid var(--seal);margin:0 3px}.gxpy{color:var(--muted);font-size:14px;margin-bottom:6px}' +
    '.gxend{text-align:center}.gxend .big{font-size:44px}' +
    /* new words: purple and underlined */
    '.gzw.gnew{color:#7C3AED;border-bottom:2px solid #7C3AED;font-weight:700}.gzw.gnew rt{color:#7C3AED}.gzw.gnew:hover{background:rgba(124,58,237,.1)}' +
    '.gp.gnew b{color:#7C3AED;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}.gp.gnew .gpy{color:#7C3AED}' +
    ':root[data-theme="dark"] .gzw.gnew,:root[data-theme="dark"] .gzw.gnew rt,:root[data-theme="dark"] .gp.gnew b,:root[data-theme="dark"] .gp.gnew .gpy{color:#B79CFF;border-color:#B79CFF}' +
    '.grec{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 2px 10px;padding:10px 14px;border-radius:14px;background:var(--surface);border:1px solid var(--line);font-size:14px;font-weight:600}' +
    '.grec em{font-style:normal;font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--line);color:var(--muted)}.grec em.ok{background:#e7f5ec;color:#1d5e36}' +
    ':root[data-theme="dark"] .grec em.ok{background:#1d3a28;color:#bfe8cd}' +
    '.grecs{display:block;margin-top:5px;font-size:12px;font-weight:600;color:var(--muted)}.grecs.ok{color:#2F9A5C}';
  document.head.appendChild(css);

  /* ---------- the parts of a pattern ---------- */
  function parseEx(e) {
    var a = e.split('|'), parts = a[0].split(' ').map(function (t) { var p = t.split(':'); return { w: p[0], r: p[1] || '' }; });
    return { toks: parts.map(function (p) { return p.w; }), roles: parts.map(function (p) { return p.r; }), py: a[1] || '', en: a[2] || '', ru: a[3] || '', zh: parts.map(function (p) { return p.w; }).join('') };
  }
  /* the pattern's own Chinese words: from the formula, else the title, else the explanation (only short words) */
  function keysOf(g) {
    function han(s) { return (String(s).match(HANS) || []); }
    var k = han(g[2]);
    if (!k.length) k = han(g[1][0]);
    if (!k.length) k = han(g[3][0]).filter(function (w) { return w.length <= 2; });
    return k.filter(function (w, i, a) { return a.indexOf(w) === i; });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sentence(toks) { return toks.join(''); }
  /* example sentences from the word pages that use the key words, from this level or below */
  function bank(n, g, own) {
    var all = keysOf(g), out = bank1(n, all, own);
    /* few sentences have every key word (无论 … 都 …): then also take ones with the most telling key word alone */
    if (out.length < 4 && all.length > 1) {
      var one = all.slice().sort(function (a, b) { return b.length - a.length; })[0], have = out.map(function (e) { return e.zh; });
      bank1(n, [one], own).forEach(function (e) { if (have.indexOf(e.zh) < 0) out.push(e); });
    }
    /* a key word with no example sentences in the dictionary: a few written here */
    all.forEach(function (k) {
      (MORE[k] || []).forEach(function (m) {
        var zh = m[0].replace(/[，。]/g, ''); if (out.some(function (e) { return e.zh === zh; })) return;
        var ex = {}; ex[k] = 1; out.push({ toks: segment(zh, ex), py: m[1], en: m[2], ru: m[3], zh: zh, keys: [k] });
      });
    });
    return out;
  }
  var MORE = {
    '何况': [
      ['连孩子都懂何况大人', 'lián háizi dōu dǒng hékuàng dàrén', 'Even children understand it, let alone adults.', 'Даже дети это понимают, а уж взрослые тем более.'],
      ['走路都累何况跑步', 'zǒulù dōu lèi hékuàng pǎobù', 'Even walking is tiring, let alone running.', 'Даже ходить утомительно, а уж бегать тем более.'],
      ['周末都没时间何况平时', 'zhōumò dōu méi shíjiān hékuàng píngshí', 'There is no time even at the weekend, let alone on weekdays.', 'Даже в выходные нет времени, а уж в будни тем более.'],
      ['连老师都不会何况学生', 'lián lǎoshī dōu bú huì hékuàng xuésheng', 'Even the teacher cannot do it, let alone the students.', 'Даже учитель этого не может, а уж ученики тем более.']
    ]
  };
  function bank1(n, keys, own) {
    if (!keys.length || typeof EX !== 'object' || !EX) return [];
    var extra = {}; keys.forEach(function (k) { extra[k] = 1; });
    var ownZh = own.map(function (e) { return e.zh; }), seen = {}, out = [];
    var top = n >= 4 ? 6 : n, maxLen = n >= 4 ? 20 : 12;   /* advanced patterns' key words are often listed under higher levels, in longer sentences */
    for (var lv = 1; lv <= top; lv++) (LVW[lv] || []).forEach(function (w) {
      (EX[w] || []).forEach(function (s) {
        var zh = String(s[0]).replace(/[。！？，、；：“”"!?.,\s]/g, '');
        if (seen[zh] || ownZh.indexOf(zh) >= 0 || /[^㐀-鿿]/.test(zh) || zh.length < 3 || zh.length > maxLen) return;
        var toks = segment(zh, extra);
        if (!keys.every(function (k) { return toks.indexOf(k) >= 0; })) return;
        seen[zh] = 1; out.push({ toks: toks, py: String(s[1]).replace(/[.。!?！？]+$/, ''), en: s[2], ru: s[3], zh: zh, keys: keys });
      });
    });
    return out;
  }
  /* other key words of this level: wrong choices for "fill in the missing word" */
  function otherKeys(n, not) {
    var all = []; (GRAM[n] || []).forEach(function (g) { keysOf(g).forEach(function (k) { if (not.indexOf(k) < 0 && all.indexOf(k) < 0 && k.length <= 2) all.push(k); }); });
    ['是', '很', '不', '没', '吗', '的', '了', '在', '有', '也', '都', '就', '才', '过', '得', '把', '被', '比'].forEach(function (k) { if (not.indexOf(k) < 0 && all.indexOf(k) < 0) all.push(k); });
    return shuffle(all);
  }
  /* wrong word orders: a key word (or another chunk) moved somewhere it cannot go */
  function wrongOrders(e, keys) {
    var ok = validOrders(e.toks).map(function (s) { return s.replace(/ /g, ''); }), out = [], t = e.toks;
    var idx = t.map(function (w, i) { return keys.indexOf(w) >= 0 ? i : -1; }).filter(function (i) { return i >= 0; });
    if (!idx.length) idx = t.map(function (w, i) { return i; });
    shuffle(idx).forEach(function (i) {
      shuffle(t.map(function (w, j) { return j; })).forEach(function (j) {
        if (j === i || out.length >= 2) return;
        var a = t.slice(), w = a.splice(i, 1)[0]; a.splice(j, 0, w); var s = sentence(a);
        if (ok.indexOf(s) < 0 && out.indexOf(s) < 0 && s !== e.zh) out.push(s);
      });
    });
    return out;
  }
  function mean(e) { return lang === 'ru' && e.ru ? e.ru : e.en; }

  /* ---------- the practice set ---------- */
  function buildSet(n, g) {
    /* extra sentences: only words taught by the recommended lesson (or known to the learner, or taught by this pattern) */
    var W = where(), T = teach(g), r = recOf(n, g), lim = r && r[0] === n ? r[1] : -1;
    function fine(t) {
      if (!HAN.test(t) || T[t] || knows(t)) return true;
      var x = W[t]; if (x) return x[0] < n || (x[0] === n && x[1] <= lim);
      return t.length > 1 && segment(t).every(function (y) { return y !== t && fine(y); });
    }
    var own = g[4].map(parseEx), keys = keysOf(g), B = shuffle(bank(n, g, own).filter(function (e) { return e.toks.every(fine); })), set = [];
    /* extra sentences with only learned words come first */
    function unk(e) { return e.toks.filter(function (t) { return HAN.test(t) && !knows(t); }).length; }
    B.forEach(function (e) { e.u = unk(e); }); B.sort(function (a, b) { return a.u - b.u; });
    own.slice(0, 3).forEach(function (e) { set.push({ t: 'order', e: e }); });
    own.slice(0, 2).forEach(function (e) { var w = wrongOrders(e, keys); if (w.length) set.push({ t: 'which', e: e, wrong: w }); });
    var fills = B.slice(0, 3); fills.forEach(function (e) { set.push({ t: 'fill', e: e }); });
    var rest = B.slice(3);
    if (rest[0] && rest[0].toks.length >= 3 && rest[0].toks.length <= 7) set.push({ t: 'order', e: rest[0] });
    var pool = own.concat(B), means = rest.slice(1, 3).concat(own).slice(0, 2);
    means.forEach(function (e) { set.push({ t: 'mean', e: e, pool: pool }); });
    /* still short: more "which is correct" and "what does it mean" from the extra sentences */
    B.slice(5).forEach(function (e) { if (set.length >= 7) return; var w = wrongOrders(e, keys); if (w.length >= 2) set.push({ t: 'which', e: e, wrong: w }); });
    /* few extra sentences: the same ones again in another kind of exercise */
    B.slice(0, 3).forEach(function (e) { if (set.length >= 6 || e.toks.length > 9) return; set.push({ t: 'order', e: e }); });
    B.slice(0, 3).forEach(function (e) { if (set.length >= 6) return; var w = wrongOrders(e, keys); if (w.length >= 2) set.push({ t: 'which', e: e, wrong: w }); });
    if (set.length < 6) own.slice(2).concat(B.slice(5)).forEach(function (e) { if (set.length < 6) set.push({ t: 'mean', e: e, pool: pool }); });
    if (set.length < 6) own.forEach(function (e) { if (set.length < 6 && !set.some(function (x) { return x.t === 'mean' && x.e === e; })) set.push({ t: 'mean', e: e, pool: pool }); });
    (GRAM[n] || []).forEach(function (h) { if (h !== g) pool.push(parseEx(h[4][0])); });   /* wrong meanings to choose from */
    /* keep the first build-the-sentence first, mix the rest */
    var first = set.shift(); return [first].concat(shuffle(set)).slice(0, 8);
  }
  function practice(host, n, gi) {
    var g = GRAM[n][gi], set = buildSet(n, g), k = 0, firstTry = 0;
    function head() {
      var h = mk('div', 'gxhead'), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'); fl.style.width = Math.round(100 * k / set.length) + '%'; trk.appendChild(fl);
      h.append(mk('span', '', fm(t2('gx_n'), { n: k + 1, t: set.length })), trk); return h;
    }
    function nextBtn(label) { var b = mk('button', 'start', label || t2('gx_next')); b.addEventListener('click', function () { k++; step(); }); return b; }
    function feedback(box, ok, right) {
      var fb = mk('div', 'gxfb ' + (ok ? 'ok' : 'bad')); fb.appendChild(document.createTextNode(ok ? '✓ ' + t2('gx_ok') : '✗ ' + t2('gx_bad') + ' '));
      if (!ok && right) { var r = mk('b', '', right); r.lang = 'zh'; fb.appendChild(r); }
      box.appendChild(fb); if (ok) firstTry++;
      try { if (window.beep) beep(ok); } catch (e) {}
    }
    function opts(x, prompt, list, ans, right) {
      var box = mk('div'); host.appendChild(box);
      exOpts(box, prompt, list, ans, function (r) {
        [].forEach.call(box.querySelectorAll('.opt2'), function (b) { b.disabled = true; });
        var sb = box.querySelector('.start'); if (sb) sb.remove();
        feedback(box, r.ok, right || r.right); box.appendChild(nextBtn());
      });
    }
    function step() {
      host.textContent = '';
      if (k >= set.length) { finish(); return; }
      host.appendChild(head());
      var x = set[k], e = x.e;
      if (x.t === 'order') {
        var box = mk('div'); host.appendChild(box);
        orderEx(box, e.toks, e.py, mean(e), function (ok) { if (ok) firstTry++; return nextBtn(); });
      } else if (x.t === 'which') {
        var p = mk('div', 'qp'); p.append(mk('p', 'qt', t2('gx_which')), mk('div', 'mean', mean(e)));
        var list = shuffle([{ l: e.zh, z: true, v: 'ok' }].concat(x.wrong.map(function (s, i) { return { l: s, z: true, v: 'w' + i }; })));
        opts(x, p, list, 'ok', e.zh);
      } else if (x.t === 'fill') {
        var key = e.keys.filter(function (kk) { return e.toks.indexOf(kk) >= 0; })[0], at = e.toks.indexOf(key);
        var p2 = mk('div', 'qp'), s = mk('div', 'gxs'); s.lang = 'zh';
        e.toks.forEach(function (t, i) { if (i === at) s.appendChild(mk('span', 'gap', ' ')); else markToks(s, [t]); });
        var al = alignPy(e.toks, e.py), pyl = al ? al.map(function (q, i) { return i === at ? '___' : q; }).join(' ') : '';
        p2.append(mk('p', 'qt', t2('gx_fill')), s); if (pyl) p2.appendChild(mk('div', 'gxpy', pyl)); p2.appendChild(mk('div', 'mean', mean(e)));
        var wrong = otherKeys(n, e.toks).slice(0, 3), ch = shuffle([key].concat(wrong)).map(function (w) { return { l: w, s: dictPy(w), z: true, v: w }; });
        opts(x, p2, ch, key, e.zh);
      } else {
        var p3 = mk('div', 'qp'), s3 = mk('div', 'gxs'); s3.lang = 'zh'; markToks(s3, e.toks);
        p3.append(mk('p', 'qt', t2('gx_mean')), s3, mk('div', 'gxpy', e.py));
        var others = shuffle(x.pool.filter(function (o) { return o.zh !== e.zh && mean(o) && mean(o) !== mean(e); })).slice(0, 2);
        var m = shuffle([{ l: mean(e), v: 'ok' }].concat(others.map(function (o, i) { return { l: mean(o), v: 'w' + i }; })));
        opts(x, p3, m, 'ok', mean(e));
      }
      fillMissing(host);
    }
    function finish() {
      PROG.gram = PROG.gram || {}; (PROG.gram[n] = PROG.gram[n] || {})[gi] = 1; sv2();
      var G = GRAM[n], last = gi >= G.length - 1, c = mk('div', 'tcard gxend');
      c.append(mk('div', 'big', firstTry >= set.length - 1 ? '🏆' : '💪'), mk('div', 'bub', fm(t2('gx_done'), { n: firstTry, t: set.length })));
      var again = mk('button', 'start ghost', t2('gx_again')); again.addEventListener('click', function () { practice(host, n, gi); });
      var nb = mk('button', 'start', last ? t2('toList') : t2('nextPt'));
      nb.addEventListener('click', function () { GS = last ? null : gi + 1; renderGram(); window.scrollTo(0, 0); });
      host.append(c, nb, again);
    }
    step();
  }

  /* ---------- after the old page is drawn: add pinyin, taps and the longer practice ---------- */
  var _rg = renderGram;
  renderGram = function () {
    _rg.apply(this, arguments);
    var n = curLv, G = GRAM[n]; if (!G) return;
    if (GS == null) {   /* the list: which lesson to finish first, under every pattern */
      [].forEach.call(gramEl.querySelectorAll(':scope > .item'), function (b, i) {
        var r = G[i] && recOf(n, G[i]), box = b.querySelector('.lbox'); if (!r || !box) return;
        var ok = lessonDone(r[0], r[1]); box.appendChild(mk('span', 'grecs' + (ok ? ' ok' : ''), (ok ? '✓ ' : '📘 ') + recText(n, r, true)));
      });
      return;
    }
    if (!G[GS]) return;
    var g = G[GS], el = gramEl, card = el.querySelector('.tcard'); CUR = teach(g);
    if (card) {
      [].forEach.call(card.querySelectorAll('.frow .gp'), function (c) { chipPy(c); });
      [].forEach.call(card.querySelectorAll('.bub, h3.sec'), annotate);
      var tip = mk('p', 'gxtap', '👆 ' + t2('gx_tap')); card.parentNode.insertBefore(tip, card.nextSibling);
      var r = recOf(n, g);
      if (r) {
        var ok = lessonDone(r[0], r[1]), rc = mk('div', 'grec'); rc.append(mk('span', '', '📘 ' + recText(n, r)), mk('em', ok ? 'ok' : '', ok ? '✓ ' + t2('gx_recok') : t2('gx_recno')));
        card.parentNode.insertBefore(rc, card.nextSibling);
      }
    }
    var own = g[4].map(parseEx);
    [].forEach.call(el.querySelectorAll(':scope > .ex'), function (ex, i) {
      var e = own[i]; if (!e) return; var al = alignPy(e.toks, e.py);
      [].forEach.call(ex.querySelectorAll('.frow .gp'), function (c, j) { chipPy(c, al && al[j]); });
    });
    [].forEach.call(el.querySelectorAll(':scope > .bub'), annotate);   /* the ⚠️ note */
    if (card && el.querySelector('.gnew')) { var tp = el.querySelector('.gxtap'); if (tp) tp.appendChild(mk('span', 'gxnew', ' ' + t2('gx_new'))); }
    /* the practice: everything after the "Practice" heading is replaced by the longer set */
    var hs = el.querySelectorAll(':scope > h3.sec'), ph = hs[hs.length - 1];
    if (ph && ph.textContent === t2('gramPrac')) {
      while (ph.nextSibling) ph.nextSibling.remove();
      var host = mk('div', 'gxhost'); el.appendChild(host); host.appendChild(mk('p', 'kv', '…'));
      var at = GS;
      Promise.resolve(typeof ensureEX === 'function' ? ensureEX() : null).catch(function () {}).then(function () {
        if (GS !== at || !host.isConnected) return; practice(host, n, at);
      });
    }
    fillMissing(el);
  };
})();
