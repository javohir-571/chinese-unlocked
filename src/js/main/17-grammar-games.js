/* ---- Grammar ---- */
var GP = { S: ['Subject', 'Подлежащее', '#3B82F6'], V: ['Verb', 'Глагол', '#B3282D'], O: ['Object', 'Дополнение', '#2E9E5B'], A: ['Adjective', 'Прилагательное', '#D49A12'], N: ['Negation', 'Отрицание', '#7C3AED'], M: ['Measure word', 'Счётное слово', '#0891B2'], T: ['Time', 'Время', '#E56B1F'], P: ['Place', 'Место', '#DB2777'], Q: ['Question word', 'Вопр. слово', '#6B7280'], U: ['Number', 'Число', '#6366F1'], D: ['Adverb', 'Наречие', '#65A30D'], X: ['Particle', 'Частица', '#0D9488'], W: ['Modal verb', 'Модальный глагол', '#C026D3'] };
var GRAM = { 1: [
  ['🧱', ['Basic word order', 'Базовый порядок слов'], 'S V O', ['A sentence goes Subject → Verb → Object, like in English. Verbs never change their form: no tenses, no endings.', 'Предложение: подлежащее → глагол → дополнение. Глагол не изменяется: ни времён, ни окончаний.'], ['我:S 认识:V 你:O|Wǒ rènshi nǐ|I know you|Я тебя знаю', '他:S 喝:V 水:O|Tā hē shuǐ|He drinks water|Он пьёт воду']],
  ['🪪', ['A 是 B: “to be”', 'A 是 B: «быть»'], 'S 是 O', ['是 links two nouns: A is B. Use it for identity, not for adjectives. Negative: 不是.', '是 связывает два существительных: A — это B. Используйте для «кто/что», не для прилагательных. Отрицание: 不是.'], ['我:S 是:V 学生:O|Wǒ shì xuésheng|I am a student|Я студент', '他:S 是:V 中国:O 人:O|Tā shì Zhōngguó rén|He is Chinese|Он китаец']],
  ['🌡️', ['Adjectives with 很', 'Прилагательные с 很'], 'S 很 A', ['An adjective works like a verb, so there is no 是. Add 很 before it; it is often just a link and does not always mean “very”.', 'Прилагательное работает как глагол, поэтому 是 не нужен. Перед ним ставят 很; часто это просто связка, а не «очень».'], ['她:S 很:D 高兴:A|Tā hěn gāoxìng|She is happy|Она рада', '我:S 很:D 好:A|Wǒ hěn hǎo|I am fine|У меня всё хорошо'], ['Don’t say 她是很高兴. Adjectives don’t need 是.', 'Не говорите 她是很高兴. Прилагательным 是 не нужен.']],
  ['🚫', ['Negation: 不 and 没', 'Отрицание: 不 и 没'], 'S N V O', ['不 negates habits, the present and the future. 没 negates 有 and completed actions. 不 changes to bú before a 4th tone.', '不 отрицает привычку, настоящее и будущее. 没 отрицает 有 и завершённые действия. Перед 4-м тоном 不 читается как bú.'], ['我:S 不:N 喝:V 茶:O|Wǒ bù hē chá|I don’t drink tea|Я не пью чай', '我:S 没:N 喝:V 水:O|Wǒ méi hē shuǐ|I didn’t drink water|Я не пил воду'], ['Never say 不有. Use 没有.', 'Никогда не говорите 不有. Только 没有.']],
  ['❓', ['Yes/no questions with 吗', 'Вопросы «да/нет» с 吗'], 'S V O 吗', ['Add 吗 at the end of a statement to turn it into a yes/no question. The word order does not change.', 'Добавьте 吗 в конец утверждения — получится вопрос «да/нет». Порядок слов не меняется.'], ['你:S 是:V 学生:O 吗:X|Nǐ shì xuésheng ma?|Are you a student?|Ты студент?', '他:S 是:V 老师:O 吗:X|Tā shì lǎoshī ma?|Is he a teacher?|Он учитель?']],
  ['🔎', ['Question words', 'Вопросительные слова'], 'S V Q', ['A question word takes the place of the answer. It does not move to the front. Common ones: 什么 what, 谁 who, 哪儿 where, 几 / 多少 how many, 怎么 how.', 'Вопросительное слово стоит на месте ответа и не переносится в начало. Частые: 什么 что, 谁 кто, 哪儿 где/куда, 几 / 多少 сколько, 怎么 как.'], ['你:S 叫:V 什么:Q 名字:O|Nǐ jiào shénme míngzi?|What is your name?|Как тебя зовут?', '你:S 几:Q 岁:O|Nǐ jǐ suì?|How old are you?|Сколько тебе лет?', '他:S 是:V 谁:Q|Tā shì shéi?|Who is he?|Кто он?']],
  ['👜', ['Possession with 的', 'Принадлежность: 的'], 'S 的 O', ['的 links the owner and the thing: 我的书 = my book. With close family it can be dropped: 我妈妈.', '的 связывает владельца и предмет: 我的书 = моя книга. С близкими родственниками 的 можно опустить: 我妈妈.'], ['我的:S 老师:O|Wǒ de lǎoshī|My teacher|Мой учитель', '他:S 是:V 我的:O 朋友:O|Tā shì wǒ de péngyou|He is my friend|Он мой друг']],
  ['🎒', ['Having: 有 / 没有', 'Иметь: 有 / 没有'], 'S 有 O', ['有 means “to have” and also “there is”. Its negative is always 没有.', '有 значит «иметь» и «есть». Отрицание — всегда 没有.'], ['我:S 有:V 一:U 个:M 女儿:O|Wǒ yǒu yí ge nǚ’ér|I have a daughter|У меня есть дочь', '他:S 没:N 有:V 朋友:O|Tā méi yǒu péngyou|He has no friends|У него нет друзей']],
  ['📏', ['Measure words', 'Счётные слова'], 'U M O', ['Between a number and a noun you need a measure word: 一个人, 三本书. 个 is the all-purpose one. “Two” before a measure word is 两, not 二.', 'Между числом и существительным нужно счётное слово: 一个人, 三本书. 个 — универсальное. «Два» перед счётным словом — 两, а не 二.'], ['三:U 个:M 学生:O|Sān ge xuésheng|Three students|Три студента', '两:U 个:M 人:O|Liǎng ge rén|Two people|Два человека'], ['Say 两个人, not 二个人.', 'Говорите 两个人, а не 二个人.']],
  ['🕒', ['Time words come first', 'Слова времени — вперёд'], 'S T V P', ['Time words go before the verb, either after the subject or at the very start of the sentence.', 'Слова времени ставятся перед глаголом: после подлежащего или в самом начале предложения.'], ['我:S 明天:T 去:V 学校:P|Wǒ míngtiān qù xuéxiào|I go to school tomorrow|Завтра я иду в школу', '今天:T 我:S 去:V 医院:P|Jīntiān wǒ qù yīyuàn|Today I am going to the hospital|Сегодня я иду в больницу']],
  ['📍', ['在 + place', '在 + место'], 'S 在 P V', ['在 + place goes before the verb and tells where the action happens. Alone, 在 also means “to be at”.', '在 + место ставится перед глаголом и показывает, где происходит действие. Сам по себе 在 значит «находиться».'], ['我:S 在:X 家:P 喝:V 茶:O|Wǒ zài jiā hē chá|I drink tea at home|Я пью чай дома', '他:S 在:V 学校:P|Tā zài xuéxiào|He is at school|Он в школе']],
  ['✅', ['Completed action: 了', 'Завершённое действие: 了'], 'S V 了 O', ['了 after a verb shows the action is done. It marks completion or change, not a “past tense” as such.', '了 после глагола показывает, что действие завершено. Это завершённость или изменение, а не «прошедшее время» как таковое.'], ['我:S 吃:V 了:X 米饭:O|Wǒ chī le mǐfàn|I ate rice|Я поел риса', '他:S 买:V 了:X 一:U 个:M 苹果:O|Tā mǎi le yí ge píngguǒ|He bought an apple|Он купил яблоко']],
  ['💪', ['Modal verbs: 想 / 会 / 能', 'Модальные: 想 / 会 / 能'], 'S W V O', ['Put 想 (want), 会 (can, a learned skill) or 能 (can, ability or permission) before the main verb. Negate the modal: 不想, 不会, 不能.', 'Ставьте 想 (хотеть), 会 (уметь), 能 (мочь) перед основным глаголом. Отрицание — перед модальным: 不想, 不会, 不能.'], ['我:S 想:W 喝:V 水:O|Wǒ xiǎng hē shuǐ|I want to drink water|Я хочу пить воду', '他:S 会:W 说:V 汉语:O|Tā huì shuō Hànyǔ|He can speak Chinese|Он умеет говорить по-китайски']],
  ['🤝', ['也 (also) and 都 (all)', '也 (тоже) и 都 (все)'], 'S D V O', ['也 and 都 go right before the verb, after the subject. When both appear, 也 comes first: 也都.', '也 и 都 стоят прямо перед глаголом, после подлежащего. Если нужны оба, 也 идёт первым: 也都.'], ['我:S 也:D 是:V 学生:O|Wǒ yě shì xuésheng|I am a student too|Я тоже студент', '我们:S 都:D 喜欢:V 苹果:O|Wǒmen dōu xǐhuan píngguǒ|We all like apples|Мы все любим яблоки']]
] };
var GS = null, gramEl = mk('div'); gramEl.hidden = true; document.getElementById('page').appendChild(gramEl);
function gchip(word, code, lo) { var g = GP[code], e = mk('span', 'gp'), b = mk('b', '', lo && g ? L2(g) : word); if (!(lo && g)) b.lang = 'zh'; e.appendChild(b); if (g) { e.style.setProperty('--gc', g[2]); if (!lo) e.appendChild(mk('small', '', L2(g))); } return e; }
function fchips(f) { var r = mk('div', 'frow'); f.split(' ').forEach(function (t) { r.appendChild(GP[t] ? gchip(t, t, true) : gchip(t, '', false)); }); return r; }
function gdone(n) { return (PROG.gram && PROG.gram[n]) || {}; }
function renderGram() {
  var n = curLv, G = GRAM[n]; gramEl.textContent = '';
  if (!G) { var c0 = mk('div', 'tcard'); c0.append(mk('span', 'tem', '🚧'), mk('div', 'bub', t2('gramSoon'))); gramEl.appendChild(c0); return; }
  var dn = gdone(n);
  if (GS == null) {
    var cnt = Object.keys(dn).length, bar = mk('div', 'lbar'), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'), pc = mk('span', 'pc'); fl.style.width = Math.round(100 * cnt / G.length) + '%'; pc.textContent = cnt + '/' + G.length; trk.appendChild(fl); bar.append(trk, pc); gramEl.appendChild(bar);
    G.forEach(function (g, i) {
      var b = mk('button', 'item'), bx = mk('span', 'lbox'); bx.append(mk('span', 'name', L2(g[1])), fchips(g[2])); b.append(mk('span', 'licon', g[0]), bx); if (dn[i]) b.appendChild(mk('span', 'tick'));
      b.addEventListener('click', function () { GS = i; renderGram(); window.scrollTo(0, 0); }); gramEl.appendChild(b);
    });
    return;
  }
  var g = G[GS], c = mk('div', 'tcard'); c.append(mk('span', 'tem', g[0]), mk('h3', 'sec', L2(g[1])), fchips(g[2]), mk('div', 'bub', L2(g[3]))); gramEl.appendChild(c);
  gramEl.appendChild(mk('h3', 'sec', t2('gramEx')));
  g[4].forEach(function (e) {
    var a = e.split('|'), ex = mk('div', 'ex'), row = mk('div', 'frow'); a[0].split(' ').forEach(function (t) { var p = t.split(':'); row.appendChild(gchip(p[0], p[1] || '', false)); });
    ex.append(row, mk('div', 'py', a[1]), mk('div', 'mean', lang === 'ru' ? a[3] : a[2])); gramEl.appendChild(ex);
  });
  if (g[5]) gramEl.appendChild(mk('div', 'bub', '⚠️ ' + L2(g[5])));
  gramEl.appendChild(mk('h3', 'sec', t2('gramPrac'))); var host = mk('div'), a0 = g[4][0].split('|'); gramEl.appendChild(host);
  var toks = a0[0].split(' ').map(function (t) { return t.split(':')[0]; });
  orderEx(host, toks, a0[1], document.createTextNode(lang === 'ru' ? a0[3] : a0[2]), function () {
    PROG.gram = PROG.gram || {}; (PROG.gram[n] = PROG.gram[n] || {})[GS] = 1; sv2(); var last = GS >= G.length - 1, b = mk('button', 'start', last ? t2('toList') : t2('nextPt'));
    b.addEventListener('click', function () { GS = last ? null : GS + 1; renderGram(); window.scrollTo(0, 0); }); return b;
  });
}
var _rh2 = renderHub;
renderHub = function () {
  _rh2(); var n = curLv; if (!TOPS[n]) return; var G = GRAM[n], b = mk('button', 'item'), z = mk('span', 'zh', '语法'), box = mk('span'); z.lang = 'zh';
  box.append(mk('span', 'name', t2('gram')), mk('span', 'desc', 'yǔfǎ · ' + (G ? Object.keys(gdone(n)).length + '/' + G.length + ' ' + t2('gramDone') : t2('gramD'))));
  b.append(z, box); b.addEventListener('click', function () { show('gram'); }); var its = hub.querySelectorAll('.item'); hub.insertBefore(b, its[1] || null);
};
var _show3 = show;
show = function (v) {
  var mg = v === 'gram'; if (mg && !TOPS[curLv]) return;
  _show3(v); gramEl.hidden = !mg;
  if (mg) { GS = null; document.getElementById('title').textContent = t2('gram') + ' · HSK ' + curLv; back.textContent = lang === 'ru' ? 'Назад' : 'Back'; renderGram(); }
};
document.addEventListener('click', function (e) { if (e.target === back && current === 'gram') { e.stopImmediatePropagation(); if (GS != null) { GS = null; renderGram(); window.scrollTo(0, 0); } else show('hsk' + curLv); } }, true);

  /* ===== v5: full grammar HSK 2-4 + Games ===== */
GP.C = ['Connector', 'Союз', '#F43F5E']; GP.R = ['Complement', 'Дополнение результата', '#A16207']; GP.B = ['Marker', 'Служебное слово', '#0F766E'];
GRAM[2] = [
  ['📊', ['Comparing with 比', 'Сравнение с 比'], 'S 比 O A', ['A 比 B + adjective: A is more … than B. Do not put 很 before the adjective.', 'A 比 B + прилагательное: A более … чем B. Перед прилагательным 很 не ставится.'], ['他:S 比:X 我:O 高:A|Tā bǐ wǒ gāo|He is taller than me|Он выше меня', '今天:T 比:X 昨天:T 冷:A|Jīntiān bǐ zuótiān lěng|Today is colder than yesterday|Сегодня холоднее, чем вчера'], ['Not 他比我很高. Say 他比我高 or 他比我更高.', 'Не 他比我很高, а 他比我高 или 他比我更高.']],
  ['⚖️', ['“Not as … as”: 没有', '«Не так … как»: 没有'], 'S 没有 O A', ['To say A is not as … as B, use 没有: A 没有 B + adjective.', 'Чтобы сказать «A не так … как B», используйте 没有: A 没有 B + прилагательное.'], ['我:S 没有:N 他:O 高:A|Wǒ méiyǒu tā gāo|I am not as tall as him|Я не такой высокий, как он', '弟弟:S 没有:N 哥哥:O 忙:A|Dìdi méiyǒu gēge máng|My younger brother is not as busy as my older brother|Младший брат не так занят, как старший']],
  ['🌍', ['Experience: 过', 'Опыт: 过'], 'S V 过 O', ['过 after a verb means you have done it at least once. Negative: 没 + verb + 过.', '过 после глагола значит «бывало, делал хотя бы раз». Отрицание: 没 + глагол + 过.'], ['我:S 去:V 过:X 中国:O|Wǒ qù guo Zhōngguó|I have been to China|Я бывал в Китае', '他:S 没:N 吃:V 过:X 饺子:O|Tā méi chī guo jiǎozi|He has never eaten dumplings|Он никогда не ел пельмени']],
  ['⏳', ['In progress: 在 / 正在', 'Процесс: 在 / 正在'], 'S 正在 V O', ['Put 在 or 正在 before the verb for an action in progress. 呢 can close the sentence.', 'Поставьте 在 или 正在 перед глаголом — действие происходит сейчас. В конце может стоять 呢.'], ['他:S 正在:D 看:V 书:O|Tā zhèngzài kàn shū|He is reading|Он читает книгу', '我:S 在:D 吃:V 饭:O 呢:X|Wǒ zài chī fàn ne|I am eating|Я ем']],
  ['🔜', ['About to happen: 要…了', 'Скоро: 要…了'], 'S 要 V 了', ['要 … 了 or 快 … 了 says something is about to happen.', '要 … 了 или 快 … 了 — «вот-вот произойдёт».'], ['要:D 下雨:V 了:X|Yào xiàyǔ le|It is going to rain|Скоро пойдёт дождь', '他:S 要:D 来:V 了:X|Tā yào lái le|He is about to come|Он скоро придёт']],
  ['🔗', ['Reason and result', 'Причина и следствие'], '因为 S V 所以 S V', ['Chinese uses both: 因为 gives the reason, 所以 gives the result.', 'В китайском используют оба слова: 因为 — причина, 所以 — результат.'], ['因为:C 下雨:V 所以:C 我:S 不:N 去:V|Yīnwèi xiàyǔ, suǒyǐ wǒ bú qù|Because it rains, I won’t go|Потому что идёт дождь, я не пойду', '因为:C 他:S 病:V 了:X 所以:C 没:N 来:V|Yīnwèi tā bìng le, suǒyǐ méi lái|He was ill, so he didn’t come|Он заболел, поэтому не пришёл']],
  ['🔄', ['Contrast: 但是 / 可是', 'Противопоставление: 但是 / 可是'], 'S A 但是 S A', ['但是 and 可是 both mean “but”. They start the second part.', '但是 и 可是 значат «но». Они начинают вторую часть.'], ['这个:S 很:D 贵:A 但是:C 很:D 好:A|Zhège hěn guì, dànshì hěn hǎo|This one is expensive but very good|Это дорого, но очень хорошо', '我:S 想:W 去:V 可是:C 没:N 有:V 时间:O|Wǒ xiǎng qù, kěshì méi yǒu shíjiān|I want to go, but I have no time|Я хочу пойти, но у меня нет времени']],
  ['🙋', ['可以 / 应该 / 要', '可以 / 应该 / 要'], 'S W V O', ['可以 = may, is allowed. 应该 = should. 要 = need to. Negatives: 不可以 (not allowed), 不用 (no need).', '可以 = можно. 应该 = следует. 要 = нужно. Отрицания: 不可以 (нельзя), 不用 (не нужно).'], ['你:S 可以:W 坐:V 这儿:P|Nǐ kěyǐ zuò zhèr|You may sit here|Вы можете сесть здесь', '你:S 应该:W 休息:V|Nǐ yīnggāi xiūxi|You should rest|Тебе следует отдохнуть']],
  ['🔀', ['Choice: 还是', 'Выбор: 还是'], 'S V O 还是 O', ['还是 offers a choice inside a question: “A or B?”. In statements, “or” is 或者.', '还是 предлагает выбор в вопросе: «A или B?». В утверждениях «или» — 或者.'], ['你:S 喝:V 茶:O 还是:C 水:O|Nǐ hē chá háishi shuǐ?|Do you drink tea or water?|Ты пьёшь чай или воду?', '他:S 是:V 老师:O 还是:C 学生:O|Tā shì lǎoshī háishi xuésheng?|Is he a teacher or a student?|Он учитель или студент?']],
  ['✨', ['A little: 一下', 'Чуть-чуть: 一下'], 'S V 一下', ['一下 after a verb makes the action short and light: “have a quick …”. It sounds softer and more polite.', '一下 после глагола делает действие коротким и мягким: «ненадолго, разок». Звучит вежливее.'], ['你:S 看:V 一下:X|Nǐ kàn yíxià|Take a look|Взгляни-ка', '我:S 想:W 问:V 一下:X|Wǒ xiǎng wèn yíxià|I’d like to ask something|Я хотел бы кое-что спросить']],
  ['🏃', ['How well: 得', 'Как именно: 得'], 'S V 得 A', ['To say how well or how fast someone does something, use verb + 得 + adjective. With an object, repeat the verb.', 'Чтобы сказать, как хорошо или быстро что-то делают: глагол + 得 + прилагательное. Если есть дополнение, глагол повторяется.'], ['他:S 写:V 得:X 很:D 好:A|Tā xiě de hěn hǎo|He writes well|Он хорошо пишет', '她:S 说:V 汉语:O 说:V 得:X 很:D 好:A|Tā shuō Hànyǔ shuō de hěn hǎo|She speaks Chinese very well|Она очень хорошо говорит по-китайски']],
  ['📍', ['Distance: 离 and 从…到…', 'Расстояние: 离 и 从…到…'], 'S 离 O A', ['A 离 B + adjective: A is … from B. 从 … 到 … means “from … to …”.', 'A 离 B + прилагательное: A … от B. 从 … 到 … значит «от … до …».'], ['学校:S 离:X 我家:O 很:D 近:A|Xuéxiào lí wǒ jiā hěn jìn|The school is close to my home|Школа близко от моего дома', '从:X 九点:T 到:X 十点:T|Cóng jiǔ diǎn dào shí diǎn|From nine to ten o’clock|С девяти до десяти']],
  ['🗣️', ['Suggestions: 吧', 'Предложения: 吧'], 'S V 吧', ['吧 at the end softens a request or makes a suggestion: “let’s …”, “how about …”.', '吧 в конце смягчает просьбу или делает предложение: «давай …».'], ['我们:S 去:V 吧:X|Wǒmen qù ba|Let’s go|Пойдёмте', '你:S 坐:V 吧:X|Nǐ zuò ba|Please sit down|Садитесь']],
  ['✔️', ['Already: 已经…了', 'Уже: 已经…了'], 'S 已经 V 了', ['已经 + verb + 了 means “already”. “Not yet” is 还没(有).', '已经 + глагол + 了 значит «уже». «Ещё не» — 还没(有).'], ['我:S 已经:D 吃:V 了:X|Wǒ yǐjīng chī le|I have already eaten|Я уже поел', '他:S 还:D 没:N 来:V|Tā hái méi lái|He hasn’t come yet|Он ещё не пришёл']]
];
GRAM[3] = [
  ['🤲', ['The 把 sentence', 'Конструкция 把'], 'S 把 O V R', ['把 moves the object before the verb to show what you do to it. The verb needs a result or a place after it.', '把 переносит дополнение перед глагол: что вы с ним делаете. После глагола нужен результат или место.'], ['我:S 把:B 书:O 给:V 他:O 了:X|Wǒ bǎ shū gěi tā le|I gave the book to him|Я отдал ему книгу', '他:S 把:B 饭:O 吃:V 完:R 了:X|Tā bǎ fàn chī wán le|He finished the meal|Он доел еду']],
  ['🎯', ['The passive: 被', 'Пассив: 被'], 'O 被 S V R', ['被 introduces who did the action to the subject: “was … by”. The verb needs a result.', '被 вводит того, кто совершил действие: «был … кем-то». После глагола нужен результат.'], ['我的书:O 被:B 他:S 拿:V 走:R 了:X|Wǒ de shū bèi tā ná zǒu le|My book was taken by him|Мою книгу забрал он', '苹果:O 被:B 他:S 吃:V 了:X|Píngguǒ bèi tā chī le|The apple was eaten by him|Яблоко съел он']],
  ['🔁', ['Although…, but…', 'Хотя…, но…'], '虽然 S A 但是 S A', ['Both words appear together in Chinese: 虽然 “although”, 但是 “but”.', 'В китайском используют оба слова: 虽然 «хотя», 但是 «но».'], ['虽然:C 很:D 贵:A 但是:C 很:D 好:A|Suīrán hěn guì, dànshì hěn hǎo|Although it is expensive, it is very good|Хотя это дорого, это очень хорошо', '虽然:C 他:S 病:V 了:X 但是:C 还:D 去:V 上班:O|Suīrán tā bìng le, dànshì hái qù shàngbān|Although he is ill, he still goes to work|Хотя он болен, он всё равно идёт на работу']],
  ['💭', ['If…, then…: 如果…就…', 'Если…, то…: 如果…就…'], '如果 S V 就 S V', ['如果 means “if”, 就 means “then”. 就 goes before the verb of the result.', '如果 — «если», 就 — «то». 就 стоит перед глаголом результата.'], ['如果:C 下雨:V 我:S 就:D 不:N 去:V|Rúguǒ xiàyǔ, wǒ jiù bú qù|If it rains, I won’t go|Если пойдёт дождь, я не пойду', '如果:C 你:S 累:A 就:D 休息:V 吧:X|Rúguǒ nǐ lèi, jiù xiūxi ba|If you are tired, then rest|Если устал, отдохни']],
  ['🎶', ['Two things at once: 一边…一边…', 'Одновременно: 一边…一边…'], 'S 一边 V 一边 V', ['For two actions at the same time: 一边 verb 1, 一边 verb 2.', 'Два действия одновременно: 一边 глагол 1, 一边 глагол 2.'], ['他:S 一边:D 吃:V 一边:D 看:V 电视:O|Tā yìbiān chī yìbiān kàn diànshì|He eats while watching TV|Он ест и смотрит телевизор', '我们:S 一边:D 走:V 一边:D 聊天:V|Wǒmen yìbiān zǒu yìbiān liáotiān|We chat while walking|Мы болтаем на ходу']],
  ['📈', ['More and more: 越来越', 'Всё более: 越来越'], 'S 越来越 A', ['越来越 means “more and more”. Use it for change over time.', '越来越 значит «всё более». Используется для изменения со временем.'], ['天气:S 越来越:D 冷:A 了:X|Tiānqì yuèláiyuè lěng le|The weather is getting colder and colder|Становится всё холоднее', '我:S 越来越:D 喜欢:V 中国:O|Wǒ yuèláiyuè xǐhuan Zhōngguó|I like China more and more|Мне всё больше нравится Китай']],
  ['➖', ['Except / besides: 除了…以外', 'Кроме: 除了…以外'], '除了 O 以外 S 都 V', ['除了 … 以外 means “except” (followed by 都) or “besides” (followed by 还 or 也).', '除了 … 以外 значит «кроме» (дальше 都) или «помимо» (дальше 还 или 也).'], ['除了:C 他:O 以外:C 我们:S 都:D 去:V|Chúle tā yǐwài, wǒmen dōu qù|Except him, we all go|Кроме него, мы все идём', '除了:C 中文:O 以外:C 我:S 还:D 会:W 说:V 英语:O|Chúle Zhōngwén yǐwài, wǒ hái huì shuō Yīngyǔ|Besides Chinese I also speak English|Кроме китайского я ещё говорю по-английски']],
  ['🎯', ['Result complements', 'Результативные дополнения'], 'S V R O', ['A result word right after the verb tells the outcome: 看见 see, 听懂 understand by listening, 做完 finish, 找到 find.', 'Слово-результат сразу после глагола показывает итог: 看见 увидеть, 听懂 понять на слух, 做完 закончить, 找到 найти.'], ['我:S 听:V 懂:R 了:X|Wǒ tīng dǒng le|I understood (by listening)|Я понял (на слух)', '你:S 找:V 到:R 手机:O 了:X 吗:X|Nǐ zhǎo dào shǒujī le ma?|Did you find the phone?|Ты нашёл телефон?']],
  ['⏰', ['Early or late: 就 and 才', 'Рано или поздно: 就 и 才'], 'S T 就 V', ['Both go before the verb. 就 means early, quick or easy. 才 means late, slow or hard-won.', 'Оба стоят перед глаголом. 就 — рано, быстро, легко. 才 — поздно, медленно, с трудом.'], ['他:S 七点:T 就:D 来:V 了:X|Tā qī diǎn jiù lái le|He came as early as seven|Он пришёл уже в семь', '他:S 十点:T 才:D 来:V|Tā shí diǎn cái lái|He only came at ten|Он пришёл только в десять']],
  ['🚪', ['A continuing state: 着', 'Состояние: 着'], 'S V 着', ['着 after a verb shows a continuing state: 门开着 means “the door is open”.', '着 после глагола показывает продолжающееся состояние: 门开着 — «дверь открыта».'], ['门:S 开:V 着:X|Mén kāi zhe|The door is open|Дверь открыта', '他:S 坐:V 着:X 看:V 书:O|Tā zuò zhe kàn shū|He reads sitting down|Он читает сидя']],
  ['🤏', ['A bit: 有点儿 vs 一点儿', 'Немного: 有点儿 и 一点儿'], 'S 有点儿 A', ['有点儿 + adjective means “a bit …”, usually something negative. Adjective + 一点儿 means “a little more”, used in requests or comparisons.', '有点儿 + прилагательное — «немного …», обычно о неприятном. Прилагательное + 一点儿 — «чуть более», в просьбах и сравнениях.'], ['今天:T 有点儿:D 冷:A|Jīntiān yǒudiǎnr lěng|It is a bit cold today|Сегодня немного холодно', '便宜:A 一点儿:D 吧:X|Piányi yìdiǎnr ba|Make it a little cheaper|Сделайте чуть дешевле']],
  ['🐢', ['How it is done: 地', 'Как делают: 地'], 'A 地 V', ['Adjective + 地 + verb describes how the action is done.', 'Прилагательное + 地 + глагол описывает, как совершается действие.'], ['他:S 高兴:A 地:X 说:V|Tā gāoxìng de shuō|He says it happily|Он говорит радостно', '你:S 慢慢:A 地:X 走:V|Nǐ mànmàn de zǒu|Walk slowly|Иди медленно']],
  ['⚡', ['As soon as: 一…就…', 'Как только: 一…就…'], 'S 一 V 就 V', ['一 verb 1 就 verb 2 means “as soon as … then …”.', '一 глагол 1 就 глагол 2 значит «как только …, сразу …».'], ['我:S 一:D 回家:V 就:D 睡觉:V|Wǒ yì huíjiā jiù shuìjiào|As soon as I get home, I sleep|Как только прихожу домой, ложусь спать', '他:S 一:D 说:V 我:S 就:D 懂:V|Tā yì shuō wǒ jiù dǒng|I understand as soon as he speaks|Я понимаю, как только он скажет']],
  ['🎭', ['Emphasis: 是…的', 'Акцент: 是…的'], 'S 是 T V 的', ['是 … 的 stresses when, where or how a past action happened.', '是 … 的 подчёркивает, когда, где или как произошло прошедшее действие.'], ['我:S 是:X 昨天:T 来:V 的:X|Wǒ shì zuótiān lái de|I came yesterday (that is when)|Я пришёл именно вчера', '他:S 是:X 坐:V 飞机:O 来:V 的:X|Tā shì zuò fēijī lái de|He came by plane|Он приехал именно на самолёте']]
];
GRAM[4] = [
  ['😮', ['Even: 连…都…', 'Даже: 连…都…'], '连 O 都 V', ['连 marks the surprising item and 都 or 也 follows: “even …”.', '连 отмечает неожиданный предмет, дальше идёт 都 или 也: «даже …».'], ['他:S 连:C 名字:O 都:D 忘:V 了:X|Tā lián míngzi dōu wàng le|He even forgot his name|Он забыл даже своё имя', '连:C 孩子:S 都:D 知道:V|Lián háizi dōu zhīdào|Even children know|Даже дети знают']],
  ['➕', ['Both…and: 既…又…', 'И…и…: 既…又…'], 'S 既 A 又 A', ['Two qualities at once: 既 … 又 … means “both … and …”.', 'Два качества одновременно: 既 … 又 … — «и … и …».'], ['她:S 既:C 聪明:A 又:C 漂亮:A|Tā jì cōngming yòu piàoliang|She is both smart and pretty|Она и умная, и красивая', '这家饭馆:S 既:C 便宜:A 又:C 好吃:A|Zhè jiā fànguǎn jì piányi yòu hǎochī|This restaurant is both cheap and tasty|Этот ресторан и дешёвый, и вкусный']],
  ['🏅', ['Not only…but also: 不但…而且…', 'Не только…но и: 不但…而且…'], 'S 不但 V 而且 V', ['不但 sets up the first point, 而且 adds a stronger one.', '不但 вводит первый пункт, 而且 добавляет более сильный.'], ['他:S 不但:C 会:W 说:V 英语:O 而且:C 会:W 说:V 汉语:O|Tā búdàn huì shuō Yīngyǔ, érqiě huì shuō Hànyǔ|He speaks not only English but also Chinese|Он говорит не только по-английски, но и по-китайски', '这儿:P 不但:C 很:D 漂亮:A 而且:C 很:D 安静:A|Zhèr búdàn hěn piàoliang, érqiě hěn ānjìng|It is not only beautiful here but also quiet|Здесь не только красиво, но и тихо']],
  ['🔑', ['Conditions: 只要…就… / 只有…才…', 'Условия: 只要…就… / 只有…才…'], '只要 V 就 V', ['只要 … 就 … means “as long as” (an easy condition). 只有 … 才 … means “only if” (the one necessary condition).', '只要 … 就 … — «достаточно, чтобы» (лёгкое условие). 只有 … 才 … — «только если» (единственное условие).'], ['只要:C 努力:V 就:D 能:W 学:V 好:R|Zhǐyào nǔlì jiù néng xué hǎo|As long as you work hard, you can learn it well|Если стараться, можно хорошо выучить', '只有:C 多:D 练习:V 才:D 能:W 说:V 好:R|Zhǐyǒu duō liànxí cái néng shuō hǎo|Only by practising a lot can you speak well|Только много практикуясь, можно хорошо говорить']],
  ['🌐', ['No matter…: 无论 / 不管…都…', 'Неважно…: 无论 / 不管…都…'], '无论 Q 都 V', ['无论 or 不管 + a question word or “A or B” means “no matter …”. 都 follows in the result.', '无论 или 不管 + вопросительное слово или «A или B» значит «неважно …». В результате стоит 都.'], ['无论:C 谁:Q 都:D 可以:W 来:V|Wúlùn shéi dōu kěyǐ lái|No matter who, anyone may come|Неважно кто, прийти может любой', '不管:C 天气:S 怎么样:Q 我:S 都:D 去:V|Bùguǎn tiānqì zěnmeyàng, wǒ dōu qù|No matter the weather, I will go|Какая бы ни была погода, я пойду']],
  ['🙃', ['Even if: 即使…也…', 'Даже если: 即使…也…'], '即使 V 也 V', ['即使 means “even if” (a hypothesis). 也 follows: the result stays the same.', '即使 — «даже если» (предположение). Дальше 也: результат не меняется.'], ['即使:C 下雨:V 我们:S 也:D 去:V|Jíshǐ xiàyǔ, wǒmen yě qù|Even if it rains, we will go|Даже если пойдёт дождь, мы пойдём', '即使:C 很:D 累:A 他:S 也:D 不:N 休息:V|Jíshǐ hěn lèi, tā yě bù xiūxi|Even if he is tired, he won’t rest|Даже если он устал, он не отдыхает']],
  ['🔓', ['Can / cannot: 得 and 不', 'Могу / не могу: 得 и 不'], 'S V 得 R', ['Put 得 (can) or 不 (cannot) between a verb and its result: 听得懂 can understand, 听不懂 cannot.', 'Поставьте 得 (могу) или 不 (не могу) между глаголом и результатом: 听得懂 — понимаю, 听不懂 — не понимаю.'], ['我:S 听:V 不:N 懂:R|Wǒ tīng bu dǒng|I can’t understand (by listening)|Я не понимаю на слух', '你:S 看:V 得:X 见:R 吗:X|Nǐ kàn de jiàn ma?|Can you see it?|Ты это видишь?']],
  ['🧭', ['Direction: 来 / 去', 'Направление: 来 / 去'], 'S V R 来', ['Direction words after a verb show movement: 上 up, 下 down, 进 in, 出 out, 回 back, then 来 (toward the speaker) or 去 (away).', 'Слова направления после глагола показывают движение: 上 вверх, 下 вниз, 进 внутрь, 出 наружу, 回 назад, затем 来 (к говорящему) или 去 (от него).'], ['他:S 走:V 进:R 教室:P 来:R 了:X|Tā zǒu jìn jiàoshì lái le|He walked into the classroom|Он вошёл в класс', '你:S 拿:V 出:R 书:O 来:R|Nǐ ná chū shū lái|Take out the book|Достань книгу']],
  ['🙏', ['Making / letting: 让 and 使', 'Заставлять / позволять: 让 и 使'], 'S 让 O V', ['让 and 使 mean “make” or “let”. 使 is more formal and often used with feelings.', '让 и 使 значат «заставить» или «позволить». 使 более официально, часто с эмоциями.'], ['这件事:S 让:B 我:O 很:D 高兴:A|Zhè jiàn shì ràng wǒ hěn gāoxìng|This made me very happy|Это очень меня обрадовало', '妈妈:S 不:N 让:B 我:O 玩:V 游戏:O|Māma bú ràng wǒ wán yóuxì|Mom doesn’t let me play games|Мама не разрешает мне играть в игры']],
  ['🎓', ['For…: 对…来说', 'Для…: 对…来说'], '对 S 来说 S V A', ['对 … 来说 means “for …, as far as … is concerned”. It gives a point of view.', '对 … 来说 значит «для …, с точки зрения …». Показывает точку зрения.'], ['对:C 我:S 来说:C 汉语:S 很:D 难:A|Duì wǒ láishuō, Hànyǔ hěn nán|For me, Chinese is difficult|Для меня китайский труден', '对:C 孩子:S 来说:C 睡觉:S 很:D 重要:A|Duì háizi láishuō, shuìjiào hěn zhòngyào|For children, sleep is important|Для детей сон важен']],
  ['🚧', ['Otherwise: 否则 / 不然', 'Иначе: 否则 / 不然'], 'S V 否则 S V', ['否则 and 不然 mean “otherwise”. They warn what happens if you don’t.', '否则 и 不然 значат «иначе». Они предупреждают о последствиях.'], ['快:D 走:V 吧:X 否则:C 会:W 迟到:V|Kuài zǒu ba, fǒuzé huì chídào|Hurry, otherwise we will be late|Идём скорее, иначе опоздаем', '你:S 得:W 早:D 睡:V 不然:C 会:W 累:A|Nǐ děi zǎo shuì, bùrán huì lèi|Go to bed early or you will be tired|Ложись рано, иначе будешь уставшим']],
  ['🤨', ['Surely not…?: 难道', 'Неужели…?: 难道'], '难道 S V 吗', ['难道 … 吗 turns a question into “surely not …?”, showing surprise or doubt.', '难道 … 吗 превращает вопрос в «неужели …?», выражая удивление или сомнение.'], ['难道:D 你:S 不:N 知道:V 吗:X|Nándào nǐ bù zhīdào ma?|Don’t tell me you don’t know?|Неужели ты не знаешь?', '难道:D 他:S 忘:V 了:X 吗:X|Nándào tā wàng le ma?|Could he really have forgotten?|Неужели он забыл?']],
  ['🙌', ['Even though: 尽管…但是…', 'Несмотря на: 尽管…但是…'], '尽管 S V 但是 S V', ['尽管 means “even though” and states a real fact. 即使 is hypothetical; 尽管 is real.', '尽管 — «несмотря на то что», о реальном факте. 即使 — предположение, 尽管 — реальность.'], ['尽管:C 很:D 忙:A 他:S 还是:D 来:V 了:X|Jǐnguǎn hěn máng, tā háishi lái le|Even though he was busy, he still came|Хотя он был занят, он всё же пришёл', '尽管:C 下雨:V 比赛:S 还是:D 开始:V 了:X|Jǐnguǎn xiàyǔ, bǐsài háishi kāishǐ le|Even though it rained, the match still started|Несмотря на дождь, матч всё же начался']],
  ['⚖️', ['On the one hand: 一方面…另一方面…', 'С одной стороны: 一方面…另一方面…'], '一方面 V 另一方面 V', ['Presents two sides: 一方面 “on the one hand”, 另一方面 “on the other hand”.', 'Показывает две стороны: 一方面 «с одной стороны», 另一方面 «с другой стороны».'], ['一方面:C 我:S 想:W 去:V 另一方面:C 我:S 没:N 时间:O|Yì fāngmiàn wǒ xiǎng qù, lìng yì fāngmiàn wǒ méi shíjiān|On the one hand I want to go, on the other I have no time|С одной стороны, я хочу пойти, с другой — у меня нет времени', '这个工作:S 一方面:C 很:D 累:A 另一方面:C 钱:S 很:D 多:A|Zhège gōngzuò yì fāngmiàn hěn lèi, lìng yì fāngmiàn qián hěn duō|This job is tiring on one hand, but pays a lot on the other|С одной стороны, эта работа утомительная, с другой — за неё много платят']]
];

GRAM[5] = [["🧭", ["About / regarding: 对于 / 关于", "О / относительно: 对于 / 关于"], "关于 O S V", ["关于 introduces the topic (“about …”), 对于 introduces the object of an attitude (“as for …, towards …”). Both usually open the sentence and are followed by a comma or by the subject.", "关于 вводит тему («о …»), 对于 — предмет отношения («что касается …, по отношению к …»). Обычно они стоят в начале предложения, за ними — запятая или подлежащее."], ["关于:C 旅行:O 我:S 有:V 很多:A 想法:O|Guānyú lǚxíng wǒ yǒu hěn duō xiǎngfǎ|About travel, I have a lot of ideas|О путешествиях у меня много мыслей", "对于:C 这:D 个:M 问题:O 他:S 没有:N 意见:O|Duìyú zhè ge wèntí tā méiyǒu yìjiàn|As for this question, he has no opinion|Что касается этого вопроса, у него нет мнения"]], ["😲", ["Unexpectedly: 居然 / 竟然", "Неожиданно: 居然 / 竟然"], "S 居然 V O", ["居然 and 竟然 go before the verb and show surprise that something happened (or did not happen): “to my surprise, actually …”.", "居然 и 竟然 стоят перед глаголом и выражают удивление: «к моему удивлению, на самом деле …»."], ["他:S 居然:D 忘:V 了:X 我:O 的:X 生日:O|Tā jūrán wàng le wǒ de shēngrì|He actually forgot my birthday|Он умудрился забыть мой день рождения", "这么:D 难:A 的:X 题:O 她:S 竟然:D 做:V 对:A 了:X|Zhème nán de tí tā jìngrán zuò duì le|She actually solved such a hard problem|Такую трудную задачу она, как ни странно, решила верно"]], ["⚖️", ["Rather than: 与其…不如…", "Чем …, лучше …: 与其…不如…"], "与其 V 不如 V", ["与其 A 不如 B compares two choices and prefers B: “rather than A, it is better to B”.", "与其 A 不如 B сравнивает два варианта и выбирает B: «чем A, лучше уж B»."], ["与其:C 等:V 别人:O 帮忙:V 不如:C 自己:S 做:V|Yǔqí děng biéren bāngmáng bùrú zìjǐ zuò|Rather than wait for others to help, do it yourself|Чем ждать помощи от других, лучше сделать самому"]], ["♾️", ["No matter: 无论…都…", "Независимо от …: 无论…都…"], "无论 Q 都 V", ["无论 sets up a range of possibilities (often with a question word or A还是B), and 都 or 也 in the second part says the result is the same in every case.", "无论 задаёт набор возможностей (часто с вопросительным словом или A还是B), а 都 или 也 во второй части говорит, что результат везде одинаков."], ["无论:C 天气:S 怎么样:Q 我们:S 都:D 要:W 去:V|Wúlùn tiānqì zěnmeyàng wǒmen dōu yào qù|No matter what the weather is like, we are going|Какая бы ни была погода, мы пойдём"]]];

GRAM[5] = GRAM[5].concat(window.__G5B || []);

/* ---- Games ---- */
STR.en.games = 'Games'; STR.ru.games = 'Игры'; STR.en.ttl_games = 'Games'; STR.ru.ttl_games = 'Игры';
S2('g1', 'Find the character', 'Найди иероглиф'); S2('g1d', 'You get pinyin and meaning. Pick the right character from 3 options.', 'Даны пиньинь и значение. Выберите правильный иероглиф из 3 вариантов.');
S2('g2', 'Find the meaning', 'Найди значение'); S2('g2d', 'You get a character. Pick its pinyin and meaning from 3 options.', 'Дан иероглиф. Выберите его пиньинь и значение из 3 вариантов.');
S2('g3', 'Build the character', 'Собери иероглиф'); S2('g3d', 'You get the keys, the pinyin and the meaning. Put every key in its correct position.', 'Даны ключи, пиньинь и значение. Поставьте каждый ключ на правильное место.');
S2('g4', 'Finish the character', 'Допиши иероглиф'); S2('g4d', 'Part of a character is already written. Write the missing strokes in the right order. A wrong stroke or a wrong order counts as a mistake.', 'Часть иероглифа уже написана. Допишите недостающие черты в правильном порядке. Неверная черта или неверный порядок считаются ошибкой.');
S2('gfin', 'Write the missing strokes in order', 'Допишите недостающие черты по порядку'); S2('gfin2', 'Strokes to write: %n%. A hint costs +3 s.', 'Осталось написать черт: %n%. Подсказка стоит +3 с.');
S2('gstart', 'Start', 'Начать'); S2('gpr', 'Personal record', 'Личный рекорд'); S2('gnone', 'No record yet', 'Рекорда пока нет'); S2('gpen', 'Timer starts at Start. +3 s for every mistake.', 'Таймер запускается кнопкой «Начать». +3 с за каждую ошибку.');
S2('gtime', 'Time', 'Время'); S2('gmist', 'Mistakes', 'Ошибки'); S2('gnew', '🏆 New personal record!', '🏆 Новый личный рекорд!'); S2('gagain', 'Play again', 'Играть снова'); S2('gback', 'Back to games', 'К играм');
S2('gfind', 'Which character is this?', 'Какой это иероглиф?'); S2('gpick', 'Pick the pinyin and meaning', 'Выберите пиньинь и значение'); S2('gtap', 'Tap a key, then tap where it belongs', 'Нажмите на ключ, затем на место, куда он подходит'); S2('gtasks', 'tasks', 'заданий'); S2('gnoq', 'Not enough learned words yet. Finish a few lesson bites or tick words in Vocabulary, then come back.', 'Пока мало выученных слов. Пройдите несколько частей урока или отметьте слова в словаре и возвращайтесь.');
S2('glevel', 'Choose your level. Earlier levels are included.', 'Выберите уровень. Предыдущие уровни тоже включены.'); S2('gnolv', 'pick a level first', 'сначала выберите уровень');
var gamesEl = mk('div'); gamesEl.hidden = true; document.getElementById('page').appendChild(gamesEl);
var GT = null, GNUM = [0, 10, 10, 6, 12], GICO = ['', '🔍', '🧠', '🧩', '✍️'];
function fmt(ms) { var s = ms / 1000, m = Math.floor(s / 60), r = s - m * 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r.toFixed(1); }
function prOf(k, lv) { var b = lv ? (PROG.games || {})[k + '_' + lv] : null; return b != null ? fmt(b) : t2('gnone'); }
function gpool(L) {
  var lv = [1, 2, 3, 4, 5, 6].filter(function (n) { return LVW[n] && n <= L; }); var seen = {}, out = [];
  /* only words ticked in Vocabulary (you cannot write or recognise a word you have not learned) */
  lv.forEach(function (n) { ((typeof learned === 'object' && learned[n]) || []).forEach(function (w) { if (WORDS[w] && !seen[w]) { seen[w] = 1; out.push(w); } }); }); return out;
}
/* too few ticked words: add easy HSK 1 words (from the first lessons) until there are enough for the game */
function gtop(pool, pick, min) {
  var have = pick(pool).length; if (have >= min) return pool;
  var seen = {}, easy = []; pool.forEach(function (w) { seen[w] = 1; });
  (TOPS[1] || []).slice(0, 8).forEach(function (T) { shuf(String(T[5] || '').split(' ')).forEach(function (w) { if (w && WORDS[w] && !seen[w]) { seen[w] = 1; easy.push(w); } }); });
  (LVW[1] || []).forEach(function (w) { if (WORDS[w] && !seen[w]) { seen[w] = 1; easy.push(w); } });
  var out = pool.slice();
  for (var i = 0; i < easy.length && pick(out).length < min; i++) out.push(easy[i]);
  return out;
}
function mean1(w) { return wm(w).split(';').slice(0, 2).join(';').trim(); }
function renderGames() {
  clearInterval(GT); GT = null; gamesEl.className = ''; gamesEl.textContent = '';
  [1, 2, 3, 4].forEach(function (k) {
    var b = mk('button', 'item'), bx = mk('span', 'lbox'); bx.append(mk('span', 'name', t2('g' + k)), mk('span', 'desc', GNUM[k] + ' ' + t2('gtasks')));
    b.append(mk('span', 'licon', GICO[k]), bx); b.addEventListener('click', function () { playGame(k); window.scrollTo(0, 0); }); gamesEl.appendChild(b);
  });
}
function gchoose(host, prompt, opts, ans, ok, bad) {
  host.textContent = ''; host.appendChild(prompt); var box = mk('div', 'opts'); box.style.gridTemplateColumns = '1fr'; host.appendChild(box);
  opts.forEach(function (o) {
    var b = mk('button', 'opt2'), l = mk('span', 'ol', o.l); if (o.z) { l.lang = 'zh'; l.style.fontSize = '34px'; } b.appendChild(l); if (o.s) b.appendChild(mk('span', 'os', o.s));
    b.addEventListener('click', function () { if (b.disabled) return; if (o.v === ans) { b.classList.add('ok'); [].forEach.call(box.children, function (x) { x.disabled = true; }); setTimeout(ok, 380); } else { b.classList.add('bad'); b.disabled = true; bad(); } });
    box.appendChild(b);
  });
}
function parseIDS(w) {
  var s = (info(w) || {}).i || '', m = /^(⿰|⿱|⿲|⿳)([\u3400-\u9fff]{2,3})$/.exec(s); if (!m) return null;
  var n = (m[1] === '⿰' || m[1] === '⿱') ? 2 : 3; return m[2].length === n ? { op: m[1], parts: m[2].split('') } : null;
}
function buildEx(host, w, ok, bad) {
  var D = parseIDS(w), vert = D.op === '⿱' || D.op === '⿳', sel = null, left = D.parts.length; host.textContent = '';
  var pq = mk('div', 'qp'); pq.append(mk('p', 'qt', t2('gtap')), mk('div', 'py', WORDS[w][1]), mk('div', 'mean', mean1(w))); host.appendChild(pq);
  var tiles = mk('div', 'frow'); tiles.style.justifyContent = 'center'; var sb = mk('div', 'sbox' + (vert ? ' v' : ''));
  D.parts.forEach(function (p) { var s = mk('button', 'slot'); s._need = p; s.addEventListener('click', function () {
    if (!sel || s.classList.contains('ok')) return;
    if (sel._g === s._need) { s.textContent = sel._g; s.classList.add('ok'); sel.disabled = true; sel.classList.remove('sel'); sel = null; if (--left === 0) { sb.classList.add('done'); var big = mk('div', 'exz sent', w); big.lang = 'zh'; big.style.textAlign = 'center'; host.appendChild(big); setTimeout(ok, 700); } }
    else { bad(); s.classList.add('bad'); setTimeout(function () { s.classList.remove('bad'); }, 350); sel.classList.remove('sel'); sel = null; }
  }); sb.appendChild(s); });
  shuf(D.parts.slice()).forEach(function (p) {
    var t = mk('button', 'ktile'), g = mk('b', '', p); g.lang = 'zh'; t.appendChild(g); t._g = p; var cp = cpOf(p); if (cp && cp[1]) { var sm = mk('small'); sm.appendChild(tl(cp[1].split(';')[0].slice(0, 22))); t.appendChild(sm); }
    t.addEventListener('click', function () { if (t.disabled) return; if (sel) sel.classList.remove('sel'); sel = t; t.classList.add('sel'); }); tiles.appendChild(t);
  });
  host.append(tiles, sb); ruFill(host);
}
function playGame(k) {
  clearInterval(GT); gamesEl.className = ''; gamesEl.textContent = ''; var c = mk('div', 'tcard'); c.append(mk('span', 'tem', GICO[k]), mk('h3', 'sec', t2('g' + k)), mk('div', 'bub', t2('g' + k + 'd')), mk('div', 'bub', GNUM[k] + ' ' + t2('gtasks') + ' · ' + t2('gpen')), mk('p', 'qt', t2('glevel')));
  var lvw = mk('div', 'opts'), pl = mk('div', 'bub'), chosen = 0, sb = mk('button', 'start', t2('gstart')); lvw.style.gridTemplateColumns = 'repeat(3,1fr)'; pl.textContent = '🏆 ' + t2('gpr') + ': ' + t2('gnolv'); sb.disabled = true;
  for (var n = 1; n <= 6; n++) (function (n) {
    var ok = !!LVW[n], b = mk('button', 'opt2'); b.appendChild(mk('span', 'ol', 'HSK ' + n)); if (!ok) { b.appendChild(mk('span', 'os', '🔒')); b.style.opacity = '.4'; b.style.filter = 'grayscale(1)'; }
    b.addEventListener('click', function () { if (!ok) { say2(lang === 'ru' ? 'Этот уровень скоро появится' : 'This level is coming soon'); return; } [].forEach.call(lvw.children, function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); chosen = n; pl.textContent = '🏆 ' + t2('gpr') + ' (HSK ' + n + '): ' + prOf(k, n); sb.disabled = false; });
    lvw.appendChild(b);
  })(n);
  c.append(lvw, pl); sb.addEventListener('click', function () { if (!chosen) return; if (k === 3 || k === 4) ensureDB().then(function () { begin(k, chosen); }); else begin(k, chosen); }); gamesEl.append(c, sb);
}
/* Finish the character: single characters of these levels with 3+ strokes in the stroke data */
function finPool(pool) {
  var seen = {}, out = [];
  pool.forEach(function (w) { for (var i = 0; i < w.length; i++) { var c = w[i], D; if (seen[c]) continue; seen[c] = 1; D = info(c); if (D && D.m && D.m.length >= 3 && D.m.length <= 16) out.push(c); } });
  return out;
}
function finishEx(host, ch, ok, bad) {
  host.textContent = '';
  var N = info(ch).m.length, miss = Math.min(N - 1, 2 + Math.floor(Math.random() * Math.max(1, Math.ceil(N * 0.6) - 1))), from = N - miss;
  var pq = mk('div', 'qp'), sub = mk('p', '', t2('gfin2').replace('%n%', miss)); sub.style.cssText = 'margin:4px 0 0;font-size:14px;color:var(--muted)'; pq.style.cssText = 'min-height:0;height:auto;padding:12px 14px'; pq.append(mk('p', 'qt', t2('gfin')), sub); host.appendChild(pq);
  var box = mk('div'); box.dataset.ch = ch; host.appendChild(box);
  window.zhWritePad(box, ch, function () { setTimeout(ok, 900); }, { from: from, outline: false, onMiss: bad, noRedo: true });
}
function begin(k, L) {
  if (k === 4 && window.zhStrokesOK && !zhStrokesOK()) { gamesEl.className = ''; gamesEl.textContent = ''; gamesEl.appendChild(zhStrokeLock()); return; }
  function pick(p) { return k === 3 ? p.filter(function (w) { return w.length === 1 && parseIDS(w); }) : k === 4 ? finPool(p) : p; }
  var pool = gtop(gpool(L), pick, Math.max(GNUM[k], 8)), items = shuf(pick(pool).slice()), N = Math.min(GNUM[k], items.length), qi = 0, pen = 0, t0 = Date.now();
  gamesEl.className = 'gplay' + (k === 3 ? ' g3' : k === 4 ? ' g4' : ''); gamesEl.textContent = ''; if (!N) { gamesEl.appendChild(mk('div', 'bub', t2('gnoq'))); return; } items = items.slice(0, N);
  var hdr = mk('div', 'lbar'), tmr = mk('b', '', fmt(0)), trk = mk('span', 'pbt'), fl = mk('span', 'pbf'), cnt = mk('span', 'pc'), host = mk('div'); tmr.style.minWidth = '70px'; trk.appendChild(fl); hdr.append(tmr, trk, cnt);
  var prl = mk('p', 'qt', 'HSK ' + L + ' · 🏆 ' + t2('gpr') + ': ' + prOf(k, L)); prl.style.marginTop = '8px'; gamesEl.append(hdr, prl, host);
  function el() { return Date.now() - t0 + pen * 3000; } clearInterval(GT); GT = setInterval(function () { tmr.textContent = fmt(el()); }, 100);
  function bad() { pen++; tmr.textContent = fmt(el()); }
  function next() {
    if (qi >= N) return finish(); var w = items[qi]; fl.style.width = Math.round(100 * qi / N) + '%'; cnt.textContent = (qi + 1) + '/' + N; var prompt = mk('div', 'qp');
    function adv() { qi++; next(); }
    if (k === 1) {
      prompt.append(mk('p', 'qt', t2('gfind')), mk('div', 'py', WORDS[w][1]), mk('div', 'mean', mean1(w)));
      var same = pool.filter(function (x) { return x !== w && x.length === w.length; }), alt = same.length >= 2 ? same : pool.filter(function (x) { return x !== w; });
      gchoose(host, prompt, shuf([w].concat(shuf(alt.slice()).slice(0, 2))).map(function (x) { return { v: x, l: x, z: 1 }; }), w, adv, bad);
    } else if (k === 2) {
      var big = mk('div', 'exz sent', w); big.lang = 'zh'; big.style.textAlign = 'center'; prompt.append(mk('p', 'qt', t2('gpick')), big);
      var alt2 = shuf(pool.filter(function (x) { return x !== w && norm(WORDS[x][1]) !== norm(WORDS[w][1]); })).slice(0, 2);
      gchoose(host, prompt, shuf([w].concat(alt2)).map(function (x) { return { v: x, l: WORDS[x][1], s: mean1(x) }; }), w, adv, bad);
    } else if (k === 4) finishEx(host, w, adv, bad);
    else buildEx(host, w, adv, bad);
  }
  function finish() {
    clearInterval(GT); var tot = el(), best = (PROG.games || {})[k + '_' + L], isNew = best == null || tot < best; PROG.games = PROG.games || {}; if (isNew) PROG.games[k + '_' + L] = tot; sv2(); try { if (best != null && tot < best && window.zhStarEvent) window.zhStarEvent('game'); } catch (e) {} gamesEl.className = ''; gamesEl.textContent = '';
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', isNew ? '🏆' : '⏱️'), mk('h3', 'sec', t2('gtime') + ': ' + fmt(tot)), mk('div', 'bub', t2('gmist') + ': ' + pen + ' (+' + (pen * 3) + ' s)'), mk('div', 'bub', 'HSK ' + L + ' · 🏆 ' + t2('gpr') + ': ' + prOf(k, L)));
    if (isNew) c.appendChild(mk('div', 'bub', t2('gnew')));
    var a = mk('button', 'start', t2('gagain')), b = mk('button', 'start', t2('gback')); b.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)'; a.addEventListener('click', function () { begin(k, L); window.scrollTo(0, 0); }); b.addEventListener('click', function () { renderGames(); window.scrollTo(0, 0); }); gamesEl.append(c, a, b);
  }
  next();
}
(function () {
  var tb = document.getElementById('trBtn'), gb = mk('button', 'lvhead'); gb.id = 'gmBtn'; gb.innerHTML = '<span class="name" data-i18n="games">Games</span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  tb.parentNode.insertBefore(gb, tb); gb.addEventListener('click', function () { show('games'); });
})();
var _show4 = show;
show = function (v) {
  var mg = v === 'games'; if (!mg) clearInterval(GT);
  _show4(v); gamesEl.hidden = !mg; aiEl.hidden = v !== 'ai'; if (v === 'ai') renderAI();
  if (mg) { document.getElementById('title').textContent = t2('g0') === 'v2_g0' ? tr('ttl_games') : tr('ttl_games'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; renderGames(); }
};
document.addEventListener('click', function (e) { if (e.target === back && current === 'games') { e.stopImmediatePropagation(); if (GT) { clearInterval(GT); GT = null; renderGames(); } else if (gamesEl.querySelector('.tcard')) { renderGames(); } else show(null); window.scrollTo(0, 0); } }, true);

  /* ===== v6: motion system ===== */
(function () {
  var lk = document.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@500;700&family=Noto+Sans+SC:wght@700&family=Manrope:wght@400;500;600;700;800&display=swap'; document.head.appendChild(lk);
})();
var RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), NAV = 'f', SKIPOBS = false, TABI = 0;
function motion(el, kf, opt) { if (RM || !el || !el.animate) return null; return el.animate(kf, opt); }
document.addEventListener('pointerdown', function (e) {
  var t = e.target && e.target.closest ? e.target : null; if (!t) return;
  if (t.closest('#back')) NAV = 'b';
  if (RM) return; var b = t.closest('.item,.start,.opt2,.tab,.goal,.back,.chip,.ktile,.slot,.qmark'); if (!b || b.disabled) return;
  var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, d = document.createElement('span'); d.className = 'ripple';
  d.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px'; b.appendChild(d);
  var a = d.animate([{ transform: 'scale(0)', opacity: .28 }, { transform: 'scale(1)', opacity: 0 }], { duration: 650, easing: 'ease-out' }); a.onfinish = function () { d.remove(); };
}, true);
var barIn = document.querySelector('.bar-in'), pill = document.createElement('span'); pill.className = 'pill'; barIn.insertBefore(pill, barIn.firstChild); pill._init = false;
function movePill() {
  var t = barIn.querySelector('.tab.on'); if (!t || !barIn.offsetWidth) return;
  if (!pill._init) { pill.style.transition = 'none'; }
  pill.style.width = t.offsetWidth + 'px'; pill.style.height = t.offsetHeight + 'px'; pill.style.transform = 'translate(' + t.offsetLeft + 'px,' + t.offsetTop + 'px)';
  if (!pill._init) { void pill.offsetWidth; pill.style.transition = ''; pill._init = true; }
}
window.addEventListener('resize', function () { pill._init = false; movePill(); }); window.addEventListener('load', function () { pill._init = false; movePill(); });
function stagger(host) {
  if (RM || !host) return; var kids = [];
  [].forEach.call(host.children, function (v) { if (v.hidden) return; if (v.children.length > 1 && v.children.length < 60) [].push.apply(kids, v.children); else kids.push(v); });
  kids.slice(0, 14).forEach(function (k, i) { motion(k, [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 90 + i * 48, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); });
}
var _show5 = show;
show = function (v) {
  var dir = NAV; NAV = 'f'; var ti = v === 'profile' ? 2 : v === 'settings' ? 1 : 0; if (ti !== TABI) dir = ti > TABI ? 'f' : 'b'; TABI = ti;
  SKIPOBS = true; Promise.resolve().then(function () { SKIPOBS = false; });
  var prevView = current; _show5(v);
  if (current === prevView) return;
  var host = document.getElementById(v ? 'page' : 'menu');
  motion(host, [{ opacity: 0, transform: 'translateX(' + (dir === 'b' ? -26 : 26) + 'px)', clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, transform: 'none', clipPath: 'inset(0 0 0% 0)' }], { duration: 560, easing: 'cubic-bezier(.22,1,.36,1)' });
  stagger(host); requestAnimationFrame(movePill); setTimeout(movePill, 700);
};
var SEL = '.tcard,.qp,.ex,.item,.bub,.opts,.tiles,.start,.chip,.ktile,.slot,.fb,.answer,.bank,.sbox,.gp,.list,.info';
new MutationObserver(function (recs) {
  if (SKIPOBS || RM) return; var n = 0;
  recs.forEach(function (r) { [].forEach.call(r.addedNodes, function (el) {
    if (el.nodeType !== 1 || el.classList.contains('ripple') || !el.matches(SEL) || n > 14) return;
    motion(el, [{ opacity: 0, transform: 'translateY(14px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(n, 8) * 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); n++;
  }); });
}).observe(document.getElementById('page'), { childList: true, subtree: true });

  /* ===== v7: scene, word of the day, icons ===== */
S2('wotd', 'Word of the day', 'Слово дня');
(function () {
  function roof(cx, y, hw) { return 'M' + (cx - hw - 10) + ' ' + (y - 5) + 'Q' + (cx - hw - 2) + ' ' + (y + 3) + ' ' + (cx - hw + 10) + ' ' + y + 'L' + (cx - hw / 3) + ' ' + (y - 14) + 'L' + (cx + hw / 3) + ' ' + (y - 14) + 'L' + (cx + hw - 10) + ' ' + y + 'Q' + (cx + hw + 2) + ' ' + (y + 3) + ' ' + (cx + hw + 10) + ' ' + (y - 5) + 'Q' + (cx + hw) + ' ' + (y - 4) + ' ' + (cx + hw - 8) + ' ' + (y + 3) + 'L' + (cx - hw + 8) + ' ' + (y + 3) + 'Q' + (cx - hw) + ' ' + (y - 4) + ' ' + (cx - hw - 10) + ' ' + (y - 5) + 'Z'; }
  var g = `<circle cx='312' cy='58' r='26' style='fill:var(--seal)' opacity='.55'/><path d='M0 240V172Q40 122 80 160T150 150Q190 100 240 150T330 140Q370 120 400 150V240Z' opacity='.45'/><path d='M0 240V204Q60 170 120 198T240 192Q300 162 400 202V240Z' opacity='.7'/>`;
  var cx = 112, y0 = 206, i, w, yy;
  g += `<rect x='${cx - 44}' y='${y0}' width='88' height='10'/>`;
  for (i = 0; i < 5; i++) { w = 36 - i * 5; yy = y0 - i * 26; g += `<rect x='${cx - w + 8}' y='${yy - 16}' width='${2 * w - 16}' height='16'/><path d='${roof(cx, yy - 16, w)}'/>`; }
  g += `<rect x='${cx - 1.5}' y='46' width='3' height='26'/><circle cx='${cx}' cy='44' r='3'/>`;
  var px = 298; g += `<rect x='${px - 38}' y='${y0}' width='76' height='10'/>`;
  [-30, -14, 10, 26].forEach(function (d) { g += `<rect x='${px + d - 2}' y='180' width='4' height='26'/>`; });
  g += `<path d='${roof(px, 180, 34)}'/><rect x='${px - 14}' y='150' width='28' height='16'/><path d='${roof(px, 150, 24)}'/><rect x='${px - 1.5}' y='122' width='3' height='14'/>`;
  var sc = document.createElement('div'); sc.id = 'scene'; sc.setAttribute('aria-hidden', 'true');
  sc.innerHTML = `<svg viewBox='0 0 400 240' preserveAspectRatio='xMidYMax slice' fill='currentColor'>${g}</svg>`; document.body.appendChild(sc);
  [].forEach.call(document.querySelectorAll('#menu .lvhead'), function (b) { b.classList.add(b.id === 'trBtn' ? 'ic-t' : b.id === 'gmBtn' ? 'ic-g' : 'ic-l'); });
})();
var wotd = document.createElement('button'); wotd.className = 'wotd';
function paintWotd() {
  var day = Math.floor(Date.now() / 864e5), w, lv, st = null; try { st = JSON.parse(localStorage.getItem('zh-wotd')); } catch (e) {}
  /* the learner's own level: the level chosen at sign-up, or a higher one they have unlocked by passing exams */
  var L = 1; try { var pf = loadProfile(); if (pf && pf.level) L = +pf.level || 1; } catch (e) {}
  for (var n2 = 2; n2 <= 6; n2++) if (PASSED[n2 - 1] || ((PROG.exam || {})[n2 - 1] || 0) >= 0.8) L = Math.max(L, n2);
  if (!LVW[L] || !LVW[L].length) L = 1;
  if (st && st.d === day && st.L === L && WORDS[st.w]) { w = st.w; lv = st.n; } else {
    var pool = [], all = []; (LVW[L] || []).forEach(function (x) { if (!WORDS[x]) return; all.push([x, L]); if ((learned[L] || []).indexOf(x) < 0) pool.push([x, L]); });
    var src = pool.length ? pool : all; if (!src.length) return; var it = src[(day * 2654435761 >>> 0) % src.length]; w = it[0]; lv = it[1]; try { localStorage.setItem('zh-wotd', JSON.stringify({ d: day, w: w, n: lv, L: L })); } catch (e) {}
  }
  wotd.textContent = '';
  var z = mk('span', 'wz', w), b = mk('span', 'wb'); z.lang = 'zh'; b.append(mk('span', 'wp', WORDS[w][1]), mk('span', 'wm', mean1(w))); var hd = mk('span', 'wl'); hd.append(mk('span', '', t2('wotd')), mk('span', 'wlv', 'HSK ' + lv)); wotd.append(hd, z, b); wotd.onclick = function () { openHz(w); };
}
(function () { var m = document.getElementById('menu'), g = m.querySelector('.greet'); if (g) g.parentNode.insertBefore(wotd, g.nextSibling); else m.insertBefore(wotd, m.firstChild); })();
var _show6 = show;
show = function (v) { _show6(v); if (!v) paintWotd(); };
