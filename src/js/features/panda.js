/* ===== Panda friend 🐼 =====
   Bought in the Store (shop.js; until then the Store shows an "adopt" card at the top).
   Home screen: a small panda (no frame) next to the greeting; tap it to open the panda's own page.
   Panda page: its meadow or house, where it lives on its own: walks, rolls, crawls, sits, naps, eats bamboo, waves,
   dances, hops, chases a butterfly. Tap it for a reaction; hold and drag it, let go and it falls (gravity) and bounces.
   Hunger: fullness 0-100 goes down slowly by itself (zhShop.fullness(); food from the Store fills it, and lesson bites
   sometimes give free food). Mood comes from it: 80+ very happy (hearts), 50-79 fine, under 50 sad and asking for food
   (a "hungry" note on the panda page and on the home screen), under 25 it lies down asleep, sad, and can't be played with
   until it is fed. When 50+: celebrating right after a lesson, asleep at night.
   Name: kept in 'zh-shop' pd.nm as {time: name} so syncing keeps the newest one (zhShop.petName / setPetName).
   What it wears and where it lives is in 'zh-shop' eq; when it was last fed is pd.lf.
   The last celebration time is only kept on this device ('zh-pd-ch'). */
(function () {
  var PK = '#f4a3ad';
  S2('pd_feed', 'Feed', 'Покормить');
  S2('pd_dress', 'Dress up', 'Одеть');
  S2('pd_wardrobe', 'Wardrobe', 'Гардероб');
  S2('pd_decor', 'Home', 'Дом');
  S2('pd_wd_t', 'Dress up %t%', 'Наряди: %t%');
  S2('pd_dc_t', 'Home and decorations', 'Дом и украшения');
  S2('pd_wd_tip', 'Tap a thing to put it on or take it off. Locked ones can be bought for stars.', 'Нажмите на вещь, чтобы надеть или снять её. Закрытые можно купить за звёзды.');
  S2('pd_dc_tip', 'Choose a house and tap decorations to put them up or take them away.', 'Выберите домик и нажимайте на украшения, чтобы поставить или убрать их.');
  S2('pd_houses', 'House', 'Домик');
  S2('pd_decos', 'Decorations', 'Украшения');
  S2('pd_meadow', 'Meadow', 'Лужайка');
  S2('pd_done', 'Done', 'Готово');
  S2('pd_shop', 'Store', 'Магазин');
  S2('pd_nofood', 'No food yet. Food is a treat: buy some in the Store and your panda will be extra happy!', 'Еды пока нет. Еда — это угощение: купите её в магазине, и панда будет особенно счастлива!');
  S2('pd_leave_t', 'Leaving already?', 'Уже уходите?');
  S2('pd_leave_d', '%t% will miss you… Just a few more questions?', '%t% будет скучать… Ещё несколько вопросов?');
  S2('pd_stay', 'Keep learning', 'Продолжить');
  S2('pd_go', 'Leave', 'Выйти');
  S2('pd_lost', 'Leave this bite? Your progress in it will be lost.', 'Прогресс в этой части будет потерян.');
  S2('pd_title', 'My panda', 'Моя панда');
  S2('pd_open', 'Open your panda', 'Открыть панду');
  S2('pd_defname', 'Bao Bao', 'Бао Бао');
  S2('pd_rename', 'Rename', 'Переименовать');
  S2('pd_name_t', 'Your panda’s name', 'Имя вашей панды');
  S2('pd_name_save', 'Save', 'Сохранить');
  S2('pd_name_cancel', 'Cancel', 'Отмена');
  S2('pd_tip', 'Tap your panda, or hold it and drag it around. Let go and watch it fall!', 'Нажмите на панду или возьмите её и потаскайте. Отпустите — и она упадёт!');
  S2('pd_tray', 'Drag food to %t%, or tap it', 'Перетащите еду к %t% или нажмите на неё');
  S2('pd_tray_none', 'No food yet. Food is an optional treat that makes %t% extra happy.', 'Еды пока нет. Еда — необязательное угощение, от которого %t% особенно счастлив(а).');
  S2('pd_buyfood', 'Buy food', 'Купить еду');
  S2('pd_st_happy', 'Happy: you studied today 🎋', 'Доволен: вы сегодня занимались 🎋');
  S2('pd_st_calm', 'Doing fine 🎋', 'Всё хорошо 🎋');
  S2('pd_st_weak', 'Asleep from hunger 😢', 'Уснул от голода 😢');
  S2('pd_full', 'Fullness', 'Сытость');
  S2('pd_hungry', '%t% is hungry! Study to earn ⭐ and buy food in the Store.', '%t% голоден! Занимайтесь, чтобы заработать ⭐, и купите еду в магазине.');
  S2('pd_weak', '%t% fell asleep from hunger. Feed it to wake it up!', '%t% уснул от голода. Покормите его, чтобы разбудить!');
  S2('pd_hungry_s', '%t% is hungry 🥺', '%t% голоден 🥺');
  S2('pd_st_love', 'Full and very happy 💕', 'Сыт и очень счастлив 💕');
  S2('pd_st_party', 'Celebrating your progress 🎉', 'Празднует ваши успехи 🎉');
  S2('pd_st_sad', 'Hungry 🥺', 'Голоден 🥺');
  S2('pd_st_sleep', 'Sleeping: it’s night time 🌙', 'Спит: сейчас ночь 🌙');
  var SAY = {
    happy: [['I’m so happy you studied today! 🎋', 'Я так рад, что ты сегодня позанимался! 🎋'], ['You’re doing great!', 'У тебя отлично получается!'], ['加油! That means “keep going”!', '加油! Это значит «так держать»!'], ['Learning with you is fun!', 'Учиться с тобой весело!']],
    love: [['I feel great! 💕', 'Мне так хорошо! 💕'], ['My tummy is so happy! 😋', 'Мой животик так счастлив! 😋'], ['谢谢! Best friend ever!', '谢谢! Ты лучший друг!']],
    calm: [['你好! 👋', '你好! 👋'], ['Shall we learn something today?', 'Поучим что-нибудь сегодня?'], ['Some bamboo would be nice 🎋', 'Бамбук бы не помешал 🎋']],
    weak: [['Zzz… so hungry… 😢', 'Хр-р… так хочется есть… 😢']],
    party: [['Yay! Well done! 🎉', 'Ура! Молодец! 🎉'], ['Wow, you’re amazing!', 'Ух ты, ты супер!'], ['Another step forward! 🐾', 'Ещё один шаг вперёд! 🐾']],
    sad: [['I’m hungry… 🥺', 'Я голодный… 🥺'], ['Can I have some bamboo? 🎋', 'Можно мне бамбука? 🎋'], ['My tummy is rumbling…', 'У меня урчит в животе…'], ['Study a little and buy me a snack? 🥺', 'Позанимаешься и купишь мне перекус? 🥺']],
    sleep: [['Zzz… 😴', 'Хр-р… 😴']],
    eat: [['Yum! 谢谢! 😋', 'Вкусно! 谢谢! 😋'], ['Delicious, thank you!', 'Очень вкусно, спасибо!'], ['Nom nom nom…', 'Ням-ням-ням…']],
    tap: [['Hehe, that tickles!', 'Хи-хи, щекотно!'], ['你好! 👋', '你好! 👋'], ['Let’s learn a new word!', 'Давай выучим новое слово!'], ['Pat pat! 🐼', 'Глажу-глажу! 🐼'], ['Again! Again!', 'Ещё! Ещё!']],
    held: [['Wheee! 🎈', 'Уи-и-и! 🎈'], ['I can fly! ✨', 'Я умею летать! ✨'], ['Hey, put me down! 😆', 'Эй, поставь меня! 😆']],
    dizzy: [['Everything is spinning… 😵', 'Всё кружится… 😵'], ['Oof! Again? 😵‍💫', 'Ох! Ещё раз? 😵‍💫']],
    land: [['Ta-da! 🐾', 'Та-да! 🐾'], ['Safe landing!', 'Мягкая посадка!']],
    wave: [['你好! 👋', '你好! 👋'], ['Hi there! 👋', 'Привет! 👋']],
    nice: [['Looking good! 😎', 'Ну как я тебе? 😎'], ['I love it! 💕', 'Мне так нравится! 💕'], ['So stylish! ✨', 'Как стильно! ✨'], ['Thank you! 谢谢!', 'Спасибо! 谢谢!']],
    home: [['What a nice home! 🏡', 'Какой уютный дом! 🏡'], ['I like it here! 💕', 'Мне тут нравится! 💕'], ['So pretty! ✨', 'Как красиво! ✨']],
    eatself: [['A little bamboo snack 🎋', 'Немного бамбука на перекус 🎋'], ['Crunch crunch 🎋', 'Хрум-хрум 🎋']],
    yawn: [['*yawn* 🥱', '*зевает* 🥱']],
    fly: [['A butterfly! 🦋', 'Бабочка! 🦋'], ['Come back, butterfly!', 'Бабочка, вернись!']],
    spot: [['Ooh, food! 😋', 'О, еда! 😋'], ['Is that for me?! 🥰', 'Это мне?! 🥰'], ['Yummy! Coming! 🐾', 'Вкуснятина! Бегу! 🐾']],
    bamboo: [['Crunchy! My favourite 🎋', 'Хрустит! Моё любимое 🎋']],
    tangerine: [['So juicy! A lucky day 🍊', 'Какой сочный! Удачный день 🍊']],
    baozi: [['Warm and soft! 谢谢!', 'Тёплая и мягкая! 谢谢!']],
    mooncake: [['A mooncake! Best day ever! 🥮', 'Лунный пряник! Лучший день! 🥮']]
  };
  /* the New Year season (festive.js): winter world, a few extra lines; null outside the season */
  function NY() { return window.zhFest && zhFest.on() ? zhFest : null; }
  function pick(m) { var a = (NY() && NY().say(m, decos())) || SAY[m] || SAY.happy, x = a[Math.floor(Math.random() * a.length)]; return x[lang === 'ru' ? 1 : 0]; }
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* ---------- drawing ---------- */
  var FOOD = {
    bamboo: '<g><rect x="-3" y="-20" width="6" height="34" rx="3" fill="#6aa84f"/><path d="M-3 -8h6M-3 4h6" stroke="#3d7a2e" stroke-width="1.4"/><path d="M3 -16q11-6 15-1q-8 5-15 3z" fill="#7cc35a"/></g>',
    baozi: '<g><path d="M-11 4q0-14 11-14q11 0 11 14z" fill="#fbf4e6" stroke="#cdbb9c" stroke-width="1.5"/><path d="M-4 -8q4 3 8 0" stroke="#cdbb9c" stroke-width="1.3" fill="none"/></g>',
    mooncake: '<g><circle r="10" fill="#c98a3c" stroke="#8d5a1f" stroke-width="1.5"/><circle r="5.5" fill="none" stroke="#8d5a1f" stroke-width="1.2"/></g>',
    tangerine: '<g><circle r="9" fill="#f39a1e"/><path d="M0 -9q3-5 7-4q-3 4-7 4z" fill="#5c9e3c"/></g>'
  };
  /* soft 3D look: shaded fills (each drawing gets its own gradient ids) */
  var GID = 0;
  function defs(g) {
    return '<defs><radialGradient id="pw' + g + '" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f6f1e8"/><stop offset="1" stop-color="#ded5c7"/></radialGradient>' +
      '<radialGradient id="pk' + g + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5d534d"/><stop offset=".55" stop-color="#2c2623"/><stop offset="1" stop-color="#151110"/></radialGradient>' +
      '<radialGradient id="pr' + g + '" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ea5a4a"/><stop offset="1" stop-color="#a3241c"/></radialGradient></defs>';
  }
  function eyes(mood) {
    if (mood === 'party' || mood === 'joy') return '<path d="M34 58.5Q41.5 49.5 49 58.5M71 58.5Q78.5 49.5 86 58.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
    if (mood === 'sleep' || mood === 'weak') return '<path d="M34 57Q41.5 63 49 57M71 57Q78.5 63 86 57" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    if (mood === 'dizzy') return '<g class="pdspin"><path d="M41.5 57m-5 0a5 5 0 1 1 5 5a3 3 0 1 1 -3 -3" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g><g class="pdspin"><path d="M78.5 57m-5 0a5 5 0 1 1 5 5a3 3 0 1 1 -3 -3" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
    var py = mood === 'sad' ? 59.6 : mood === 'held' ? 56.6 : 57.8;
    return '<g class="pdblink"><circle cx="41.5" cy="57" r="8.3" fill="#fff"/><circle cx="78.5" cy="57" r="8.3" fill="#fff"/>' +
      '<circle cx="42.6" cy="' + py + '" r="5.7" fill="#1b1614"/><circle cx="77.4" cy="' + py + '" r="5.7" fill="#1b1614"/>' +
      '<circle cx="44.8" cy="' + (py - 2.8) + '" r="2.5" fill="#fff"/><circle cx="79.6" cy="' + (py - 2.8) + '" r="2.5" fill="#fff"/>' +
      '<circle cx="40.8" cy="' + (py + 2.3) + '" r="1.1" fill="#fff"/><circle cx="75.6" cy="' + (py + 2.3) + '" r="1.1" fill="#fff"/></g>';
  }
  function mouth(mood) {
    if (mood === 'party' || mood === 'joy') return '<path d="M53.5 75.5Q60 87 66.5 75.5Z" fill="#c94458"/><path d="M56.5 81.5Q60 85 63.5 81.5Q60 79.5 56.5 81.5Z" fill="#f28a9a"/>';
    if (mood === 'sad' || mood === 'weak') return '<path d="M55 80.5Q60 75.5 65 80.5" stroke="#2a2522" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    if (mood === 'calm') return '<path d="M55.5 77.2Q60 80 64.5 77.2" stroke="#2a2522" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    if (mood === 'eat') return '<ellipse class="pdchew" cx="60" cy="78.5" rx="3.8" ry="2.8" fill="#c94458"/>';
    if (mood === 'sleep') return '<ellipse cx="60" cy="78" rx="2.3" ry="1.9" fill="#2a2522"/>';
    if (mood === 'held') return '<ellipse cx="60" cy="79.5" rx="3.6" ry="4.4" fill="#c94458"/>';
    if (mood === 'dizzy') return '<path d="M52 79q4-3.5 8 0t8 0" stroke="#2a2522" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
    return '<path d="M54.5 76Q57.3 79.8 60 76.5Q62.7 79.8 65.5 76" stroke="#2a2522" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  }
  /* o: { mood, wear: {hat, neck, eyes, ear, body}, food, noshadow }. Big head, small body (chibi).
     Moods: happy, calm, love, party, sad, weak (asleep from hunger), sleep, eat, joy (eyes shut with a big smile), held (surprised "o"), dizzy. */
  function pandaSvg(o) {
    o = o || {}; var mood = o.mood || 'happy', w = o.wear || {}, g = ++GID, W = 'url(#pw' + g + ')', B = 'url(#pk' + g + ')';
    var s = '<svg class="pd pd-' + mood + '" viewBox="0 0 120 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + defs(g);
    if (!o.noshadow) s += '<ellipse cx="60" cy="120" rx="30" ry="4" fill="rgba(0,0,0,.14)"/>';
    s += '<g class="pdbody">';
    s += '<g class="pdfl"><ellipse cx="47" cy="114.5" rx="9.5" ry="6.5" fill="' + B + '"/><ellipse cx="47" cy="116" rx="4.5" ry="3" fill="#6a5e57"/></g>';
    s += '<g class="pdfr"><ellipse cx="73" cy="114.5" rx="9.5" ry="6.5" fill="' + B + '"/><ellipse cx="73" cy="116" rx="4.5" ry="3" fill="#6a5e57"/></g>';
    s += '<ellipse cx="60" cy="101" rx="25" ry="17" fill="' + (w.body === 'jacket' ? 'url(#pr' + g + ')' : W) + '"/>';
    if (w.body === 'jacket') s += '<path d="M60 88v30" stroke="#f2c04b" stroke-width="2"/><circle cx="60" cy="99" r="2" fill="#f2c04b"/><circle cx="60" cy="107" r="2" fill="#f2c04b"/>';
    else s += '<ellipse cx="60" cy="104" rx="14" ry="10" fill="#fbf8f2" opacity=".8"/>';
    if (mood === 'party' || mood === 'held') s += '<ellipse cx="33" cy="88" rx="7.5" ry="11" transform="rotate(-38 33 88)" fill="' + B + '"/><ellipse cx="87" cy="88" rx="7.5" ry="11" transform="rotate(38 87 88)" fill="' + B + '"/>';
    else if (mood === 'eat') s += '<ellipse cx="37" cy="101" rx="7.5" ry="10.5" transform="rotate(25 37 101)" fill="' + B + '"/><ellipse cx="81" cy="91" rx="7.5" ry="10.5" transform="rotate(-40 81 91)" fill="' + B + '"/>';
    else s += '<g class="pdal"><ellipse cx="37" cy="101" rx="7.5" ry="10.5" transform="rotate(25 37 101)" fill="' + B + '"/></g><g class="pdar"><ellipse cx="83" cy="101" rx="7.5" ry="10.5" transform="rotate(-25 83 101)" fill="' + B + '"/></g>';
    if (w.neck === 'scarf') s += '<path d="M37 89Q60 101 83 89L84 97Q60 109 36 97Z" fill="#c8322a"/><path d="M70 99L76 114L66 112Z" fill="#b02a22"/>';
    if (w.neck === 'bell') s += '<path d="M38 92Q60 101 82 92" stroke="#c8322a" stroke-width="4" fill="none"/><circle cx="60" cy="100" r="5" fill="#f2c04b" stroke="#a87b16" stroke-width="1.2"/><circle cx="58.5" cy="98.5" r="1.4" fill="#fff6d0"/>';
    s += '</g><g class="pdhead">';
    s += '<circle cx="21" cy="22" r="13.5" fill="' + B + '"/><circle cx="99" cy="22" r="13.5" fill="' + B + '"/><circle cx="21" cy="23" r="6.2" fill="#4d433e"/><circle cx="99" cy="23" r="6.2" fill="#4d433e"/>';
    s += '<ellipse cx="60" cy="55" rx="51" ry="38" fill="' + W + '"/><ellipse cx="42" cy="32" rx="17" ry="7" transform="rotate(-14 42 32)" fill="#fff" opacity=".55"/>';
    s += '<ellipse cx="40" cy="58" rx="14" ry="15.5" transform="rotate(-25 40 58)" fill="' + B + '"/><ellipse cx="80" cy="58" rx="14" ry="15.5" transform="rotate(25 80 58)" fill="' + B + '"/>';
    s += eyes(mood);
    var blush = mood === 'joy' || mood === 'love' ? '1' : '.75';
    s += '<ellipse cx="23" cy="73" rx="7.5" ry="4.5" fill="' + PK + '" opacity="' + blush + '"/><ellipse cx="97" cy="73" rx="7.5" ry="4.3" fill="' + PK + '" opacity="' + blush + '"/>';
    s += '<ellipse cx="60" cy="71" rx="5" ry="3.6" fill="' + B + '"/><ellipse cx="58.6" cy="69.9" rx="1.6" ry="1" fill="#8b7f78"/>' + mouth(mood);
    if (mood === 'sad' || mood === 'weak') s += '<path class="pdtear" d="M29 68q-3.5 5.5 0 8q3.5-2.5 0-8z" fill="#7cc0f0"/>';
    if (w.eyes === 'glasses') s += '<g fill="rgba(255,255,255,.18)" stroke="#3a2f2a" stroke-width="2.4"><circle cx="41.5" cy="57" r="14"/><circle cx="78.5" cy="57" r="14"/></g><path d="M55.5 56Q60 53 64.5 56" stroke="#3a2f2a" stroke-width="2.4" fill="none"/>';
    if (w.eyes === 'shades') s += '<g fill="#23232b"><rect x="25" y="49" width="32" height="17" rx="7"/><rect x="63" y="49" width="32" height="17" rx="7"/></g><path d="M57 55h6" stroke="#111" stroke-width="2.6"/><path d="M29 53h8M67 53h8" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>';
    if (w.ear === 'bow') s += '<g transform="translate(100 18)"><path d="M0 0L-12-8L-12 8ZM0 0L12-8L12 8Z" fill="#e0457b"/><circle r="3.8" fill="#c2185b"/></g>';
    if (w.ear === 'flower') s += '<g transform="translate(99 16)"><circle cx="0" cy="-6" r="4.8" fill="#f7a8c4"/><circle cx="6" cy="-1" r="4.8" fill="#f7a8c4"/><circle cx="3" cy="6" r="4.8" fill="#f7a8c4"/><circle cx="-4" cy="5" r="4.8" fill="#f7a8c4"/><circle cx="-6" cy="-2" r="4.8" fill="#f7a8c4"/><circle r="3.2" fill="#f2c04b"/></g>';
    if (w.hat === 'straw') s += '<path d="M8 27L60 1L112 27Q60 37 8 27Z" fill="#d8b46a" stroke="#8a6a2e" stroke-width="2" stroke-linejoin="round"/><path d="M30 20Q60 25 90 20" stroke="#b8322a" stroke-width="3.2" fill="none"/>';
    if (w.hat === 'lion') s += '<path d="M16 31Q60-12 104 31Z" fill="url(#pr' + g + ')"/><path d="M16 31Q60 21 104 31" stroke="#f2c04b" stroke-width="5" fill="none"/><circle cx="60" cy="6" r="5" fill="#f2c04b"/><circle cx="43" cy="17" r="3" fill="#fff"/><circle cx="77" cy="17" r="3" fill="#fff"/>';
    if (w.hat === 'doppi') s += '<g>' +   /* Uzbek (Chust) doppi, drawn from the owner photo: white paisleys with black details, two white lines at the bottom */
      '<path d="M34 27L36.6 11Q46 3.6 60 1.6V32.6Z" fill="#211e1d"/><path d="M86 27L83.4 11Q74 3.6 60 1.6V32.6Z" fill="#141211"/>' +
      '<path d="M60 1.6V32.6" stroke="#3d3836" stroke-width=".8"/><path d="M36.6 11Q46 3.6 60 1.6Q74 3.6 83.4 11" stroke="#3d3836" stroke-width=".6" fill="none"/>' +
      '<g transform="translate(43.5 17) rotate(-8) scale(.85)"><path d="M-4.5 0.5C-5 -3 -1.5 -5 2 -4.4C5.5 -4.4 8.5 -6.5 11.5 -10.5C10.5 -5 7.5 -0.5 3.5 2.2C0.5 4.2 -4 4 -4.5 0.5Z" fill="#f4f1ea"/><path d="M-2.2 0.4C-2.4-1.8-.4-2.6 1.6-2.2C4-2.3 6.4-3.6 8.6-6.6" stroke="#1c1a19" stroke-width=".6" fill="none" stroke-linecap="round"/><ellipse cx="-.4" cy=".4" rx="1.4" ry="1.2" stroke="#1c1a19" stroke-width=".6" fill="none"/><circle cx="-.4" cy=".4" r=".45" fill="#1c1a19"/></g><g transform="translate(76.5 17) rotate(8) scale(-1 1) scale(.85)"><path d="M-4.5 0.5C-5 -3 -1.5 -5 2 -4.4C5.5 -4.4 8.5 -6.5 11.5 -10.5C10.5 -5 7.5 -0.5 3.5 2.2C0.5 4.2 -4 4 -4.5 0.5Z" fill="#f4f1ea"/><path d="M-2.2 0.4C-2.4-1.8-.4-2.6 1.6-2.2C4-2.3 6.4-3.6 8.6-6.6" stroke="#1c1a19" stroke-width=".6" fill="none" stroke-linecap="round"/><ellipse cx="-.4" cy=".4" rx="1.4" ry="1.2" stroke="#1c1a19" stroke-width=".6" fill="none"/><circle cx="-.4" cy=".4" r=".45" fill="#1c1a19"/></g>' +
      '<g fill="#f4f1ea"><circle cx="52.5" cy="18" r=".7"/><circle cx="55" cy="14" r=".55"/><circle cx="67.5" cy="18" r=".7"/><circle cx="65" cy="14" r=".55"/><circle cx="40" cy="10.5" r=".55"/><circle cx="80" cy="10.5" r=".55"/></g>' +
      '<path transform="matrix(.98 .21 0 1 34.6 21)" d="M0 1.2H26M0 5H26" stroke="#f4f1ea" stroke-width="1.4" fill="none"/><path transform="matrix(.98 -.21 0 1 60 26.5)" d="M0 1.2H26M0 5H26" stroke="#f4f1ea" stroke-width="1.4" fill="none"/></g>';
    if (w.hat === 'crown') s += '<path d="M40 20L42 3L51 12L60 0L69 12L78 3L80 20Z" fill="#f2c04b" stroke="#a87b16" stroke-width="1.6" stroke-linejoin="round"/><circle cx="60" cy="13" r="2.6" fill="#c8322a"/>';
    if (w.hat === 'santa') s += '<g transform="' + (w.ear ? 'translate(120 0) scale(-1 1) ' : '') + 'rotate(-3 60 24)">' + zhXmas.santa('pn' + g) + '</g>';   /* a bow or flower on the right ear: the tip hangs to the left */
    s += '</g>';
    if (mood === 'eat' && FOOD[o.food || 'bamboo'] && (o.bite || 0) < 4) s += '<g transform="translate(86 78) rotate(-20) scale(' + (1.4 - (o.bite || 0) * .28) + ')"><g class="pdbite">' + FOOD[o.food || 'bamboo'] + '</g></g>';
    if (mood === 'sleep' || mood === 'weak') s += '<text class="pdz" x="96" y="18" font-size="14" font-weight="700" fill="#8d8aa8">z</text><text class="pdz z2" x="105" y="8" font-size="10" font-weight="700" fill="#8d8aa8">z</text>';
    if (mood === 'party' || mood === 'love' || mood === 'joy') s += '<path class="pdheart" d="M10 36c-4-4-10 1-4 6l4 4 4-4c6-5 0-10-4-6z" fill="#e8546a"/><path class="pdheart h2" d="M110 42c-3-3-8 1-3 5l3 3 3-3c5-4 0-8-3-5z" fill="#e8546a"/>';
    if (mood === 'dizzy') s += '<g class="pdstars"><path d="M30 6l2 5 5 .5-4 3 1.5 5-4.5-3-4.5 3 1.5-5-4-3 5-.5z" fill="#f2c04b"/><path d="M90 4l1.6 4 4 .4-3.2 2.4 1.2 4-3.6-2.4-3.6 2.4 1.2-4-3.2-2.4 4-.4z" fill="#f2c04b"/></g>';
    return s + '</svg>';
  }

  /* houses (drawn in the right part of the 360 x 200 scene; ground at y = 172) */
  var HOUSE = {
    hut: '<rect x="222" y="112" width="106" height="60" fill="#b98a55"/><path d="M231 112v60M240 112v60M249 112v60M301 112v60M310 112v60M319 112v60" stroke="#9c7040" stroke-width="2"/>' +
      '<path d="M206 116L275 62L344 116Z" fill="#d9b36c" stroke="#a07c3a" stroke-width="2.5" stroke-linejoin="round"/><path d="M226 104l98 0M240 92l70 0" stroke="#bf9a52" stroke-width="2"/>' +
      '<path d="M261 172v-30a14 14 0 0 1 28 0v30z" fill="#5b3a22"/>',
    tea: '<rect x="220" y="114" width="110" height="58" fill="#f6efe2" stroke="#d9cdb8" stroke-width="1.5"/><rect x="220" y="114" width="8" height="58" fill="#b8322a"/><rect x="322" y="114" width="8" height="58" fill="#b8322a"/>' +
      '<path d="M202 118Q275 100 348 118L336 100Q275 86 214 100Z" fill="#4f6b6b"/><path d="M230 100Q275 66 320 100Z" fill="#5f7d7d"/><path d="M202 118Q197 110 192 110M348 118Q353 110 358 110" stroke="#4f6b6b" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="262" y="138" width="26" height="34" rx="2" fill="#b8322a"/><circle cx="240" cy="140" r="9" fill="#e7d7b8" stroke="#8a6a2e" stroke-width="2"/><circle cx="310" cy="140" r="9" fill="#e7d7b8" stroke="#8a6a2e" stroke-width="2"/>',
    pagoda: '<rect x="238" y="124" width="74" height="48" fill="#c0392b"/><rect x="250" y="92" width="50" height="30" fill="#c0392b"/><rect x="262" y="64" width="26" height="26" fill="#c0392b"/>' +
      '<path d="M218 126Q275 112 332 126L318 114Q275 104 232 114Z" fill="#2f5d50"/><path d="M232 94Q275 82 318 94L306 84Q275 76 244 84Z" fill="#2f5d50"/><path d="M246 66Q275 56 304 66L294 58Q275 52 256 58Z" fill="#2f5d50"/>' +
      '<path d="M275 52V36" stroke="#f2c04b" stroke-width="3"/><circle cx="275" cy="34" r="4" fill="#f2c04b"/><rect x="264" y="144" width="22" height="28" rx="11" fill="#5b2a1e"/><rect x="267" y="100" width="16" height="14" fill="#f6d77a"/>',
    palace: '<rect x="210" y="118" width="134" height="54" fill="#efe4cc"/><rect x="216" y="118" width="7" height="54" fill="#b8322a"/><rect x="331" y="118" width="7" height="54" fill="#b8322a"/><rect x="250" y="118" width="7" height="54" fill="#b8322a"/><rect x="297" y="118" width="7" height="54" fill="#b8322a"/>' +
      '<path d="M196 122Q277 104 358 122L344 102Q277 88 210 102Z" fill="#3f8f6b"/><path d="M224 102Q277 66 330 102Z" fill="#4aa37b"/><path d="M226 101Q277 94 328 101" stroke="#e1b542" stroke-width="3" fill="none"/><path d="M200 121Q277 106 354 121" stroke="#e1b542" stroke-width="3" fill="none"/>' +
      '<rect x="264" y="136" width="26" height="36" rx="3" fill="#b8322a"/><circle cx="277" cy="82" r="5" fill="#e1b542"/>'
  };
  var DECO = {
    lantern: '<g class="pdsway"><path d="M224 104V122" stroke="#8a6a2e" stroke-width="1.5"/><g transform="translate(224 132)"><ellipse rx="10" ry="9" fill="#d33a2c"/><rect x="-5.5" y="-11" width="11" height="3.5" fill="#f2c04b"/><rect x="-5.5" y="7.5" width="11" height="3.5" fill="#f2c04b"/><path d="M0 11v8" stroke="#f2c04b" stroke-width="2"/></g></g>' +
      '<g class="pdsway"><path d="M326 104V122" stroke="#8a6a2e" stroke-width="1.5"/><g transform="translate(326 132)"><ellipse rx="10" ry="9" fill="#d33a2c"/><rect x="-5.5" y="-11" width="11" height="3.5" fill="#f2c04b"/><rect x="-5.5" y="7.5" width="11" height="3.5" fill="#f2c04b"/><path d="M0 11v8" stroke="#f2c04b" stroke-width="2"/></g></g>',
    grove: '<g><path d="M12 172V58M24 172V74M5 172V96" stroke="#5f9e45" stroke-width="6"/><path d="M9 90h6M9 120h6M9 150h6M21 100h6M21 130h6M2 120h6M2 146h6" stroke="#3d7a2e" stroke-width="2"/>' +
      '<path d="M12 70q14-8 20-2q-10 6-20 2zM24 86q-14-8-20-2q10 6 20 2zM12 104q14-6 18 0q-10 4-18 0z" fill="#7cc35a"/></g>',
    blossom: '<g><path d="M196 172V120Q196 104 186 96M196 124Q204 110 214 106" stroke="#6b4a33" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      '<g fill="#f7b7cc"><circle cx="184" cy="92" r="13"/><circle cx="200" cy="86" r="14"/><circle cx="215" cy="100" r="12"/><circle cx="192" cy="104" r="10"/></g><g fill="#fbd3e0"><circle cx="190" cy="88" r="4"/><circle cx="208" cy="96" r="3.5"/><circle cx="198" cy="100" r="3"/></g></g>',
    pond: '<g><ellipse cx="190" cy="186" rx="30" ry="8" fill="#7cc0e0" stroke="#5aa3c6" stroke-width="2"/><path class="pdkoi" d="M182 186q4-3 8 0q-4 3-8 0zM190 186l4-3v6z" fill="#f08a24"/><circle cx="203" cy="184" r="3" fill="#6aa84f"/></g>',
    kite: '<g transform="translate(100 -2)"><g class="pdkite"><path d="M150 14L162 30L150 48L138 30Z" fill="#d33a2c" stroke="#8a1f1c" stroke-width="1.5"/><path d="M150 14V48M138 30H162" stroke="#f2c04b" stroke-width="1.5"/><path d="M150 48Q146 60 154 70Q148 80 156 92" stroke="#8a6a2e" stroke-width="1.2" fill="none"/><path d="M151 60l-5 2 5 2zM153 80l-5 2 5 2z" fill="#f2c04b"/></g></g>'
  };
  /* open meadow (before a house is bought): rocks, grass and little flowers */
  var ROCKS = '<ellipse cx="292" cy="170" rx="24" ry="9" fill="#b9b0a1"/><ellipse cx="284" cy="166" rx="12" ry="6" fill="#cfc7b8"/><ellipse cx="322" cy="172" rx="12" ry="5" fill="#aaa092"/>', MEADOW =
    '<path d="M236 172q2-12 4 0M242 172q3-14 5 0M340 172q2-10 4 0M346 172q3-13 5 0M258 172q2-9 3 0" stroke="#7fae5b" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
    '<g fill="#f7b7cc"><circle cx="250" cy="176" r="3"/><circle cx="312" cy="180" r="3"/></g><g fill="#f2c04b"><circle cx="250" cy="176" r="1.2"/><circle cx="312" cy="180" r="1.2"/></g>';
  var TOP = 110;
  /* the panda's world, 360 x 200. st.plain: never in New Year dress (samples in the Store and the Home picker). st.nopanda: without the panda (the panda page draws a live one on top) */
  function sceneSvg(st) {
    var night = st.mood === 'sleep', w = st.wear || {}, X = !st.plain && NY() ? NY().scene : null, SKY = X ? X.sky(night) : night ? ['#2d3352', '#4c5277'] : ['#fbe7cc', '#f6eedf'], HL = X ? X.hills(night) : night ? ['#3d5a4a', '#33503f'] : ['#d5e6bd', '#c3dba6'];
    var T = st.tall ? TOP : 0;   /* the panda page shows more sky above the usual 360 x 200 picture */
    var s = '<svg class="pdscene" viewBox="0 ' + (-T) + ' 360 ' + (200 + T) + '" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">';
    var sk = 'pdsky' + (++GID);   /* its own id: several scenes can be on the page at once (the Store previews) */
    s += '<defs><linearGradient id="' + sk + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + SKY[0] + '"/><stop offset="1" stop-color="' + SKY[1] + '"/></linearGradient></defs>';
    s += '<rect y="' + (-T) + '" width="360" height="' + (200 + T) + '" fill="url(#' + sk + ')"/>';
    if (T && !night) s += '<g class="pdcloud" fill="#fff" opacity=".7"><ellipse cx="230" cy="-60" rx="26" ry="9"/><ellipse cx="246" cy="-67" rx="15" ry="9"/></g><g class="pdcloud c2" fill="#fff" opacity=".6"><ellipse cx="30" cy="-20" rx="20" ry="7"/></g>';
    if (T && night) s += '<g fill="#fff"><circle cx="40" cy="-70" r="1.3"/><circle cx="150" cy="-40" r="1.1"/><circle cx="330" cy="-80" r="1.4"/><circle cx="260" cy="-20" r="1"/><circle cx="90" cy="-90" r="1"/></g>';
    s += night ? '<circle cx="300" cy="34" r="14" fill="#f6efc8"/><circle cx="294" cy="30" r="13" fill="' + SKY[0] + '"/><g fill="#fff"><circle cx="60" cy="24" r="1.4"/><circle cx="120" cy="40" r="1"/><circle cx="210" cy="18" r="1.3"/><circle cx="250" cy="50" r="1"/></g>'
      : '<circle cx="300" cy="36" r="16" fill="#f7c66b" opacity=".9"/><g class="pdcloud" fill="#fff" opacity=".8"><ellipse cx="80" cy="34" rx="22" ry="8"/><ellipse cx="94" cy="28" rx="14" ry="8"/></g>';
    s += '<path d="M0 150Q60 118 120 140T240 132T360 140V200H0Z" fill="' + HL[0] + '"/><path d="M0 168Q90 156 180 166T360 162V200H0Z" fill="' + HL[1] + '"/>';
    if (X) s += X.back(st, T, night);
    var dd = st.deco || [], xt = dd.indexOf('xtree') >= 0, sm = dd.indexOf('snowman') >= 0, hs = HOUSE[st.house], np = st.nopanda;
    dd.forEach(function (d) { if (d !== 'pond' && d !== 'lantern' && DECO[d]) s += DECO[d]; });
    if (HOUSE[st.house]) s += hs + (X ? X.house(st.house) : '') + (xt ? zhXmas.houseLights(st.house) : '');
    else s += (X ? X.meadow(!sm) : (sm ? '' : ROCKS) + MEADOW) + (dd.indexOf('lantern') >= 0 ? '<path d="M216 172V100M332 172V100" stroke="#8a5a32" stroke-width="5"/><path d="M208 104H340" stroke="#a0683a" stroke-width="6" stroke-linecap="round"/>' : '');
    if (dd.indexOf('lantern') >= 0) s += DECO.lantern;
    /* the Christmas tree (Store item) with gifts and lights: beside the bamboo grove if there is one, small next to the panda in still pictures */
    if (xt) s += (np ? zhXmas.treeSet(dd.indexOf('grove') >= 0 ? 100 : 78, 178, !T ? 1.1 : dd.indexOf('grove') >= 0 ? 1.2 : 1.36, !X) : zhXmas.treeSet(74, 178, .8, !X)) + zhXmas.topLights(-T - 1);
    if (dd.indexOf('pond') >= 0) s += DECO.pond;
    /* the snowman (Store item): on the meadow; with a house, between the tree and the house, or in front of the house when that place is taken */
    if (sm) {
      var sp = !hs ? [dd.indexOf('lantern') >= 0 ? 274 : 288, 175, 1.35] : dd.indexOf('blossom') >= 0 || !np ? [336, 191, .8] : [xt && dd.indexOf('grove') >= 0 ? 181 : 174, 175, .85];
      s += '<g transform="translate(' + sp[0] + ' ' + sp[1] + ') scale(' + sp[2] + ')">' + (X ? '' : '<ellipse cy="1" rx="24" ry="5" fill="#fff"/>') + zhXmas.snowman() + '</g>';
    }
    if (!st.nopanda) s += '<svg ' + (xt ? 'x="110" y="103" width="92" height="95"' : 'x="62" y="66" width="128" height="132"') + ' viewBox="0 0 120 124" class="pd pd-' + st.mood + '">' + pandaSvg({ mood: st.mood, wear: w, food: st.food }).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>';
    return s + '</svg>';
  }

  /* ---------- state ---------- */
  function S() { return window.zhShop ? zhShop.state() : { eq: {}, pd: {} }; }
  function owned() { return !!(window.zhShop && zhShop.count('panda') > 0); }
  function wearing() { var e = S().eq || {}; return { hat: e.hat || '', neck: e.neck || '', eyes: e.eyes || '', ear: e.ear || '', body: e.body || '' }; }
  function decos() { return window.zhShop ? (zhShop.decoShown ? zhShop.decoShown() : zhShop.ownedOf('deco')) : []; }
  function name() { var n = window.zhShop && zhShop.petName ? zhShop.petName() : ''; return n || t2('pd_defname'); }
  function cheered() { var t = +localStorage.getItem('zh-pd-ch') || 0; return Date.now() - t < 10 * 60e3; }
  function fedRecently() { var pd = S().pd || {}; return Date.now() - (pd.lf || 0) < 4 * 3600e3; }
  function studied() { try { return window.__zh.streakNow().reached; } catch (e) { return false; } }
  function night() { var h = new Date().getHours(); return h >= 23 || h < 6; }
  function full() { return window.zhShop && zhShop.fullness ? zhShop.fullness() : 100; }
  /* the mood comes from how full the panda is */
  function moodNow() {
    var h = full();
    if (h < 25) return 'weak';
    if (h < 50) return 'sad';
    if (cheered()) return 'party';
    if (night()) return 'sleep';
    return h >= 80 ? 'love' : 'calm';
  }

  var css = document.createElement('style');
  css.textContent =
    'svg.pd{overflow:visible}' +
    /* small panda on the home screen */
    '.pzmini{float:right;width:84px;height:88px;margin:-6px -2px 0 8px;padding:0;border:0;background:none;cursor:pointer;position:relative;-webkit-tap-highlight-color:transparent}' +
    '.pzmini .pzm{position:absolute;inset:0;transform-origin:50% 100%}.pzmini svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.pzmini.walk .pzm{animation:pzwalkm 4s ease-in-out}.pzmini.walk .pdfl{animation:pdstep .4s ease-in-out infinite}.pzmini.walk .pdfr{animation:pdstep .4s ease-in-out .2s infinite}' +
    '.pzmini.hop .pzm{animation:pzhop .9s ease-out}.pzmini.spin .pzm{animation:pzspin .9s ease-in-out}.pzmini.wave .pdar{animation:pdwave .35s ease-in-out 6 alternate}' +
    '.pzmini.look .pdhead{animation:pdlook 2.4s ease-in-out}.pzmini:active .pzm{transform:scale(.92)}' +
    '@keyframes pzwalkm{0%,100%{transform:translateX(0)}25%{transform:translateX(-10px)}50%{transform:translateX(0) scaleX(-1)}75%{transform:translateX(6px) scaleX(-1)}}' +
    '@keyframes pzhop{0%,100%{transform:translateY(0) scale(1)}15%{transform:translateY(0) scale(1.1,.88)}45%{transform:translateY(-16px) scale(.95,1.06)}80%{transform:translateY(0) scale(1.08,.92)}}' +
    '@keyframes pzspin{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}' +
    /* the panda page */
    '.pzhead{display:flex;align-items:center;gap:10px;margin:4px 2px 12px}.pzhead h2{flex:1;margin:0;font-size:24px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.pzhead button{flex:none;padding:8px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:14px;cursor:pointer}' +
    '.pzstage{position:relative;width:100%;aspect-ratio:360/310;border-radius:24px;overflow:hidden;border:1px solid var(--line);box-shadow:0 14px 28px -20px rgba(43,32,28,.45);touch-action:pan-y;user-select:none;-webkit-user-select:none}' +
    '.pzstage>svg.pdscene{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.pzact{position:absolute;left:0;top:0;touch-action:none;cursor:grab;will-change:transform}.pzact.held{cursor:grabbing}.pzflip,.pztilt,.pzin{width:100%;height:100%;transform-origin:50% 92%}' +
    '.pzact svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.pzshadow{position:absolute;left:0;top:0;height:8px;border-radius:50%;background:rgba(0,0,0,.16);pointer-events:none}' +
    '.pzfly{position:absolute;left:0;top:0;width:22px;height:18px;pointer-events:none}.pzfly svg{width:100%;height:100%;animation:pzflap .22s ease-in-out infinite alternate;transform-origin:50% 50%}' +
    '.pzstage .pdbub{position:absolute;left:0;top:0;transform:translate(-50%,-100%);max-width:62%;padding:8px 12px;border-radius:16px;background:#fff;color:#2b201c;font-size:14px;line-height:1.35;box-shadow:0 6px 16px -8px rgba(0,0,0,.35);pointer-events:none;white-space:normal;text-align:center}' +
    '.pzstage .pdbub i{display:block;animation:pdpop .35s cubic-bezier(.3,1.6,.5,1)}' +
    '.pzstat{margin:10px 4px 0;color:var(--muted);font-size:14px;text-align:center}.pztip{margin:6px 4px 0;color:var(--muted);font-size:13px;text-align:center;opacity:.85}' +
    '.pzrow{display:flex;gap:8px;margin-top:14px}.pzrow button{flex:1;min-width:0;padding:12px 6px;font:inherit;font-size:15px;font-weight:600;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}' +
    '.pzrow button.main{flex:1.4}.pzrow button:last-child:not(.main){flex:0 0 52px}' +
    '.pzcl{max-height:92vh;overflow-y:auto;box-sizing:border-box}.pzcl h3{margin:2px 0 8px}.pzcl .pv{display:flex;justify-content:center;padding-top:12px}.pzcl .pv svg.pd{width:150px;height:155px}' +
    '.pzcl .pv svg.pdscene{width:100%;max-width:420px;height:auto;border-radius:18px;border:1px solid var(--line)}' +
    '.pzcl .say{min-height:22px;margin:4px 0 8px;font-weight:700;color:var(--seal)}.pzcl .say.pop{animation:pdpop .35s cubic-bezier(.3,1.6,.5,1)}' +
    '.pzcl h4{margin:12px 2px 8px;text-align:left;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}' +
    '.pzcl .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}.pzcl .tip{font-size:13px;margin:10px 0 12px}' +
    '.pzcl .tl{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 6px;border-radius:16px;border:2px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;min-width:0}' +
    '.pzcl .tl svg{width:64px;height:66px;display:block;pointer-events:none}.pzcl .tl svg.pdscene{width:100%;height:58px;border-radius:10px}' +
    '.pzcl .tl .nm{font-size:12px;line-height:1.2;font-weight:600}.pzcl .tl.on{border-color:var(--seal);background:color-mix(in srgb,var(--seal) 10%,var(--surface))}' +
    '.pzcl .tl .ck{position:absolute;top:-7px;right:-7px;width:22px;height:22px;border-radius:50%;background:var(--seal);color:#fff;font-style:normal;font-size:13px;line-height:22px;font-weight:800}' +
    '.pzcl .tl.lock svg{opacity:.4;filter:grayscale(.7)}.pzcl .tl .pr{font-style:normal;font-size:11px;color:var(--muted);font-weight:700}.pzcl .tl:active{transform:scale(.95)}' +
    '.pzname input{width:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;font-size:18px;text-align:center;margin-bottom:12px}' +
    /* body-part movement (the feet, arms and head are separate groups in the drawing) */
    '.pd .pdbody,.pd .pdhead{transform-box:fill-box;transform-origin:50% 100%}' +
    '.pd .pdfl{transform-box:view-box;transform-origin:47px 109px}.pd .pdfr{transform-box:view-box;transform-origin:73px 109px}' +
    '.pd .pdar{transform-box:view-box;transform-origin:79px 93px}.pd .pdal{transform-box:view-box;transform-origin:41px 93px}' +
    '.pd-happy .pdhead,.pd-love .pdhead{animation:pdnod 3.2s ease-in-out infinite}.pd-happy .pdbody,.pd-love .pdbody{animation:pdbreath 3.2s ease-in-out infinite}' +
    '.pd-calm .pdbody,.pd-weak .pdbody,.pd-weak .pdhead{animation:pdbreath 4s ease-in-out infinite}' +
    '.pzact.lie .pzin{transform:translate(40%,-30%) rotate(-80deg)}.pzmini.lie .pzm{transform:translate(28%,-30%) rotate(-80deg) scale(.85)}' +
    '.pzneed{margin:10px 4px 0;display:flex;align-items:center;gap:10px}.pzneed .lb{flex:none;font-size:13px;font-weight:700;color:var(--muted)}' +
    '.pzneed .pzbar{flex:1;height:12px;border-radius:6px;background:var(--line);overflow:hidden}.pzneed .pzbar i{display:block;height:100%;border-radius:6px;transition:width .6s}' +
    '.pzneed .pc{flex:none;min-width:40px;text-align:right;font-weight:800;font-size:14px}' +
    '.pzhungry{margin:10px 0 0;padding:12px 14px;border-radius:16px;background:color-mix(in srgb,#e8546a 12%,var(--surface));border:1px solid color-mix(in srgb,#e8546a 35%,var(--line));font-weight:600;font-size:15px;line-height:1.35;text-align:center}' +
    '.pzhung{display:flex;align-items:center;gap:8px;width:100%;margin:0 0 12px;padding:10px 14px;border-radius:16px;border:1px solid color-mix(in srgb,#e8546a 35%,var(--line));background:color-mix(in srgb,#e8546a 12%,var(--surface));color:var(--ink);font:inherit;font-weight:700;font-size:15px;text-align:left;cursor:pointer}' +
    '.pzhung .go{margin-left:auto;color:var(--seal);font-size:18px}' +
    '.pd-party{animation:pdjump .7s ease-in-out infinite}.pd-sad .pdhead{animation:pdsad 4s ease-in-out infinite}.pd-sleep .pdbody,.pd-sleep .pdhead{animation:pdbreath 4.5s ease-in-out infinite}' +
    '.pd-joy .pdhead{animation:pdgiggle .3s ease-in-out infinite}.pd-held .pdfl,.pd-held .pdfr{animation:pddangle .45s ease-in-out infinite alternate}.pd-held .pdfr{animation-delay:.22s}' +
    '.pdspin{transform-box:fill-box;transform-origin:50% 50%;animation:pzspin .8s linear infinite}.pdstars{transform-box:fill-box;transform-origin:50% 50%;animation:pdstars 1.2s linear infinite}' +
    '.pdblink{transform-box:fill-box;transform-origin:50% 50%;animation:pdblink 4.6s infinite}.pdchew{transform-box:fill-box;transform-origin:50% 50%;animation:pdchew .45s ease-in-out infinite}' +
    '.pdtear{animation:pdtear 2.4s ease-in infinite}.pdz{animation:pdz 2.4s ease-in-out infinite}.pdz.z2{animation-delay:1.2s}.pdheart{transform-box:fill-box;transform-origin:50% 50%;animation:pdheart 1.4s ease-in-out infinite}.pdheart.h2{animation-delay:.7s}' +
    '.pdsway{transform-box:fill-box;transform-origin:50% 0;animation:pdsway 3.5s ease-in-out infinite}.pdkite{animation:pdkite 4s ease-in-out infinite}.pdcloud{animation:pdcloud 30s linear infinite alternate}.pdcloud.c2{animation-duration:45s;animation-direction:alternate-reverse}' +
    /* actions on the panda page */
    '.pzact.walk .pdfl,.pzact.crawl .pdfl{animation:pdstep .42s ease-in-out infinite}.pzact.walk .pdfr,.pzact.crawl .pdfr{animation:pdstep .42s ease-in-out .21s infinite}' +
    '.pzact.walk .pzin{animation:pdbob .21s ease-in-out infinite alternate}.pzact.walk .pdal{animation:pdswing .42s ease-in-out infinite alternate}.pzact.walk .pdar{animation:pdswing .42s ease-in-out .21s infinite alternate}' +
    '.pzact.crawl .pzin{transform:scale(1.08,.8)}.pzact.crawl .pdfl,.pzact.crawl .pdfr{animation-duration:.3s}' +
    '.pzact.sit .pzin{transform:scale(1.06,.9)}.pzact.nap .pzin{transform:scale(1.1,.86)}' +
    '.pzact.wave .pdar{animation:pdwave .35s ease-in-out infinite alternate}.pzact.dance .pzin{animation:pddance .55s ease-in-out infinite}' +
    '.pzact.look .pdhead{animation:pdlook 2.4s ease-in-out infinite}.pzact.land .pzin{animation:pdsquash .4s ease-out}.pzact.stretch .pzin{animation:pdstretch 1.6s ease-in-out}' +
    '.pzact.yawn .pzin{animation:pdstretch 2s ease-in-out}' +
    '.pzact.pick .pzin{transform:scale(1.06,.82)}.pzact.feed .pzin{animation:pdbreath .9s ease-in-out infinite}' +
    '.pdbite{transform-box:fill-box;transform-origin:50% 50%;animation:pdbitem .9s ease-in-out infinite}@keyframes pdbitem{0%,100%{transform:translate(0,0)}40%{transform:translate(-9px,-3px) rotate(-12deg)}}' +
    /* food: the tray under the world, food lying in the world, and little effects */
    '.pztray{margin-top:12px;padding:10px 12px;border-radius:18px;border:1px dashed var(--line);background:var(--surface)}.pztray p{margin:0 0 8px;font-size:13px;color:var(--muted);text-align:center}' +
    '.pztray .items{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.pztray .fi{position:relative;width:60px;height:60px;border-radius:16px;border:1px solid var(--line);background:var(--bg);cursor:grab;touch-action:none;padding:6px;-webkit-user-select:none;user-select:none}' +
    '.pztray .fi svg{width:100%;height:100%;display:block;pointer-events:none}.pztray .fi b{position:absolute;right:-6px;top:-6px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:var(--seal);color:#fff;font-size:12px;line-height:20px;text-align:center}' +
    '.pztray .fi:active{transform:scale(.94)}.pztray .buy{display:block;margin:0 auto;padding:10px 16px;border-radius:14px;border:0;background:var(--seal);color:#fff;font:inherit;font-weight:700;cursor:pointer}' +
    '.pzghost{position:fixed;left:0;top:0;width:56px;height:56px;margin:-28px 0 0 -28px;pointer-events:none;z-index:9900;filter:drop-shadow(0 6px 8px rgba(0,0,0,.3))}.pzghost svg{width:100%;height:100%}' +
    '.pzfood{position:absolute;left:0;top:0;pointer-events:none}.pzfood svg{width:100%;height:100%;display:block;overflow:visible}' +
    '.pzpt{position:absolute;left:0;top:0;pointer-events:none;font-weight:800;font-size:15px;color:#c94458;white-space:nowrap;animation:pzrise 1s ease-out forwards}' +
    '.pzpt.crumb{width:5px;height:5px;border-radius:50%;animation:pzfall .7s ease-in forwards}.pzpt.heart{font-size:18px;animation-duration:1.4s}' +
    '@keyframes pzrise{from{opacity:1;transform:translate(var(--x),var(--y)) scale(.6)}to{opacity:0;transform:translate(calc(var(--x) + var(--dx)),calc(var(--y) - 46px)) scale(1.15)}}' +
    '@keyframes pzfall{from{opacity:1;transform:translate(var(--x),var(--y))}to{opacity:0;transform:translate(calc(var(--x) + var(--dx)),calc(var(--y) + 26px))}}' +
    '.pzact.roll .pztilt{transform-origin:50% 62%}.pzact.roll .pzin{transform:scale(.94)}' +
    '@keyframes pdnod{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}}@keyframes pdbreath{0%,100%{transform:scale(1)}50%{transform:scale(1.025,.975)}}@keyframes pdjump{0%,100%{transform:translateY(0)}45%{transform:translateY(-9px)}}' +
    '@keyframes pdsad{0%,100%{transform:rotate(2deg) translateY(1px)}50%{transform:rotate(-2deg) translateY(2px)}}@keyframes pdblink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes pdchew{50%{transform:scaleY(.4)}}' +
    '@keyframes pdtear{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(10px)}}@keyframes pdz{0%{opacity:0;transform:translate(0,4px)}50%{opacity:1}100%{opacity:0;transform:translate(4px,-6px)}}' +
    '@keyframes pdheart{0%,100%{transform:scale(.8);opacity:.7}50%{transform:scale(1.15);opacity:1}}@keyframes pdsway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes pdkite{0%,100%{transform:translate(0,0)}50%{transform:translate(6px,-5px)}}' +
    '@keyframes pdcloud{from{transform:translateX(-30px)}to{transform:translateX(120px)}}' +
    '@keyframes pdstep{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-8deg)}}@keyframes pdbob{from{transform:translateY(0)}to{transform:translateY(-3%)}}' +
    '@keyframes pdswing{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}@keyframes pdwave{from{transform:rotate(-95deg)}to{transform:rotate(-140deg)}}' +
    '@keyframes pddangle{from{transform:rotate(-14deg) translateY(2px)}to{transform:rotate(14deg) translateY(2px)}}@keyframes pdgiggle{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}' +
    '@keyframes pdlook{0%,100%{transform:rotate(0)}30%,45%{transform:rotate(-9deg) translateY(-2px)}65%,80%{transform:rotate(7deg)}}' +
    '@keyframes pddance{0%,100%{transform:rotate(-9deg) translateY(0)}25%{transform:rotate(0) translateY(-6%)}50%{transform:rotate(9deg) translateY(0)}75%{transform:rotate(0) translateY(-6%)}}' +
    '@keyframes pdsquash{0%{transform:scale(1.25,.72)}55%{transform:scale(.92,1.08)}100%{transform:scale(1)}}@keyframes pdstretch{0%,100%{transform:scale(1)}40%,60%{transform:scale(.92,1.12)}}' +
    '@keyframes pdstars{from{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes pzflap{from{transform:scaleX(1)}to{transform:scaleX(.25)}}' +
    '@keyframes pdwiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}@keyframes pdpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}' +
    '.pdsheet{position:fixed;inset:0;z-index:9800;background:rgba(20,14,10,.45);display:flex;align-items:flex-end;justify-content:center}.pdsheet .in{width:100%;max-width:520px;background:var(--bg);border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom,0px) + 18px);text-align:center;animation:pdup .25s ease-out}' +
    '.pdsheet svg.pd{width:120px;height:124px}.pdsheet h3{margin:6px 0}.pdsheet p{color:var(--muted);margin:0 0 14px}.pdsheet .btns{display:grid;gap:10px}.pdsheet .ghost{background:transparent!important;color:var(--ink)!important;border:1px solid var(--line)!important;box-shadow:none!important}' +
    '.pdfoods{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:12px}.pdfoods button{padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--surface);font:inherit;color:var(--ink);cursor:pointer}.pdfoods button:disabled{opacity:.45}.pdfoods svg{width:44px;height:44px;display:block;margin:0 auto 4px}' +
    '@keyframes pdup{from{transform:translateY(40px);opacity:0}}' +
    '.pzstage .nytw{animation:nytw 3s steps(1) infinite}.pzstage .nytw.b{animation-delay:-1s}.pzstage .nytw.c{animation-delay:-2s}@keyframes nytw{0%{opacity:1}66%{opacity:.35}}' +   /* the tree's lights blink in steps, only in the panda's world */
    '@media (prefers-reduced-motion:reduce){.pzstage .nytw,.pd *,.pd,.pdsway,.pdkite,.pdcloud,.pzmini .pzm,.pzin,.pzfly svg{animation:none!important}}';
  document.head.appendChild(css);

  /* ---------- the small panda on the home screen ---------- */
  var mini = mk('button', 'pzmini'), miniKey = '', miniT = null;
  mini.addEventListener('click', function () { show('panda'); });
  function paintMini() {
    var m = document.getElementById('menu'); if (!m) return;
    if (!owned()) { if (mini.parentNode) mini.remove(); if (hung.parentNode) hung.remove(); return; }
    var mood = moodNow(), w = wearing(), key = mood + JSON.stringify(w);
    if (key !== miniKey) { miniKey = key; mini.innerHTML = '<div class="pzm">' + pandaSvg({ mood: mood, wear: w }) + '</div>'; }
    mini.classList.toggle('lie', mood === 'weak');
    mini.setAttribute('aria-label', t2('pd_open') + ': ' + name()); mini.title = name();
    var g = m.querySelector('.greet');
    if (g && mini.nextSibling !== g) g.parentNode.insertBefore(mini, g);
    /* hungry: a note under the greeting that opens the panda page */
    var hungry = mood === 'sad' || mood === 'weak';
    if (hungry && g) { hung.firstChild.textContent = '🐼 ' + f(t2('pd_hungry_s'), { t: name() }); if (hung.previousSibling !== g) g.parentNode.insertBefore(hung, g.nextSibling); }
    else if (hung.parentNode) hung.remove();
  }
  var hung = mk('button', 'pzhung'); hung.append(mk('span'), mk('span', 'go', '›')); hung.addEventListener('click', function () { show('panda'); });
  /* every few seconds the small panda does something on its own */
  function miniTick() {
    clearTimeout(miniT); miniT = setTimeout(miniTick, rnd(4500, 8000));
    if (!mini.parentNode || document.hidden || (typeof current !== 'undefined' && current)) return;
    var mood = moodNow(); if (mood === 'sleep' || mood === 'weak') return;
    var acts = mood === 'sad' ? ['look', 'look', 'walk'] : ['walk', 'hop', 'wave', 'look', 'spin', 'walk', 'hop'];
    var a = acts[Math.floor(Math.random() * acts.length)];
    mini.classList.remove('walk', 'hop', 'wave', 'look', 'spin'); void mini.offsetWidth; mini.classList.add(a);
    setTimeout(function () { mini.classList.remove(a); }, a === 'walk' ? 4000 : 2400);
  }
  miniTick();

  /* ---------- the panda page: a little world where the panda lives on its own ---------- */
  var pg = mk('div', 'pzpage'); pg.hidden = true; document.getElementById('page').appendChild(pg);
  var GY = 190, PW = 92, PH = PW * 124 / 120, FOOT = 121 / 124, G = 900;   /* scene units (360 x 200), ground line, panda size, gravity */
  var XMIN = PW / 2 - 4, XMAX = 360 - PW / 2 + 4, YMAX = GY + TOP - PH * FOOT;
  var stage = null, act = null, flip = null, tilt = null, inn = null, shadow = null, fly = null, bub = null, bubT = null, statEl = null, raf = 0, last = 0;
  var A = { x: 110, y: 0, vx: 0, vy: 0, face: 1, st: 'idle', until: 0, tx: 0, show: '', food: null, rot: 0, peak: 0, held: false, air: false, key: '' };
  var grab = null;
  var FOODS = [], tray = null;   /* food lying in the world: {id, x, y, vy, vx, rot, el, landed} */

  function sc() { return stage ? stage.clientWidth / 360 : 1; }
  function base() { return moodNow(); }
  function bubble() {}   /* the panda no longer talks (owner's choice) */
  /* which face to draw for the current action */
  function faceMood() {
    var b = base();
    if (A.held) return 'held';
    if (A.st === 'eat' || A.st === 'feed') return 'eat';
    if (A.st === 'goeat' || A.st === 'pick') return 'joy';
    if (A.st === 'lie') return 'weak';
    if (A.st === 'nap') return 'sleep';
    if (A.st === 'joy' || A.st === 'dance') return A.st === 'dance' ? 'party' : 'joy';
    if (A.st === 'dizzy') return 'dizzy';
    if (A.air) return 'joy';
    if (b === 'sleep') return A.st === 'idle' || A.st === 'sit' ? 'sleep' : 'happy';
    return b;
  }
  function draw() {
    var m = faceMood(), w = wearing(), food = A.st === 'feed' ? A.food : 'bamboo', bite = A.st === 'feed' ? A.bite : 0, key = m + food + bite + JSON.stringify(w);
    if (key !== A.key) { A.key = key; inn.innerHTML = pandaSvg({ mood: m, wear: w, food: food, bite: bite, noshadow: true }); }
    var cls = 'pzact' + (A.held ? ' held' : '') + (A.st === 'walk' || A.st === 'chase' || A.st === 'goeat' ? ' walk' : '') + (['crawl', 'sit', 'nap', 'wave', 'dance', 'look', 'land', 'stretch', 'yawn', 'roll', 'pick', 'feed', 'lie'].indexOf(A.st) >= 0 ? ' ' + A.st : '');
    if (act.className !== cls) act.className = cls;
  }
  function place() {
    var s = sc(), left = (A.x - PW / 2) * s, top = (GY + TOP - A.y - PH * FOOT) * s;
    act.style.width = PW * s + 'px'; act.style.height = PH * s + 'px';
    act.style.transform = 'translate(' + left + 'px,' + top + 'px)';
    flip.style.transform = 'scaleX(' + A.face + ')'; tilt.style.transform = 'rotate(' + A.rot + 'deg)';
    var k = Math.max(.35, 1 - A.y / 160), sw = PW * .62 * k * s;
    shadow.style.width = sw + 'px'; shadow.style.opacity = k; shadow.style.transform = 'translate(' + (A.x * s - sw / 2) + 'px,' + ((GY + TOP) * s - 5) + 'px)';
    if (bub && !bub.hidden) {
      var bw = bub.offsetWidth / 2, W = stage.clientWidth, cx = Math.max(bw + 6, Math.min(W - bw - 6, A.x * s));
      bub.style.transform = 'translate(' + (cx - bw) + 'px,' + Math.max(bub.offsetHeight + 4, top + (wearing().hat === 'santa' ? -7 : 4) * s) + 'px) translateY(-100%)';
    }
  }
  /* the butterfly (daytime only) */
  var BF = '<svg viewBox="-11 -9 22 18"><path d="M0 0C-4-9-12-8-10-2C-9 2-4 2 0 0C-4 2-8 7-5 8C-2 9 0 4 0 0ZM0 0C4-9 12-8 10-2C9 2 4 2 0 0C4 2 8 7 5 8C2 9 0 4 0 0Z" fill="#f2a43c" stroke="#b3651b" stroke-width=".8"/><path d="M0-4V5" stroke="#3a2f2a" stroke-width="1.6" stroke-linecap="round"/></svg>';
  function flyPos(t) { return { x: 180 + 140 * Math.sin(t * .00021) + 20 * Math.sin(t * .0013), y: 55 + 65 * Math.sin(t * .00047) + 10 * Math.sin(t * .0021) }; }

  /* pick the next thing to do, depending on the mood of the day */
  function next() {
    var b = base(), now = performance.now(), W;
    if (b === 'weak') { start('lie', now); return; }   /* too hungry: lies down and sleeps until fed */
    if (b === 'sleep') W = { nap: 10, sit: 1.5, idle: 1, walk: .6, yawn: 1 };
    else if (b === 'sad') W = { idle: 3, walk: 2, sit: 4, look: 2, nap: 1, crawl: 1, yawn: .6 };
    else W = { idle: 2.5, walk: 4, roll: 1.4, crawl: 1, sit: 1.6, wave: 1.1, dance: b === 'party' ? 4 : 1.2, hop: 1.4, look: 1.2, chase: fly && !fly.hidden ? 1.6 : 0, nap: .5, stretch: .8 };
    var tot = 0, k; for (k in W) tot += W[k];
    var r = Math.random() * tot, st = 'idle'; for (k in W) { r -= W[k]; if (r <= 0) { st = k; break; } }
    start(st, now);
  }
  function start(st, now) {
    now = now || performance.now(); A.st = st; A.rot = 0;
    var slow = base() === 'sad' || base() === 'sleep' || base() === 'weak';
    if (st === 'lie') { A.until = now + 5000; if (Math.random() < .25) bubble(pick('weak')); return; }
    if (st === 'walk' || st === 'crawl') { A.tx = rnd(XMIN, XMAX); if (Math.abs(A.tx - A.x) < 40) A.tx = A.x > 180 ? A.x - rnd(60, 140) : A.x + rnd(60, 140); A.tx = Math.max(XMIN, Math.min(XMAX, A.tx)); A.face = A.tx > A.x ? 1 : -1; A.until = now + 15000; }
    else if (st === 'roll') { A.face = A.x > 180 ? -1 : 1; A.tx = Math.max(XMIN, Math.min(XMAX, A.x + A.face * 110)); A.until = now + 6000; }
    else if (st === 'chase') { A.until = now + rnd(4000, 7000); if (Math.random() < .5) bubble(pick('fly')); }
    else if (st === 'hop') { A.air = true; A.vy = rnd(220, 300); A.vx = rnd(-40, 40); A.peak = 0; A.until = now + 3000; }
    else if (st === 'nap') A.until = now + (base() === 'sleep' ? rnd(10000, 20000) : rnd(5000, 9000));
    else if (st === 'eat') { A.until = now + rnd(3500, 5000); if (Math.random() < .5) bubble(pick('eatself')); }
    else if (st === 'wave') { A.until = now + 2000; bubble(pick('wave')); }
    else if (st === 'yawn') { A.until = now + 2000; bubble(pick('yawn')); }
    else if (st === 'dance') A.until = now + rnd(2500, 4000);
    else if (st === 'sit') A.until = now + rnd(3000, 6000);
    else if (st === 'look' || st === 'stretch') A.until = now + 2400;
    else A.until = now + (slow ? rnd(3000, 6000) : rnd(1500, 3500));
    if (Math.random() < .12 && (st === 'idle' || st === 'sit')) bubble(pick(base() === 'sleep' ? 'sleep' : base()));
  }
  function land(now) {
    var big = A.peak > 70; A.air = false; A.y = 0; A.vx = 0; A.vy = 0; A.rot = 0;
    if (big) { start('dizzy', now); A.until = now + 2000; bubble(pick('dizzy')); }
    else { start('land', now); A.until = now + 450; if (A.peak > 30 && Math.random() < .4) bubble(pick('land')); }
  }
  /* ---------- feeding by hand ---------- */
  var FSZ = 30;   /* size of a piece of food in the world */
  function pending(id) { return FOODS.filter(function (x) { return x.id === id; }).length + (A.st === 'feed' && A.food === id && !A.done ? 1 : 0); }
  function have(id) { return Math.max(0, (window.zhShop ? zhShop.count(id) : 0) - pending(id)); }
  function dropFood(id, x, y, vx) {
    if (!stage || have(id) < 1) return;
    var el = mk('div', 'pzfood'); el.innerHTML = '<svg viewBox="-22 -22 44 44">' + FOOD[id] + '</svg>'; stage.appendChild(el);
    FOODS.push({ id: id, x: Math.max(16, Math.min(344, x)), y: Math.max(0, y), vy: 0, vx: vx || 0, rot: 0, el: el, landed: false });
    paintTray(); placeFood();
  }
  function placeFood() {
    var s = sc();
    FOODS.forEach(function (f) {
      f.el.style.width = f.el.style.height = FSZ * s + 'px';
      f.el.style.transform = 'translate(' + (f.x - FSZ / 2) * s + 'px,' + (GY + TOP - f.y - FSZ * .82) * s + 'px) rotate(' + f.rot + 'deg)';
    });
  }
  function stepFood(dt, t) {
    FOODS.forEach(function (f) {
      if (f.landed) return;
      f.vy -= G * dt; f.y += f.vy * dt; f.x = Math.max(16, Math.min(344, f.x + f.vx * dt)); f.rot += f.vx * dt * 2;
      if (f.y <= 0) {
        f.y = 0;
        if (f.vy < -150) { f.vy = -f.vy * .35; f.vx *= .5; }
        else { f.vy = 0; f.vx = 0; f.landed = true; f.rot = f.id === 'bamboo' ? 72 : 0; if (A.st !== 'goeat' && A.st !== 'pick' && A.st !== 'feed') bubble(pick('spot')); }
      }
    });
    placeFood();
  }
  function nearestFood() {
    var best = null; FOODS.forEach(function (f) { if (f.landed && (!best || Math.abs(f.x - A.x) < Math.abs(best.x - A.x))) best = f; }); return best;
  }
  /* little effects: text or emoji rising, crumbs falling */
  function fx(kind, x, y, txt, color) {
    if (!stage) return; var s = sc(), e = mk('div', 'pzpt' + (kind === 'text' ? '' : ' ' + kind), txt || '');
    e.style.setProperty('--x', x * s + 'px'); e.style.setProperty('--y', (GY + TOP - y) * s + 'px'); e.style.setProperty('--dx', rnd(-18, 18) + 'px');
    if (color) e.style.background = color;
    stage.appendChild(e); setTimeout(function () { e.remove(); }, 1500);
  }
  var CRUMB = { bamboo: '#7cc35a', tangerine: '#f39a1e', baozi: '#efe2c8', mooncake: '#c98a3c' };
  function goEat(f, now) {
    A.st = 'goeat'; A.target = f; A.rot = 0; A.face = f.x > A.x ? 1 : -1;
    A.tx = Math.max(XMIN, Math.min(XMAX, f.x - A.face * 34)); A.until = now + 12000;
  }
  function eatStep(t) {
    var mouthX = A.x + A.face * 4, mouthY = PH * .38;
    if (A.st === 'pick' && t > A.until) {
      var f = A.target; FOODS = FOODS.filter(function (x) { return x !== f; }); if (f && f.el) f.el.remove();
      A.st = 'feed'; A.food = f ? f.id : 'bamboo'; A.bite = 0; A.done = false; A.until = t + 900; bubble(pick('eat'));
    } else if (A.st === 'feed' && t > A.until) {
      A.bite++; A.until = t + 900;
      for (var i = 0; i < 4; i++) fx('crumb', mouthX + rnd(-8, 8), mouthY, '', CRUMB[A.food] || '#7cc35a');
      if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {}
      try { window.zhSfx && zhSfx.play('munch'); } catch (x) {}
      if (A.bite >= 4) {   /* all eaten: now it counts (food is only used up once it is eaten) */
        A.done = true; if (window.zhShop) zhShop.feed(A.food); miniKey = '';
        for (var j = 0; j < 6; j++) setTimeout(function () { fx('heart', A.x + rnd(-30, 30), PH * .7, '❤️'); }, j * 120);
        var id = A.food;
        if (id === 'mooncake') { start('dance', t); A.until = t + 3000; } else { A.st = 'joy'; A.until = t + 1800; }
        bubble(pick(SAY[id] ? id : 'love'));
        setTimeout(function () { if (statEl) statEl.textContent = t2('pd_st_' + base()); paintTray(); paintNeed(); if (fly) fly.hidden = base() === 'sleep' || base() === 'weak'; }, 300);
      }
    }
  }

  function frame(t) {
    raf = 0; if (!stage || pg.hidden) return;
    var dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
    if (fly && !fly.hidden) { var p = flyPos(Date.now()), s = sc(); fly.style.transform = 'translate(' + (p.x * s - 11) + 'px,' + ((p.y + TOP) * s - 9) + 'px)'; }
    if (FOODS.length) stepFood(dt, t);
    if (A.held) {
      A.rot += ((-A.vx * .06) - A.rot) * Math.min(1, dt * 8); A.rot = Math.max(-35, Math.min(35, A.rot));
    } else if (A.air) {
      A.vy -= G * dt; A.x += A.vx * dt; A.y += A.vy * dt; A.peak = Math.max(A.peak, A.y);
      A.rot += (A.vx * .04 - A.rot) * Math.min(1, dt * 4);
      if (A.x < XMIN) { A.x = XMIN; A.vx = Math.abs(A.vx) * .5; } if (A.x > XMAX) { A.x = XMAX; A.vx = -Math.abs(A.vx) * .5; }
      if (A.y > YMAX) { A.y = YMAX; A.vy = -Math.abs(A.vy) * .3; }
      if (A.y <= 0) {
        if (A.vy < -170) { A.y = 0; A.vy = -A.vy * .38; A.vx *= .65; act.classList.remove('land'); void act.offsetWidth; }
        else land(t);
      }
    } else {
      var spd = base() === 'sad' || base() === 'sleep' || base() === 'weak' ? 22 : 34;
      var nf = A.st !== 'goeat' && A.st !== 'pick' && A.st !== 'feed' && A.st !== 'dizzy' && nearestFood();
      if (nf) goEat(nf, t);   /* food lying around: the panda goes for it straight away */
      if (A.st === 'goeat') {
        if (FOODS.indexOf(A.target) < 0) next();
        else {
          var dg = A.tx - A.x; A.x += Math.sign(dg) * Math.min(Math.abs(dg), 75 * dt);
          if (Math.abs(dg) < .5) { A.face = A.target.x > A.x ? 1 : -1; A.st = 'pick'; A.until = t + 380; }
          else if (t > A.until) next();
        }
      } else if (A.st === 'pick' || A.st === 'feed') eatStep(t);
      else if (A.st === 'walk' || A.st === 'crawl' || A.st === 'roll') {
        var v = A.st === 'roll' ? 70 : A.st === 'crawl' ? spd * .6 : spd, d = A.tx - A.x;
        A.x += Math.sign(d) * Math.min(Math.abs(d), v * dt);
        if (A.st === 'roll') A.rot = (A.rot + A.face * 360 * dt * 70 / (Math.PI * PH * .8)) % 360;
        if (Math.abs(A.tx - A.x) < .5) { A.rot = 0; if (A.st === 'roll') { start('dizzy', t); A.until = t + 1400; } else next(); }
      } else if (A.st === 'chase' && fly && !fly.hidden) {
        var fx = Math.max(XMIN, Math.min(XMAX, flyPos(Date.now()).x)), dd = fx - A.x;
        if (Math.abs(dd) > 4) { A.face = dd > 0 ? 1 : -1; A.x += Math.sign(dd) * Math.min(Math.abs(dd), 52 * dt); }
        if (t > A.until) next();
      } else if (t > A.until) next();
    }
    draw(); place();
    raf = requestAnimationFrame(frame);
  }
  function run() { if (!raf && stage && !pg.hidden) { last = 0; raf = requestAnimationFrame(frame); } }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) run(); });

  /* tap: a happy reaction; hold and drag: carry it; let go: it falls */
  function pt(e) { var r = stage.getBoundingClientRect(), s = sc(); return { x: (e.clientX - r.left) / s, y: GY + TOP - (e.clientY - r.top) / s, t: performance.now() }; }
  function onDown(e) {
    if (e.button > 0) return; e.preventDefault();
    if (A.st === 'lie') { bubble(pick('weak')); return; }   /* asleep from hunger: it can't play */
    var p = pt(e); grab = { sx: e.clientX, sy: e.clientY, ox: A.x - p.x, oy: A.y - p.y, last: p, moved: false, t0: p.t };
    try { act.setPointerCapture(e.pointerId); } catch (x) {}
  }
  function onMove(e) {
    if (!grab) return;
    if (!grab.moved && Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) < 7) return;
    if (!grab.moved && (A.st === 'feed' || A.st === 'pick') && !A.done) {   /* lifted while eating: it drops the food */
      var fd = A.st === 'feed' ? A.food : (A.target && A.target.id); if (A.st === 'pick' && A.target) { FOODS = FOODS.filter(function (x) { return x !== A.target; }); if (A.target.el) A.target.el.remove(); }
      if (fd) { A.st = 'idle'; dropFood(fd, A.x + A.face * 20, A.y + 20, 0); }
    }
    if (!grab.moved) { grab.moved = true; A.held = true; A.air = false; A.vx = A.vy = 0; A.st = 'held'; if (Math.random() < .6) bubble(pick('held')); }
    var p = pt(e), dt = Math.max(.008, (p.t - grab.last.t) / 1000);
    var nx = Math.max(XMIN, Math.min(XMAX, p.x + grab.ox)), ny = Math.max(0, Math.min(YMAX, p.y + grab.oy));
    A.vx = A.vx * .5 + .5 * (nx - A.x) / dt; A.vy = A.vy * .5 + .5 * (ny - A.y) / dt;
    A.x = nx; A.y = ny; grab.last = p;
  }
  function onUp(e) {
    if (!grab) return; var g = grab; grab = null;
    if (!g.moved) { tapped(); return; }
    A.held = false; A.air = true; A.peak = A.y;
    if (performance.now() - g.last.t > 90) { A.vx = 0; A.vy = 0; }   /* held still before letting go: just drop */
    A.vx = Math.max(-700, Math.min(700, A.vx)); A.vy = Math.max(-700, Math.min(700, A.vy));
    if (A.y < 2 && A.vy <= 0) land(performance.now());
  }
  function tapped() {
    var now = performance.now(), r = Math.random(); if (A.air) return;
    if (A.st === 'feed' || A.st === 'pick' || A.st === 'goeat') { bubble(pick('eat')); return; }
    if (r < .4) { start('joy'); A.st = 'joy'; A.until = now + 1600; bubble(pick('tap')); }
    else if (r < .65) { A.air = true; A.vy = 330; A.vx = 0; A.peak = 0; A.st = 'joy'; bubble(pick('tap')); }
    else if (r < .85) { start('wave', now); }
    else { start('dance', now); A.until = now + 2200; bubble(pick('tap')); }
    if (navigator.vibrate) try { navigator.vibrate(15); } catch (x) {}
  }

  /* fullness bar, and the "hungry" note under 50 */
  var needEl = null, hungEl = null;
  function paintNeed() {
    if (!needEl) return;
    var h = full(), c = h >= 80 ? '#5fae4e' : h >= 50 ? '#e2b33c' : h >= 25 ? '#ee8a3a' : '#e8546a';
    needEl.innerHTML = ''; var bar = mk('div', 'pzbar'), i = mk('i'); i.style.width = h + '%'; i.style.background = c; bar.appendChild(i);
    var pc = mk('span', 'pc', h + '%'); pc.style.color = c;
    needEl.append(mk('span', 'lb', '🍽 ' + t2('pd_full')), bar, pc);
    var m = h < 25 ? 'pd_weak' : h < 50 ? 'pd_hungry' : '';
    hungEl.textContent = m ? f(t2(m), { t: name() }) : ''; hungEl.hidden = !m;
  }
  function renderPage(say) {
    dragEnd(null); pg.textContent = '';
    var mood = base(), w = wearing();
    var hd = mk('div', 'pzhead'), h2 = mk('h2', '', '🐼 ' + name()), rn = mk('button', '', '✏️ ' + t2('pd_rename'));
    rn.addEventListener('click', renameSheet); hd.append(h2, rn); pg.appendChild(hd);
    stage = mk('div', 'pzstage');
    var box = mk('div'); box.innerHTML = sceneSvg({ mood: mood, wear: w, house: (S().eq || {}).house || '', deco: decos(), nopanda: true, tall: true });
    stage.appendChild(box.firstChild);
    if (NY()) stage.appendChild(NY().snow(12, stage.clientWidth ? Math.round(stage.clientWidth * 310 / 360) + 40 + 'px' : '440px'));
    fly = mk('div', 'pzfly'); fly.innerHTML = NY() ? NY().FLY : BF; fly.hidden = mood === 'sleep' || mood === 'weak'; stage.appendChild(fly);
    shadow = mk('div', 'pzshadow'); stage.appendChild(shadow);
    act = mk('div', 'pzact'); flip = mk('div', 'pzflip'); tilt = mk('div', 'pztilt'); inn = mk('div', 'pzin');
    tilt.appendChild(inn); flip.appendChild(tilt); act.appendChild(flip); stage.appendChild(act);
    act.addEventListener('pointerdown', function () { try { window.zhSfx && zhSfx.play('pop'); } catch (e) {} });
    act.addEventListener('pointerdown', onDown); act.addEventListener('pointermove', onMove);
    act.addEventListener('pointerup', onUp); act.addEventListener('pointercancel', onUp);
    act.addEventListener('lostpointercapture', function (e) { if (grab) onUp(e); });
    bub = null; A.key = ''; A.held = false; grab = null;
    pg.appendChild(stage);
    needEl = mk('div', 'pzneed'); pg.appendChild(needEl);
    hungEl = mk('div', 'pzhungry'); pg.appendChild(hungEl);
    statEl = mk('div', 'pzstat', t2('pd_st_' + mood)); pg.appendChild(statEl);
    paintNeed();
    FOODS.forEach(function (x) { if (x.el) x.el.remove(); }); FOODS = []; if (A.st === 'goeat' || A.st === 'pick') A.st = 'idle';
    tray = mk('div', 'pztray'); pg.appendChild(tray); paintTray();
    var row = mk('div', 'pzrow'), db = mk('button', 'main', '👕 ' + t2('pd_wardrobe')), hb = mk('button', 'main', '🏡 ' + t2('pd_decor')), sb = mk('button', '', '🏪');
    db.addEventListener('click', function () { closet('wear'); }); hb.addEventListener('click', function () { closet('home'); });
    sb.title = t2('pd_shop'); sb.setAttribute('aria-label', t2('pd_shop')); sb.addEventListener('click', function () { show('shop'); });
    row.append(db, hb, sb); pg.appendChild(row);
    if (A.st === 'held' || !A.st || (A.st === 'lie' && mood !== 'weak')) A.st = 'idle';
    if (mood === 'weak' && A.st !== 'goeat' && A.st !== 'pick' && A.st !== 'feed') { A.y = 0; A.x = Math.max(110, Math.min(290, A.x)); start('lie'); }
    A.air = A.y > 0; draw(); place();
    if (say !== false) bubble(say || pick(mood));
    run();
  }

  function renameSheet() {
    var sh = mk('div', 'pdsheet'), inn2 = mk('div', 'in pzname'); sh.appendChild(inn2);
    sh.addEventListener('click', function (e) { if (e.target === sh) sh.remove(); });
    var b = mk('div'); b.innerHTML = pandaSvg({ mood: 'joy', wear: wearing() }); inn2.appendChild(b.firstChild);
    inn2.appendChild(mk('h3', '', t2('pd_name_t')));
    var inp = mk('input'); inp.maxLength = 16; inp.value = name(); inp.setAttribute('aria-label', t2('pd_name_t')); inn2.appendChild(inp);
    var ok = mk('button', 'start', t2('pd_name_save')), no = mk('button', 'start ghost', t2('pd_name_cancel'));
    function save() { var v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16); if (v && window.zhShop) zhShop.setPetName(v); sh.remove(); miniKey = ''; paintMini(); if (current === 'panda') { renderPage(false); bubble('🐼 ' + name() + '!'); A.st = 'joy'; A.until = performance.now() + 1600; } }
    ok.addEventListener('click', save); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') save(); });
    no.addEventListener('click', function () { sh.remove(); });
    var btns = mk('div', 'btns'); btns.append(ok, no); inn2.appendChild(btns);
    document.body.appendChild(sh); setTimeout(function () { inp.focus(); inp.select(); }, 50);
  }

  /* wardrobe and home: try things on, like a dressing-up game. Changes are saved straight away (zhShop.setWear / setHouse / setDeco).
     Things not bought yet are shown locked with their price; tapping one offers to buy it. */
  var WEAR = ['santa', 'straw', 'lion', 'crown', 'doppi', 'scarf', 'bell', 'glasses', 'shades', 'bow', 'flower', 'jacket'];
  var HOMES = ['', 'hut', 'tea', 'pagoda', 'palace'], DECOS = ['xtree', 'snowman', 'lantern', 'grove', 'kite', 'blossom', 'pond'];
  function closet(kind) {
    var Z = window.zhShop; if (!Z) return;
    var sh = mk('div', 'pdsheet'), box = mk('div', 'in pzcl'); sh.appendChild(box);
    sh.addEventListener('click', function (e) { if (e.target === sh) close(); });
    var pv = mk('div', 'pv'), say = mk('div', 'say'), body = mk('div', 'body');
    box.append(mk('h3', '', kind === 'wear' ? f(t2('pd_wd_t'), { t: name() }) : t2('pd_dc_t')), pv, say, body);
    var ok = mk('button', 'start', t2('pd_done')); ok.addEventListener('click', close); box.appendChild(ok);
    function close() { sh.remove(); if (current === 'panda') renderPage(false); }
    function talk(m) { say.textContent = pick(m); say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop'); }
    function tile(label, art, state, price, onTap) {
      var b = mk('button', 'tl ' + state); b.innerHTML = art; b.appendChild(mk('span', 'nm', label));
      if (state === 'on') b.appendChild(mk('i', 'ck', '✓'));
      if (state === 'lock') b.appendChild(mk('i', 'pr', '🔒 ' + price + ' ⭐'));
      b.addEventListener('click', onTap); return b;
    }
    function buyThen(id, after) { if (Z.buy(id)) { after(); paint2(); } }
    function paint2() {
      var e = Z.state().eq || {}; body.textContent = '';
      if (kind === 'wear') {
        var w = wearing(); pv.innerHTML = pandaSvg({ mood: 'joy', wear: w });
        var g = mk('div', 'grid');
        WEAR.forEach(function (id) {
          var it = Z.ITEMS[id], has = Z.count(id) > 0, on = e[it.slot] === id, one = {}; one[it.slot] = id;
          g.appendChild(tile(Z.name(id), pandaSvg({ mood: 'happy', wear: one, noshadow: true }), on ? 'on' : has ? 'own' : 'lock', it.p, function () {
            if (!has) { buyThen(id, function () { Z.setWear(it.slot, id); talk('nice'); }); return; }
            Z.setWear(it.slot, on ? '' : id); paint2(); if (!on) talk('nice');
          }));
        });
        body.appendChild(g);
      } else {
        var dd = decos();
        pv.innerHTML = sceneSvg({ mood: 'happy', wear: wearing(), house: e.house || '', deco: dd });
        body.appendChild(mk('h4', '', t2('pd_houses')));
        var g1 = mk('div', 'grid');
        HOMES.forEach(function (id) {
          var it = Z.ITEMS[id], has = !id || Z.count(id) > 0, on = (e.house || '') === id;
          g1.appendChild(tile(id ? Z.name(id) : t2('pd_meadow'), sceneSvg({ mood: 'happy', house: id, deco: [], nopanda: true, plain: true }), on ? 'on' : has ? 'own' : 'lock', it ? it.p : 0, function () {
            if (!has) { buyThen(id, function () { Z.setHouse(id); talk('home'); }); return; }
            if (!on) { Z.setHouse(id); paint2(); talk('home'); }
          }));
        });
        body.appendChild(g1);
        body.appendChild(mk('h4', '', t2('pd_decos')));
        var g2 = mk('div', 'grid');
        DECOS.forEach(function (id) {
          var it = Z.ITEMS[id], has = Z.count(id) > 0, on = dd.indexOf(id) >= 0;
          g2.appendChild(tile(Z.name(id), sceneSvg({ mood: 'happy', house: '', deco: [id], nopanda: true, plain: true }), on ? 'on' : has ? 'own' : 'lock', it.p, function () {
            if (!has) { buyThen(id, function () { Z.setDeco(id, true); talk('home'); }); return; }
            Z.setDeco(id, !on); paint2(); if (!on) talk('home');
          }));
        });
        body.appendChild(g2);
      }
    }
    paint2();
    talk(kind === 'wear' ? 'nice' : 'home');
    document.body.appendChild(sh);
  }

  /* the food tray: drag a piece into the world, or tap it to drop it next to the panda (food is optional) */
  function paintTray() {
    if (!tray) return; if (drag) { drag.tray = true; return; } tray.textContent = '';
    var ids = ['bamboo', 'tangerine', 'baozi', 'mooncake'].filter(function (id) { return have(id) > 0; });
    if (!ids.length) {
      var b = mk('button', 'buy', '🏪 ' + t2('pd_buyfood')); b.addEventListener('click', function () { show('shop'); }); tray.appendChild(b); return;
    }
    var row = mk('div', 'items');
    ids.forEach(function (id) {
      var it = mk('div', 'fi'); it.innerHTML = '<svg viewBox="-22 -22 44 44">' + FOOD[id] + '</svg>'; it.appendChild(mk('b', '', String(have(id))));
      it.title = zhShop.name(id); it.setAttribute('role', 'button'); it.setAttribute('aria-label', zhShop.name(id));
      it.addEventListener('pointerdown', function (e) { trayDown(e, id, it); }); row.appendChild(it);
    });
    tray.appendChild(row);
  }
  /* Dragging a piece: followed on the window, not on the tray, and a repaint waits until the finger is up. The tray is drawn anew after
     every meal; when that happened under the finger, its "let go" never arrived and the picture stayed on the screen for good. */
  var drag = null, dragTimer = 0;
  function trayDown(e, id, it) {
    if (e.button > 0) return; e.preventDefault(); if (drag) return;
    drag = { id: id, pid: e.pointerId, mouse: e.pointerType === 'mouse', sx: e.clientX, sy: e.clientY, moved: false, ghost: null, tray: false, page: false };
    try { it.setPointerCapture(e.pointerId); } catch (x) {}
    dragWatch();
  }
  function dragWatch() { clearTimeout(dragTimer); dragTimer = setTimeout(function () { dragEnd(null); }, 20000); }   /* last resort: no sign of the finger for 20 s */
  function dragMove(e) {
    if (!drag || e.pointerId !== drag.pid) return;
    if (drag.mouse && !e.buttons) { dragEnd(null); return; }   /* the button was let go outside the window */
    dragWatch();
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 6) return;
    if (!drag.moved) { drag.moved = true; drag.ghost = mk('div', 'pzghost'); drag.ghost.innerHTML = '<svg viewBox="-22 -22 44 44">' + FOOD[drag.id] + '</svg>'; document.body.appendChild(drag.ghost); }
    drag.ghost.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
  }
  /* ends the drag, however it ends; ev = the finger was really lifted there, null = given up (the piece stays in the tray) */
  function dragEnd(ev) {
    var d = drag, to = null; if (!d) return;
    drag = null; clearTimeout(dragTimer); if (d.ghost) d.ghost.remove();
    if (ev && stage && !pg.hidden) {
      if (!d.moved) to = { x: A.x + (A.x > 180 ? -1 : 1) * rnd(55, 95), y: YMAX * .75 };   /* a tap: it falls from the sky next to the panda */
      else {
        var r = stage.getBoundingClientRect();
        if (ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom) { var q = pt(ev); to = { x: q.x, y: Math.min(YMAX, q.y - FSZ * .4) }; }
      }
    }
    if (d.page) paint(false); else if (d.tray) paintTray();   /* what had to wait */
    if (to) dropFood(d.id, to.x, to.y, 0);
  }
  window.addEventListener('pointerdown', function (e) { if (drag && (e.isPrimary || e.pointerId === drag.pid)) dragEnd(null); }, true);   /* a new touch: the old one is over */
  window.addEventListener('pointermove', dragMove, true);
  window.addEventListener('pointerup', function (e) { if (drag && e.pointerId === drag.pid) dragEnd(e); }, true);
  window.addEventListener('pointercancel', function (e) { if (drag && e.pointerId === drag.pid) dragEnd(null); }, true);
  /* the last finger is up but its pointerup never came */
  ['touchend', 'touchcancel'].forEach(function (n) { window.addEventListener(n, function (e) { var d = drag; if (d && !e.touches.length) setTimeout(function () { if (drag === d) dragEnd(null); }, 60); }, { capture: true, passive: true }); });
  /* the app is left or covered in the middle of a drag: the piece goes back, a carried panda is put down */
  function letGo() { dragEnd(null); if (grab) { if (grab.moved) onUp(); else grab = null; } }
  window.addEventListener('blur', letGo); window.addEventListener('pagehide', letGo);
  document.addEventListener('visibilitychange', function () { if (document.hidden) letGo(); });

  /* leaving a lesson: the panda asks you to stay */
  function askLeave(onLeave) {
    if (!owned()) { if (confirm(t2('pd_lost'))) onLeave(); return; }
    var sh = mk('div', 'pdsheet'), inn2 = mk('div', 'in'), box = mk('div'); box.innerHTML = pandaSvg({ mood: 'sad', wear: wearing() });
    inn2.append(box.firstChild, mk('h3', '', t2('pd_leave_t')), mk('p', '', f(t2('pd_leave_d'), { t: name() }) + ' ' + t2('pd_lost')));
    var stay = mk('button', 'start', t2('pd_stay')), go = mk('button', 'start ghost', t2('pd_go'));
    stay.addEventListener('click', function () { sh.remove(); }); go.addEventListener('click', function () { sh.remove(); onLeave(); });
    var btns = mk('div', 'btns'); btns.append(stay, go); inn2.appendChild(btns); sh.appendChild(inn2); document.body.appendChild(sh);
  }

  function paint(say) {
    paintMini();
    if (typeof current !== 'undefined' && current === 'panda') { if (!owned()) { show(null); return; } if (drag) { drag.page = true; return; } renderPage(say === undefined ? false : say); }
  }

  window.zhPanda = {
    svg: pandaSvg, scene: sceneSvg, food: FOOD, owned: owned, wearing: wearing, askLeave: askLeave, paint: paint, name: name,
    /* after a lesson, review or game: the panda celebrates */
    cheer: function () { try { localStorage.setItem('zh-pd-ch', String(Date.now())); } catch (e) {} miniKey = ''; },
    /* a small celebrating panda (for the end of a bite) */
    mini: function () { if (!owned()) return null; var d = mk('div'); d.innerHTML = pandaSvg({ mood: 'party', wear: wearing() }); var s = d.firstChild; s.style.cssText = 'width:110px;height:114px;display:block;margin:0 auto'; return s; }
  };
  var _showPd = show;
  show = function (v) {
    var on = v === 'panda' && owned();
    if (v === 'panda' && !on) v = 'shop';
    dragEnd(null); _showPd(v); pg.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('pd_title'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; window.scrollTo(0, 0); renderPage(); }
    else { if (raf) cancelAnimationFrame(raf); raf = 0; stage = null; }
    if (!v) setTimeout(paintMini, 0);
  };
  document.addEventListener('click', function (e) { if (e.target === back && current === 'panda') { e.stopImmediatePropagation(); show(null); window.scrollTo(0, 0); } }, true);
  setInterval(function () { if (typeof current !== 'undefined' && !current && !document.hidden) paintMini(); }, 60000);
  setTimeout(paintMini, 300);
})();
