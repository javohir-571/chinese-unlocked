/* ===== A simpler home screen =====
   - "Continue learning": one big button that opens the next lesson (or the Introduction first).
   - The home buttons are a compact grid of tiles instead of long rows: Levels across the top, then
     Review, Practice, Games, Writing, Translator and Store. Search stays a slim row above them.
   - Practice moved here from the side menu, so everything for learning is on the home screen.
   - The side menu keeps Settings and Profile; Practice is a home tile instead.
   Nothing about the data changes: the tiles are the same buttons as before, only arranged differently. */
(function () {
  S2('hm_go', 'Continue learning', 'Продолжить обучение');
  S2('hm_start', 'Start learning', 'Начать обучение');
  S2('hm_intro', 'Introduction: how Chinese works', 'Введение: как устроен китайский');
  S2('hm_lesson', 'HSK %l% · Lesson %n%: %t%', 'HSK %l% · Урок %n%: %t%');
  S2('hm_gram', 'HSK %l% · Grammar: %t%', 'HSK %l% · Грамматика: %t%');
  S2('hm_exam', 'HSK %l% · Final exam', 'HSK %l% · Итоговый экзамен');
  S2('hm_prac', 'Practice', 'Практика');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  var $ = function (id) { return document.getElementById(id); };

  var css = document.createElement('style');
  css.textContent =
    '#menu>.menu{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '#menu>.menu>.lvhead{min-height:0;padding:16px 14px 14px;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:6px;position:relative;border-radius:22px}' +
    '#menu>.menu>.lvhead .name{font-size:17px;line-height:1.2;display:flex;flex-direction:column;align-items:flex-start;gap:8px}' +
    '#menu>.menu>.lvhead .name::before{margin:0;font-size:30px;transform:none}' +
    '#menu>.menu>.lvhead .chev{display:none}' +
    '#menu>.menu>.lvhead .shbadge,#menu>.menu>.lvhead .rvbadge,#menu>.menu>.lvhead .badge{position:absolute;right:12px;top:12px;margin:0}' +
    '#menu>.menu>#lvToggle{grid-column:1/-1;flex-direction:row;align-items:center;padding:18px}#menu>.menu>#lvToggle .name{flex-direction:row;align-items:center;font-size:20px}#menu>.menu>#lvToggle .name::before{margin-right:12px}' +
    '#menu>.menu>#lvToggle .chev{display:block;margin-left:auto}' +
    '#menu>.menu>#searchBtn{grid-column:1/-1;flex-direction:row;align-items:center;padding:12px 18px;min-height:0}#menu>.menu>#searchBtn .name{flex-direction:row;align-items:center;font-size:16px;font-weight:600;color:var(--muted)}' +
    '#menu>.menu>#searchBtn .name::before{font-size:20px;margin-right:10px}#menu>.menu>#searchBtn .chev{display:none}' +
    '#menu .ic-p .name::before{content:"🎯"}#menu>.mark{font-size:84px}' +
    '.hmgo{display:flex;align-items:center;gap:14px;width:100%;margin:4px 0 16px;padding:16px 18px;border:0;border-radius:22px;background:var(--seal);color:#fff;font:inherit;text-align:left;cursor:pointer;box-shadow:0 5px 0 color-mix(in srgb,var(--seal) 60%,black),0 18px 30px -18px rgba(43,32,28,.6)}' +
    '.hmgo:active{transform:translateY(4px);box-shadow:0 1px 0 color-mix(in srgb,var(--seal) 60%,black)}' +
    '.hmgo .pl{flex:none;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:20px}' +
    '.hmgo b{display:block;font-size:19px}.hmgo small{display:block;font-size:13px;opacity:.9;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hmgo .tx{min-width:0;flex:1}' +
    '#drawer .dr-item[data-go="practice"]{display:none}';
  document.head.appendChild(css);

  /* ---------- the next lesson ---------- */
  function done(lv, i) { var p = PROG[lv > 1 ? lv + ':' + i : i]; return !!(p && p.t && p.d >= p.t); }
  function level() {   /* the highest level that is open (the same rule the app uses for locking levels) */
    var m = 1;
    try { for (var k = 2; k <= 6; k++) { if (PASSED[k - 1] || (((PROG.exam || {})[k - 1]) || 0) >= 0.8) m = k; else break; } } catch (e) {}
    return m;
  }
  function nextStep() {
    if (!PROG.intro) return { intro: true };
    var lv = level(), T = TOPS[lv] || [];
    if (window.zhCoursePath && T.length) {   /* the lessons path order: lessons and grammar */
      var x = zhCoursePath.next(lv);
      if (!x) return { lv: lv, exam: true };
      if (x.k === 'g') return { lv: lv, g: x.i, G: (GRAM[lv] || [])[x.i] };
      return { lv: lv, i: x.i, T: T[x.i], first: lv === 1 && x.i === 0 };
    }
    for (var i = 0; i < T.length; i++) if (!done(lv, i)) return { lv: lv, i: i, T: T[i], first: lv === 1 && i === 0 };
    return { lv: lv, exam: true };
  }
  var go = mk('button', 'hmgo');
  go.addEventListener('click', function () {
    var n = nextStep();
    if (n.intro) { show('intro'); return; }
    show('hsk' + n.lv);   /* the level's lesson list comes first, so Back leads there */
    if (n.g != null) setTimeout(function () { show('lessons'); zhCoursePath.openG(n.g); }, 0);
    else if (!n.exam) setTimeout(function () { show('topic:' + n.i); }, 0);
  });
  function paintGo() {
    var m = $('menu'), g = m && m.querySelector('.greet'); if (!g) return;
    var n = nextStep(), ru = lang === 'ru', sub;
    if (n.intro) sub = t2('hm_intro');
    else if (n.exam) sub = f(t2('hm_exam'), { l: n.lv });
    else if (n.g != null) sub = f(t2('hm_gram'), { l: n.lv, t: n.G ? L2(n.G[1]) : '' });
    else sub = f(t2('hm_lesson'), { l: n.lv, n: n.i + 1, t: (n.T && n.T[ru ? 2 : 1]) || '' });
    var ttl = t2(n.intro && !PROG.intro && !Object.keys(PROG).length ? 'hm_start' : 'hm_go'), key = ttl + '|' + sub;
    if (go._key !== key) {   /* only when it changed: this runs at every visit to Home, also while the page slides in */
      go._key = key; go.innerHTML = '<span class="pl">▶</span><span class="tx"><b></b><small></small></span>';
      go.querySelector('b').textContent = ttl; go.querySelector('small').textContent = sub;
    }
    if (go.previousSibling !== g) g.parentNode.insertBefore(go, g.nextSibling);
  }

  /* ---------- tiles ---------- */
  var pb = mk('button', 'lvhead ic-p'); pb.id = 'pracBtn';
  pb.innerHTML = '<span class="name"></span><svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  pb.addEventListener('click', function () { var d = document.querySelector('#drawer .dr-item[data-go="practice"]'); if (d) d.click(); else show('practice'); });
  function arrange() {
    var box = document.querySelector('#menu>.menu'); if (!box) return;
    var nm = pb.querySelector('.name'), ttl = t2('hm_prac'); if (nm.textContent !== ttl) nm.textContent = ttl;
    var els = ['searchBtn', 'lvToggle', 'rvBtn', 'pracBtn', 'gmBtn', 'wrBtn', 'speakTile', 'trBtn', 'shBtn'].map(function (id) { return id === 'pracBtn' ? pb : $(id); }).filter(Boolean);
    var at = box.children.length - els.length;
    if (els.every(function (el, i) { return box.children[at + i] === el; })) return;   /* already in order: moving them again would redraw the whole grid */
    els.forEach(function (el) { box.appendChild(el); });   /* appending moves it to the end: this sets the order */
  }
  arrange();
  var _al = applyLang; applyLang = function () { _al.apply(this, arguments); arrange(); paintGo(); };
  var _sh = show; show = function (v) { _sh(v); if (!v) setTimeout(function () { arrange(); paintGo(); }, 0); };
  setTimeout(function () { arrange(); paintGo(); }, 400);
})();
