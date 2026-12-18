/* ===== Sound effects (TRIAL) =====
   Small synthesized sounds (Web Audio, no files): button taps, page changes, menu, coins, achievements, panda...
   On for everyone; Settings has a "Sound effects" switch (zh-sfx '0' = off). The owner's "Test all sounds" list shows after opening the app with ?sfx=1 (?sfx=off hides it).
   Other code calls  window.zhSfx && zhSfx.play('name')  - harmless when the trial is off.
   (The old answer beeps in lessons and the old chime are separate and unchanged.) */
(function () {
  var Q = ''; try { Q = (location.search.match(/[?&]sfx=([^&]*)/) || [])[1] || ''; } catch (e) {}
  try {
    if (Q === '1') { localStorage.setItem('zh-sfx-dev', '1'); }   /* shows the "Test all sounds" list */
    else if (Q === 'off') { localStorage.removeItem('zh-sfx-dev'); }
    if (Q) { var u = location.search.replace(/([?&])sfx=[^&]*&?/, '$1').replace(/[?&]$/, ''); history.replaceState(null, '', location.pathname + u + location.hash); }
  } catch (e) {}
  function stored() { try { return localStorage.getItem('zh-sfx'); } catch (e) { return null; } }
  function on() { return stored() !== '0'; }   /* on for everyone unless switched off in Settings */

  var AC = null, master = null;
  function ctx() {
    if (!AC) {
      try {
        AC = new (window.AudioContext || window.webkitAudioContext)();
        master = AC.createGain(); master.gain.value = 0.4;   /* quiet on purpose: it must never be the first thing a learner notices */
        var soft = AC.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 2600; soft.Q.value = .4;   /* takes the sharp edge off */
        var comp = AC.createDynamicsCompressor(); master.connect(soft); soft.connect(comp); comp.connect(AC.destination);
      } catch (e) { return null; }
    }
    if (AC.state === 'suspended') { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  /* one soft note: type, start frequency (slides to f2), start time, length, volume */
  function note(f, t0, len, type, vol, f2) {
    var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + 0.01 + t0;
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.1, t + Math.min(0.03, len / 2));
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + len + 0.05);
  }
  /* filtered noise burst (swooshes, crunches, applause) */
  function hiss(t0, len, freq, q, vol, type) {
    var n = Math.max(1, Math.floor(AC.sampleRate * len)), buf = AC.createBuffer(1, n, AC.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 1.5);
    var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), t = AC.currentTime + 0.01 + t0;
    s.buffer = buf; f.type = type || 'bandpass'; f.frequency.value = freq; f.Q.value = q || 1;
    g.gain.value = vol || 0.1; s.connect(f); f.connect(g); g.connect(master); s.start(t);
  }

  var SND = {
    tap:     { en: 'Button tap', ru: 'Нажатие кнопки', w: ['Any button or tile (when it has no own sound)', 'Любая кнопка или плитка (если нет своего звука)'], f: function () { note(440, 0, .11, 'sine', .07, 340); } },
    nav:     { en: 'New page', ru: 'Новая страница', w: ['Opening Settings, Profile, a lesson list, a level…', 'Открытие настроек, профиля, списка уроков, уровня…'], f: function () { note(392, 0, .1, 'sine', .08); note(494, .06, .1, 'sine', .08); note(587, .12, .16, 'sine', .08); } },
    back:    { en: 'Back', ru: 'Назад', w: ['The Back button (in the app and on the phone)', 'Кнопка «Назад» (в приложении и на телефоне)'], f: function () { note(400, 0, .13, 'sine', .1, 260); } },
    open:    { en: 'Menu / window opens', ru: 'Открытие меню / окна', w: ['Side menu, pop-up windows, the language sheet', 'Боковое меню, всплывающие окна, выбор языка'], f: function () { note(480, 0, .08, 'sine', .08); note(680, .07, .1, 'sine', .08); } },
    close:   { en: 'Menu / window closes', ru: 'Закрытие меню / окна', w: ['Closing the side menu or a window', 'Закрытие меню или окна'], f: function () { note(640, 0, .08, 'sine', .07); note(450, .07, .1, 'sine', .07); } },
    on:      { en: 'Switch on', ru: 'Переключатель включён', w: ['Switches and ticks (Settings, goal…)', 'Переключатели и галочки (настройки, цель…)'], f: function () { note(520, 0, .1, 'sine', .035); } },
    off:     { en: 'Switch off', ru: 'Переключатель выключен', w: ['Turning a switch off', 'Выключение переключателя'], f: function () { note(400, 0, .1, 'sine', .03); } },
    lock:    { en: 'Locked', ru: 'Закрыто', w: ['Tapping a locked lesson or grammar step', 'Нажатие на закрытый урок или тему грамматики'], f: function () { note(150, 0, .13, 'triangle', .14, 110); note(120, .1, .12, 'triangle', .1, 90); } },
    done:    { en: 'Step finished', ru: 'Шаг завершён', w: ['Finishing a lesson bite', 'Завершение части урока'], f: function () { [523.25, 659.25, 783.99].forEach(function (f, i) { note(f, i * .09, .28, 'triangle', .09); }); note(1046.5, .27, .5, 'sine', .07); } },
    coin:    { en: 'Coin (purchase)', ru: 'Монетка (покупка)', w: ['Buying something in the Store', 'Покупка в магазине'], f: function () { note(1175, 0, .7, 'sine', .08); note(2350, 0, .45, 'sine', .03); note(3243, 0, .25, 'sine', .015); } },
    star:    { en: 'Stars received', ru: 'Получены звёзды', w: ['Stars from the owner, a gift, a goal reached', 'Звёзды от владельца, подарок, цель выполнена'], f: function () { [784, 988, 1175, 1568].forEach(function (f, i) { note(f, i * .07, .3, 'sine', .08); note(f * 2, i * .07, .18, 'sine', .025); }); } },
    pop:     { en: 'Panda squeak', ru: 'Писк панды', w: ['Touching the panda', 'Касание панды'], f: function () { note(700, 0, .08, 'sine', .1, 1100); note(900, .07, .06, 'sine', .07, 1300); } },
    munch:   { en: 'Panda munch', ru: 'Панда жуёт', w: ['The panda eating', 'Панда ест'], f: function () { for (var i = 0; i < 3; i++) { note(230 - i * 15, i * .12, .1, 'sine', .13, 150); note(460 - i * 30, i * .12, .05, 'sine', .03); } } },
    achieve: { en: 'Achievement!', ru: 'Достижение!', w: ['The certificate with fireworks', 'Сертификат с салютом'], f: function () {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { note(f, i * .12, i === 3 ? 1 : .32, 'triangle', .1); note(f * 2, i * .12, .25, 'sine', .03); });
      note(1318.5, .5, .9, 'sine', .06); note(1568, .62, .9, 'sine', .05);
      for (var i = 0; i < 14; i++) hiss(.45 + i * .07 + Math.random() * .05, .09, 1800 + Math.random() * 2500, 1.2, .07 + Math.random() * .05);   /* a little applause */
    } }
  };
  var ORDER = ['tap', 'nav', 'back', 'open', 'close', 'on', 'off', 'lock', 'done', 'coin', 'star', 'pop', 'munch', 'achieve'];

  var tapT = 0, lastBack = 0, lastAt = {};
  function play(name, force) {
    if (!force && !on()) return;
    var s = SND[name]; if (!s || !ctx()) return;
    var now = Date.now(); if (!force && lastAt[name] && now - lastAt[name] < 60) return; lastAt[name] = now;
    if (name !== 'tap') { clearTimeout(tapT); tapT = 0; }       /* a special sound replaces the plain tap */
    try { s.f(); } catch (e) {}
  }
  window.zhSfx = { play: play, on: on, names: ORDER };

  /* ----- automatic sounds ----- */
  var TAPPABLE = 'button,.item,a[href],[role="button"],summary,.goal,.shit,.dr-item';
  document.addEventListener('click', function (e) {
    if (!on()) return;
    var el = e.target.closest && e.target.closest(TAPPABLE);
    if (!el || el.disabled || el.closest('.sfxlist')) return;
    if (el.id === 'back' || el.classList.contains('obbk')) { lastBack = Date.now(); play('back'); return; }
    if (el.matches('input[type=checkbox],.sw,[role=switch]')) return;
    clearTimeout(tapT); tapT = setTimeout(function () { tapT = 0; play('tap'); }, 0);
  }, true);
  document.addEventListener('change', function (e) {
    var t = e.target; if (on() && t && t.type === 'checkbox' && !(t.closest && t.closest('.sfxlist'))) play(t.checked ? 'on' : 'off');
  }, true);

  var _show = show;
  show = function (v) {
    var changed = v !== current;
    _show(v);
    if (changed && Date.now() - lastBack > 150) play('nav');
  };
  /* the side menu */
  var dr = document.getElementById('drawer');
  if (dr) new MutationObserver(function () { play(dr.classList.contains('on') ? 'open' : 'close'); }).observe(dr, { attributes: true, attributeFilter: ['class'] });
  /* pop-up windows (.ov) */
  new MutationObserver(function (list) {
    if (!on()) return;
    list.forEach(function (m) {
      [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && n.classList && n.classList.contains('ov')) play('open'); });
      [].forEach.call(m.removedNodes, function (n) { if (n.nodeType === 1 && n.classList && n.classList.contains('ov')) play('close'); });
    });
  }).observe(document.body, { childList: true });
  /* the certificate (celebrate.js asks for it; its old chime stays quiet while the trial is on) */
  window.__zhSfxAchieve = function () { if (!on()) return false; play('achieve'); return true; };

  /* ----- Settings: switch + test list (only when the trial link was used) ----- */
  var TXT = {
    t: ['Sound effects', 'Звуковые эффекты'], d: ['Soft sounds for taps, pages and achievements', 'Мягкие звуки нажатий, страниц и достижений'],
    test: ['Test all sounds', 'Проверить все звуки'], testd: ['Play every sound and see where it is used', 'Проиграть каждый звук и где он используется'],
    close: ['Close', 'Закрыть']
  };
  Object.keys(TXT).forEach(function (k) { S2('sfx_' + k, TXT[k][0], TXT[k][1]); });
  function row(parent, before) {
    var r = mk('div'); r.style.cssText = 'display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin-top:10px;padding:14px 16px;border-radius:16px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:inherit;text-align:left';
    parent.insertBefore(r, before); return r;
  }
  function lines(a, b) { var l = mk('span'); l.style.cssText = 'flex:1;display:flex;flex-direction:column'; var x = mk('b'); var y = mk('small'); y.style.cssText = 'font-size:13px;color:var(--muted);font-weight:500'; l.append(x, y); l.set = function () { x.textContent = t2(a); y.textContent = t2(b); }; l.set(); return l; }
  function openTest() {
    var ov = mk('div', 'ov sfxlist'), m = mk('div', 'mdl'); ov.appendChild(m); m.style.cssText = 'width:min(560px,96vw);max-height:90vh;overflow-y:auto';
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    var h = mk('div'); h.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:6px';
    var tt = mk('h3', 'sec', t2('sfx_test')); tt.style.cssText = 'flex:1;margin:0'; var cl = mk('button', 'start ghost', t2('sfx_close')); cl.style.cssText = 'width:auto;margin:0;padding:8px 14px'; cl.addEventListener('click', function () { ov.remove(); });
    h.append(tt, cl); m.appendChild(h);
    ORDER.forEach(function (k) {
      var s = SND[k], r = mk('div'); r.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid var(--line)';
      var b = mk('button', 'start', '▶'); b.style.cssText = 'width:48px;margin:0;padding:10px 0;flex:none'; b.addEventListener('click', function () { play(k, true); });
      var l = mk('span'); l.style.cssText = 'display:flex;flex-direction:column'; var i = lang === 'ru' ? 1 : 0;
      l.append(mk('b', '', s[i ? 'ru' : 'en']), mk('small', '', s.w[i])); l.lastChild.style.cssText = 'font-size:13px;color:var(--muted)';
      r.append(b, l); m.appendChild(r);
    });
    document.body.appendChild(ov);
  }
  var set = document.getElementById('settings');
  if (set) {
    var anchor = set.querySelector('.igrow') || null;
    var r1 = row(set, anchor), l1 = lines('sfx_t', 'sfx_d'); var sw = document.createElement('input'); sw.type = 'checkbox'; sw.checked = on(); sw.style.cssText = 'width:24px;height:24px;flex:none';
    sw.addEventListener('change', function () { try { localStorage.setItem('zh-sfx', sw.checked ? '1' : '0'); } catch (e) {} if (sw.checked) play('on', true); });
    r1.append(l1, sw);
    var l2 = null;
    if (localStorage.getItem('zh-sfx-dev') === '1') { var r2 = row(set, anchor); l2 = lines('sfx_test', 'sfx_testd'); r2.style.cursor = 'pointer'; r2.append(l2, mk('span', '', '🔊')); r2.addEventListener('click', openTest); }   /* owner's list: open the app with ?sfx=1 */
    var _al = applyLang; applyLang = function () { _al.apply(this, arguments); l1.set(); if (l2) l2.set(); };
  }
})();
