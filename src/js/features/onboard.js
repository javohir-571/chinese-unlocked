/* ===== First visit: an animated welcome, a few questions one by one, then a short guide to the app =====
   Only for a new learner (no saved name + level). The old welcome form (#welcome) stays underneath and does the real
   work: at the end this fills its name box and presses its level / "start from zero" / "take a test" buttons, so saving
   the profile, passed levels and the placement test behave exactly as before. "Edit profile" still shows the old form.
   Answers are kept in the profile as ob = { why, src, mins } (also sent to the admin list inside users.stats.ob);
   "mins" sets the daily goal size. After the first entry a guide (spotlight + tips) walks through the main places;
   it can be replayed from Settings ("App guide"). zh-guide: '1' = to show, '2' = seen. */
(function () {
  var T = {
    ob_hi: ['Welcome to', 'Добро пожаловать в'],
    ob_app: ['Chinese Unlocked', 'Chinese Unlocked'],
    ob_tag: ['Learn Chinese step by step: short lessons, games and your own panda friend.', 'Учите китайский шаг за шагом: короткие уроки, игры и ваш собственный друг-панда.'],
    ob_go: ['Let’s start', 'Начнём'],
    ob_have: ['I already have an account', 'У меня уже есть аккаунт'],
    ob_say: ['你好!', '你好!'],
    ob_name_q: ['What’s your name?', 'Как вас зовут?'],
    ob_name_d: ['We will use it to cheer you on.', 'Так мы будем к вам обращаться.'],
    ob_name_ph: ['Your name', 'Ваше имя'],
    ob_next: ['Continue', 'Продолжить'],
    ob_why_q: ['Nice to meet you, %n%! 👋 Why do you want to learn Chinese?', 'Приятно познакомиться, %n%! 👋 Зачем вам китайский?'],
    ob_src_q: ['%n%, how did you hear about us?', '%n%, как вы о нас узнали?'],
    ob_min_q: ['How much time can you give each day, %n%?', 'Сколько времени в день вы готовы уделять, %n%?'],
    ob_min_d: ['You can change it later.', 'Это можно поменять позже.'],
    ob_lv_q: ['Last question, %n%! How much Chinese do you know?', 'Последний вопрос, %n%! Насколько вы знаете китайский?'],
    ob_zero: ['🌱 I’m new: start from zero', '🌱 Я новичок: начать с нуля'],
    ob_some: ['I already know some Chinese:', 'Я уже немного знаю китайский:'],
    ob_test: ['🧭 I don’t know my level: take a quick test', '🧭 Не знаю свой уровень: пройти быстрый тест'],
    ob_back: ['Back', 'Назад'],
    gd_skip: ['Skip', 'Пропустить'], gd_next: ['Next', 'Далее'], gd_done: ['Start my first lesson', 'Начать первый урок'], gd_ok: ['Got it', 'Понятно'],
    gd_set: ['App guide', 'Гид по приложению'], gd_set_d: ['Show the tips again', 'Показать подсказки снова'],
    gd1t: ['Welcome, %n%! 🎉', 'Добро пожаловать, %n%! 🎉'], gd1: ['Here is a quick tour of the app. It takes one minute.', 'Небольшая экскурсия по приложению. Это займёт минуту.'],
    gd2t: ['▶ Your next step', '▶ Ваш следующий шаг'], gd2: ['Your next step, every day. Tap it and the app takes you straight to your next lesson or grammar step.', 'Ваш следующий шаг каждый день. Нажмите — и приложение откроет следующий урок или тему грамматики.'],
    gd3t: ['Levels', 'Уровни'], gd3: ['HSK 1 to HSK 6. Each level has a Lessons path (lessons and grammar in the right order), Vocabulary with all its words, and a Final exam. Pass the exam with 80% to open the next level.', 'От HSK 1 до HSK 6. В каждом уровне есть путь уроков (уроки и грамматика в нужном порядке), Словарь со всеми словами и Итоговый экзамен. Сдайте экзамен на 80%, чтобы открыть следующий уровень.'],
    gd4t: ['How to study 📚', 'Как заниматься 📚'], gd4: ['Lessons come in short bites of 2–3 minutes: new words, listening, building sentences and writing characters. Finish a step to unlock the next one. Stuck? Tap 💡 for a hint.', 'Уроки разбиты на короткие части по 2–3 минуты: новые слова, аудирование, составление предложений и письмо иероглифов. Пройдите шаг, чтобы открыть следующий. Застряли? Нажмите 💡 для подсказки.'],
    gd5t: ['Review & practice', 'Повторение и практика'], gd5: ['Repeat the words you have learned so you don’t forget them. Smart review picks the right words for today, and games make it fun.', 'Повторяйте выученные слова, чтобы не забывать их. Умное повторение само подбирает слова на сегодня, а игры делают это весело.'],
    gd6t: ['Daily goal & streak 🔥', 'Цель дня и серия 🔥'], gd6: ['Study a little every day to keep your streak. Reaching goals earns ⭐ stars.', 'Занимайтесь понемногу каждый день, чтобы не прерывать серию. За выполненные цели вы получаете ⭐ звёзды.'],
    gd7t: ['Store & panda 🐼', 'Магазин и панда 🐼'], gd7: ['Spend your stars on hints, streak freezes and your own panda friend. Feed it and dress it up!', 'Тратьте звёзды на подсказки, заморозку серии и собственного друга-панду. Кормите и наряжайте её!'],
    gd8t: ['Profile: save your progress', 'Профиль: сохраните прогресс'], gd8: ['Sign in with Google in your Profile to keep your progress safe and continue on any device.', 'Войдите через Google в Профиле, чтобы прогресс сохранился и был доступен на любом устройстве.'],
    gd9t: ['Menu & Feedback', 'Меню и обратная связь'], gd9: ['The menu has Notes, Friends, Achievements and more. Found a problem or have an idea? Send it through Feedback: the owner of the app reads every message.', 'В меню есть Заметки, Друзья, Достижения и многое другое. Нашли ошибку или есть идея? Напишите через «Обратную связь» — владелец приложения читает каждое сообщение.'],
    gd10t: ['Settings & Instagram', 'Настройки и Instagram'], gd10: ['Dark mode, language and notifications are here. Follow us on Instagram @chinese_unlocked (in Settings) for tips and news.', 'Здесь тёмная тема, язык и уведомления. Подписывайтесь на наш Instagram @chinese_unlocked (в Настройках): советы и новости.'],
    gd11t: ['You’re all set, %n%!', 'Всё готово, %n%!'], gd11: ['加油 (jiāyóu): you can do it! You can see this guide again in Settings.', '加油 (jiāyóu) — у вас всё получится! Этот гид можно открыть снова в Настройках.']
  };
  Object.keys(T).forEach(function (k) { S2(k, T[k][0], T[k][1]); });
  var WHY = [['travel', '✈️', 'Travel', 'Путешествия'], ['career', '💼', 'Career & business', 'Карьера и бизнес'], ['study', '🎓', 'Studying abroad', 'Учёба за границей'],
    ['culture', '🎬', 'Culture, films & music', 'Культура, фильмы и музыка'], ['family', '👨‍👩‍👧', 'Family & friends', 'Семья и друзья'], ['fun', '🧠', 'For fun / brain training', 'Для себя / тренировка мозга'], ['other', '✨', 'Other', 'Другое']];
  var SRC = [['ig', '📸', 'Instagram', 'Instagram'], ['friend', '👥', 'A friend told me', 'Посоветовал друг'], ['search', '🔎', 'Google / search', 'Google / поиск'], ['video', '▶️', 'YouTube / TikTok', 'YouTube / TikTok'], ['other', '✨', 'Other', 'Другое']];
  var MIN = [['easy', '🌱', '5 min a day · Easy', '5 мин в день · Легко'], ['normal', '🌿', '10 min a day · Normal', '10 мин в день · Обычно'], ['hard', '🔥', '15+ min a day · Serious', '15+ мин в день · Серьёзно']];
  function lab(list, k) { for (var i = 0; i < list.length; i++) if (list[i][0] === k) return list[i][lang === 'ru' ? 3 : 2]; return k || ''; }
  /* for the admin panel */
  window.zhOnbText = function (o) {
    if (!o) return null;
    return { why: o.why ? lab(WHY, o.why) : '', src: o.src ? lab(SRC, o.src) : '', mins: o.mins ? lab(MIN, o.mins) : '' };
  };

  var css = document.createElement('style');
  css.textContent =
    '#welcome.obon>:not(.ob),#welcome:not(.obon)>.ob{display:none!important}' +   /* the second part: “Edit details” after the questions shows only the form */
    '.ob{position:relative;min-height:calc(100vh - 120px);min-height:calc(100dvh - 120px);display:flex;flex-direction:column;max-width:480px;margin:0 auto}' +
    '.obfl{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:0}' +
    '.obfl span{position:absolute;bottom:-60px;font-weight:900;color:var(--seal,#B3282D);opacity:.13;animation:obfloat linear infinite}' +
    '@keyframes obfloat{from{transform:translateY(0) rotate(-8deg)}to{transform:translateY(-120vh) rotate(12deg)}}' +
    '.obin{position:relative;z-index:1;flex:1;display:flex;flex-direction:column;animation:obslide .38s cubic-bezier(.2,.9,.3,1) both}' +
    '@keyframes obslide{from{opacity:0;transform:translateX(36px)}to{opacity:1;transform:none}}' +
    '.obw{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10px 4px 20px}' +
    '.obpd{position:relative;width:170px;height:170px;animation:obpop .7s cubic-bezier(.2,1.6,.4,1) .1s both}.obpd svg{width:100%;height:100%;animation:obbob 2.6s ease-in-out 1s infinite}' +
    '.obsay{position:absolute;top:-6px;right:-46px;padding:6px 12px;border-radius:14px 14px 14px 4px;background:var(--surface);border:2px solid var(--line);font-weight:900;font-size:20px;animation:obpop .5s cubic-bezier(.2,1.6,.4,1) .9s both}' +
    '@keyframes obpop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}' +
    '@keyframes obbob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(-3deg)}}' +
    '.obhi{margin:18px 0 0;font-size:17px;color:var(--muted);animation:obup .5s ease .5s both}' +
    '.obapp{margin:2px 0 8px;font-size:clamp(32px,9vw,44px);font-weight:900;line-height:1.05;background:linear-gradient(90deg,#B3282D,#E5622B,#D8A12C);-webkit-background-clip:text;background-clip:text;color:transparent;animation:obup .6s ease .7s both}' +
    '.obtag{max-width:330px;margin:0 auto;font-size:16px;line-height:1.45;color:var(--ink);opacity:.85;animation:obup .6s ease .95s both}' +
    '@keyframes obup{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
    '.obbtns{display:flex;flex-direction:column;gap:10px;padding:8px 0 16px;animation:obup .6s ease 1.2s both}' +
    '.obbtns .start{margin:0}.oblink{background:none;border:0;font:inherit;font-size:15px;font-weight:700;color:var(--muted);text-decoration:underline;cursor:pointer;padding:8px}' +
    '.obtop{display:flex;align-items:center;gap:12px;margin:4px 0 18px}' +
    '.obbk{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--surface);font-size:20px;cursor:pointer;color:var(--ink)}' +
    '.obbar{flex:1;height:10px;border-radius:9px;background:color-mix(in srgb,var(--ink) 10%,transparent);overflow:hidden}.obbar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#E5622B,#B3282D);transition:width .4s}' +
    '.obq{display:flex;gap:12px;align-items:flex-start;margin:0 0 16px}.obq .pd{flex:none;width:64px;height:64px}.obq .pd svg{width:100%;height:100%}' +
    '.obq .b{position:relative;flex:1;padding:12px 14px;border-radius:4px 18px 18px 18px;background:var(--surface);border:1.5px solid var(--line);font-size:18px;font-weight:800;line-height:1.3}' +
    '.obd{margin:-6px 0 14px 76px;font-size:14px;color:var(--muted)}' +
    '.obopts{display:flex;flex-direction:column;gap:9px}' +
    '.obopt{display:flex;align-items:center;gap:12px;width:100%;padding:13px 16px;font:inherit;font-size:16px;font-weight:700;color:var(--ink);text-align:left;background:var(--surface);border:2px solid var(--line);border-radius:16px;cursor:pointer;box-shadow:0 3px 0 var(--line);transition:transform .08s}' +
    '.obopt:active{transform:translateY(2px);box-shadow:0 1px 0 var(--line)}.obopt .e{font-size:22px;width:28px;text-align:center}' +
    '.obopt.sel{border-color:var(--seal,#B3282D);background:color-mix(in srgb,var(--seal,#B3282D) 9%,var(--surface));box-shadow:0 3px 0 var(--seal,#B3282D)}' +
    '.obopt.big{padding:16px;font-size:17px}' +
    '.oblvs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 6px}.oblvs .obopt{justify-content:center;padding:12px 6px}' +
    '.obsub{margin:14px 0 6px;font-size:14px;font-weight:700;color:var(--muted)}' +
    '.obname{font-size:18px!important;padding:14px 16px!important}' +
    '.obfoot{margin-top:auto;padding:18px 0 14px}.obfoot .start{margin:0}' +
    /* guide */
    '.gdov{position:fixed;inset:0;z-index:9500}' +
    '.gdspot{position:fixed;border-radius:16px;pointer-events:none}' +
    '.gdsh{position:fixed;inset:0;width:100%;height:100%}.gdsh path{fill:rgba(12,10,8,.7);fill-rule:evenodd}' +
    '.gdspot.none{display:none}' +
    '.gdspot:after{content:"";position:absolute;inset:-5px;border-radius:20px;border:3px solid #FFD45C;animation:gdpulse 1.6s ease-in-out infinite}.gdspot.none:after{display:none}' +
    '@keyframes gdpulse{0%,100%{opacity:1}50%{opacity:.35}}' +
    '.gdtip{position:fixed;left:50%;width:min(360px,calc(100vw - 28px));transform:translateX(-50%);padding:16px 16px 14px;border-radius:20px;background:var(--surface);color:var(--ink);box-shadow:0 18px 40px -10px rgba(0,0,0,.5);animation:gdin .3s ease both}' +
    '@keyframes gdin{from{opacity:0}to{opacity:1}}' +
    '.gdtip .h{display:flex;align-items:center;gap:10px;margin-bottom:6px}.gdtip .h svg{width:46px;height:46px;flex:none}.gdtip b{font-size:18px;line-height:1.2}' +
    '.gdtip p{margin:0 0 12px;font-size:15px;line-height:1.45}' +
    '.gdtip .r{display:flex;align-items:center;gap:10px}.gdtip .n{font-size:13px;color:var(--muted);font-weight:700}' +
    '.gdtip .sk{margin-left:auto;background:none;border:0;font:inherit;font-weight:700;color:var(--muted);cursor:pointer;padding:8px}' +
    '.gdtip .nx{width:auto;margin:0;padding:10px 18px}' +
    '@media (prefers-reduced-motion:reduce){.obfl,.obpd,.obpd svg,.obsay,.obhi,.obapp,.obtag,.obbtns,.obin{animation:none!important}}';
  document.head.appendChild(css);

  function panda(mood) { try { return window.zhPanda ? zhPanda.svg({ mood: mood || 'joy' }) : ''; } catch (e) { return ''; } }
  function nmT(k) { return t2(k).replace('%n%', st.name || ''); }
  var wel = document.getElementById('welcome'), box = null, st = { i: 0, name: '' }, fl = null;
  var STEPS = 5;   /* name, why, source, time, level */

  function start() {
    if (!wel) return;
    wel.classList.add('obon');
    if (!box) { box = mk('div', 'ob'); wel.appendChild(box); }
    if (!fl) {
      fl = mk('div', 'obfl');
      '你好学中文爱汉字我们朋友谢谢加油龙熊猫'.split('').forEach(function (c, i) {
        var s = mk('span', '', c); s.style.left = (Math.random() * 94) + '%'; s.style.fontSize = (22 + Math.random() * 34) + 'px';
        s.style.animationDuration = (11 + Math.random() * 10) + 's'; s.style.animationDelay = (-Math.random() * 18) + 's'; fl.appendChild(s);
      });
      box.appendChild(fl);
    }
    st.name = st.name || ((document.getElementById('nm') || {}).value || '').trim();
    draw();
  }
  function stop() { if (wel) wel.classList.remove('obon'); }
  var _swOb = showWelcome;
  showWelcome = function (p) {
    _swOb(p);
    if (p && p.name && p.level) stop(); else { st.i = 0; start(); }
  };

  function frame(withTop) {
    [].slice.call(box.children).forEach(function (c) { if (c !== fl) c.remove(); });
    var inn = mk('div', 'obin'); box.appendChild(inn);
    if (withTop) {
      var top = mk('div', 'obtop'), bk = mk('button', 'obbk', '‹'), bar = mk('div', 'obbar'), fi = mk('i');
      bk.type = 'button'; bk.setAttribute('aria-label', t2('ob_back'));
      bk.addEventListener('click', function () { st.i = Math.max(0, st.i - 1); draw(); });
      fi.style.width = Math.round(100 * st.i / STEPS) + '%'; bar.appendChild(fi); top.append(bk, bar); inn.appendChild(top);
      setTimeout(function () { fi.style.width = Math.round(100 * st.i / STEPS) + '%'; }, 30);
    }
    window.scrollTo(0, 0);
    return inn;
  }
  function ask(inn, text, sub) {
    var q = mk('div', 'obq'), pd = mk('div', 'pd'); pd.innerHTML = panda('joy');
    q.append(pd, mk('div', 'b', text)); inn.appendChild(q);
    if (sub) inn.appendChild(mk('p', 'obd', sub));
  }
  function options(inn, list, cur, pick) {
    var o = mk('div', 'obopts');
    list.forEach(function (x) {
      var b = mk('button', 'obopt' + (cur === x[0] ? ' sel' : '')); b.type = 'button';
      b.append(mk('span', 'e', x[1]), mk('span', '', x[lang === 'ru' ? 3 : 2]));
      b.addEventListener('click', function () {
        [].forEach.call(o.children, function (c) { c.classList.remove('sel'); }); b.classList.add('sel');
        setTimeout(function () { pick(x[0]); }, 260);
      });
      o.appendChild(b);
    });
    inn.appendChild(o);
  }
  function draw() {
    if (st.i === 0) {
      var inn = frame(false), w = mk('div', 'obw'), pd = mk('div', 'obpd');
      pd.innerHTML = panda('party'); pd.appendChild(mk('span', 'obsay', t2('ob_say')));
      w.append(pd, mk('p', 'obhi', t2('ob_hi')), mk('h1', 'obapp', t2('ob_app')), mk('p', 'obtag', t2('ob_tag')));
      var bt = mk('div', 'obbtns'), go = mk('button', 'start', t2('ob_go')), hv = mk('button', 'oblink', t2('ob_have'));
      go.addEventListener('click', function () { st.i = 1; draw(); });
      hv.addEventListener('click', function () { if (window.__zhSignIn) __zhSignIn(); });
      bt.append(go, hv);
      var ia = window.zhInApp && zhInApp.row(); if (ia) bt.insertBefore(ia, hv);   /* opened inside Instagram etc. */
      function hideHv() { hv.hidden = !window.__zhSignIn || !!(window.__zhUser && __zhUser()); }   /* only while signed out */
      hideHv(); setTimeout(hideHv, 300); setTimeout(hideHv, 2500);
      inn.append(w, bt);
      return;
    }
    var inn2 = frame(true);
    if (st.i === 1) {
      ask(inn2, t2('ob_name_q'), t2('ob_name_d'));
      var inp = mk('input', 'input obname'); inp.type = 'text'; inp.maxLength = 30; inp.autocomplete = 'given-name'; inp.placeholder = t2('ob_name_ph'); inp.value = st.name || '';
      var foot = mk('div', 'obfoot'), nx = mk('button', 'start', t2('ob_next'));
      function okName() { nx.disabled = !inp.value.trim(); }
      function go1() { if (!inp.value.trim()) return; st.name = inp.value.trim().slice(0, 30); st.i = 2; draw(); }
      inp.addEventListener('input', okName); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go1(); });
      nx.addEventListener('click', go1); okName();
      foot.appendChild(nx); inn2.append(inp, foot);
      setTimeout(function () { try { inp.focus(); } catch (e) {} }, 350);
    } else if (st.i === 2) {
      ask(inn2, nmT('ob_why_q'));
      options(inn2, WHY, st.why, function (k) { st.why = k; st.i = 3; draw(); });
    } else if (st.i === 3) {
      ask(inn2, nmT('ob_src_q'));
      options(inn2, SRC, st.src, function (k) { st.src = k; st.i = 4; draw(); });
    } else if (st.i === 4) {
      ask(inn2, nmT('ob_min_q'), t2('ob_min_d'));
      options(inn2, MIN, st.mins, function (k) { st.mins = k; st.i = 5; draw(); });
    } else {
      ask(inn2, nmT('ob_lv_q'));
      var o = mk('div', 'obopts'), z = mk('button', 'obopt big', t2('ob_zero')); z.type = 'button';
      z.addEventListener('click', function () { finish('zero'); });
      o.appendChild(z); inn2.appendChild(o);
      inn2.appendChild(mk('div', 'obsub', t2('ob_some')));
      var g = mk('div', 'oblvs');
      for (var lv = 1; lv <= 6; lv++) (function (lv) {
        var b = mk('button', 'obopt', 'HSK ' + lv); b.type = 'button';
        b.addEventListener('click', function () { finish(lv); }); g.appendChild(b);
      })(lv);
      inn2.appendChild(g);
      var o2 = mk('div', 'obopts'), tb = mk('button', 'obopt', t2('ob_test')); tb.type = 'button'; tb.style.marginTop = '8px';
      tb.addEventListener('click', function () { finish('test'); });
      o2.appendChild(tb); inn2.appendChild(o2);
    }
  }
  /* hand the answers to the old form */
  function finish(how) {
    try { localStorage.setItem('zh-onb', JSON.stringify({ why: st.why || '', src: st.src || '', mins: st.mins || '' })); localStorage.setItem('zh-guide', '1'); } catch (e) {}
    var nm = document.getElementById('nm'); nm.value = st.name; nm.dispatchEvent(new Event('input', { bubbles: true }));
    if (how === 'test') { stop(); document.getElementById('placeBtn').click(); return; }
    var btn = how === 'zero' ? wel.querySelector('.goal.zero') : wel.querySelector('.goals .goal[data-level="' + how + '"]');
    if (btn) btn.click();
    stop();
    document.getElementById('start').click();
  }

  /* after the profile exists: keep the answers, set the goal size, then the guide */
  function settle() {
    var raw = null; try { raw = localStorage.getItem('zh-onb'); } catch (e) {}
    var p = loadProfile();
    if (raw && p && p.name && p.level) {
      try {
        var o = JSON.parse(raw); p.ob = o; saveProfile(p);
        if (o.mins) { var g = JSON.parse(localStorage.getItem('zh-goal') || '{}') || {}; g.z = o.mins; delete g.g; zhPut('zh-goal', g); if (window.zhGoalTick) zhGoalTick(); }   /* the card was already drawn with the usual size */
        localStorage.removeItem('zh-onb');
      } catch (e) {}
    }
    var gd = null; try { gd = localStorage.getItem('zh-guide'); } catch (e) {}
    if (gd === '1' && p && p.name && p.level) setTimeout(function () { if (!current && !document.getElementById('menu').hidden) guide(); }, 900);
  }
  var _shOb = show;
  show = function (v) { _shOb(v); if (!v) settle(); };

  /* ---------- the guide ---------- */
  function vis(sel) {
    var list = [].concat(sel || []);
    for (var i = 0; i < list.length; i++) {
      var e = document.querySelector(list[i]); if (!e || !e.offsetParent) continue;
      var r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.right < 0 || r.left > innerWidth) continue;
      return e;
    }
    return null;
  }
  var G = [
    [null, 'gd1t', 'gd1'],
    [['.hmgo'], 'gd2t', 'gd2'],
    [['#lvToggle'], 'gd3t', 'gd3'],
    [null, 'gd4t', 'gd4'],
    [['#rvBtn', '#pracBtn', '#gmBtn'], 'gd5t', 'gd5'],
    [['#menu .dgc', '#streakBtn'], 'gd6t', 'gd6'],
    [['#shBtn'], 'gd7t', 'gd7'],
    [['#tabProfile', '#drawer .dr-item[data-go="profile"]'], 'gd8t', 'gd8'],
    [['#menuBtn', '#drawer .dr-item[data-go="feedback"]'], 'gd9t', 'gd9'],
    [['#tabSettings', '#drawer .dr-item[data-go="settings"]'], 'gd10t', 'gd10'],
    [null, 'gd11t', 'gd11']
  ];
  var gov = null;
  function guide() {
    if (gov) return;
    try { localStorage.setItem('zh-guide', '2'); } catch (e) {}
    if (current) show(null);
    gov = mk('div', 'gdov'); var spot = mk('div', 'gdspot none'), tip = mk('div', 'gdtip'); gov.innerHTML = '<svg class="gdsh" aria-hidden="true"><path/></svg>'; var shade = gov.firstChild.firstChild; gov.append(spot, tip); document.body.appendChild(gov);
    var i = 0, name = ((loadProfile() || {}).name) || '';
    function end(go) { if (gov) gov.remove(); gov = null; removeEventListener('resize', place); removeEventListener('scroll', place); if (go) { var h = document.querySelector('.hmgo'); if (h) h.click(); } }
    var el = null;
    function place() {
      var r = el ? el.getBoundingClientRect() : null;
      var VW = innerWidth, VH = innerHeight, D = 'M0 0H' + VW + 'V' + VH + 'H0Z';
      if (r) { var x0 = r.left - 6, y0 = r.top - 6, x1 = r.right + 6, y1 = r.bottom + 6, k = 16; D += 'M' + (x0 + k) + ' ' + y0 + 'H' + (x1 - k) + 'Q' + x1 + ' ' + y0 + ' ' + x1 + ' ' + (y0 + k) + 'V' + (y1 - k) + 'Q' + x1 + ' ' + y1 + ' ' + (x1 - k) + ' ' + y1 + 'H' + (x0 + k) + 'Q' + x0 + ' ' + y1 + ' ' + x0 + ' ' + (y1 - k) + 'V' + (y0 + k) + 'Q' + x0 + ' ' + y0 + ' ' + (x0 + k) + ' ' + y0 + 'Z'; }
      shade.setAttribute('d', D);
      if (!r) { spot.classList.add('none'); tip.style.top = '50%'; tip.style.bottom = ''; tip.style.transform = 'translate(-50%,-50%)'; return; }
      spot.classList.remove('none');
      var pad = 6; spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px'; spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (r.height + pad * 2) + 'px';
      tip.style.transform = 'translateX(-50%)';
      if (r.top + r.height / 2 < innerHeight / 2) { tip.style.top = Math.min(innerHeight - 230, r.bottom + 16) + 'px'; tip.style.bottom = ''; }
      else { tip.style.top = ''; tip.style.bottom = Math.min(innerHeight - 230, innerHeight - r.top + 16) + 'px'; }
    }
    function step() {
      var g = G[i]; el = g[0] ? vis(g[0]) : null;
      if (g[0] && !el) { i++; if (i < G.length) step(); else end(false); return; }   /* not on this screen: skip it */
      tip.textContent = '';
      var h = mk('div', 'h'), ic = mk('span'); ic.innerHTML = panda(i === G.length - 1 ? 'party' : 'joy');
      h.append(ic, mk('b', '', t2(g[1]).replace('%n%', name))); tip.append(h, mk('p', '', t2(g[2]).replace('%n%', name)));
      var r = mk('div', 'r'), last = i === G.length - 1;
      r.appendChild(mk('span', 'n', (i + 1) + ' / ' + G.length));
      if (!last) { var sk = mk('button', 'sk', t2('gd_skip')); sk.addEventListener('click', function () { end(false); }); r.appendChild(sk); }
      var nx = mk('button', 'start nx', last ? t2('gd_done') : t2('gd_next')); if (last) nx.style.marginLeft = 'auto';
      nx.addEventListener('click', function () { if (last) { end(true); return; } i++; step(); });
      r.appendChild(nx); tip.appendChild(r);
      tip.style.animation = 'none'; void tip.offsetWidth; tip.style.animation = '';
      if (el) {
        var rr = el.getBoundingClientRect();
        if (rr.top < 70 || rr.bottom > innerHeight - 90) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); setTimeout(place, 420); }
      }
      place();
    }
    addEventListener('resize', place); addEventListener('scroll', place, { passive: true });
    step();
  }
  window.zhGuide = guide;

  /* Settings: replay the guide */
  var set = document.getElementById('settings');
  if (set) {
    var row = mk('button', 'set'); row.type = 'button';
    row.style.cssText = 'width:100%;font:inherit;color:var(--ink);cursor:pointer;text-align:left;gap:12px;margin-top:10px';
    var l = mk('span'); l.style.cssText = 'display:flex;flex-direction:column';
    var a = mk('b', 'setl'), d = mk('small'); d.style.cssText = 'font-size:13px;color:var(--muted);font-weight:500';
    l.append(a, d); row.append(l, mk('span', '', '📖'));
    row.addEventListener('click', function () { guide(); });
    var ig = set.querySelector('.igrow'); if (ig) set.insertBefore(row, ig); else set.appendChild(row);
    var paintRow = function () { a.textContent = t2('gd_set'); d.textContent = t2('gd_set_d'); };
    paintRow();
    var _alOb = applyLang; applyLang = function () { _alOb.apply(this, arguments); paintRow(); if (wel && wel.classList.contains('obon') && box) draw(); };
  }
  /* the welcome may already be on screen (this runs after the start-up code) */
  if (wel && !wel.hidden) { var p0 = loadProfile(); if (!(p0 && p0.name && p0.level)) start(); }
})();
