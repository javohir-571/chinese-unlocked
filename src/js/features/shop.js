/* ===== Store 🏪: spend stars =====
   Items: streak freeze (used automatically when a day is missed), streak repair (bring back a streak lost 1-2 days ago),
   hints for lessons, the panda friend (panda.js) with food, clothes, houses and decorations, and gifts for friends.
   Stored in localStorage 'zh-shop' (synced; every entry has a unique id, so merging devices never loses or doubles anything):
     { b: { "<id>": [time, item, quantity, stars paid] },   purchases and received gifts
       u: { "<id>": [time, item] },                         items used (hints, freezes, food)
       eq: { hat, neck, eyes, ear, body, house },           what the panda wears / where it lives
       pd: { fu: fed until (ms) } }
   Balance = stars earned (stars.js) - stars paid. */
(function () {
  var KEY = 'zh-shop';
  S2('sh', 'Store', 'Магазин');
  S2('sh_bal', 'You have %n% ⭐', 'У вас %n% ⭐');
  S2('sh_earn', 'Earn stars by finishing lessons, reviews, daily goals and more.', 'Звёзды даются за уроки, повторение, цель на день и многое другое.');
  S2('sh_streak', '🔥 Streak', '🔥 Серия');
  S2('sh_lessons', '💡 Lessons', '💡 Уроки');
  S2('sh_panda', '🐼 Panda friend', '🐼 Друг-панда');
  S2('sh_food', 'Food', 'Еда');
  S2('sh_wear', 'Clothes', 'Одежда');
  S2('sh_house', 'Houses', 'Домики');
  S2('sh_deco', 'Decorations', 'Украшения');
  S2('sh_gift', '🎁 Gift a friend', '🎁 Подарок другу');
  S2('sh_have', 'You have: %n%', 'У вас: %n%');
  S2('sh_max', 'Maximum reached', 'Достигнут максимум');
  S2('sh_need', 'Need %n% more ⭐', 'Не хватает %n% ⭐');
  S2('sh_buy_q', 'Buy “%t%” for %n% ⭐?', 'Купить «%t%» за %n% ⭐?');
  S2('sh_bought', 'Bought: %t%', 'Куплено: %t%');
  S2('sh_owned', 'Owned', 'Куплено');
  S2('sh_wear_on', 'Wearing ✓', 'Надето ✓');
  S2('sh_put_on', 'Put on', 'Надеть');
  S2('sh_live', 'Lives here ✓', 'Живёт здесь ✓');
  S2('sh_move', 'Move in', 'Переехать');
  S2('sh_free', 'Free', 'Бесплатно');
  S2('sh_repair_no', 'Your streak is fine. Repair appears here if you miss 1–2 days without a freeze.', 'С серией всё в порядке. Ремонт появится здесь, если вы пропустите 1–2 дня без заморозки.');
  S2('sh_repair_yes', 'Your %n%-day streak broke. Repair it before it is too late!', 'Ваша серия из %n% дн. прервалась. Восстановите её, пока не поздно!');
  S2('sh_repaired', 'Streak repaired! 🔥', 'Серия восстановлена! 🔥');
  S2('sh_froze', '🧊 A streak freeze saved your %n%-day streak!', '🧊 Заморозка сохранила вашу серию из %n% дн.!');
  S2('sh_hints_out', 'You have no hints left', 'Подсказки закончились');
  S2('sh_hints_d', 'A hint removes a wrong answer or shows the next word. Hints don’t work in checkpoints.', 'Подсказка убирает неверный ответ или показывает следующее слово. В проверках подсказки не работают.');
  S2('sh_gift_d', 'Send a streak freeze to a friend who uses this app. Type the email they signed in with.', 'Отправьте заморозку серии другу, который пользуется приложением. Введите почту, с которой он вошёл.');
  S2('sh_gift_ph', 'friend@gmail.com', 'drug@gmail.com');
  S2('sh_gift_send', 'Send a streak freeze · 150 ⭐', 'Отправить заморозку · 150 ⭐');
  S2('sh_gift_sign', 'Sign in with Google to send and receive gifts.', 'Войдите через Google, чтобы отправлять и получать подарки.');
  S2('sh_gift_bad', 'Please type a valid email address.', 'Введите правильный адрес почты.');
  S2('sh_gift_self', 'You can’t send a gift to yourself.', 'Нельзя отправить подарок самому себе.');
  S2('sh_gift_ok', 'Gift sent! If this email has an account, your friend gets it the next time they open the app.', 'Подарок отправлен! Если с этой почты есть аккаунт, друг получит его, когда в следующий раз откроет приложение.');
  S2('sh_gift_fail', 'The gift could not be sent. Check your connection and try again. No stars were taken.', 'Не удалось отправить подарок. Проверьте соединение и попробуйте снова. Звёзды не списаны.');
  S2('sh_gift_got', '🎁 %t% sent you a streak freeze!', '🎁 %t% прислал(а) вам заморозку серии!');
  S2('sh_close', 'Close', 'Закрыть');
  S2('sh_menu', 'Store', 'Магазин');

  /* catalogue: price, group, names, descriptions */
  var ITEMS = {
    freeze: { p: 150, g: 'streak', max: 2, ic: '🧊', n: ['Streak freeze', 'Заморозка серии'], d: ['Used automatically if you miss a day, so your streak stays. You can hold 2.', 'Срабатывает сама, если вы пропустите день, и серия сохраняется. Можно держать 2.'] },
    repair: { p: 400, g: 'streak', ic: '🔧', n: ['Streak repair', 'Ремонт серии'], d: ['Brings back a streak you lost in the last 2 days.', 'Возвращает серию, потерянную за последние 2 дня.'] },
    hint: { p: 20, g: 'lessons', ic: '💡', n: ['Hint', 'Подсказка'], d: ['One hint for a lesson bite.', 'Одна подсказка для части урока.'] },
    hint5: { p: 80, g: 'lessons', ic: '💡', gives: 'hint', q: 5, n: ['5 hints', '5 подсказок'], d: ['Five hints, a little cheaper.', 'Пять подсказок, немного дешевле.'] },
    panda: { p: 500, g: 'panda', max: 1, ic: '🐼', n: ['Panda friend', 'Друг-панда'], d: ['A panda that lives on your home screen, cheers when you study and gets sad when you skip a day. Comes with a bamboo hut and a full tummy.', 'Панда живёт на главном экране, радуется вашим занятиям и грустит, когда вы пропускаете день. С бамбуковой хижиной и сытым животиком.'] },
    bamboo: { p: 15, g: 'food', h: 8, n: ['Bamboo', 'Бамбук'], d: ['Keeps your panda full for 8 hours.', 'Панда сыта 8 часов.'] },
    tangerine: { p: 20, g: 'food', h: 10, n: ['Tangerine', 'Мандарин'], d: ['A lucky fruit. Full for 10 hours.', 'Фрукт удачи. Сыта 10 часов.'] },
    baozi: { p: 30, g: 'food', h: 14, n: ['Baozi bun', 'Булочка баоцзы'], d: ['A steamed bun. Full for 14 hours.', 'Паровая булочка. Сыта 14 часов.'] },
    mooncake: { p: 50, g: 'food', h: 24, n: ['Mooncake', 'Лунный пряник'], d: ['A festival treat. Full for a whole day.', 'Праздничное лакомство. Сыта целый день.'] },
    scarf: { p: 120, g: 'wear', slot: 'neck', n: ['Red scarf', 'Красный шарф'] },
    bell: { p: 100, g: 'wear', slot: 'neck', n: ['Lucky bell', 'Колокольчик удачи'] },
    straw: { p: 150, g: 'wear', slot: 'hat', n: ['Bamboo hat', 'Бамбуковая шляпа'] },
    lion: { p: 300, g: 'wear', slot: 'hat', n: ['Lion dance hat', 'Шапка танца льва'] },
    crown: { p: 500, g: 'wear', slot: 'hat', n: ['Golden crown', 'Золотая корона'] },
    glasses: { p: 120, g: 'wear', slot: 'eyes', n: ['Round glasses', 'Круглые очки'] },
    shades: { p: 180, g: 'wear', slot: 'eyes', n: ['Sunglasses', 'Солнечные очки'] },
    bow: { p: 100, g: 'wear', slot: 'ear', n: ['Pink bow', 'Розовый бант'] },
    flower: { p: 100, g: 'wear', slot: 'ear', n: ['Peach flower', 'Цветок персика'] },
    jacket: { p: 250, g: 'wear', slot: 'body', n: ['Tang jacket', 'Танский жакет'] },
    hut: { p: 0, g: 'house', n: ['Bamboo hut', 'Бамбуковая хижина'] },
    tea: { p: 400, g: 'house', n: ['Tea house', 'Чайный домик'] },
    pagoda: { p: 700, g: 'house', n: ['Red pagoda', 'Красная пагода'] },
    palace: { p: 1200, g: 'house', n: ['Jade palace', 'Нефритовый дворец'] },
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
  function load() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} o = o && typeof o === 'object' ? o : {}; o.b = o.b || {}; o.u = o.u || {}; o.eq = o.eq || {}; o.pd = o.pd || {}; return o; }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function spent(o) { var t = 0; Object.keys(o.b).forEach(function (k) { t += +o.b[k][3] || 0; }); return t; }
  function balance() { return Math.max(0, (window.zhStarsTotal ? zhStarsTotal() : 0) - spent(load())); }
  function count(item, o) {
    o = o || load(); var n = 0;
    Object.keys(o.b).forEach(function (k) { if (o.b[k][1] === item) n += +o.b[k][2] || 0; });
    Object.keys(o.u).forEach(function (k) { if (o.u[k][1] === item) n--; });
    return Math.max(0, n);
  }
  function ownedOf(g) { var o = load(); return Object.keys(ITEMS).filter(function (id) { return ITEMS[id].g === g && count(ITEMS[id].id || id, o) > 0; }).map(function (id) { return ITEMS[id].id || id; }); }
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
    if (id === 'panda') { record(o, 'hut', 1, 0); o.eq.house = 'hut'; o.pd.fu = Math.max(o.pd.fu || 0, Date.now() + 24 * 3600e3); }
    if (it.g === 'wear') o.eq[it.slot] = id;
    if (it.g === 'house') o.eq.house = id;
    save(o); say2(f(t2('sh_bought'), { t: nm(id) })); refresh();
    return true;
  }
  function feed(item) {
    var it = ITEMS[item]; if (!it || !use(item)) return false;
    var o = load(); o.pd.fu = Math.min(Date.now() + 48 * 3600e3, Math.max(Date.now(), o.pd.fu || 0) + it.h * 3600e3); save(o);
    return true;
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
  function keepDays(days) { var Z = window.__zh; days.forEach(function (k) { var r = Z.ACT.d[k] || (Z.ACT.d[k] = { a: 0, s: 0 }); r.f = 1; }); Z.saveAct(); try { Z.paintStreak(); } catch (e) {} }
  function autoFreeze() {
    var g = gap(); if (!g) return;
    var o = load(), have = count('freeze', o); if (!have || g.miss.length > have) return;   /* not enough freezes: keep them (a repair may help) */
    g.miss.forEach(function () { o.u[uid()] = [Date.now(), 'freeze']; }); save(o);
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
  function sendGift(email, btn) {
    email = String(email || '').trim().toLowerCase();
    if (!window.__zhGift || !window.zhSignedIn || !zhSignedIn()) { say2(t2('sh_gift_sign')); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) { say2(t2('sh_gift_bad')); return; }
    if (email === __zhGift.me()) { say2(t2('sh_gift_self')); return; }
    if (balance() < ITEMS.freeze.p) { say2(f(t2('sh_need'), { n: ITEMS.freeze.p - balance() })); return; }
    btn.disabled = true;
    __zhGift.send(email, 'freeze').then(function () {
      var o = load(); record(o, 'gift:freeze', 0, ITEMS.freeze.p); save(o); say2(t2('sh_gift_ok')); refresh();
    }, function () { say2(t2('sh_gift_fail')); }).then(function () { btn.disabled = false; });
  }
  /* a gift arrived: id is the gift's id in the database, so it is never counted twice */
  function receive(id, item, from) {
    var o = load(), k = 'g' + id; if (o.b[k] || item !== 'freeze') return;
    o.b[k] = [Date.now(), 'freeze', 1, 0]; save(o); say2(f(t2('sh_gift_got'), { t: from || '?' })); refresh();
  }

  /* ---------- buying hints from inside a lesson ---------- */
  function offerHints(after) {
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'); sh.appendChild(inn);
    inn.append(mk('div', '', '💡'), mk('h3', '', t2('sh_hints_out')), mk('p', '', t2('sh_hints_d')), mk('p', '', f(t2('sh_bal'), { n: balance().toLocaleString() })));
    inn.firstChild.style.fontSize = '44px';
    var btns = mk('div', 'btns');
    ['hint', 'hint5'].forEach(function (id) {
      var b = mk('button', 'start', nm(id) + ' · ' + ITEMS[id].p + ' ⭐'); b.disabled = balance() < ITEMS[id].p;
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
    '.shgift{display:grid;gap:10px}.shgift input{padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit}';
  document.head.appendChild(css);

  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  function preview(id) {
    var it = ITEMS[id], P = window.zhPanda, box = mk('div', 'pv'); if (!P) return box;
    if (it.g === 'wear') { var w = {}; w[it.slot] = id; box.innerHTML = P.svg({ mood: 'happy', wear: w }); }
    else if (it.g === 'food') box.innerHTML = '<svg viewBox="-24 -24 48 48">' + P.food[id] + '</svg>';
    else if (it.g === 'house' || it.g === 'deco') { box.innerHTML = P.scene({ mood: 'happy', house: it.g === 'house' ? id : 'hut', deco: it.g === 'deco' ? [it.id || id] : [] }); box.firstChild.style.cssText = 'width:100%;height:auto;border-radius:12px'; }
    else if (id === 'panda') box.innerHTML = P.svg({ mood: 'party' });
    return box;
  }
  function itemCard(id, wide) {
    var it = ITEMS[id], o = load(), item = it.gives || it.id || id, have = count(item, o), c = mk('div', 'shit' + (wide ? ' wide' : ''));
    if (it.g === 'food' || it.g === 'wear' || it.g === 'house' || it.g === 'deco' || id === 'panda') c.appendChild(preview(id)); else c.appendChild(mk('div', 'ic', it.ic));
    var tx = mk('div', 'tx'); tx.appendChild(mk('b', '', nm(id))); if (it.d) tx.appendChild(mk('small', '', it.d[lang === 'ru' ? 1 : 0]));
    if ((it.g === 'streak' && id !== 'repair') || it.g === 'lessons' || it.g === 'food') tx.appendChild(mk('div', 'have', f(t2('sh_have'), { n: have + (it.max ? ' / ' + it.max : '') })));
    c.appendChild(tx);
    var b = mk('button', 'shbuy'), bal = balance();
    if ((it.g === 'wear' || it.g === 'house' || it.g === 'deco' || id === 'panda') && have) {
      var eq = o.eq || {};
      if (it.g === 'wear') { var on = eq[it.slot] === id; b.textContent = on ? t2('sh_wear_on') : t2('sh_put_on'); b.className = 'shbuy alt'; b.addEventListener('click', function () { var x = load(); x.eq[it.slot] = on ? '' : id; save(x); refresh(); }); }
      else if (it.g === 'house') { var here = (eq.house || 'hut') === id; b.textContent = here ? t2('sh_live') : t2('sh_move'); b.className = 'shbuy alt'; b.disabled = here; b.addEventListener('click', function () { var x = load(); x.eq.house = id; save(x); refresh(); }); }
      else { b.textContent = t2('sh_owned') + ' ✓'; b.disabled = true; }
    } else {
      b.textContent = it.p ? it.p + ' ⭐' : t2('sh_free');
      if (it.max && have >= it.max) { b.textContent = t2('sh_max'); b.disabled = true; }
      else if (bal < it.p) { b.disabled = true; b.textContent = f(t2('sh_need'), { n: it.p - bal }); }
      b.addEventListener('click', function () { buy(id); });
    }
    c.appendChild(b);
    return c;
  }
  function grid(ids) { var g = mk('div', 'shgrid'); ids.forEach(function (id) { g.appendChild(itemCard(id)); }); return g; }
  function home() {
    var y = window.scrollY; el.textContent = '';
    var top = mk('div', 'tcard shbal'); top.append(mk('span', 'tem', '⭐'), mk('div', 'big', balance().toLocaleString()), mk('div', 'bub', t2('sh_earn'))); el.appendChild(top);
    /* streak */
    el.appendChild(mk('h3', 'shh', t2('sh_streak')));
    var sg = mk('div', 'shgrid'); sg.appendChild(itemCard('freeze'));
    var rp = itemCard('repair'), g = repairable(), rb = rp.querySelector('.shbuy');
    var rb2 = rb.cloneNode(true); rb.parentNode.replaceChild(rb2, rb);
    rp.querySelector('small').textContent = g ? f(t2('sh_repair_yes'), { n: g.len }) : t2('sh_repair_no');
    if (!g) { rb2.disabled = true; rb2.textContent = ITEMS.repair.p + ' ⭐'; } else rb2.addEventListener('click', repair);
    sg.appendChild(rp); el.appendChild(sg);
    /* lessons */
    el.appendChild(mk('h3', 'shh', t2('sh_lessons'))); el.appendChild(grid(['hint', 'hint5']));
    /* panda */
    el.appendChild(mk('h3', 'shh', t2('sh_panda')));
    if (count('panda') < 1) { var pg = mk('div', 'shgrid'); pg.appendChild(itemCard('panda', true)); el.appendChild(pg); }
    else {
      el.appendChild(mk('h4', 'shh4', t2('sh_food'))); el.appendChild(grid(['bamboo', 'tangerine', 'baozi', 'mooncake']));
      var hw = mk('h4', 'shh4', t2('sh_wear')); hw.id = 'shWear'; el.appendChild(hw); el.appendChild(grid(['scarf', 'bell', 'straw', 'lion', 'crown', 'glasses', 'shades', 'bow', 'flower', 'jacket']));
      el.appendChild(mk('h4', 'shh4', t2('sh_house'))); el.appendChild(grid(['hut', 'tea', 'pagoda', 'palace']));
      el.appendChild(mk('h4', 'shh4', t2('sh_deco'))); el.appendChild(grid(['lantern', 'grove', 'kite', 'blossom', 'pond']));
    }
    /* gifts */
    el.appendChild(mk('h3', 'shh', t2('sh_gift')));
    var gc = mk('div', 'shit shgift'); gc.appendChild(mk('small', '', t2('sh_gift_d')));
    if (window.zhSignedIn && zhSignedIn()) {
      var inp = document.createElement('input'); inp.type = 'email'; inp.placeholder = t2('sh_gift_ph'); inp.autocomplete = 'off';
      var sb = mk('button', 'shbuy', t2('sh_gift_send')); sb.addEventListener('click', function () { sendGift(inp.value, sb); });
      gc.append(inp, sb);
    } else gc.appendChild(mk('b', '', t2('sh_gift_sign')));
    el.appendChild(gc);
    window.scrollTo(0, y);
  }
  function refresh() { paintBadge(); if (typeof current !== 'undefined' && current === 'shop') home(); try { if (window.zhPanda) zhPanda.paint(false); } catch (e) {} }

  /* menu entry */
  var mb = mk('button', 'lvhead ic-s'); mb.id = 'shBtn';
  mb.innerHTML = '<span class="name"></span><span class="shbadge"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var rv = document.getElementById('rvBtn'); if (rv) rv.parentNode.insertBefore(mb, rv.nextSibling);
  mb.addEventListener('click', function () { show('shop'); });
  function paintBadge() { mb.querySelector('.name').textContent = t2('sh_menu'); mb.querySelector('.shbadge').textContent = '⭐ ' + balance().toLocaleString(); }

  var _showSh = show;
  show = function (v) {
    var on = v === 'shop';
    _showSh(v); el.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('sh'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; window.scrollTo(0, 0); home(); }
    if (!v) paintBadge();
  };
  document.addEventListener('click', function (e) { if (e.target === back && current === 'shop') { e.stopImmediatePropagation(); show(null); window.scrollTo(0, 0); } }, true);

  window.zhShop = {
    ITEMS: ITEMS, name: nm, count: function (i) { return count(i); }, ownedOf: ownedOf, buy: buy, use: use, feed: feed, balance: balance, spent: function () { return spent(load()); },
    state: load, offerHints: offerHints, receive: receive, repairable: repairable, autoFreeze: autoFreeze
  };
  paintBadge();
  setInterval(paintBadge, 15000);
  setTimeout(function () { try { autoFreeze(); } catch (e) {} }, 10000);   /* after a cloud sync could bring in activity from another device */
  setInterval(function () { try { autoFreeze(); } catch (e) {} }, 30 * 60e3);
})();
