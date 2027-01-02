/* ===== Lessons in "bites" (all levels) =====
   Every lesson is turned into short bites (about 4 new words each, 3-5 minutes) plus a checkpoint test.
   Bites are generated from the lesson's own words, example sentences and explanations (only words the learner
   has met: exOf / knownL). "Read more" shows the full explanations. HSK 1 lesson 1 bite 1 is hand-written; HSK 1-2 also get hand-written dialogues (dialogues.js).
   Progress: PROG[key] = { b: bites done, c: 1 when the checkpoint is passed, d: done, t: total } (d/t keeps the
   rest of the app - progress bars, stars, exam unlock - working). Checkpoint scores go to 'zh-tests' like the old tests. */
(function () {
  S2('ln_bite', 'Bite %n%', 'Часть %n%');
  S2('ln_check', 'Checkpoint', 'Проверка');
  S2('ln_more', '📖 Read more', '📖 Подробнее');
  S2('ln_more_ttl', 'Read more: the full explanations', 'Подробнее: полные объяснения');
  S2('ln_go', 'Start bite %n%', 'Начать часть %n%');
  S2('ln_gock', 'Start the checkpoint', 'Начать проверку');
  S2('ln_again', 'Practise again', 'Повторить ещё раз');
  S2('ln_done', 'Lesson complete! 🎉', 'Урок пройден! 🎉');
  S2('ln_words', '%n% words · %b% bites', 'Слов: %n% · частей: %b%');
  S2('ln_locked', 'Finish the previous bite first.', 'Сначала пройдите предыдущую часть.');
  S2('bt_checkbtn', 'Check', 'Проверить');
  S2('bt_cont', 'Continue', 'Продолжить');
  S2('bt_ok', 'Correct!', 'Верно!');
  S2('bt_ok2', 'Great!', 'Отлично!');
  S2('bt_ok3', 'Nice!', 'Здорово!');
  S2('bt_bad', 'Correct answer:', 'Правильный ответ:');
  S2('bt_new', 'New word', 'Новое слово');
  S2('bt_listen', 'What do you hear?', 'Что вы слышите?');
  S2('bt_pickm', 'What does it mean?', 'Что это значит?');
  S2('bt_match', 'Tap the matching pairs', 'Соедините пары');
  S2('bt_build', 'Translate this sentence', 'Переведите предложение');
  S2('bt_fill', 'Fill in the missing word', 'Вставьте пропущенное слово');
  S2('bt_dialog', 'Choose the right reply', 'Выберите правильный ответ');
  S2('bt_tone', 'Which tone do you hear?', 'Какой тон вы слышите?');
  S2('bt_write', 'Write the character', 'Напишите иероглиф');
  S2('bt_tip', 'Tip', 'Подсказка');
  S2('bt_fix', 'Let’s fix your mistakes', 'Исправим ошибки');
  S2('bt_combo', '%n% correct answers in a row!', '%n% правильных ответов подряд!');
  S2('bt_combo_t', 'Correct answers in a row', 'Правильных ответов подряд');
  S2('bt_done', 'Bite complete!', 'Часть пройдена!');
  S2('bt_ckdone', 'Checkpoint: %n%%', 'Проверка: %n%%');
  S2('bt_ckpass', 'Passed! The lesson is complete.', 'Сдано! Урок пройден.');
  S2('bt_ckfail', 'You need 80% to pass. Review the bites and try again.', 'Нужно 80%. Повторите части и попробуйте снова.');
  S2('bt_acc', 'Accuracy', 'Точность');
  S2('bt_time', 'Time', 'Время');
  S2('bt_words', 'Words learned', 'Выученные слова');
  S2('bt_wordsr', 'Words reviewed', 'Повторённые слова');
  S2('bt_stars', 'Stars earned', 'Получено звёзд');
  S2('bt_quit', 'Leave this bite? Your progress in it will be lost.', 'Выйти? Прогресс в этой части будет потерян.');
  S2('bt_tones', 'Tone %n%', 'Тон %n%');
  S2('bt_cant', '🔇 Can’t listen now', '🔇 Не могу слушать сейчас');
  S2('bt_cantmsg', 'No problem! Here is the answer. This word was added to your review.', 'Ничего страшного! Вот ответ. Слово добавлено в повторение.');
  S2('bt_notes', 'Notes', 'Заметки');
  S2('bt_hint', 'Hints', 'Подсказки');
  S2('bt_hint_ck', 'Hints don’t work in checkpoints.', 'В проверке подсказки не работают.');
  S2('bt_hint_no', 'No hint for this exercise.', 'Для этого задания подсказки нет.');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }
  /* text in the current language; HSK 1 Russian is looked up when shown (it loads a moment after start) */
  function L(o) {
    if (typeof o === 'string') return o;
    if (lang !== 'ru') return o.en;
    var R0 = window.RUC || {};
    return (o.ru && o.ru !== o.en ? o.ru : '') || R0[o.k] || R0[o.en] || o.ru || o.en;
  }

  /* ---------- helpers ---------- */
  function key(n, i) { return n > 1 ? n + ':' + i : i; }
  function say(t) { try { if (typeof speak === 'function') speak(t, 'zh-CN'); } catch (e) {} }
  var AC = null;
  function beep(ok) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime;
      (ok ? [[660, 0], [880, 0.09]] : [[220, 0], [180, 0.12]]).forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'sine' : 'triangle'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.22);
        o.connect(g); g.connect(AC.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.25);
      });
    } catch (e) {}
  }
  var OWN = { '你好': { en: 'hello', ru: 'привет' }, '谢谢': { en: 'thank you', ru: 'спасибо' }, '不客气': { en: 'you’re welcome', ru: 'не за что' }, '再见': { en: 'goodbye', ru: 'до свидания' } };
  function mean(w) { if (OWN[w]) return L(OWN[w]); var m = (lang === 'ru' && RU[w]) || (WORDS[w] && WORDS[w][2]) || (HZ[w] && HZ[w].d) || ''; return String(m).split(';')[0].trim(); }
  function py(w) { if (WORDS[w]) return WORDS[w][1]; var s = ''; try { s = (LPY && LPY[w]) || ''; } catch (e) {} if (!s && w === '你好') s = 'nǐ hǎo'; return s; }
  function tone(p) { p = (p || '').normalize('NFD'); if (/̄/.test(p)) return 1; if (/́/.test(p)) return 2; if (/̌/.test(p)) return 3; if (/̀/.test(p)) return 4; return 0; }
  function spk(t, small) { var b = mk('button', 'btsp' + (small ? ' sm' : ''), '🔊'); b.type = 'button'; b.setAttribute('aria-label', 'Listen'); b.addEventListener('click', function () { say(t); }); return b; }
  function sentChunks(t) { var o = []; String(t || '').split('\n').forEach(function (p) { var ss = p.match(/[^.!?]+[.!?]+[”’)]*\s*|[^.!?]+$/g) || [p]; for (var q = 0; q < ss.length; q += 2) o.push(ss.slice(q, q + 2).join(' ').trim()); }); return o.filter(Boolean); }
  function withPy(w) { return w + ' (' + py(w) + ')'; }
  /* add a word to smart review, due now */
  function toReview(w) {
    try { var S = JSON.parse(localStorage.getItem('zh-srs')) || {}; S[w] = Object.assign({ i: 0, e: 250, r: 0, l: 0 }, S[w] || {}, { d: Date.now(), t: Date.now() }); zhPut('zh-srs', S); if (window.zhPaintReview) zhPaintReview(); } catch (e) {}
  }

  /* ---------- building the bites of a lesson ---------- */
  var CACHE = {};
  function lessonPlan(n, i) {
    var ck = n + ':' + i + ':' + lang; if (CACHE[ck]) return CACHE[ck];
    var keep = curLv, keepT = TOPICS; curLv = n; TOPICS = TOPS[n];
    var T = TOPS[n][i], words = uniqWords((T[5] || '').split(' ').filter(function (w) { return w && WORDS[w]; }));
    var known = knownL(n, i), pool = Object.keys(known.w).filter(function (w) { return WORDS[w]; });
    /* example sentences of the lesson, with their translation in both languages */
    var exs = [], tips = [];
    (deepOf(i) || []).forEach(function (S, si) {
      var orig = S[2] || [], ok = exOf(i, S) || [];
      var ruS = n > 1 ? (((RULS[n] || [])[i] || [])[si] || null) : null;
      ok.forEach(function (e) {
        var a = e.split('|'), oi = orig.indexOf(e), toks = a[0].split(' ').map(function (t) { return t.split(':')[0]; }).filter(function (t) { return t && !/^[，。？！、,.?!]+$/.test(t); });
        var ru = a[3] || (n > 1 ? (ruS && ruS[2] && ruS[2][oi]) : '') || '';
        if (toks.length >= 2 && toks.length <= 9) exs.push({ toks: toks, py: a[1], en: a[2], ru: ru });
      });
      /* a short tip from the explanation: its first two sentences (Russian from the lesson's Russian text) */
      var enC = sentChunks(S[1])[0] || '', ruC = '', kC = '', kT = '';
      if (n === 1) { try { kC = annot(enC); kT = annot(S[0]); } catch (e) {} } else if (ruS) ruC = sentChunks(ruS[1])[0] || '';
      if (enC && enC.length < 360) tips.push({ t: { en: S[0], ru: n > 1 && ruS ? ruS[0] : '', k: kT }, x: { en: enC, ru: ruC, k: kC }, annot: n === 1 });
    });
    /* bites: about 4 words each */
    var B = [], per = 4, k;
    if (n === 1 && i === 0) [['你', '好', '谢谢', '不客气', '再见'], ['我', '他', '她', '我们'], ['请', '对不起', '没关系', '喂']].forEach(function (g) { B.push({ words: g.filter(function (w) { return WORDS[w]; }), ex: [] }); });   /* matches the hand-written bite 1 */
    else for (k = 0; k < words.length; k += per) B.push({ words: words.slice(k, k + per), ex: [] });
    if (B.length > 1 && B[B.length - 1].words.length < 2) { var last = B.pop(); B[B.length - 1].words = B[B.length - 1].words.concat(last.words); }
    if (!B.length) B.push({ words: words.slice(0, 4), ex: [] });
    /* each example goes to the first bite after which every word in it has been taught;
       a sentence with a word the learner has not met (not in an earlier lesson, not in this one) is left out */
    var prior = pool.filter(function (w) { return words.indexOf(w) < 0; }), spare = [], setAt = [], acc = {};
    prior.forEach(function (w) { acc[w] = 1; });
    B.forEach(function (b) { b.words.forEach(function (w) { acc[w] = 1; }); setAt.push(Object.assign({}, acc)); });
    exs = exs.filter(function (e) {
      for (var bi = 0; bi < B.length; bi++) if (e.toks.every(function (t) { return taught(t, setAt[bi]); })) {
        if (B[bi].ex.length < 3) B[bi].ex.push(e); else spare.push(e);
        return true;
      }
      return false;
    });
    B.forEach(function (b, bi) { b.tip = tips.length ? tips[bi % tips.length] : null; });
    /* hand-written dialogues (HSK 1-2): each goes to the first bite where every character is known */
    var dls = [], dlSkip = [], seen = {};
    pool.forEach(function (w) { if (words.indexOf(w) < 0) w.split('').forEach(function (c) { seen[c] = 1; }); });
    var knownAt = B.map(function (b) { b.words.forEach(function (w) { w.split('').forEach(function (c) { seen[c] = 1; }); }); var s = {}; for (var c in seen) s[c] = 1; return s; });
    ((window.zhDialogues || {})[n + ':' + i] || []).forEach(function (d) {
      var x = talkItem(d), txt = x.l.map(function (l) { return l[1] || ''; }).join('') + x.a + x.o.join('');
      var hz = txt.match(/[㐀-鿿]/g) || [], at = -1;
      for (var bi = 0; bi < B.length && at < 0; bi++) if (hz.every(function (c) { return knownAt[bi][c]; })) at = bi;
      if (at < 0) { dlSkip.push(x); return; }
      while (at < B.length - 1 && (B[at].dl || []).length >= 2) at++;
      (B[at].dl = B[at].dl || []).push(x); dls.push(x);
    });
    curLv = keep; TOPICS = keepT;
    return (CACHE[ck] = { n: n, i: i, rev: !!T.rev, words: words, bites: B, spare: spare, pool: pool, prior: prior, allEx: exs, dls: dls, dlSkip: dlSkip });
  }
  /* a dialogue entry from dialogues.js as an exercise: lines [speaker, zh, pinyin, {en, ru}] */
  function talkItem(d) {
    function ln(s) { var a = s.split('|'); return { zh: a[0], py: a[1], tr: { en: a[2], ru: a[3] } }; }
    var lines = d[0].map(ln), ans = ln(d[1]);
    return { t: 'talk', l: lines.map(function (l, j) { return [j % 2 ? 'B' : 'A', l.zh, l.py, l.tr]; }).concat([[lines.length % 2 ? 'B' : 'A', null]]),
      a: ans.zh, apy: ans.py, atr: ans.tr, o: d[2].slice(), why: { en: d[3], ru: d[4] } };
  }
  function uniqWords(ws) { var s = {}; return ws.filter(function (w) { if (s[w]) return false; s[w] = 1; return true; }); }
  /* a word of a sentence counts as taught if it is a known word, or made only of known one-character words */
  function taught(t, set) { if (set[t] || !/[㐀-鿿]/.test(t)) return true; return t.length > 1 && [].every.call(t, function (c) { return set[c]; }); }
  /* ALLOW: while a bite or checkpoint is built, only these words may appear as wrong answers */
  var ALLOW = null;
  /* wrong answers: first from the words just learned (prefer), then from other words the learner knows */
  function others(ans, k, P, prefer) {
    var a = distract(ans, k, prefer || []);
    if (ALLOW) {
      var big = ALLOW.length > 400 ? (function () { var o = []; for (var q = 0; q < 400; q++) o.push(ALLOW[Math.floor(Math.random() * ALLOW.length)]); return o; })() : ALLOW;   /* a sample is enough and much faster */
      if (a.length < k) a = a.concat(distract(ans, k, big).filter(function (w) { return a.indexOf(w) < 0; }).slice(0, k - a.length));
      return a.slice(0, k);
    }
    if (a.length < k) a = a.concat(distract(ans, k, P.pool).filter(function (w) { return a.indexOf(w) < 0; }).slice(0, k - a.length));
    if (a.length < k) a = a.concat(distract(ans, k, P.words).filter(function (w) { return a.indexOf(w) < 0; }).slice(0, k - a.length));
    if (a.length < k) a = a.concat(distract(ans, k, LVW[P.n] || []).filter(function (w) { return a.indexOf(w) < 0; }).slice(0, k - a.length));
    return a.slice(0, k);
  }
  /* ---- "手 «hand» + 机 «machine» = 手机 «mobile phone»" under a new word ----
     BG: what a character means inside words, where its first dictionary meaning would mislead (机 is "machine" here, not "desk").
     Shown only when it helps: words with a grammar character, doubled words, sound loans and the words in BNO get no breakdown. */
  var BG = {}, BNO = {};
  `爸|father|отец
杯|cup|чашка
京|capital|столица
客|guest|гость
话|speech|речь
脑|brain|мозг
视|to look at|смотреть
影|shadow|тень
儿|child|ребёнок
机|machine|машина
钟|clock|часы
兴|excitement|подъём
工|work|работа
作|to do|делать
汉|Chinese|китайский
语|language|язык
今|now|сейчас
师|teacher, master|учитель, мастер
妈|mother|мать
没|not|не
明|bright|яркий
朋|friend|друг
友|friend|друг
苹|apple|яблоко
果|fruit, result|плод, результат
商|trade; to discuss|торговля; обсуждать
午|noon|полдень
候|to wait; time|ждать; время
觉|to feel|чувствовать
喜|joy|радость
欢|happy|радостный
现|to appear; now|появляться; сейчас
谢|to thank|благодарить
星|star|звезда
习|to practise|упражняться
校|school|школа
衣|clothes|одежда
医|to cure|лечить
院|institution|учреждение
椅|chair|стул
桌|table|стол
昨|yesterday|вчера
姐|elder sister|старшая сестра
场|place, field|место, площадка
本|book; root|книга; корень
条|strip; item|полоса; пункт
件|item|предмет
张|to stretch|растягивать
辆|vehicle|машина
块|piece|кусок
座|seat|место, сиденье
台|platform|платформа
位|position|место
份|part|часть
幅|width|ширина
封|to seal|запечатывать
阵|burst|порыв
遍|all over|повсюду
层|layer|слой
顿|pause|пауза
句|sentence|предложение
服|clothes; to serve|одежда; служить
得|to get|получать
正|straight, right|прямой, правильный
别|other, to separate|другой, отделять
发|to send out|отправлять
打|to hit, to do|бить, делать
干|dry|сухой
行|to go|идти
地|ground|земля
过|to pass|проходить
样|kind, look|вид
点|point|точка
间|space, room|промежуток, комната
晚|late, evening|поздно, вечер
会|meeting; can|встреча; уметь
公|public|общественный
交|to hand over, to cross|передавать, пересекаться
节|festival; section|праздник; отрезок
月|moon, month|луна, месяц
数|number|число
长|long; to grow; head|длинный; расти; глава
法|law, way|закон, способ
重|heavy, important; again|тяжёлый, важный; снова
空|empty; air|пустой; воздух
单|single; list|один; список
游|to swim, to travel|плавать, путешествовать
照|to shine, to photograph|освещать, фотографировать
片|flat piece, film|тонкий кусок, фильм
闻|to hear|слышать
总|always; total|всегда; общий
才|talent; just now|талант; только что
定|to settle, to fix|устанавливать, закреплять
结|to tie, to conclude|связывать, завершать
束|to bind, to end|связывать, завершать
周|week; around|неделя; вокруг
方|side, direction|сторона, направление
差|difference; poor|разница; плохой
提|to lift, to raise|поднимать
解|to untie, to explain|развязывать, объяснять
像|image, to resemble|образ, быть похожим
应|should; to respond|следует; отвечать
假|false; holiday|ложный; отпуск
道|road, way|дорога, путь
科|branch, subject|отрасль, предмет
首|head, first|голова, первый
都|big city|большой город
及|to reach|достигать
理|reason, order|разум, порядок
由|from, reason|от, причина
往|to go toward|двигаться к
接|to connect, to receive|соединять, принимать
排|row, to line up|ряд, выстраивать
命|life; order|жизнь; приказ
松|loose|свободный
亲|close relative, dear|близкий, родной
伙|companion|товарищ
牌|sign, card|табличка, карта
和|harmony|гармония
次|time; next|раз; следующий
准|accurate; to allow|точный; разрешать
号|number, sign|номер, знак
指|finger; to point|палец; указывать
等|to wait; equal|ждать; равный
背|back|спина
布|cloth; to announce|ткань; объявлять
制|to make; system|делать; система
省|to save; province|экономить; провинция
卷|paper, scroll|лист, свиток
望|to look far, to hope|смотреть вдаль, надеяться
密|dense; secret|густой; тайный
念|to think of|думать о
吧|bar|бар
装|to install; clothes|устанавливать; одежда
贵|expensive, valuable|дорогой, ценный
齐|even, complete|ровный, полный
极|extreme|крайний
刻|to carve; moment|вырезать; момент
把|to hold|держать
连|to link|связывать
输|to transport|перевозить
太|too, great|слишком, великий
架|frame, rack|полка, каркас
清|clear, clean|ясный, чистый
炸|to explode|взрываться
划|to plan|планировать
局|office; situation|учреждение; положение
令|order|приказ
露|to reveal|раскрывать
与|to take part; and|участвовать; и
元|first; unit|первый; единица
弹|springy|упругий
之|of|(притяжание)
二|two|два
第|number|номер
者|person|человек
刮|to blow|дуть
搬|to move|перемещать
键|key|клавиша
短|short|короткий
汇|to gather; to remit|собирать; переводить
测|to measure|измерять
户|household, door|двор, дверь
涨|to rise|расти
祝|to wish|желать
寸|inch|дюйм
酱|sauce|соус
脏|organ|орган
亏|loss|убыток
渡|to cross|переправляться
薄|thin|тонкий
轻|light|лёгкий
江|river|река
矮|short|низкий
粗|rough, thick|грубый, толстый
细|thin, fine|тонкий, мелкий
乘|to ride|ехать
岁|year of age|год жизни
克|gram|грамм
春|spring|весна
夏|summer|лето
冬|winter|зима
班|class, shift|класс, смена
手|hand|рука
吃|to eat|есть
分|to divide; part|делить; часть
信|letter; to trust|письмо; доверять
关|to close; to concern|закрывать; касаться
系|to connect; system|связывать; система
业|trade, work|дело, работа
报|to report; newspaper|сообщать; газета
年|year|год
货|goods|товар
倒|to fall; upside down|падать; вверх дном
落|to fall|падать
斤|half a kilo|полкило
厂|factory|завод
安|calm, safe|спокойный, безопасный
化|to change|превращаться
保|to protect|охранять
表|to show; surface|показывать; поверхность
流|to flow|течь
便|convenient|удобный
对|to face; correct|напротив; правильный
开|to open|открывать
上|up, to go to|вверх, идти на
下|down, to finish|вниз, заканчивать
天|sky; day|небо; день
面|face, side; flour|лицо, сторона; мука
题|question, topic|вопрос, тема
生|to be born, life|рождаться, жизнь
起|to rise|подниматься`.split('\n').forEach(function (l) { var a = l.split('|'); BG[a[0]] = [a[1], a[2]]; });
  '便宜 巧克力 克服 麦克风 沙发 幽默 感冒 一会儿 能干 干活儿 船只 就是 就业 就读 成就 全都 出差 往往 打架 吵架 被迫 被动 夏令营 公斤 公里 将军 活泼 马虎 不行 不好意思 不得了 了不起 差不多 差点儿 老百姓 电子 电子版 一再 随便 馒头 石头 木头 骨头 后头 前头 一起 一下 如果 或者 不过 不得不 来得及 来不及 千万 难道 只好 从来 不但 尽管 不管 十分 用来 一切 机会 可能 要求 看中 干脆 密切 亲切 急切 调皮 角色 过分 特地 对称 间接 调节'.split(' ').forEach(function (w) { BNO[w] = 1; });
  var BW = {   /* a character read or meant differently in these words, or a whole word explained by hand */
    '没关系': ['没 “not have” + 关系 “connection” = “it has nothing to do with it”, so “it doesn’t matter”.', '没 «не иметь» + 关系 «связь» = «это ни при чём», то есть «ничего страшного».'],
    '对不起': ['对 “to face” + 不起 “not able to” = “I can’t face you”, so “sorry”.', '对 «стоять лицом к» + 不起 «не в силах» = «не могу смотреть вам в глаза», то есть «извините».'],
    '不客气': ['不 “don’t” + 客气 “be polite, like a guest” = “you’re welcome”.', '不 «не» + 客气 «вести себя как гость, церемониться» = «не за что».'],
    '机场': [['plane', 'самолёт'], ['field', 'поле']],
    '机票': [['plane', 'самолёт'], null], '登机': [null, ['plane', 'самолёт']], '转机': [null, ['plane', 'самолёт']],
    '头发': [null, ['hair', 'волосы']], '理发': [['to tidy', 'приводить в порядок'], ['hair', 'волосы']],
    '手表': [null, ['watch', 'часы']],
    '银行': [null, ['firm', 'фирма']], '银行卡': [null, ['firm', 'фирма'], null],
    '睡觉': [null, ['a sleep', 'сон']],
    '厕所': [['toilet', 'туалет'], ['place', 'место']], '场所': [null, ['place', 'место']],
    '爱好': [null, ['to be fond of', 'увлекаться']], '好客': [['to be fond of', 'любить'], null], '好学': [['to be fond of', 'любить'], null],
    '率先': [['to lead', 'вести'], null], '率领': [['to lead', 'вести'], null], '更新': [['to change', 'менять'], null], '更换': [['to change', 'менять'], null], '处理': [['to deal with', 'разбираться'], null], '处罚': [['to deal with', 'разбираться'], null],
    '行业': [['trade', 'ремесло'], null], '同行': [null, ['trade', 'ремесло']], '中奖': [['to hit', 'попасть'], null], '中毒': [['to be hit by', 'пострадать от'], null],
    '假期': [['holiday', 'выходные'], null], '假日': [['holiday', 'выходные'], null], '节假日': [null, ['holiday', 'выходные'], null], '放假': [null, ['holiday', 'выходные']], '请假': [['to ask for', 'просить'], ['leave', 'отпуск']], '度假': [['to spend', 'проводить'], ['holiday', 'отпуск']],
    '少年': [['young', 'юный'], null], '少儿': [['young', 'юный'], ['child', 'ребёнок']], '背包': [['to carry on the back', 'нести на спине'], null],
    '重新': [['again', 'снова'], null], '重建': [['again', 'снова'], null], '填空': [null, ['blank', 'пустое место']], '空闲': [['free', 'свободный'], null],
    '淹没': [null, ['to sink', 'тонуть']], '灾难': [null, ['calamity', 'беда']], '弯曲': [null, ['bent', 'изогнутый']], '间隔': [['gap', 'промежуток'], null],
    '米饭': [['rice', 'рис'], null], '大米': [null, ['rice', 'рис']], '玉米': [null, ['rice', 'рис']]
  };
  function breakdown(w) {
    var ru = lang === 'ru', h = BW[w]; if (w.length < 2 || BNO[w]) return null;
    if (h && typeof h[0] === 'string') return h[ru ? 1 : 0];
    if (!h && (/[的了着么什怎以为所是而于其当吗呢呀被每之]/.test(w) || [].every.call(w, function (c) { return c === w[0]; }))) return null;
    var end = /子$/.test(w) && !/(孩|王|父|母|男|女|电|儿)子$/.test(w) || /儿$/.test(w) && !/(女|婴|孤|幼)儿$/.test(w);   /* 杯子, 一点儿 */
    var parts = w.split('').map(function (c, j) {
      if (h && h[j]) return c + ' «' + h[j][ru ? 1 : 0] + '»';
      if (end && j === w.length - 1) return c + (ru ? ' (окончание)' : ' (word ending)');
      if (c === '生' && j === w.length - 1 && /(学|医|男|女|考|业|究)生$/.test(w)) return c + (ru ? ' «человек»' : ' «person»');
      var m = BG[c] ? BG[c][ru ? 1 : 0] : String((ru ? RU[c] : WORDS[c] && WORDS[c][2]) || '').split(/[;,]/)[0].trim();
      return m && !/\(|particle|measure word|suffix|prefix|marker|частица|счётн|показатель|приставка|суффикс/.test(m) ? c + ' «' + m + '»' : null;
    });
    if (parts.some(function (x) { return !x; })) return null;
    return parts.join(' + ') + ' = ' + w + ' «' + mean(w) + '»';
  }
  window.zhBreakdown = breakdown;   /* used by tests */
  function bitePlan(P, b) {
    ALLOW = (P.prior || P.pool).concat(P.bites.slice(0, b + 1).reduce(function (a, x) { return a.concat(x.words); }, []));
    try { return bitePlan0(P, b); } finally { ALLOW = null; }
  }
  function bitePlan0(P, b) {
    var B = P.bites[b], W = B.words, out = [], prev = P.bites.slice(0, b).reduce(function (a, x) { return a.concat(x.words); }, []);
    W.forEach(function (w, j) {
      var seen = prev.concat(W.slice(0, j));
      if (!P.rev) out.push({ t: 'new', w: w, hint: breakdown(w) });   /* a review lesson (reviewlessons.js) has no new words */
      if (j % 2 === 0) out.push({ t: 'listen', a: w, o: [w].concat(others(w, 2, P, seen)) });
      else out.push({ t: 'pick', w: w, o: [w].concat(others(w, 2, P, seen)) });
    });
    if (B.tip) out.splice(Math.min(out.length, 4), 0, { t: 'tip', x: B.tip.x, h: B.tip.t, annot: B.tip.annot });
    var mw = W.concat(prev.slice(-Math.max(0, 4 - W.length))); if (mw.length >= 3) out.push(matchOf(shuf(mw.slice()).concat(shuf(prev.slice()), shuf((P.prior || []).slice())), Math.min(5, mw.length)));
    var tw = W.filter(function (w) { return w.length === 1 && tone(py(w)); })[0]; if (tw) out.push({ t: 'tone', w: tw, a: tone(py(tw)) });
    W.forEach(function (w, j) { if (j % 2 === 1) out.push({ t: 'listen', a: w, o: [w].concat(others(w, 2, P, W)) }); else out.push({ t: 'pick', w: w, o: [w].concat(others(w, 2, P, W)) }); });
    B.ex.forEach(function (e, j) { out.push(j % 2 === 0 ? buildEx(e, P) : fillEx(e, P, W)); });
    (B.dl || []).forEach(function (d) { out.push(d); });
    var wc = W.map(function (w) { return w[0]; })[0]; if (wc) out.push({ t: 'write', w: wc });
    return out.filter(Boolean);
  }
  /* matching pairs: never two words with the same meaning on the cards (能, 会 and 可以 are all “can”) */
  function matchOf(ws, k) { var p = uniqW(uniqWords(ws)).slice(0, k); return p.length >= 3 ? { t: 'match', p: p } : null; }
  function buildEx(e, P) {
    var extra = others(e.toks[0], 2, P, []).filter(function (w) { return e.toks.indexOf(w) < 0; });
    return { t: 'build', x: { en: e.en, ru: e.ru }, a: e.toks, o: extra, py: e.py };
  }
  function fillEx(e, P, W) {
    var gap = e.toks.filter(function (t) { return P.words.indexOf(t) >= 0; })[0] || e.toks.filter(function (t) { return WORDS[t] && t.length > 1; })[0];
    if (!gap) return buildEx(e, P);
    return { t: 'fill', toks: e.toks, a: gap, o: [gap].concat(others(gap, 2, P, W).filter(function (w) { return e.toks.indexOf(w) < 0; })), py: e.py, x: { en: e.en, ru: e.ru } };
  }
  var MINCK = 12;
  function checkPlan(P) {
    ALLOW = (P.prior || P.pool).concat(P.words);
    try { return checkPlan0(P); } finally { ALLOW = null; }
  }
  function checkPlan0(P) {
    var W = shuf(P.words.slice()), out = [];
    W.slice(0, 3).forEach(function (w) { out.push({ t: 'listen', a: w, o: [w].concat(others(w, 3, P, P.words)) }); });
    W.slice(3, 6).forEach(function (w) { out.push({ t: 'pick', w: w, o: [w].concat(others(w, 3, P, P.words)) }); });
    if (P.words.length >= 4) out.push(matchOf(shuf(P.words.slice()).concat(shuf((P.prior || []).slice())), Math.min(5, P.words.length)));
    var ex = shuf(P.spare.concat(P.allEx).slice()).slice(0, 4);
    ex.forEach(function (e, j) { out.push(j % 2 === 0 ? buildEx(e, P) : fillEx(e, P, P.words)); });
    W.slice(6, 9).forEach(function (w) { out.push({ t: 'pick', w: w, o: [w].concat(others(w, 3, P, P.words)) }); });
    shuf(P.dls.slice()).slice(0, 2).forEach(function (d) { out.push(d); });
    /* short lessons: fill up to MINCK questions with review of earlier words and sentences */
    if (out.length < MINCK) {
      var rw = shuf(P.pool.filter(function (w) { return P.words.indexOf(w) < 0; })), rx = [];
      for (var j = P.i - 1; j >= 0 && rx.length < 4; j--) rx = rx.concat(lessonPlan(P.n, j).allEx);
      rx = shuf(rx).slice(0, 2);
      rx.forEach(function (e, j) { if (out.length < MINCK) out.push(j % 2 === 0 ? buildEx(e, P) : fillEx(e, P, P.words)); });
      for (var r = 0; out.length < MINCK && r < rw.length; r++) { var w = rw[r]; out.push(r % 2 ? { t: 'listen', a: w, o: [w].concat(others(w, 3, P, P.words)) } : { t: 'pick', w: w, o: [w].concat(others(w, 3, P, P.words)) }); }
    }
    return shuf(out.filter(Boolean));
  }
  /* HSK 1 lesson 1, bite 1: written by hand */
  var BITE1 = [
    { t: 'new', w: '你好', hint: { en: '你 “you” + 好 “good” = “hello”. It is said “ní hǎo” – two third tones in a row make the first one rise.', ru: '你 «ты» + 好 «хороший» = «привет». Произносится «ní hǎo» – два третьих тона подряд, первый становится восходящим.' } },
    { t: 'listen', a: '你好', o: ['你好', '再见', '你'] },
    { t: 'new', w: '谢谢', hint: { en: 'The second 谢 is said lightly, without a tone: xiè-xie.', ru: 'Второй 谢 произносится легко, без тона: xiè-xie.' } },
    { t: 'pick', w: '谢谢', o: ['谢谢', '你好', '再见'] },
    { t: 'new', w: '不客气', hint: { en: 'Literally “don’t be a guest” – the polite reply to 谢谢.', ru: 'Дословно «не будь гостем» – вежливый ответ на 谢谢.' } },
    { t: 'tip', x: { en: 'Someone says 谢谢 (thank you)? Answer 不客气 (bú kèqi) – “you’re welcome”. Never answer 谢谢 with 谢谢!', ru: 'Вам говорят 谢谢 (спасибо)? Отвечайте 不客气 (bú kèqi) – «не за что». Никогда не отвечайте на 谢谢 словом 谢谢!' } },
    { t: 'dialog', l: [['A', '谢谢！'], ['B', null]], a: '不客气', o: ['不客气', '谢谢', '你好'], why: { en: '不客气 is the reply to 谢谢.', ru: '不客气 – ответ на 谢谢.' } },
    { t: 'new', w: '再见', hint: { en: '再 “again” + 见 “see” = “see you again”, goodbye.', ru: '再 «снова» + 见 «видеть» = «увидимся снова», до свидания.' } },
    { t: 'listen', a: '再见', o: ['再见', '谢谢', '不客气'] },
    { t: 'match', p: ['你好', '谢谢', '不客气', '再见'] },
    { t: 'tone', w: '好', a: 3, why: { en: '好 is hǎo – third tone: low, it dips down (said alone, it then rises).', ru: '好 – hǎo, третий тон: низкий, опускается (отдельно – потом поднимается).' } },
    { t: 'build', x: { en: 'Hello!', ru: 'Привет!' }, a: ['你', '好'], o: ['再', '见', '谢'], py: 'Nǐ hǎo!', why: { en: '你 “you” + 好 “good” = 你好, hello.', ru: '你 «ты» + 好 «хороший» = 你好, привет.' } },
    { t: 'dialog', l: [['A', '再见！'], ['B', null]], a: '再见', o: ['再见', '不客气', '你好'], why: { en: 'Answer goodbye with 再见.', ru: 'На прощание отвечают 再见.' } },
    { t: 'write', w: '你' },
    { t: 'build', x: { en: 'Thank you, goodbye!', ru: 'Спасибо, до свидания!' }, a: ['谢谢', '再见'], o: ['你好', '不客气', '好'], py: 'Xièxie, zàijiàn!', why: { en: 'First thank, then say goodbye: 谢谢，再见！', ru: 'Сначала спасибо, потом до свидания: 谢谢，再见！' } }
  ];

  /* ---------- progress ---------- */
  function prog(n, i, P) {
    var k = key(n, i), p = PROG[k], nb = P.bites.length;
    if (!p) return { b: 0, c: 0 };
    if (p.c && p.b != null && p.b < nb) { p.b = nb; p.t = nb + 1; p.d = p.t; sv2(); }   /* checkpoint passed earlier: the lesson is done */
    if (p.b == null) {   /* progress from the old lesson style: carry it over */
      var full = p.t && p.d >= p.t; p.b = full ? nb : Math.min(nb, Math.floor(nb * (p.d || 0) / (p.t || 1))); p.c = full ? 1 : 0;
      p.t = nb + 1; p.d = p.b + p.c; sv2();
    }
    return p;
  }
  function saveProg(n, i, P, b, passed) {
    var k = key(n, i), p = PROG[k] || (PROG[k] = { b: 0, c: 0, d: 0, t: P.bites.length + 1 });
    prog(n, i, P);
    if (b != null) p.b = Math.max(p.b || 0, b);
    if (passed) { p.c = 1; p.b = Math.max(p.b || 0, P.bites.length); }   /* passing the checkpoint finishes the whole lesson */
    p.t = P.bites.length + 1; p.d = Math.min(p.t, (p.b || 0) + (p.c ? 1 : 0)); sv2();
  }

  /* a checkpoint passed before this fix only counted as one step: mark those lessons fully done */
  (function () {
    var ch = false;
    var tb = {}; try { tb = JSON.parse(localStorage.getItem('zh-tests')) || {}; } catch (e) {}
    try { Object.keys(PROG).forEach(function (k) {
      var p = PROG[k]; if (!p || typeof p !== 'object' || !(p.t > 1)) return;
      var ok = p.c || tb[k] >= 0.8;   /* checkpoint (or the old lesson test) passed with 80%+ */
      if (!ok) return;
      if (p.b == null) { if (p.d < p.t) { p.d = p.t; ch = true; } return; }   /* old style: prog() turns it into a full lesson */
      if (!p.c || p.b < p.t - 1 || p.d < p.t) { p.c = 1; p.b = p.t - 1; p.d = p.t; ch = true; }
    }); } catch (e) {}
    if (ch) sv2();
  })();

  /* ---------- the player (full screen) ---------- */
  var W = null, JUST = null, HINT = null;   /* HINT: what the 💡 button does for the current exercise */
  var WANT = null, LOADING = null;
  function play(n, i, b) {   /* character and Russian data first; extra taps while it loads only change what will open */
    WANT = { n: n, i: i, b: b, from: current };
    if (LOADING) return;
    LOADING = mk('div', 'btload'); LOADING.setAttribute('role', 'status'); LOADING.setAttribute('aria-label', 'Loading'); LOADING.appendChild(mk('i')); document.body.appendChild(LOADING);
    ensureDB().then(function () { LOADING.remove(); LOADING = null; if (current === WANT.from) playNow(WANT.n, WANT.i, WANT.b); });
  }
  function playNow(n, i, b) {
    var P = lessonPlan(n, i), isCk = b >= P.bites.length;
    var plan = (n === 1 && i === 0 && b === 0) ? BITE1 : isCk ? checkPlan(P) : bitePlan(P, b);
    if (!PROG[key(n, i)]) saveProg(n, i, P, 0, false);
    var Q = plan.filter(function (x) { return x.t !== 'write' || (window.zhStrokesOK && zhStrokesOK()); }).map(function (x) { return { x: x, retry: false }; });
    var total = Q.filter(function (q) { return q.x.t !== 'new' && q.x.t !== 'tip'; }).length, solved = 0, asked = 0, wrong = 0, first = 0, left = 0, combo = 0, bestCombo = 0, t0 = Date.now(), fixShown = false;
    W = mk('div', 'btwrap'); var head = mk('div', 'bthead'), x = mk('button', 'btx', '×'), bar = mk('div', 'btbar'), fill = mk('i'), cmb = mk('div', 'btcombo'), nb = mk('button', 'btnote', '📝'), hb = mk('button', 'bthint');
    nb.title = t2('bt_notes'); nb.setAttribute('aria-label', t2('bt_notes'));
    bar.appendChild(fill); head.append(x, bar, cmb, hb, nb);
    hb.title = t2('bt_hint'); hb.setAttribute('aria-label', t2('bt_hint'));
    function paintHint() { hb.textContent = '💡 ' + (window.zhShop ? zhShop.count('hint') : 0); }
    paintHint();
    hb.addEventListener('click', function () {
      if (isCk) { say2(t2('bt_hint_ck')); return; }
      if (!HINT) { say2(t2('bt_hint_no')); return; }
      if (!window.zhShop) return;
      if (zhShop.count('hint') < 1) { zhShop.offerHints(paintHint); return; }
      if (HINT()) { zhShop.use('hint'); paintHint(); } else say2(t2('bt_hint_no'));
    }); var body = mk('div', 'btbody'), foot = mk('div', 'btfoot'); W.append(head, body, foot); document.body.appendChild(W);
    /* study time: clicks here count like clicks on the page */
    W.addEventListener('click', function () { try { document.getElementById('page').dispatchEvent(new Event('click')); } catch (e) {} }, true);
    x.addEventListener('click', function () { if (window.zhPanda) zhPanda.askLeave(close); else if (confirm(t2('bt_quit'))) close(); });
    nb.addEventListener('click', openNotes);
    function pr() { fill.style.width = Math.round(100 * solved / Math.max(1, total)) + '%'; cmb.textContent = combo >= 2 ? '⚡ ' + combo + ' ✓' : ''; cmb.title = t2('bt_combo_t'); }
    function next() {
      pr(); body.textContent = ''; foot.className = 'btfoot'; foot.textContent = ''; body.scrollTop = 0;
      if (!Q.length) { end(); return; }
      var q = Q.shift(); window.__zhCurEx = q.x; HINT = null;   /* (for tests) */
      if (q.retry && !fixShown) { fixShown = true; body.appendChild(mk('p', 'btsoon', '🔁 ' + t2('bt_fix'))); }
      R[q.x.t](q.x, body, foot, function (ok, msg, info, skipped) {
        var isQ = q.x.t !== 'new' && q.x.t !== 'tip';
        if (!isQ) { next(); return; }
        if (skipped) { solved++; if (!q.retry) left++; pr(); } else {   /* left: “can't listen now” – not asked, so it does not count in the score */
          asked++;
          if (ok) { solved++; if (!q.retry) first++; combo++; bestCombo = Math.max(bestCombo, combo); }
          else { wrong++; combo = 0; Q.push({ x: q.x, retry: true }); }
          pr(); beep(ok);
        }
        if (skipped && q.x.t === 'write') { next(); return; }   /* this character cannot be drawn here: nothing to show */
        foot.className = 'btfoot ' + (skipped ? 'skip' : ok ? 'ok' : 'bad'); foot.textContent = '';
        var fb = mk('div', 'btfb'); fb.appendChild(mk('b', '', skipped ? t2('bt_cantmsg') : ok ? (combo >= 5 ? '⚡ ' + f(t2('bt_combo'), { n: combo }) : t2(['bt_ok', 'bt_ok2', 'bt_ok3'][asked % 3])) : t2('bt_bad')));
        if (msg) fb.appendChild(mk('div', '', msg)); if (info) fb.appendChild(mk('div', '', info));
        var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', next);
        foot.append(fb, go);
      });
    }
    function end() {
      fill.style.width = '100%'; cmb.textContent = '';
      var secs = Math.round((Date.now() - t0) / 1000), acc = asked ? Math.round(100 * (asked - wrong) / asked) : 100, perfect = !wrong;
      var e = mk('div', 'btend'), got = 0, passed = true;
      if (isCk) {
        var firstQ = total - left, sc = firstQ ? first / firstQ : total ? 0 : 1; passed = sc >= 0.8;
        try { var tb = JSON.parse(localStorage.getItem('zh-tests')) || {}, k = key(n, i); if (!(tb[k] >= sc)) { tb[k] = sc; zhPut('zh-tests', tb); } } catch (x) {}
        if (passed) { saveProg(n, i, P, null, true); try { if (window.zhGoalEvent) zhGoalEvent('bite'); } catch (x) {} }
        if (passed && window.zhPanda) zhPanda.cheer();
        e.append((passed && window.zhPanda && zhPanda.mini()) || mk('div', 'big btpop', passed ? '🏆' : '📚'), mk('h2', '', f(t2('bt_ckdone'), { n: Math.round(sc * 100) })), mk('div', 'bub', passed ? t2('bt_ckpass') : t2('bt_ckfail')));
      } else {
        saveProg(n, i, P, b + 1, false);
        try { if (window.zhGoalEvent) zhGoalEvent('bite'); } catch (x) {}   /* counts for the daily goal "finish N bites" */
        if (window.zhStarAward) got = zhStarAward([['bite:' + n + ':' + i + ':' + b, 10], perfect ? ['bperf:' + n + ':' + i + ':' + b, 5] : null, bestCombo >= 5 ? ['bcombo:' + n + ':' + i + ':' + b, 2] : null]);
        var pm = window.zhPanda && zhPanda.mini(); if (window.zhPanda) zhPanda.cheer();
        e.append(pm || mk('div', 'big btpop', perfect ? '🏆' : '🎉'), mk('h2', '', t2('bt_done')));
        var bonus = got > 0 && window.zhShop && zhShop.bonusFood ? zhShop.bonusFood() : null;   /* sometimes: free food for the panda */
        if (bonus && window.zhPanda) {
          var bc = mk('div', 'btbonus'); bc.innerHTML = '<svg viewBox="-22 -22 44 44">' + zhPanda.food[bonus] + '</svg>';
          bc.appendChild(mk('b', '', '🎁 ' + f(t2('bt_bonus'), { t: zhShop.name(bonus) }))); e.appendChild(bc);
        }
      }
      var st = mk('div', 'btstats');
      [[t2('bt_acc'), acc + '%'], [t2('bt_time'), Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2)], [t2('bt_stars'), '⭐ ' + got]].forEach(function (s) { var d = mk('div'); d.append(mk('small', '', s[0]), mk('b', '', s[1])); st.appendChild(d); });
      e.appendChild(st);
      if (!isCk) {
        var ws = b === 0 && n === 1 && i === 0 ? ['你好', '谢谢', '不客气', '再见'] : P.bites[b].words;
        var ch = mk('div', 'btchips'); ws.forEach(function (w) { var s = mk('span', '', w); s.lang = 'zh'; ch.appendChild(s); });
        e.append(mk('p', 'qt', t2(P.rev ? 'bt_wordsr' : 'bt_words')), ch);
      }
      try { if (window.zhGoalTick) zhGoalTick(); if (window.zhPaintReview) zhPaintReview(); } catch (x) {}
      beep(true); try { window.zhSfx && zhSfx.play('done'); } catch (x) {}
      body.textContent = ''; body.appendChild(e);
      foot.className = 'btfoot'; foot.textContent = ''; var go = mk('button', 'btgo', t2('bt_cont'));
      go.addEventListener('click', function () { if (!isCk) JUST = { n: n, i: i, b: b }; close(); renderTopic(i); window.scrollTo(0, 0); });
      foot.appendChild(go);
    }
    next();
  }
  function close() { if (W) { W.remove(); W = null; } }
  function openNotes() {
    try { window.__zh.openNote(null); var s = document.getElementById('nTitle'); while (s && s.parentNode !== document.body) s = s.parentNode; if (s) s.style.zIndex = '9700'; } catch (e) {}
  }

  /* ---------- exercise types ---------- */
  function checkFoot(foot, enabled, onCheck) { var b = mk('button', 'btgo', t2('bt_checkbtn')); b.disabled = !enabled; b.addEventListener('click', onCheck); foot.appendChild(b); return b; }
  function choice(host, foot, list, zh, cols, right, ansLabel, msgOk, msgBad, done, onCant, keepOrder) {
    var picked = null, btns = [], g = mk('div', 'btopts' + (cols ? ' g3' : ''));
    var chk = checkFoot(foot, false, function () {
      btns.forEach(function (b) { b.disabled = true; }); var ok = picked.v === right;
      picked.b.classList.add(ok ? 'good' : 'badx'); if (!ok) btns.forEach(function (b) { if (b.dataset.v === String(right)) b.classList.add('good'); });
      if (cant) cant.remove(); chk.remove(); done(ok, ok ? msgOk : msgBad);
    });
    (keepOrder ? list.slice() : shuf(list.slice())).forEach(function (v) {
      var b = mk('button', 'btopt' + (zh ? ' zh' : ''), v.l); b.dataset.v = String(v.v); if (zh) b.lang = 'zh';
      b.addEventListener('click', function () { btns.forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); picked = { v: v.v, b: b }; chk.disabled = false; });
      btns.push(b); g.appendChild(b);
    });
    host.appendChild(g);
    /* hint: take away one wrong answer (at least two answers stay) */
    HINT = function () {
      var left = btns.filter(function (b) { return !b.classList.contains('gone') && !b.disabled; });
      var wrong = left.filter(function (b) { return b.dataset.v !== String(right); });
      if (left.length <= 2 || !wrong.length) return false;
      var w = wrong[Math.floor(Math.random() * wrong.length)]; w.classList.add('gone'); w.disabled = true; w.classList.remove('sel');
      if (picked && picked.b === w) { picked = null; chk.disabled = true; }
      return true;
    };
    var cant = null;
    if (onCant) {
      cant = mk('button', 'btcant', t2('bt_cant'));
      cant.addEventListener('click', function () {
        btns.forEach(function (b) { b.disabled = true; if (b.dataset.v === String(right)) b.classList.add('good'); });
        cant.remove(); chk.remove(); onCant();
      });
      host.appendChild(cant);
    }
  }
  var R = {
    new: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '✨ ' + t2('bt_new')));
      var c = mk('div', 'btbig'), z = mk('div', 'z btpop', x.w); z.lang = 'zh'; c.append(z, mk('div', 'p', py(x.w)), mk('div', 'm', mean(x.w)));
      var s = spk(x.w); s.style.marginTop = '14px'; c.appendChild(s); body.appendChild(c);
      if (x.hint) body.appendChild(mk('div', 'bttip', '💡 ' + L(x.hint)));
      setTimeout(function () { say(x.w); }, 250);
      var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', function () { done(true); }); foot.appendChild(go);
    },
    tip: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '💡 ' + (x.h ? L(x.h) : t2('bt_tip'))));
      var d = mk('div', 'bttip'), txt = L(x.x); d.appendChild(tl(lang !== 'ru' && x.annot ? annot(txt) : txt)); body.appendChild(d);
      var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', function () { done(true); }); foot.appendChild(go);
    },
    listen: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_listen'))); var c = mk('div', 'btbig'); c.appendChild(spk(x.a)); body.appendChild(c);
      setTimeout(function () { say(x.a); }, 250);
      choice(body, foot, x.o.map(function (w) { return { v: w, l: w }; }), true, x.o.length <= 3, x.a, x.a, withPy(x.a) + ' – ' + mean(x.a), withPy(x.a) + ' – ' + mean(x.a), done,
        function () { toReview(x.a); done(true, withPy(x.a) + ' – ' + mean(x.a), '', true); });
    },
    pick: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_pickm'))); var c = mk('div', 'btbig'), z = mk('div', 'z', x.w); z.lang = 'zh'; c.append(z, mk('div', 'p', py(x.w)), spk(x.w, true)); body.appendChild(c);
      choice(body, foot, x.o.map(function (w) { return { v: w, l: mean(w) }; }), false, false, x.w, mean(x.w), x.w + ' = ' + mean(x.w), withPy(x.w) + ' = ' + mean(x.w), done);
    },
    dialog: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_dialog'))); var chat = mk('div', 'btchat'), blank = null;
      x.l.forEach(function (ln) {
        var m = mk('div', 'btmsg ' + (ln[0] === 'A' ? 'a' : 'b'));
        if (ln[1]) { m.lang = 'zh'; m.append(document.createTextNode(ln[1])); var w = ln[1].replace(/[！？。，!?]/g, ''); m.appendChild(mk('small', '', py(w))); m.addEventListener('click', function () { say(w); }); }
        else { m.textContent = '?'; blank = m; }
        chat.appendChild(m);
      });
      body.appendChild(chat); setTimeout(function () { say(x.l[0][1].replace(/[！？。，!?]/g, '')); }, 250);
      choice(body, foot, x.o.map(function (w) { return { v: w, l: w }; }), true, false, x.a, x.a, L(x.why), withPy(x.a) + ' – ' + L(x.why), function (ok, msg) { blank.textContent = x.a; blank.lang = 'zh'; blank.style.borderStyle = 'solid'; done(ok, msg); });
    },
    talk: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '💬 ' + t2('bt_dialog'))); var chat = mk('div', 'btchat'), blank = null;
      x.l.forEach(function (ln) {
        var m = mk('div', 'btmsg ' + (ln[0] === 'A' ? 'a' : 'b'));
        if (ln[1]) {
          var z = mk('span', '', ln[1]); z.lang = 'zh'; m.append(z, mk('small', '', ln[2]), mk('small', 'tr', L(ln[3])));
          m.style.cursor = 'pointer'; m.addEventListener('click', function () { say(ln[1]); });
        } else { m.textContent = '?'; blank = m; }
        chat.appendChild(m);
      });
      body.appendChild(chat); setTimeout(function () { say(x.l[0][1]); }, 250);
      var msg = x.a + ' (' + x.apy + ') – ' + L(x.atr) + ' ' + L(x.why);
      choice(body, foot, [x.a].concat(x.o).map(function (w) { return { v: w, l: w }; }), true, false, x.a, x.a, msg, msg, function (ok, m2) {
        blank.textContent = ''; var z = mk('span', '', x.a); z.lang = 'zh'; blank.append(z, mk('small', '', x.apy)); blank.style.borderStyle = 'solid'; say(x.a); done(ok, m2);
      });
    },
    tone: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_tone'))); var c = mk('div', 'btbig'), z = mk('div', 'z', x.w); z.lang = 'zh';
      var bare = py(x.w).normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');   /* only the tone mark goes: nǚ stays nü */
      c.append(z, mk('div', 'p', bare), spk(x.w, true)); body.appendChild(c);
      setTimeout(function () { say(x.w); }, 250);
      var marks = ['ˉ', 'ˊ', 'ˇ', 'ˋ'], why = x.why ? L(x.why) : x.w + ' = ' + py(x.w) + ' · ' + f(t2('bt_tones'), { n: x.a });
      choice(body, foot, [1, 2, 3, 4].map(function (k) { return { v: k, l: marks[k - 1] + '  ' + f(t2('bt_tones'), { n: k }) }; }), false, false, x.a, '', why, why, done,
        function () { toReview(x.w); done(true, withPy(x.w) + ' – ' + mean(x.w), why, true); }, true);
    },
    match: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_match')));
      var g = mk('div', 'btmatch'), cl = mk('div', 'col'), cr = mk('div', 'col'), selL = null, selR = null, left = x.p.length, miss = 0;
      function tryPair() {
        if (!selL || !selR) return;
        var a = selL, b = selR; selL = selR = null;
        if (a.dataset.w === b.dataset.w) { [a, b].forEach(function (e) { e.classList.remove('sel'); e.classList.add('good'); e.disabled = true; setTimeout(function () { e.classList.add('gone'); }, 350); }); say(a.dataset.w); beep(true); if (--left === 0) setTimeout(function () { done(miss === 0, ''); }, 450); }
        else { miss++; beep(false); [a, b].forEach(function (e) { e.classList.remove('sel'); e.classList.add('badx'); setTimeout(function () { e.classList.remove('badx'); }, 400); }); }
      }
      shuf(x.p.slice()).forEach(function (w) { var b = mk('button', 'btopt zh', w); b.lang = 'zh'; b.dataset.w = w; b.addEventListener('click', function () { if (selL) selL.classList.remove('sel'); selL = b; b.classList.add('sel'); tryPair(); }); cl.appendChild(b); });
      shuf(x.p.slice()).forEach(function (w) { var b = mk('button', 'btopt', mean(w)); b.dataset.w = w; b.addEventListener('click', function () { if (selR) selR.classList.remove('sel'); selR = b; b.classList.add('sel'); tryPair(); }); cr.appendChild(b); });
      g.append(cl, cr); body.appendChild(g);
      HINT = function () {
        var a = [].filter.call(cl.children, function (b) { return !b.disabled; })[0]; if (!a) return false;
        var z = [].filter.call(cr.children, function (b) { return !b.disabled && b.dataset.w === a.dataset.w; })[0]; if (!z) return false;
        selL = selR = null; [].forEach.call(g.querySelectorAll('.sel'), function (e) { e.classList.remove('sel'); });
        a.click(); z.click(); return true;
      };
    },
    build: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_build'))); body.appendChild(mk('div', 'bttip', L(x.x)));
      var ans = mk('div', 'btans'), bank = mk('div', 'btbank'), chosen = [];
      body.append(ans, bank);
      var chk = checkFoot(foot, false, function () {
        var g = chosen.map(function (t) { return t.w; }), oks = x.ok || [x.a];
        var ok = oks.some(function (a) { return a.join('') === g.join(''); }) || (typeof validOrders === 'function' && validOrders(x.a).indexOf(g.join(' ')) >= 0);
        [].forEach.call(body.querySelectorAll('.bttile'), function (b) { b.disabled = true; });
        chk.remove(); say(x.a.join(''));
        done(ok, (ok ? '' : x.a.join('') + ' · ') + (x.py || ''), x.why ? L(x.why) : '');
      });
      shuf(x.a.concat(x.o)).forEach(function (w) {
        var t = mk('button', 'bttile', w); t.lang = 'zh'; var rec = { w: w };
        t.addEventListener('click', function () {
          if (t.classList.contains('used')) return; t.classList.add('used'); chosen.push(rec);
          var c = mk('button', 'bttile', w); c.lang = 'zh'; ans.appendChild(c); say(w);
          c.addEventListener('click', function () { c.remove(); t.classList.remove('used'); chosen.splice(chosen.indexOf(rec), 1); chk.disabled = !chosen.length; });
          chk.disabled = false;
        });
        bank.appendChild(t);
      });
      /* hint: put the next right word in place (first taking back any wrong words) */
      HINT = function () {
        var want = x.a, i = 0; while (i < chosen.length && chosen[i].w === want[i]) i++;
        while (chosen.length > i && ans.lastChild) ans.lastChild.click();
        if (chosen.length >= want.length) return false;
        var t = [].filter.call(bank.children, function (b) { return !b.classList.contains('used') && b.textContent === want[chosen.length]; })[0];
        if (!t) return false; t.click(); return true;
      };
    },
    fill: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_fill')));
      var s = mk('div', 'btsent'); s.lang = 'zh'; s.textContent = x.toks.map(function (t) { return t === x.a ? '＿＿' : t; }).join('');
      body.append(s, mk('div', 'bttip', L(x.x)));
      choice(body, foot, x.o.map(function (w) { return { v: w, l: w }; }), true, true, x.a, x.a, x.toks.join('') + ' · ' + x.py, withPy(x.a) + ' – ' + mean(x.a) + ' · ' + x.toks.join(''), done);
    },
    write: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '✍️ ' + t2('bt_write')));
      var host = mk('div'); body.appendChild(host);
      if (!window.zhWritePad || (window.zhStrokesOK && !zhStrokesOK())) { done(true, '', '', true); return; }
      zhWritePad(host, x.w, function (miss) { if (miss === null) done(true, '', '', true); else done(true, miss ? '' : '✍️ ' + t2('bt_ok2')); });
    }
  };

  /* ---------- the lesson screen: a path of bites ---------- */
  var css = document.createElement('style');
  css.textContent =
    /* the path sits on its own painted landscape card (pathart.js), so the app background does not show through */
    '.lnpath{position:relative;margin:12px auto 6px;max-width:420px;padding:' + ((window.zhPathArt && zhPathArt.TOP) || 150) + 'px 0 30px;border-radius:28px;overflow:hidden;background:#bddb9f;border:1px solid color-mix(in srgb,#5f8a46 35%,var(--line));box-shadow:0 18px 34px -22px rgba(40,60,30,.6),inset 0 0 0 4px rgba(255,255,255,.35)}' +
    '.lnpath svg.lnbg{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}' +
    '.lnpath svg.ln{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:1}' +
    '.lnpath svg.ln path{fill:none;stroke-linecap:round}.lnpath svg.ln .edge{stroke:#b9a273;stroke-width:30;opacity:.55}.lnpath svg.ln .dirt{stroke:#ead9b2;stroke-width:24}' +
    '.lnpath svg.ln .line{stroke:#cdb88a;stroke-width:6;stroke-dasharray:2 14}.lnpath svg.ln .line.on{stroke:var(--seal);stroke-width:9;stroke-dasharray:none}' +
    '.lndeco{position:absolute;top:50%;width:140px;height:140px;margin-top:-80px;z-index:1;transition:filter .8s,opacity .8s;pointer-events:none}.lndeco.l{left:0}.lndeco.r{right:0}.lndeco svg{width:100%;height:100%;overflow:visible}' +
    '.lndeco.dim{filter:saturate(.25) brightness(1.1);opacity:.78}.lnpath .btst.off{opacity:1;background:#f4efe3;color:#a89c84;border-color:#d8cdb4;box-shadow:0 5px 0 #c9bc9f}.lndeco.bloom{animation:lnarrive .8s cubic-bezier(.3,1.6,.5,1)}' +
    '.lnrow{position:relative;height:118px;display:flex;align-items:center}.lnrow .btst{position:absolute;left:50%;margin-left:-43px;z-index:2}' +
    '.lnpetal{animation:lnpetal 4s ease-in-out infinite}.lnglow{animation:lnglow 2.6s ease-in-out infinite}.lnkoi{transform-box:fill-box;transform-origin:50% 50%;animation:lnkoi 5s ease-in-out infinite}' +
    '.lnswing{transform-box:fill-box;transform-origin:50% 0;animation:lnswing 3.2s ease-in-out infinite}.lnfall{animation:lnfall .9s linear infinite}.lncloud{animation:lncloud 26s ease-in-out infinite alternate}.lncloud.c2{animation-duration:38s}' +
    '@keyframes lnpetal{0%{transform:translate(0,-10px);opacity:0}30%{opacity:1}100%{transform:translate(-8px,10px);opacity:0}}@keyframes lnglow{0%,100%{opacity:.75}50%{opacity:1}}' +
    '@keyframes lnkoi{0%,100%{transform:translateX(0)}50%{transform:translateX(8px)}}@keyframes lnswing{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}' +
    '@keyframes lnfall{to{stroke-dashoffset:-14}}@keyframes lncloud{from{transform:translateX(-16px)}to{transform:translateX(26px)}}' +
    '@media (prefers-reduced-motion:reduce){.lnpetal,.lnglow,.lnkoi,.lnswing,.lnfall,.lncloud{animation:none}}' +
    '.btst{width:86px;height:86px;border-radius:50%;border:3px solid var(--line);background:var(--surface);display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;color:var(--muted);cursor:pointer;box-shadow:0 5px 0 var(--line);z-index:1}' +
    '.btst b{font-family:var(--serif);font-size:24px;line-height:1}.btst small{font-size:11px;margin-top:3px}' +
    '.btst.on{border-color:var(--seal);color:var(--seal);box-shadow:0 5px 0 color-mix(in srgb,var(--seal) 60%,black);animation:lnpulse 1.8s ease-in-out infinite}.btst.done{background:var(--seal);color:#fff;border-color:var(--seal);box-shadow:0 5px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.btst.off{opacity:.55;cursor:default}.btst.ck b{font-size:30px}' +
    '@keyframes lnpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}@keyframes lnarrive{0%{transform:scale(.4)}60%{transform:scale(1.25)}100%{transform:scale(1)}}.btst.arrive{animation:lnarrive .6s cubic-bezier(.3,1.6,.5,1)}' +
    '.lnhead{display:flex;justify-content:space-between;color:var(--muted);font-size:14px;margin:4px 2px 0}' +
    '.lnhd{display:flex;align-items:center;gap:14px;padding:14px 18px}.lnhd .ic{font-size:34px;line-height:1;flex:none}.lnhd .mid{flex:1;min-width:0}.lnhd .tx{font-size:14px;font-weight:600;color:var(--muted);margin-bottom:8px}' +
    '.lnhd .lnbar{height:10px;border-radius:5px;background:var(--line);overflow:hidden}.lnhd .lnbar i{display:block;height:100%;border-radius:5px;background:var(--seal)}.lnhd .pc{font-size:20px;color:var(--seal);flex:none}' +
    /* fog over the part of the path not reached yet: the scenery is faded and misty, the bite circles stay on top */
    '.lnfog{position:absolute;left:0;right:0;bottom:0;z-index:1;pointer-events:none;transition:top 1.4s cubic-bezier(.4,0,.2,1);' +
    'background:linear-gradient(180deg,rgba(246,243,236,0) 0,rgba(244,241,234,.72) 70px,rgba(240,238,232,.82) 100%);-webkit-backdrop-filter:grayscale(.9) blur(1.5px);backdrop-filter:grayscale(.9) blur(1.5px);' +
    '-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 60px);mask-image:linear-gradient(180deg,transparent 0,#000 60px)}' +
    '.lnfog svg{position:absolute;left:-10%;width:120%;height:70px;top:6px;animation:lnfogd 14s ease-in-out infinite alternate}.lnfog svg.b{top:46%;opacity:.6;animation-duration:20s;animation-direction:alternate-reverse}' +
    '.lnfog.gone{opacity:0;transition:top 1.4s cubic-bezier(.4,0,.2,1),opacity 1s .9s}' +
    '@keyframes lnfogd{from{transform:translateX(-6%)}to{transform:translateX(6%)}}' +
    '.btload{position:fixed;left:50%;top:50%;margin:-32px 0 0 -32px;width:64px;height:64px;border-radius:50%;background:var(--surface);border:1px solid var(--line);box-shadow:0 8px 24px rgba(0,0,0,.18);z-index:9500;display:flex;align-items:center;justify-content:center;pointer-events:none}' +
    '.btload i{width:30px;height:30px;border-radius:50%;border:4px solid var(--line);border-top-color:#C2362F;animation:btspin .8s linear infinite}@keyframes btspin{to{transform:rotate(360deg)}}' +
    '.btwrap{position:fixed;inset:0;z-index:9000;background:var(--bg);display:flex;flex-direction:column}' +
    '.bthead{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 8px}' +
    '.bthint{height:38px;padding:0 10px;border-radius:19px;border:1px solid var(--line);background:var(--surface);font:inherit;font-size:15px;font-weight:700;color:var(--ink);cursor:pointer;flex:none;white-space:nowrap}.btx,.btnote{width:38px;height:38px;border-radius:50%;border:0;background:none;font-size:26px;line-height:1;color:var(--muted);cursor:pointer;flex:none}.btnote{font-size:21px;border:1px solid var(--line);background:var(--surface)}' +
    '.btbar{flex:1;height:14px;border-radius:7px;background:var(--line);overflow:hidden}.btbar i{display:block;height:100%;width:0;border-radius:7px;background:var(--seal);transition:width .35s}' +
    '.btcombo{font-weight:800;color:#2F9A5C;font-size:14px;min-width:40px;text-align:right;white-space:nowrap}' +
    '.btbody{flex:1;overflow-y:auto;padding:8px 20px 20px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}' +
    '.btq{font-size:20px;font-weight:700;margin:10px 0 16px}.btsoon{font-size:13px;color:var(--muted);text-align:center}' +
    '.btbig{text-align:center;margin:18px 0}.btbig .z{font-family:var(--serif);font-size:60px;font-weight:700;line-height:1.1;word-break:break-all}.btbig .p{font-size:20px;color:var(--muted);margin-top:6px}.btbig .m{font-size:19px;margin-top:6px}' +
    '.btsp{width:64px;height:64px;border-radius:18px;border:0;background:var(--seal);color:#fff;font-size:28px;cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--seal) 60%,black)}.btsp.sm{width:44px;height:44px;font-size:20px;border-radius:12px;margin-top:8px}' +
    '.btopts{display:grid;gap:10px}.btopts.g3{grid-template-columns:repeat(3,1fr)}' +
    '.btopt{padding:15px 10px;font:inherit;font-size:17px;border-radius:16px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--line);text-align:center;overflow-wrap:anywhere}' +
    '.btopt.zh{font-family:var(--serif);font-size:24px;font-weight:700}.btopt.sel{border-color:var(--seal);box-shadow:0 3px 0 var(--seal);background:color-mix(in srgb,var(--seal) 8%,var(--surface))}' +
    '.btopt.good{border-color:#3c9a5f;background:#e7f5ec;color:#1d5e36;box-shadow:0 3px 0 #3c9a5f}.btopt.badx{border-color:#d9534f;background:#fbeaea;color:#8a1f1c;box-shadow:0 3px 0 #d9534f;animation:btsh .3s}' +
    '.btopt:disabled{cursor:default}.btopt.gone{opacity:.25}.btcant{display:block;margin:16px auto 0;background:none;border:0;color:var(--muted);font:inherit;font-size:15px;text-decoration:underline;cursor:pointer;padding:8px}' +
    '.btmatch{display:grid;grid-template-columns:1fr 1fr;gap:10px}.btmatch .col{display:grid;gap:10px;align-content:start}' +
    '.bttip{background:var(--surface);border:1px solid var(--line);border-left:5px solid var(--seal);border-radius:14px;padding:16px 18px;font-size:17px;line-height:1.5;margin-top:10px}' +
    '.btsent{font-family:var(--serif);font-size:26px;text-align:center;margin:14px 0 4px;line-height:1.5}' +
    '.btchat{display:flex;flex-direction:column;gap:10px;margin:8px 0 18px}.btmsg{max-width:78%;padding:12px 16px;border-radius:18px;font-size:22px;font-family:var(--serif)}' +
    '.btmsg.a{align-self:flex-start;background:var(--surface);border:1px solid var(--line);border-bottom-left-radius:4px}.btmsg.b{align-self:flex-end;background:color-mix(in srgb,var(--seal) 12%,var(--surface));border:2px dashed var(--seal);border-bottom-right-radius:4px;min-width:90px;text-align:center}' +
    '.btmsg small{display:block;font-family:var(--sans);font-size:13px;color:var(--muted)}.btmsg small.tr{font-style:italic;margin-top:2px}' +
    '.btans{min-height:60px;border-bottom:2px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;padding:6px 0 10px;margin:14px 0 16px}.btbank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}' +
    '.bttile{padding:10px 14px;font-family:var(--serif);font-size:22px;font-weight:700;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--line)}.bttile.used{visibility:hidden}' +
    '.btfoot{padding:14px 20px calc(env(safe-area-inset-bottom,0px) + 16px);border-top:1px solid var(--line);background:var(--bg)}.btfoot.ok{background:#e7f5ec;border-color:#bfe3cb}.btfoot.bad{background:#fbeaea;border-color:#f0c4c3}.btfoot.skip{background:color-mix(in srgb,var(--ink) 6%,var(--bg))}' +
    '.btfb{max-width:560px;margin:0 auto 10px;font-size:16px}.btfb b{display:block;font-size:18px;margin-bottom:4px}.btfoot.ok .btfb b{color:#1d5e36}.btfoot.bad .btfb b{color:#8a1f1c}' +
    '.btgo{display:block;width:100%;max-width:560px;margin:0 auto;padding:15px;font:inherit;font-size:17px;font-weight:700;border:0;border-radius:16px;background:var(--seal);color:#fff;cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.btgo:disabled{background:var(--line);color:var(--muted);box-shadow:none;cursor:default}.btfoot.ok .btgo{background:#3c9a5f;box-shadow:0 4px 0 #2a6d43}.btfoot.bad .btgo{background:#d9534f;box-shadow:0 4px 0 #a33a37}' +
    '.btbonus{display:inline-flex;align-items:center;gap:10px;margin:0 auto 6px;padding:8px 16px 8px 10px;border-radius:999px;background:color-mix(in srgb,var(--seal) 10%,var(--surface));border:1px solid var(--line);animation:pdpop .4s cubic-bezier(.3,1.6,.5,1)}.btbonus svg{width:38px;height:38px}.btbonus b{font-size:15px}' +
    '.btend{text-align:center;padding-top:16px}.btend .big{font-size:60px}.btend h2{margin:8px 0 16px}.btstats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 16px}' +
    '.btstats div{border:2px solid var(--line);border-radius:14px;padding:10px 4px}.btstats small{display:block;color:var(--muted);font-size:12px}.btstats b{font-size:20px}' +
    '.btchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:18px}.btchips span{font-family:var(--serif);font-size:20px;padding:6px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--line)}' +
    '.btsheet{position:fixed;inset:0;z-index:9500;background:var(--bg);overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 16px) 20px 40px}.btsheet .in{max-width:560px;margin:0 auto}' +
    '@keyframes btsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '@keyframes btpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}.btpop{animation:btpop .35s cubic-bezier(.3,1.6,.5,1)}';
  document.head.appendChild(css);

  /* scenery beside the path (free, pathart.js): misty until you pass it, then it lights up */
  function decoSvg(name, flip) { var A = window.zhPathArt; if (!A || !A.ART[name]) return ''; return '<svg viewBox="0 0 120 120" aria-hidden="true"' + (flip ? ' style="transform:scaleX(-1)"' : '') + '>' + A.ART[name] + '</svg>'; }
  /* every lesson gets its own mix and order of landmarks (a shuffle that is always the same for the same lesson) */
  function sceneOrder(n, i) {
    var A = window.zhPathArt, L = A ? A.ORDER.slice() : [], r = n * 1013 + i * 389 + 17;
    for (var k = L.length - 1; k > 0; k--) { r = (r * 9301 + 49297) % 233280; var j = Math.floor(r / 233280 * (k + 1)), t = L[k]; L[k] = L[j]; L[j] = t; }
    return L;
  }
  function lessonScreen(i) {
    var n = curLv, P = lessonPlan(n, i), p = prog(n, i, P), nb = P.bites.length, T = TOPS[n][i], ru = lang === 'ru';
    var host = window.topicEl; host.textContent = '';
    /* a compact header: icon, words and bites, progress (the lesson's explanation is in "Read more") */
    var pc = Math.round(100 * (p.d || 0) / (nb + 1)), c = mk('div', 'tcard lnhd'), mid = mk('div', 'mid'), bar = mk('div', 'lnbar'), fill = mk('i');
    fill.style.width = pc + '%'; bar.appendChild(fill);
    mid.append(mk('div', 'tx', f(t2('ln_words'), { n: P.words.length, b: nb })), bar);
    c.append(mk('span', 'ic', '📘'), mid, mk('b', 'pc', pc + '%'));
    host.appendChild(c);
    /* the path */
    var path = mk('div', 'lnpath'), rows = [], doneB = p.b || 0, ckDone = !!p.c, anim = JUST && JUST.n === n && JUST.i === i ? JUST.b : -1; JUST = null;
    if (anim !== doneB - 1) anim = -1;   /* replayed an older bite: nothing to animate, the path and fog stay as they are */
    if (window.zhPathArt) path.insertAdjacentHTML('afterbegin', zhPathArt.DEFS);   /* shared colours for the scenery */
    var SHAPES = [[0, 60, 0, -60], [-50, 0, 50, 70, 50, 0, -50, -70], [-62, 62], [0, 40, 70, 40, 0, -40, -70, -40], [-70, -35, 0, 35, 70, 35, 0, -35], [0, -60, 0, 60], [55, 0, -55, -55, 0, 55], [-30, 30, 70, 30, -30, -70]];
    var xs = SHAPES[(n * 7 + i * 3) % SHAPES.length], decos = [], order = sceneOrder(n, i);
    for (var b = 0; b <= nb; b++) (function (b) {
      var isCk = b === nb, done = isCk ? ckDone : b < doneB, on = !done && (isCk ? doneB >= nb : b === doneB);
      var row = mk('div', 'lnrow'), st = mk('button', 'btst' + (done ? ' done' : on ? ' on' : ' off') + (isCk ? ' ck' : ''));
      st.style.marginLeft = (xs[b % xs.length] - 43) + 'px';   /* zigzag (margin, so the pulse/arrive animations can use transform) */
      var w0 = isCk ? '🏁' : P.bites[b].words[0] || '?', big = mk('b', '', w0.length > 2 ? w0.slice(0, 2) : w0); big.lang = 'zh';
      st.append(big, mk('small', '', isCk ? t2('ln_check') : f(t2('ln_bite'), { n: b + 1 })));
      st.addEventListener('click', function () { if (done || on || isAdm()) play(n, i, b); else say2(t2('ln_locked')); });
      if (anim >= 0 && b === anim + 1) { st.classList.remove('on'); st.classList.add('off'); }
      var dx = xs[b % xs.length], side = dx > 20 ? 'l' : dx < -20 ? 'r' : (b % 2 ? 'l' : 'r');
      var dc = mk('div', 'lndeco ' + side + ((done || (isCk && ckDone)) && b !== anim ? '' : ' dim')); dc.innerHTML = decoSvg(order[b % order.length], (n + i + b) % 3 === 1);
      row.append(dc, st); path.appendChild(row); rows.push(st); decos.push(dc);
    })(b);
    host.appendChild(path);
    /* connectors between the stamps (drawn after layout) */
    setTimeout(function () {
      var pr = path.getBoundingClientRect(), NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ln');
      svg.setAttribute('viewBox', '0 0 ' + pr.width + ' ' + pr.height); path.insertBefore(svg, path.firstChild);
      if (window.zhPathArt) path.insertAdjacentHTML('afterbegin', zhPathArt.background(Math.round(pr.width), Math.round(pr.height), n * 131 + i * 17 + 7));
      var gE = document.createElementNS(NS, 'g'), gD = document.createElementNS(NS, 'g'), gL = document.createElementNS(NS, 'g'); svg.append(gE, gD, gL);   /* trail edge, dirt trail, line on top */
      /* the fog starts just below the bite you are on. Right after finishing the newest bite it starts at that bite and
         rolls back to the next one; after replaying an older bite it simply stays where it is (it never moves up) */
      /* measured against the path's position now: the page scrolls to the next bite while the fog moves, and a stale
         position made the fog land higher than it started (it looked like it was rising) */
      function fogTop(b) { var r = rows[Math.min(b, rows.length - 1)].getBoundingClientRect(), q = path.getBoundingClientRect(); return r.top + r.height / 2 - q.top + 62; }
      var allDone = doneB >= nb && ckDone;
      if (!allDone) {   /* everything done (checkpoint passed): no fog, even after replaying a bite */
        var fog = mk('div', 'lnfog'), puff = '<svg viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true"><g fill="#fbf9f4"><ellipse cx="40" cy="44" rx="60" ry="24"/><ellipse cx="120" cy="34" rx="70" ry="30"/><ellipse cx="210" cy="42" rx="64" ry="26"/><ellipse cx="300" cy="32" rx="72" ry="30"/><ellipse cx="380" cy="44" rx="56" ry="24"/></g></svg>';
        fog.innerHTML = puff + puff.replace('<svg ', '<svg class="b" ');
        var rolls = anim >= 0;
        fog.style.top = fogTop(rolls ? anim : doneB) + 'px'; path.appendChild(fog);
        if (rolls) setTimeout(function () { if (allDone) fog.classList.add('gone'); fog.style.top = (allDone ? pr.height : fogTop(doneB)) + 'px'; }, 1300);
      }
      for (var k = 0; k < rows.length - 1; k++) {
        var a = rows[k].getBoundingClientRect(), z = rows[k + 1].getBoundingClientRect();
        var x1 = a.left + a.width / 2 - pr.left, y1 = a.top + a.height / 2 - pr.top, x2 = z.left + z.width / 2 - pr.left, y2 = z.top + z.height / 2 - pr.top;
        var pth = document.createElementNS(NS, 'path'); pth.setAttribute('d', 'M' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + (y1 + 50) + ', ' + x2 + ' ' + (y2 - 50) + ', ' + x2 + ' ' + y2);
        var lit = k < doneB; pth.setAttribute('class', 'line' + (lit ? ' on' : ''));
        var e1 = pth.cloneNode(); e1.setAttribute('class', 'edge'); gE.appendChild(e1); var e2 = pth.cloneNode(); e2.setAttribute('class', 'dirt'); gD.appendChild(e2); gL.appendChild(pth);
        if (k === anim) {   /* just finished this bite: draw the path to the next stamp */
          var Lh = pth.getTotalLength(); pth.style.strokeDasharray = Lh; pth.style.strokeDashoffset = Lh;
          (function (pth, nextSt, next) {
            rows[k].scrollIntoView({ block: 'center', behavior: 'smooth' });
            var an = pth.animate([{ strokeDashoffset: Lh }, { strokeDashoffset: 0 }], { duration: 900, delay: 400, easing: 'ease-in-out', fill: 'forwards' });
            an.onfinish = function () { nextSt.classList.remove('off'); nextSt.classList.add(next.done ? 'done' : 'on', 'arrive'); };
            (function (dk) { if (dk && dk.classList.contains('dim')) setTimeout(function () { dk.classList.remove('dim'); dk.classList.add('bloom'); }, 1300); })(decos[k]);
          })(pth, rows[k + 1], { done: false });
        }
      }
    }, 60);
    /* buttons */
    var all = doneB >= nb && ckDone, gb = mk('button', 'start', all ? t2('ln_again') : doneB >= nb ? t2('ln_gock') : f(t2('ln_go'), { n: doneB + 1 }));
    gb.addEventListener('click', function () { play(n, i, all ? Math.floor(Math.random() * nb) : Math.min(doneB, nb)); });
    var more = mk('button', 'start', t2('ln_more')); more.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)';
    more.addEventListener('click', function () { readMore(n, i); });
    if (all) host.appendChild(mk('div', 'bub', t2('ln_done')));
    host.append(gb, more);
    try { ruFill(host); } catch (e) {}
  }
  /* "Read more": the full explanations of the lesson (EN or RU) */
  function readMore(n, i) {
    var keep = curLv; curLv = n;
    var sh = mk('div', 'btsheet'), inn = mk('div', 'in'), x = mk('button', 'btx', '×'); x.style.float = 'right';
    x.addEventListener('click', function () { sh.remove(); }); inn.append(x, mk('h2', '', t2('ln_more_ttl')));
    var ruL = n > 1 && lang === 'ru' ? ((RULS[n] || [])[i] || []) : null;
    (deepOf(i) || []).forEach(function (S, si) {
      var R2 = ruL && ruL[si], card = mk('div', 'tcard'), h = mk('h3', 'sec');
      h.appendChild(R2 ? document.createTextNode(R2[0]) : tl(annot(S[0]))); card.append(mk('span', 'tem', '💡'), h);
      if (R2) sentChunks(R2[1]).forEach(function (p) { card.appendChild(mk('div', 'bub', p)); });
      else sentChunks(S[1]).forEach(function (p) { var b = mk('div', 'bub'); b.appendChild(tl(annot(p))); card.appendChild(b); });
      (S[2] || []).slice(0, 4).forEach(function (e, ei) {
        var a = e.split('|'), row = mk('div', 'bub'), z = mk('div', 'exz', a[0].split(' ').map(function (t) { return t.split(':')[0]; }).join('')); z.lang = 'zh';
        z.style.cursor = 'pointer'; z.addEventListener('click', function () { say(z.textContent); });
        var m = lang === 'ru' ? (a[3] || (R2 && R2[2] && R2[2][ei]) || (window.RUC || {})[a[2]] || a[2]) : a[2];
        row.append(z, mk('div', 'py', a[1]), mk('div', 'mean', m)); card.appendChild(row);
      });
      inn.appendChild(card);
    });
    curLv = keep; sh.appendChild(inn); document.body.appendChild(sh);
    try { ruFill(sh); } catch (e) {}
  }

  /* the old lesson screen is replaced by the bite path */
  renderTopic = function (i) { lessonScreen(i); };
  /* a word the lessons teach that is not in the HSK lists (你好): its pinyin and meaning, for Smart review */
  window.zhOwnWord = function (w) { return OWN[w] && !WORDS[w] ? { p: py(w), m: mean(w) } : null; };
  window.zhLessonPlan = lessonPlan;   /* used by tests */
  window.zhBitePlan = bitePlan;
  window.zhPlayBite = play;
  window.zhCheckPlan = checkPlan;
  window.__zhJust = function (o) { JUST = o; };   /* (for tests) pretend a bite was just finished */
})();
