/* ===== Review lessons =====
   HSK 4 lessons 17 and 32 lost all their words when words moved to HSK 5. Progress is saved by lesson number, so no lesson
   may be removed or moved: these two are review lessons instead. They repeat words taught in the lessons before them, so no
   word, word position, level total or saved lesson changes, and a learner who had finished the empty lesson keeps it.
   12 words = 3 bites (a half-done empty lesson, 1 of 2 steps, never shows less than before). T.rev = no "New word" cards.
   lessons.js builds the bites from the same data as every lesson: words, explanations and examples (EN here, RU beside it). */
(function () {
  function put(n, i, t, words, secs) {
    var T = TOPS[n][i]; if (!T || (T[5] || '').trim()) return;   /* only ever fill an empty lesson */
    T[0] = t[0]; T[1] = t[1]; T[2] = t[2]; T[3] = t[3]; T[4] = t[4]; T[5] = words; T.rev = 1;
    DEEPL[n][i] = secs.map(function (s) { return [s.en[0], s.en[1], s.ex.map(function (e) { return e.slice(0, 3).join('|'); })]; });
    RULS[n][i] = secs.map(function (s) { return [s.ru[0], s.ru[1], s.ex.map(function (e) { return e[3]; })]; });
  }
  put(4, 16, ['复习（一）', 'Review: lessons 1–16', 'Повторение: уроки 1–16', 'Useful words from the lessons before this one.', 'Полезные слова из предыдущих уроков.'],
    '面试 加班 资料 预习 商量 抱歉 误会 礼貌 羡慕 耐心 优点 放松', [
    { en: ['Study and work', '预习 is to look at new material before class, and 复习 is to go over it again afterwards. 资料 are materials or information you read or collect: 学习资料 are study materials. 加班 already contains its object (班, a work shift), so no other object follows it: 他经常加班. With an interview, use 参加面试 (to take part in an interview) or 准备面试 (to prepare for one).'],
      ru: ['Учёба и работа', '预习 – посмотреть новый материал до урока, а 复习 – повторить его после урока. 资料 – материалы или сведения, которые читают или собирают: 学习资料 – учебные материалы. В слове 加班 дополнение уже есть (班, рабочая смена), поэтому другого дополнения после него не бывает: 他经常加班. О собеседовании говорят 参加面试 (участвовать в собеседовании) или 准备面试 (готовиться к нему).'],
      ex: [['我 在 准备 面试', 'Wǒ zài zhǔnbèi miànshì.', 'I am preparing for an interview.', 'Я готовлюсь к собеседованию.'],
        ['爸爸 经常 加班', 'Bàba jīngcháng jiābān.', 'Dad often works overtime.', 'Папа часто работает сверхурочно.'],
        ['请 把 资料 给 我', 'Qǐng bǎ zīliào gěi wǒ.', 'Please give me the materials.', 'Дайте мне, пожалуйста, материалы.'],
        ['老师 让 我们 预习 课文', 'Lǎoshī ràng wǒmen yùxí kèwén.', 'The teacher asked us to prepare the text before class.', 'Учитель попросил нас подготовить текст заранее.']] },
    { en: ['Talking with people', '商量 is to talk something over in order to decide together, and the other person comes first with 跟: 跟你商量这件事. 抱歉 is more formal than 对不起, and 很 makes it stronger: 很抱歉. 误会 is both a verb and a noun: 你误会我了 (you misunderstood me), 这是误会 (this is a misunderstanding). A polite person 有礼貌, a rude one 没有礼貌.'],
      ru: ['Общение с людьми', '商量 – обсудить что-то, чтобы решить вместе, а собеседника ставят впереди с 跟: 跟你商量这件事. 抱歉 звучит официальнее, чем 对不起, а 很 его усиливает: 很抱歉. 误会 бывает и глаголом, и существительным: 你误会我了 (ты меня неправильно понял), 这是误会 (это недоразумение). О вежливом человеке говорят 有礼貌, о невежливом – 没有礼貌.'],
      ex: [['我 想 跟 你 商量 这 件 事', 'Wǒ xiǎng gēn nǐ shāngliang zhè jiàn shì.', 'I want to talk this matter over with you.', 'Я хочу обсудить с тобой это дело.'],
        ['很 抱歉 ， 我 来 晚 了', 'Hěn bàoqiàn, wǒ lái wǎn le.', 'I am very sorry, I am late.', 'Прошу прощения, я опоздал.'],
        ['你 误会 我 了', 'Nǐ wùhuì wǒ le.', 'You misunderstood me.', 'Ты меня неправильно понял.'],
        ['他 对 客人 很 有 礼貌', 'Tā duì kèrén hěn yǒu lǐmào.', 'He is very polite to guests.', 'Он очень вежлив с гостями.']] },
    { en: ['Character and feelings', '耐心 and 优点 are things a person has, so they go with 有: 有耐心 (to be patient), 有优点 (to have strong points). The opposite of 优点 is 缺点, a weak point. After 羡慕 comes the person you envy, with no 对 before it: 我羡慕他. 放松 is to relax: 听音乐让我放松 means that music relaxes me.'],
      ru: ['Характер и чувства', '耐心 и 优点 – то, что у человека есть, поэтому они сочетаются с 有: 有耐心 (быть терпеливым), 有优点 (иметь достоинства). Противоположность 优点 – 缺点, недостаток. После 羡慕 сразу идёт тот, кому завидуют, без 对: 我羡慕他. 放松 – расслабляться: 听音乐让我放松 значит, что музыка меня расслабляет.'],
      ex: [['大家 都 羡慕 他', 'Dàjiā dōu xiànmù tā.', 'Everyone envies him.', 'Все ему завидуют.'],
        ['老师 对 我们 很 有 耐心', 'Lǎoshī duì wǒmen hěn yǒu nàixīn.', 'The teacher is very patient with us.', 'Учитель очень терпелив с нами.'],
        ['每 个 人 都 有 优点', 'Měi gè rén dōu yǒu yōudiǎn.', 'Everyone has strong points.', 'У каждого человека есть достоинства.'],
        ['听 音乐 让 我 放松', 'Tīng yīnyuè ràng wǒ fàngsōng.', 'Listening to music relaxes me.', 'Музыка помогает мне расслабиться.']] }]);
  put(4, 31, ['复习（二）', 'Review: lessons 18–31', 'Повторение: уроки 18–31', 'Useful words from the lessons before this one.', 'Полезные слова из предыдущих уроков.'],
    '零食 垃圾 钥匙 座位 堵车 签证 出差 参观 气候 暖和 植物 体检', [
    { en: ['At home and in town', '零食 are snacks eaten between meals, such as crisps or sweets. 座位 is a seat: before you sit down, ask 这个座位有人吗. Keys are counted with 把: 一把钥匙. 垃圾 is rubbish, and 垃圾桶 is the bin it goes into.'],
      ru: ['Дома и в городе', '零食 – перекус между едой, например чипсы или конфеты. 座位 – место, на котором сидят: прежде чем сесть, спросите 这个座位有人吗. Ключи считают словом 把: 一把钥匙. 垃圾 – мусор, а 垃圾桶 – ведро или урна для него.'],
      ex: [['别 吃 太 多 零食', 'Bié chī tài duō língshí.', 'Don’t eat too many snacks.', 'Не ешь слишком много сладостей и чипсов.'],
        ['这里 的 垃圾 太 多 了', 'Zhèlǐ de lājī tài duō le.', 'There is too much rubbish here.', 'Здесь слишком много мусора.'],
        ['我 的 钥匙 在 哪儿', 'Wǒ de yàoshi zài nǎr?', 'Where is my key?', 'Где мой ключ?'],
        ['这 个 座位 有 人 吗', 'Zhè gè zuòwèi yǒu rén ma?', 'Is this seat taken?', 'Это место занято?']] },
    { en: ['On the road', '出差 is to travel for work, and the place comes before it with 去: 去北京出差. 参观 is to visit a place and look around it, such as a school or a factory, but for visiting a person use 看: 去看朋友. 堵车 is said when the traffic is jammed: 路上堵车了. 签证 is a visa, and to apply for one is 办签证.'],
      ru: ['В дороге', '出差 – ехать в командировку, а место ставят впереди с 去: 去北京出差. 参观 – посетить место и осмотреть его, например школу или завод, а о визите к человеку говорят 看: 去看朋友. 堵车 говорят, когда на дороге пробка: 路上堵车了. 签证 – виза, а оформить её – 办签证.'],
      ex: [['因为 堵车 ， 他 迟到 了', 'Yīnwèi dǔchē, tā chídào le.', 'He was late because of a traffic jam.', 'Он опоздал из-за пробки.'],
        ['去 中国 需要 签证 吗', 'Qù Zhōngguó xūyào qiānzhèng ma?', 'Do you need a visa to go to China?', 'Для поездки в Китай нужна виза?'],
        ['爸爸 去 北京 出差 了', 'Bàba qù Běijīng chūchāi le.', 'Dad has gone to Beijing on a business trip.', 'Папа уехал в командировку в Пекин.'],
        ['我们 参观 了 他 的 学校', 'Wǒmen cānguān le tā de xuéxiào.', 'We visited his school.', 'Мы осмотрели его школу.']] },
    { en: ['Nature and health', '气候 is the usual climate of a place, while 天气 is the weather today or this week. 暖和 is pleasantly warm and is said about weather, rooms and clothes, while 热 is already hot. 植物 is the general word for plants, from trees to flowers. 体检 is a medical check-up, and to go for one is 去体检.'],
      ru: ['Природа и здоровье', '气候 – обычный климат какого-то места, а 天气 – погода сегодня или на этой неделе. 暖和 – приятно тёплый, так говорят о погоде, комнате и одежде, а 热 – уже жарко. 植物 – общее слово для растений, от деревьев до цветов. 体检 – медосмотр, а пойти на него – 去体检.'],
      ex: [['这里 的 气候 很 好', 'Zhèlǐ de qìhòu hěn hǎo.', 'The climate here is very good.', 'Здесь очень хороший климат.'],
        ['今天 比 昨天 暖和', 'Jīntiān bǐ zuótiān nuǎnhuo.', 'Today is warmer than yesterday.', 'Сегодня теплее, чем вчера.'],
        ['她 家 有 很 多 植物', 'Tā jiā yǒu hěn duō zhíwù.', 'She has many plants at home.', 'У неё дома много растений.'],
        ['公司 让 我们 去 体检', 'Gōngsī ràng wǒmen qù tǐjiǎn.', 'The company asked us to go for a medical check-up.', 'Компания отправила нас на медосмотр.']] }]);
})();
