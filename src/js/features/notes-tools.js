/* ===== Notes tools: list of notes beside the editor, highlighter, pen, study marks, split screen =====
   Extra note fields (both optional, old copies of the app simply keep them):
     hl  = [[start, end, colour], ...]   highlighted parts of the text
     ink = ["<colour><size>|x|y|<moves>", ...]   pen strokes; moves = 2 letters per step (see enc)
   Ink is capped so the synced notes never grow too big. */
(function () {
  var sheet = document.getElementById('noteSheet'), ta = document.getElementById('nText');
  if (!sheet || !ta || !window.__zh || !window.__zh.noteED) return;
  var Z = window.__zh, desk = sheet.querySelector('.ndesk');
  if (!desk) return;

  S2('nk_list', 'My notes', 'Мои заметки');
  S2('nk_new', 'New note', 'Новая заметка');
  S2('nk_none', 'No saved notes yet', 'Пока нет сохранённых заметок');
  S2('nk_hl', 'Highlight', 'Маркер');
  S2('nk_hl_tip', 'Select some text, then tap a colour', 'Выделите текст и нажмите на цвет');
  S2('nk_hl_off', 'Remove', 'Убрать');
  S2('nk_pen', 'Pen', 'Ручка');
  S2('nk_pen_tip', 'Draw with your finger or mouse. Tap Pen again to type or scroll.', 'Рисуйте пальцем или мышкой. Нажмите «Ручка» ещё раз, чтобы печатать или листать.');
  S2('nk_erase', 'Eraser', 'Ластик');
  S2('nk_undo', 'Undo', 'Отменить');
  S2('nk_clear', 'Clear', 'Стереть всё');
  S2('nk_cleared', 'Drawing cleared. Tap Undo to bring it back.', 'Рисунок стёрт. Нажмите «Отменить», чтобы вернуть.');
  S2('nk_full', 'This note has no more room for drawing', 'В этой заметке больше нет места для рисунка');
  S2('nk_marks', 'Marks', 'Значки');
  S2('nk_m_study', 'Study marks', 'Учебные значки');
  S2('nk_m_tones', 'Pinyin with tones', 'Пиньинь с тонами');
  S2('nk_split', 'Split screen', 'Разделить экран');
  S2('nk_split_on', 'Split screen: open a lesson or any page, your note stays here', 'Разделённый экран: откройте урок или любую страницу, заметка останется здесь');

  var HLC = ['rgba(255,208,0,.5)', 'rgba(70,215,110,.42)', 'rgba(255,110,165,.42)', 'rgba(80,165,255,.42)'];
  var HLD = ['rgba(255,208,0,.38)', 'rgba(70,215,110,.32)', 'rgba(255,110,165,.34)', 'rgba(80,165,255,.36)'];
  var PEN = ['', '#D0312D', '#2563C9', '#1F8A4C'];   /* 0 = the page's ink colour (dark or light) */
  var STUDY = ['📌', '⭐', '✅', '❌', '❗', '❓', '⚠️', '💡', '🔑', '🎯', '📝', '✍️', '📖', '📚', '🔊', '👂', '🗣️', '👀', '🧠', '🔁', '⏰', '📅', '🏆', '💯', '➡️', '↔️', '🔺', '🔻', '①', '②', '③', '④', '⑤', '•', '→', '≈', '≠'];
  var TONES = ['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'];
  var NOTE_MAX = 40000, ALL_MAX = 250000;   /* characters of drawing per note / in all notes */

  var css = document.createElement('style');
  css.textContent =
    '.ntools{flex:none;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:7px 10px;background:var(--bg);border-bottom:1px solid var(--line)}' +
    '.ntb{flex:none;height:36px;min-width:38px;padding:0 11px;display:flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:14px;font-weight:700;color:var(--ink);background:var(--surface);border:1.5px solid var(--line);border-radius:12px;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap}' +
    '.ntb i{font-style:normal;font-size:17px;line-height:1}.ntb.on{background:var(--seal);border-color:var(--seal);color:#fff}.ntb:active{transform:scale(.96)}' +
    '.ntray{flex:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:8px 12px 10px;background:var(--bg);border-bottom:1px solid var(--line);max-height:34vh;overflow-y:auto}' +
    '.ntray .ntip{flex-basis:100%;text-align:center;font-size:12.5px;color:var(--muted)}' +
    '.nsw{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid rgba(0,0,0,.12);cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}' +
    '.nsw.on{box-shadow:0 0 0 3px var(--bg),0 0 0 5px var(--seal)}' +
    '.ntray h5{flex-basis:100%;margin:4px 0 0;text-align:center;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}' +
    '.nmk{flex:none;min-width:40px;height:40px;padding:0 6px;font-size:21px;line-height:1;background:var(--surface);border:1px solid var(--line);border-radius:11px;cursor:pointer;color:var(--ink);-webkit-tap-highlight-color:transparent}' +
    '.nmk.t{font:600 18px var(--sans)}.nmk:active{transform:scale(.94)}' +
    '.nrow{flex:1;min-height:0;display:flex;position:relative}.nrow>.ndesk{flex:1;min-width:0}' +
    '.nwrap{position:relative;flex:1;display:flex;flex-direction:column;min-height:0}.nwrap>#nText{position:relative;z-index:1}' +
    '.nmir{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:0}' +
    '.nmirin{white-space:pre-wrap;overflow-wrap:break-word;word-wrap:break-word;color:transparent;box-sizing:border-box}' +
    '.nmirin mark{color:transparent;border-radius:4px;padding:2px 0;-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
    '.nink{position:absolute;left:0;top:0;z-index:2;pointer-events:none}.nink.on{pointer-events:auto;touch-action:none;cursor:crosshair}' +
    '.npaper.pen{box-shadow:0 0 0 2px var(--seal),0 18px 34px -18px rgba(40,30,10,.55)}' +
    '.nside{display:none;flex:none;width:276px;flex-direction:column;gap:4px;overflow-y:auto;padding:14px 10px 24px 14px;border-right:1px solid var(--line);background:var(--bg)}' +
    '.nside.open{display:flex;position:absolute;left:0;top:0;bottom:0;z-index:6;width:min(300px,86%);box-shadow:14px 0 30px -14px rgba(0,0,0,.45)}' +
    '.nside h4{margin:2px 6px 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}' +
    '.nsitem{display:flex;flex-direction:column;align-items:stretch;gap:2px;width:100%;text-align:left;padding:10px 12px;border-radius:12px;border:1.5px solid transparent;background:none;color:var(--ink);font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.nsitem b{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nsitem span{font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.nsitem:hover{background:var(--surface)}.nsitem.on{background:var(--surface);border-color:var(--seal)}' +
    '.nsitem.new{flex-direction:row;align-items:center;gap:8px;color:var(--seal);font-weight:800;border:1.5px dashed var(--line);margin-bottom:6px}' +
    '.nside .nsnone{padding:8px 6px;font-size:13px;color:var(--muted)}' +
    '@media (min-width:900px){.nsheet:not(.split) .nside{display:flex;position:static;box-shadow:none;width:276px}.nsheet:not(.split) .ntl{display:none}' +
    '.nsheet:not(.split) .nrow>.ndesk{padding-left:28px!important;padding-right:28px!important}.nsheet:not(.split) .npaper{max-width:880px;margin:0 auto}}' +
    '@media (max-width:560px){.ntb span{display:none}.ntb{padding:0 10px}}' +
    /* split screen: the note docks to the right on computers, to the bottom on phones; the rest of the app stays usable */
    'body.nsplit{--nsw:clamp(340px,40vw,640px);padding-right:var(--nsw)!important}' +
    '.nsheet.split{left:auto;width:var(--nsw);border-left:1px solid var(--line);box-shadow:-14px 0 34px -20px rgba(0,0,0,.45);animation:none}' +
    '.nsheet.split .ntb span{display:none}.nsheet.split .ntb{padding:0 9px}' +
    'body.nsplit .topbar,body.nsplit .bar,body.nsplit .btwrap,body.nsplit .btsheet,body.nsplit .pdsheet,body.nsplit .gtw{right:var(--nsw)!important}' +
    'body.nsplit .nfab{display:none!important}body.nsplit .toast{z-index:9990;top:auto!important;bottom:28px;left:calc(50% + var(--side,0px) / 2 - var(--nsw) / 2)!important}' +
    '@media (max-width:899px){body.nsplit{--nsw:0px;--nsh:47vh;padding-right:0!important;padding-bottom:var(--nsh)!important}' +
    '.nsheet.split{left:0;right:0;top:auto;bottom:0;width:auto;height:var(--nsh)!important;border-left:0;border-top:2px solid var(--line);box-shadow:0 -14px 34px -20px rgba(0,0,0,.5)}' +
    '.nsheet.split .nbar{padding-top:6px;padding-bottom:6px}.nsheet.split .ntools{padding:5px 8px}.nsheet.split .ntb{height:32px}.nsheet.split .ntray{max-height:104px;padding:6px 8px}.nsheet.split .ntray .ntip{display:none}.nsheet.split .ndesk{padding-top:8px}' +
    'body.nsplit .bar,body.nsplit .btwrap,body.nsplit .btsheet,body.nsplit .pdsheet,body.nsplit .gtw{bottom:var(--nsh)!important}body.nsplit .toast{left:50%!important;bottom:calc(var(--nsh) + 14px)!important}}';
  document.head.appendChild(css);

  /* ---------- building the editor's new parts ---------- */
  var row = mk('div', 'nrow'), side = mk('div', 'nside');
  desk.parentNode.insertBefore(row, desk); row.append(side, desk);
  var tools = mk('div', 'ntools'), tray = mk('div', 'ntray'); tray.hidden = true;
  sheet.insertBefore(tools, row); sheet.insertBefore(tray, row);
  var paper = desk.querySelector('.npaper'), wrap = mk('div', 'nwrap'), mir = mk('div', 'nmir'), mirIn = mk('div', 'nmirin'), cv = mk('canvas', 'nink');
  ta.parentNode.insertBefore(wrap, ta); mir.appendChild(mirIn); wrap.append(mir, ta, cv);
  var cx = cv.getContext('2d');

  function tbtn(icon, key, fn, cls) {
    var b = mk('button', 'ntb' + (cls ? ' ' + cls : '')); b.type = 'button';
    b.innerHTML = '<i></i><span></span>'; b.firstChild.textContent = icon; b.dataset.k = key;
    keep(b); b.addEventListener('click', fn); tools.appendChild(b); return b;
  }
  /* buttons must not take the cursor or the selected text away from the note */
  function keep(b) { b.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'touch') e.preventDefault(); }); b.addEventListener('mousedown', function (e) { e.preventDefault(); }); }
  var bList = tbtn('☰', 'nk_list', function () { side.classList.toggle('open'); if (side.classList.contains('open')) renderList(); }, 'ntl');
  var bHl = tbtn('🖍️', 'nk_hl', function () { setMode(mode === 'hl' ? null : 'hl'); });
  var bPen = tbtn('✏️', 'nk_pen', function () { setMode(mode === 'pen' ? null : 'pen'); });
  var bMk = tbtn('📌', 'nk_marks', function () { setMode(mode === 'mk' ? null : 'mk'); });
  var bSplit = tbtn('◧', 'nk_split', function () { setSplit(!SPLIT); if (SPLIT) try { toast(t2('nk_split_on')); } catch (e) {} });
  function labels() {
    [].forEach.call(tools.querySelectorAll('.ntb'), function (b) { b.lastChild.textContent = t2(b.dataset.k); b.title = t2(b.dataset.k); b.setAttribute('aria-label', t2(b.dataset.k)); });
  }

  /* ---------- state of the open note ---------- */
  var HL = [], INK = [], H0 = '[]', I0 = '[]', prevVal = '', UNDO = [], cur = null, erasing = false, mode = null, penC = 0, eraser = false, others = 0;
  function noteNow() { var ED = Z.noteED(), L = (Z.NS && Z.NS.list) || []; for (var i = 0; i < L.length; i++) if (L[i].id === ED.id) return L[i]; return null; }
  function inkKey() { return INK.map(function (s) { return s.e; }).join('\n'); }
  function inkSize() { var n = 0; INK.forEach(function (s) { n += s.e.length + 4; }); return n; }

  /* ---------- pen strokes: 2 letters per small move ---------- */
  var AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  function enc(s) {
    var p = s.p, x = Math.round(p[0]), y = Math.round(p[1]), out = s.c + '1|' + x + '|' + y + '|';
    for (var i = 2; i < p.length; i += 2) {
      var tx = Math.round(p[i]), ty = Math.round(p[i + 1]);
      while (x !== tx || y !== ty) { var dx = Math.max(-32, Math.min(31, tx - x)), dy = Math.max(-32, Math.min(31, ty - y)); out += AB[dx + 32] + AB[dy + 32]; x += dx; y += dy; }
    }
    return out;
  }
  function dec(str) {
    var a = String(str).split('|'); if (a.length < 4) return null;
    var c = +a[0].charAt(0) || 0, x = +a[1], y = +a[2], p = [x, y], d = a[3];
    if (!isFinite(x) || !isFinite(y)) return null;
    for (var i = 0; i + 1 < d.length; i += 2) { var u = AB.indexOf(d[i]), v = AB.indexOf(d[i + 1]); if (u < 0 || v < 0) break; x += u - 32; y += v - 32; p.push(x, y); }
    return { c: c % 4, p: p, e: String(str) };
  }

  /* ---------- the hooks the note editor asks ---------- */
  window.__zhNoteX = {
    dirty: function () { return JSON.stringify(HL) !== H0 || inkKey() !== I0; },
    has: function () { return INK.length > 0; },
    put: function (n) {
      if (HL.length) n.hl = HL.map(function (h) { return [h[0], h[1], h[2]]; }); else delete n.hl;
      if (INK.length) n.ink = INK.map(function (s) { return s.e; }); else delete n.ink;
      H0 = JSON.stringify(HL); I0 = inkKey();
    },
    /* after Save: stay in the note when the list or the split screen is showing */
    stay: function () { return SPLIT || window.matchMedia('(min-width:900px)').matches; }
  };

  /* ---------- highlighter ---------- */
  function cut(s, e) {
    var out = [];
    HL.forEach(function (h) {
      if (h[1] <= s || h[0] >= e) { out.push(h); return; }
      if (h[0] < s) out.push([h[0], s, h[2]]);
      if (h[1] > e) out.push([e, h[1], h[2]]);
    });
    HL = out;
  }
  function highlight(c) {
    var s = ta.selectionStart, e = ta.selectionEnd;
    if (s === e) { try { toast(t2('nk_hl_tip')); } catch (x) {} return; }
    cut(s, e); if (c >= 0) HL.push([s, e, c]);
    HL.sort(function (a, b) { return a[0] - b[0]; });
    paintHL();
    try { ta.setSelectionRange(e, e); } catch (x) {}
  }
  /* typing moves the highlights along with their words */
  function shift(a, b) {
    var p = 0, la = a.length, lb = b.length;
    while (p < la && p < lb && a.charCodeAt(p) === b.charCodeAt(p)) p++;
    var q = 0; while (q < la - p && q < lb - p && a.charCodeAt(la - 1 - q) === b.charCodeAt(lb - 1 - q)) q++;
    var r = la - q, ins = lb - q - p, d = ins - (r - p);
    HL = HL.map(function (h) {
      var s = h[0] < p ? h[0] : h[0] >= r ? h[0] + d : p + ins;
      var e = h[1] <= p ? h[1] : h[1] >= r ? h[1] + d : p;
      return [s, e, h[2]];
    }).filter(function (h) { return h[1] > h[0]; });
  }
  function syncMir() {
    var cs = getComputedStyle(ta), st = mirIn.style;
    st.fontFamily = cs.fontFamily; st.fontSize = cs.fontSize; st.fontWeight = cs.fontWeight; st.lineHeight = cs.lineHeight;
    st.letterSpacing = cs.letterSpacing; st.wordSpacing = cs.wordSpacing; st.padding = cs.padding;
    st.width = ta.clientWidth + 'px'; st.transform = 'translateY(' + (-ta.scrollTop) + 'px)';
  }
  function paintHL() {
    mirIn.textContent = '';
    if (!HL.length) return;
    var v = ta.value, at = 0, dark = document.documentElement.getAttribute('data-theme') === 'dark';
    HL.forEach(function (h) {
      var s = Math.max(at, Math.min(h[0], v.length)), e = Math.min(h[1], v.length); if (e <= s) return;
      if (s > at) mirIn.appendChild(document.createTextNode(v.slice(at, s)));
      var m = document.createElement('mark'); m.textContent = v.slice(s, e); m.style.background = (dark ? HLD : HLC)[h[2]] || HLC[0];
      mirIn.appendChild(m); at = e;
    });
    mirIn.appendChild(document.createTextNode(v.slice(at) + ' '));
    syncMir();
  }

  /* ---------- pen ---------- */
  function penCol(c) {
    if (c) return PEN[c];
    return document.documentElement.getAttribute('data-theme') === 'dark' ? '#EFE7D6' : '#2B2418';
  }
  var W = 0, H = 0, raf = 0;
  function draw() {
    raf = 0;
    var r = window.devicePixelRatio || 1, w = wrap.clientWidth, h = wrap.clientHeight;
    if (w !== W || h !== H || cv.width !== Math.round(w * r)) { W = w; H = h; cv.width = Math.round(w * r); cv.height = Math.round(h * r); cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
    cx.setTransform(r, 0, 0, r, 0, 0); cx.clearRect(0, 0, w, h);
    var st = ta.scrollTop;
    INK.forEach(function (s) { line(s, st); }); if (cur) line(cur, st);
  }
  function redraw() { if (!raf) raf = requestAnimationFrame(draw); }
  function line(s, st) {
    var p = s.p; cx.strokeStyle = cx.fillStyle = penCol(s.c); cx.lineWidth = 2.6; cx.lineCap = 'round'; cx.lineJoin = 'round';
    if (p.length < 4) { cx.beginPath(); cx.arc(p[0], p[1] - st, 1.8, 0, 7); cx.fill(); return; }
    cx.beginPath(); cx.moveTo(p[0], p[1] - st);
    for (var i = 2; i < p.length; i += 2) cx.lineTo(p[i], p[i + 1] - st);
    cx.stroke();
  }
  function pos(e) { var b = wrap.getBoundingClientRect(), k = b.width / (wrap.offsetWidth || b.width) || 1; return { x: (e.clientX - b.left) / k, y: (e.clientY - b.top) / k + ta.scrollTop }; }
  function eraseAt(pt) {
    var n = INK.length;
    INK = INK.filter(function (s) { for (var i = 0; i < s.p.length; i += 2) { var dx = s.p[i] - pt.x, dy = s.p[i + 1] - pt.y; if (dx * dx + dy * dy < 144) return false; } return true; });
    if (INK.length !== n) redraw();
  }
  cv.addEventListener('pointerdown', function (e) {
    if (mode !== 'pen') return;
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
    var pt = pos(e);
    if (eraser) { UNDO.push(INK.slice()); erasing = true; eraseAt(pt); return; }
    if (inkSize() > NOTE_MAX || others + inkSize() > ALL_MAX) { try { toast(t2('nk_full')); } catch (x) {} return; }
    cur = { c: penC, p: [pt.x, pt.y] }; redraw();
  });
  cv.addEventListener('pointermove', function (e) {
    if (erasing) { eraseAt(pos(e)); return; }
    if (!cur) return;
    var pt = pos(e), p = cur.p, dx = pt.x - p[p.length - 2], dy = pt.y - p[p.length - 1];
    if (dx * dx + dy * dy >= 2.5) { p.push(pt.x, pt.y); redraw(); }
  });
  function endStroke() {
    if (erasing) { erasing = false; if (UNDO.length && UNDO[UNDO.length - 1].length === INK.length) UNDO.pop(); return; }
    if (!cur) return;
    cur.e = enc(cur); UNDO.push(INK.slice()); INK.push(cur); cur = null; redraw();
  }
  cv.addEventListener('pointerup', endStroke); cv.addEventListener('pointercancel', endStroke); cv.addEventListener('lostpointercapture', endStroke);
  cv.addEventListener('wheel', function (e) { if (mode === 'pen') { ta.scrollTop += e.deltaY; e.preventDefault(); } }, { passive: false });

  /* ---------- trays under the toolbar ---------- */
  function swatch(col, on, fn) { var b = mk('button', 'nsw' + (on ? ' on' : '')); b.type = 'button'; b.style.background = col; keep(b); b.addEventListener('click', fn); return b; }
  function small(label, fn, on) { var b = mk('button', 'ntb' + (on ? ' on' : ''), label); b.type = 'button'; keep(b); b.addEventListener('click', fn); return b; }
  function fillTray() {
    tray.textContent = ''; tray.hidden = !mode;
    if (mode === 'hl') {
      tray.appendChild(mk('div', 'ntip', t2('nk_hl_tip')));
      HLC.forEach(function (c, i) { tray.appendChild(swatch(c.replace(/,[.\d]+\)$/, ',.9)'), false, function () { highlight(i); })); });
      tray.appendChild(small('⌫ ' + t2('nk_hl_off'), function () { highlight(-1); }));
    } else if (mode === 'pen') {
      tray.appendChild(mk('div', 'ntip', t2('nk_pen_tip')));
      PEN.forEach(function (c, i) { tray.appendChild(swatch(penCol(i), !eraser && penC === i, function () { penC = i; eraser = false; fillTray(); })); });
      tray.appendChild(small('🧽 ' + t2('nk_erase'), function () { eraser = !eraser; fillTray(); }, eraser));
      tray.appendChild(small('↶ ' + t2('nk_undo'), function () { if (UNDO.length) { INK = UNDO.pop(); redraw(); } }));
      tray.appendChild(small('🗑 ' + t2('nk_clear'), function () { if (!INK.length) return; UNDO.push(INK.slice()); INK = []; redraw(); try { toast(t2('nk_cleared')); } catch (x) {} }));
    } else if (mode === 'mk') {
      tray.appendChild(mk('h5', '', t2('nk_m_study')));
      STUDY.forEach(function (m) { tray.appendChild(markBtn(m, '')); });
      tray.appendChild(mk('h5', '', t2('nk_m_tones')));
      TONES.forEach(function (m) { tray.appendChild(markBtn(m, ' t')); });
    }
  }
  function markBtn(m, cls) {
    var b = mk('button', 'nmk' + cls, m); b.type = 'button'; keep(b);
    b.addEventListener('click', function () {
      var s = ta.selectionStart, e = ta.selectionEnd, add = m;
      if (!cls && /\S$/.test(ta.value.slice(0, s)) && m.length > 1) add = ' ' + m;   /* emoji after a word: leave a space */
      ta.setRangeText(add, s, e, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
      if (window.matchMedia('(pointer:fine)').matches) try { ta.focus(); } catch (x) {}
    });
    return b;
  }
  function setMode(m) {
    mode = m; eraser = false;
    bHl.classList.toggle('on', m === 'hl'); bPen.classList.toggle('on', m === 'pen'); bMk.classList.toggle('on', m === 'mk');
    cv.classList.toggle('on', m === 'pen'); paper.classList.toggle('pen', m === 'pen');
    if (m === 'pen') try { ta.blur(); } catch (x) {}
    fillTray(); setTimeout(function () { syncMir(); redraw(); }, 30);
  }

  /* ---------- list of notes beside the editor ---------- */
  function renderList() {
    side.textContent = '';
    var ED = Z.noteED(), L = ((Z.NS && Z.NS.list) || []).slice().sort(function (a, b) { return (b.upd || 0) - (a.upd || 0); });
    side.appendChild(mk('h4', '', t2('nk_list')));
    var nb = mk('button', 'nsitem new' + (ED.id ? '' : ' on'), '＋ ' + t2('nk_new')); nb.type = 'button';
    nb.addEventListener('click', function () { go(null); }); side.appendChild(nb);
    if (!L.length) side.appendChild(mk('div', 'nsnone', t2('nk_none')));
    L.forEach(function (n) {
      var b = mk('button', 'nsitem' + (n.id === ED.id ? ' on' : '')); b.type = 'button';
      var first = String(n.body || '').split('\n').filter(function (x) { return x.trim(); })[0] || '';
      b.append(mk('b', '', n.title), mk('span', '', (Z.noteDate ? Z.noteDate(n.upd) : '') + (first ? ' · ' + first.slice(0, 60) : '')));
      b.addEventListener('click', function () { go(n.id); });
      side.appendChild(b);
    });
  }
  function go(id) {
    side.classList.remove('open');
    if ((Z.noteED().id || null) === (id || null)) return;
    Z.noteLeave(function () { Z.openNote(id); });
  }

  /* ---------- split screen ---------- */
  var SPLIT = false; try { SPLIT = localStorage.getItem('zh-nsplit') === '1'; } catch (e) {}
  function setSplit(on) { SPLIT = on; try { localStorage.setItem('zh-nsplit', on ? '1' : '0'); } catch (e) {} place(); }
  function place() {
    var open = !sheet.hidden, on = SPLIT && open;
    document.body.classList.toggle('nsplit', on); sheet.classList.toggle('split', on);
    sheet.setAttribute('aria-modal', on ? 'false' : 'true');
    if (open) document.body.style.overflow = on ? '' : 'hidden';
    bSplit.classList.toggle('on', on);
    setTimeout(function () { syncMir(); redraw(); }, 60);
  }

  /* ---------- opening and closing a note ---------- */
  document.addEventListener('zh-note-open', function () {
    var n = noteNow(), len = ta.value.length;
    HL = n && n.hl && n.hl.map ? n.hl.filter(function (h) { return h && h[1] > h[0] && h[0] >= 0 && h[1] <= len; }).map(function (h) { return [+h[0], +h[1], (+h[2] || 0) % 4]; }) : [];
    INK = n && n.ink && n.ink.map ? n.ink.map(dec).filter(Boolean) : [];
    H0 = JSON.stringify(HL); I0 = inkKey(); UNDO = []; cur = null; prevVal = ta.value;
    others = 0; ((Z.NS && Z.NS.list) || []).forEach(function (x) { if (x !== n && x.ink && x.ink.join) others += x.ink.join('').length + 4 * x.ink.length; });
    side.classList.remove('open'); labels(); setMode(null); renderList(); place(); paintHL();
  });
  document.addEventListener('zh-note-close', function () {
    setMode(null); side.classList.remove('open'); HL = []; INK = []; mirIn.textContent = ''; place();
  });
  ta.addEventListener('input', function () { var v = ta.value; if (HL.length) { shift(prevVal, v); paintHL(); } prevVal = v; });
  ta.addEventListener('scroll', function () { mirIn.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)'; redraw(); });
  window.addEventListener('resize', function () { if (!sheet.hidden) { syncMir(); redraw(); } });
  if (window.ResizeObserver) new ResizeObserver(function () { if (!sheet.hidden) { syncMir(); redraw(); } }).observe(wrap);
  new MutationObserver(function () { if (!sheet.hidden) { paintHL(); redraw(); if (mode === 'pen') fillTray(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
