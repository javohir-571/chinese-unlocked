/* ===== Settings: one "Language" row (globe icon) instead of two buttons =====
   Tapping it opens a small sheet with English and Русский (with flags). Choosing one presses the old, now hidden,
   language button, so everything else (saving the choice, redrawing the screen) works exactly as before. */
(function () {
  var set = document.getElementById('settings'), langs = set && set.querySelector('.langs');
  if (!langs) return;
  var label = langs.previousElementSibling && langs.previousElementSibling.classList.contains('field') ? langs.previousElementSibling : null;
  S2('lg_title', 'Language', 'Язык');
  S2('lg_close', 'Close', 'Закрыть');

  var css = document.createElement('style');
  css.textContent =
    '#settings .langs{display:none!important}#settings .lgfield{display:none!important}' +
    '.lgrow{width:100%;font:inherit;color:var(--ink);cursor:pointer;text-align:left;gap:12px;-webkit-tap-highlight-color:transparent}' +
    '.lgrow .lgl{display:flex;align-items:center;gap:10px}.lgrow svg.glb{width:22px;height:22px;flex:none;color:var(--seal)}' +
    '.lgrow .lgv{display:flex;align-items:center;gap:8px;font-size:15px;color:var(--muted);font-weight:600}.lgrow .lgv svg.chv{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2}' +
    '.lgback{position:fixed;inset:0;z-index:9000;background:rgba(20,14,12,.42);display:flex;align-items:flex-end;justify-content:center}' +
    '.lgback[hidden]{display:none}' +
    '.lgsheet{width:min(440px,100%);background:var(--bg);border-radius:22px 22px 0 0;padding:18px 18px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 30px rgba(0,0,0,.18)}' +
    '.lgsheet h3{margin:0 0 12px;display:flex;align-items:center;gap:10px;font-size:19px}.lgsheet h3 svg{width:22px;height:22px;color:var(--seal)}' +
    '.lgopt{display:flex;align-items:center;gap:14px;width:100%;margin:0 0 10px;padding:14px 16px;font:inherit;font-size:17px;font-weight:600;color:var(--ink);background:var(--surface);border:1.5px solid var(--line);border-radius:14px;cursor:pointer;text-align:left}' +
    '.lgopt .flag svg{width:30px;height:20px}.lgopt .ok{margin-left:auto;color:var(--seal);font-size:20px;visibility:hidden}' +
    '.lgopt[aria-selected="true"]{border-color:var(--seal)}.lgopt[aria-selected="true"] .ok{visibility:visible}' +
    '@media (min-width:1024px){.lgback{align-items:center}.lgsheet{border-radius:22px}}';
  document.head.appendChild(css);

  var GLOBE = '<svg class="glb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.7 3.9 5.9 3.9 9.5s-1.3 6.8-3.9 9.5M12 2.5C9.4 5.2 8.1 8.4 8.1 12s1.3 6.8 3.9 9.5"/></svg>';
  var NAMES = { en: 'English', ru: 'Русский' }, FLAG = { en: 'us', ru: 'ru' };

  /* the row */
  var row = mk('button', 'set lgrow'); row.type = 'button'; row.id = 'lgRow';
  row.innerHTML = '<span class="lgl">' + GLOBE + '<span class="setl"></span></span><span class="lgv"><span class="flag"></span><span class="lgn"></span><svg class="chv" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></span>';
  set.insertBefore(row, label || langs);
  if (label) label.classList.add('lgfield');

  /* the sheet */
  var back = mk('div', 'lgback'); back.hidden = true;
  var sh = mk('div', 'lgsheet'); sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-modal', 'true');
  var h = document.createElement('h3'); h.innerHTML = GLOBE; var ht = mk('span'); h.appendChild(ht); sh.appendChild(h);
  var opts = ['en', 'ru'].map(function (l) {
    var b = mk('button', 'lgopt'); b.type = 'button'; b.setAttribute('role', 'option');
    var f = mk('span', 'flag'); f.innerHTML = flagSvg(FLAG[l]);
    b.append(f, mk('span', '', NAMES[l]), mk('span', 'ok', '✓'));
    b.addEventListener('click', function () {
      close();
      if (l !== lang) { var old = langs.querySelector('[data-lang="' + l + '"]'); if (old) old.click(); else setLang(l); }
    });
    sh.appendChild(b); return { l: l, b: b };
  });
  back.appendChild(sh); document.body.appendChild(back);
  function open() { paint(); back.hidden = false; try { opts.filter(function (o) { return o.l === lang; })[0].b.focus(); } catch (e) {} }
  function close() { back.hidden = true; }
  row.addEventListener('click', open);
  back.addEventListener('click', function (e) { if (e.target === back) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !back.hidden) close(); });

  function paint() {
    row.querySelector('.setl').textContent = t2('lg_title'); ht.textContent = t2('lg_title');
    row.querySelector('.lgn').textContent = NAMES[lang] || NAMES.en;
    row.querySelector('.flag').innerHTML = flagSvg(FLAG[lang] || 'us');
    row.setAttribute('aria-label', t2('lg_title') + ': ' + (NAMES[lang] || NAMES.en));
    opts.forEach(function (o) { o.b.setAttribute('aria-selected', String(o.l === lang)); });
  }
  /* the old buttons change their "pressed" state whenever the language changes (also from the top bar) */
  new MutationObserver(paint).observe(langs, { attributes: true, subtree: true, attributeFilter: ['aria-pressed'] });
  paint();
})();
