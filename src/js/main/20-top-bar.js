/* ===== v10: global top bar (back button + language menu + dark mode) ===== */
function flagSvg(k) {
  var h = '<svg viewBox="0 0 24 16" aria-hidden="true">';
  if (k === 'ru') h += '<rect width="24" height="5.34" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#0039A6"/><rect y="10.66" width="24" height="5.34" fill="#D52B1E"/>';
  else {
    h += '<rect width="24" height="16" fill="#fff"/>';
    for (var i = 0; i < 13; i += 2) h += '<rect y="' + (i * 16 / 13).toFixed(2) + '" width="24" height="' + (16 / 13).toFixed(2) + '" fill="#B22234"/>';
    h += '<rect width="10.4" height="8.62" fill="#3C3B6E"/>';
    for (var r = 0; r < 5; r++) for (var c = 0; c < (r % 2 ? 4 : 5); c++) h += '<circle cx="' + (1.2 + c * 2 + (r % 2 ? 1 : 0)).toFixed(1) + '" cy="' + (1.1 + r * 1.55).toFixed(2) + '" r=".42" fill="#fff"/>';
  }
  return h + '</svg>';
}
function paintFlags() { [].forEach.call(document.querySelectorAll('[data-flag]'), function (e) { e.innerHTML = flagSvg(e.dataset.flag); }); }
function paintTopLang() {
  var f = document.getElementById('langFlag'); if (!f) return;
  f.innerHTML = flagSvg(lang === 'ru' ? 'ru' : 'us');
  document.getElementById('langCode').textContent = lang === 'ru' ? 'РУС' : 'ENG';
  document.getElementById('langBtn').setAttribute('aria-label', (typeof STR === 'object' && STR) ? tr('lang') : 'Language');
  [].forEach.call(document.querySelectorAll('#langMenu .lmopt'), function (b) { b.setAttribute('aria-selected', String(b.dataset.lang === lang)); });
  paintTopTheme();   // its name is in the app's language too
}
function paintTopTheme() {
  var ico = document.getElementById('themeIco'), b = document.getElementById('themeBtn'); if (!ico) return;
  var lbl = (typeof STR === 'object' && STR) ? tr('dark') : 'Dark mode';   // paintTheme() first runs before the strings table exists
  ico.innerHTML = isDark() ? SUN : MOON; b.setAttribute('aria-label', lbl); b.setAttribute('title', lbl);
}
(function () {
  var tbLeft = document.getElementById('tbLeft'), langBtn = document.getElementById('langBtn'), langMenu = document.getElementById('langMenu');
  tbLeft.appendChild(back);                      // the Back button now lives in the top bar
  paintFlags(); paintTopLang();
  function closeMenu() { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); }
  langBtn.addEventListener('click', function (e) { e.stopPropagation(); var open = langMenu.hidden; langMenu.hidden = !open; langBtn.setAttribute('aria-expanded', String(open)); });
  [].forEach.call(langMenu.querySelectorAll('.lmopt'), function (b) {
    b.addEventListener('click', function (e) { e.stopPropagation(); closeMenu(); if (b.dataset.lang !== lang) setLang(b.dataset.lang); });
  });
  document.addEventListener('click', function (e) { if (!langMenu.hidden && !e.target.closest('.langwrap')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !langMenu.hidden) { closeMenu(); langBtn.focus(); } });
  document.getElementById('themeBtn').addEventListener('click', function () { setTheme(isDark() ? 'light' : 'dark'); });
  try { window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintTheme); } catch (e) {}
  function syncTopBack() { back.style.display = page.hidden ? 'none' : ''; }
  var _showTop = show; show = function (v) { _showTop(v); syncTopBack(); };
  var _swTop = showWelcome; showWelcome = function (p) { _swTop(p); syncTopBack(); };
})();

