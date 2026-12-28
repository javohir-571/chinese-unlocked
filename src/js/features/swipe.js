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
    /* only while it is swiped the page has a layer of its own (moved by the graphics chip, nothing is drawn again); the red marker always has one */
    'main.swclip>*{will-change:transform}.pill{will-change:transform}' +
    /* the small panda's drawn parts (blinking, breathing) would make the phone draw the moving page again on every frame. Its walking and turning
       go on (stopped halfway through a turn it was a thin line), and so do snow and lights (owner's wish) */
    '.swclip .pzmini .pzm *{animation-play-state:paused!important}';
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
    var d = document.getElementById('drawer'), sc = document.getElementById('scrim'); if (!d) return;
    ['transition', 'visibility', 'transform'].forEach(function (k) { d.style[k] = ''; });
    if (sc) ['transition', 'visibility', 'opacity'].forEach(function (k) { sc.style[k] = ''; });
    var is = drawerOn();
    if (open !== is) { var mb = document.getElementById('menuBtn'); if (mb) mb.click(); }      /* the normal open / close, so everything else stays in step */
  }

  /* The red tab marker glides with the finger; the bar itself never moves or hides. It always moves by CSS transitions, which run beside
     the page's own work: it keeps gliding while the phone is busy (for example while the next page is being built). */
  var TABS = ['tabMenu', 'tabSettings', 'tabProfile'];
  var PG = null;
  function pillGeo() {   /* measured once per swipe, not on every finger move */
    var pl = document.querySelector('.pill'), i = idx(); if (!pl || i < 0) return null;
    return { pl: pl, i: i, pos: TABS.map(function (id) { var e = document.getElementById(id); return e ? [e.offsetLeft, e.offsetTop] : [0, 0]; }) };
  }
  function pillFollow(dx) {
    if (!PG) PG = pillGeo(); if (!PG) return;
    var j = PG.i + (dx < 0 ? 1 : -1); if (j < 0 || j >= TABS.length) return;
    var a = PG.pos[PG.i], b = PG.pos[j], p = clamp(Math.abs(dx) / W, 0, 1);
    PG.pl.style.transition = 'transform .09s linear';   /* fills the gaps between two finger moves */
    PG.pl.style.transform = 'translate(' + (a[0] + (b[0] - a[0]) * p).toFixed(1) + 'px,' + a[1] + 'px)';
  }
  /* one glide from where it is to a tab. Written exactly as movePill() does it, so its calls after show() change nothing. */
  function pillTo(i) {
    var g = PG || pillGeo(); PG = null; if (!g || !g.pos[i]) return;
    g.pl.style.transition = 'transform .42s cubic-bezier(.25,.7,.3,1)';
    g.pl.style.transform = 'translate(' + g.pos[i][0] + 'px,' + g.pos[i][1] + 'px)';
  }
  function pillFree() { var pl = document.querySelector('.pill'); if (pl) pl.style.transition = ''; }   /* taps on the tabs keep their own spring */

  /* ----- page follows the finger ----- */
  /* The page is moved with a transform and, only while it moves, on a layer of its own. (Until 28 Dec 2026 it was moved with "left": the phone
     then laid out and drew the whole page on every frame. A transform had once been blamed for bars that blink out; the real cause was the page
     getting wider than the screen, fixed by the clipping above, and a tap on a tab always moved the page this way.) */
  /* next frame, with a timer as a back-up (a hidden or busy page may not run animation frames) */
  function sched(fn) { var d = false; function once() { if (d) return; d = true; fn(performance.now()); } requestAnimationFrame(once); setTimeout(once, 48); }
  var raf = 0, pendDx = 0;
  /* Only the things INSIDE main move, and main itself clips them: nothing ever sticks out past the screen edge, so the phone never widens the
     page (which is what pushed the top and bottom bars out of place). */
  function kids(m) { return [].filter.call(m.children, function (c) { return !c.hidden; }); }
  function setX(m, x) {
    if (!m.classList.contains('swclip')) m.classList.add('swclip');
    kids(m).forEach(function (c) { c.style.transition = 'none'; c.style.transform = 'translate3d(' + x + 'px,0,0)'; });
  }
  function clearX(m) {
    m.classList.remove('swclip');
    [].forEach.call(m.children, function (c) { c.style.transform = ''; c.style.transition = ''; });
  }
  /* the entrance animation of a tap (17-grammar-games.js) may still be running: it would hold the page against the finger */
  function calm(m) { kids(m).forEach(function (c) { if (c.getAnimations) c.getAnimations().forEach(function (a) { a.cancel(); }); }); }
  function pageDrag(dx) {
    pendDx = dx; if (raf) return;
    raf = 1;
    sched(function () {
      if (!raf) return; raf = 0; var m = main(); if (!m) return;
      pillFollow(pendDx); setX(m, pendDx);
    });
  }
  /* slides the page from one place to another as one CSS transition, so it does not stutter when the page is busy; returns a stop function */
  function slide(m, from, to, ms, ease, done) {
    setX(m, from);
    var els = kids(m), first = els[0], t = 0;
    function stop() { clearTimeout(t); if (first) first.removeEventListener('transitionend', end); }
    function end(e) { if (e && (e.target !== first || e.propertyName !== 'transform')) return; stop(); done(); }
    if (!first || Math.abs(from - to) < 1) { t = setTimeout(function () { end(); }, 0); return stop; }
    void first.offsetWidth;   /* the starting place counts */
    first.addEventListener('transitionend', end);
    els.forEach(function (c) { c.style.transition = 'transform ' + ms + 'ms ' + ease; c.style.transform = 'translate3d(' + to + 'px,0,0)'; });
    t = setTimeout(function () { end(); }, ms + 600);   /* back-up (a hidden page) */
    return stop;
  }
  var going = false, stopMove = null;   /* going = the old page is on its way out or the next one is being built */
  function land(m) { stopMove = null; clearX(m); pillFree(); }
  function pageSpring(dx) {
    var m = main(); if (!m) return;
    pillTo(idx());
    stopMove = slide(m, dx, 0, 240, 'cubic-bezier(.25,.7,.3,1)', function () { land(m); });
  }
  function pageGo(dx, to) {
    var m = main(); if (!m) return;
    var dir = dx < 0 ? -1 : 1, i = ORDER.indexOf(to);
    going = true; pillTo(i);
    slide(m, dx, dir * W, Math.round(Math.max(90, 190 * (1 - Math.abs(dx) / W))), 'cubic-bezier(.3,.3,.7,1)', function () {
      /* The next page is built while only the marker moves, then slides in.
         zhSwipeShow: no page animation of its own on top of the slide; it also keeps what show() asks for several times (levelprog.js). */
      window.zhSwipeShow = {};
      try { show(to); } catch (err) { land(m); pillTo(idx()); throw err; } finally { window.zhSwipeShow = null; going = false; }
      if (idx() !== i) pillTo(idx());   /* the page did not open (Settings needs sign-in) */
      stopMove = slide(m, -dir * W * .6, 0, 280, 'cubic-bezier(.2,.7,.3,1)', function () { land(m); });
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
      var m1 = main();
      if (stopMove) { stopMove(); stopMove = null; if (m1) clearX(m1); }
      if (m1 && st.mode === 'page') calm(m1);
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

