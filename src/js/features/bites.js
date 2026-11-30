/* ===== New lesson style ("bites") – PROTOTYPE =====
   Short 3-5 minute lessons with many small exercises, instant feedback, mistakes repeated at the end and stars.
   Only visible with ?lab in the address (or after visiting it once): a "New lessons (preview)" entry on the home screen.
   Content: HSK 1, lesson 1, bite 1. Stars are kept separately ('zh-stars-lab') until the real star system exists. */
(function () {
  var LABKEY = 'zh-lab', STARKEY = 'zh-stars-lab';
  if (/[?&]lab\b/.test(location.search)) { try { localStorage.setItem(LABKEY, '1'); } catch (e) {} }
  if (/[?&]nolab\b/.test(location.search)) { try { localStorage.removeItem(LABKEY); } catch (e) {} }
  var LAB = false; try { LAB = localStorage.getItem(LABKEY) === '1'; } catch (e) {}
  if (!LAB) return;

  S2('bt_menu', 'New lessons (preview)', 'Новые уроки (пробная версия)');
  S2('bt_ttl', 'New lessons', 'Новые уроки');
  S2('bt_lesson', 'Lesson 1 · Greetings & politeness', 'Урок 1 · Приветствия и вежливость');
  S2('bt_bite', 'Bite %n%', 'Часть %n%');
  S2('bt_check', 'Checkpoint', 'Проверка');
  S2('bt_soon', 'Coming in the full version', 'Будет в полной версии');
  S2('bt_more', '📖 Read more', '📖 Подробнее');
  S2('bt_more_ttl', 'Read more: the full explanations', 'Подробнее: полные объяснения');
  S2('bt_go', 'Start', 'Начать');
  S2('bt_again', 'Play again', 'Пройти ещё раз');
  S2('bt_checkbtn', 'Check', 'Проверить');
  S2('bt_cont', 'Continue', 'Продолжить');
  S2('bt_ok', 'Correct!', 'Верно!');
  S2('bt_ok2', 'Great!', 'Отлично!');
  S2('bt_ok3', 'Nice!', 'Здорово!');
  S2('bt_bad', 'Correct answer:', 'Правильный ответ:');
  S2('bt_new', 'New word', 'Новое слово');
  S2('bt_listen', 'What do you hear?', 'Что вы слышите?');
  S2('bt_pickm', 'What does it mean?', 'Что это значит?');
  S2('bt_match', 'Tap the matching pairs', 'Соедините пары');
  S2('bt_build', 'Translate this sentence', 'Переведите предложение');
  S2('bt_dialog', 'Choose the right reply', 'Выберите правильный ответ');
  S2('bt_tone', 'Which tone do you hear?', 'Какой тон вы слышите?');
  S2('bt_write', 'Write the character', 'Напишите иероглиф');
  S2('bt_tip', 'Tip', 'Подсказка');
  S2('bt_fix', 'Let’s fix your mistakes', 'Исправим ошибки');
  S2('bt_combo', '%n% in a row!', '%n% подряд!');
  S2('bt_done', 'Bite complete!', 'Часть пройдена!');
  S2('bt_acc', 'Accuracy', 'Точность');
  S2('bt_time', 'Time', 'Время');
  S2('bt_words', 'Words learned', 'Выученные слова');
  S2('bt_stars', 'Stars earned', 'Получено звёзд');
  S2('bt_s_done', 'Bite finished', 'Часть пройдена');
  S2('bt_s_perfect', 'Perfect – no mistakes', 'Идеально – без ошибок');
  S2('bt_s_combo', '5 correct in a row', '5 верных подряд');
  S2('bt_total', 'Your stars: %n%', 'Ваши звёзды: %n%');
  S2('bt_quit', 'Leave this bite? Your progress in it will be lost.', 'Выйти? Прогресс в этой части будет потерян.');
  S2('bt_tones', 'Tone %n%', 'Тон %n%');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }
  function L(o) { return typeof o === 'string' ? o : (lang === 'ru' ? o.ru : o.en); }

  /* ---------- content: HSK 1, lesson 1 ---------- */
  var M = { /* meanings shown in exercises */
    '你好': { en: 'hello', ru: 'привет' }, '谢谢': { en: 'thank you', ru: 'спасибо' }, '不客气': { en: 'you’re welcome', ru: 'не за что' },
    '再见': { en: 'goodbye', ru: 'до свидания' }, '你': { en: 'you', ru: 'ты' }, '好': { en: 'good', ru: 'хороший' }
  };
  var PY = { '你好': 'nǐ hǎo', '谢谢': 'xièxie', '不客气': 'bú kèqi', '再见': 'zàijiàn', '你': 'nǐ', '好': 'hǎo' };
  var BITE1 = [
    { t: 'new', w: '你好', hint: { en: '你 “you” + 好 “good” = “hello”. Tip: 你好 is said “ní hǎo” – two third tones in a row make the first one rise.', ru: '你 «ты» + 好 «хороший» = «привет». Подсказка: 你好 произносится «ní hǎo» – два третьих тона подряд, первый становится восходящим.' } },
    { t: 'listen', a: '你好', o: ['你好', '再见', '你'] },
    { t: 'new', w: '谢谢', hint: { en: 'The second 谢 is said lightly, without a tone: xiè-xie.', ru: 'Второй 谢 произносится легко, без тона: xiè-xie.' } },
    { t: 'pick', w: '谢谢', o: ['谢谢', '你好', '再见'] },
    { t: 'new', w: '不客气', hint: { en: 'Literally “don’t be a guest” – the polite reply to 谢谢.', ru: 'Дословно «не будь гостем» – вежливый ответ на 谢谢.' } },
    { t: 'tip', x: { en: 'Someone says 谢谢 (thank you)? Answer 不客气 (bú kèqi) – “you’re welcome”. Never answer 谢谢 with 谢谢!', ru: 'Вам говорят 谢谢 (спасибо)? Отвечайте 不客气 (bú kèqi) – «не за что». Никогда не отвечайте на 谢谢 словом 谢谢!' } },
    { t: 'dialog', l: [['A', '谢谢！'], ['B', null]], a: '不客气', o: ['不客气', '谢谢', '你好'], why: { en: '不客气 is the reply to 谢谢.', ru: '不客气 – ответ на 谢谢.' } },
    { t: 'new', w: '再见', hint: { en: '再 “again” + 见 “see” = “see you again”, goodbye.', ru: '再 «снова» + 见 «видеть» = «увидимся снова», до свидания.' } },
    { t: 'listen', a: '再见', o: ['再见', '谢谢', '不客气'] },
    { t: 'match', p: ['你好', '谢谢', '不客气', '再见'] },
    { t: 'tone', w: '好', a: 3, why: { en: '好 is hǎo – third tone: it dips down, then rises.', ru: '好 – hǎo, третий тон: опускается, потом поднимается.' } },
    { t: 'build', x: { en: 'Hello!', ru: 'Привет!' }, a: ['你', '好'], o: ['再', '见', '谢'], py: 'Nǐ hǎo!', why: { en: '你 “you” + 好 “good” = 你好, hello.', ru: '你 «ты» + 好 «хороший» = 你好, привет.' } },
    { t: 'dialog', l: [['A', '再见！'], ['B', null]], a: '再见', o: ['再见', '不客气', '你好'], why: { en: 'Answer goodbye with 再见.', ru: 'На прощание отвечают 再见.' } },
    { t: 'write', w: '你' },
    { t: 'build', x: { en: 'Thank you, goodbye!', ru: 'Спасибо, до свидания!' }, a: ['谢谢', '再见'], o: ['你好', '不客气', '好'], py: 'Xièxie, zàijiàn!', why: { en: 'First thank, then say goodbye: 谢谢，再见！', ru: 'Сначала спасибо, потом до свидания: 谢谢，再见！' } }
  ];
  var WORDS1 = ['你好', '谢谢', '不客气', '再见'];

  /* ---------- look ---------- */
  var css = document.createElement('style');
  css.textContent =
    '#menu .ic-b .name::before{content:"🧪"}' +
    '.btmap{display:flex;flex-direction:column;align-items:center;gap:14px;margin:18px 0 8px}' +
    '.btst{width:86px;height:86px;border-radius:50%;border:3px solid var(--line);background:var(--surface);display:flex;flex-direction:column;align-items:center;justify-content:center;font:inherit;color:var(--muted);cursor:pointer;box-shadow:0 5px 0 var(--line)}' +
    '.btst b{font-family:var(--serif);font-size:26px;line-height:1}.btst small{font-size:11px;margin-top:3px}' +
    '.btst.on{border-color:var(--seal);color:var(--seal);box-shadow:0 5px 0 color-mix(in srgb,var(--seal) 60%,black)}.btst.done{background:var(--seal);color:#fff;border-color:var(--seal)}' +
    '.btst.off{opacity:.5;cursor:default}.btst:nth-child(even){transform:translateX(46px)}.btst:nth-child(4n+3){transform:translateX(-46px)}' +
    '.btsoon{font-size:12px;color:var(--muted);text-align:center;margin-top:-6px}' +
    '.btwrap{position:fixed;inset:0;z-index:9000;background:var(--bg);display:flex;flex-direction:column}' +
    '.bthead{display:flex;align-items:center;gap:12px;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px 8px}' +
    '.btx{width:36px;height:36px;border-radius:50%;border:0;background:none;font-size:26px;line-height:1;color:var(--muted);cursor:pointer}' +
    '.btbar{flex:1;height:14px;border-radius:7px;background:var(--line);overflow:hidden}.btbar i{display:block;height:100%;width:0;border-radius:7px;background:var(--seal);transition:width .35s}' +
    '.btcombo{font-weight:700;color:var(--seal);font-size:14px;min-width:46px;text-align:right}' +
    '.btbody{flex:1;overflow-y:auto;padding:8px 20px 20px;max-width:560px;width:100%;margin:0 auto;box-sizing:border-box}' +
    '.btq{font-size:20px;font-weight:700;margin:10px 0 16px}' +
    '.btbig{text-align:center;margin:18px 0}.btbig .z{font-family:var(--serif);font-size:64px;font-weight:700;line-height:1.1}.btbig .p{font-size:20px;color:var(--muted);margin-top:6px}.btbig .m{font-size:19px;margin-top:6px}' +
    '.btsp{width:64px;height:64px;border-radius:18px;border:0;background:var(--seal);color:#fff;font-size:28px;cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.btsp.sm{width:44px;height:44px;font-size:20px;border-radius:12px}' +
    '.btopts{display:grid;gap:10px}.btopts.g3{grid-template-columns:repeat(3,1fr)}' +
    '.btopt{padding:16px 12px;font:inherit;font-size:18px;border-radius:16px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--line);text-align:center}' +
    '.btopt.zh{font-family:var(--serif);font-size:26px;font-weight:700}.btopt.sel{border-color:var(--seal);box-shadow:0 3px 0 var(--seal);background:color-mix(in srgb,var(--seal) 8%,var(--surface))}' +
    '.btopt.good{border-color:#3c9a5f;background:#e7f5ec;color:#1d5e36;box-shadow:0 3px 0 #3c9a5f}.btopt.badx{border-color:#d9534f;background:#fbeaea;color:#8a1f1c;box-shadow:0 3px 0 #d9534f;animation:btsh .3s}' +
    '.btopt:disabled{cursor:default}.btopt.gone{opacity:.25}' +
    '.btmatch{display:grid;grid-template-columns:1fr 1fr;gap:10px}.btmatch .col{display:grid;gap:10px}' +
    '.bttip{background:var(--surface);border:1px solid var(--line);border-left:5px solid var(--seal);border-radius:14px;padding:16px 18px;font-size:17px;line-height:1.5;margin-top:10px}' +
    '.btchat{display:flex;flex-direction:column;gap:10px;margin:8px 0 18px}.btmsg{max-width:78%;padding:12px 16px;border-radius:18px;font-size:22px;font-family:var(--serif)}' +
    '.btmsg.a{align-self:flex-start;background:var(--surface);border:1px solid var(--line);border-bottom-left-radius:4px}.btmsg.b{align-self:flex-end;background:color-mix(in srgb,var(--seal) 12%,var(--surface));border:2px dashed var(--seal);border-bottom-right-radius:4px;min-width:90px;text-align:center}' +
    '.btmsg small{display:block;font-family:var(--sans);font-size:13px;color:var(--muted)}' +
    '.btans{min-height:60px;border-bottom:2px solid var(--line);display:flex;flex-wrap:wrap;gap:8px;padding:6px 0 10px;margin-bottom:16px}.btbank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}' +
    '.bttile{padding:10px 14px;font-family:var(--serif);font-size:22px;font-weight:700;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;box-shadow:0 3px 0 var(--line)}.bttile.used{visibility:hidden}' +
    '.btfoot{padding:14px 20px calc(env(safe-area-inset-bottom,0px) + 16px);border-top:1px solid var(--line);background:var(--bg)}.btfoot.ok{background:#e7f5ec;border-color:#bfe3cb}.btfoot.bad{background:#fbeaea;border-color:#f0c4c3}' +
    '.btfb{max-width:560px;margin:0 auto 10px;font-size:16px}.btfb b{display:block;font-size:19px;margin-bottom:4px}.btfoot.ok .btfb b{color:#1d5e36}.btfoot.bad .btfb b{color:#8a1f1c}' +
    '.btgo{display:block;width:100%;max-width:560px;margin:0 auto;padding:15px;font:inherit;font-size:17px;font-weight:700;border:0;border-radius:16px;background:var(--seal);color:#fff;cursor:pointer;box-shadow:0 4px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.btgo:disabled{background:var(--line);color:var(--muted);box-shadow:none;cursor:default}.btfoot.ok .btgo{background:#3c9a5f;box-shadow:0 4px 0 #2a6d43}.btfoot.bad .btgo{background:#d9534f;box-shadow:0 4px 0 #a33a37}' +
    '.btend{text-align:center;padding-top:20px}.btend .big{font-size:64px}.btend h2{margin:8px 0 18px}.btstats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:18px}' +
    '.btstats div{border:2px solid var(--line);border-radius:14px;padding:10px 4px}.btstats small{display:block;color:var(--muted);font-size:12px}.btstats b{font-size:20px}' +
    '.btstar{text-align:left;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin-bottom:14px}.btstar p{margin:4px 0;display:flex;justify-content:space-between}' +
    '.btchips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:18px}.btchips span{font-family:var(--serif);font-size:20px;padding:6px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--line)}' +
    '.btsheet{position:fixed;inset:0;z-index:9500;background:var(--bg);overflow-y:auto;padding:calc(env(safe-area-inset-top,0px) + 16px) 20px 40px}.btsheet .in{max-width:560px;margin:0 auto}' +
    '@keyframes btsh{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}' +
    '@keyframes btpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}.btpop{animation:btpop .35s cubic-bezier(.3,1.6,.5,1)}';
  document.head.appendChild(css);

  /* ---------- small helpers ---------- */
  function say(t) { try { if (typeof speak === 'function') speak(t, 'zh-CN'); } catch (e) {} }
  var AC = null;
  function beep(ok) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime;
      (ok ? [[660, 0], [880, 0.09]] : [[220, 0], [180, 0.12]]).forEach(function (n) {
        var o = AC.createOscillator(), g = AC.createGain(); o.type = ok ? 'sine' : 'triangle'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + 0.22);
        o.connect(g); g.connect(AC.destination); o.start(t + n[1]); o.stop(t + n[1] + 0.25);
      });
    } catch (e) {}
  }
  function mean(w) { return M[w] ? L(M[w]) : ((lang === 'ru' && RU[w]) || (WORDS[w] && WORDS[w][2]) || ''); }
  function py(w) { return PY[w] || (WORDS[w] && WORDS[w][1]) || ''; }
  function stars() { try { return (JSON.parse(localStorage.getItem(STARKEY)) || {}).t || 0; } catch (e) { return 0; } }
  function addStars(n) { var s = stars() + n; try { localStorage.setItem(STARKEY, JSON.stringify({ t: s })); } catch (e) {} return s; }
  function spk(t, small) { var b = mk('button', 'btsp' + (small ? ' sm' : ''), '🔊'); b.type = 'button'; b.setAttribute('aria-label', 'Listen'); b.addEventListener('click', function () { say(t); }); return b; }

  /* ---------- the bite player (full screen) ---------- */
  var W = null;
  function play(plan) {
    var Q = plan.filter(function (x) { return x.t !== 'write' || !window.zhStrokesOK || zhStrokesOK(); }).map(function (x) { return { x: x, retry: false }; });
    var total = Q.filter(function (q) { return q.x.t !== 'new' && q.x.t !== 'tip'; }).length, solved = 0, asked = 0, wrong = 0, combo = 0, bestCombo = 0, t0 = Date.now(), fixShown = false;
    W = mk('div', 'btwrap'); var head = mk('div', 'bthead'), x = mk('button', 'btx', '×'), bar = mk('div', 'btbar'), fill = mk('i'), cmb = mk('div', 'btcombo');
    bar.appendChild(fill); head.append(x, bar, cmb); var body = mk('div', 'btbody'), foot = mk('div', 'btfoot'); W.append(head, body, foot); document.body.appendChild(W);
    x.addEventListener('click', function () { if (confirm(t2('bt_quit'))) close(); });
    function prog() { fill.style.width = Math.round(100 * solved / Math.max(1, total)) + '%'; cmb.textContent = combo >= 2 ? '🔥 ' + combo : ''; }
    function next() {
      prog(); body.textContent = ''; foot.className = 'btfoot'; foot.textContent = ''; body.scrollTop = 0;
      if (!Q.length) { end(); return; }
      var q = Q.shift();
      if (q.retry && !fixShown) { fixShown = true; body.appendChild(mk('p', 'btsoon', '🔁 ' + t2('bt_fix'))); }
      R[q.x.t](q.x, body, foot, function (ok, msg, info) {
        var isQ = q.x.t !== 'new' && q.x.t !== 'tip';
        if (isQ) {
          asked++;
          if (ok) { solved++; combo++; bestCombo = Math.max(bestCombo, combo); }
          else { wrong++; combo = 0; Q.push({ x: q.x, retry: true }); }   /* a missed exercise comes back at the end */
        }
        if (!isQ) { next(); return; }
        prog();
        beep(ok);
        foot.className = 'btfoot ' + (ok ? 'ok' : 'bad'); foot.textContent = '';
        var fb = mk('div', 'btfb'); fb.appendChild(mk('b', '', ok ? (combo >= 5 ? '🔥 ' + f(t2('bt_combo'), { n: combo }) : t2(['bt_ok', 'bt_ok2', 'bt_ok3'][asked % 3])) : t2('bt_bad')));
        if (msg) fb.appendChild(mk('div', '', msg)); if (info) fb.appendChild(mk('div', '', info));
        var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', next);
        foot.append(fb, go); go.focus();
      });
    }
    function end() {
      fill.style.width = '100%'; cmb.textContent = '';
      var secs = Math.round((Date.now() - t0) / 1000), acc = asked ? Math.round(100 * (asked - wrong) / asked) : 100, perfect = !wrong;
      var got = [[t2('bt_s_done'), 10]]; if (perfect) got.push([t2('bt_s_perfect'), 5]); if (bestCombo >= 5) got.push([t2('bt_s_combo'), 2]);
      var sum = got.reduce(function (a, g) { return a + g[1]; }, 0), now = addStars(sum);
      try { localStorage.setItem('zh-lab-b1', '1'); } catch (e) {}
      beep(true);
      var e = mk('div', 'btend'); e.append(mk('div', 'big btpop', perfect ? '🏆' : '🎉'), mk('h2', '', t2('bt_done')));
      var st = mk('div', 'btstats');
      [[t2('bt_acc'), acc + '%'], [t2('bt_time'), Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2)], [t2('bt_stars'), '⭐ ' + sum]].forEach(function (s) { var d = mk('div'); d.append(mk('small', '', s[0]), mk('b', '', s[1])); st.appendChild(d); });
      var sb = mk('div', 'btstar'); got.forEach(function (g) { var p = mk('p'); p.append(mk('span', '', g[0]), mk('b', '', '+' + g[1] + ' ⭐')); sb.appendChild(p); });
      var tp = mk('p'); tp.style.fontWeight = '700'; tp.append(mk('span', '', f(t2('bt_total'), { n: now })), mk('span', '', '')); sb.appendChild(tp);
      var ch = mk('div', 'btchips'); WORDS1.forEach(function (w) { var s = mk('span', '', w); s.lang = 'zh'; ch.appendChild(s); });
      e.append(st, mk('p', 'qt', t2('bt_words')), ch, sb);
      body.textContent = ''; body.appendChild(e);
      foot.className = 'btfoot'; foot.textContent = ''; var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', function () { close(); map(); }); foot.appendChild(go);
    }
    next();
  }
  function close() { if (W) { W.remove(); W = null; } }

  /* ---------- exercise types: each gets (exercise, body, foot, answer(ok, message, extra)) ---------- */
  function checkFoot(foot, enabled, onCheck) {
    var b = mk('button', 'btgo', t2('bt_checkbtn')); b.disabled = !enabled; b.addEventListener('click', onCheck); foot.appendChild(b); return b;
  }
  function opts(host, list, zh, onPick, cols) {
    var g = mk('div', 'btopts' + (cols ? ' g3' : '')), btns = [];
    list.forEach(function (v) { var b = mk('button', 'btopt' + (zh ? ' zh' : ''), v.l); if (zh) b.lang = 'zh'; b.addEventListener('click', function () { btns.forEach(function (x) { x.classList.remove('sel'); }); b.classList.add('sel'); onPick(v, b); }); btns.push(b); g.appendChild(b); });
    host.appendChild(g); return btns;
  }
  function choice(host, foot, list, zh, cols, right, ans, msgOk, msgBad) {
    var picked = null, btns, chk = checkFoot(foot, false, function () {
      btns.forEach(function (b) { b.disabled = true; }); var ok = picked.v === right;
      picked.b.classList.add(ok ? 'good' : 'badx'); if (!ok) btns.forEach(function (b) { if (b.textContent === ans) b.classList.add('good'); });
      chk.remove(); ansFn(ok, ok ? msgOk : msgBad);
    }), ansFn;
    btns = opts(host, list, zh, function (v, b) { picked = { v: v.v, b: b }; chk.disabled = false; }, cols);
    return function (fn) { ansFn = fn; };
  }
  var R = {
    new: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '✨ ' + t2('bt_new')));
      var c = mk('div', 'btbig'), z = mk('div', 'z btpop', x.w); z.lang = 'zh'; c.append(z, mk('div', 'p', py(x.w)), mk('div', 'm', mean(x.w)));
      var s = spk(x.w); s.style.marginTop = '14px'; c.appendChild(s); body.appendChild(c);
      if (x.hint) body.appendChild(mk('div', 'bttip', '💡 ' + L(x.hint)));
      setTimeout(function () { say(x.w); }, 250);
      var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', function () { done(true); }); foot.appendChild(go);
    },
    tip: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '💡 ' + t2('bt_tip'))); var d = mk('div', 'bttip'); d.appendChild(tl(L(x.x))); body.appendChild(d);
      var go = mk('button', 'btgo', t2('bt_cont')); go.addEventListener('click', function () { done(true); }); foot.appendChild(go);
    },
    listen: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_listen'))); var c = mk('div', 'btbig'); c.appendChild(spk(x.a)); body.appendChild(c);
      setTimeout(function () { say(x.a); }, 250);
      choice(body, foot, shuf(x.o.map(function (w) { return { v: w, l: w }; })), true, true, x.a, x.a, py(x.a) + ' – ' + mean(x.a), x.a + ' (' + py(x.a) + ') – ' + mean(x.a))(done);
    },
    pick: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_pickm'))); var c = mk('div', 'btbig'), z = mk('div', 'z', x.w); z.lang = 'zh'; c.append(z, spk(x.w, true)); body.appendChild(c);
      choice(body, foot, shuf(x.o.map(function (w) { return { v: w, l: mean(w) }; })), false, false, x.w, mean(x.w), x.w + ' = ' + mean(x.w), x.w + ' (' + py(x.w) + ') = ' + mean(x.w))(done);
    },
    dialog: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_dialog'))); var chat = mk('div', 'btchat'), blank = null;
      x.l.forEach(function (ln) {
        var m = mk('div', 'btmsg ' + (ln[0] === 'A' ? 'a' : 'b'));
        if (ln[1]) { m.lang = 'zh'; m.append(document.createTextNode(ln[1])); var w = ln[1].replace(/[！？。，!?]/g, ''); m.appendChild(mk('small', '', py(w))); m.addEventListener('click', function () { say(w); }); }
        else { m.textContent = '?'; blank = m; }
        chat.appendChild(m);
      });
      body.appendChild(chat); setTimeout(function () { say(x.l[0][1].replace(/[！？。，!?]/g, '')); }, 250);
      choice(body, foot, shuf(x.o.map(function (w) { return { v: w, l: w }; })), true, false, x.a, x.a, L(x.why), x.a + ' (' + py(x.a) + ') – ' + L(x.why))(function (ok, msg) { blank.textContent = x.a; blank.lang = 'zh'; blank.style.borderStyle = 'solid'; done(ok, msg); });
    },
    tone: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_tone'))); var c = mk('div', 'btbig'), z = mk('div', 'z', x.w); z.lang = 'zh';
      var bare = py(x.w).normalize('NFD').replace(/[̀-ͯ]/g, ''); c.append(z, mk('div', 'p', bare), spk(x.w, true)); body.appendChild(c);
      setTimeout(function () { say(x.w); }, 250);
      var marks = ['ˉ', 'ˊ', 'ˇ', 'ˋ'];
      choice(body, foot, [1, 2, 3, 4].map(function (n) { return { v: n, l: marks[n - 1] + '  ' + f(t2('bt_tones'), { n: n }) }; }), false, false, x.a, marks[x.a - 1] + '  ' + f(t2('bt_tones'), { n: x.a }), L(x.why), L(x.why))(done);
    },
    match: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_match')));
      var g = mk('div', 'btmatch'), cl = mk('div', 'col'), cr = mk('div', 'col'), selL = null, selR = null, left = x.p.length, miss = 0;
      function tryPair() {
        if (!selL || !selR) return;
        var a = selL, b = selR; selL = selR = null;
        if (a.dataset.w === b.dataset.w) { [a, b].forEach(function (e) { e.classList.remove('sel'); e.classList.add('good'); e.disabled = true; setTimeout(function () { e.classList.add('gone'); }, 350); }); say(a.dataset.w); beep(true); if (--left === 0) setTimeout(function () { done(miss === 0, ''); }, 450); }
        else { miss++; beep(false); [a, b].forEach(function (e) { e.classList.remove('sel'); e.classList.add('badx'); setTimeout(function () { e.classList.remove('badx'); }, 400); }); }
      }
      shuf(x.p.slice()).forEach(function (w) { var b = mk('button', 'btopt zh', w); b.lang = 'zh'; b.dataset.w = w; b.addEventListener('click', function () { if (selL) selL.classList.remove('sel'); selL = b; b.classList.add('sel'); tryPair(); }); cl.appendChild(b); });
      shuf(x.p.slice()).forEach(function (w) { var b = mk('button', 'btopt', mean(w)); b.dataset.w = w; b.addEventListener('click', function () { if (selR) selR.classList.remove('sel'); selR = b; b.classList.add('sel'); tryPair(); }); cr.appendChild(b); });
      g.append(cl, cr); body.appendChild(g);
    },
    build: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', t2('bt_build'))); body.appendChild(mk('div', 'bttip', L(x.x)));
      var ans = mk('div', 'btans'), bank = mk('div', 'btbank'), chosen = [];
      body.append(ans, bank);
      var chk = checkFoot(foot, false, function () {
        var g = chosen.map(function (t) { return t.w; }), oks = x.ok || [x.a];
        var ok = oks.some(function (a) { return a.join('') === g.join(''); }) || (typeof validOrders === 'function' && validOrders(x.a).indexOf(g.join(' ')) >= 0);
        [].forEach.call(bank.querySelectorAll('button'), function (b) { b.disabled = true; }); [].forEach.call(ans.querySelectorAll('button'), function (b) { b.disabled = true; });
        chk.remove(); say(x.a.join(''));
        done(ok, (ok ? '' : x.a.join('') + ' · ') + x.py, L(x.why));
      });
      shuf(x.a.concat(x.o)).forEach(function (w) {
        var t = mk('button', 'bttile', w); t.lang = 'zh'; var rec = { w: w, src: t };
        t.addEventListener('click', function () {
          if (t.classList.contains('used')) return; t.classList.add('used'); chosen.push(rec);
          var c = mk('button', 'bttile', w); c.lang = 'zh'; rec.copy = c; ans.appendChild(c); say(w);
          c.addEventListener('click', function () { c.remove(); t.classList.remove('used'); chosen.splice(chosen.indexOf(rec), 1); chk.disabled = !chosen.length; });
          chk.disabled = false;
        });
        bank.appendChild(t);
      });
    },
    write: function (x, body, foot, done) {
      body.appendChild(mk('p', 'btq', '✍️ ' + t2('bt_write')));
      var host = mk('div'); body.appendChild(host);
      if (!window.zhWritePad || (window.zhStrokesOK && !zhStrokesOK())) { done(true); return; }
      zhWritePad(host, x.w, function (miss) { if (miss === null) { done(true); return; } done(true, miss ? '' : '✍️ ' + t2('bt_ok2')); });
    }
  };

  /* ---------- the lesson map ---------- */
  var el = mk('div'); el.hidden = true; document.getElementById('page').appendChild(el);
  function map() {
    el.textContent = '';
    var c = mk('div', 'tcard'); c.append(mk('span', 'tem', '🧪'), mk('h3', 'sec', t2('bt_lesson')));
    c.appendChild(mk('div', 'bub', lang === 'ru' ? 'Пробная версия нового стиля уроков. Готова часть 1; части 2–3 и проверка появятся в полной версии. Ваши обычные уроки и прогресс не меняются.' : 'A preview of the new lesson style. Bite 1 is ready; bites 2–3 and the checkpoint come in the full version. Your normal lessons and progress are not changed.'));
    var stp = mk('p', 'qt', '⭐ ' + f(t2('bt_total'), { n: stars() })); c.appendChild(stp); el.appendChild(c);
    var m = mk('div', 'btmap'), done1 = false; try { done1 = localStorage.getItem('zh-lab-b1') === '1'; } catch (e) {}
    [[1, '你好', true], [2, '我们', false], [3, '对不起', false], [0, '🏁', false]].forEach(function (s) {
      var b = mk('button', 'btst' + (s[2] ? (done1 ? ' done' : ' on') : ' off'));
      var big = mk('b', '', s[1].length > 2 ? s[1].slice(0, 2) : s[1]); big.lang = 'zh'; b.append(big, mk('small', '', s[0] ? f(t2('bt_bite'), { n: s[0] }) : t2('bt_check')));
      if (s[2]) b.addEventListener('click', function () { play(BITE1); }); else b.disabled = true;
      m.appendChild(b);
    });
    el.appendChild(m); el.appendChild(mk('p', 'btsoon', '🔒 ' + t2('bt_soon')));
    var go = mk('button', 'start', done1 ? t2('bt_again') : t2('bt_go')); go.addEventListener('click', function () { play(BITE1); }); el.appendChild(go);
    var more = mk('button', 'start', t2('bt_more')); more.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)'; more.addEventListener('click', readMore); el.appendChild(more);
  }
  /* "Read more": the full explanations of this lesson (the existing deep theory), in EN or RU */
  function readMore() {
    var keep = curLv; curLv = 1;
    var sh = mk('div', 'btsheet'), inn = mk('div', 'in'), x = mk('button', 'btx', '×'); x.style.float = 'right';
    x.addEventListener('click', function () { sh.remove(); }); inn.append(x, mk('h2', '', t2('bt_more_ttl')));
    (deepOf(0) || []).forEach(function (S) {
      var card = mk('div', 'tcard'), h = mk('h3', 'sec'); h.appendChild(tl(annot(S[0]))); card.append(mk('span', 'tem', '💡'), h);
      S[1].split('\n').forEach(function (p) { var b = mk('div', 'bub'); b.appendChild(tl(annot(p))); card.appendChild(b); });
      (S[2] || []).slice(0, 4).forEach(function (e) {
        var a = e.split('|'), row = mk('div', 'bub'), z = mk('div', 'exz', a[0].split(' ').map(function (t) { return t.split(':')[0]; }).join('')); z.lang = 'zh';
        z.style.cursor = 'pointer'; z.addEventListener('click', function () { say(z.textContent); });
        row.append(z, mk('div', 'py', a[1]), mk('div', 'mean', lang === 'ru' && a[3] ? a[3] : a[2])); card.appendChild(row);
      });
      inn.appendChild(card);
    });
    curLv = keep; sh.appendChild(inn); document.body.appendChild(sh);
    try { if (lang === 'ru' && typeof ruFill === 'function') ruFill(sh); } catch (e) {}
  }

  /* ---------- home menu entry + view ---------- */
  var mb = mk('button', 'lvhead ic-b'); mb.id = 'btBtn';
  mb.innerHTML = '<span class="name"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var lv = document.getElementById('lvToggle'); if (lv && lv.nextSibling) lv.parentNode.insertBefore(mb, lv.nextSibling); else document.getElementById('menu').appendChild(mb);
  mb.addEventListener('click', function () { show('lab'); });
  function label() { mb.querySelector('.name').textContent = t2('bt_menu'); }
  label();
  var _showBt = show;
  show = function (v) {
    var on = v === 'lab'; _showBt(v); el.hidden = !on;
    if (on) { document.getElementById('title').textContent = t2('bt_ttl'); back.textContent = lang === 'ru' ? 'Назад' : 'Back'; map(); }
    if (!v) label();
  };
  document.addEventListener('click', function (e) { if (e.target === back && current === 'lab') { e.stopImmediatePropagation(); show(null); } }, true);
  window.zhBitePlay = function () { play(BITE1); };   /* used by tests */
})();
