  var RUC = {}, ruOff = false;
  try { RUC = JSON.parse(localStorage.getItem('zh-rutr')) || {}; } catch (e) {}
  function tl(text) { var s = mk('span', 'tl', text); s.dataset.en = text; return s; }
  function ruFill(root) {
    if (lang !== 'ru') return;
    var els = [].slice.call(root.querySelectorAll('.tl'));
    function paint() { els.forEach(function (el) { if (RUC[el.dataset.en]) el.textContent = RUC[el.dataset.en]; }); }
    paint();
    ruBatch(els.map(function (el) { return el.dataset.en; })).then(paint);
  }
  var DB = null, SK = {}, SL = {}, DBP = null, IDX = [];
  function unz(src) {
    var got = /^(data|audio)\//.test(src)
      ? fetch(src).then(function (r) { if (!r.ok) throw new Error('load ' + src); return r.arrayBuffer(); }).then(function (b) { return new Uint8Array(b); })
      : Promise.resolve().then(function () { var bin = atob(src), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; });
    return got.then(function (u) { return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text().then(JSON.parse); });
  }
  function buildIdx() {
    var seen = {};
    Object.keys(DB).forEach(function (c) {
      var p = DB[c][0];
      if (p) { var r = p.split(','); IDX.push([c, r.map(nz), r.map(tn)]); seen[c] = 1; }
    });
    Object.keys(HZ).forEach(function (c) { if (!seen[c]) IDX.push([c, HZ[c].p.map(nz), HZ[c].p.map(tn)]); });
  }
  /* readings that are missing or wrong in data/db.bin */
  function fixDB() {
    var P = { '宀': 'mián', '干': 'gàn,gān', '为': 'wèi,wéi' };
    Object.keys(P).forEach(function (c) { if (DB[c]) DB[c][0] = P[c]; });
  }
  function ensureDB() {
    if (!DBP) DBP = Promise.all([unz(DBZ), unz(SKZ), unz(SLZ)]).then(function (r) { DB = r[0]; SK = r[1]; SL = r[2]; fixDB(); }).catch(function () { DB = {}; SK = {}; }).then(buildIdx).then(function () { try { seedRu(); } catch (e) {} });
    return DBP;
  }
  function info(ch) {
    if (HZ[ch]) return HZ[ch];
    var e = DB && DB[ch];
    if (!e) return null;
    var sk = SK[ch];
    var o = { p: e[0] ? e[0].split(',') : [], d: e[1] || '', i: e[2] || '？', r: e[3] || '', s: sk ? sk[0] : null, m: sk ? sk[1] : null };
    if (!sk && SL[ch]) { o.m = decodeMed(SL[ch]); o.line = true; }
    if (e[4]) o.e = { type: e[4], hint: e[5] || '', phonetic: e[6] || '', semantic: e[7] || '' };
    return o;
  }
  function cpOf(x) {
    if (CP[x]) return CP[x];
    var e = DB && DB[x];
    if (!e) return null;
    return [(e[0] || '').split(',')[0], e[1] || '', (e[2] || '').split('').filter(function (y) { return IDCS.indexOf(y) < 0 && y !== x; })];
  }
  function cpNode(x) {
    var e = cpOf(x), s = mk('span');
    if (!e) return s;
    if (e[0]) s.appendChild(document.createTextNode(e[0] + ' · '));
    s.appendChild(tl(e[1] || ''));
    return s;
  }
  function kv(k, v) { var p = mk('p', 'kv'); p.append(mk('b', '', tr(k) + ': ')); p.append(typeof v === 'string' ? document.createTextNode(v) : v); return p; }
  /* corrections to the example sentences in data/ex.bin, made here so nobody has to download the big files again:
     the right pinyin for each sentence of a word, in the file's order */
  var EXPY = {
    '结果': ['Kǎoshì jiéguǒ chūlái le.', 'Tā nǔlì xuéxí, jiéguǒ kǎo de hěn hǎo.'],
    '教学': ['Tā zài dàxué jiàoxué.', 'Zhè ge xuéxiào jiàoxué hěn hǎo.'],
    '混': ['Tā hùn jìn le rénqún.', 'Shuǐ hé yóu bù néng hùn zài yìqǐ.'],
    '泡': ['Qǐng pào yī bēi chá.', 'Tā zài pào jiǎo.'],
    '看好': ['Dàjiā dōu kànhǎo zhè ge gōngsī.', 'Wǒ hěn kànhǎo tā.'],
    '小偷儿': ['Xiǎotōur bèi zhuā zhù le.', 'Jiē shàng yǒu xiǎotōur.'],
    '为': ['Tā wèi wǒ zuò le yī dùn fàn.', 'Zhè shì wèi nǐ zhǔnbèi de.'],
    '倒': ['Qǐng gěi wǒ dào yī bēi shuǐ.', 'Tā shuāi dǎo le.'],
    '背': ['Tā bēi zhe shūbāo shàngxué.', 'Qǐng bèi zhè shǒu shī.'],
    '系': ['Tā zài zhōngwén xì xuéxí.', 'Qǐng jì hǎo ānquándài.'],
    '和平': ['Dàjiā dōu xiǎng yào hépíng.', 'Wǒmen àihào hépíng.'],
    '通道': ['Qǐng zǒu ānquán tōngdào.', 'Tōngdào hěn zhǎi.'],
    '方言': ['Tā huì shuō jǐ zhǒng fāngyán.', 'Zhè ge dìfang de fāngyán hěn nán dǒng.'],
    '富裕': ['Tāmen de shēnghuó hěn fùyù.', 'Cūn zi fùyù qǐlai le.'],
    '互助': ['Línjū men hùxiāng hùzhù.', 'Zhè shì yí gè hùzhù xiǎozǔ.'],
    '枪': ['Jǐngchá yǒu qiāng.', 'Tā ná zhe yī zhī qiāng.'],
    '井': ['Cūn lǐ yǒu yī kǒu jǐng.', 'Tā cóng jǐng lǐ dǎ shuǐ.'],
    '新兴': ['Zhè shì xīnxīng chǎnyè.', 'Xīnxīng chéngshì fāzhǎn hěn kuài.'],
    '联想': ['Kàn dào hǎi, wǒ liánxiǎng dào jiāxiāng.', 'Zhè ge cí ràng rén liánxiǎng dào hěn duō dōngxi.'],
    '宫': ['Gùgōng shì yǐqián de huánggōng.', 'Gōng lǐ yǒu hěn duō fángjiān.'],
    '将军': ['Jiāngjūn dàilǐng shìbīng chūfā.', 'Zhè wèi jiāngjūn hěn yǒumíng.']
  };
  /* The pinyin in data/ex.bin was made by a program: here the readings it picked wrongly and the words it glued together
     or wrote with a capital are put right. [Chinese of the sentence or 0, pinyin to find, pinyin to put] */
  var EXCAP = /^(Běijīng|Hànyǔ|Zhōngguó|Shànghǎi|Niǔyuē|Guǎngdōng|Guǎngzhōu|Chángchéng|Yàzhōu|Yàyùnhuì|Hángzhōu|Qīngzàng|Liánhéguó|Xiǎobái|Jiālìfúníyà|Wáng|Míng|Lǐ|Bái|A|B)(?![a-zà-ɏ])/;
  var EXSPLIT = 'Zhōng guó=Zhōngguó|Liánhé guó=Liánhéguó|Wángmíng=Wáng Míng|Lǐbái=Lǐ Bái|Dàguó=dà guó|Dàchéngshì=dà chéngshì|Běijīngshì=Běijīng shì|Lǎoshīfù=Lǎo shīfu|' +
    'Sānběn=sān běn|Bāolǐ=bāo lǐ|Kǎowánshì=kǎo wán shì|Huāyuánlǐ=Huāyuán lǐ|Huādōu=huā dōu|Hélǐ=Hé lǐ|Yīkēshù=yī kē shù|Fēngxìn=fēng xìn|Biétài=Bié tài|Zhè zhǒng Bùnéng=Zhè zhǒng bù néng|' +
    'Tānglǐ=Tāng lǐ|Tāngtài=tāng tài|Xiàngdōngliú=xiàng dōng liú|Xiàngdōng=xiàng dōng|Xiūqiáo=xiū qiáo|Chénghé=chéng hé|Zhāngkǎ=zhāng kǎ|Guānlemén=guān le mén|Xuěgài=Xuě gài|' +
    'Huāshàngfēi=huā shàng fēi|Shānhéshān=Shān hé shān|Tiānqíng=tiān qíng|Tiānhēi=tiān hēi|Xiǎogǒu=Xiǎo gǒu|fǎ Lǜ=fǎlǜ|kǎo Yā=kǎoyā|Cāng kù=cāngkù|qīng Chǔ=qīngchu|' +
    'Shǔ jià=Shǔjià|Jīn tiān=Jīntiān|Jīn nián=Jīnnián|Jīn wǎn=Jīnwǎn|Fēi jī=Fēijī|wèi shénme=wèishénme|yīn wèi=yīnwèi';
  var EXR = [
    [/得(赶快|抓紧)/, / dé /g, ' děi '], [/得(?!赶快|抓紧|出|失)/, / dé(?=[\s.,])/g, ' de'],
    [/^(?!.*([草雪随空工当土场基各外本]地|地[上里下板方区点。]|地面(?!对)|[第递])).*地/, / dì(?=[\s.,])/g, ' de'], [/项目的|实质的/, / dì /g, ' de '],
    [/[很最]长|长长/, /(hěn|zuì) zhǎng|zhǎng zhǎng/g, function (m) { return m.replace(/zhǎng/g, 'cháng'); }], [/[越寸]长。|线长/, / zhǎng(?=[\s.])/, ' cháng'],
    [/种花/, /zhòng huā/, 'zhǒng huā'], [/[一这那两三几]只(?!是)/, / zhǐ /, ' zhī '], [/结果/, /iēguǒ/, 'iéguǒ'], [/下载/, /xiàzǎi/, 'xiàzài'],
    [/很干|容易干|比较干/, / gàn\./, ' gān.'], [/[挥动]着/, / zhuó /, ' zhe '], [/迎着/, / zháo /, ' zhe '], [/睡不着/, /bù zhe/, 'bù zháo'], [/着想/, /zhuó xiǎng/, 'zhuóxiǎng'],
    [/了/, /(cháng|tǒngyī|shì|biǎomíng|chū|wàng|zhōumò|láilín|xùshù|huányuán|shūchū) liǎo(?=[\s.])/, '$1 le'],
    [/落下/, /là xià/, 'luòxià'], [/吓/, /hè /, 'xià '], [/假/, /(Shǔ |le |tiān )jiǎ(?=[\s.])/, '$1jià'], [/都[会有]/, /(yīqiè|guó) dū /, '$1 dōu '],
    [/一场(演|大赛)/, /yī cháng/, 'yī chǎng'], [/一场大雨/, /yī chǎng/, 'yī cháng'], [/会计算/, /kuài jìsuàn/, 'huì jìsuàn'], [/倒过/, /dào guò/, 'dǎo guò'], [/缝了/, /fèng le/, 'féng le'],
    [/尽力/, /jǐn lì/, 'jìnlì'], [/发奖/, /fà jiǎng/, 'fā jiǎng'], [/牛奶和/, /huó/, 'hé'], [/好学生/, /hàoxué shēng/, 'hǎo xuésheng'], [/教(好|了他|书)/, /jiào (?=hǎo|le|shū)/, 'jiāo '],
    [/教学/, /jiāoxué/, 'jiàoxué'], [/为人民/, /wéi/, 'wèi'], [/聘请为|划分为/, / wèi /, ' wéi '], [/命名为/, / wèi" X/, ' wéi "X'], [/数一/, /shù( yí| yī )/, 'shǔ$1'], [/数一数/, / shù /, ' shǔ '],
    [/要约束/, /yāo/, 'yào'], [/个人/, /(jǐ|ěi|iǎng|sān|yí|yī) gèrén/g, '$1 gè rén'], [/friend/, /de" /, 'de "'], [/我去。”/, /shuō.*$/, 'shuō: “Wǒ qù.”'], [/^A：谢谢你/, /^.*$/, 'A: Xièxie nǐ! B: Bú kèqi.']
  ];
  function fixPY(zh, py) {
    EXR.forEach(function (r) { if (r[0].test(zh)) py = py.replace(r[1], r[2]); });
    EXSPLIT.split('|').forEach(function (x) { x = x.split('='); if (py.indexOf(x[0]) >= 0) py = py.replace(x[0], x[1]); });
    return py.replace(/([^.!?:"“]\s)([A-ZÀ-Þ]|[ĀĒĪŌŪǍĚǏǑǓ])(?=[^\s]*)/g, function (m, a, c, i, s) { return EXCAP.test(s.slice(i + a.length)) ? m : a + c.toLowerCase(); });
  }
  function fixEX() {
    Object.keys(EXPY).forEach(function (w) { (EX[w] || []).forEach(function (it, i) { if (EXPY[w][i]) it[1] = EXPY[w][i]; }); });
    Object.keys(EX).forEach(function (w) { EX[w].forEach(function (it) { it[1] = fixPY(it[0], it[1]); }); });
    /* 打 only had examples of the rare "dozen": the everyday meanings first */
    if (EX['打']) EX['打'] = [['他喜欢打乒乓球。', 'Tā xǐhuan dǎ pīngpāngqiú.', 'He likes playing table tennis.', 'Он любит играть в настольный теннис.'],
      ['他在打电话。', 'Tā zài dǎ diànhuà.', 'He is making a phone call.', 'Он разговаривает по телефону.']].concat(EX['打'].slice(0, 1));
  }
  var EXZ = 'data/ex.bin?v=1';
  var EX = null, EXP = null;
  function ensureEX() {
    if (!EXP) EXP = unz(EXZ).then(function (r) { EX = r; fixEX(); }).catch(function () { EX = {}; });
    return EXP;
  }
  Object.assign(STR.en, { examples: 'Examples', exnote: 'Pinyin for the examples is generated automatically and may occasionally be off.' });
  Object.assign(STR.ru, { examples: 'Примеры', exnote: 'Пиньинь в примерах создан автоматически и иногда может быть неточным.' });
  function exRow(it, w) {
    var row = mk('div', 'sxr'), zh = mk('div', 'sxz'), i = it[0].indexOf(w);
    zh.lang = 'zh';
    if (i < 0) zh.textContent = it[0];
    else zh.append(document.createTextNode(it[0].slice(0, i)), mk('mark', 'sxh', w), document.createTextNode(it[0].slice(i + w.length)));
    zh.style.flex = '1';
    var tr1 = mk('div', 'trow'); tr1.append(zh, spkBtn(it[0]));
    row.append(tr1, mk('div', 'py', it[1]), mk('div', 'sxt', (lang === 'ru' && it[3]) ? it[3] : it[2]));
    return row;
  }
  function fillEx(host, w) {
    ensureEX().then(function () {
      if (current !== 'hz:' + w || !EX || !EX[w] || !EX[w].length) return;
      var box = mk('div', 'hzc sxs');
      box.appendChild(mk('h3', '', tr('examples')));
      EX[w].forEach(function (it) { box.appendChild(exRow(it, w)); });
      box.appendChild(mk('p', 'sxn', tr('exnote')));
      host.appendChild(box);
    });
  }
  function renderHz(w) {
    hzEl.textContent = '';
    var cs = w.split('');
    function go() {
      var top = mk('div', 'hzc'), D1 = info(w);
      var big = mk('div', 'hzbig', w); big.lang = 'zh';
      var mn = mk('div', 'mean');
      if (WORDS[w]) mn.textContent = wm(w); else if (D1) mn.appendChild(tl(D1.d));
      var brow = mk('div', 'trow'); big.style.flex = '1'; brow.append(big, spkBtn(w));
      top.append(brow, mk('div', 'py', WORDS[w] ? WORDS[w][1] : D1 ? D1.p.join(', ') : ''), mn);
      hzEl.textContent = '';
      hzEl.appendChild(top);
      var exHost = mk('div');
      hzEl.appendChild(exHost);
      fillEx(exHost, w);
      cs.forEach(function (ch) { if (info(ch)) hzEl.appendChild(charCard(ch, cs.length > 1)); });
      ruFill(hzEl);
    }
    if (cs.every(function (c) { return HZ[c]; })) go();
    else {
      hzEl.appendChild(mk('p', 'explain mute', tr('loading')));
      ensureDB().then(function () { if (current === 'hz:' + w) go(); });
    }
  }
  function charCard(ch, multi) {
    var D = info(ch), ru = lang === 'ru', c = mk('div', 'hzc');
    if (multi) { var h = mk('div', 'hzbig', ch); h.lang = 'zh'; h.style.fontSize = '44px'; h.style.flex = '1'; var hr = mk('div', 'trow'); hr.append(h, spkBtn(ch)); c.appendChild(hr); }
    c.appendChild(kv('pinyin', D.p.join(', ')));
    var m1 = (ru && RU[ch]) || (WORDS[ch] && WORDS[ch][2]) || '';
    var mv = mk('span');
    if (m1) mv.appendChild(document.createTextNode(m1 + ' — '));
    mv.appendChild(tl(D.d));
    c.appendChild(kv('meaning', mv));
    if (D.m) c.appendChild(kv('strokesn', String(D.m.length)));
    if (D.r) { var rv = mk('span'); rv.append(document.createTextNode(D.r + ' — '), cpNode(D.r)); c.appendChild(kv('rad', rv)); }
    var parts = D.i.split('').filter(function (x) { return IDCS.indexOf(x) < 0; });
    c.appendChild(kv('struct', STRUCT[D.i.charAt(0)] ? STRUCT[D.i.charAt(0)][ru ? 1 : 0] : tr('basic')));
    if (parts.length) {
      c.appendChild(mk('h3', 'sec', tr('built')));
      var wrap = mk('div', 'parts');
      parts.forEach(function (x) {
        var row = mk('div', 'part'), z = mk('span', 'partz', x); z.lang = 'zh';
        var t = mk('span'), e = cpOf(x), mm = mk('span', 'mean');
        mm.appendChild(cpNode(x)); t.appendChild(mm);
        if (e && e[2].length) {
          var sb = mk('span', 'psub');
          sb.appendChild(document.createTextNode(tr('mades') + ' '));
          e[2].forEach(function (y, k) {
            var dy = cpOf(y);
            if (k) sb.appendChild(document.createTextNode(' + '));
            sb.append(document.createTextNode(y + ' ('), dy && dy[1] ? tl(dy[1]) : document.createTextNode('?'), document.createTextNode(')'));
          });
          t.appendChild(sb);
        }
        row.append(z, t); wrap.appendChild(row);
      });
      c.appendChild(wrap);
    }
    var E = D.e;
    if (E) {
      c.appendChild(mk('h3', 'sec', tr('etym')));
      if (ETY[E.type]) c.appendChild(mk('p', 'kv', ETY[E.type][ru ? 1 : 0]));
      if (E.hint) { var hp = mk('p', 'kv'); hp.appendChild(tl(E.hint)); c.appendChild(hp); }
      if (E.semantic) { var sv = mk('span'); sv.append(document.createTextNode(E.semantic + ' — '), cpNode(E.semantic)); c.appendChild(kv('semp', sv)); }
      if (E.phonetic) { var pv = mk('span'); pv.append(document.createTextNode(E.phonetic + ' — '), cpNode(E.phonetic)); c.appendChild(kv('phop', pv)); }
    }
    c.appendChild(mk('h3', 'sec', tr('strokes')));
    if (D.m && window.zhStrokesOK && !zhStrokesOK()) c.appendChild(zhStrokeLock());
    else if (D.m) (D.line ? lineWriter : writer)(c, D); else c.appendChild(mk('p', 'kv', tr('nostroke')));
    return c;
  }
  function search(q) {
    var raw = q.trim().toLowerCase(), out = [], seen = {};
    if (/[\u3400-\u9fff]/.test(raw)) {
      raw.split('').forEach(function (c) { if (!seen[c] && (HZ[c] || (DB && DB[c]))) { seen[c] = 1; out.push(c); } });
      return out;
    }
    var want = 0, md = raw.match(/[1-5]$/);
    if (md) { want = +md[0]; raw = raw.slice(0, -1); } else if (tn(raw) !== 5) want = tn(raw);
    var k = nz(raw), res = [];
    if (!k) return out;
    function sc(py) { return py === k ? 0 : py.indexOf(k) === 0 ? 1 : 9; }
    IDX.forEach(function (x) {
      var best = 9;
      x[1].forEach(function (r, j) { if (!want || x[2][j] === want) best = Math.min(best, sc(r)); });
      if (best < 9) res.push([x[0], best]);
    });
    Object.keys(WORDS).forEach(function (w) { if (w.length > 1 && !want) { var s = sc(nz(WORDS[w][1])); if (s < 9) res.push([w, s]); } });
    function rank(c) { var i = oi(c); return i < 999 ? i : (HZ[c] || SK[c]) ? 1000 : 2000; }
    res.sort(function (a, b) { return a[1] - b[1] || rank(a[0]) - rank(b[0]) || a[0].charCodeAt(0) - b[0].charCodeAt(0); });
    return res.slice(0, 60).map(function (x) { return x[0]; });
  }
  function renderSearch() {
    var q = qIn.value.trim();
    qOut.textContent = '';
    qOut.hidden = qNone.hidden = true;
    if (!DB) { ensureDB().then(renderSearch); if (q) { qNone.textContent = tr('loading'); qNone.hidden = false; } return; }
    if (!q) return;
    var res = search(q);
    if (!res.length) { qNone.textContent = tr('qnone'); qNone.hidden = false; return; }
    res.forEach(function (w) {
      var b = mk('button', 'sr'), D = info(w);
      var h = mk('span', 'hz', w); h.lang = 'zh';
      var d = mk('span'), mn = mk('span', 'mean');
      if (WORDS[w]) mn.textContent = wm(w); else if (D) mn.appendChild(tl(D.d.length > 70 ? D.d.slice(0, 67) + '…' : D.d));
      d.append(mk('span', 'py', WORDS[w] && w.length > 1 ? WORDS[w][1] : D ? D.p.join(', ') : ''), mn);
      b.append(h, d);
      b.addEventListener('click', function () { openHz(w); });
      qOut.appendChild(b);
    });
    qOut.hidden = false;
    ruFill(qOut);
  }
  var TB = {};
  try { TB = JSON.parse(localStorage.getItem('zh-tests')) || {}; } catch (e) {}
  function testAvg(n) { n = n || 1; var L = TOPS[n] || [], s = 0; L.forEach(function (T, i) { s += TB[n > 1 ? n + ':' + i : i] || 0; }); return L.length ? s / L.length : 0; }
  function renderLessons() {
    lessonsEl.textContent = '';
    TOPICS.forEach(function (T, i) {
      var b = mk('button', 'item'), z = mk('span', 'zh', T[0]); z.lang = 'zh';
      var box = mk('span');
      box.append(mk('span', 'name', T[lang === 'ru' ? 2 : 1]), mk('span', 'desc', (T[7] || ['wènhòu', 'shùzì', 'jièshào', 'jiārén', 'shíjiān', 'yǐnshí', 'dìdiǎn', 'dòngzuò', 'tíwèn', 'miáoshù'][i]) + ' · ' + tr('words_n', T[5].split(' ').length) + (TB[tbk(i)] != null ? ' · ' + tr('best', Math.round(TB[tbk(i)] * 100)) : '')));
      b.append(z, box);
      if (TB[tbk(i)] != null) b.appendChild(mk('span', 'tick'));
      b.addEventListener('click', function () { show('topic:' + i); });
      lessonsEl.appendChild(b);
    });
  }
  function addTestBtn(i) {
    topicEl.appendChild(mk('h3', 'sec', tr('test')));
    if (TB[tbk(i)] != null) topicEl.appendChild(mk('p', 'kv', tr('best', Math.round(TB[tbk(i)] * 100))));
    var b = mk('button', 'start', tr(TB[tbk(i)] != null ? 'retake' : 'taketest'));
    b.addEventListener('click', function () { show('test:' + i); });
    topicEl.appendChild(b);
  }
  var testEl = document.getElementById('testEl'), tst = null;
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function others(pool, ok, n, key) {
    var seen = {}, out = [];
    seen[key(ok)] = 1;
    shuf(pool).forEach(function (x) { var k = key(x); if (out.length < n && !seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  }
  function mkq(base, ok, oth) { var all = shuf([ok].concat(oth)); base.o = all; base.c = all.indexOf(ok); return base; }
  function sentOf(e) { var a = e.split('|'); return a[0].split(' ').map(function (t) { return t.split(':')[0]; }).join('') + (PUNCT[a[1].slice(-1)] || ''); }
  function buildTest(i) {
    var T = TOPICS[i], ru = lang === 'ru', qs = [], id = function (x) { return x; }, py = function (x) { return WORDS[x][1]; };
    var tw = T[5].split(' ').filter(function (w) { return WORDS[w]; }), allw = Object.keys(WORDS);
    var wpool = tw.concat(shuf(allw).slice(0, 12));
    tw.forEach(function (w, k) {
      if (k % 3 === 0) qs.push(mkq({ pk: 'qmean', pz: w }, wm(w), others(wpool, w, 3, wm).map(wm)));
      else if (k % 3 === 1) qs.push(mkq({ pk: 'qpin', pz: w }, py(w), others(wpool, w, 3, py).map(py)));
      else qs.push(mkq({ pk: 'qzh', pt: wm(w), oz: true }, w, others(wpool, w, 3, id)));
    });
    var exs = [];
    deepOf(i).forEach(function (S) { exOf(i, S).forEach(function (e) { exs.push(e); }); });
    var spool = exs.map(sentOf).concat(T[6].map(function (s) { return s.split('|')[0]; }));
    exs = shuf(exs).slice(0, 12);
    exs.forEach(function (e, n) {
      var a = e.split('|'), toks = a[0].split(' '), inS = toks.map(function (t) { return t.split(':')[0]; }), cand = [];
      inS.forEach(function (t, j) { if (WORDS[t]) cand.push(j); });
      if (n % 2 === 0 && cand.length > 1) {
        var j = cand[Math.floor(Math.random() * cand.length)], tok = inS[j];
        var bl = inS.map(function (t, x) { return x === j ? '＿＿' : t; }).join('') + (PUNCT[a[1].slice(-1)] || '');
        qs.push(mkq({ pk: 'qfill', pz: bl, ph: a[2], oz: true }, tok, others(wpool.concat(allw).filter(function (x) { return inS.indexOf(x) < 0; }), tok, 3, id)));
      } else {
        var ok = sentOf(e);
        qs.push(mkq({ pk: 'qsent', pt: a[2], ptl: true, oz: true }, ok, others(spool, ok, 3, id)));
      }
    });
    T[6].forEach(function (s) {
      var a = s.split('|');
      qs.push(mkq({ pk: 'qsent', pt: a[ru ? 3 : 2], oz: true }, a[0], others(spool, a[0], 3, id)));
    });
    return shuf(qs);
  }
  function startTest(i) {
    tst = { i: i, qs: buildTest(i), n: 0, ans: [] };
    if (lang !== 'ru') { renderQ(); return; }
    testEl.textContent = '';
    testEl.appendChild(mk('p', 'explain mute', tr('loading')));
    var tx = [];
    tst.qs.forEach(function (q) { if (q.ptl) tx.push(q.pt); if (q.ph) tx.push(q.ph); });
    ruBatch(tx).then(function () { if (tst && current === 'test:' + tst.i) renderQ(); });
  }
  function renderQ() {
    var q = tst.qs[tst.n], tot = tst.qs.length, chosen = -1;
    testEl.textContent = '';
    var c = mk('div', 'hzc'), bar = mk('div', 'track'), f = mk('span', 'fill');
    f.style.width = (tst.n / tot * 100) + '%'; bar.appendChild(f);
    c.append(mk('p', 'psub', (tst.n + 1) + ' / ' + tot), bar, mk('p', 'qp', tr(q.pk)));
    if (q.pz) { var z = mk('div', 'qz', q.pz); z.lang = 'zh'; c.appendChild(z); }
    if (q.pt) { var t = mk('div', 'qt'); t.appendChild(q.ptl ? tl(q.pt) : document.createTextNode(q.pt)); c.appendChild(t); }
    if (q.ph) { var hh = mk('div', 'psub'); hh.appendChild(tl(q.ph)); c.appendChild(hh); }
    var nxt = mk('button', 'start', tr(tst.n === tot - 1 ? 'finish' : 'next')), ob = mk('div', 'qopts');
    nxt.disabled = true;
    q.o.forEach(function (lab, k) {
      var b = mk('button', q.oz ? 'qo zh2' : 'qo', lab);
      if (q.oz) b.lang = 'zh';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        chosen = k; nxt.disabled = false;
        ob.querySelectorAll('.qo').forEach(function (x, j) { x.setAttribute('aria-pressed', String(j === k)); });
      });
      ob.appendChild(b);
    });
    nxt.addEventListener('click', function () {
      tst.ans.push(chosen); tst.n++;
      if (tst.n < tot) renderQ(); else finishTest();
    });
    c.append(ob, nxt);
    testEl.appendChild(c);
    ruFill(testEl);
    window.scrollTo(0, 0);
  }
  function ansNode(q, k) { var s = mk('span', '', q.o[k]); if (q.oz) s.lang = 'zh'; return s; }
  function finishTest() {
    var tot = tst.qs.length, ok = 0, bad = [];
    tst.qs.forEach(function (q, k) { if (tst.ans[k] === q.c) ok++; else bad.push(k); });
    var frac = ok / tot, prev = TB[tbk(tst.i)], isBest = prev == null || frac > prev;
    if (isBest) { TB[tbk(tst.i)] = frac; zhPut('zh-tests', TB); }
    testEl.textContent = '';
    var c = mk('div', 'hzc');
    c.append(mk('p', 'psub', tr('result')), mk('div', 'hzbig', Math.round(frac * 100) + '%'), mk('p', 'kv', ok + ' / ' + tot), mk('p', 'kv', isBest ? tr('newbest') : tr('best', Math.round(TB[tbk(tst.i)] * 100))));
    testEl.appendChild(c);
    testEl.appendChild(mk('h3', 'sec', tr('mistakes')));
    if (!bad.length) testEl.appendChild(mk('p', 'explain', tr('perfect')));
    bad.forEach(function (k) {
      var q = tst.qs[k], d = mk('div', 'ex');
      d.appendChild(mk('p', 'psub', tr(q.pk)));
      if (q.pz) { var z = mk('div', 'exz', q.pz); z.lang = 'zh'; d.appendChild(z); }
      if (q.pt) { var t = mk('div', 'mean'); t.appendChild(q.ptl ? tl(q.pt) : document.createTextNode(q.pt)); d.appendChild(t); }
      if (q.ph) { var hh = mk('div', 'psub'); hh.appendChild(tl(q.ph)); d.appendChild(hh); }
      var w = WORDS[q.pz] ? q.pz : (q.pk === 'qzh' ? q.o[q.c] : null);
      if (w && WORDS[w]) d.appendChild(mk('p', 'psub', WORDS[w][1] + ' — ' + wm(w)));
      var y = mk('p', 'kv bad'); y.append(mk('b', '', tr('yours') + ': '), ansNode(q, tst.ans[k])); d.appendChild(y);
      var g = mk('p', 'kv'); g.append(mk('b', '', tr('correct') + ': '), ansNode(q, q.c)); d.appendChild(g);
      testEl.appendChild(d);
    });
    var again = mk('button', 'start', tr('retry'));
    again.addEventListener('click', function () { startTest(tst.i); });
    testEl.appendChild(again);
    ruFill(testEl);
    window.scrollTo(0, 0);
  }
  Object.assign(STR.en, { flash: 'Flashcard mode', backV: 'Back to vocabulary', fchint: 'Swipe right if you know it, left to review. Tap the card for details.', fcdone: 'Round finished', fcknown: 'Known: {n}', fcreview: 'To review: {n}', again: 'Study again' });
  Object.assign(STR.ru, { flash: 'Режим карточек', backV: 'К словарю', fchint: 'Свайп вправо — знаю, влево — повторить. Нажмите на карточку, чтобы увидеть разбор.', fcdone: 'Раунд завершён', fcknown: 'Знаю: {n}', fcreview: 'Повторить: {n}', again: 'Учить ещё раз' });
  var AUC = {}, actx = null;
  function b2ab(b64) { var bin = atob(b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
  function clipBuf(key) {
    if (AUC[key]) return Promise.resolve(AUC[key]);
    return new Promise(function (res, rej) { actx.decodeAudioData(b2ab(AU[key]), res, rej); }).then(function (b) { return (AUC[key] = b); });
  }
  function playClips(keys) {
    if (window.zhNoAudio && zhNoAudio()) return true;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return false;
    try { actx = actx || new C(); if (actx.state === 'suspended') actx.resume(); } catch (e) { return false; }
    Promise.all(keys.map(clipBuf)).then(function (bufs) {
      var t = actx.currentTime + 0.05;
      bufs.forEach(function (b) { var s = actx.createBufferSource(); s.buffer = b; s.connect(actx.destination); s.start(t); t += b.duration + 0.05; });
    }).catch(function () { toast(tr('nospeech')); });
    return true;
  }
  function clipKeys(text) {
    if (AU[text]) return [text];
    var ks = text.replace(/[\s，。！？、,.!?]/g, '').split('');
    return ks.length && ks.every(function (c) { return AU[c]; }) ? ks : null;
  }
  function speak(text, code) {
    if (window.zhNoAudio && zhNoAudio()) return;
    if (!text) return;
    var zh = code === 'zh-CN', ks = zh ? clipKeys(text) : null;
    function clips() { return !!(ks && playClips(ks)); }
    var syn = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
    var voices = syn ? speechSynthesis.getVoices() : [];
    var v = voices.filter(function (x) { return x.lang.replace('_', '-').toLowerCase().indexOf(code.slice(0, 2)) === 0; })[0];
    if (zh && !v && clips()) return;
    if (!syn) { if (!clips()) toast(tr('nospeech')); return; }
    try {
      var u = new SpeechSynthesisUtterance(text), started = false;
      u.lang = code; u.rate = 0.9;
      if (v) u.voice = v;
      u.onstart = function () { started = true; };
      u.onerror = function (e) {
        if (e.error === 'canceled' || e.error === 'interrupted') return;
        if (!clips()) toast(tr('nospeech') + ' (' + (e.error || '?') + ')');
      };
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      speechSynthesis.speak(u);
      if (zh && ks) setTimeout(function () { if (!started) clips(); }, 1800);
    } catch (e) { if (!clips()) toast(tr('nospeech')); }
  }
  var cardsEl = document.getElementById('cardsEl'), fcBtn = document.getElementById('fcBtn'), fc = null;
  function setLearned(w, on) {
    var a = learned[curLv] || [], i = a.indexOf(w);
    if (on && i < 0) { a.push(w); zhStore.mark('wa', w); } else if (!on && i >= 0) { a.splice(i, 1); zhStore.mark('wd', w); }
    learned[curLv] = a;
    zhPut(LKEY, learned);
  }
  function buildDeck() {
    var lr = learned[curLv] || [];
    var un = (LVW[curLv] || Object.keys(WORDS)).filter(function (w) { return lr.indexOf(w) < 0; });
    var ln = shuf(lr).slice(0, Math.ceil(lr.length * 0.1));
    return shuf(un.concat(ln));
  }
  function newRound() { fc = { deck: buildDeck(), pos: 0, ok: 0, no: 0 }; }
  fcBtn.addEventListener('click', function () { newRound(); show('cards'); });
  function renderFcDone() {
    cardsEl.textContent = '';
    var c = mk('div', 'hzc');
    c.append(mk('p', 'psub', tr('fcdone')), mk('p', 'kv', tr('fcknown', fc.ok)), mk('p', 'kv', tr('fcreview', fc.no)));
    var again = mk('button', 'start', tr('again')), vb = mk('button', 'back', tr('backV'));
    vb.style.margin = '12px 0 0';
    again.addEventListener('click', function () { newRound(); renderCard(); });
    vb.addEventListener('click', function () { show('vocab'); });
    c.append(again, vb);
    cardsEl.appendChild(c);
  }
  function renderCard() {
    if (!fc) newRound();
    cardsEl.textContent = '';
    if (fc.pos >= fc.deck.length) { renderFcDone(); return; }
    var w = fc.deck[fc.pos], tot = fc.deck.length;
    var wrap = mk('div', 'fcwrap'), bar = mk('div', 'track'), f = mk('span', 'fill');
    f.style.width = (fc.pos / tot * 100) + '%'; bar.appendChild(f);
    wrap.append(mk('p', 'psub', (fc.pos + 1) + ' / ' + tot), bar);
    var stage = mk('div', 'fcstage'), card = mk('div', 'fcard'), z = mk('div', 'fcz', w);
    z.lang = 'zh';
    card.append(z, mk('div', 'fcp', (WORDS[w] && WORDS[w][1]) || ''), mk('div', 'fct', wm(w)));
    stage.appendChild(card); wrap.appendChild(stage);
    var btns = mk('div', 'fcbtns'), no = mk('button', 'fcb fcno'), ok = mk('button', 'fcb fcok');
    no.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    ok.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
    no.setAttribute('aria-label', tr('fcreview', '')); ok.setAttribute('aria-label', tr('fcknown', ''));
    btns.append(no, ok);
    wrap.append(btns, mk('p', 'psub fchint', tr('fchint')));
    cardsEl.appendChild(wrap);
    var sx = 0, sy = 0, dx = 0, drag = false, moved = false, done = false;
    function place(d, dy) {
      card.style.transform = 'translate(' + d + 'px,' + (dy || 0) + 'px) rotate(' + d / 18 + 'deg)';
      var a = Math.min(Math.abs(d) / 120, 1) * 80;
      card.style.background = d === 0 ? '' : 'color-mix(in srgb, ' + (d > 0 ? 'rgb(46,160,92)' : 'rgb(210,70,70)') + ' ' + a + '%, var(--surface))';
    }
    function commit(known) {
      if (done) return;
      done = true;
      card.style.transition = 'transform .28s ease, opacity .28s ease';
      card.style.background = known ? 'rgb(46,160,92)' : 'rgb(210,70,70)';
      card.classList.add('fcfin');
      card.style.transform = 'translate(' + (known ? 520 : -520) + 'px, 0) rotate(' + (known ? 24 : -24) + 'deg)';
      card.style.opacity = '0';
      setLearned(w, known);
      if (known) fc.ok++; else fc.no++;
      setTimeout(function () { fc.pos++; if (current === 'cards') renderCard(); }, 260);
    }
    card.addEventListener('pointerdown', function (e) {
      if (done) return;
      drag = true; moved = false; sx = e.clientX; sy = e.clientY;
      card.style.transition = 'none';
      try { card.setPointerCapture(e.pointerId); } catch (x) {}
    });
    card.addEventListener('pointermove', function (e) {
      if (!drag) return;
      dx = e.clientX - sx;
      var dy = e.clientY - sy;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
      place(dx, dy * 0.2);
    });
    card.addEventListener('pointerup', function () {
      if (!drag) return;
      drag = false;
      if (Math.abs(dx) > 100) commit(dx > 0);
      else { card.style.transition = 'transform .2s ease, background .2s ease'; place(0, 0); if (!moved) openHz(w); }
      dx = 0;
    });
    card.addEventListener('pointercancel', function () { drag = false; dx = 0; card.style.transition = 'transform .2s ease'; place(0, 0); });
    no.addEventListener('click', function () { commit(false); });
    ok.addEventListener('click', function () { commit(true); });
  }
  STR.en.novoice = 'No Chinese voice is installed on this device. Install one in your phone’s text-to-speech settings.';
  STR.ru.novoice = 'На устройстве не установлен китайский голос. Установите его в настройках синтеза речи телефона.';
  function spkBtn(text) {
    var b = mk('button', 'ib sp');
    b.hidden = !(SPEECH_OK || CLIPS_OK);
    b.setAttribute('aria-label', 'Listen');
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
    b.addEventListener('click', function (e) { e.stopPropagation(); speak(text, 'zh-CN'); });
    return b;
  }
  function speak(text, code) {
    if (window.zhNoAudio && zhNoAudio()) return;
    if (!text) return;
    var zh = code === 'zh-CN', ks = zh ? clipKeys(text) : null;
    if (ks && playClips(ks)) return;
    var syn = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
    if (!syn) { toast(tr(zh ? 'novoice' : 'nospeech')); return; }
    var v = speechSynthesis.getVoices().filter(function (x) { return x.lang.replace('_', '-').toLowerCase().indexOf(code.slice(0, 2)) === 0; })[0];
    if (zh && !v) { toast(tr('novoice')); return; }
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = code; u.rate = 0.85;
      if (v) u.voice = v;
      u.onerror = function (e) { if (e.error !== 'canceled' && e.error !== 'interrupted') toast(tr('nospeech') + ' (' + (e.error || '?') + ')'); };
      if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) { toast(tr('nospeech')); }
  }
  Object.assign(STR.en, { voicel: 'Chinese voice', vtest: 'Test', vok: 'Found', vnone: 'No Chinese voice found on this device. Voices installed: ', vnone0: 'Speech is not supported here.' });
  Object.assign(STR.ru, { voicel: 'Китайский голос', vtest: 'Проверить', vok: 'Найден', vnone: 'Китайский голос на этом устройстве не найден. Установлено голосов: ', vnone0: 'Речь здесь не поддерживается.' });
  var SPEECH_OK = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  var CLIPS_OK = !!(window.AudioContext || window.webkitAudioContext) && /^https?:/.test(location.protocol);
  trSrcSpeak.hidden = trSpeak.hidden = !SPEECH_OK;
  STR.en.vnone0 = 'Voice is not available inside this app. Open the page in a phone browser such as Chrome to hear pronunciation.';
  STR.ru.vnone0 = 'В этом приложении озвучка недоступна. Откройте страницу в браузере телефона, например в Chrome, чтобы услышать произношение.';
  /* ---- built-in recordings: play first; short words are a real person (audio-cmn), the rest a computer voice.
     index: text -> [pack, first byte, length, silence at the start to skip in ms (only newer clips)] ---- */
  var CLIP = { idx: null, loading: null, packs: {}, bufs: {}, ctx: null, src: null, n: 0 };
  function clipNorm(t) { return String(t).replace(/[\s　]+/g, ''); }
  function clipBare(t) { return clipNorm(t).replace(/[，。！？、；：…,.!?;:“”"‘’'（）()《》—·-]/g, ''); }
  /* the recording of a text; the same words with other punctuation count too (你好 finds 你好！) */
  function clipFind(idx, text) {
    var k = clipNorm(text), has = Object.prototype.hasOwnProperty;
    if (has.call(idx, k)) return k;
    if (!CLIP.bare) { CLIP.bare = {}; Object.keys(idx).forEach(function (x) { var b = clipBare(x); if (b && !has.call(CLIP.bare, b)) CLIP.bare[b] = x; }); }
    k = clipBare(text); return k && has.call(CLIP.bare, k) ? CLIP.bare[k] : null;
  }
  function clipIndex() {
    if (!CLIP.loading) CLIP.loading = unz('audio/index.bin?v=' + (window.AUDIO_V || '1')).then(function (j) { CLIP.idx = j; return j; }).catch(function (e) { CLIP.loading = null; throw e; });
    return CLIP.loading;
  }
  function clipIsMp3(u) { return u.length > 100 && ((u[0] === 73 && u[1] === 68 && u[2] === 51) || (u[0] === 255 && (u[1] & 224) === 224)); }
  function clipBytes(e) {
    var p = e[0], url = 'audio/p' + p + '.bin?v=' + (window.AUDIO_V || '1');
    function cut(ab) { return ab.slice(e[1], e[1] + e[2]); }
    function whole(r) {
      if (!r.ok || r.status === 206) throw new Error('pack');
      var w = r.arrayBuffer(); w.catch(function () { if (CLIP.packs[p] === w) delete CLIP.packs[p]; });   /* a broken download may be tried again */
      CLIP.packs[p] = w; return w.then(cut);
    }
    if (CLIP.packs[p]) return CLIP.packs[p].then(cut);
    /* ask the server for just this one clip; if it sends the whole file instead, keep it and cut from it. The server also keeps a
       compressed copy: a browser that asks for a piece of that one gets the wrong bytes, so the piece is checked first */
    return fetch(url, { headers: { Range: 'bytes=' + e[1] + '-' + (e[1] + e[2] - 1) } }).then(function (r) {
      if (r.status !== 206) return whole(r);
      return r.arrayBuffer().then(function (ab) {
        return ab.byteLength === e[2] && clipIsMp3(new Uint8Array(ab)) ? ab : fetch(url + '&all=1').then(whole);
      }, function () { return fetch(url + '&all=1').then(whole); });
    });
  }
  function clipCtx() {
    if (CLIP.ctx && CLIP.ctx.state === 'closed') CLIP.ctx = null;
    if (!CLIP.ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; try { CLIP.ctx = new AC(); } catch (e) { return null; } }
    if (CLIP.ctx.state !== 'running') { try { var p = CLIP.ctx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    return CLIP.ctx;
  }
  function clipAwake(ctx) {
    if (ctx.state === 'running') return Promise.resolve(true);
    return new Promise(function (res) {
      setTimeout(function () { res(ctx.state === 'running'); }, 1000);
      try { ctx.resume().then(function () { res(ctx.state === 'running'); }, function () {}); } catch (e) {}
    });
  }
  function clipDecode(ctx, ab) {
    return new Promise(function (res, rej) { var p = ctx.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
  }
  function clipStop() { CLIP.n++; try { if (CLIP.src) CLIP.src.stop(); } catch (x) {} CLIP.src = null; }
  /* true = it plays (or a newer tap replaced it), false = there is no recording or it cannot be played, null = the phone holds it back */
  function playClipText(text) {
    if (window.zhNoAudio && zhNoAudio()) return Promise.resolve(true);
    var ctx = clipCtx(); /* created inside the tap, so phones allow the sound */
    if (!ctx) return Promise.resolve(false);
    clipStop();
    var my = CLIP.n; CLIP.err = false;
    return clipIndex().then(function (idx) {
      var key = clipFind(idx, text), e = key && idx[key]; if (!e) return false;
      var ready = CLIP.bufs[key] ? Promise.resolve(CLIP.bufs[key]) : clipBytes(e).then(function (ab) {
        return clipDecode(ctx, ab);
      }).then(function (b) { CLIP.bufs[key] = b; return b; });
      return ready.then(function (b) {
        if (my !== CLIP.n) return true; /* a newer tap replaced this one */
        return clipAwake(ctx).then(function (on) {
          if (my !== CLIP.n) return true;
          if (!on) { if (CLIP.ctx === ctx) CLIP.ctx = null; return null; }   /* the phone holds the sound back: the next tap starts afresh */
          var s = ctx.createBufferSource(); s.buffer = b; s.connect(ctx.destination); s.start(0, Math.min((e[3] || 0) / 1000, b.duration / 2)); CLIP.src = s;
          return true;
        });
      });
    }).catch(function (e) { console.warn('clip', e); if (my !== CLIP.n) return true; CLIP.err = true; return false; });
  }
  /* ---- the device's own voice: only real Mandarin counts as Chinese ----
     Cantonese (Hong Kong, Macau) and other dialects read the same characters with other sounds, so they are never used. */
  var NOT_MANDARIN = /cantonese|\byue\b|hong ?kong|macau|macao|гонконг|кантон|макао|粤|粵|廣東|广东话|香港|澳門|澳门|sinji|sin-ji|aasing|liaoning|shaanxi|henan|shandong|sichuan|guangxi|shanghai|\bwu\b/i;
  var ROBOT = /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;   /* toy voices of newer iPhones and Macs, first in their list */
  function vlang(x) { return String(x.lang || '').replace(/_/g, '-').toLowerCase(); }
  function isZh(x) {
    var l = vlang(x);
    if (!/^(zh|cmn|chi|zho)(-|$)/.test(l)) return false;
    return !/-(hk|hkg|mo|mac|yue|wuu|nan|hak|gan|hsn)(-|$)/.test(l) && !/^zh-cn-[a-z]/.test(l.replace(/-#?hans.*$/, '')) && !NOT_MANDARIN.test(x.name + ' ' + (x.voiceURI || ''));
  }
  function isTw(x) { return /-(tw|twn|hant)(-|$)/.test(vlang(x).replace(/#/g, '')) || /taiwan|тайван|臺灣|台灣|台湾/i.test(x.name); }
  function pickVoice(code) {
    var vs = speechSynthesis.getVoices();
    if (code === 'zh-CN') {
      /* mainland first; Taiwan is Mandarin too, only a few words differ; toy voices last */
      var z = vs.filter(isZh), n = z.filter(function (x) { return !ROBOT.test(x.name); });
      return n.filter(function (x) { return !isTw(x); })[0] || n[0] || z[0] || null;
    }
    return vs.filter(function (x) { return vlang(x).indexOf(code.slice(0, 2)) === 0; })[0] || null;
  }
  var SPN = 0;   /* the newest tap; an older one must not start late */
  function speak(text, code) {
    if (window.zhNoAudio && zhNoAudio()) return;
    if (!text) return;
    var zh = code === 'zh-CN', my = ++SPN, syn = 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
    clipStop(); if (zh) clipCtx();   /* unlocked inside the tap, in case the recording is needed a moment later */
    function sayWith(v, bad) {
      var over = false, started = 0, t0 = Date.now(), wd = 0;
      function fail(e) { if (over || my !== SPN) return; over = true; clearTimeout(wd); bad(e); }
      try {
        var u = new SpeechSynthesisUtterance(text);
        u.lang = v ? v.lang : code; u.rate = 0.85;
        if (v) u.voice = v;
        u.onstart = function () { started = Date.now(); };
        u.onend = function () { if (Date.now() - (started || t0) < 120) fail(); else { over = true; clearTimeout(wd); } };   /* finished at once = it said nothing */
        u.onerror = function (e) { if (e.error === 'canceled' || e.error === 'interrupted') { if (my !== SPN) over = true; return; } fail(e.error); };
        speak.u = u;   /* kept, or some browsers forget it half-way */
        if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
        speechSynthesis.speak(u);
        if (zh) wd = setTimeout(function () { if (started || over || my !== SPN) return; try { speechSynthesis.cancel(); } catch (e) {} fail(); }, 2500);   /* a voice that is listed but not installed stays silent */
      } catch (e) { fail(); }
    }
    /* the device's voice; bad(error) when there is none or it fails */
    function device(bad) {
      if (!syn) { bad(); return; }
      function go() {
        if (my !== SPN) return;
        var v = pickVoice(code);
        if (zh && !v) { bad(); return; }
        sayWith(v, bad);
      }
      if (speechSynthesis.getVoices().length) { go(); return; }
      var done = false, h = function () { if (!done) { done = true; go(); } };
      speechSynthesis.addEventListener('voiceschanged', h, { once: true });
      setTimeout(h, 800);
    }
    if (!zh) { device(function (err) { toast(tr('nospeech') + (err ? ' (' + err + ')' : '')); }); return; }
    try { if (syn && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); } catch (e) {}
    /* Chinese: the recording first, so everyone hears the same voice; the device's voice only for a text without one */
    var moved = false;
    function toDevice(net) {
      if (moved || my !== SPN) return; moved = true; clearTimeout(slow); clipStop();
      device(function () { if (my === SPN && net !== null) toast(tr(net ? 'clipnet' : 'novoice')); });
    }
    var slow = setTimeout(function () { if (syn && pickVoice(code)) toDevice(true); }, 4000);   /* very slow internet */
    if (CLIP.idx && !clipFind(CLIP.idx, text)) { toDevice(false); return; }   /* decided inside the tap: iPhones want that */
    playClipText(text).then(function (ok) { if (ok) clearTimeout(slow); else toDevice(ok === null ? null : CLIP.err); });
  }
  setTimeout(function () { if (CLIPS_OK && navigator.onLine !== false) clipIndex().catch(function () {}); }, 1500);   /* the list of recordings, ready before the first tap */
  function paintVoice() {
    var el = document.getElementById('voiceStat');
    if (CLIPS_OK) { el.textContent = tr('vrec'); return; }
    if (!SPEECH_OK) { el.textContent = tr('vnone0'); document.getElementById('voiceTest').hidden = true; return; }
    var vs = speechSynthesis.getVoices(), z = pickVoice('zh-CN');
    el.textContent = z ? tr('vok') + ': ' + z.name + ' (' + z.lang + ')' : tr('vnone') + vs.length;
  }
  if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', function () { if (current === 'settings') paintVoice(); });
  document.getElementById('voiceTest').addEventListener('click', function () { speak('你好', 'zh-CN'); paintVoice(); });
  STR.en.clipnet = 'The sound did not load. Check the internet and tap again.'; STR.ru.clipnet = 'Звук не загрузился. Проверьте интернет и нажмите ещё раз.';
  STR.en.vrec = 'Built-in recordings'; STR.ru.vrec = 'Встроенные записи';
  STR.en.tkhint = 'Tap any piece under an example to open its full breakdown.';
  STR.ru.tkhint = 'Нажмите на любую часть под примером, чтобы открыть её подробный разбор.';
