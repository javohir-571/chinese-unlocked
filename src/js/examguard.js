/* ===== Ask before an exam's answers are thrown away =====
   Loaded last on purpose: this wraps show() outside every other wrapper, so Back (the button or the phone's own),
   the menu and the bottom bar all pass through it. window.zhExamBusy is set by the final exam. */
(function () {
  S2('exq', 'Leave the exam? Your answers will be lost.', 'Выйти из экзамена? Ваши ответы пропадут.');
  S2('exq_stay', 'Continue the exam', 'Продолжить экзамен'); S2('exq_go', 'Leave', 'Выйти');
  var _sh = show;
  function ask(leave) {
    if (document.querySelector('.exqov')) return;
    var ov = mk('div', 'ov exqov'), m = mk('div', 'mdl'), stay = mk('button', 'start', t2('exq_stay')), go = mk('button', 'start ghost', t2('exq_go'));
    ov.style.zIndex = '9500'; go.style.cssText = 'background:transparent;color:var(--ink);border:1px solid var(--line)';
    ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    stay.addEventListener('click', function () { ov.remove(); });
    go.addEventListener('click', function () { ov.remove(); window.zhExamBusy = false; leave(); });
    var h = mk('h3', 'sec', t2('exq')); h.style.marginTop = '0'; m.append(h, stay, go); ov.appendChild(m); document.body.appendChild(ov);
  }
  show = function (v) {
    var cur = typeof current === 'string' ? current : '';
    if (window.zhExamBusy && cur.indexOf('exam:') === 0) {
      if (v === cur) {   /* a redraw (language change): keep the exam, only retitle it */
        document.getElementById('title').textContent = t2('exam') + ' · HSK ' + curLv; back.textContent = t2('toLevel'); return;
      }
      ask(function () { show(v); }); return;
    }
    return _sh.apply(this, arguments);
  };
})();
