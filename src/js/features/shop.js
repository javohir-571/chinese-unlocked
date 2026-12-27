/* ===== Store 🏪: spend stars =====
   Items: streak freeze (used automatically when a day is missed), streak repair (bring back a streak lost 1-2 days ago),
   hints for lessons, the panda friend (panda.js) with food, clothes, houses and decorations, and gifts for friends.
   Stored in localStorage 'zh-shop' (synced; every entry has a unique id, so merging devices never loses or doubles anything):
     { b: { "<id>": [time, item, quantity, stars paid] },   purchases and received gifts
       u: { "<id>": [time, item] },                         items used (hints, freezes, food)
       eq: { hat, neck, eyes, ear, body, house, deco },     what the panda wears / where it lives /
                                                            which decorations are shown ("a,b" text; missing = all owned)
       pd: { lf: last fed (ms), nm: { time: the panda's name } } }
   Balance = stars earned (stars.js) - stars paid.
   Panda hunger (fullness 0-100) is not stored: it is worked out from the adoption time and the food eaten (entries in u),
   so it is the same on every device. It goes down HUNGER_DAY points a day; each food fills FOOD_FILL points.
   Everyone starts full on HUNGER_FROM (when hunger was added). Bonus food after a lesson bite = a free purchase (cost 0). */
(function () {
  var KEY = 'zh-shop';
  S2('sh', 'Store', 'Магазин');
  S2('sh_bal', 'You have %n% ⭐', 'У вас %n% ⭐');
  S2('sh_earn', 'Earn stars by finishing lessons, reviews, daily goals and more.', 'Звёзды даются за уроки, повторение, цель на день и многое другое.');
  S2('sh_streak', '🔥 Streak', '🔥 Серия');
  S2('sh_lessons', '💡 Lessons', '💡 Уроки');
  S2('sh_panda', '🐼 Panda friend', '🐼 Друг-панда');
  S2('sh_food', 'Food', 'Еда');
  S2('bt_bonus', 'Bonus for your panda: %t%!', 'Бонус для панды: %t%!');
  S2('sh_wear', 'Clothes', 'Одежда');
  S2('sh_house', 'Houses', 'Домики');
  S2('sh_deco', 'Decorations', 'Украшения');
  S2('sh_gift', '🎁 Gift a friend', '🎁 Подарок другу');
  S2('sh_have', 'You have: %n%', 'У вас: %n%');
  S2('sh_max', 'Maximum reached', 'Достигнут максимум');
  S2('sh_need', 'Not enough ⭐ yet', 'Пока не хватает ⭐');
  S2('sh_buy_q', 'Buy “%t%” for %n% ⭐?', 'Купить «%t%» за %n% ⭐?');
  S2('sh_bought', 'Bought: %t%', 'Куплено: %t%');
  S2('sh_owned', 'Owned', 'Куплено');
  S2('sh_wear_on', 'Wearing ✓', 'Надето ✓');
  S2('sh_put_on', 'Put on', 'Надеть');
  S2('sh_live', 'Lives here ✓', 'Живёт здесь ✓');
  S2('sh_move', 'Move in', 'Переехать');
  S2('sh_shown', 'Shown ✓', 'Стоит ✓');
  S2('sh_show', 'Show', 'Поставить');
  S2('sh_free', 'Free', 'Бесплатно');
  S2('sh_repair_no', 'Your streak is fine. Repair appears here if you miss 1–2 days without a freeze.', 'С серией всё в порядке. Ремонт появится здесь, если вы пропустите 1–2 дня без заморозки.');
  S2('sh_repair_yes', 'Bring back your %n%-day streak', 'Верните серию: %n% дн.');
  S2('sh_repaired', 'Streak repaired! 🔥', 'Серия восстановлена! 🔥');
  S2('sh_froze', '🧊 A streak freeze saved your %n%-day streak!', '🧊 Заморозка сохранила вашу серию из %n% дн.!');
  S2('sh_hints_out', 'You have no hints left', 'Подсказки закончились');
  S2('sh_hints_d', 'A hint removes a wrong answer or shows the next word. Hints don’t work in checkpoints.', 'Подсказка убирает неверный ответ или показывает следующее слово. В проверках подсказки не работают.');
  S2('sh_gift_d', 'Send a streak freeze (150 ⭐) to a friend. Add friends on the Friends page, then tap 🎁 next to their name.', 'Отправьте заморозку серии (150 ⭐) другу. Добавьте друзей на странице «Друзья» и нажмите 🎁 рядом с именем.');
  S2('sh_gift_go', 'Friends', 'Друзья');
  S2('sh_gift_sign', 'Sign in with Google to send and receive gifts.', 'Войдите через Google, чтобы отправлять и получать подарки.');
  S2('sh_gift_ok', 'Gift sent! Your friend gets it the next time they open the app.', 'Подарок отправлен! Друг получит его, когда в следующий раз откроет приложение.');
  S2('sh_gift_fail', 'The gift could not be sent. Check your connection and try again. No stars were taken.', 'Не удалось отправить подарок. Проверьте соединение и попробуйте снова. Звёзды не списаны.');
  S2('sh_gift_got', '🎁 %t% sent you a streak freeze!', '🎁 %t% прислал(а) вам заморозку серии!');
  S2('sh_close', 'Close', 'Закрыть');
  S2('sh_pd_new', '🐼 New: adopt your own pet panda!', '🐼 Новинка: заведите свою панду!');
  S2('sh_menu', 'Store', 'Магазин');
  S2('sh_test', '🧪 Test mode', '🧪 Тестовый режим');
  S2('sh_test_d', 'Infinite stars for testing. Turn off to undo everything.', 'Бесконечные звёзды для проверки. Выключите, чтобы всё отменить.');
  S2('sh_test_on', '🧪 Test mode is on: everything is unlocked, infinite stars.', '🧪 Тестовый режим включён: всё открыто, бесконечные звёзды.');
  S2('sh_test_off', 'Test mode is off. You see the app as a student again; your real stars and items are back.', 'Тестовый режим выключен. Приложение снова как у студента; ваши настоящие звёзды и покупки вернулись.');
  S2('sh_test_bar', '🧪 Test mode', '🧪 Тестовый режим');
  S2('sh_test_gift', 'Gifts are off in test mode.', 'В тестовом режиме подарки отключены.');

  /* catalogue: price, group, names, descriptions */
  var ITEMS = {
    freeze: { p: 150, g: 'streak', max: 2, ic: '🧊', n: ['Streak freeze', 'Заморозка серии'], d: ['Used automatically if you miss a day, so your streak stays. You can hold 2.', 'Срабатывает сама, если вы пропустите день, и серия сохраняется. Можно держать 2.'] },
    repair: { p: 400, g: 'streak', ic: '🔧', n: ['Streak repair', 'Ремонт серии'], d: ['Brings back a streak you lost in the last 2 days.', 'Возвращает серию, потерянную за последние 2 дня.'] },
    hint: { p: 20, g: 'lessons', ic: '💡', n: ['Hint', 'Подсказка'], d: ['One hint for a lesson bite.', 'Одна подсказка для части урока.'] },
    hint5: { p: 80, g: 'lessons', ic: '💡', gives: 'hint', q: 5, n: ['5 hints', '5 подсказок'], d: ['Five hints, a little cheaper.', 'Пять подсказок, немного дешевле.'] },
    panda: { p: 200, g: 'panda', max: 1, ic: '🐼', n: ['Panda friend', 'Друг-панда'], d: ['A pet panda of your own. It lives on your home screen, plays by itself and gets hungry: study, earn stars and buy it food. Give it a name, dress it up and build it a house.', 'Своя панда-питомец. Живёт на главном экране, сама играет и проголадывается: учитесь, зарабатывайте звёзды и покупайте ей еду. Дайте ей имя, наряжайте и постройте ей домик.'] },
    bamboo: { p: 15, g: 'food', n: ['Bamboo', 'Бамбук'], d: ['Crunchy and fresh: your panda’s favourite snack.', 'Хрустящий и свежий: любимая еда панды.'] },
    tangerine: { p: 20, g: 'food', n: ['Tangerine', 'Мандарин'], d: ['A lucky fruit. Makes your panda extra happy.', 'Фрукт удачи. Панда будет особенно рада.'] },
    baozi: { p: 30, g: 'food', n: ['Baozi bun', 'Булочка баоцзы'], d: ['A warm steamed bun. Yum!', 'Тёплая паровая булочка. Вкуснятина!'] },
    mooncake: { p: 50, g: 'food', n: ['Mooncake', 'Лунный пряник'], d: ['A festival treat for special days.', 'Праздничное лакомство для особых дней.'] },
    scarf: { p: 120, g: 'wear', slot: 'neck', n: ['Red scarf', 'Красный шарф'] },
    bell: { p: 100, g: 'wear', slot: 'neck', n: ['Lucky bell', 'Колокольчик удачи'] },
    straw: { p: 150, g: 'wear', slot: 'hat', n: ['Bamboo hat', 'Бамбуковая шляпа'] },
    lion: { p: 300, g: 'wear', slot: 'hat', n: ['Lion dance hat', 'Шапка танца льва'] },
    crown: { p: 500, g: 'wear', slot: 'hat', n: ['Golden crown', 'Золотая корона'] },
    santa: { p: 70, g: 'wear', slot: 'hat', n: ['Santa hat', 'Шапка Санты'] },
    doppi: { p: 150, g: 'wear', slot: 'hat', n: ['Uzbek doppi', 'Узбекская доппи'] },
    glasses: { p: 120, g: 'wear', slot: 'eyes', n: ['Round glasses', 'Круглые очки'] },
    shades: { p: 180, g: 'wear', slot: 'eyes', n: ['Sunglasses', 'Солнечные очки'] },
    bow: { p: 100, g: 'wear', slot: 'ear', n: ['Pink bow', 'Розовый бант'] },
    flower: { p: 100, g: 'wear', slot: 'ear', n: ['Peach flower', 'Цветок персика'] },
    jacket: { p: 250, g: 'wear', slot: 'body', n: ['Tang jacket', 'Танский жакет'] },
    hut: { p: 150, g: 'house', n: ['Bamboo hut', 'Бамбуковая хижина'] },
    tea: { p: 400, g: 'house', n: ['Tea house', 'Чайный домик'] },
    pagoda: { p: 700, g: 'house', n: ['Red pagoda', 'Красная пагода'] },
    palace: { p: 1200, g: 'house', n: ['Jade palace', 'Нефритовый дворец'] },
    xtree: { p: 80, g: 'deco', n: ['Christmas tree', 'Новогодняя ёлка'] },
    snowman: { p: 60, g: 'deco', n: ['Snowman', 'Снеговик'] },
    lantern: { p: 80, g: 'deco', n: ['Red lanterns', 'Красные фонарики'] },
    grove: { p: 100, g: 'deco', n: ['Bamboo grove', 'Бамбуковая роща'] },
    kite: { p: 120, g: 'deco', n: ['Dragon kite', 'Воздушный змей'] },
    blossom: { p: 150, g: 'deco', n: ['Peach blossom tree', 'Цветущий персик'] },
    pond: { p: 200, g: 'deco', n: ['Koi pond', 'Пруд с карпом'] }
  };
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function nm(id) { var it = ITEMS[id]; return it ? it.n[lang === 'ru' ? 1 : 0] : id; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* ---------- data ---------- */
  /* test mode (owner and admins): infinite stars; purchases go to a separate copy ('zh-shop-test', never synced) that is thrown away
     when test mode is turned off, together with any streak days a test repair marked. Real stars and items stay untouched. */
  var TKEY = 'zh-shop-test', TDAYS = 'zh-test-fdays', INF = 999999;
  function isOwner() { return typeof CLOUD_ROLE !== 'undefined' && (CLOUD_ROLE === 'owner' || CLOUD_ROLE === 'admin'); }   /* may use test mode */
  function testOn() { try { return isOwner() && localStorage.getItem('zh-testmode') === '1'; } catch (e) { return false; } }
  function setTest(on) {
    try {
      if (on) { localStorage.setItem(TKEY, localStorage.getItem(KEY) || '{}'); localStorage.setItem(TDAYS, '[]'); localStorage.setItem('zh-testmode', '1'); }
      else {
        var Z = window.__zh, days = JSON.parse(localStorage.getItem(TDAYS) || '[]');
        if (Z && days.length) { days.forEach(function (k) { if (Z.ACT.d[k]) delete Z.ACT.d[k].f; }); Z.saveAct(); try { Z.paintStreak(); } catch (e) {} }
        localStorage.removeItem(TKEY); localStorage.removeItem(TDAYS); localStorage.removeItem('zh-testmode');
      }
    } catch (e) {}
    say2(t2(on ? 'sh_test_on' : 'sh_test_off')); refresh(); paintTest();
    try { paintLevels(); } catch (e) {}   /* level locks follow test mode */
  }
  function load() { var o = null; try { o = JSON.parse(localStorage.getItem(testOn() ? TKEY : KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : {}; o.b = o.b || {}; o.u = o.u || {}; o.eq = o.eq || {}; o.pd = o.pd || {}; return o; }
  function save(o) { zhPut(testOn() ? TKEY : KEY, o); }
  function spent(o) { var t = 0; Object.keys(o.b).forEach(function (k) { t += +o.b[k][3] || 0; }); return t; }
  function realBalance() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o || {}; o.b = o.b || {}; return Math.max(0, (window.zhStarsTotal ? zhStarsTotal() : 0) - spent(o)); }
  function balance() { return testOn() ? INF : realBalance(); }
  function fmt(n) { return n >= INF ? '∞' : n.toLocaleString(); }
  /* every learner starts with 5 free hints (counted here, nothing stored, so syncing can never double them) */
  var FREE = { hint: 5 };
  function count(item, o) {
    o = o || load(); var n = FREE[item] || 0;
    Object.keys(o.b).forEach(function (k) { if (o.b[k][1] === item) n += +o.b[k][2] || 0; });
    Object.keys(o.u).forEach(function (k) { if (o.u[k][1] === item) n--; });
    return Math.max(0, n);
  }
  function ownedOf(g) { var o = load(); return Object.keys(ITEMS).filter(function (id) { return ITEMS[id].g === g && count(ITEMS[id].id || id, o) > 0; }).map(function (id) { return ITEMS[id].id || id; }); }
  /* decorations shown in the panda's world (owned ones; the learner can hide some on the panda page) */
  function decoShown(o) {
    o = o || load(); var own = ownedOf('deco');
    if (typeof o.eq.deco !== 'string') return own;
    var on = o.eq.deco.split(','); return own.filter(function (d) { return on.indexOf(d) >= 0; });
  }
  function setDeco(id, on) {
    var o = load(), cur = decoShown(o).filter(function (d) { return d !== id; }); if (on) cur.push(id);
    o.eq.deco = cur.join(','); save(o); refresh();
  }
  function setWear(slot, id) { var o = load(); o.eq[slot] = id || ''; save(o); refresh(); }
  function setHouse(id) { var o = load(); o.eq.house = id || ''; save(o); refresh(); }
  function record(o, item, q, cost) { o.b[uid()] = [Date.now(), item, q, cost]; }
  function use(item) { var o = load(); if (count(item, o) < 1) return false; o.u[uid()] = [Date.now(), item]; save(o); return true; }
  /* buy; returns true when bought */
  function buy(id, ask) {
    var it = ITEMS[id]; if (!it) return false;
    var item = it.gives || it.id || id, o = load();
    if (it.max && count(item, o) >= it.max) { say2(t2('sh_max')); return false; }
    if (balance() < it.p) { say2(f(t2('sh_need'), { n: it.p - balance() })); return false; }
    if (ask !== false && !confirm(f(t2('sh_buy_q'), { t: nm(id), n: it.p }))) return false;
    record(o, item, it.q || 1, it.p);
    if (id === 'panda') o.eq.house = '';
    if (it.g === 'wear') o.eq[it.slot] = id;
    if (it.g === 'house') o.eq.house = id;
    if (it.g === 'deco' && typeof o.eq.deco === 'string') o.eq.deco = (o.eq.deco ? o.eq.deco + ',' : '') + id;   /* a new decoration is shown */
    save(o); say2(f(t2('sh_bought'), { t: nm(id) })); refresh(); try { window.zhSfx && zhSfx.play('coin'); } catch (e) {}
    return true;
  }
  /* ---------- panda hunger ---------- */
  var HUNGER_FROM = Date.UTC(2026, 11, 3), HUNGER_DAY = 20, DAYMS = 864e5;
  var FOOD_FILL = { bamboo: 20, tangerine: 25, baozi: 35, mooncake: 60 };
  function fullness(o) {
    o = o || load(); var adopt = null;
    Object.keys(o.b).forEach(function (k) { var e = o.b[k]; if (e[1] === 'panda' && (adopt === null || e[0] < adopt)) adopt = e[0]; });
    if (adopt === null) return 100;
    var now = Date.now(), t = Math.min(now, Math.max(adopt, HUNGER_FROM)), h = 100;
    Object.keys(o.u).map(function (k) { return o.u[k]; }).filter(function (e) { return FOOD_FILL[e[1]] && e[0] > t; })
      .sort(function (a, b) { return a[0] - b[0]; })
      .forEach(function (e) { var at = Math.min(now, e[0]); h = Math.max(0, h - Math.max(0, at - t) / DAYMS * HUNGER_DAY); h = Math.min(100, h + FOOD_FILL[e[1]]); t = Math.max(t, at); });   /* a clock set ahead on another device can't eat into the future */
    h = Math.max(0, h - Math.max(0, now - t) / DAYMS * HUNGER_DAY);
    return Math.round(h);
  }
  /* now and then a finished lesson bite brings a free piece of food (only when there is a panda) */
  function bonusFood() {
    var o = load(); if (count('panda', o) < 1 || Math.random() >= 0.3) return null;
    var r = Math.random(), id = r < .5 ? 'bamboo' : r < .8 ? 'tangerine' : r < .95 ? 'baozi' : 'mooncake';
    record(o, id, 1, 0); save(o); refresh(); return id;
  }
  /* food fills the panda's tummy (pd.lf = last fed) */
  function feed(item) {
    var it = ITEMS[item]; if (!it || !use(item)) return false;
    var o = load(); o.pd.lf = Date.now(); save(o);
    return true;
  }
  /* the panda's name: always kept in the real Store data (also in test mode), as {time: name} so syncing keeps the newest */
  function petName() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    var m = (o && o.pd && o.pd.nm) || {}, ks = Object.keys(m).sort(function (a, b) { return b - a; });
    return ks.length ? String(m[ks[0]]).slice(0, 16) : '';
  }
  function setPetName(n) {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    o = o && typeof o === 'object' ? o : {}; o.b = o.b || {}; o.u = o.u || {}; o.eq = o.eq || {}; o.pd = o.pd || {};
    o.pd.nm = {}; o.pd.nm[Date.now()] = String(n).slice(0, 16);
    zhPut(KEY, o);
  }

  /* ---------- streak freeze and repair ---------- */
  /* the days missed since the last day that counts for the streak (null if none, or the streak is long gone) */
  function gap() {
    var Z = window.__zh; if (!Z || !Z.kept) return null;
    var d = Z.addD(new Date(), -1), miss = [];
    while (miss.length <= 30 && !Z.kept(Z.dkey(d))) { miss.unshift(Z.dkey(d)); d = Z.addD(d, -1); }
    if (!miss.length || miss.length > 30) return null;
    var len = 0, x = d; while (Z.kept(Z.dkey(x)) && len < 4000) { len++; x = Z.addD(x, -1); }
    return { miss: miss, len: len };
  }
  function keepDays(days) {
    var Z = window.__zh, T = []; try { T = JSON.parse(localStorage.getItem(TDAYS) || '[]'); } catch (e) {}
    days.forEach(function (k) { var r = Z.ACT.d[k] || (Z.ACT.d[k] = { a: 0, s: 0 }); if (testOn() && !r.f) T.push(k); r.f = 1; });
    if (testOn()) try { localStorage.setItem(TDAYS, JSON.stringify(T)); } catch (e) {} Z.saveAct(); try { Z.paintStreak(); } catch (e) {} }
  function autoFreeze() {
    if (testOn()) return;   /* real freezes are not used up while testing */
    var g = gap(); if (!g) return;
    var o = load(), have = count('freeze', o); if (!have || g.miss.length > have) return;   /* not enough freezes: keep them (a repair may help) */
    g.miss.forEach(function (k) { o.u['fz:' + k] = [Date.now(), 'freeze']; }); save(o);   /* one id per missed day, so two devices never use two freezes for it */
    keepDays(g.miss); say2(f(t2('sh_froze'), { n: g.len + g.miss.length }));
  }
  function repairable() { var g = gap(); return g && g.miss.length <= 2 ? g : null; }
  function repair() {
    var g = repairable(); if (!g) return;
    if (balance() < ITEMS.repair.p) { say2(f(t2('sh_need'), { n: ITEMS.repair.p - balance() })); return; }
    if (!confirm(f(t2('sh_buy_q'), { t: nm('repair'), n: ITEMS.repair.p }))) return;
    var o = load(); record(o, 'repair', 1, ITEMS.repair.p); o.u[uid()] = [Date.now(), 'repair']; save(o);
    keepDays(g.miss); say2(t2('sh_repaired')); refresh();
  }

  /* ---------- gifts (cloud.js sends and collects them) ---------- */
  /* send a streak freeze to a friend (friends.js shows the button); stars are taken only when it arrived in the database */
  function giftTo(uid, btn) {
    if (testOn()) { say2(t2('sh_test_gift')); return; }
    if (!window.__zhGift) { say2(t2('sh_gift_sign')); return; }
    if (balance() < ITEMS.freeze.p) { say2(f(t2('sh_need'), { n: ITEMS.freeze.p - balance() })); return; }
    if (!confirm(f(t2('sh_buy_q'), { t: nm('freeze') + ' 🎁', n: ITEMS.freeze.p }))) return;
    if (btn) btn.disabled = true;
    __zhGift.send(uid, 'freeze').then(function () {
      var o = load(); record(o, 'gift:freeze', 0, ITEMS.freeze.p); save(o); say2(t2('sh_gift_ok')); refresh();
    }, function () { say2(t2('sh_gift_fail')); }).then(function () { if (btn) btn.disabled = false; });
  }
  /* a gift arrived: id is the gift's id in the database, so it is never counted twice */
  var S0 = {   /* the bell notification, in both languages (it is shown in the language chosen when opened) */
    en: { t: 'A streak freeze from %t%!', x: 'Your friend %t% sent you a streak freeze 🧊. If you miss a day, it keeps your streak alive automatically. Say thanks by sending one back from the Friends page!' },
    ru: { t: 'Заморозка серии от %t%!', x: 'Ваш друг %t% подарил вам заморозку серии 🧊. Если вы пропустите день, она сама сохранит вашу серию. Скажите спасибо — подарите заморозку в ответ на странице «Друзья»!' }
  };
  function receive(id, item, from) {
    var o = load(), k = 'g' + id; if (o.b[k] || item !== 'freeze') return;
    o.b[k] = [Date.now(), 'freeze', 1, 0]; save(o); say2(f(t2('sh_gift_got'), { t: from || '?' })); refresh();
    try {
      if (window.__zhNotify) __zhNotify({ id: k, title: '🎁 ' + f(S0.en.t, { t: from || '?' }), titleRu: '🎁 ' + f(S0.ru.t, { t: from || '?' }), text: f(S0.en.x, { t: from || '?' }), textRu: f(S0.ru.x, { t: from || '?' }) });
    } catch (e) {}
  }

  /* stars given (+n) or taken away (-n) by the owner in the admin panel (friends.js collects them).
     Kept in the real Store data as a purchase with a negative cost, under the grant's id, so it never counts twice.
     Never takes away more than the learner has. */
  var S1 = {
    up: { en: 'You received %n% stars!', ru: 'Вам начислено звёзд: %n%!', xen: 'A gift of %n% stars from Chinese Unlocked. You now have %b% ⭐. Spend them in the Store!', xru: 'Подарок от Chinese Unlocked: %n% звёзд. Теперь у вас %b% ⭐. Потратьте их в магазине!' },
    down: { en: '%n% stars were taken away', ru: 'Списано звёзд: %n%', xen: 'Chinese Unlocked changed your stars: −%n% ⭐. You now have %b% ⭐.', xru: 'Chinese Unlocked изменил ваши звёзды: −%n% ⭐. Теперь у вас %b% ⭐.' }
  };
  function receiveGrant(id, n, msg) {
    n = Math.round(+n || 0); if (!n) return;
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    o = o && typeof o === 'object' ? o : {}; o.b = o.b || {}; o.u = o.u || {}; o.eq = o.eq || {}; o.pd = o.pd || {};
    var k = 'a' + id; if (o.b[k]) return;
    if (n < 0) n = Math.max(n, -realBalance());
    o.b[k] = [Date.now(), 'stars', 0, -n];
    zhPut(KEY, o);
    refresh();
    try { if (window.zhStarsPaint) zhStarsPaint(); } catch (e) {}   /* the profile shows the new number straight away */
    if (!n) return;
    var T = n > 0 ? S1.up : S1.down, v = { n: Math.abs(n), b: realBalance().toLocaleString() };
    say2((n > 0 ? '⭐ ' : '') + f(lang === 'ru' ? T.ru : T.en, v)); try { if (n > 0 && window.zhSfx) zhSfx.play('star'); } catch (e) {}
    try { if (window.__zhNotify) __zhNotify({ id: k, go: 'profile', title: '⭐ ' + f(T.en, v), titleRu: '⭐ ' + f(T.ru, v), text: msg || f(T.xen, v), textRu: msg || f(T.xru, v) }); } catch (e) {}   /* the owner's own message, when there is one, replaces the standard text */
  }
  /* star changes from the owner, newest first: [[time, n]] (for the profile's "recent" list) */
  function grants() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} var b = (o && o.b) || {}, out = [];
    Object.keys(b).forEach(function (k) { if (b[k][1] === 'stars' && b[k][3]) out.push([b[k][0], -b[k][3]]); });
    return out.sort(function (x, y) { return y[0] - x[0]; });
  }

  /* ---------- buying hints from inside a lesson ---------- */
  function offerHints(after) {
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'); sh.appendChild(inn);
    inn.append(mk('div', '', '💡'), mk('h3', '', t2('sh_hints_out')), mk('p', '', t2('sh_hints_d')), mk('p', '', f(t2('sh_bal'), { n: fmt(balance()) })));
    inn.firstChild.style.fontSize = '44px';
    var btns = mk('div', 'btns');
    ['hint', 'hint5'].forEach(function (id) {
      var b = mk('button', 'start', nm(id) + ' · ' + ITEMS[id].p + ' ⭐');   /* never greyed out: buy() says when stars are not enough */
      b.addEventListener('click', function () { if (buy(id, false)) { sh.remove(); if (after) after(); } }); btns.appendChild(b);
    });
    var x = mk('button', 'start ghost', t2('sh_close')); x.addEventListener('click', function () { sh.remove(); }); btns.appendChild(x);
    inn.appendChild(btns); sh.addEventListener('click', function (e) { if (e.target === sh) sh.remove(); });
    document.body.appendChild(sh);
  }

  /* ---------- the Store screen ---------- */
  var css = document.createElement('style');
  css.textContent = '#menu .ic-s .name::before{content:"🏪"}.shbadge{margin-left:auto;margin-right:10px;font-size:14px;font-weight:700;color:var(--seal);white-space:nowrap}' +
    '.shbal{text-align:center}.shbal .big{font-size:34px;font-weight:800;margin:6px 0}' +
    '.shh{margin:22px 4px 10px;font-size:18px}.shh4{margin:16px 4px 8px;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}' +
    '.shgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}' +
    '.shit{display:flex;flex-direction:column;gap:6px;padding:14px;background:var(--surface);border:1px solid var(--line);border-radius:18px;box-shadow:0 10px 22px -18px rgba(43,32,28,.45)}' +
    '.shit.wide{grid-column:1/-1;flex-direction:row;align-items:center;gap:14px}.shit.wide .tx{flex:1}.shit .ic{font-size:34px;line-height:1;text-align:center}.shit .pv{display:flex;justify-content:center}.shit .pv svg{width:96px;height:96px}' +
    '.shit .tx b,.shit .tx small{display:block}.shit .tx small{margin-top:4px}.shit b{font-size:15px}.shit small{color:var(--muted);font-size:13px;line-height:1.35}.shit .have{font-size:12px;color:var(--muted)}' +
    '.shbuy{margin-top:auto;padding:10px;border-radius:12px;border:0;background:var(--seal);color:#fff;font:inherit;font-weight:700;cursor:pointer;box-shadow:0 3px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.shbuy.alt{background:var(--bg);color:var(--ink);border:1px solid var(--line);box-shadow:none}.shbuy:disabled{background:var(--line);color:var(--muted);box-shadow:none;cursor:default}' +
    '.shpin{margin-top:14px}.shpin .shit{position:relative;border:2px solid var(--seal);background:linear-gradient(135deg,var(--surface),color-mix(in srgb,var(--seal) 8%,var(--surface)))}.shpin .shit{flex-wrap:wrap}.shpin .pv svg{width:84px;height:88px}.shpin .tx{flex:1 1 160px}.shpin .shbuy{flex-basis:100%;margin-top:4px}' +
    '.shnew{flex-basis:100%;font-weight:800;color:var(--seal);font-size:15px}' +
    '.shgift{display:grid;gap:10px}.shgift input{padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit}';
  document.head.appendChild(css);

  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  function preview(id) {
    var it = ITEMS[id], P = window.zhPanda, box = mk('div', 'pv'); if (!P) return box;
    if (it.g === 'wear') { var w = {}; w[it.slot] = id; box.innerHTML = P.svg({ mood: 'happy', wear: w }); }
    else if (it.g === 'food') box.innerHTML = '<svg viewBox="-24 -24 48 48">' + P.food[id] + '</svg>';
    else if (it.g === 'house' || it.g === 'deco') { box.innerHTML = P.scene({ mood: 'happy', house: it.g === 'house' ? id : '', deco: it.g === 'deco' ? [it.id || id] : [], plain: true }); box.firstChild.style.cssText = 'width:100%;height:auto;border-radius:12px'; }
    else if (id === 'panda') box.innerHTML = P.svg({ mood: 'party' });
    return box;
  }
  function itemCard(id, wide) {
    var it = ITEMS[id], o = load(), item = it.gives || it.id || id, have = count(item, o), c = mk('div', 'shit' + (wide ? ' wide' : ''));
    if (it.g === 'food' || it.g === 'wear' || it.g === 'house' || it.g === 'deco' || id === 'panda') c.appendChild(preview(id)); else c.appendChild(mk('div', 'ic', it.ic));
    /* little text: the name, and how many you have (only when you have some) */
    var tx = mk('div', 'tx'); tx.appendChild(mk('b', '', nm(id)));
    if (have && ((it.g === 'streak' && id !== 'repair') || it.g === 'lessons' || it.g === 'food')) tx.appendChild(mk('div', 'have', f(t2('sh_have'), { n: have + (it.max ? ' / ' + it.max : '') })));
    c.appendChild(tx);
    var b = mk('button', 'shbuy'), bal = balance();
    if ((it.g === 'wear' || it.g === 'house' || it.g === 'deco' || id === 'panda') && have) {
      var eq = o.eq || {};
      if (it.g === 'wear') { var on = eq[it.slot] === id; b.textContent = on ? t2('sh_wear_on') : t2('sh_put_on'); b.className = 'shbuy alt'; b.addEventListener('click', function () { var x = load(); x.eq[it.slot] = on ? '' : id; save(x); refresh(); }); }
      else if (it.g === 'house') { var here = eq.house === id; b.textContent = here ? t2('sh_live') : t2('sh_move'); b.className = 'shbuy alt'; b.disabled = here; b.addEventListener('click', function () { var x = load(); x.eq.house = id; save(x); refresh(); }); }
      else if (it.g === 'deco') { var sh = decoShown(o).indexOf(id) >= 0; b.textContent = sh ? t2('sh_shown') : t2('sh_show'); b.className = 'shbuy alt'; b.addEventListener('click', function () { setDeco(id, !sh); }); }
      else { b.textContent = t2('sh_owned') + ' ✓'; b.disabled = true; }
    } else {
      b.textContent = it.p ? it.p + ' ⭐' : t2('sh_free');
      if (it.max && have >= it.max) { b.textContent = t2('sh_max'); b.disabled = true; }
      /* not enough stars: the button still shows the price and looks normal; tapping it just says so (buy() refuses) */
      b.addEventListener('click', function () { buy(id); });
    }
    c.appendChild(b);
    return c;
  }
  function grid(ids) { var g = mk('div', 'shgrid'); ids.forEach(function (id) { g.appendChild(itemCard(id)); }); return g; }
  function home() {
    var y = window.scrollY; el.textContent = ''; el.className = 'shwrap';
    /* each part is its own block (shsec), so a computer screen can put them side by side (desktop.js) */
    function sec(wide) { var d = mk('div', 'shsec' + (wide ? ' wide' : '')); el.appendChild(d); return d; }
    var top = mk('div', 'tcard shbal'); top.append(mk('span', 'tem', '⭐'), mk('div', 'big', fmt(balance()))); if (testOn()) top.appendChild(mk('div', 'bub', t2('sh_test_bar'))); el.appendChild(top);
    /* no panda yet: the adoption offer is pinned at the very top */
    if (count('panda') < 1) { var pin = mk('div', 'shgrid shpin'); pin.appendChild(itemCard('panda', true)); pin.firstChild.insertBefore(mk('div', 'shnew', t2('sh_pd_new')), pin.firstChild.firstChild); el.appendChild(pin); }
    /* streak */
    var s1 = sec(); s1.appendChild(mk('h3', 'shh', t2('sh_streak')));
    var sg = mk('div', 'shgrid'); sg.appendChild(itemCard('freeze'));
    var rp = itemCard('repair'), g = repairable(), rb = rp.querySelector('.shbuy');
    var rb2 = rb.cloneNode(true); rb.parentNode.replaceChild(rb2, rb);
    if (g) rp.querySelector('.tx').appendChild(mk('small', '', f(t2('sh_repair_yes'), { n: g.len })));   /* only says something when a streak can be repaired */
    if (!g) { rb2.disabled = true; rb2.textContent = ITEMS.repair.p + ' ⭐'; } else rb2.addEventListener('click', repair);
    sg.appendChild(rp); s1.appendChild(sg);
    /* lessons */
    var s2 = sec(); s2.appendChild(mk('h3', 'shh', t2('sh_lessons'))); s2.appendChild(grid(['hint', 'hint5']));
    /* panda */
    if (count('panda') > 0) {
      var s3 = sec(true);
      s3.appendChild(mk('h3', 'shh', t2('sh_panda')));
      s3.appendChild(mk('h4', 'shh4', t2('sh_food'))); s3.appendChild(grid(['bamboo', 'tangerine', 'baozi', 'mooncake']));
      var hw = mk('h4', 'shh4', t2('sh_wear')); hw.id = 'shWear'; s3.appendChild(hw); s3.appendChild(grid(['santa', 'scarf', 'bell', 'straw', 'lion', 'crown', 'doppi', 'glasses', 'shades', 'bow', 'flower', 'jacket']));
      s3.appendChild(mk('h4', 'shh4', t2('sh_house'))); s3.appendChild(grid(['hut', 'tea', 'pagoda', 'palace']));
      s3.appendChild(mk('h4', 'shh4', t2('sh_deco'))); s3.appendChild(grid(['xtree', 'snowman', 'lantern', 'grove', 'kite', 'blossom', 'pond']));
    }
    /* gifts */
    var s4 = sec(true);
    s4.appendChild(mk('h3', 'shh', t2('sh_gift')));
    var gc = mk('div', 'shit shgift');
    var fb = mk('button', 'shbuy', '👥 ' + t2('sh_gift_go') + ' · 🧊 ' + ITEMS.freeze.p + ' ⭐'); fb.addEventListener('click', function () { show('friends'); }); gc.appendChild(fb);
    s4.appendChild(gc);
    window.scrollTo(0, y);
  }
  function refresh() { paintBadge(); if (typeof current !== 'undefined' && current === 'shop') home(); try { if (window.zhPanda) zhPanda.paint(false); } catch (e) {} try { if (window.zhStarsPaint) zhStarsPaint(); } catch (e) {} }

  /* menu entry */
  var mb = mk('button', 'lvhead ic-s'); mb.id = 'shBtn';
  mb.innerHTML = '<span class="name"></span><span class="shbadge"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var rv = document.getElementById('rvBtn'); if (rv) rv.parentNode.insertBefore(mb, rv.nextSibling);
  mb.addEventListener('click', function () { show('shop'); });
  function paintBadge() { mb.querySelector('.name').textContent = t2('sh_menu'); mb.querySelector('.shbadge').textContent = '⭐ ' + fmt(balance()); }

  var _showSh = show;
  show = function (v) {
    var on = v === 'shop';
    _showSh(v); el.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('sh'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; window.scrollTo(0, 0); home(); }
    if (!v) paintBadge();
    if (v === 'settings') paintTest();
  };
  document.addEventListener('click', function (e) { if (e.target === back && current === 'shop') { e.stopImmediatePropagation(); show(null); window.scrollTo(0, 0); } }, true);

  /* settings row, shown only to the owner and admins */
  var trow = mk('div', 'set'), tl = mk('span', 'setl'), tsw = mk('button', 'switch'), td = mk('p', 'kv'); tl.id = 'testLbl';
  tsw.setAttribute('role', 'switch'); tsw.setAttribute('aria-labelledby', 'testLbl'); trow.append(tl, tsw); td.style.cssText = 'font-size:13px;margin:-4px 0 14px';
  tsw.addEventListener('click', function () { if (isOwner()) setTest(!testOn()); });
  /* lost the admin role while testing: undo the test (its streak-day marks too) as if it was switched off */
  setInterval(function () {
    var C = window.__zhCloud;
    try { if (localStorage.getItem('zh-testmode') === '1' && !isOwner() && C && C.ready && C.ready()) setTest(false); } catch (e) {}
  }, 5000);
  function paintTest() {
    var tr0 = document.getElementById('trialRow'); if (!tr0) return;
    if (trow.parentNode !== tr0.parentNode) { tr0.parentNode.insertBefore(trow, tr0.nextSibling); trow.parentNode.insertBefore(td, trow.nextSibling); }
    var ok = isOwner(); trow.style.display = ok ? '' : 'none'; td.style.display = 'none';
    tl.textContent = t2('sh_test'); td.textContent = t2('sh_test_d'); tsw.setAttribute('aria-checked', String(testOn()));
  }
  window.zhShop = {
    ITEMS: ITEMS, name: nm, count: function (i) { return count(i); }, ownedOf: ownedOf, buy: buy, use: use, feed: feed, balance: balance, spent: function () { return spent(load()); },
    state: load, offerHints: offerHints, realBalance: realBalance, testOn: testOn, receive: receive, giftTo: giftTo, repairable: repairable, autoFreeze: autoFreeze, petName: petName, setPetName: setPetName, receiveGrant: receiveGrant, grants: grants, fmt: fmt,
    decoShown: function () { return decoShown(); }, setDeco: setDeco, setWear: setWear, setHouse: setHouse,
    fullness: function () { return fullness(); }, bonusFood: bonusFood, FOOD_FILL: FOOD_FILL
  };
  paintBadge();
  setInterval(paintBadge, 15000);
  /* first the online copy (it may bring days studied on another device), then the freezes; offline there is nothing to wait for */
  (function freezeSoon(left) {
    setTimeout(function () {
      var C = window.__zhCloud, wait = C && C.user && C.user() && !C.ready() && navigator.onLine !== false;
      if (wait && left > 0) { freezeSoon(left - 1); return; }
      try { autoFreeze(); } catch (e) {}
    }, 10000);
  })(6);
  setInterval(function () { try { autoFreeze(); } catch (e) {} }, 30 * 60e3);
})();
