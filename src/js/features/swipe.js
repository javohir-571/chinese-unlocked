/* ===== Swiping =====
   1) Home <-> Settings <-> Profile: the page follows the finger; let go past a third of the screen (or flick fast) and it
      slides out while the next one slides in from the side. Not far enough: it springs back.
   2) On Home, swiping to the right pulls the left side menu out under the finger (Settings, Friends, Productivity...);
      an open side menu closes by swiping it back to the left.
   Never while a pop-up, lesson, guide or text box is involved, or when the finger starts on something that scrolls
   sideways itself (scrolling rows, sliders, writing pads). */
(function () {
  var sty = document.createElement('style');   /* the sideways overflow is hidden for good: switching it on and off during a swipe made the phone re-measure the page (flicker, lag) */
  sty.textContent = 'html,body{overflow-x:hidden;overflow-x:clip;max-width:100vw}main.swclip{overflow-x:hidden;overflow-x:clip}' +
    /* while something moves under the finger, the snow, the lights and the small panda stand still, so the phone only has the swipe to draw */
    '.swmove .nysnow i,.swmove .nygar i,.swmove .pzmini,.swmove .pzmini *{animation-play-state:paused!important}';
  document.head.appendChild(sty);
  var ORDER = [null, 'settings', 'profile'];
  var st = null, W = 375;

  function blocked(el) {
    if (!el || !el.closest) return true;
    if (el.closest('input,textarea,select,canvas,svg[data-pad],[contenteditable],[data-noswipe],.pzstage,.pdsheet,.btsheet,.cppath')) return true;
    for (var n = el; n && n !== document.body; n = n.parentElement) {          /* anything that scrolls sideways */
      if (n.scrollWidth > n.clientWidth + 4) { var ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') return true; }
    }
    return false;
  }
  function drawerOn() { var d = document.getElementById('drawer'); return !!(d && d.classList.contains('on')); }
  function busy() {
    if (document.querySelector('.ov,.gdov,.btwrap,.gtw,.lgback:not([hidden]),.pdsheet,.btsheet')) return true;
    var w = document.getElementById('welcome'); if (w && !w.hidden) return true;
    var cm = document.getElementById('certModal'); if (cm && !cm.hidden) return true;
    return document.body.classList.contains('nsplit');
  }
  function idx() { var c = typeof current === 'undefined' ? null : current; return ORDER.indexOf(c || null); }
  function main() { return document.querySelector('main'); }
  function still(on) { document.documentElement.classList.toggle('swmove', on); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  /* ----- the side menu follows the finger ----- */
  function drawerDrag(dx, opening) {
    var d = document.getElementById('drawer'), sc = document.getElementById('scrim'); if (!d) return;
    var dw = d.offsetWidth || 300, p;
    if (opening) p = clamp(dx / dw, 0, 1); else p = clamp(1 + dx / dw, 0, 1);    /* 0 = closed, 1 = open */
    d.style.transition = 'none'; d.style.visibility = 'visible'; d.style.transform = 'translateX(' + (-(1 - p) * 105) + '%)';
    if (sc) { sc.style.transition = 'none'; sc.style.visibility = 'visible'; sc.style.opacity = String(p); }
  }
  function drawerEnd(open) {
    still(false);
    var d = document.getElementById('drawer'), sc = document.getElementById('scrim'); if (!d) return;
    ['transition', 'visibility', 'transform'].forEach(function (k) { d.style[k] = ''; });
    if (sc) ['transition', 'visibility', 'opacity'].forEach(function (k) { sc.style[k] = ''; });
    var is = drawerOn();
    if (open !== is) { var mb = document.getElementById('menuBtn'); if (mb) mb.click(); }      /* the normal open / close, so everything else stays in step */
  }

  /* the red tab marker glides with the finger, the bar itself never moves or hides */
  var TABS = ['tabMenu', 'tabSettings', 'tabProfile'];
  var PG = null;
  function pillGeo() {   /* measured once per swipe, not on every finger move */
    var pl = document.querySelector('.pill'), i = idx(); if (!pl || i < 0) return null;
    var g = { pl: pl, i: i, pos: TABS.map(function (id) { var e = document.getElementById(id); return e ? [e.offsetLeft, e.offsetTop] : [0, 0]; }) };
    return g;
  }
  function pillFollow(dx) {
    if (!PG) PG = pillGeo(); if (!PG) return;
    var j = PG.i + (dx < 0 ? 1 : -1); if (j < 0 || j >= TABS.length) return;
    var a = PG.pos[PG.i], b = PG.pos[j], p = clamp(Math.abs(dx) / W, 0, 1);
    PG.pl.style.transition = 'none';
    PG.pl.style.transform = 'translate(' + (a[0] + (b[0] - a[0]) * p) + 'px,' + a[1] + 'px)';
  }
  function pillBack() { PG = null; var pl = document.querySelector('.pill'); if (pl) { pl.style.transition = ''; if (typeof movePill === 'function') movePill(); } }

  /* ----- page follows the finger ----- */
  /* The page is moved with "left", not with a transform: a transform turns the whole tall page into one huge graphics layer, and phones
     then throw away the other layers (the top and bottom bars blink out). Moving with "left" keeps everything on the normal layers. */
  /* next frame, with a timer as a back-up (a hidden or busy page may not run animation frames) */
  function sched(fn) { var d = false; function once() { if (d) return; d = true; fn(performance.now()); } requestAnimationFrame(once); setTimeout(once, 48); }
  var raf = 0, pendDx = 0;
  /* Only the things INSIDE main move, and main itself clips them: nothing ever sticks out past the screen edge, so the phone never widens the
     page (which is what pushed the top and bottom bars out of place). */
  function setX(m, x) {
    if (!m.classList.contains('swclip')) m.classList.add('swclip');
    for (var i = 0; i < m.children.length; i++) { var c = m.children[i]; if (c.hidden) continue; c.style.position = 'relative'; c.style.left = x + 'px'; }
  }
  function clearX(m) {
    still(false); m.classList.remove('swclip');
    for (var i = 0; i < m.children.length; i++) { var c = m.children[i]; c.style.left = ''; c.style.position = ''; }
  }
  function pageDrag(dx) {
    pendDx = dx; if (raf) return;
    raf = 1;
    sched(function () {
      if (!raf) return; raf = 0; var m = main(); if (!m) return;
      setX(m, pendDx); pillFollow(pendDx);
    });
  }
  function tween(m, from, to, ms, ease, done) {
    var t0 = performance.now(), live = true;
    function step(now) {
      if (!live) return;
      var k = Math.min(1, (now - t0) / ms), e = ease(k);
      setX(m, from + (to - from) * e);
      if (k < 1) sched(step); else done && done();
    }
    sched(step);
    return function () { live = false; };
  }
  /* waits until the new page has been laid out and painted once (and the little jobs show() leaves for right after it are done) */
  function settled(fn) { sched(function () { setTimeout(function () { sched(fn); }, 0); }); }
  var going = false, stopMove = null;   /* going = the old page is on its way out or the next one is being built */
  function outE(k) { return k * k; }
  function inE(k) { return 1 - Math.pow(1 - k, 3); }
  function pageSpring(dx) {
    var m = main(); if (!m) return;
    pillBack();
    stopMove = tween(m, dx, 0, 220, inE, function () { stopMove = null; clearX(m); });
  }
  function pageGo(dx, to) {
    var m = main(); if (!m) return;
    var dir = dx < 0 ? -1 : 1, from = -dir * W * .6;
    going = true;
    tween(m, dx, dir * W, 170, outE, function () {
      /* The next page is built while nothing moves: put it at its starting place, let the phone draw it, and only then slide it in.
         zhSwipeShow: no page animation of its own on top of the slide (it moved the whole tall page as one layer, see above). */
      window.zhSwipeShow = true;
      try { show(to); } catch (err) { going = false; clearX(m); pillBack(); throw err; } finally { window.zhSwipeShow = false; }
      setX(m, from); pillBack();
      settled(function () {
        going = false;
        stopMove = tween(m, from, 0, 260, inE, function () { stopMove = null; clearX(m); });
      });
    });
  }

  document.addEventListener('touchstart', function (e) {
    if (st && st.mode) finish(true);   /* a second finger: the page goes back to its place */
    st = null; PG = null;
    if (e.touches.length !== 1 || going) return;
    var t = e.touches[0], dOn = drawerOn();
    if (dOn) { st = { x: t.clientX, y: t.clientY, t: Date.now(), mode: null, kind: 'close' }; return; }
    if (idx() < 0 || busy() || blocked(e.target)) return;
    W = window.innerWidth || 375;
    st = { x: t.clientX, y: t.clientY, t: Date.now(), mode: null, kind: 'page' };
  }, { passive: true });

  document.addEventListener('touchmove', function (e) {
    if (!st) return;
    var t = e.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y;
    if (!st.mode) {
      if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
      if (Math.abs(dx) < Math.abs(dy) * 1.3) { st = null; return; }                 /* mostly vertical: normal scrolling */
      if (st.kind === 'close') { if (dx > 0) { st = null; return; } st.mode = 'drawerclose'; }
      else {
        var i = idx(), j = i + (dx < 0 ? 1 : -1);
        if (j >= 0 && j < ORDER.length) st.mode = 'page';
        else if (i === 0 && dx > 0) st.mode = 'draweropen';
        else { st = null; return; }
      }
    }
    if (e.cancelable) e.preventDefault();
    if (st.dx == null) {   /* the first step of this swipe: a page still sliding from the last one is put in place first */
      if (stopMove) { stopMove(); stopMove = null; var m1 = main(); if (m1) clearX(m1); }
      still(true);
    }
    st.dx = dx; st.last = { x: t.clientX, t: Date.now() };
    if (st.mode === 'page') pageDrag(dx);
    else if (st.mode === 'draweropen') drawerDrag(dx, true);
    else drawerDrag(dx, false);
  }, { passive: false });

  function finish(cancel) {
    var s = st; st = null;
    if (raf) { raf = 0; if (s && s.mode === 'page') { var m0 = main(); if (m0) setX(m0, pendDx); } }
    if (!s || !s.mode) return;
    var dx = s.dx || 0, dt = Math.max(1, Date.now() - s.t), v = dx / dt;           /* px per ms */
    var far = Math.abs(dx) > W * 0.28 || (Math.abs(v) > 0.45 && Math.abs(dx) > 40);
    if (cancel) far = false;
    if (s.mode === 'page') {
      var j = idx() + (dx < 0 ? 1 : -1);
      if (far && j >= 0 && j < ORDER.length) pageGo(dx, ORDER[j]); else pageSpring(dx);
    } else if (s.mode === 'draweropen') {
      drawerEnd(far && dx > 0);
    } else {
      drawerEnd(!(far && dx < 0));
    }
  }
  document.addEventListener('touchend', function () { finish(false); }, { passive: true });
  document.addEventListener('touchcancel', function () { finish(true); }, { passive: true });
})();

