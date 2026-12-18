/* ===== The phone's own Back button / swipe ===== (Android back, iPhone edge swipe, browser Back)
   Without this, one press leaves the app. Now every press does what the in-app Back would do: closes the menu or
   a pop-up, steps back one page, goes from Profile / Settings to the main menu; on the main menu the first press shows
   "Press back again to exit" and a second press within 2 seconds really leaves.
   How: the page keeps one extra history entry (a "sentinel") above its first one. A press of Back lands on the first
   entry (popstate); we do the in-app step and put the sentinel back. The sentinel is added on the first touch (browsers
   ignore history entries added by a page nobody has touched). */
(function () {
  S2('bk_exit', 'Press back again to exit', 'Нажмите «Назад» ещё раз, чтобы выйти');
  var armed = false, lastExit = 0;

  function vis(el) { return !!el && !el.hidden && !!(el.offsetParent || getComputedStyle(el).position === 'fixed'); }
  function esc() { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); }

  /* returns true when something was closed / stepped back */
  function step() {
    var g = document.querySelector('.gdov');                       /* app guide */
    if (g) { var sk = g.querySelector('.sk'); if (sk) sk.click(); else g.remove(); return true; }

    var dr = document.getElementById('drawer');                    /* side menu */
    if (dr && dr.classList.contains('on')) { var sc = document.getElementById('scrim'); if (sc) sc.click(); return true; }

    var cm = document.getElementById('certModal');                 /* certificate */
    if (vis(cm)) { var cb = cm.querySelector('button'); var ok = [].slice.call(cm.querySelectorAll('button')).pop(); (ok || cb || cm).click(); return true; }

    var fb = document.getElementById('fbModal');                   /* feedback, language sheet: they close on Escape */
    var lg = document.querySelector('.lgback');
    if (vis(fb) || vis(lg)) { esc(); return true; }

    var ovs = document.querySelectorAll('.ov');                    /* pop-up windows (tap outside = close) */
    for (var i = ovs.length - 1; i >= 0; i--) if (vis(ovs[i]) || ovs[i].offsetParent !== null) { ovs[i].click(); return true; }

    var layer = [].slice.call(document.querySelectorAll('.btwrap,.gtw,.btsheet,.pdsheet')).filter(vis).pop();
    if (layer) {                                                   /* lesson bite, game, sheets: their × button */
      var x = layer.querySelector('.btx') || [].slice.call(layer.querySelectorAll('button')).filter(function (b) { return /^[×✕✖xX]$/.test((b.textContent || '').trim()); })[0];
      if (x) { x.click(); return true; }
    }

    var w = document.getElementById('welcome');
    if (vis(w)) { var bk = w.querySelector('.obbk'); if (bk) { bk.click(); return true; } return false; }   /* first-visit questions */

    var b = document.getElementById('back');
    if (vis(b)) { b.click(); return true; }                        /* the in-app Back, whatever it does on this page */
    if (typeof current !== 'undefined' && current && typeof show === 'function') { show(null); return true; }   /* Profile / Settings -> menu */
    return false;
  }

  function onPop() {
    if (step()) { history.pushState({ zh: 'app' }, '', location.href); return; }
    var now = Date.now();
    if (now - lastExit < 2200) { armed = false; history.back(); return; }      /* second press: leave */
    lastExit = now;
    try { say2(t2('bk_exit')); } catch (e) {}
    history.pushState({ zh: 'app' }, '', location.href);
  }

  function arm() {
    if (armed) return; armed = true;
    try { history.replaceState({ zh: 'base' }, '', location.href); history.pushState({ zh: 'app' }, '', location.href); } catch (e) { armed = false; }
  }
  ['pointerdown', 'touchstart', 'keydown', 'click'].forEach(function (ev) { addEventListener(ev, arm, { once: false, passive: true, capture: true }); });
  addEventListener('popstate', function () { if (armed) onPop(); });
  window.zhBackStep = step;
})();
