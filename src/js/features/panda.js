/* ===== Panda friend 🐼 =====
   Bought in the Store (shop.js). Lives in a little house on the home screen.
   Mood: happy when the learner studied today, sad when today's streak is not reached yet, hungry when not fed,
   asleep at night, celebrating right after a lesson / review / game. Tap it to play, feed it, dress it, decorate its home.
   Food, clothes, houses and decorations come from the Store; what it wears and where it lives is in 'zh-shop' (eq),
   when it is fed until is pd.fu (synced). The last celebration time is only kept on this device ('zh-pd-ch'). */
(function () {
  var K = '#2a2522', WH = '#fffdf8', PK = '#f4a3ad';
  S2('pd_feed', 'Feed', 'Покормить');
  S2('pd_dress', 'Dress up', 'Одеть');
  S2('pd_shop', 'Store', 'Магазин');
  S2('pd_nofood', 'No food left. Buy some in the Store!', 'Еда закончилась. Купите в магазине!');
  S2('pd_full', 'Your panda is full!', 'Панда наелась!');
  S2('pd_adopt', 'Adopt a panda friend', 'Заведите друга-панду');
  S2('pd_adopt_d', 'It lives on your home screen, cheers when you study and gets sad when you skip a day.', 'Панда живёт на главном экране, радуется, когда вы учитесь, и грустит, когда вы пропускаете день.');
  S2('pd_leave_t', 'Leaving already?', 'Уже уходите?');
  S2('pd_leave_d', 'Your panda will miss you… Just a few more questions?', 'Панда будет скучать… Ещё несколько вопросов?');
  S2('pd_stay', 'Keep learning', 'Продолжить');
  S2('pd_go', 'Leave', 'Выйти');
  S2('pd_lost', 'Leave this bite? Your progress in it will be lost.', 'Прогресс в этой части будет потерян.');
  var SAY = {
    happy: [['I’m so happy you studied today! 🎋', 'Я так рад, что ты сегодня позанимался! 🎋'], ['You’re doing great!', 'У тебя отлично получается!'], ['加油! That means “keep going”!', '加油! Это значит «так держать»!'], ['Learning with you is fun!', 'Учиться с тобой весело!']],
    party: [['Yay! Well done! 🎉', 'Ура! Молодец! 🎉'], ['Wow, you’re amazing!', 'Ух ты, ты супер!'], ['Another step forward! 🐾', 'Ещё один шаг вперёд! 🐾']],
    sad: [['I miss you… shall we study a little today?', 'Я скучаю… Позанимаемся сегодня немного?'], ['Your streak is waiting! Just one bite? 🥺', 'Серия ждёт! Хотя бы одну часть? 🥺'], ['I’m a little sad. Let’s learn together?', 'Мне немного грустно. Поучимся вместе?']],
    hungry: [['My tummy is rumbling… 🎋', 'У меня урчит в животе… 🎋'], ['Could I have something to eat, please?', 'Можно мне что-нибудь поесть?']],
    sleep: [['Zzz… 😴', 'Хр-р… 😴']],
    eat: [['Yum! 谢谢! 😋', 'Вкусно! 谢谢! 😋'], ['Delicious, thank you!', 'Очень вкусно, спасибо!']],
    tap: [['Hehe, that tickles!', 'Хи-хи, щекотно!'], ['你好! 👋', '你好! 👋'], ['Let’s learn a new word!', 'Давай выучим новое слово!'], ['Pat pat! 🐼', 'Глажу-глажу! 🐼']]
  };
  function pick(m) { var a = SAY[m] || SAY.happy, x = a[Math.floor(Math.random() * a.length)]; return x[lang === 'ru' ? 1 : 0]; }

  /* ---------- drawing ---------- */
  var FOOD = {
    bamboo: '<g><rect x="-3" y="-20" width="6" height="34" rx="3" fill="#6aa84f"/><path d="M-3 -8h6M-3 4h6" stroke="#3d7a2e" stroke-width="1.4"/><path d="M3 -16q11-6 15-1q-8 5-15 3z" fill="#7cc35a"/></g>',
    baozi: '<g><path d="M-11 4q0-14 11-14q11 0 11 14z" fill="#fbf4e6" stroke="#cdbb9c" stroke-width="1.5"/><path d="M-4 -8q4 3 8 0" stroke="#cdbb9c" stroke-width="1.3" fill="none"/></g>',
    mooncake: '<g><circle r="10" fill="#c98a3c" stroke="#8d5a1f" stroke-width="1.5"/><circle r="5.5" fill="none" stroke="#8d5a1f" stroke-width="1.2"/></g>',
    tangerine: '<g><circle r="9" fill="#f39a1e"/><path d="M0 -9q3-5 7-4q-3 4-7 4z" fill="#5c9e3c"/></g>'
  };
  function eyes(mood) {
    if (mood === 'party') return '<path d="M41.5 50.5Q46 45 50.5 50.5M69.5 50.5Q74 45 78.5 50.5" stroke="' + WH + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
    if (mood === 'sleep') return '<path d="M41.5 48.5Q46 53 50.5 48.5M69.5 48.5Q74 53 78.5 48.5" stroke="' + WH + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    var py = mood === 'sad' || mood === 'hungry' ? 51 : 49.5;
    return '<g class="pdblink"><circle cx="46" cy="49" r="4.6" fill="' + WH + '"/><circle cx="74" cy="49" r="4.6" fill="' + WH + '"/>' +
      '<circle cx="46.8" cy="' + py + '" r="2.7" fill="' + K + '"/><circle cx="73.2" cy="' + py + '" r="2.7" fill="' + K + '"/>' +
      '<circle cx="47.7" cy="' + (py - 1.3) + '" r="1" fill="' + WH + '"/><circle cx="74.1" cy="' + (py - 1.3) + '" r="1" fill="' + WH + '"/></g>';
  }
  function mouth(mood) {
    if (mood === 'party') return '<path d="M53.5 63Q60 74 66.5 63Z" fill="#c94f5c" stroke="' + K + '" stroke-width="1.8" stroke-linejoin="round"/>';
    if (mood === 'sad' || mood === 'hungry') return '<path d="M55 67.5Q60 62.5 65 67.5" stroke="' + K + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    if (mood === 'eat') return '<ellipse class="pdchew" cx="60" cy="65.5" rx="3.6" ry="2.6" fill="#c94f5c"/>';
    if (mood === 'sleep') return '<ellipse cx="60" cy="65" rx="2.2" ry="1.8" fill="' + K + '"/>';
    return '<path d="M55 63Q57.5 66.8 60 63.6Q62.5 66.8 65 63" stroke="' + K + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
  }
  /* o: { mood, wear: {hat, neck, eyes, ear, body}, food } */
  function pandaSvg(o) {
    o = o || {}; var mood = o.mood || 'happy', w = o.wear || {}, jacket = w.body === 'jacket';
    var s = '<svg class="pd pd-' + mood + '" viewBox="0 0 120 124" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    s += '<ellipse cx="60" cy="118" rx="36" ry="5" fill="rgba(0,0,0,.13)"/>';
    s += '<g class="pdbody">';
    /* legs */
    s += '<ellipse cx="41" cy="108" rx="13.5" ry="9.5" fill="' + K + '"/><ellipse cx="79" cy="108" rx="13.5" ry="9.5" fill="' + K + '"/>';
    s += '<ellipse cx="41" cy="110" rx="6" ry="4.2" fill="#5d514b"/><ellipse cx="79" cy="110" rx="6" ry="4.2" fill="#5d514b"/>';
    /* body */
    s += '<ellipse cx="60" cy="86" rx="31" ry="26" fill="' + (jacket ? '#c8322a' : WH) + '" stroke="' + K + '" stroke-width="2.5"/>';
    if (jacket) s += '<path d="M60 62v48" stroke="#f2c04b" stroke-width="2"/><circle cx="60" cy="78" r="2.3" fill="#f2c04b"/><circle cx="60" cy="88" r="2.3" fill="#f2c04b"/><circle cx="60" cy="98" r="2.3" fill="#f2c04b"/>';
    else s += '<ellipse cx="60" cy="91" rx="17" ry="14" fill="#f3ede2"/>';
    /* arms */
    if (mood === 'party') s += '<g class="pdarms"><ellipse cx="29" cy="68" rx="8.5" ry="15" transform="rotate(-42 29 68)" fill="' + K + '"/><ellipse cx="91" cy="68" rx="8.5" ry="15" transform="rotate(42 91 68)" fill="' + K + '"/></g>';
    else if (mood === 'eat') s += '<ellipse cx="33" cy="85" rx="9" ry="15" transform="rotate(25 33 85)" fill="' + K + '"/><ellipse cx="80" cy="76" rx="8.5" ry="14" transform="rotate(-35 80 76)" fill="' + K + '"/>';
    else s += '<ellipse cx="33" cy="85" rx="9" ry="15" transform="rotate(25 33 85)" fill="' + K + '"/><ellipse cx="87" cy="85" rx="9" ry="15" transform="rotate(-25 87 85)" fill="' + K + '"/>';
    if (w.neck === 'scarf') s += '<path d="M31 69Q60 82 89 69L89 77Q60 90 31 77Z" fill="#c8322a"/><path d="M71 80L78 99L67 96Z" fill="#c8322a"/>';
    if (w.neck === 'bell') s += '<path d="M33 71Q60 81 87 71" stroke="#c8322a" stroke-width="4" fill="none"/><circle cx="60" cy="80" r="5" fill="#f2c04b" stroke="#a87b16" stroke-width="1.2"/>';
    s += '</g><g class="pdhead">';
    /* ears + head */
    s += '<circle cx="31" cy="22" r="11.5" fill="' + K + '"/><circle cx="89" cy="22" r="11.5" fill="' + K + '"/><circle cx="31" cy="22" r="5" fill="#4d433e"/><circle cx="89" cy="22" r="5" fill="#4d433e"/>';
    s += '<ellipse cx="60" cy="48" rx="35" ry="31" fill="' + WH + '" stroke="' + K + '" stroke-width="2.5"/>';
    s += '<ellipse cx="45" cy="50" rx="9.5" ry="12" transform="rotate(-25 45 50)" fill="' + K + '"/><ellipse cx="75" cy="50" rx="9.5" ry="12" transform="rotate(25 75 50)" fill="' + K + '"/>';
    s += eyes(mood);
    s += '<ellipse cx="36" cy="60" rx="5.5" ry="3.5" fill="' + PK + '" opacity=".8"/><ellipse cx="84" cy="60" rx="5.5" ry="3.5" fill="' + PK + '" opacity=".8"/>';
    s += '<ellipse cx="60" cy="58.5" rx="4.6" ry="3.3" fill="' + K + '"/>' + mouth(mood);
    if (mood === 'sad') s += '<path class="pdtear" d="M40 60q-3 5 0 7q3-2 0-7z" fill="#7cc0f0"/>';
    if (w.eyes === 'glasses') s += '<g fill="rgba(255,255,255,.18)" stroke="#3a2f2a" stroke-width="2.3"><circle cx="46" cy="49" r="11"/><circle cx="74" cy="49" r="11"/></g><path d="M57 48Q60 45 63 48" stroke="#3a2f2a" stroke-width="2.3" fill="none"/>';
    if (w.eyes === 'shades') s += '<g fill="#2b2b33" stroke="#111" stroke-width="1.5"><rect x="35" y="42" width="22" height="13" rx="5"/><rect x="63" y="42" width="22" height="13" rx="5"/></g><path d="M57 47h6" stroke="#111" stroke-width="2.5"/><path d="M38 45l6 0" stroke="#fff" stroke-width="1.5" opacity=".6"/>';
    if (w.ear === 'bow') s += '<g transform="translate(90 18)"><path d="M0 0L-12-8L-12 8ZM0 0L12-8L12 8Z" fill="#e0457b"/><circle r="3.6" fill="#c2185b"/></g>';
    if (w.ear === 'flower') s += '<g transform="translate(88 17)"><circle cx="0" cy="-6" r="4.5" fill="#f7a8c4"/><circle cx="6" cy="-1" r="4.5" fill="#f7a8c4"/><circle cx="3" cy="6" r="4.5" fill="#f7a8c4"/><circle cx="-4" cy="5" r="4.5" fill="#f7a8c4"/><circle cx="-6" cy="-2" r="4.5" fill="#f7a8c4"/><circle r="3" fill="#f2c04b"/></g>';
    if (w.hat === 'straw') s += '<path d="M20 26L60 1L100 26Q60 33 20 26Z" fill="#d8b46a" stroke="#8a6a2e" stroke-width="2" stroke-linejoin="round"/><path d="M38 19Q60 23 82 19" stroke="#b8322a" stroke-width="3" fill="none"/>';
    if (w.hat === 'lion') s += '<path d="M25 27Q60-8 95 27Z" fill="#d23a2c" stroke="' + K + '" stroke-width="2"/><path d="M25 27Q60 18 95 27" stroke="#f2c04b" stroke-width="4.5" fill="none"/><circle cx="60" cy="7" r="5" fill="#f2c04b"/><circle cx="44" cy="15" r="3" fill="#fff"/><circle cx="76" cy="15" r="3" fill="#fff"/>';
    if (w.hat === 'crown') s += '<path d="M40 22L42 6L51 15L60 3L69 15L78 6L80 22Z" fill="#f2c04b" stroke="#a87b16" stroke-width="1.6" stroke-linejoin="round"/><circle cx="60" cy="15" r="2.5" fill="#c8322a"/>';
    s += '</g>';
    if (mood === 'eat' && FOOD[o.food || 'bamboo']) s += '<g transform="translate(80 62) rotate(-20)">' + FOOD[o.food || 'bamboo'] + '</g>';
    if (mood === 'sleep') s += '<text class="pdz" x="92" y="18" font-size="14" font-weight="700" fill="#8d8aa8">z</text><text class="pdz z2" x="101" y="8" font-size="10" font-weight="700" fill="#8d8aa8">z</text>';
    if (mood === 'party') s += '<path class="pdheart" d="M14 30c-4-4-10 1-4 6l4 4 4-4c6-5 0-10-4-6z" fill="#e8546a"/><path class="pdheart h2" d="M104 36c-3-3-8 1-3 5l3 3 3-3c5-4 0-8-3-5z" fill="#e8546a"/>';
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
  function sceneSvg(st) {
    var night = st.mood === 'sleep', w = st.wear || {};
    var s = '<svg class="pdscene" viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">';
    s += '<defs><linearGradient id="pdsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (night ? '#2d3352' : '#fbe7cc') + '"/><stop offset="1" stop-color="' + (night ? '#4c5277' : '#f6eedf') + '"/></linearGradient></defs>';
    s += '<rect width="360" height="200" fill="url(#pdsky)"/>';
    s += night ? '<circle cx="300" cy="34" r="14" fill="#f6efc8"/><circle cx="294" cy="30" r="13" fill="#2d3352"/><g fill="#fff"><circle cx="60" cy="24" r="1.4"/><circle cx="120" cy="40" r="1"/><circle cx="210" cy="18" r="1.3"/><circle cx="250" cy="50" r="1"/></g>'
      : '<circle cx="300" cy="36" r="16" fill="#f7c66b" opacity=".9"/>';
    s += '<path d="M0 150Q60 118 120 140T240 132T360 140V200H0Z" fill="' + (night ? '#3d5a4a' : '#d5e6bd') + '"/><path d="M0 168Q90 156 180 166T360 162V200H0Z" fill="' + (night ? '#33503f' : '#c3dba6') + '"/>';
    var dd = st.deco || [];
    dd.forEach(function (d) { if (d !== 'pond' && d !== 'lantern' && DECO[d]) s += DECO[d]; });
    s += HOUSE[st.house] || HOUSE.hut;
    if (dd.indexOf('lantern') >= 0) s += DECO.lantern;
    if (dd.indexOf('pond') >= 0) s += DECO.pond;
    s += '<svg x="62" y="66" width="128" height="132" viewBox="0 0 120 124" class="pdtap pd pd-' + st.mood + '">' + pandaSvg({ mood: st.mood, wear: w, food: st.food }).replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</svg>';
    return s + '</svg>';
  }

  /* ---------- state ---------- */
  function S() { return window.zhShop ? zhShop.state() : { eq: {}, pd: {} }; }
  function owned() { return !!(window.zhShop && zhShop.count('panda') > 0); }
  function wearing() { var e = S().eq || {}; return { hat: e.hat || '', neck: e.neck || '', eyes: e.eyes || '', ear: e.ear || '', body: e.body || '' }; }
  function decos() { return window.zhShop ? zhShop.ownedOf('deco') : []; }
  function cheered() { var t = +localStorage.getItem('zh-pd-ch') || 0; return Date.now() - t < 10 * 60e3; }
  function hungry() { var pd = S().pd || {}; return (pd.fu || 0) < Date.now(); }
  function studied() { try { return window.__zh.streakNow().reached; } catch (e) { return false; } }
  function moodNow() {
    var h = new Date().getHours();
    if (cheered()) return 'party';
    if (h >= 23 || h < 6) return 'sleep';
    if (hungry()) return 'hungry';
    return studied() ? 'happy' : 'sad';
  }
  var tempMood = null, tempUntil = 0, tempFood = null;

  /* ---------- the home card ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.pdcard{position:relative;margin:0 0 14px;padding:0!important;border-radius:24px;overflow:hidden;border:1px solid var(--line);background:var(--surface);box-shadow:0 14px 28px -20px rgba(43,32,28,.45)}' +
    '.pdcard .pdscene{display:block;width:100%;height:auto;aspect-ratio:360/200}.pdcard .pdtap{cursor:pointer}' +
    '.pdbub{position:absolute;left:12px;top:12px;max-width:56%;padding:9px 12px;border-radius:16px;border-bottom-left-radius:4px;background:#fff;color:#2b201c;font-size:14px;line-height:1.35;box-shadow:0 6px 16px -8px rgba(0,0,0,.35);animation:pdpop .35s cubic-bezier(.3,1.6,.5,1)}' +
    '.pdrow{display:flex;gap:8px;padding:10px 12px 12px;flex-wrap:wrap}.pdrow button{flex:1;min-width:0;padding:10px 6px;font:inherit;font-size:14px;font-weight:600;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;white-space:nowrap}' +
    '.pdmeter{display:flex;align-items:center;gap:8px;padding:0 14px;font-size:12px;color:var(--muted)}.pdmeter i{flex:1;height:7px;border-radius:4px;background:var(--line);overflow:hidden}.pdmeter i b{display:block;height:100%;background:#6aa84f;border-radius:4px}' +
    '.pdteaser{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:12px 14px;border-radius:22px;border:1px dashed var(--seal);background:var(--surface);cursor:pointer;width:100%;font:inherit;color:var(--ink);text-align:left}.pdteaser svg{width:64px;height:66px;flex:none}.pdteaser b{display:block;font-size:16px}.pdteaser small{color:var(--muted);font-size:13px;line-height:1.35}' +
    '.pd .pdbody,.pd .pdhead{transform-box:fill-box;transform-origin:50% 100%}.pd-happy .pdhead{animation:pdnod 3.2s ease-in-out infinite}.pd-happy .pdbody,.pd-hungry .pdbody{animation:pdbreath 3.2s ease-in-out infinite}' +
    '.pd-party{animation:pdjump .7s ease-in-out infinite}.pd-sad .pdhead{animation:pdsad 4s ease-in-out infinite}.pd-sleep .pdbody,.pd-sleep .pdhead{animation:pdbreath 4.5s ease-in-out infinite}' +
    '.pdblink{transform-box:fill-box;transform-origin:50% 50%;animation:pdblink 4.6s infinite}.pdchew{transform-box:fill-box;transform-origin:50% 50%;animation:pdchew .45s ease-in-out infinite}' +
    '.pdtear{animation:pdtear 2.4s ease-in infinite}.pdz{animation:pdz 2.4s ease-in-out infinite}.pdz.z2{animation-delay:1.2s}.pdheart{transform-box:fill-box;transform-origin:50% 50%;animation:pdheart 1.4s ease-in-out infinite}.pdheart.h2{animation-delay:.7s}' +
    '.pdsway{transform-box:fill-box;transform-origin:50% 0;animation:pdsway 3.5s ease-in-out infinite}.pdkite{animation:pdkite 4s ease-in-out infinite}.pdwiggle{animation:pdwiggle .6s ease-in-out}' +
    '@keyframes pdnod{0%,100%{transform:rotate(0)}50%{transform:rotate(-3deg)}}@keyframes pdbreath{0%,100%{transform:scale(1)}50%{transform:scale(1.025,.975)}}@keyframes pdjump{0%,100%{transform:translateY(0)}45%{transform:translateY(-9px)}}' +
    '@keyframes pdsad{0%,100%{transform:rotate(2deg) translateY(1px)}50%{transform:rotate(-2deg) translateY(2px)}}@keyframes pdblink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes pdchew{50%{transform:scaleY(.4)}}' +
    '@keyframes pdtear{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(10px)}}@keyframes pdz{0%{opacity:0;transform:translate(0,4px)}50%{opacity:1}100%{opacity:0;transform:translate(4px,-6px)}}' +
    '@keyframes pdheart{0%,100%{transform:scale(.8);opacity:.7}50%{transform:scale(1.15);opacity:1}}@keyframes pdsway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes pdkite{0%,100%{transform:translate(0,0)}50%{transform:translate(6px,-5px)}}' +
    '@keyframes pdwiggle{0%,100%{transform:rotate(0)}25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}@keyframes pdpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}' +
    '.pdsheet{position:fixed;inset:0;z-index:9800;background:rgba(20,14,10,.45);display:flex;align-items:flex-end;justify-content:center}.pdsheet .in{width:100%;max-width:520px;background:var(--bg);border-radius:24px 24px 0 0;padding:18px 18px calc(env(safe-area-inset-bottom,0px) + 18px);text-align:center;animation:pdup .25s ease-out}' +
    '.pdsheet svg.pd{width:120px;height:124px}.pdsheet h3{margin:6px 0}.pdsheet p{color:var(--muted);margin:0 0 14px}.pdsheet .btns{display:grid;gap:10px}.pdsheet .ghost{background:transparent!important;color:var(--ink)!important;border:1px solid var(--line)!important;box-shadow:none!important}' +
    '.pdfoods{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:12px}.pdfoods button{padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--surface);font:inherit;color:var(--ink);cursor:pointer}.pdfoods button:disabled{opacity:.45}.pdfoods svg{width:44px;height:44px;display:block;margin:0 auto 4px}' +
    '@keyframes pdup{from{transform:translateY(40px);opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.pd *,.pd,.pdsway,.pdkite{animation:none!important}}';
  document.head.appendChild(css);

  var card = mk('div', 'pdcard'), teaser = mk('button', 'pdteaser'), bubT = null;
  function place(el) { var m = document.getElementById('menu'), g = m && m.querySelector('.greet'); if (g && el.parentNode !== m) g.parentNode.insertBefore(el, g.nextSibling); }
  function paint(say) {
    var m = document.getElementById('menu'); if (!m) return;
    if (!owned()) {
      if (card.parentNode) card.remove();
      teaser.innerHTML = pandaSvg({ mood: 'happy' }) + '<div><b></b><small></small></div>';
      teaser.querySelector('b').textContent = '🐼 ' + t2('pd_adopt') + ' · 500 ⭐'; teaser.querySelector('small').textContent = t2('pd_adopt_d');
      place(teaser); return;
    }
    if (teaser.parentNode) teaser.remove();
    var mood = tempMood && Date.now() < tempUntil ? tempMood : moodNow();
    card.textContent = '';
    var box = mk('div'); box.innerHTML = sceneSvg({ mood: mood, wear: wearing(), house: (S().eq || {}).house || 'hut', deco: decos(), food: tempFood });
    card.appendChild(box.firstChild);
    var pd = S().pd || {}, full = Math.max(0, Math.min(100, Math.round(100 * ((pd.fu || 0) - Date.now()) / (24 * 3600e3))));
    var mt = mk('div', 'pdmeter'); mt.append(mk('span', '', '🎋'), mk('i'), mk('span', '', full + '%')); mt.querySelector('i').appendChild(mk('b')); mt.querySelector('i b').style.width = full + '%'; card.appendChild(mt);
    var row = mk('div', 'pdrow'), fb = mk('button', '', '🍽 ' + t2('pd_feed')), db = mk('button', '', '👕 ' + t2('pd_dress')), sb = mk('button', '', '🏪 ' + t2('pd_shop'));
    fb.addEventListener('click', feedSheet); db.addEventListener('click', function () { show('shop'); setTimeout(function () { var x = document.getElementById('shWear'); if (x) x.scrollIntoView({ block: 'start' }); }, 80); });
    sb.addEventListener('click', function () { show('shop'); });
    row.append(fb, db, sb); card.appendChild(row);
    var tap = card.querySelector('.pdtap'); if (tap) tap.addEventListener('click', function () { var p = card.querySelector('.pdtap .pdhead, .pdtap'); bubble(pick(mood === 'sleep' ? 'tap' : 'tap')); card.querySelector('.pdtap').classList.add('pdwiggle'); });
    if (say !== false) bubble(say || pick(mood));
    place(card);
  }
  function bubble(text) {
    var old = card.querySelector('.pdbub'); if (old) old.remove();
    var b = mk('div', 'pdbub', text); card.appendChild(b); clearTimeout(bubT); bubT = setTimeout(function () { b.remove(); }, 6000);
  }
  teaser.addEventListener('click', function () { show('shop'); });

  /* feeding */
  function feedSheet() {
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'); sh.appendChild(inn);
    sh.addEventListener('click', function (e) { if (e.target === sh) sh.remove(); });
    inn.appendChild(mk('h3', '', '🍽 ' + t2('pd_feed')));
    var g = mk('div', 'pdfoods'), any = false;
    ['bamboo', 'baozi', 'tangerine', 'mooncake'].forEach(function (id) {
      var n = zhShop.count(id), b = mk('button'); b.innerHTML = '<svg viewBox="-22 -22 44 44">' + FOOD[id] + '</svg>';
      b.appendChild(mk('div', '', zhShop.name(id) + ' × ' + n)); b.disabled = !n; if (n) any = true;
      b.addEventListener('click', function () { sh.remove(); feed(id); }); g.appendChild(b);
    });
    inn.appendChild(g);
    if (!any) inn.appendChild(mk('p', '', t2('pd_nofood')));
    var go = mk('button', 'start', '🏪 ' + t2('pd_shop')); go.addEventListener('click', function () { sh.remove(); show('shop'); });
    var x = mk('button', 'start ghost', '×'); x.addEventListener('click', function () { sh.remove(); });
    var btns = mk('div', 'btns'); btns.append(go, x); inn.appendChild(btns);
    document.body.appendChild(sh);
  }
  function feed(id) {
    var pd = S().pd || {};
    if ((pd.fu || 0) - Date.now() > 40 * 3600e3) { say2(t2('pd_full')); return; }
    if (!zhShop.feed(id)) return;
    tempMood = 'eat'; tempFood = id; tempUntil = Date.now() + 3500; paint(pick('eat'));
    setTimeout(function () { tempMood = null; tempFood = null; paint(false); }, 3600);
  }

  /* leaving a lesson: the panda asks you to stay */
  function askLeave(onLeave) {
    if (!owned()) { if (confirm(t2('pd_lost'))) onLeave(); return; }
    var sh = mk('div', 'pdsheet'), inn = mk('div', 'in'), box = mk('div'); box.innerHTML = pandaSvg({ mood: 'sad', wear: wearing() });
    inn.append(box.firstChild, mk('h3', '', t2('pd_leave_t')), mk('p', '', t2('pd_leave_d') + ' ' + t2('pd_lost')));
    var stay = mk('button', 'start', t2('pd_stay')), go = mk('button', 'start ghost', t2('pd_go'));
    stay.addEventListener('click', function () { sh.remove(); }); go.addEventListener('click', function () { sh.remove(); onLeave(); });
    var btns = mk('div', 'btns'); btns.append(stay, go); inn.appendChild(btns); sh.appendChild(inn); document.body.appendChild(sh);
  }

  window.zhPanda = {
    svg: pandaSvg, scene: sceneSvg, food: FOOD, owned: owned, wearing: wearing, askLeave: askLeave, paint: paint,
    /* after a lesson, review or game: the panda celebrates */
    cheer: function () { try { localStorage.setItem('zh-pd-ch', String(Date.now())); } catch (e) {} },
    /* a small celebrating panda (for the end of a bite) */
    mini: function () { if (!owned()) return null; var d = mk('div'); d.innerHTML = pandaSvg({ mood: 'party', wear: wearing() }); var s = d.firstChild; s.style.cssText = 'width:110px;height:114px;display:block;margin:0 auto'; return s; }
  };
  var _showPd = show;
  show = function (v) { _showPd(v); if (!v) setTimeout(function () { paint(); }, 0); };
  setInterval(function () { if (typeof current !== 'undefined' && !current && !document.hidden) paint(false); }, 60000);
  setTimeout(function () { paint(); }, 300);
})();
