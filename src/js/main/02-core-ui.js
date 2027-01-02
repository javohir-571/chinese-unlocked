  var ORDER = '一 二 三 四 五 六 七 八 九 十 你 我 他 她 好 我们 谢谢 再见 请 不客气 对不起 没关系 喂 是 不 有 没有 在 的 了 吗 呢 很 太 都 和 这 那 哪 哪儿 什么 谁 几 多 多少 怎么 怎么样 人 爸爸 妈妈 儿子 女儿 朋友 同学 名字 老师 学生 先生 小姐 医生 来 去 看 听 说 吃 喝 买 做 坐 写 读 叫 想 爱 会 能 住 回 开 喜欢 睡觉 认识 看见 工作 学习 打电话 下雨 大 小 少 冷 热 高兴 漂亮 今天 明天 昨天 现在 年 月 号 点 分钟 星期 上午 中午 下午 时候 岁 天气 水 茶 菜 米饭 水果 苹果 上 下 里 前面 后面 家 学校 医院 商店 饭店 中国 北京 汉语 书 字 狗 猫 钱 杯子 桌子 椅子 衣服 东西 电脑 电视 电影 飞机 出租车 个 本 块 些 一点儿'.split(' ');
  function renderList() {
    if (list.children.length) return;
    var byWord = {};
    HSK1.split('\n').forEach(function (l) { byWord[l.split('|')[0]] = l; });
    var singles = ORDER.filter(function (w) { return w.length === 1; });
    var multis = ORDER.filter(function (w) { return w.length > 1; });
    (curLv === 1 ? singles.concat(multis).filter(function (w) { return byWord[w] && (LVW[1] || []).indexOf(w) >= 0; }).map(function (w) { return byWord[w]; }).concat((LVW[1] || []).filter(function (w) { return ORDER.indexOf(w) < 0; }).map(function (w) { return WORDS[w].slice(0, 3).join('|'); })) : (LVW[curLv] || []).map(function (w) { return WORDS[w].slice(0, 3).join('|'); })).forEach(function (line, i) {
      var p = line.split('|');
      var li = document.createElement('li'); li.className = 'row';
      var n = document.createElement('span'); n.className = 'no'; n.textContent = i + 1;
      var h = document.createElement('span'); h.className = 'hz'; h.lang = 'zh'; h.textContent = p[0];
      var t = document.createElement('span');
      var py = document.createElement('span'); py.className = 'py'; py.textContent = p[1];
      var m = document.createElement('span'); m.className = 'mean'; m.textContent = (lang === 'ru' && RU[p[0]]) || p[2];
      var c = document.createElement('button'); c.className = 'chk'; c.setAttribute('aria-label', 'Mark as learned');
      var w = p[0];
      function paint() { c.setAttribute('aria-pressed', String((learned[curLv] || []).indexOf(w) >= 0)); }
      paint();
      c.addEventListener('click', function () { toggleWord(w); paint(); paintNote(); });
      h.addEventListener('click', function () { openHz(w); });
      t.addEventListener('click', function () { openHz(w); });
      t.append(py, m); li.append(n, h, t, c); list.appendChild(li);
    });
  }
  function show(view) {
    var mlv = /^hsk(\d)$/.exec(view || '');
    if (mlv && TOPS[+mlv[1]]) { curLv = +mlv[1]; TOPICS = TOPS[curLv]; }
    welcome.hidden = true;
    var isMenu = !view;
    menu.hidden = !isMenu;
    page.hidden = isMenu;
    current = view;
    bar.hidden = false;
    if (isMenu || view === 'levels') paintLevels();
    tabMenu.classList.toggle('on', view !== 'profile' && view !== 'settings');
    tabSettings.classList.toggle('on', view === 'settings');
    tabProfile.classList.toggle('on', view === 'profile');
    if (!isMenu) {
      var isHsk = view.indexOf('hsk') === 0;
      var tv = view.split(':')[0];
      document.getElementById('title').textContent = pageTitle(view);
      document.getElementById('note').textContent = isHsk && !TOPS[+view.slice(3)] ? tr('soon') : '';
      levels.hidden = true;
      list.hidden = view !== 'vocab';
      hub.hidden = !(isHsk && TOPS[+view.slice(3)]);
      lessonsEl.hidden = view !== 'lessons';
      topicEl.hidden = tv !== 'topic';
      transEl.hidden = view !== 'translator';
      searchEl.hidden = view !== 'search';
      hzEl.hidden = tv !== 'hz';
      testEl.hidden = tv !== 'test';
      cardsEl.hidden = view !== 'cards';
      fcBtn.hidden = view !== 'vocab';
      lvs.hidden = view !== 'levels';
      back.textContent = tr(view === 'search' || view === 'levels' || view === 'translator' ? 'back' : isHsk ? 'backLv' : view === 'cards' ? 'backV' : tv === 'topic' ? 'backL' : tv === 'hz' ? 'backB' : tv === 'test' ? 'backT' : 'backH').replace('HSK 1', 'HSK ' + curLv);
      if (view === 'vocab') { list.textContent = ''; renderList(); paintNote(); }
      if (isHsk && TOPS[+view.slice(3)]) renderHub();
      if (view === 'lessons') renderLessons();
      if (tv === 'topic') renderTopic(+view.split(':')[1]);
      if (view === 'translator') trIn.placeholder = tr('trph');
      if (view === 'search') { qIn.placeholder = tr('qph'); renderSearch(); }
      if (view === 'settings') paintVoice();
      if (tv === 'hz') renderHz(view.slice(3));
      if (tv === 'test') startTest(+view.split(':')[1]);
      if (view === 'cards') renderCard();
      profile.hidden = view !== 'profile';
      document.getElementById('settings').hidden = view !== 'settings';
      back.hidden = view === 'profile' || view === 'settings';
      if (view === 'profile') fillProfile();
    }
    window.scrollTo(0, 0);
  }
  document.querySelectorAll('.item').forEach(function (b) {
    b.addEventListener('click', function () { show(b.dataset.view); });
  });
  back.addEventListener('click', function () {
    var tv = (current || '').split(':')[0];
    if (tv === 'hz') { hzBack(); return; }
    show(tv === 'test' ? 'topic:' + current.split(':')[1] : tv === 'cards' ? 'vocab' : tv === 'topic' ? 'lessons' : (tv === 'lessons' || tv === 'vocab') ? 'hsk' + curLv : tv.indexOf('hsk') === 0 ? 'levels' : null);
  });

  var TOPS = {}, LVW = {}, curLv = 1;
  function tbk(i) { return curLv > 1 ? curLv + ':' + i : i; }
  var KEY = 'zh-profile';
  var welcome = document.getElementById('welcome');
  var nm = document.getElementById('nm');
  var start = document.getElementById('start');
  var goalBtns = document.querySelectorAll('.goal');
  var level = null;
  var bar = document.getElementById('bar');
  var tabMenu = document.getElementById('tabMenu');
  var tabProfile = document.getElementById('tabProfile');
  var profile = document.getElementById('profile');
  function loadProfile() {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; }
  }
  function saveProfile(p) {
    zhPut(KEY, p);
  }
  function setLevel(g) {
    level = g;
    goalBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.level === g)); });
    check();
  }
  function check() { start.disabled = !(nm.value.trim() && level); }
  function showWelcome(p) {
    menu.hidden = true; page.hidden = true; welcome.hidden = false; document.getElementById('place').hidden = true;
    nm.value = p && p.name ? p.name : '';
    bar.hidden = true;
    setLevel(p && p.level ? p.level : null);
    window.scrollTo(0, 0);
  }
  function enter(p) {
    document.getElementById('who').textContent = p.name;
    show(null);
  }
  function submit() {
    var name = nm.value.trim();
    if (!name || !level) return;
    var p = loadProfile(); p = p && typeof p === 'object' ? p : {}; p.name = name; p.level = level;   /* “Edit details” keeps the other answers (ob) */
    saveProfile(p);
    for (var q = 1; q < level; q++) PASSED[q] = 1;
    zhPut('zh-passed', PASSED);
    enter(p);
  }
  goalBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLevel(+b.dataset.level); });
  });
  nm.addEventListener('input', check);
  nm.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
  start.addEventListener('click', submit);
  tabMenu.addEventListener('click', function () { show(null); });
  tabProfile.addEventListener('click', function () { show('profile'); });
  var tabSettings = document.getElementById('tabSettings');
  tabSettings.addEventListener('click', function () { show('settings'); });

  var MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>';
  var SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  var root = document.documentElement;
  var darkSwitch = document.getElementById('darkSwitch');
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function paintTheme() { darkSwitch.setAttribute('aria-checked', String(isDark())); paintTopTheme(); }
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    try { localStorage.setItem('zh-theme', t); } catch (e) {}
    paintTheme();
  }
  try { var st = localStorage.getItem('zh-theme'); if (st) root.setAttribute('data-theme', st); } catch (e) {}
  paintTheme();
  darkSwitch.addEventListener('click', function () { setTheme(isDark() ? 'light' : 'dark'); });
  function fillProfile() {
    var p = loadProfile() || {};
    document.getElementById('pName').textContent = p.name || '';
    document.getElementById('pLevel').textContent = p.level ? 'HSK ' + p.level : tr('notset');
  }
  document.getElementById('edit').addEventListener('click', function () { showWelcome(loadProfile()); });
  var LKEY = 'zh-learned';
  var TOTALS = [150, 150, 300, 600, 1500, 2500];
  function loadLearned() {
    try { return JSON.parse(localStorage.getItem(LKEY)) || {}; } catch (e) { return {}; }
  }
  var learned = loadLearned();
  var PASSED = {};
  try { PASSED = JSON.parse(localStorage.getItem('zh-passed')) || {}; } catch (e) {}
  function lvCount(n) { return (learned[n] || []).length; }
  /* the level percentage on screen: one calculation, in features/levelprog.js (which repaints once it has loaded) */
  function pct(n) { return window.zhLevelStats ? zhLevelStats(n).all : PASSED[n] ? 100 : 0; }
  /* the earlier rule, never shown: only so that a final exam it had opened stays open */
  function oldPct(n) {
    if (PASSED[n]) return 100;
    var v = lvCount(n) / (LVW[n] ? LVW[n].length : TOTALS[n - 1]);
    if (TOPS[n]) v = v * 0.5 + testAvg(n) * 0.5;
    return Math.round(v * 100);
  }
  function toggleWord(w) {
    var a = learned[curLv] || [];
    var i = a.indexOf(w);
    if (i < 0) a.push(w); else a.splice(i, 1);
    learned[curLv] = a;
    zhStore.mark(i < 0 ? 'wa' : 'wd', w);   /* so another device knows it was ticked or un-ticked on purpose */
    zhPut(LKEY, learned);
  }
  function paintNote() {
    document.getElementById('note').textContent = tr('learned', window.zhLearned ? zhLearned().n[curLv] : lvCount(curLv));   /* the same number as on the level page */
  }
  var lvs = document.getElementById('lvs');
  var fills = [], pcts = [];
  for (var n = 1; n <= 6; n++) (function (n) {
    var b = document.createElement('button'); b.className = 'item lv';
    var nm2 = document.createElement('span'); nm2.className = 'name'; nm2.textContent = 'HSK ' + n;
    var row = document.createElement('span'); row.className = 'lvrow';
    var track = document.createElement('span'); track.className = 'track';
    var fill = document.createElement('span'); fill.className = 'fill'; track.appendChild(fill);
    var pc = document.createElement('span'); pc.className = 'pct';
    row.append(track, pc); b.append(nm2, row);
    b.addEventListener('click', function () { show('hsk' + n); });
    lvs.appendChild(b); fills[n] = fill; pcts[n] = pc;
  })(n);
  function paintLevels() {
    for (var k = 1; k <= 6; k++) { var p = pct(k); fills[k].style.width = p + '%'; pcts[k].textContent = p + '%'; }
  }
  var LANGKEY = 'zh-lang';
  var lang = 'en';
  try { if (localStorage.getItem(LANGKEY) === 'ru') lang = 'ru'; } catch (e) {}
  var STR = {
    en: { welcome: 'Welcome. Tell us a little about you.', yourname: 'Your name', ph: 'Type your name', lvl: 'Your current level', start: 'Start learning', tagline: 'Unlock Chinese from zero.', menu: 'Menu', settings: 'Settings', profile: 'Profile', back: 'Back to menu', ttl_profile: 'Profile', ttl_settings: 'Settings', soon: 'Coming soon. This level has no words yet.', learned: '{n} of {t} learned. Tap a word to mark it as learned.', pname: 'Name', plevel: 'Level', edit: 'Edit details', notset: 'Not set', dark: 'Dark mode', lang: 'Language' },
    ru: { welcome: 'Добро пожаловать. Расскажите немного о себе.', yourname: 'Ваше имя', ph: 'Введите имя', lvl: 'Ваш текущий уровень', start: 'Начать обучение', tagline: 'Открой китайский с нуля.', menu: 'Меню', settings: 'Настройки', profile: 'Профиль', back: 'В меню', ttl_profile: 'Профиль', ttl_settings: 'Настройки', soon: 'Скоро. В этом уровне пока нет слов.', learned: 'Выучено {n} из {t}. Нажмите на слово, чтобы отметить его.', pname: 'Имя', plevel: 'Уровень', edit: 'Изменить данные', notset: 'Не выбран', dark: 'Тёмная тема', lang: 'Язык' }
  };
  function tr(k, n) { return ((STR[lang] || STR.en)[k] || STR.en[k] || k).replace('{n}', n).replace('{t}', (typeof LVW !== 'undefined' && LVW[curLv] ? LVW[curLv].length : 150)); }
  var RU = {};
  `爱|любить
八|восемь
爸爸|папа
杯子|чашка
北京|Пекин
本|счётное слово для книг
不客气|не за что
不|нет; не
菜|блюдо; овощ
茶|чай
吃|есть (кушать)
出租车|такси
打电话|звонить по телефону
大|большой
的|притяжательная частица
点|час; немного
电脑|компьютер
电视|телевизор
电影|фильм
东西|вещь; предмет
都|все; оба
读|читать
对不起|извините
多|много
多少|сколько
儿子|сын
二|два
饭店|ресторан; гостиница
飞机|самолёт
分钟|минута
高兴|рад; счастливый
个|общее счётное слово
工作|работа; работать
狗|собака
汉语|китайский язык
好|хороший; хорошо
号|число (дата); номер
喝|пить
和|и; с
很|очень
后面|сзади; позади
回|возвращаться
会|уметь; мочь; будет
几|сколько (небольшое число)
家|дом; семья
叫|звать; называться
今天|сегодня
九|девять
开|открывать; водить
看|смотреть
看见|видеть
块|юань (разг.); кусок
来|приходить
老师|учитель
了|частица завершённого действия
冷|холодный
里|внутри
六|шесть
妈妈|мама
吗|вопросительная частица
买|покупать
猫|кошка
没关系|ничего страшного
没有|не иметь; нет
米饭|варёный рис
名字|имя
明天|завтра
哪|какой; который
哪儿|где
那|тот; та; то
呢|частица: «а ты?»
能|мочь; уметь
你|ты
年|год
女儿|дочь
朋友|друг
漂亮|красивый
苹果|яблоко
七|семь
前面|впереди
钱|деньги
请|пожалуйста; приглашать
去|идти; ехать
热|горячий; жаркий
人|человек; люди
认识|знать (человека)
三|три
商店|магазин
上|вверх; на
上午|утро (до полудня)
少|мало
谁|кто
什么|что
十|десять
时候|время; момент
是|быть; являться
书|книга
水|вода
水果|фрукты
睡觉|спать
说|говорить
四|четыре
岁|лет (возраст)
他|он
她|она
太|слишком; очень
天气|погода
听|слушать
同学|одноклассник
喂|алло
我|я
我们|мы
五|пять
喜欢|нравиться; любить
下|вниз; под
下午|день (после полудня)
下雨|идти (о дожде)
先生|господин
现在|сейчас
想|хотеть; думать
小|маленький
小姐|госпожа; девушка
些|несколько
写|писать
谢谢|спасибо
星期|неделя
学生|студент; ученик
学习|учиться
学校|школа
一|один
衣服|одежда
医生|врач
医院|больница
椅子|стул
一点儿|немного
有|иметь; есть
月|месяц; луна
在|находиться; в
再见|до свидания
怎么|как
怎么样|как насчёт; как
这|этот
中国|Китай
中午|полдень
住|жить; проживать
桌子|стол
字|иероглиф; слово
昨天|вчера
坐|сидеть
做|делать`.split('\n').forEach(function (l) { var a = l.split('|'); RU[a[0]] = a[1]; });
  var langBtns = document.querySelectorAll('.opt[data-lang]');
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = tr(el.dataset.i18n); });
    nm.placeholder = tr('ph');
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    paintTopLang();
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem(LANGKEY, l); } catch (e) {}
    list.textContent = '';
    applyLang();
    if (!welcome.hidden) return;
    if (!document.getElementById('place').hidden) { pRender(); return; }
    show(current);
  }
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  applyLang();
  Object.assign(STR.en, { lessons: 'Lessons', lessons_d: 'Topics every HSK 1 student should know', vocab: 'Vocabulary', vocab_d: 'All 150 HSK 1 words', trans: 'Translator', trans_d: 'Chinese to English or Russian, with audio', backH: 'Back to HSK 1', backL: 'Back to lessons', kw: 'Key words', exs: 'Examples', words_n: '{n} words', trph: 'Type Chinese here', trgo: 'Translate', listen: 'Listen', trwait: 'Translating…', trerr: 'Translation is not available right now. Try a word from the HSK 1–3 lists.' });
  Object.assign(STR.ru, { lessons: 'Уроки', lessons_d: 'Темы, которые нужно знать на уровне HSK 1', vocab: 'Словарь', vocab_d: 'Все 150 слов HSK 1', trans: 'Переводчик', trans_d: 'С китайского на английский или русский, с озвучкой', backH: 'К HSK 1', backL: 'К урокам', kw: 'Ключевые слова', exs: 'Примеры', words_n: 'Слов: {n}', trph: 'Введите китайский текст', trgo: 'Перевести', listen: 'Слушать', trwait: 'Перевожу…', trerr: 'Перевод сейчас недоступен. Попробуйте слово из списков HSK 1–3.' });
  var TOPICS = [
    ['问候', 'Greetings & politeness', 'Приветствия и вежливость', 'Say 你好 (nǐ hǎo) to greet anyone. Reply to thanks with 不客气, and to an apology with 没关系. Put 请 (please) before a request.', 'Говорите 你好 (nǐ hǎo), чтобы поздороваться. На «спасибо» отвечайте 不客气, на извинение — 没关系. Слово 请 («пожалуйста») ставят перед просьбой.', '你 我 他 她 好 我们 谢谢 再见 请 不客气 对不起 没关系 喂', ['你好！|Nǐ hǎo!|Hello!|Привет!', '谢谢你。|Xièxie nǐ.|Thank you.|Спасибо тебе.', '对不起。——没关系。|Duìbuqǐ. — Méi guānxi.|Sorry. — It doesn’t matter.|Извините. — Ничего страшного.', '再见！|Zàijiàn!|Goodbye!|До свидания!']],
    ['数字', 'Numbers & counting', 'Числа и счёт', 'Numbers 1–10 are 一 to 十. When counting things, put a measure word between the number and the noun: 三本书 (three books). 个 is the most common one.', 'Числа от 1 до 10 — 一 … 十. При счёте предметов между числом и существительным ставится счётное слово: 三本书 (три книги). Самое частое — 个.', '一 二 三 四 五 六 七 八 九 十 个 本 块 几 多少', ['我有三本书。|Wǒ yǒu sān běn shū.|I have three books.|У меня три книги.', '这个多少钱？|Zhège duōshao qián?|How much is this?|Сколько это стоит?', '你几岁？|Nǐ jǐ suì?|How old are you?|Сколько тебе лет?']],
    ['介绍', 'Introducing yourself', 'Знакомство', 'Use 我叫… to say your name and 我是… to say who you are. 认识你很高兴 means “nice to meet you”.', 'Имя называют так: 我叫…, а кто вы — 我是…. Фраза 认识你很高兴 значит «рад(а) познакомиться».', '叫 名字 是 岁 人 中国 北京 汉语 学生 老师 同学 认识 高兴', ['我叫小明。|Wǒ jiào Xiǎo Míng.|My name is Xiao Ming.|Меня зовут Сяо Мин.', '我是学生。|Wǒ shì xuésheng.|I am a student.|Я студент.', '认识你很高兴。|Rènshi nǐ hěn gāoxìng.|Nice to meet you.|Рад с вами познакомиться.']],
    ['家人', 'Family & people', 'Семья и люди', 'Add 的 after a pronoun to show possession: 我的妈妈 (my mom). With close family, 的 is often dropped: 我妈妈.', 'Частица 的 после местоимения показывает принадлежность: 我的妈妈 («моя мама»). С близкими родственниками 的 часто опускают: 我妈妈.', '人 爸爸 妈妈 儿子 女儿 朋友 同学 老师 学生 先生 小姐 医生 家 的', ['我爸爸是医生。|Wǒ bàba shì yīshēng.|My dad is a doctor.|Мой папа — врач.', '这是我的朋友。|Zhè shì wǒ de péngyou.|This is my friend.|Это мой друг.', '你家有几个人？|Nǐ jiā yǒu jǐ ge rén?|How many people are in your family?|Сколько человек в твоей семье?']],
    ['时间', 'Time & dates', 'Время и даты', 'Chinese dates go from big to small: 年 → 月 → 号. Time uses 点 for the hour: 三点 is 3 o’clock. Time words usually come before the verb.', 'Даты в китайском идут от большего к меньшему: 年 → 月 → 号. Час обозначается словом 点: 三点 — «три часа». Слова времени обычно стоят перед глаголом.', '今天 明天 昨天 现在 年 月 号 星期 点 分钟 上午 中午 下午 时候', ['今天几月几号？|Jīntiān jǐ yuè jǐ hào?|What is today’s date?|Какое сегодня число?', '现在三点。|Xiànzài sān diǎn.|It is three o’clock now.|Сейчас три часа.', '我明天去学校。|Wǒ míngtiān qù xuéxiào.|I’m going to school tomorrow.|Завтра я иду в школу.']],
    ['饮食', 'Food & drink', 'Еда и напитки', 'Use 吃 for eating and 喝 for drinking. 想 + verb means “want to”: 我想喝水 (I want to drink water).', '吃 — «есть», 喝 — «пить». Конструкция 想 + глагол значит «хотеть»: 我想喝水 («я хочу пить воду»).', '吃 喝 水 茶 米饭 菜 水果 苹果 杯子 饭店 想 喜欢', ['我喝茶。|Wǒ hē chá.|I drink tea.|Я пью чай.', '我想吃米饭。|Wǒ xiǎng chī mǐfàn.|I want to eat rice.|Я хочу съесть рис.', '你喜欢吃苹果吗？|Nǐ xǐhuan chī píngguǒ ma?|Do you like eating apples?|Ты любишь яблоки?']],
    ['地点', 'Places & directions', 'Места и направления', 'Use 在 to say where something is: 我在家 (I’m at home). Position words like 前面 and 后面 come after the place: 学校前面.', 'Слово 在 показывает, где что-то находится: 我在家 («я дома»). Слова места 前面 и 后面 ставятся после предмета: 学校前面 («перед школой»).', '家 学校 医院 商店 饭店 北京 中国 前面 后面 里 上 下 去 在 哪儿', ['你在哪儿？|Nǐ zài nǎr?|Where are you?|Где ты?', '我在家。|Wǒ zài jiā.|I am at home.|Я дома.', '商店在学校前面。|Shāngdiàn zài xuéxiào qiánmiàn.|The shop is in front of the school.|Магазин находится перед школой.']],
    ['动作', 'Everyday actions', 'Повседневные действия', 'Chinese verbs never change form. To say you did something, add 了 after the verb: 我买了书 (I bought a book).', 'Китайские глаголы не изменяются. Чтобы сказать, что действие совершено, добавьте 了 после глагола: 我买了书 («я купил книгу»).', '看 听 说 读 写 买 来 去 做 坐 睡觉 学习 工作 开 住 打电话 回 了', ['我喜欢看电影。|Wǒ xǐhuan kàn diànyǐng.|I like watching movies.|Я люблю смотреть фильмы.', '我想买衣服。|Wǒ xiǎng mǎi yīfu.|I want to buy clothes.|Я хочу купить одежду.', '他在学习汉语。|Tā zài xuéxí Hànyǔ.|He is studying Chinese.|Он изучает китайский.']],
    ['提问', 'Asking questions', 'Вопросы', 'For yes/no questions, add 吗 to the end of a statement. For other questions, replace the unknown part with a question word like 什么 or 谁; the word order stays the same.', 'Для вопроса «да/нет» добавьте 吗 в конец предложения. В других вопросах неизвестную часть заменяют вопросительным словом (什么, 谁); порядок слов не меняется.', '吗 呢 什么 谁 哪 哪儿 几 多少 怎么 怎么样', ['你是学生吗？|Nǐ shì xuésheng ma?|Are you a student?|Ты студент?', '这是什么？|Zhè shì shénme?|What is this?|Что это?', '你叫什么名字？|Nǐ jiào shénme míngzi?|What is your name?|Как тебя зовут?']],
    ['描述', 'Describing things', 'Описание', 'Put 很 before an adjective: 今天很热 (it’s hot today). 太…了 means “too …”. To say “not”, put 不 before the adjective.', 'Перед прилагательным ставят 很: 今天很热 («сегодня жарко»). Конструкция 太…了 — «слишком …». Для отрицания ставьте 不 перед прилагательным.', '大 小 多 少 冷 热 好 漂亮 高兴 很 太 都 不 天气 下雨', ['今天很热。|Jīntiān hěn rè.|It is hot today.|Сегодня жарко.', '这个苹果太大了。|Zhège píngguǒ tài dà le.|This apple is too big.|Это яблоко слишком большое.', '她很漂亮。|Tā hěn piàoliang.|She is very beautiful.|Она очень красивая.']]
  ];
  var WORDS = {};
  HSK1.split('\n').forEach(function (l) { var a = l.split('|'); WORDS[a[0]] = a; });
  var hub = document.getElementById('hub');
  var lessonsEl = document.getElementById('lessonsEl');
  var topicEl = document.getElementById('topicEl');
  var transEl = document.getElementById('transEl');
  function mk(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function wm(w) { return (lang === 'ru' && RU[w]) || WORDS[w][2]; }
  function pageTitle(v) {
    if (v.indexOf('hsk') === 0) return 'HSK ' + v.slice(3);
    if (v.indexOf('topic:') === 0) return TOPICS[+v.split(':')[1]][lang === 'ru' ? 2 : 1];
    var k = { lessons: 'lessons', vocab: 'vocab', translator: 'trans', search: 'search', levels: 'levels', cards: 'flash' }[v] || (v.indexOf('hz:') === 0 ? 'detail' : v.indexOf('test:') === 0 ? 'test' : '');
    return tr(k || 'ttl_' + v);
  }
  function renderHub() {
    hub.textContent = '';
    [['课程', 'lessons', 'lessons', 'lessons_d'], ['词汇', 'vocab', 'vocab', 'vocab_d']].forEach(function (x) {
      var b = mk('button', 'item');
      var z = mk('span', 'zh', x[0]); z.lang = 'zh';
      var box = mk('span');
      box.append(mk('span', 'name', tr(x[2])), mk('span', 'desc', ({ '课程': 'kèchéng', '词汇': 'cíhuì', '翻译': 'fānyì' })[x[0]] + (x[1] === 'lessons' ? '' : ' · ' + tr(x[3]).replace('HSK 1', 'HSK ' + curLv).replace('150', LVW[curLv].length))));
      b.append(z, box);
      b.addEventListener('click', function () { show(x[1]); });
      hub.appendChild(b);
    });
  }
  function renderLessons() {
    lessonsEl.textContent = '';
    TOPICS.forEach(function (T, i) {
      var b = mk('button', 'item');
      var z = mk('span', 'zh', T[0]); z.lang = 'zh';
      var box = mk('span');
      box.append(mk('span', 'name', T[lang === 'ru' ? 2 : 1]), mk('span', 'desc', tr('words_n', T[5].split(' ').length)));
      b.append(z, box);
      b.addEventListener('click', function () { show('topic:' + i); });
      lessonsEl.appendChild(b);
    });
  }
  function renderTopic(i) {
    var T = TOPICS[i], ru = lang === 'ru';
    topicEl.textContent = '';
    topicEl.appendChild(mk('p', 'explain', annot(T[ru ? 4 : 3])));
    renderDeep(i);
    whySec(i);
    topicEl.appendChild(mk('h3', 'sec', tr('kw')));
    var ul = mk('ul', 'list');
    T[5].split(' ').forEach(function (w) {
      if (!WORDS[w]) return;
      var li = mk('li', 'kw');
      var h = mk('span', 'hz', w); h.lang = 'zh';
      var d = mk('span');
      d.append(mk('span', 'py', WORDS[w][1]), mk('span', 'mean', wm(w)));
      li.append(h, d); ul.appendChild(li);
    });
    topicEl.appendChild(ul);
    topicEl.appendChild(mk('h3', 'sec', tr('exs')));
    T[6].forEach(function (s) {
      var a = s.split('|');
      var c = mk('div', 'ex');
      var z = mk('div', 'exz', a[0]); z.lang = 'zh';
      c.append(z, mk('div', 'py', a[1]), mk('div', 'mean', a[ru ? 3 : 2]));
      topicEl.appendChild(c);
    });
    addTestBtn(i);
  }
  STR.en.exs = 'More examples'; STR.ru.exs = 'Ещё примеры';
  STR.en.w2n = '347 words'; STR.ru.w2n = '347 слов'; STR.en.w3n = '500 words'; STR.ru.w3n = '500 слов'; STR.en.w4n = '1000 words'; STR.ru.w4n = '1000 слов'; STR.en.w150 = '150 words'; STR.ru.w150 = '150 слов'; STR.en.soon2 = 'Coming soon'; STR.ru.soon2 = 'Скоро'; STR.en.zerostart = '🌱 New to Chinese? Start from zero'; STR.ru.zerostart = '🌱 Впервые учите китайский? Начните с нуля';
  STR.ru.enonly = 'Подробный разбор пока только на английском. Значения слов в разборе — на русском.';
  var PUNCT = { '.': '。', '!': '！', '?': '？' };
