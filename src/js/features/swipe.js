/* ===== Swipe between the three bottom tabs: Home <-> Settings <-> Profile =====
   Swipe left = next tab (Home -> Settings -> Profile), swipe right = previous. Only on those three screens, only for
   clear sideways swipes, and never while something else is open (menu, pop-up, lesson, guide), or when the finger
   starts on something that moves sideways itself (scrolling rows, sliders, the pen / writing pads, text boxes). */
(function () {
  var ORDER = [null, 'settings', 'profile'];
  var x0 = 0, y0 = 0, t0 = 0, ok = false;

  function blocked(el) {
    if (!el || !el.closest) return true;
    if (el.closest('input,textarea,select,canvas,svg[data-pad],[contenteditable],[data-noswipe],.pzstage,.pdsheet,.btsheet,.cppath')) return true;
    for (var n = el; n && n !== document.body; n = n.parentElement) {          /* anything that scrolls sideways */
      if (n.scrollWidth > n.clientWidth + 4) { var ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
    }
    return false;
  }
  function busy() {
    if (document.querySelector('.ov,.gdov,.btwrap,.gtw,.lgback:not([hidden]),.cert,.pdsheet,.btsheet')) return true;
    var dr = document.getElementById('drawer'); if (dr && dr.classList.contains('on')) return true;
    var w = document.getElementById('welcome'); if (w && !w.hidden) return true;
    var cm = document.getElementById('certModal'); if (cm && !cm.hidden) return true;
    if (document.body.classList.contains('nsplit')) return true;
    return false;
  }
  function idx() { var c = typeof current === 'undefined' ? null : current; return ORDER.indexOf(c || null); }

  document.addEventListener('touchstart', function (e) {
    ok = false;
    if (e.touches.length !== 1 || idx() < 0 || busy() || blocked(e.target)) return;
    var t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); ok = true;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!ok) return; ok = false;
    var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.55 || Date.now() - t0 > 800) return;
    var i = idx(), j = i + (dx < 0 ? 1 : -1); if (j < 0 || j >= ORDER.length) return;
    show(ORDER[j]);
    var m = document.querySelector('main');
    if (m && m.animate) m.animate([{ opacity: .35, transform: 'translateX(' + (dx < 0 ? 28 : -28) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
  }, { passive: true });
  document.addEventListener('touchcancel', function () { ok = false; }, { passive: true });
})();
