/* ===== Hand-written mini-dialogues for HSK 1-2 lessons =====
   Used by lessons.js: each dialogue goes into the first bite of its lesson where the learner knows every character
   (prompt, answer and wrong answers), and the checkpoint test reuses them.
   Entry: [ [prompt lines], answer, [wrong answers], why (en), why (ru) ]
   Line / answer: 'Chinese|pinyin|English|Russian'. Wrong answers: Chinese only.
   On the Speaking page the entries of a lesson are read as one dialogue and the two people take turns asking; a 1 at the end
   of an entry = the same person goes on asking (else the teacher would also be the student). */
window.zhDialogues = {
  '1:0': [
    [['对不起！|Duìbuqǐ!|Sorry!|Извините!'], '没关系。|Méi guānxi.|It doesn’t matter.|Ничего страшного.', ['不客气。', '再见。'],
      '没关系 (it’s OK) answers 对不起 (sorry). 不客气 answers 谢谢.', '没关系 («ничего») – ответ на 对不起 («извините»). 不客气 – ответ на 谢谢.'],
    [['喂，你好！|Wéi, nǐ hǎo!|Hello? (on the phone)|Алло, здравствуйте!'], '你好！|Nǐ hǎo!|Hello!|Здравствуйте!', ['对不起！', '不客气！'],
      '喂 is “hello” on the phone; answer with 你好.', '喂 – «алло» по телефону; отвечают 你好.']
  ],
  '1:1': [
    [['多少块？|Duōshao kuài?|How many yuan?|Сколько юаней?'], '十块。|Shí kuài.|Ten yuan.|Десять юаней.', ['十个。', '不客气。'],
      '块 is the money word, so the answer uses 块 too.', '块 – слово для денег, поэтому и в ответе 块.'],
    [['几本？|Jǐ běn?|How many (books)?|Сколько (книг)?'], '三本。|Sān běn.|Three.|Три.', ['三块。', '你好。'],
      'Answer with the same measure word: 几本？ – 三本。', 'Отвечайте тем же счётным словом: 几本？ – 三本。']
  ],
  '1:2': [
    [['你好！我是老师。|Nǐ hǎo! Wǒ shì lǎoshī.|Hello! I am the teacher.|Здравствуйте! Я учитель.'], '老师好！|Lǎoshī hǎo!|Hello, teacher!|Здравствуйте, учитель!', ['没关系！', '对不起！'],
      'To greet a teacher, say 老师好.', 'Учителя приветствуют словами 老师好.'],
    [['你是学生？|Nǐ shì xuésheng?|Are you a student?|Ты студент?'], '是，我是学生。|Shì, wǒ shì xuésheng.|Yes, I am a student.|Да, я студент.', ['我叫北京。', '没关系。'],
      'Answer “yes” by repeating the verb: 是.', '«Да» – это повтор глагола: 是.', 1]
  ],
  '1:3': [
    [['她是你妈妈？|Tā shì nǐ māma?|Is she your mom?|Она твоя мама?'], '是，她是我妈妈。|Shì, tā shì wǒ māma.|Yes, she is my mom.|Да, она моя мама.', ['是，她是我爸爸。', '不客气。'],
      '她 is “she”, so she is 妈妈 (mom), not 爸爸 (dad).', '她 – «она», значит, 妈妈 (мама), а не 爸爸 (папа).'],
    [['他是你的朋友？|Tā shì nǐ de péngyou?|Is he your friend?|Он твой друг?'], '是，他是我的同学。|Shì, tā shì wǒ de tóngxué.|Yes, he is my classmate.|Да, он мой одноклассник.', ['是，她是我女儿。', '再见。'],
      'The question is about 他 (he); 她 means “she”.', 'Вопрос о 他 («он»); 她 – это «она».']
  ],
  '1:4': [
    [['现在几点？|Xiànzài jǐ diǎn?|What time is it now?|Который час?'], '现在三点。|Xiànzài sān diǎn.|It is three o’clock.|Сейчас три часа.', ['今天三号。', '三本。'],
      '几点 asks the hour; answer with 点.', '几点 спрашивает час; отвечают с 点.'],
    [['今天几号？|Jīntiān jǐ hào?|What date is it today?|Какое сегодня число?'], '今天八号。|Jīntiān bā hào.|Today is the 8th.|Сегодня восьмое.', ['今天八点。', '我八岁。'],
      '几号 asks the date; answer with 号.', '几号 спрашивает число; отвечают с 号.'],
    [['今天星期几？|Jīntiān xīngqī jǐ?|What day of the week is it?|Какой сегодня день недели?'], '今天星期五。|Jīntiān xīngqīwǔ.|Today is Friday.|Сегодня пятница.', ['今天五点。', '五个人。'],
      '星期 + number = day of the week: 星期五 is Friday.', '星期 + число = день недели: 星期五 – пятница.']
  ],
  '1:5': [
    [['你喜欢吃苹果？|Nǐ xǐhuan chī píngguǒ?|Do you like apples?|Ты любишь яблоки?'], '喜欢！我喜欢吃水果。|Xǐhuan! Wǒ xǐhuan chī shuǐguǒ.|Yes! I like fruit.|Да! Я люблю фрукты.', ['喜欢！我喜欢喝苹果。', '没关系。'],
      'You 吃 (eat) apples; 喝 (drink) is for drinks.', 'Яблоки 吃 (едят); 喝 (пить) – для напитков.'],
    [['你想喝茶？|Nǐ xiǎng hē chá?|Would you like some tea?|Хочешь чаю?'], '我想喝水。|Wǒ xiǎng hē shuǐ.|I’d like water.|Я хочу воды.', ['我想吃水。', '我是医生。'],
      '喝 is for drinks (水, 茶); 吃 is for food.', '喝 – для напитков (水, 茶); 吃 – для еды.']
  ],
  '1:6': [
    [['你去哪儿？|Nǐ qù nǎr?|Where are you going?|Куда ты идёшь?'], '我去商店。|Wǒ qù shāngdiàn.|I’m going to the shop.|Я иду в магазин.', ['我是商店。', '我去三点。'],
      '哪儿 asks for a place; answer with a place.', '哪儿 спрашивает о месте; отвечают местом.'],
    [['你妈妈在哪儿？|Nǐ māma zài nǎr?|Where is your mom?|Где твоя мама?'], '她在医院。|Tā zài yīyuàn.|She is at the hospital.|Она в больнице.', ['她在下午。', '她是医院。'],
      '在 + place = to be at a place.', '在 + место = находиться где-то.'],
    [['医院在哪儿？|Yīyuàn zài nǎr?|Where is the hospital?|Где больница?'], '在学校后面。|Zài xuéxiào hòumiàn.|Behind the school.|За школой.', ['在下午。', '我去学校。'],
      'Place + 后面 = behind that place.', 'Место + 后面 = за этим местом.']
  ],
  '1:7': [
    [['你在哪儿工作？|Nǐ zài nǎr gōngzuò?|Where do you work?|Где ты работаешь?'], '我在医院工作。|Wǒ zài yīyuàn gōngzuò.|I work at a hospital.|Я работаю в больнице.', ['我工作医院。', '我是工作。'],
      'The place comes before the verb: 在 + place + 工作.', 'Место стоит перед глаголом: 在 + место + 工作.'],
    [['你住在哪儿？|Nǐ zhù zài nǎr?|Where do you live?|Где ты живёшь?'], '我住在北京。|Wǒ zhù zài Běijīng.|I live in Beijing.|Я живу в Пекине.', ['我北京住在。', '我是北京。'],
      '住在 + place: 我住在北京.', '住在 + место: 我住在北京.']
  ],
  '1:8': [
    [['他是谁？|Tā shì shéi?|Who is he?|Кто он?'], '他是我爸爸。|Tā shì wǒ bàba.|He is my dad.|Он мой папа.', ['他是医院。', '他在哪儿。'],
      '谁 asks “who”; answer with a person.', '谁 спрашивает «кто»; отвечают человеком.'],
    [['我是学生，你呢？|Wǒ shì xuésheng, nǐ ne?|I’m a student, and you?|Я студент, а ты?'], '我是老师。|Wǒ shì lǎoshī.|I am a teacher.|Я учитель.', ['你是学生。', '再见！'],
      '你呢？ means “and you?” – talk about yourself.', '你呢？ – «а ты?»: расскажите о себе.'],
    [['你喝什么？|Nǐ hē shénme?|What will you drink?|Что ты будешь пить?'], '我喝茶。|Wǒ hē chá.|I’ll have tea.|Я буду чай.', ['我喝米饭。', '我是什么。'],
      'Put the answer where 什么 was: 你喝什么？ – 我喝茶。', 'Ответ ставится на место 什么: 你喝什么？ – 我喝茶。'],
    [['你是哪国人？|Nǐ shì nǎ guó rén?|Where are you from?|Из какой ты страны?'], '我是中国人。|Wǒ shì Zhōngguó rén.|I am Chinese.|Я китаец.', ['我叫中国。', '我在学校。'],
      '哪国人 – a person of which country? Country + 人.', '哪国人 – человек какой страны? Страна + 人.']
  ],
  '1:9': [
    [['今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|How is the weather today?|Какая сегодня погода?'], '今天很冷。|Jīntiān hěn lěng.|It is cold today.|Сегодня холодно.', ['今天星期一。', '今天很漂亮的。'],
      '怎么样 asks “how is it”; describe it with 很 + adjective.', '怎么样 – «какой?»; отвечают 很 + прилагательное.'],
    [['你好吗？|Nǐ hǎo ma?|How are you?|Как дела?'], '我很好，谢谢！|Wǒ hěn hǎo, xièxie!|I’m fine, thanks!|Хорошо, спасибо!', ['我是好。', '不客气。'],
      'Adjectives don’t need 是: 我很好, not 我是好.', 'Прилагательным не нужно 是: 我很好, а не 我是好.'],
    [['茶热吗？|Chá rè ma?|Is the tea hot?|Чай горячий?'], '不热。|Bú rè.|It isn’t hot.|Не горячий.', ['不是热。', '很少。'],
      'Negate adjectives with 不 alone: 不热 (not 不是热).', 'Прилагательные отрицают одним 不: 不热 (а не 不是热).']
  ],
  '1:10': [
    [['你有哥哥吗？|Nǐ yǒu gēge ma?|Do you have an older brother?|У тебя есть старший брат?'], '有，我有一个哥哥。|Yǒu, wǒ yǒu yí ge gēge.|Yes, I have one.|Да, у меня есть старший брат.', ['有，我有一本哥哥。', '我是哥哥的。'],
      'People take the measure word 个; 本 is for books.', 'Для людей счётное слово 个; 本 – для книг.'],
    [['你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|How many people are in your family?|Сколько человек в твоей семье?'], '我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|There are four of us.|Нас четверо.', ['我家在四口人。', '我家有四本人。'],
      '口 counts family members: 有 + number + 口人.', '口 считает членов семьи: 有 + число + 口人.'],
    [['他们是谁？|Tāmen shì shéi?|Who are they?|Кто они?'], '他们是我的弟弟和妹妹。|Tāmen shì wǒ de dìdi hé mèimei.|They are my younger brother and sister.|Это мои младшие брат и сестра.', ['他们在学校。', '我们是她们。'],
      '谁 asks “who”; answer with people.', '谁 – «кто»; отвечают, кто это.']
  ],
  '1:11': [
    [['请问，书店在哪儿？|Qǐngwèn, shūdiàn zài nǎr?|Excuse me, where is the bookshop?|Скажите, где книжный магазин?'], '在学校前面。|Zài xuéxiào qiánmiàn.|In front of the school.|Перед школой.', ['书店有很多书。', '我是中学生。'],
      'The question is “where?”, so answer with a place.', 'Вопрос «где?» – отвечайте местом.'],
    [['你是大学生吗？|Nǐ shì dàxuéshēng ma?|Are you a university student?|Ты студент университета?'], '不是，我是中学生。|Bú shì, wǒ shì zhōngxuéshēng.|No, I’m a high-school student.|Нет, я школьник.', ['不是，我是中学。', '是，我在书店。'],
      '中学 is the school, 中学生 is the student.', '中学 – школа, 中学生 – школьник.'],
    [['你几点上课？|Nǐ jǐ diǎn shàngkè?|What time is your class?|Во сколько у тебя урок?'], '八点上课。|Bā diǎn shàngkè.|Class is at eight.|Урок в восемь.', ['八点下雨。', '八本书。'],
      'The time comes before the verb: 八点上课.', 'Время стоит перед глаголом: 八点上课.']
  ],
  '1:12': [
    [['你在哪儿上班？|Nǐ zài nǎr shàngbān?|Where do you work?|Где ты работаешь?'], '我在一家公司上班。|Wǒ zài yì jiā gōngsī shàngbān.|I work at a company.|Я работаю в компании.', ['我上班在公司。', '我在电视上班。'],
      'Place before the verb: 在 + place + 上班.', 'Место перед глаголом: 在 + место + 上班.'],
    [['这个电影好看吗？|Zhège diànyǐng hǎokàn ma?|Is this film good?|Этот фильм интересный?'], '很好看！|Hěn hǎokàn!|It’s very good!|Очень хороший!', ['很好听！', '很好吃！'],
      '好看 for things you watch, 好听 for what you hear, 好吃 for food.', '好看 – о том, что смотрят, 好听 – что слушают, 好吃 – о еде.']
  ],
  '1:13': [
    [['这件衣服多少钱？|Zhè jiàn yīfu duōshao qián?|How much is this piece of clothing?|Сколько стоит эта одежда?'], '一百块。|Yìbǎi kuài.|A hundred yuan.|Сто юаней.', ['一百件。', '很新。'],
      '多少钱 asks the price; answer in 块 (yuan).', '多少钱 спрашивает цену; отвечают в 块 (юанях).'],
    [['太贵了！|Tài guì le!|That’s too expensive!|Слишком дорого!'], '不贵，很便宜！|Bú guì, hěn piányi!|It’s not expensive, it’s cheap!|Не дорого, очень дёшево!', ['对，很便宜！', '谢谢你！'],
      '贵 (expensive) is the opposite of 便宜 (cheap).', '贵 (дорогой) – противоположность 便宜 (дешёвый).', 1],
    [['你去哪儿买东西？|Nǐ qù nǎr mǎi dōngxi?|Where do you go shopping?|Где ты покупаешь вещи?'], '我去超市买东西。|Wǒ qù chāoshì mǎi dōngxi.|I go to the supermarket.|Я хожу в супермаркет.', ['我去超市买钱。', '我在超市穿。'],
      '去 + place + 买东西 – go somewhere to shop.', '去 + место + 买东西 – идти куда-то за покупками.']
  ],
  '1:14': [
    [['你早饭吃什么？|Nǐ zǎofàn chī shénme?|What do you have for breakfast?|Что ты ешь на завтрак?'], '我吃面包，喝牛奶。|Wǒ chī miànbāo, hē niúnǎi.|I eat bread and drink milk.|Я ем хлеб и пью молоко.', ['我喝面包，吃牛奶。', '我吃晚饭。'],
      'You 吃 (eat) bread and 喝 (drink) milk.', 'Хлеб 吃 (едят), молоко 喝 (пьют).'],
    [['你家有猫吗？|Nǐ jiā yǒu māo ma?|Do you have a cat at home?|У тебя дома есть кошка?'], '有，我家有两只猫。|Yǒu, wǒ jiā yǒu liǎng zhī māo.|Yes, we have two cats.|Да, у нас две кошки.', ['有，我家有二只猫。', '有，我家有两本猫。'],
      'Before a measure word say 两, not 二; animals take 只.', 'Перед счётным словом говорят 两, а не 二; для животных – 只.']
  ],
  '1:15': [
    [['你怎么去北京？|Nǐ zěnme qù Běijīng?|How are you going to Beijing?|Как ты поедешь в Пекин?'], '我坐飞机去。|Wǒ zuò fēijī qù.|I’m flying.|Я полечу на самолёте.', ['我去飞机坐。', '我在飞机。'],
      'How you travel comes first: 坐 + vehicle + 去.', 'Способ – в начале: 坐 + транспорт + 去.'],
    [['我的手机在哪儿？|Wǒ de shǒujī zài nǎr?|Where is my phone?|Где мой телефон?'], '在桌子上。|Zài zhuōzi shang.|On the table.|На столе.', ['在桌子。', '是桌子上。'],
      'Things need a place word: 桌子上 (on the table).', 'Предметам нужно слово места: 桌子上 (на столе).'],
    [['出租车在哪里？|Chūzūchē zài nǎlǐ?|Where is the taxi?|Где такси?'], '在那边。|Zài nàbiān.|Over there.|Вон там.', ['在那个。', '是那儿车。'],
      '那边 means “over there”.', '那边 – «вон там».']
  ],
  '1:16': [
    [['你几点起床？|Nǐ jǐ diǎn qǐchuáng?|What time do you get up?|Во сколько ты встаёшь?'], '我早上七点起床。|Wǒ zǎoshang qī diǎn qǐchuáng.|I get up at seven in the morning.|Я встаю в семь утра.', ['我起床早上七点。', '我七个小时起床。'],
      'The time comes before the verb: 七点起床.', 'Время перед глаголом: 七点起床.'],
    [['你明天忙吗？|Nǐ míngtiān máng ma?|Are you busy tomorrow?|Ты завтра занят?'], '不忙，明天是星期天。|Bù máng, míngtiān shì xīngqītiān.|No, tomorrow is Sunday.|Нет, завтра воскресенье.', ['很忙，明天我很休息。', '不忙，明天是生病。'],
      'Sunday is a free day, so you’re not busy.', 'В воскресенье выходной, поэтому вы не заняты.']
  ],
  '1:17': [
    [['你会说汉语吗？|Nǐ huì shuō Hànyǔ ma?|Can you speak Chinese?|Ты говоришь по-китайски?'], '会一点儿。|Huì yìdiǎnr.|A little.|Немного.', ['我是汉语。', '会，我会吃汉语。'],
      '会 is for skills you learned, like speaking a language.', '会 – для умений, которым научились, например языку.'],
    [['我可以坐这儿吗？|Wǒ kěyǐ zuò zhèr ma?|May I sit here?|Можно здесь сесть?'], '可以，请坐！|Kěyǐ, qǐng zuò!|Sure, please sit down!|Конечно, садитесь!', ['会，请坐！', '可以，请睡！'],
      '可以 asks for permission; answer with 可以.', '可以 – просьба о разрешении; отвечают 可以.'],
    [['你看见我的猫了吗？|Nǐ kànjiàn wǒ de māo le ma?|Did you see my cat?|Ты видел мою кошку?'], '没有，我没看见。|Méiyǒu, wǒ méi kànjiàn.|No, I didn’t see it.|Нет, не видел.', ['不有，我不看见。', '有，我有猫。'],
      'For something that didn’t happen use 没 (没有), not 不.', 'О том, что не произошло, говорят 没 (没有), а не 不.']
  ],
  '1:18': [
    [['我是学生，你呢？|Wǒ shì xuésheng, nǐ ne?|I’m a student, and you?|Я студент, а ты?'], '我也是学生。|Wǒ yě shì xuésheng.|I’m a student too.|Я тоже студент.', ['我是也学生。', '也我是学生。'],
      '也 (also) goes right before the verb: 我也是.', '也 (тоже) стоит прямо перед глаголом: 我也是.'],
    [['你在做什么？|Nǐ zài zuò shénme?|What are you doing?|Что ты делаешь?'], '我正在看书。|Wǒ zhèngzài kàn shū.|I’m reading.|Я читаю.', ['我正在书看。', '我在书店。'],
      '正在 + verb + object: 正在看书.', '正在 + глагол + дополнение: 正在看书.'],
    [['现在几点？|Xiànzài jǐ diǎn?|What time is it?|Который час?'], '三点半。|Sān diǎn bàn.|Half past three.|Половина четвёртого.', ['半三点。', '三半点。'],
      '半 comes after 点: 三点半 is 3:30.', '半 ставится после 点: 三点半 – 3:30.']
  ],
  '2:0': [
    [['您贵姓？|Nín guìxìng?|What is your surname? (polite)|Как ваша фамилия?'], '我姓白。|Wǒ xìng Bái.|My surname is Bai.|Моя фамилия Бай.', ['我叫姓白。', '我很贵。'],
      '您贵姓 politely asks the family name; answer 我姓 + name.', '您贵姓 – вежливый вопрос о фамилии; отвечают 我姓 + фамилия.'],
    [['服务员！|Fúwùyuán!|Waiter!|Официант!'], '您好，您要什么？|Nín hǎo, nín yào shénme?|Hello, what would you like?|Здравствуйте, что желаете?', ['我是服务员的。', '服务员很好吃。'],
      'The waiter answers politely with 您.', 'Официант вежливо отвечает с 您.'],
    [['你的妻子是医生吗？|Nǐ de qīzi shì yīshēng ma?|Is your wife a doctor?|Твоя жена врач?'], '不是，她是老师。|Bú shì, tā shì lǎoshī.|No, she is a teacher.|Нет, она учитель.', ['不是，他是老师。', '是，我是她的丈夫。'],
      'A wife is 她 (she), written with 女.', 'Жена – 她 («она»), с ключом 女.']
  ],
  '2:1': [
    [['今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|How is the weather today?|Какая сегодня погода?'], '今天是晴天，不冷。|Jīntiān shì qíngtiān, bù lěng.|It’s sunny and not cold.|Сегодня солнечно, не холодно.', ['今天是星期天，很晴。', '今天阴天下雪很热。'],
      '晴天 is a sunny day.', '晴天 – солнечный день.'],
    [['外边刮风吗？|Wàibian guā fēng ma?|Is it windy outside?|На улице ветер?'], '刮风了，有点儿冷。|Guā fēng le, yǒudiǎnr lěng.|It’s windy, a bit cold.|Дует ветер, немного холодно.', ['不刮风，风很大。', '刮风了，我很晴。'],
      '刮风 means “the wind blows”.', '刮风 – «дует ветер».'],
    [['这些花真漂亮！|Zhèxiē huā zhēn piàoliang!|These flowers are so beautiful!|Какие красивые цветы!'], '谢谢！是我妈妈买的。|Xièxie! Shì wǒ māma mǎi de.|Thanks! My mom bought them.|Спасибо! Их купила мама.', ['不客气！', '没关系！'],
      'Answer a compliment with 谢谢.', 'На комплимент отвечают 谢谢.']
  ],
  '2:2': [
    [['你怎么了？|Nǐ zěnme le?|What’s wrong?|Что с тобой?'], '我眼睛疼。|Wǒ yǎnjing téng.|My eyes hurt.|У меня болят глаза.', ['我身体很高。', '我吃药眼睛。'],
      'Body part + 疼 = it hurts.', 'Часть тела + 疼 = болит.'],
    [['你身体好吗？|Nǐ shēntǐ hǎo ma?|How is your health?|Как здоровье?'], '很好，谢谢！|Hěn hǎo, xièxie!|Very good, thanks!|Хорошо, спасибо!', ['很高，谢谢！', '很长，谢谢！'],
      '身体好 means “in good health”.', '身体好 – «здоров».']
  ],
  '2:3': [
    [['这条裤子多少钱？|Zhè tiáo kùzi duōshao qián?|How much are these trousers?|Сколько стоят эти брюки?'], '两百块。|Liǎngbǎi kuài.|Two hundred yuan.|Двести юаней.', ['两百条。', '很新的颜色。'],
      '多少钱 asks the price: answer with 块.', '多少钱 – вопрос о цене: отвечают с 块.'],
    [['你的手表是新的吗？|Nǐ de shǒubiǎo shì xīn de ma?|Is your watch new?|Твои часы новые?'], '是，昨天买的。|Shì, zuótiān mǎi de.|Yes, I bought it yesterday.|Да, купил вчера.', ['是，明天买的。', '是，很便宜的票。'],
      'Something new was bought in the past: 昨天 (yesterday).', 'Новое купили в прошлом: 昨天 (вчера).']
  ],
  '2:4': [
    [['你懂了吗？|Nǐ dǒng le ma?|Do you understand?|Понятно?'], '懂了，谢谢老师！|Dǒng le, xièxie lǎoshī!|Yes, thank you, teacher!|Понятно, спасибо, учитель!', ['懂了，不客气！', '我是懂。'],
      'Thank the teacher with 谢谢; 不客气 answers a thank-you.', 'Учителя благодарят 谢谢; 不客气 – ответ на спасибо.'],
    [['几点开始考试？|Jǐ diǎn kāishǐ kǎoshì?|What time does the exam start?|Во сколько начинается экзамен?'], '九点开始。|Jiǔ diǎn kāishǐ.|At nine.|В девять.', ['在教室开始。', '九个考试。'],
      '几点 asks the time, not the place.', '几点 спрашивает время, а не место.']
  ],
  '2:5': [
    [['你今天累吗？|Nǐ jīntiān lèi ma?|Are you tired today?|Ты сегодня устал?'], '很累，今天工作很忙。|Hěn lèi, jīntiān gōngzuò hěn máng.|Very, work was busy today.|Очень, сегодня много работы.', ['很累，今天休息了一天。', '我是累。'],
      'Busy work makes you tired; no 是 before adjectives.', 'От работы устают; перед прилагательным 是 не нужно.'],
    [['你在做什么？|Nǐ zài zuò shénme?|What are you doing?|Что ты делаешь?'], '我在准备明天的事情。|Wǒ zài zhǔnbèi míngtiān de shìqing.|I’m preparing for tomorrow.|Готовлюсь к завтрашним делам.', ['我准备在明天事情。', '我在事情。'],
      '在 + verb = doing it now: 在准备.', '在 + глагол = делать сейчас: 在准备.']
  ],
  '2:6': [
    [['请问，洗手间在哪儿？|Qǐngwèn, xǐshǒujiān zài nǎr?|Excuse me, where is the toilet?|Скажите, где туалет?'], '在二楼。|Zài èr lóu.|On the second floor.|На втором этаже.', ['在两楼。', '在洗手。'],
      'Floors are numbered with 二, not 两: 二楼.', 'Этажи нумеруют с 二, а не 两: 二楼.'],
    [['你在洗手间做什么？|Nǐ zài xǐshǒujiān zuò shénme?|What are you doing in the bathroom?|Что ты делаешь в ванной?'], '我在刷牙。|Wǒ zài shuāyá.|I’m brushing my teeth.|Чищу зубы.', ['我在睡房间。', '我在门刷。'],
      '刷牙 is “brush teeth”.', '刷牙 – «чистить зубы».']
  ],
  '2:7': [
    [['机场离这儿远吗？|Jīchǎng lí zhèr yuǎn ma?|Is the airport far from here?|Аэропорт далеко отсюда?'], '很远，坐地铁去吧。|Hěn yuǎn, zuò dìtiě qù ba.|Very far, let’s take the metro.|Далеко, поедем на метро.', ['很远，走路五分钟。', '很远，离我近。'],
      'If it’s far, you don’t walk five minutes.', 'Если далеко, пять минут пешком не дойти.'],
    [['请问，地铁站怎么走？|Qǐngwèn, dìtiězhàn zěnme zǒu?|Excuse me, how do I get to the metro?|Скажите, как пройти к метро?'], '往前走，在左边。|Wǎng qián zǒu, zài zuǒbian.|Go straight, it’s on the left.|Идите прямо, слева.', ['往前走，在旁边左。', '我坐地铁站。'],
      '往 + direction + 走 = walk that way.', '往 + направление + 走 = идти туда.'],
    [['你去哪儿旅游？|Nǐ qù nǎr lǚyóu?|Where are you travelling to?|Куда ты едешь путешествовать?'], '我去北京旅游。|Wǒ qù Běijīng lǚyóu.|I’m going to Beijing.|Я еду в Пекин.', ['我去北京坐旅游。', '我旅游是北京。'],
      '去 + place + 旅游.', '去 + место + 旅游.']
  ],
  '2:8': [
    [['你喝咖啡还是喝茶？|Nǐ hē kāfēi háishi hē chá?|Coffee or tea?|Кофе или чай?'], '我喝茶。|Wǒ hē chá.|Tea, please.|Чай.', ['是，我喝。', '我喝咖啡还是茶。'],
      '还是 asks you to choose one, not yes or no.', '还是 – выбор одного из двух, а не «да/нет».'],
    [['服务员，有鱼吗？|Fúwùyuán, yǒu yú ma?|Waiter, do you have fish?|Официант, есть рыба?'], '有，您要几条？|Yǒu, nín yào jǐ tiáo?|Yes, how many would you like?|Есть, сколько вам?', ['有，您要几本？', '没有，我是鱼。'],
      'Fish are counted with 条.', 'Рыбу считают словом 条.']
  ],
  '2:9': [
    [['你的爱好是什么？|Nǐ de àihào shì shénme?|What are your hobbies?|Какое у тебя хобби?'], '我喜欢游泳和跑步。|Wǒ xǐhuan yóuyǒng hé pǎobù.|I like swimming and running.|Я люблю плавать и бегать.', ['我喜欢打足球。', '我的爱好是星期天。'],
      'You 踢 (kick) a football but 打 (hit) a basketball.', 'Футбол 踢 (пинают), а баскетбол 打 (бьют).'],
    [['我们一起去爬山吧？|Wǒmen yìqǐ qù páshān ba?|Shall we go hiking together?|Пойдём вместе в горы?'], '好，明天去吧！|Hǎo, míngtiān qù ba!|OK, let’s go tomorrow!|Давай, пойдём завтра!', ['好，昨天去吧！', '我爬山是爱好的。'],
      'A plan is for the future: 明天, not 昨天.', 'План – на будущее: 明天, а не 昨天.']
  ],
  '2:10': [
    [['生日快乐！|Shēngrì kuàilè!|Happy birthday!|С днём рождения!'], '谢谢！|Xièxie!|Thank you!|Спасибо!', ['不客气！', '没关系！'],
      'Answer good wishes with 谢谢.', 'На поздравление отвечают 谢谢.'],
    [['你觉得这个电影怎么样？|Nǐ juéde zhège diànyǐng zěnmeyàng?|What do you think of this film?|Как тебе этот фильм?'], '我觉得很有意思。|Wǒ juéde hěn yǒu yìsi.|I think it’s interesting.|По-моему, интересный.', ['我觉得很好吃。', '我觉得电影。'],
      '有意思 (interesting) fits a film; 好吃 is for food.', '有意思 (интересный) – о фильме; 好吃 – о еде.']
  ],
  '2:11': [
    [['你每天都运动吗？|Nǐ měi tiān dōu yùndòng ma?|Do you exercise every day?|Ты занимаешься спортом каждый день?'], '对，我每天早上跑步。|Duì, wǒ měi tiān zǎoshang pǎobù.|Yes, I run every morning.|Да, бегаю каждое утро.', ['对，我每天昨天跑步。', '对，我很运动。'],
      '每天 (every day) can’t go with 昨天 (yesterday).', '每天 (каждый день) не сочетается с 昨天 (вчера).'],
    [['这个题我做对了吗？|Zhège tí wǒ zuò duì le ma?|Did I get this question right?|Я правильно решил задачу?'], '错了，你再看看。|Cuò le, nǐ zài kànkan.|It’s wrong, have another look.|Неправильно, посмотри ещё раз.', ['对了，你做错了。', '你做慢了题。'],
      '对 = right, 错 = wrong; one answer can’t be both.', '对 – правильно, 错 – неправильно; одновременно не бывает.'],
    [['你最喜欢什么水果？|Nǐ zuì xǐhuan shénme shuǐguǒ?|What fruit do you like most?|Какой фрукт ты любишь больше всего?'], '我最喜欢苹果。|Wǒ zuì xǐhuan píngguǒ.|Apples are my favourite.|Больше всего я люблю яблоки.', ['我喜欢最苹果。', '苹果最我喜欢。'],
      '最 goes before the verb: 最喜欢.', '最 стоит перед глаголом: 最喜欢.']
  ],
  '2:12': [
    [['你为什么没来上课？|Nǐ wèishénme méi lái shàngkè?|Why didn’t you come to class?|Почему ты не пришёл на урок?'], '因为我生病了。|Yīnwèi wǒ shēngbìng le.|Because I was ill.|Потому что я заболел.', ['所以我生病了。', '因为上课了。'],
      '为什么 (why) is answered with 因为 (because).', 'На 为什么 (почему) отвечают 因为 (потому что).'],
    [['你去过中国吗？|Nǐ qùguo Zhōngguó ma?|Have you been to China?|Ты был в Китае?'], '去过，我去过北京。|Qùguo, wǒ qùguo Běijīng.|Yes, I’ve been to Beijing.|Был, я был в Пекине.', ['去了过，我去北京过。', '我过去中国。'],
      '过 goes right after the verb: 去过北京.', '过 стоит сразу после глагола: 去过北京.'],
    [['你汉语说得怎么样？|Nǐ Hànyǔ shuō de zěnmeyàng?|How well do you speak Chinese?|Как ты говоришь по-китайски?'], '说得不太好。|Shuō de bú tài hǎo.|Not very well.|Не очень хорошо.', ['说不太好得。', '得说不好。'],
      'Verb + 得 + how well: 说得不太好.', 'Глагол + 得 + как: 说得不太好.'],
    [['哥哥比你高吗？|Gēge bǐ nǐ gāo ma?|Is your brother taller than you?|Брат выше тебя?'], '对，他比我高。|Duì, tā bǐ wǒ gāo.|Yes, he is taller than me.|Да, он выше меня.', ['对，他比我很高。', '对，我比他高。'],
      'With 比 don’t use 很: 他比我高.', 'С 比 не говорят 很: 他比我高.']
  ],
  '2:13': [
    [['你在找什么？|Nǐ zài zhǎo shénme?|What are you looking for?|Что ты ищешь?'], '我在找我的手机。|Wǒ zài zhǎo wǒ de shǒujī.|I’m looking for my phone.|Ищу свой телефон.', ['我找在我的手机。', '我在手机找。'],
      '在 + verb + object: 在找手机.', '在 + глагол + дополнение: 在找手机.'],
    [['请等一下！|Qǐng děng yíxià!|Please wait a moment!|Подождите минутку!'], '好，我等你。|Hǎo, wǒ děng nǐ.|OK, I’ll wait for you.|Хорошо, я подожду.', ['好，我拿你。', '好，你教我。'],
      '等 means “to wait”.', '等 – «ждать».'],
    [['你记得他的名字吗？|Nǐ jìde tā de míngzi ma?|Do you remember his name?|Ты помнишь, как его зовут?'], '不记得了。|Bú jìde le.|I don’t remember.|Не помню.', ['记得，我不知道。', '我记得名字他。'],
      '记得 = remember; 不记得了 = I forgot.', '记得 – помнить; 不记得了 – забыл.']
  ],
  '2:14': [
    [['你的生日是几月几号？|Nǐ de shēngrì shì jǐ yuè jǐ hào?|When is your birthday?|Когда у тебя день рождения?'], '五月八号。|Wǔ yuè bā hào.|May 8th.|Восьмого мая.', ['五点八分。', '八号五月。'],
      'Month first, then day: 五月八号.', 'Сначала месяц, потом число: 五月八号.'],
    [['你吃饭了吗？|Nǐ chī fàn le ma?|Have you eaten?|Ты поел?'], '已经吃了。|Yǐjīng chī le.|I’ve already eaten.|Уже поел.', ['明天吃了。', '已经吃吗。'],
      '已经 … 了 = already done.', '已经 … 了 = уже сделано.'],
    [['你是第一次来北京吗？|Nǐ shì dì yī cì lái Běijīng ma?|Is this your first time in Beijing?|Ты впервые в Пекине?'], '不是，这是第二次。|Bú shì, zhè shì dì èr cì.|No, it’s my second time.|Нет, это второй раз.', ['不是，这是两次。', '不是，这是第二。'],
      'Ordinal: 第 + number + 次 = the …th time.', 'Порядковое: 第 + число + 次 = …-й раз.']
  ],
  '2:15': [
    [['你喜欢什么颜色？|Nǐ xǐhuan shénme yánsè?|What colour do you like?|Какой цвет тебе нравится?'], '我喜欢红色。|Wǒ xǐhuan hóngsè.|I like red.|Мне нравится красный.', ['我喜欢颜色红。', '我喜欢红茶。'],
      'Colour words end in 色: 红色.', 'Названия цветов кончаются на 色: 红色.'],
    [['你要绿茶还是红茶？|Nǐ yào lǜchá háishi hóngchá?|Green tea or black tea?|Зелёный или чёрный чай?'], '绿茶，谢谢。|Lǜchá, xièxie.|Green tea, please.|Зелёный, спасибо.', ['是，谢谢。', '要，红绿茶。'],
      '还是 asks you to choose one.', '还是 – выбор одного из двух.'],
    [['我的笔呢？|Wǒ de bǐ ne?|Where’s my pen?|А где моя ручка?'], '在你的书包里。|Zài nǐ de shūbāo li.|In your school bag.|В твоём рюкзаке.', ['在你的书包。', '是你的书包。'],
      'Things need a place word: 书包里 (in the bag).', 'Предметам нужно слово места: 书包里 (в сумке).']
  ],
  '2:16': [
    [['我们怎么去酒店？|Wǒmen zěnme qù jiǔdiàn?|How do we get to the hotel?|Как нам доехать до гостиницы?'], '打车去吧，很快。|Dǎchē qù ba, hěn kuài.|Let’s take a taxi, it’s quick.|Поедем на такси, это быстро.', ['走路去吧，很远。', '打车是酒店。'],
      'If it’s far, you don’t walk.', 'Если далеко, пешком не идут.'],
    [['你在哪儿？|Nǐ zài nǎr?|Where are you?|Ты где?'], '我在饭馆门口。|Wǒ zài fànguǎn ménkǒu.|At the restaurant entrance.|У входа в ресторан.', ['我门口在饭馆。', '我是饭馆门口。'],
      '在 + place: 在饭馆门口.', '在 + место: 在饭馆门口.']
  ],
  '2:17': [
    [['你在楼上吗？快下来吧！|Nǐ zài lóu shang ma? Kuài xiàlái ba!|Are you upstairs? Come down!|Ты наверху? Спускайся!'], '好，我现在下来。|Hǎo, wǒ xiànzài xiàlái.|OK, coming down now.|Хорошо, сейчас спущусь.', ['好，我现在上来。', '好，我下来去。'],
      'From upstairs you come 下来 (down).', 'Сверху спускаются: 下来.'],
    [['外边很冷，快进来吧！|Wàibian hěn lěng, kuài jìnlái ba!|It’s cold outside, come in!|На улице холодно, заходи!'], '谢谢！|Xièxie!|Thank you!|Спасибо!', ['好，我进去来。', '没关系！'],
      'Thank someone for inviting you in.', 'За приглашение войти благодарят.'],
    [['你哥哥在家吗？|Nǐ gēge zài jiā ma?|Is your brother at home?|Твой брат дома?'], '不在，他出去了。|Bú zài, tā chūqù le.|No, he went out.|Нет, он ушёл.', ['不在，他出来了。', '在，他出去了。'],
      '来 = toward the speaker, 去 = away. He left home: 出去.', '来 – к говорящему, 去 – от него. Он ушёл из дома: 出去.']
  ],
  '2:18': [
    [['你喜欢打篮球还是踢足球？|Nǐ xǐhuan dǎ lánqiú háishi tī zúqiú?|Basketball or football?|Баскетбол или футбол?'], '我喜欢踢足球。|Wǒ xǐhuan tī zúqiú.|I like football.|Мне нравится футбол.', ['我喜欢打足球。', '是，我喜欢。'],
      'You 踢 (kick) a football and 打 (hit) a basketball.', 'Футбол 踢 (пинают), баскетбол 打 (бьют).'],
    [['你能帮我一下吗？|Nǐ néng bāng wǒ yíxià ma?|Can you help me?|Можешь мне помочь?'], '可以，你说吧。|Kěyǐ, nǐ shuō ba.|Sure, tell me.|Конечно, говори.', ['可以，我帮忙你。', '我忘帮你了。'],
      '帮忙 takes no object: say 帮你, not 帮忙你.', '帮忙 не берёт дополнения: 帮你, а не 帮忙你.'],
    [['你考完了吗？|Nǐ kǎo wán le ma?|Have you finished the exam?|Ты сдал экзамен?'], '考完了，考得很好。|Kǎo wán le, kǎo de hěn hǎo.|Yes, it went well.|Сдал, всё прошло хорошо.', ['完考了。', '考完了，考得很好了吗。'],
      'Verb + 完 = finished doing it: 考完了.', 'Глагол + 完 = закончил: 考完了.']
  ],
  '2:19': [
    [['那位老师是谁？|Nà wèi lǎoshī shì shéi?|Who is that teacher?|Кто этот учитель?'], '她是我们的汉语老师。|Tā shì wǒmen de Hànyǔ lǎoshī.|She’s our Chinese teacher.|Это наша учительница китайского.', ['那位是老师谁。', '她是我们的位。'],
      '位 is the polite measure word for people.', '位 – вежливое счётное слово для людей.'],
    [['你小时候住在哪儿？|Nǐ xiǎoshíhou zhù zài nǎr?|Where did you live as a child?|Где ты жил в детстве?'], '我小时候住在北京。|Wǒ xiǎoshíhou zhù zài Běijīng.|As a child I lived in Beijing.|В детстве я жил в Пекине.', ['我住在小时候北京。', '我小时候是北京。'],
      'Time words go before the verb: 小时候住在….', 'Время – перед глаголом: 小时候住在….']
  ],
  '2:20': [
    [['什么时候开学？|Shénme shíhou kāixué?|When does school start?|Когда начинается учёба?'], '下周一开学。|Xià zhōuyī kāixué.|Next Monday.|В следующий понедельник.', ['开学下周一。', '下周一开学了吗。'],
      'The time comes before the verb: 下周一开学.', 'Время – перед глаголом: 下周一开学.'],
    [['你汉语说得真好！|Nǐ Hànyǔ shuō de zhēn hǎo!|Your Chinese is so good!|Ты так хорошо говоришь по-китайски!'], '谢谢！我从小就学汉语。|Xièxie! Wǒ cóng xiǎo jiù xué Hànyǔ.|Thanks! I’ve learned it since I was little.|Спасибо! Я учу китайский с детства.', ['谢谢！我小从就学汉语。', '不客气！'],
      '从小 = since childhood.', '从小 – с детства.']
  ],
  '2:21': [
    [['不好意思，我来晚了。|Bù hǎoyìsi, wǒ lái wǎn le.|Sorry, I’m late.|Извини, я опоздал.'], '没关系！|Méi guānxi!|No problem!|Ничего страшного!', ['不客气！', '有意思！'],
      '没关系 answers an apology; 不客气 answers a thank-you.', '没关系 – ответ на извинение; 不客气 – на спасибо.'],
    [['你跟谁一起去？|Nǐ gēn shéi yìqǐ qù?|Who are you going with?|С кем ты пойдёшь?'], '我跟朋友一起去。|Wǒ gēn péngyou yìqǐ qù.|I’m going with a friend.|Я пойду с другом.', ['我一起朋友跟去。', '我跟去朋友。'],
      '跟 + person + 一起 + verb.', '跟 + человек + 一起 + глагол.'],
    [['这本书怎么样？|Zhè běn shū zěnmeyàng?|How is this book?|Как тебе эта книга?'], '很有意思！|Hěn yǒu yìsi!|Very interesting!|Очень интересная!', ['很不意思！', '很好喝！'],
      '有意思 = interesting; the opposite is 没意思.', '有意思 – интересный; наоборот – 没意思.']
  ]
};
