  var PQ = [
    [1, '朋友', 'péngyou', ['friend', 'teacher', 'doctor', 'student'], ['друг', 'учитель', 'врач', 'студент']],
    [1, '学校', 'xuéxiào', ['school', 'hospital', 'shop', 'restaurant'], ['школа', 'больница', 'магазин', 'ресторан']],
    [1, '喜欢', 'xǐhuan', ['to like', 'to buy', 'to sit', 'to sleep'], ['нравиться', 'покупать', 'сидеть', 'спать']],
    [2, '报纸', 'bàozhǐ', ['newspaper', 'cup', 'window', 'medicine'], ['газета', 'чашка', 'окно', 'лекарство']],
    [2, '努力', 'nǔlì', ['to work hard', 'to be tired', 'to forget', 'to wait'], ['усердно стараться', 'уставать', 'забывать', 'ждать']],
    [2, '终于', 'zhōngyú', ['finally', 'suddenly', 'always', 'maybe'], ['наконец', 'вдруг', 'всегда', 'возможно']],
    [3, '照顾', 'zhàogù', ['to take care of', 'to take photos', 'to cheat', 'to borrow'], ['заботиться', 'фотографировать', 'обманывать', 'одалживать']],
    [3, '满意', 'mǎnyì', ['satisfied', 'angry', 'nervous', 'surprised'], ['доволен', 'сердит', 'взволнован', 'удивлён']],
    [3, '其实', 'qíshí', ['actually', 'although', 'however', 'certainly'], ['на самом деле', 'хотя', 'однако', 'конечно']],
    [4, '逐渐', 'zhújiàn', ['gradually', 'immediately', 'carefully', 'rarely'], ['постепенно', 'немедленно', 'осторожно', 'редко']],
    [4, '打扰', 'dǎrǎo', ['to disturb', 'to inspire', 'to ignore', 'to greet'], ['беспокоить', 'вдохновлять', 'игнорировать', 'приветствовать']],
    [4, '坚持', 'jiānchí', ['to persist', 'to doubt', 'to refuse', 'to admire'], ['упорствовать', 'сомневаться', 'отказываться', 'восхищаться']],
    [5, '避免', 'bìmiǎn', ['to avoid', 'to attract', 'to calculate', 'to apologize'], ['избегать', 'привлекать', 'вычислять', 'извиняться']],
    [5, '观念', 'guānniàn', ['concept, notion', 'appearance', 'amount', 'custom'], ['представление, понятие', 'внешность', 'количество', 'обычай']],
    [5, '密切', 'mìqiè', ['close, intimate', 'secret', 'expensive', 'weak'], ['тесный, близкий', 'тайный', 'дорогой', 'слабый']],
    [6, '迫不及待', 'pò bù jí dài', ['cannot wait', 'hopelessly lost', 'very careful', 'to give up'], ['не терпится', 'безнадёжно потерян', 'очень осторожен', 'сдаться']],
    [6, '微不足道', 'wēi bù zú dào', ['insignificant', 'unbelievable', 'unavoidable', 'outstanding'], ['ничтожный', 'невероятный', 'неизбежный', 'выдающийся']],
    [6, '无可奈何', 'wú kě nài hé', ['helpless, with no choice', 'full of hope', 'quite honest', 'extremely rare'], ['беспомощный, без выбора', 'полный надежд', 'вполне честный', 'крайне редкий']]
  ];
  /* extra, easy exercise types. In every entry the FIRST option is the correct one (options are shuffled when shown).
     rev  = a meaning is shown, pick the word      py = a word is shown, pick the pinyin      fill = pick the word that fits the gap */
  var PQX = [
    { l: 1, t: 'rev', m: ['teacher', 'учитель'], o: [['老师', 'lǎoshī'], ['学生', 'xuésheng'], ['医生', 'yīshēng'], ['朋友', 'péngyou']] },
    { l: 1, t: 'fill', s: '我＿＿茶。', m: ['I drink tea.', 'Я пью чай.'], o: [['喝', 'hē'], ['吃', 'chī'], ['看', 'kàn'], ['坐', 'zuò']] },
    { l: 2, t: 'py', hz: '旁边', o: ['pángbiān', 'pàngbiān', 'bángbiān', 'pángpiān'] },
    { l: 2, t: 'fill', s: '你喜欢喝茶＿＿咖啡？', m: ['Do you like tea or coffee?', 'Ты любишь чай или кофе?'], o: [['还是', 'háishi'], ['但是', 'dànshì'], ['因为', 'yīnwèi'], ['所以', 'suǒyǐ']] },
    { l: 3, t: 'rev', m: ['to forget', 'забывать'], o: [['忘记', 'wàngjì'], ['记得', 'jìde'], ['离开', 'líkāi'], ['担心', 'dānxīn']] },
    { l: 3, t: 'fill', s: '请把窗户＿＿上，外面太冷了。', m: ['Please close the window, it is too cold outside.', 'Закройте, пожалуйста, окно: на улице слишком холодно.'], o: [['关', 'guān'], ['写', 'xiě'], ['洗', 'xǐ'], ['坐', 'zuò']] },
    { l: 4, t: 'py', hz: '经验', o: ['jīngyàn', 'jīngyán', 'jǐngyàn', 'qīngyàn'] },
    { l: 4, t: 'fill', s: '这家饭馆的菜很便宜，＿＿味道也不错。', m: ['The dishes at this restaurant are cheap, and the taste is good too.', 'Блюда в этом ресторане дешёвые, да и на вкус неплохие.'], o: [['而且', 'érqiě'], ['虽然', 'suīrán'], ['否则', 'fǒuzé'], ['除非', 'chúfēi']] },
    { l: 5, t: 'py', hz: '犹豫', o: ['yóuyù', 'yōuyù', 'yóuyú', 'yòuyù'] },
    { l: 5, t: 'fill', s: '不管遇到什么困难，我们＿＿要坚持下去。', m: ['No matter what difficulties we meet, we must keep going.', 'Какие бы трудности ни встретились, мы должны продолжать.'], o: [['都', 'dōu'], ['却', 'què'], ['才', 'cái'], ['而', 'ér']] },
    { l: 6, t: 'rev', m: ['meticulous, not careless in the slightest', 'предельно тщательный, ничего не упускающий'], o: [['一丝不苟', 'yì sī bù gǒu'], ['络绎不绝', 'luò yì bù jué'], ['力所能及', 'lì suǒ néng jí'], ['随心所欲', 'suí xīn suǒ yù']] },
    { l: 6, t: 'fill', s: '＿＿你怎么解释，我都不会相信的。', m: ['No matter how you explain it, I will not believe it.', 'Как бы вы ни объясняли, я не поверю.'], o: [['无论', 'wúlùn'], ['尽管', 'jǐnguǎn'], ['以便', 'yǐbiàn'], ['何况', 'hékuàng']] }
  ];
  Object.assign(STR.en, { pidk: 'I don’t know', pidknote: 'Not sure? Don’t guess: “I don’t know” counts as a wrong answer, so your level stays accurate.', pqrev: 'Which word means this?', pqpy: 'Choose the correct pinyin', pqfill: 'Choose the word that fits the gap' });
  Object.assign(STR.ru, { pidk: 'Не знаю', pidknote: 'Не уверены? Не угадывайте: «Не знаю» считается неверным ответом, так уровень определится точнее.', pqrev: 'Какое слово означает это?', pqpy: 'Выберите правильный пиньинь', pqfill: 'Выберите слово, которое подходит по смыслу' });
  var PPER = 5, PNEED = 3;   // 5 questions per level; 3 correct = level passed, 3 wrong = level failed (the test then stops)
  var plc = document.getElementById('place'), pAns = [], pI = 0, placed = 1, pQs = [], pState = null;
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pBuild() {
    var by = {}, out = [];
    PQ.forEach(function (a) { (by[a[0]] = by[a[0]] || []).push({ l: a[0], t: 'mean', hz: a[1], py: a[2], o: [a[3], a[4]] }); });
    PQX.forEach(function (q) { (by[q.l] = by[q.l] || []).push(q); });
    for (var l = 1; l <= 6; l++) out = out.concat(shuf(by[l] || []));
    return out;
  }
  function pStat(l) { var c = 0, n = 0; pAns.forEach(function (a) { if (a.l === l) { n++; if (a.ok) c++; } }); return [c, n]; }
  function pStart() { pQs = pBuild(); pAns = []; pI = 0; welcome.hidden = true; plc.hidden = false; pAsk(); window.scrollTo(0, 0); }
  function pRender() { if (pState === 'done') pDone(); else pAsk(); }
  function pAnswer(ok) {
    var Q = pQs[pI]; pAns.push({ l: Q.l, ok: ok }); pI++;
    var st = pStat(Q.l);
    if (st[0] >= PNEED || st[1] - st[0] > PPER - PNEED) {            // this level is decided
      if (st[0] < PNEED) { pDone(); window.scrollTo(0, 0); return; }   // failed: no point in asking harder levels
      while (pQs[pI] && pQs[pI].l === Q.l) pI++;                     // passed: move on to the next level
    }
    if (pQs[pI]) pAsk(); else pDone();
    window.scrollTo(0, 0);
  }
  function pAsk() {
    pState = 'ask';
    var Q = pQs[pI], ru = lang === 'ru', raw;
    plc.textContent = '';
    plc.appendChild(mk('p', 'explain mute', tr('pq') + ' ' + (pStat(Q.l)[1] + 1) + ' / ' + PPER + ' · HSK ' + Q.l));
    if (Q.t === 'mean') {
      var z = mk('div', 'hzbig', Q.hz); z.lang = 'zh';
      plc.append(z, mk('div', 'py', Q.py), mk('p', 'explain', tr('qmean')));
      raw = Q.o[ru ? 1 : 0];
    } else if (Q.t === 'rev') {
      plc.append(mk('p', 'explain', tr('pqrev')), mk('div', 'pmean', Q.m[ru ? 1 : 0]));
      raw = Q.o;
    } else if (Q.t === 'py') {
      var z2 = mk('div', 'hzbig', Q.hz); z2.lang = 'zh';
      plc.append(z2, mk('p', 'explain', tr('pqpy')));
      raw = Q.o;
    } else {
      var sn = mk('div', 'psent', Q.s); sn.lang = 'zh';
      plc.append(mk('p', 'explain', tr('pqfill')), sn, mk('p', 'ptr', Q.m[ru ? 1 : 0]));
      raw = Q.o;
    }
    shuf(raw.map(function (x, k) { return { x: x, ok: k === 0 }; })).forEach(function (it) {
      var b = mk('button', 'goal opt');
      if (Array.isArray(it.x)) { var h = mk('span', 'pz', it.x[0]); h.lang = 'zh'; b.classList.add('rich'); b.append(h, mk('span', 'pp', it.x[1])); }
      else b.textContent = it.x;
      b.addEventListener('click', function () { pAnswer(it.ok); });
      plc.appendChild(b);
    });
    var idk = mk('button', 'goal opt idk', tr('pidk'));
    idk.addEventListener('click', function () { pAnswer(false); });   // “I don’t know” = a wrong answer
    plc.append(idk, mk('p', 'explain mute pidk', tr('pidknote')));
  }
  function pDone() {
    pState = 'done';
    var lv = 0, ok = true;
    for (var n = 1; n <= 6 && ok; n++) { if (pStat(n)[0] >= PNEED) lv = n; else ok = false; }
    placed = Math.max(1, lv);
    plc.textContent = '';
    plc.appendChild(mk('p', 'explain mute', tr('pintro')));
    var h = mk('h3', 'sec', tr('pres') + ': HSK ' + placed); h.style.fontSize = '26px'; plc.appendChild(h);
    for (var k = 1; k <= 6; k++) { var st = pStat(k), r = mk('div', 'prow'); r.append(mk('span', '', 'HSK ' + k), mk('span', '', st[1] ? st[0] + ' / ' + st[1] : '—')); plc.appendChild(r); }
    if (placed > 1) plc.appendChild(mk('p', 'explain mute', tr('pnote')));
    var go = mk('button', 'start', tr('pgo'));
    go.addEventListener('click', function () { pState = null; plc.hidden = true; welcome.hidden = false; setLevel(placed); if (nm.value.trim()) submit(); });
    plc.appendChild(go);
  }
  document.getElementById('placeBtn').addEventListener('click', pStart);
