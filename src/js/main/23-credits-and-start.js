/* ===== v13: credits & licences ===== */
(function () {
  Object.assign(STR.en, { ttl_credits: 'Credits & licences', dr_credits: 'Credits & licences' });
  Object.assign(STR.ru, { ttl_credits: 'Авторы и лицензии', dr_credits: 'Авторы и лицензии' });
  var CR = [
    { en: 'Vocabulary', ru: 'Словарный запас', items: [
      ['Complete HSK Vocabulary', 'Yanis Zafirópulos (Dr.Kameleon). The HSK 1–6 word lists, pinyin and glosses used in this app. It is itself built on the HSK lists by clem109 (from gigacool/hanyu-shuiping-kaoshi) and elkmovie (HSK 3.0), among other sources.',
       'Yanis Zafirópulos (Dr.Kameleon). Списки слов HSK 1–6, пиньинь и значения, использованные в приложении. Он, в свою очередь, собран из списков HSK от clem109 (по gigacool/hanyu-shuiping-kaoshi) и elkmovie (HSK 3.0), а также других источников.',
       'MIT License', 'https://github.com/drkameleon/complete-hsk-vocabulary'],
      ['CC-CEDICT', 'MDBG and the CC-CEDICT community. The English definitions of Chinese words come from this open dictionary and may have been shortened or adapted here.',
       'MDBG и сообщество CC-CEDICT. Английские определения китайских слов взяты из этого открытого словаря и могли быть сокращены или изменены здесь.',
       'CC BY-SA 4.0', 'https://www.mdbg.net/chinese/dictionary?page=cc-cedict']
    ] },
    { en: 'Characters and stroke order', ru: 'Иероглифы и порядок черт', items: [
      ['Make Me a Hanzi', 'Shaunak Kishore. Stroke-order graphics for the animated characters, plus radicals, decomposition and etymology notes. The strokes derive from the Arphic PL KaitiM GB and Arphic PL UKai fonts (Arphic Technology Co., Ltd.); the character data derives from Unihan and CJKlib.',
       'Shaunak Kishore. Графика порядка черт для анимации иероглифов, а также ключи, разбор состава и заметки о происхождении. Черты основаны на шрифтах Arphic PL KaitiM GB и Arphic PL UKai (Arphic Technology Co., Ltd.); данные об иероглифах основаны на Unihan и CJKlib.',
       'Arphic Public License (strokes) · LGPL v3+ (character data)', 'https://github.com/skishore/makemeahanzi']
    ] },
    { en: 'Fonts', ru: 'Шрифты', items: [
      ['Noto Serif SC and Noto Sans SC', 'Google and Adobe (Source Han). Chinese text. Loaded from Google Fonts.', 'Google и Adobe (Source Han). Китайский текст. Загружаются из Google Fonts.', 'SIL Open Font License 1.1', 'https://fonts.google.com/noto'],
      ['Public Sans, Manrope, Ma Shan Zheng', 'Interface and display lettering. Loaded from Google Fonts; copyright belongs to their respective authors.', 'Шрифты интерфейса и заголовков. Загружаются из Google Fonts; авторские права принадлежат их авторам.', 'SIL Open Font License 1.1', 'https://fonts.google.com/']
    ] },
    { en: 'Lessons, translations and tools', ru: 'Уроки, переводы и инструменты', items: [
      ['Lessons, example sentences and Russian text', 'Lesson notes, example sentences, test questions and the Russian translations were written with the help of Claude, an AI assistant by Anthropic. They may contain mistakes; please report anything that looks wrong through Feedback.',
       'Заметки к урокам, примеры предложений, вопросы тестов и русские переводы подготовлены с помощью Claude, ИИ-ассистента от Anthropic. В них могут быть ошибки — если что-то выглядит неверно, сообщите через «Обратную связь».',
       '', ''],
      ['pypinyin and jieba', 'Open-source tools used to generate the pinyin for example sentences automatically.', 'Программы с открытым кодом, с помощью которых пиньинь в примерах предложений создан автоматически.', 'MIT License', 'https://github.com/mozillazg/python-pinyin'],
      ['Firebase JS SDK', 'Google. Used for the optional Google sign-in and for saving your progress online.', 'Google. Используется для необязательного входа через Google и для сохранения прогресса онлайн.', 'Apache License 2.0', 'https://github.com/firebase/firebase-js-sdk'],
      ['Audio-CMN: word recordings', 'Chen Wang and Yue Tan (voices), Nicolas Vion, Hugo Pierre Lopez, 2015. Real people reading most words and characters. The clips are packed together; for a few characters one syllable was cut out of a word.', 'Chen Wang и Yue Tan (голоса), Nicolas Vion, Hugo Pierre Lopez, 2015. Живые голоса для большинства слов и иероглифов. Записи собраны в общие файлы; для нескольких иероглифов слог вырезан из слова.', 'CC BY-SA 4.0', 'https://github.com/hugolpz/audio-cmn'],
      ['MeloTTS', 'MyShell.ai. The synthetic voice used for the example sentences.', 'MyShell.ai. Синтетический голос для примеров предложений.', 'MIT License', 'https://github.com/myshell-ai/MeloTTS'],
      ['Kokoro voice model', 'hexgrad. The synthetic voice used for words the real voice does not cover.', 'hexgrad. Синтетический голос для слов, которых нет в записях живого голоса.', 'Apache License 2.0', 'https://huggingface.co/hexgrad/Kokoro-82M'],
      ['sherpa-onnx', 'k2-fsa. The engine that produced the voice recordings.', 'k2-fsa. Движок, создавший записи голоса.', 'Apache License 2.0', 'https://github.com/k2-fsa/sherpa-onnx']
    ] }
  ];
  var crEl = mk('div'); crEl.id = 'crEl'; crEl.hidden = true; page.appendChild(crEl);
  function renderCredits() {
    var ru = lang === 'ru';
    crEl.textContent = '';
    crEl.appendChild(mk('p', 'crintro', ru
      ? 'Это приложение построено на открытых данных и шрифтах, перечисленных ниже. Спасибо всем, кто их создал и поделился ими.'
      : 'This app is built on the open data and fonts listed below. Thank you to everyone who made them and shared them.'));
    CR.forEach(function (g) {
      crEl.appendChild(mk('div', 'achg', ru ? g.ru : g.en));
      g.items.forEach(function (it) {
        var c = mk('div', 'crcard');
        c.appendChild(mk('b', '', it[0]));
        c.appendChild(mk('span', 'crd', ru ? it[2] : it[1]));
        if (it[3]) c.appendChild(mk('span', 'crl', it[3]));
        if (it[4]) {
          var a = mk('a', '', it[4].replace(/^https?:\/\//, '').replace(/\/$/, ''));
          a.href = it[4]; a.target = '_blank'; a.rel = 'noopener noreferrer';
          c.appendChild(a);
        }
        crEl.appendChild(c);
      });
    });
    crEl.appendChild(mk('p', 'crfoot', ru
      ? 'Каждая лицензия относится только к соответствующим данным или шрифту. Названия и товарные знаки принадлежат их владельцам.'
      : 'Each licence applies only to the data or font it is listed with. Names and trademarks belong to their owners.'));
  }
  var _showC = show;
  show = function (v) {
    _showC(v);
    var isC = v === 'credits';
    crEl.hidden = !isC;
    if (isC) renderCredits();
  };
  var _alC = applyLang;
  applyLang = function () { _alC.apply(this, arguments); if (current === 'credits') renderCredits(); };
  Object.assign(window.__zh, { renderCredits: renderCredits });
})();
applyLang();
  var saved = loadProfile();
  if (saved && saved.name && saved.level) enter(saved); else showWelcome(saved);
