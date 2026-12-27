/* ===== Opened inside Instagram, Facebook, TikTok...: "Open the app in Chrome / Safari" =====
   Links tapped in those apps open in the app's own small browser. Google refuses its sign-in there
   (disallowed_useragent), and what is learned there is stored apart from the learner's normal browser.
   So: a small line on the very first welcome screen (onboard.js) and this window instead of the Google sign-in (openPrivacy
   in cloud.js). Nothing is blocked, nothing is stored, and normal browsers / the installed app never see it (zhInApp.app = null).
   Which "open outside" link works in which app: github.com/shalanah/inapp-debugger (tested by its author, no official
   promise by Instagram), so the menu way and "Copy link" are always shown too. */
(function () {
  S2('ia_t', 'Open the app in %b%', 'Откройте приложение в %b%');
  S2('ia_no', 'Google sign-in doesn’t work inside %n%.', 'Вход через Google не работает внутри %n%.');
  S2('ia_may', 'Google sign-in may not work inside %n%.', 'Вход через Google может не работать внутри %n%.');
  S2('ia_pr', 'Progress made here won’t show up in %b%.', 'Прогресс отсюда не появится в %b%.');
  S2('ia_this', 'this app', 'этого приложения');
  S2('ia_go', 'Open in browser', 'Открыть в браузере');
  S2('ia_else', 'Nothing happened?', 'Ничего не произошло?');
  S2('ia_menu', 'Tap %d% at the top and choose “%m%”.', 'Нажмите %d% вверху и выберите «%m%».');
  S2('ia_m1', 'Open in external browser', 'Открыть во внешнем браузере');
  S2('ia_m2', 'Open in browser', 'Открыть в браузере');
  S2('ia_copy', 'Copy link', 'Скопировать ссылку');
  S2('ia_ok', 'Link copied. Paste it in %b%.', 'Ссылка скопирована. Вставьте её в %b%.');
  S2('ia_here', 'Try to sign in here', 'Попробовать войти здесь');
  S2('ia_later', 'Not now', 'Не сейчас');
  S2('ia_row', 'Open in %b% to keep your progress', 'Откройте в %b%, чтобы сохранить прогресс');

  /* {k: which app, n: its name, sure: Google certainly refuses there, ios} or null in a normal browser */
  function detect(ua, w) {
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && w.navigator && w.navigator.maxTouchPoints > 1), and = /Android/.test(ua);
    if (!ios && !and) return null;
    function r(k, n, sure) { return { k: k, n: n, sure: sure, ios: ios }; }
    if (/\bInstagram[ \/]\d/.test(ua)) return r('ig', 'Instagram', true);
    if (/\bBarcelona \d/.test(ua)) return r('threads', 'Threads', true);
    /* Messenger often calls itself Facebook, but then without the "IABMV" mark (FBAN/EMA = Facebook Lite) */
    if (/\bFB[A-Z_]+\/Messenger/i.test(ua) || (/\bFB(_IAB|AN)\//.test(ua) && !/IABMV|FBAN\/EMA/.test(ua))) return r('msg', 'Messenger', true);
    if (/\bFB(_IAB|AN|AV)\/|\bMetaIAB\b/.test(ua)) return r('fb', 'Facebook', true);
    if (/musical_ly|BytedanceWebview/i.test(ua)) return r('tt', 'TikTok', true);
    if (/\bSnapchat\//.test(ua)) return r('snap', 'Snapchat', true);
    if ('TelegramWebview' in w || 'TelegramWebviewProxy' in w || 'TelegramWebviewProxyProto' in w) return r('tg', 'Telegram', false);   /* looks like plain Chrome / Safari otherwise */
    if (and && /; wv\)/.test(ua)) return r('', '', false);   /* some other app's built-in browser */
    return null;
  }
  var app = detect(navigator.userAgent, window);

  function link() {   /* the plain address; a waiting friend invite travels along */
    var c = ''; try { c = localStorage.getItem('zh-invite') || ''; } catch (e) {}
    return location.origin + location.pathname.replace(/index\.html$/, '') + (/^[A-Z0-9]{8}$/.test(c) ? '?invite=' + c : '');
  }
  function outLink(a, u) {   /* a link that leaves the app for the phone's browser, '' where none is known to work */
    if (!a.ios) return /^(ig|threads|fb|msg|tg)$/.test(a.k) ? u.replace(/^(https?):(.*)$/, 'intent:$2#Intent;scheme=$1;end') : '';
    var own = { ig: 'instagram', threads: 'barcelona', msg: 'fb-messenger' }[a.k];
    return own ? own + '://extbrowser/?url=' + encodeURIComponent(u) : /^(fb|tg)$/.test(a.k) ? 'x-safari-' + u : '';
  }
  function txt(k) {
    return t2(k).replace('%b%', app.ios ? 'Safari' : 'Chrome').replace('%n%', app.n || t2('ia_this')).replace('%d%', app.ios ? '•••' : '⋮')
      .replace('%m%', t2(/^(ig|threads|fb|msg)$/.test(app.k) ? 'ia_m1' : 'ia_m2'));
  }

  var css = document.createElement('style');
  css.textContent = '.iaw{text-align:center;max-height:calc(100vh - 20px);overflow-y:auto}.iaw h3{margin:0 0 8px;font-size:20px;line-height:1.25}.iaw p{margin:0;font-size:15px;line-height:1.45;color:var(--muted)}' +
    '.iaw .start{display:block;box-sizing:border-box;margin:16px 0 0;text-align:center;text-decoration:none}' +
    '.iaw .iahow{margin-top:16px;padding:12px 14px;border-radius:14px;background:color-mix(in srgb,var(--ink) 5%,var(--surface));color:var(--ink)}.iaw .iahow b{display:block}' +
    '.iaw .start.iacp{margin-top:10px;background:transparent;color:var(--ink);border:1px solid var(--line);box-shadow:none}' +
    '.iaw .iaurl{margin-top:10px;font-size:14px;text-align:center}' +
    '.iaw .ialn{display:block;margin:10px auto 0;padding:8px 10px;background:none;border:0;font:inherit;font-size:14px;color:var(--muted);cursor:pointer}' +
    '.iarow{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:11px 12px;font:inherit;font-size:14px;font-weight:700;line-height:1.3;color:var(--ink);background:color-mix(in srgb,var(--seal) 9%,var(--surface));border:1px solid color-mix(in srgb,var(--seal) 35%,var(--line));border-radius:14px;cursor:pointer}' +
    '.iarow span{text-wrap:balance}.iarow i{font-style:normal;color:var(--seal)}';
  document.head.appendChild(css);

  function copy(u, m) {
    function ok() { say2(txt('ia_ok')); }
    function old() {   /* many built-in browsers refuse the modern way: copy from a visible box, which the learner can also copy by hand */
      var i = m.querySelector('.iaurl');
      if (!i) { i = mk('input', 'input iaurl'); i.readOnly = true; i.value = u; i.setAttribute('aria-label', t2('ia_copy')); m.insertBefore(i, m.querySelector('.iacp').nextSibling); }
      i.focus(); i.setSelectionRange(0, u.length);
      var done = false; try { done = document.execCommand('copy'); } catch (e) {}
      if (done) { i.remove(); ok(); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, old); else old();
  }

  /* the window; here() = go on with the sign-in anyway, offered only where it might work */
  function open(here) {
    if (!app) return false;
    var u = link(), out = outLink(app, u), ov = mk('div', 'ov'), m = mk('div', 'mdl iaw'); ov.appendChild(m);
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    function close() { ov.remove(); }
    function lnk(k, f) { var b = mk('button', 'ialn', t2(k)); b.type = 'button'; b.addEventListener('click', function () { close(); if (f) f(); }); m.appendChild(b); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    m.append(mk('h3', '', txt('ia_t')), mk('p', '', txt(app.sure ? 'ia_no' : 'ia_may') + ' ' + txt('ia_pr')));
    if (out) { var go = mk('a', 'start', t2('ia_go')); go.href = out; m.appendChild(go); }
    var how = mk('p', 'iahow'); if (out) how.appendChild(mk('b', '', t2('ia_else'))); how.appendChild(document.createTextNode(txt('ia_menu'))); m.appendChild(how);
    var cp = mk('button', 'start iacp', t2('ia_copy')); cp.type = 'button'; cp.addEventListener('click', function () { copy(u, m); }); m.appendChild(cp);
    if (!app.sure && here) lnk('ia_here', here);
    lnk('ia_later');
    document.body.appendChild(ov);
    return true;
  }
  /* the line on the first welcome screen (null = not needed) */
  function row() {
    if (!app || !app.k) return null;
    var b = mk('button', 'iarow'); b.type = 'button'; b.append(mk('span', '', txt('ia_row')), mk('i', '', '›'));
    b.addEventListener('click', function () { open(); });
    return b;
  }
  window.zhInApp = { app: app, open: open, row: row, detect: detect, outLink: outLink };   /* detect, outLink: for tests */
})();
