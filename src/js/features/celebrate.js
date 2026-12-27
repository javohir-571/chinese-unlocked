/* ===== New achievement: fireworks + the certificate pops up =====
   22-notes-achievements.js calls __zhCelebrate(list) when achievements are earned. It waits until no lesson bite or
   game is open, then shows the certificate (openCert) with a banner, fireworks behind it, a short chime and a button. */
(function () {
  S2('cb_new', 'Achievement unlocked!', 'Новое достижение!');
  S2('cb_more', '+%n% more. See them all in Achievements.', 'И ещё %n%. Все они в разделе «Достижения».');
  S2('cb_ok', 'Great!', 'Отлично!');
  S2('cb_all', 'All achievements', 'Все достижения');

  var css = document.createElement('style');
  css.textContent =
    '#certModal.celeb{overflow:hidden auto}' +
    '#certModal .cbfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}' +
    '#certModal .certbox{z-index:1}' +
    '.cbban{margin:0 0 12px;text-align:center;color:#FFE7A3;font-weight:900;font-size:24px;letter-spacing:.02em;text-shadow:0 2px 12px rgba(0,0,0,.55);animation:cbpop .6s cubic-bezier(.2,1.6,.4,1) both}' +
    '.cbban .tr{display:block;font-size:46px;line-height:1.1;margin-bottom:2px;animation:cbbob 1.6s ease-in-out .6s infinite}' +
    '.cbmore{margin:10px 0 0;text-align:center;color:#fff;opacity:.85;font-size:14px}' +
    '.cbbtns{display:flex;gap:10px;justify-content:center;margin-top:14px}' +
    '.cbbtns button{width:auto;margin:0;padding:12px 22px}' +
    '.cbbtns .ghost{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35)}' +
    '#certModal.celeb .cert{animation:cbcert .7s cubic-bezier(.2,1.4,.4,1) .15s both}' +
    '@keyframes cbpop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}' +
    '@keyframes cbbob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-6px) rotate(-6deg)}}' +
    '@keyframes cbcert{from{opacity:0;transform:scale(.6) rotate(-4deg)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.cbban,.cbban .tr,#certModal.celeb .cert{animation:none}}';
  document.head.appendChild(css);

  var queue = [], showing = false;
  function busy() {
    if (document.querySelector('.btwrap')) return true;                       /* a lesson bite is open */
    var g = document.querySelector('.gplay'); if (g && g.offsetParent && g.querySelector('.qp')) return true;   /* a game is running */
    var m = document.getElementById('certModal'); if (m && !m.hidden) return true;
    return document.hidden;
  }
  window.__zhCelebrate = function (list) {
    if (!list || !list.length) return;
    queue = queue.concat(list);
    tryShow();
  };
  /* several at once = one window: the highest of its kind (level certificates first), the others as "+N more" */
  function best(list) { return list.filter(function (a) { return a.grp === (list.some(function (x) { return x.lv; }) ? 'lv' : list[0].grp); }).pop(); }
  function tryShow() {
    if (showing || !queue.length) return;
    if (busy()) { setTimeout(tryShow, 2500); return; }
    var Z = window.__zh || {}, it;
    if (!Z.openCert) return;
    it = { a: best(queue), more: queue.length - 1 }; queue = [];
    showing = true;
    Z.openCert(it.a);
    var m = document.getElementById('certModal'), body = document.getElementById('certBody');
    m.classList.add('celeb');
    var ban = mk('div', 'cbban'); ban.append(mk('span', 'tr', '🏆'), document.createTextNode(t2('cb_new')));
    body.insertBefore(ban, body.firstChild);
    if (it.more > 0) body.appendChild(mk('p', 'cbmore', t2('cb_more').replace('%n%', it.more)));
    var bt = mk('div', 'cbbtns'), ok = mk('button', 'start', t2('cb_ok')), all = mk('button', 'start ghost', t2('cb_all'));
    bt.append(all, ok); body.appendChild(bt);
    var fx = fireworks(m);
    if (!(window.__zhSfxAchieve && __zhSfxAchieve())) chime();   /* the sound-effects trial has its own, richer sound */
    function done(goAll) {
      fx.stop(); m.classList.remove('celeb'); obs.disconnect();
      if (!m.hidden) document.getElementById('certX').click();
      showing = false;
      if (goAll) { try { show('ach'); } catch (e) {} }
      setTimeout(tryShow, 600);
    }
    ok.addEventListener('click', function () { done(false); });
    all.addEventListener('click', function () { done(true); });
    /* closed another way (×, tap outside, Escape) */
    var obs = new MutationObserver(function () { if (m.hidden && showing) done(false); });
    obs.observe(m, { attributes: true, attributeFilter: ['hidden'] });
    try { ok.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ---------- fireworks (canvas) ---------- */
  function fireworks(host) {
    var cv = document.createElement('canvas'); cv.className = 'cbfx'; host.insertBefore(cv, host.firstChild);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return { stop: function () { cv.remove(); } };
    var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1), parts = [], rockets = [], t0 = performance.now(), raf = 0, last = t0, next = 0;
    var COL = ['#FFD54A', '#FF6B6B', '#FF9F43', '#7CE0FF', '#B388FF', '#6BFFB0', '#FFFFFF', '#FF4FA3'];
    function size() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    function launch() {
      var x = W * (0.15 + Math.random() * 0.7);
      rockets.push({ x: x, y: H + 10, vx: (Math.random() - 0.5) * 1.2, vy: -(H * 0.011 + Math.random() * H * 0.004), ty: H * (0.12 + Math.random() * 0.35), c: COL[Math.random() * COL.length | 0] });
    }
    function burst(r) {
      var n = 70 + (Math.random() * 40 | 0), c2 = COL[Math.random() * COL.length | 0], ring = Math.random() < 0.35;
      for (var i = 0; i < n; i++) {
        var ang = Math.PI * 2 * i / n + Math.random() * 0.1, sp = ring ? 4.2 : 1 + Math.random() * 4.2;
        parts.push({ x: r.x, y: r.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 1, dec: 0.008 + Math.random() * 0.01, c: Math.random() < 0.5 ? r.c : c2, s: 1.6 + Math.random() * 1.4 });
      }
    }
    function frame(now) {
      var dt = Math.min(2.5, (now - last) / 16.7); last = now;
      var age = now - t0;
      if (age < 5200 && now > next) { launch(); if (Math.random() < 0.45) launch(); next = now + 380 + Math.random() * 420; }
      cx.globalCompositeOperation = 'destination-out'; cx.fillStyle = 'rgba(0,0,0,.22)'; cx.fillRect(0, 0, W, H);
      cx.globalCompositeOperation = 'lighter';
      rockets = rockets.filter(function (r) {
        r.x += r.vx * dt; r.y += r.vy * dt; r.vy += 0.06 * dt;
        cx.fillStyle = r.c; cx.beginPath(); cx.arc(r.x, r.y, 2.2, 0, 7); cx.fill();
        if (r.y <= r.ty || r.vy >= 0) { burst(r); return false; } return true;
      });
      parts = parts.filter(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= Math.pow(0.975, dt); p.vy = p.vy * Math.pow(0.975, dt) + 0.05 * dt; p.life -= p.dec * dt;
        if (p.life <= 0) return false;
        cx.globalAlpha = Math.max(0, p.life); cx.fillStyle = p.c; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); cx.globalAlpha = 1;
        return true;
      });
      if (age < 5200 || parts.length || rockets.length) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { stop: function () { cancelAnimationFrame(raf); removeEventListener('resize', size); cv.remove(); } };
  }

  /* ---------- a short, soft fanfare ---------- */
  var AC = null;
  function chime() {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime + 0.05;
      [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.38]].forEach(function (n, i) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'triangle'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t + n[1]); g.gain.exponentialRampToValueAtTime(0.18, t + n[1] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + n[1] + (i === 3 ? 0.9 : 0.3));
        o.connect(g); g.connect(AC.destination); o.start(t + n[1]); o.stop(t + n[1] + 1);
      });
    } catch (e) {}
  }
})();
