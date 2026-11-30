/* ===== gate: features that need Google sign-in (final exams, Translator, Settings, stroke-order animations)
   and features that need the internet (stroke-order animations, pronunciation). Lessons stay free. ===== */
(function () {
  S2('gt_title', 'Sign in to continue', 'Войдите, чтобы продолжить');
  S2('gt_exam', 'Final exams are available after you sign in with Google. Signing in also keeps your progress safe online.', 'Итоговые экзамены доступны после входа через Google. Вход также сохраняет ваш прогресс онлайн.');
  S2('gt_trans', 'The Translator is available after you sign in with Google.', 'Переводчик доступен после входа через Google.');
  S2('gt_settings', 'Settings are available after you sign in with Google.', 'Настройки доступны после входа через Google.');
  S2('gt_strokes', 'Stroke-order animations are available after you sign in with Google.', 'Анимация порядка черт доступна после входа через Google.');
  S2('gt_later', 'Not now', 'Не сейчас');
  S2('gt_stkoff', 'Stroke-order animations need an internet connection. Connect to the internet to watch them.', 'Для анимации порядка черт нужен интернет. Подключитесь к интернету, чтобы её посмотреть.');
  S2('gt_stkin', 'Sign in with Google to watch how this character is written, stroke by stroke.', 'Войдите через Google, чтобы посмотреть, как пишется этот иероглиф, черта за чертой.');
  S2('gt_audoff', 'Pronunciation needs an internet connection.', 'Для произношения нужен интернет.');

  function canGate() { return typeof window.__zhSignIn === 'function'; }   /* sign-in not available: never lock */
  window.zhSignedIn = function () { return !canGate() || !!(window.__zhUser && window.__zhUser()); };
  window.zhOnline = function () { return navigator.onLine !== false; };

  /* ---- the "Sign in to continue" window ---- */
  var css = document.createElement('style');
  css.textContent = '.gtw{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(0,0,0,.45)}' +
    '.gtw .gtc{width:100%;max-width:380px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:22px 20px 18px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}' +
    '.gtw .gti{font-size:34px;line-height:1}.gtw h3{margin:10px 0 6px;font-size:19px}.gtw p{margin:0 0 16px;color:var(--muted);font-size:15px;line-height:1.45}' +
    '.gtw .gtl{display:block;margin:12px auto 0;background:none;border:0;color:var(--muted);font:inherit;font-size:14px;cursor:pointer;padding:6px 10px}' +
    '.gtlock{margin:6px 0 4px;padding:14px 16px;border:1px dashed var(--line);border-radius:14px;background:color-mix(in srgb,var(--ink) 3%,var(--surface))}' +
    '.gtlock p{margin:0 0 10px;color:var(--muted);font-size:14px;line-height:1.45}.gtlock p:last-child{margin-bottom:0}';
  document.head.appendChild(css);
  var openW = null;
  function closeW() { if (openW) { openW.remove(); openW = null; } }
  window.zhNeedSignIn = function (kind) {
    closeW();
    var w = document.createElement('div'); w.className = 'gtw'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    var c = document.createElement('div'); c.className = 'gtc';
    var ic = document.createElement('div'); ic.className = 'gti'; ic.textContent = '🔒';
    var h = document.createElement('h3'); h.textContent = t2('gt_title');
    var p = document.createElement('p'); p.textContent = t2('gt_' + kind);
    var b = window.__zhGoogleBtn(function () { closeW(); window.__zhSignIn(); });
    var l = document.createElement('button'); l.type = 'button'; l.className = 'gtl'; l.textContent = t2('gt_later'); l.addEventListener('click', closeW);
    w.addEventListener('click', function (e) { if (e.target === w) closeW(); });
    c.append(ic, h, p, b, l); w.appendChild(c); document.body.appendChild(w); openW = w;
  };

  /* ---- pages that need sign-in ---- */
  function kindOf(v) { v = v || ''; return v === 'translator' ? 'trans' : v === 'settings' ? 'settings' : v.indexOf('exam:') === 0 ? 'exam' : ''; }
  var pending = null;
  var _showGate = show;
  show = function (v) {
    var k = kindOf(v);
    if (k && canGate() && !zhSignedIn()) {
      if (window.__zhAuthKnown && !window.__zhAuthKnown()) { pending = v; return; }   /* still checking the saved sign-in */
      zhNeedSignIn(k); return;
    }
    _showGate(v);
  };

  /* ---- stroke-order animations: signed in AND online ---- */
  window.zhStrokesOK = function () { return zhSignedIn() && zhOnline(); };
  window.zhStrokeLock = function () {
    var box = mk('div', 'gtlock');
    if (!zhSignedIn()) {
      box.appendChild(mk('p', '', t2('gt_stkin')));
      box.appendChild(window.__zhGoogleBtn(function () { window.__zhSignIn(); }));
    } else box.appendChild(mk('p', '', t2('gt_stkoff')));
    return box;
  };

  /* ---- pronunciation: off without internet ---- */
  var lastWarn = 0;
  window.zhNoAudio = function () {
    if (zhOnline()) return false;
    if (Date.now() - lastWarn > 1500) { lastWarn = Date.now(); say2(t2('gt_audoff')); }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    return true;
  };

  /* redraw the page when sign-in or the connection changes, so locks open or close at once */
  function refresh() {
    if (pending && window.__zhAuthKnown && window.__zhAuthKnown()) { var v = pending; pending = null; show(v); return; }
    var cur = typeof current === 'string' ? current : '';
    if (cur.indexOf('hz:') === 0 || cur === 'writing' || cur.indexOf('writing:') === 0) { try { show(cur); } catch (e) {} }
    else if (kindOf(cur) && !zhSignedIn()) { try { show(null); } catch (e) {} }
  }
  window.__zhAuthHook = function () { if (zhSignedIn()) closeW(); refresh(); };
  window.addEventListener('online', refresh);
  window.addEventListener('offline', refresh);

  /* phone bars (status / navigation bar) take the page's own background colour, light or dark, instead of red */
  var tc = document.querySelector('meta[name="theme-color"]');
  function paintBars() { var c = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim(); if (tc && c) tc.setAttribute('content', c); }
  paintBars();
  new MutationObserver(function () { setTimeout(paintBars, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintBars); } catch (e) {}
})();
