/* ===== "Follow us on Instagram" (Settings + side menu) ===== */
(function () {
  var IG = 'https://www.instagram.com/chinese_unlocked/';
  S2('ig_t', 'Follow us on Instagram', 'Подписывайтесь в Instagram');
  S2('ig_d', 'Tips, new words and app news', 'Советы, новые слова и новости приложения');
  S2('ig_m', 'Instagram', 'Instagram');

  var css = document.createElement('style');
  css.textContent =
    '.igrow{width:100%;font:inherit;color:var(--ink);cursor:pointer;text-align:left;gap:12px;margin-top:10px;-webkit-tap-highlight-color:transparent}' +
    '.igrow .igl{display:flex;align-items:center;gap:12px;min-width:0;flex:1}.igrow .igl>span{display:flex;flex-direction:column;min-width:0}' +
    '.igrow small{font-size:13px;font-weight:500;color:var(--muted)}.igrow .igh{font-size:14px;font-weight:700;color:#C13584}.igrow .iga{font-size:18px;color:var(--muted);flex:none}' +
    '.igico{width:34px;height:34px;flex:none;border-radius:10px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fdf497 5%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}' +
    '.igico svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2}' +
    '.dr-item .igmini{width:22px;height:22px;flex:none;border-radius:7px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 107%,#fdf497 0%,#fd5949 45%,#d6249f 60%,#285AEB 90%)}' +
    '.dr-item .igmini svg{width:15px;height:15px;stroke:#fff;stroke-width:2.2}';
  document.head.appendChild(css);
  var CAM = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="1" fill="#fff" stroke="none"/></svg>';
  function openIG() { try { window.open(IG, '_blank', 'noopener'); } catch (e) { location.href = IG; } }

  /* Settings */
  var set = document.getElementById('settings');
  var ig = mk('button', 'set igrow'); ig.type = 'button';
  ig.innerHTML = '<span class="igl"><span class="igico">' + CAM + '</span><span><b class="setl"></b><span class="igh">@chinese_unlocked</span><small></small></span></span><span class="iga">↗</span>';
  ig.addEventListener('click', openIG);
  if (set) set.appendChild(ig);

  /* side menu (beside Feedback) */
  var fb = document.querySelector('#drawer .dr-item[data-go="feedback"]'), dm = null;
  if (fb) {
    dm = mk('button', 'dr-item'); dm.type = 'button';
    dm.innerHTML = '<span class="igmini">' + CAM + '</span><span></span>';
    dm.addEventListener('click', function () {
      ['drawer', 'scrim'].forEach(function (id) { var e = document.getElementById(id); if (e) e.classList.remove('on'); });
      openIG();
    });
    fb.parentNode.insertBefore(dm, fb);
  }

  function paint() {
    ig.querySelector('.setl').textContent = t2('ig_t'); ig.querySelector('small').textContent = t2('ig_d');
    if (dm) dm.lastChild.textContent = t2('ig_m');
  }
  var _shSo = show; show = function (v) { _shSo(v); if (v === 'settings') paint(); };
  var _alSo = applyLang; applyLang = function () { _alSo.apply(this, arguments); paint(); };
  setTimeout(paint, 0); setTimeout(paint, 2500);
})();
