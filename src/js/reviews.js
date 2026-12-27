/* ===== Reviews: "Rate the app" (Settings) + list for owner and admins ===== 
   Firestore: reviews/{uid} { name, stars (1-5), text (up to 1000), t }  one review per learner, they may change it later.
   Read by the learner and by staff (owner, admins); the learner or staff may delete it. Rules + tests: firestore.rules, tests/rules.test.mjs. */
(function () {
  var C = window.__zhCloud; if (!C) return;
  var F = C.F, db = C.db;
  S2('rv_row', 'Rate the app', 'Оценить приложение');
  S2('rv_row_d', 'Tell us what you think', 'Расскажите, что вы думаете');
  S2('rate_ttl', 'Rate Chinese Unlocked', 'Оцените Chinese Unlocked');
  S2('rv_ph', 'Your comment (what you like, what to improve)…', 'Ваш комментарий (что нравится, что улучшить)…');
  S2('rv_send', 'Send review', 'Отправить отзыв');
  S2('rv_update', 'Update review', 'Обновить отзыв');
  S2('rv_pick', 'Tap a star to rate the app.', 'Нажмите на звезду, чтобы оценить приложение.');
  S2('rv_sign', 'Sign in with Google (Profile) to leave a review.', 'Войдите через Google (Профиль), чтобы оставить отзыв.');
  S2('rv_thanks', 'Thank you for your review! 💛', 'Спасибо за ваш отзыв! 💛');
  S2('rv_fail', 'Could not send. Check your connection and try again.', 'Не удалось отправить. Проверьте соединение и попробуйте снова.');
  S2('rv_close', 'Close', 'Закрыть');
  S2('rv_ad', 'Reviews', 'Отзывы');
  S2('rv_ad_none', 'No reviews yet.', 'Отзывов пока нет.');
  S2('rv_ad_avg', 'Average %a% ⭐ from %n% reviews', 'Средняя оценка %a% ⭐, отзывов: %n%');
  S2('rv_ad_del', 'Delete', 'Удалить');
  S2('rv_ad_delq', 'Delete this review?', 'Удалить этот отзыв?');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k]; }); }

  var css = document.createElement('style');
  css.textContent = '.rvstars{display:flex;justify-content:center;gap:6px;margin:14px 0}.rvstars button{font-size:38px;line-height:1;background:none;border:0;cursor:pointer;padding:2px 4px;color:var(--line);transition:transform .15s}.rvstars button.on{color:#f5b301}.rvstars button:active{transform:scale(.88)}' +
    '.rvtxt{width:100%;min-height:110px;resize:vertical;font:inherit;font-size:16px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);box-sizing:border-box}' +
    '.rvrow{display:flex;align-items:center;gap:12px;width:100%;font:inherit;color:var(--ink);cursor:pointer;text-align:left;margin-top:10px}.rvrow small{display:block;font-size:13px;font-weight:500;color:var(--muted)}' +
    '.rvitem{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--surface)}.rvitem .rvh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:14px}.rvitem .rvs{color:#f5b301;letter-spacing:1px}.rvitem p{margin:6px 0 0;white-space:pre-wrap;word-break:break-word;font-size:14px}';
  document.head.appendChild(css);

  function uid() { var u = C.user(); return u && u.uid; }
  function stars(n) { var s = ''; for (var i = 1; i <= 5; i++) s += i <= n ? '★' : '☆'; return s; }

  /* ---------- learner: rate page ---------- */
  function openRate() {
    var ov = mk('div', 'ov'), m = mk('div', 'mdl'); ov.appendChild(m); m.style.cssText = 'max-width:440px;width:92vw';
    function close() { ov.remove(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    m.appendChild(mk('h3', 'sec', t2('rate_ttl')));
    document.body.appendChild(ov);
    if (!uid()) { m.append(mk('p', 'kv', t2('rv_sign'))); var c0 = mk('button', 'start', t2('rv_close')); c0.addEventListener('click', close); m.appendChild(c0); return; }
    var val = 0, row = mk('div', 'rvstars'), btns = [];
    for (var i = 1; i <= 5; i++) (function (n) {
      var b = mk('button', '', '★'); b.type = 'button'; b.setAttribute('aria-label', n + ' / 5');
      b.addEventListener('click', function () { val = n; paint(); }); btns.push(b); row.appendChild(b);
    })(i);
    function paint() { btns.forEach(function (b, i) { b.classList.toggle('on', i < val); }); send.disabled = !val; hint.textContent = val ? '' : t2('rv_pick'); }
    var hint = mk('p', 'kv'); hint.style.cssText = 'text-align:center;margin:0';
    var ta = mk('textarea', 'rvtxt'); ta.maxLength = 1000; ta.placeholder = t2('rv_ph');
    var msg = mk('p', 'kv'); msg.style.cssText = 'text-align:center;margin:8px 0 0;min-height:20px';
    var send = mk('button', 'start', t2('rv_send')); send.style.marginTop = '12px'; send.disabled = true;
    m.append(row, hint, ta, msg, send);
    paint();
    F.getDoc(F.doc(db, 'reviews', uid())).then(function (d) {   /* a review sent before: show it, so it can be changed */
      if (d.exists() && !val) { var x = d.data(); val = x.stars | 0; ta.value = x.text || ''; send.textContent = t2('rv_update'); paint(); }
    }).catch(function () {});
    send.addEventListener('click', function () {
      if (!val) return; send.disabled = true;
      var u = C.user(), name = ((C.name && C.name()) || u.displayName || '').toString().slice(0, 60);
      F.setDoc(F.doc(db, 'reviews', u.uid), { name: name, stars: val, text: ta.value.trim().slice(0, 1000), t: Date.now() }).then(function () {
        m.textContent = ''; m.append(mk('h3', 'sec', t2('rv_thanks')));
        var cb = mk('button', 'start', t2('rv_close')); cb.addEventListener('click', close); m.appendChild(cb);
        try { window.zhSfx && zhSfx.play('star'); } catch (e) {}
      }).catch(function () { msg.textContent = t2('rv_fail'); send.disabled = false; });
    });
  }

  /* ---------- Settings row ---------- */
  var set = document.getElementById('settings');
  var rb = mk('button', 'set rvrow'); rb.type = 'button';
  rb.innerHTML = '<span style="font-size:26px">⭐</span><span><b class="setl"></b><small></small></span>';
  rb.addEventListener('click', openRate);
  if (set) set.appendChild(rb);
  function paint() { rb.querySelector('.setl').textContent = t2('rv_row'); rb.querySelector('small').textContent = t2('rv_row_d'); }
  var _sh = show; show = function (v) { _sh.apply(this, arguments); if (v === 'settings') paint(); };
  var _al = applyLang; applyLang = function () { _al.apply(this, arguments); paint(); };
  setTimeout(paint, 0); setTimeout(paint, 2500);

  /* ---------- owner / admins: list inside the admin panel ---------- */
  window.__zhReviewsAdmin = function (panel) {
    var box = mk('div'); box.style.marginTop = '18px';
    var h = mk('h3', 'sec', t2('rv_ad')), sum = mk('p', 'kv'), list = mk('div');
    box.append(h, sum, list); panel.appendChild(box);
    F.getDocs(F.collection(db, 'reviews')).then(function (qs) {
      var rows = []; qs.forEach(function (d) { var x = d.data(); x.id = d.id; rows.push(x); });
      rows.sort(function (a, b) { return (b.t || 0) - (a.t || 0); });
      if (!rows.length) { sum.textContent = t2('rv_ad_none'); return; }
      var tot = 0; rows.forEach(function (r) { tot += r.stars || 0; });
      sum.textContent = f(t2('rv_ad_avg'), { a: (tot / rows.length).toFixed(1), n: rows.length });
      rows.forEach(function (r) {
        var it = mk('div', 'rvitem'), hd = mk('div', 'rvh');
        var nm = mk('b', '', r.name || '—'), st = mk('span', 'rvs', stars(r.stars || 0)), dt = mk('span', 'kv', new Date(r.t || 0).toLocaleDateString());
        var del = mk('button', 'start ghost', t2('rv_ad_del')); del.style.cssText = 'width:auto;margin:0 0 0 auto;padding:4px 12px;font-size:13px';
        del.addEventListener('click', function () { if (confirm(t2('rv_ad_delq'))) F.deleteDoc(F.doc(db, 'reviews', r.id)).then(function () { it.remove(); }).catch(function () {}); });
        hd.append(nm, st, dt, del); it.appendChild(hd);
        if (r.text) it.appendChild(mk('p', '', r.text));
        list.appendChild(it);
      });
    }).catch(function () { sum.textContent = ''; });
  };
})();
