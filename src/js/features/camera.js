/* ===== Camera scanner in the Translator =====
   A camera button beside Clear / Translate. It opens a full-screen scanner: live camera (getUserMedia) with a shutter,
   or a photo from the phone / computer (<input type=file>, capture=environment on phones). Then: drag a frame around
   the text, the app reads the Chinese text with Tesseract.js (free, Apache-2.0, runs inside the browser: the photo is
   never uploaded), the learner checks / fixes the text, and Translate puts it into the Translator (Chinese -> the chosen
   language, English or Russian by default from the app language). Under the translation: every character as a big tile
   with pinyin and meaning; a tap opens the character page (Back returns to the Translator).
   Tesseract.js (about 4 MB: library + engine + simplified-Chinese model) is loaded from the jsDelivr CDN only when the
   scanner is first used; the model is kept in the browser's IndexedDB (Tesseract.js's own cache), the rest in the normal
   browser cache, so later scans start fast. Printed text works well; handwriting and stylised fonts usually do not. */
(function () {
  S2('cm_btn', 'Scan text with the camera', 'Сканировать текст камерой');
  S2('cm_ttl', 'Scan Chinese text', 'Сканировать китайский текст');
  S2('cm_aim', 'Point the camera at Chinese text and take a photo', 'Наведите камеру на китайский текст и сделайте снимок');
  S2('cm_nocam', 'Take a photo of Chinese text or choose a picture.', 'Сфотографируйте китайский текст или выберите картинку.');
  S2('cm_take', 'Take a photo', 'Сделать фото');
  S2('cm_pick', 'Choose a picture', 'Выбрать картинку');
  S2('cm_crop', 'Drag the frame around the Chinese text', 'Обведите рамкой китайский текст');
  S2('cm_rot', 'Rotate', 'Повернуть');
  S2('cm_retake', 'Retake', 'Переснять');
  S2('cm_read', 'Recognise text', 'Распознать текст');
  S2('cm_dl', 'Downloading text recognition (4 MB)…', 'Загрузка распознавания текста (4 МБ)…');
  S2('cm_once', 'This happens only once. Next time it will be ready.', 'Это только один раз. В следующий раз всё будет готово.');
  S2('cm_prep', 'Getting ready…', 'Подготовка…');
  S2('cm_reading', 'Reading the text… %n%%', 'Читаю текст… %n%%');
  S2('cm_check', 'Check the text and fix any mistakes, then translate:', 'Проверьте текст, исправьте ошибки и переведите:');
  S2('cm_low', 'The recognition was not sure about this text. Compare it with the photo carefully.', 'Распознавание не уверено в этом тексте. Внимательно сверьте его с фото.');
  S2('cm_none', 'No Chinese text was found. Try again closer, with good light, and keep the text straight.', 'Китайский текст не найден. Попробуйте ближе, при хорошем свете, держите текст ровно.');
  S2('cm_again', 'Scan again', 'Сканировать снова');
  S2('cm_tr', 'Translate', 'Перевести');
  S2('cm_fail', 'Text recognition could not be loaded. Check your internet connection and try again.', 'Не удалось загрузить распознавание текста. Проверьте интернет и попробуйте снова.');
  S2('cm_priv', 'Text recognition runs on your device: the photo is not uploaded.', 'Распознавание работает на вашем устройстве: фото никуда не отправляется.');
  S2('cm_chars', 'Every character · tap one to open it', 'Каждый иероглиф · нажмите, чтобы открыть');
  S2('cm_paste', 'You can also paste a screenshot with Ctrl+V, or choose a picture from your device.', 'Также можно вставить скриншот через Ctrl+V или выбрать картинку на устройстве.');
  S2('cm_cancel', 'Cancel', 'Отмена');
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  var $ = function (id) { return document.getElementById(id); };
  var tin = $('trIn'), tview = $('transEl'), tbox = tin && tin.closest('.tbox'), tact = tbox && tbox.querySelector('.tact');
  if (!tin || !tview || !tact) return;

  var css = document.createElement('style');
  css.textContent =
    '.ib.cmbtn{color:var(--seal);border:1px solid color-mix(in srgb,var(--seal) 45%,var(--line));background:color-mix(in srgb,var(--seal) 10%,transparent)}.ib.cmbtn:hover{color:var(--seal);border-color:var(--seal)}' +
    '.ov.cmov{padding:0;display:block;background:#000;z-index:9700}' +
    '.cmin{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);color:var(--ink)}' +
    '.cmov.dark .cmin{background:#0d0f12;color:#fff}' +
    '.cmtop{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 8px}.cmtop b{font-size:17px}' +
    '.cmx{margin-left:auto;width:42px;height:42px;border-radius:50%;border:0;background:color-mix(in srgb,currentColor 12%,transparent);color:inherit;font-size:26px;line-height:1;cursor:pointer}' +
    '.cmbody{flex:1;min-height:0;overflow:auto;padding:4px 16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}' +
    '.cmbody.top{justify-content:flex-start}' +
    '.cmfoot{display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 16px);flex-wrap:wrap}' +
    '.cmmsg{text-align:center;font-size:15px;line-height:1.5;max-width:520px;margin:0}.cmov.dark .cmmsg{color:#d7dbe0}' +
    '.cmsmall{text-align:center;font-size:12px;color:var(--muted);max-width:520px;margin:0}.cmov.dark .cmsmall{color:#9aa3ad}' +
    '.cmvid{position:relative;width:100%;max-width:960px;flex:1;min-height:200px;border-radius:18px;overflow:hidden;background:#000}' +
    '.cmvid video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}' +
    '.cmvid .g{position:absolute;inset:16% 7%;pointer-events:none;border-radius:14px;' +
    'background:linear-gradient(#fff,#fff) 0 0/28px 3px,linear-gradient(#fff,#fff) 0 0/3px 28px,linear-gradient(#fff,#fff) 100% 0/28px 3px,linear-gradient(#fff,#fff) 100% 0/3px 28px,' +
    'linear-gradient(#fff,#fff) 0 100%/28px 3px,linear-gradient(#fff,#fff) 0 100%/3px 28px,linear-gradient(#fff,#fff) 100% 100%/28px 3px,linear-gradient(#fff,#fff) 100% 100%/3px 28px;background-repeat:no-repeat;opacity:.9}' +
    '.cmshut{width:76px;height:76px;border-radius:50%;border:5px solid #fff;background:var(--seal);box-shadow:0 0 0 3px rgba(0,0,0,.3);cursor:pointer;flex:none}.cmshut:active{transform:scale(.94)}' +
    '.cmb{padding:12px 18px;border-radius:14px;font:inherit;font-size:15px;font-weight:600;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}' +
    '.cmov.dark .cmb{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.25);color:#fff}' +
    '.cmb.p,.cmov.dark .cmb.p{background:var(--ink);color:var(--bg);border-color:var(--ink)}.cmov.dark .cmb.p{background:#fff;color:#111;border-color:#fff}.cmb:disabled{opacity:.4;cursor:default}' +
    '.cmside{width:120px;display:flex;justify-content:center}' +
    '.cmcrop{position:relative;max-width:100%;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;border-radius:12px;line-height:0}' +
    '.cmcrop canvas{display:block;max-width:100%;max-height:calc(100vh - 240px);max-height:calc(100dvh - 240px);width:auto;height:auto}' +
    '.cmbox{position:absolute;border:2px solid #fff;box-shadow:0 0 0 9999px rgba(0,0,0,.5);cursor:move;touch-action:none}' +
    '.cmbox i{position:absolute;width:34px;height:34px;touch-action:none}.cmbox i::after{content:"";position:absolute;width:16px;height:16px;border:4px solid var(--seal)}' +
    '.cmbox .nw{left:-17px;top:-17px;cursor:nwse-resize}.cmbox .nw::after{left:13px;top:13px;border-right:0;border-bottom:0}' +
    '.cmbox .ne{right:-17px;top:-17px;cursor:nesw-resize}.cmbox .ne::after{right:13px;top:13px;border-left:0;border-bottom:0}' +
    '.cmbox .sw{left:-17px;bottom:-17px;cursor:nesw-resize}.cmbox .sw::after{left:13px;bottom:13px;border-right:0;border-top:0}' +
    '.cmbox .se{right:-17px;bottom:-17px;cursor:nwse-resize}.cmbox .se::after{right:13px;bottom:13px;border-left:0;border-top:0}' +
    '.cmthumb{max-width:min(100%,520px);max-height:28vh;border-radius:10px;border:1px solid var(--line);object-fit:contain;background:#fff}' +
    '.cmprog{width:min(100%,360px);height:10px;border-radius:6px;background:var(--line);overflow:hidden}.cmprog i{display:block;height:100%;width:0;background:var(--seal);transition:width .3s}' +
    '.cmprog.ind i{width:35%;animation:cmind 1.2s ease-in-out infinite}@keyframes cmind{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}' +
    '.cmedit{width:100%;max-width:720px;display:flex;flex-direction:column;gap:10px;align-items:stretch}' +
    '.cmedit textarea{width:100%;min-height:130px;padding:12px 14px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);font-family:var(--serif);font-size:22px;line-height:1.45;resize:vertical;outline:0}.cmedit textarea:focus{border-color:var(--seal)}' +
    '.cmwarn{font-size:14px;line-height:1.45;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,#d08a1e 14%,var(--surface));border:1px solid color-mix(in srgb,#d08a1e 45%,var(--line))}' +
    '.cmchars{margin-top:14px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px}' +
    '.cmchars h4{margin:0 0 10px;font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em}' +
    '.cmgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}' +
    '.cmch{display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px 8px;border:1px solid var(--line);border-radius:12px;background:color-mix(in srgb,var(--ink) 4%,var(--surface));font:inherit;color:var(--ink);cursor:pointer;min-width:0}' +
    '.cmch:hover{border-color:var(--ink)}.cmch b{font-family:var(--serif);font-size:38px;line-height:1.15;font-weight:600}' +
    '.cmch i{font-style:normal;color:var(--seal);font-size:14px;font-weight:600}' +
    '.cmch span{font-size:12px;color:var(--muted);text-align:center;line-height:1.25;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}' +
    '@media (min-width:1024px){.cmgrid{grid-template-columns:repeat(auto-fill,minmax(110px,1fr))}}';
  document.head.appendChild(css);

  var CAM = '<svg viewBox="0 0 24 24"><path d="M4 8h3l1.6-2.4A1 1 0 0 1 9.4 5h5.2a1 1 0 0 1 .8.6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/></svg>';
  var cb = mk('button', 'ib cmbtn'); cb.type = 'button'; cb.innerHTML = CAM;
  var go = $('trGo'); if (go && go.parentNode === tact) tact.insertBefore(cb, go); else tact.appendChild(cb);
  cb.addEventListener('click', function () { open(); });
  function label() { cb.setAttribute('aria-label', t2('cm_btn')); cb.title = t2('cm_btn'); }
  label();

  /* ================= Tesseract.js, loaded on first use ================= */
  var TV = '7.0.0', CDN = 'https://cdn.jsdelivr.net/npm/';
  var libP = null, workerP = null, onProg = null, idle = 0;
  function loadLib() {
    if (window.Tesseract) return Promise.resolve();
    if (!libP) libP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = CDN + 'tesseract.js@' + TV + '/dist/tesseract.min.js'; s.async = true;
      s.onload = function () { res(); }; s.onerror = function () { libP = null; s.remove(); rej(new Error('net')); };
      document.head.appendChild(s);
    });
    return libP;
  }
  function getWorker() {
    clearTimeout(idle);
    if (!workerP) workerP = loadLib().then(function () {
      return Tesseract.createWorker('chi_sim', 1, {   /* 1 = the LSTM engine only (smaller, more accurate) */
        workerPath: CDN + 'tesseract.js@' + TV + '/dist/worker.min.js',
        corePath: CDN + 'tesseract.js-core@' + TV,
        langPath: CDN + '@tesseract.js-data/chi_sim@1.0.0/4.0.0_best_int',
        logger: function (m) { if (onProg) onProg(m); }
      });
    }).then(function (w) { try { localStorage.setItem('zh-ocr', '1'); } catch (e) {} return w; })
      .catch(function (e) { workerP = null; throw e; });
    return workerP;
  }
  function idleLater() {   /* free the memory a while after the last scan */
    clearTimeout(idle);
    idle = setTimeout(function () { if (workerP && !ov) { var p = workerP; workerP = null; p.then(function (w) { w.terminate(); }).catch(function () {}); } }, 90000);
  }

  /* ================= the scanner window ================= */
  var ov = null, stream = null, SRC = null, CROP = null, seq = 0;
  function el(tag, cls, text) { return mk(tag, cls, text); }
  function open() {
    if (ov) return;
    ov = el('div', 'ov cmov');
    ov.innerHTML = '<div class="cmin"><div class="cmtop"><b></b><button class="cmx" type="button" aria-label="Close">×</button></div><div class="cmbody"></div><div class="cmfoot"></div></div>';
    ov.querySelector('.cmtop b').textContent = t2('cm_ttl');
    ov.querySelector('.cmx').addEventListener('click', close);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });   /* the phone Back button clicks the .ov itself */
    document.body.appendChild(ov);
    document.addEventListener('paste', onPaste, true);
    camStep();
  }
  function close() {
    seq++; stopCam(); onProg = null; document.removeEventListener('paste', onPaste, true);
    if (ov) { ov.remove(); ov = null; }
    idleLater();
  }
  function parts(dark, top) {
    ov.classList.toggle('dark', !!dark);
    var b = ov.querySelector('.cmbody'), ft = ov.querySelector('.cmfoot');
    b.textContent = ''; ft.textContent = ''; b.classList.toggle('top', !!top);
    return { b: b, f: ft };
  }
  function btn(text, cls, fn) { var x = el('button', 'cmb' + (cls ? ' ' + cls : ''), text); x.type = 'button'; x.addEventListener('click', fn); return x; }
  function fileBtn(text, cls, capture) {
    var inp = el('input'); inp.type = 'file'; inp.accept = 'image/*'; inp.hidden = true;
    if (capture) inp.setAttribute('capture', 'environment');
    inp.addEventListener('change', function () { var fl = inp.files && inp.files[0]; if (fl) fromFile(fl); inp.value = ''; });
    var x = btn(text, cls, function () { inp.click(); });
    return [x, inp];
  }
  function stopCam() { if (stream) { stream.getTracks().forEach(function (t) { try { t.stop(); } catch (e) {} }); stream = null; } }

  /* step 1: live camera, or the two buttons when there is no camera access */
  function camStep() {
    seq++; stopCam();
    var md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { noCamStep(); return; }
    var P = parts(true), my = seq;
    var box = el('div', 'cmvid'), v = el('video'); v.setAttribute('playsinline', ''); v.muted = true; v.autoplay = true;
    box.append(v, el('div', 'g'));
    P.b.append(box, el('p', 'cmmsg', t2('cm_aim')), el('p', 'cmsmall', t2('cm_paste')));
    var up = fileBtn(t2('cm_pick'), '', false);
    var sh = el('button', 'cmshut'); sh.type = 'button'; sh.setAttribute('aria-label', t2('cm_take')); sh.disabled = true;
    var l = el('div', 'cmside'), r = el('div', 'cmside'); l.append(up[0], up[1]);
    P.f.append(l, sh, r);
    sh.addEventListener('click', function () {
      if (!v.videoWidth) return;
      var c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d').drawImage(v, 0, 0);
      stopCam(); setSource(c, { x: .05, y: .12, w: .9, h: .76 });
    });
    md.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false })
      .then(function (s) {
        if (my !== seq || !ov) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
        stream = s; v.srcObject = s;
        var p = v.play(); if (p && p.catch) p.catch(function () {});
        sh.disabled = false;
      })
      .catch(function () { if (my === seq && ov) noCamStep(); });
  }
  function noCamStep() {
    var P = parts(false);
    var ic = el('div'); ic.innerHTML = CAM; ic.style.cssText = 'width:72px;height:72px;color:var(--seal)';
    ic.firstChild.setAttribute('style', 'width:72px;height:72px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linejoin:round');
    P.b.append(ic, el('p', 'cmmsg', t2('cm_nocam')), el('p', 'cmsmall', t2('cm_priv')), el('p', 'cmsmall', t2('cm_paste')));
    var a = fileBtn(t2('cm_take'), 'p', true), b = fileBtn(t2('cm_pick'), '', false);
    P.f.append(a[0], a[1], b[0], b[1]);
  }
  /* Ctrl+V of a screenshot or any copied picture while the window is open */
  function onPaste(e) {
    if (!ov) return;
    var items = (e.clipboardData && e.clipboardData.items) || [], fl = null;
    for (var i = 0; i < items.length; i++) if (items[i].kind === 'file' && /^image\//.test(items[i].type)) { fl = items[i].getAsFile(); break; }
    if (!fl) return;
    e.preventDefault(); e.stopPropagation();
    fromFile(fl);
  }
  function fromFile(file) {
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function () {
      var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
      c.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(url);
      stopCam(); setSource(c, { x: .03, y: .03, w: .94, h: .94 });
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }
  /* keep the picture at most 2400 px on its long side */
  function setSource(c, crop) {
    var k = Math.min(1, 2400 / Math.max(c.width, c.height));
    if (k < 1) { var d = document.createElement('canvas'); d.width = Math.round(c.width * k); d.height = Math.round(c.height * k); d.getContext('2d').drawImage(c, 0, 0, d.width, d.height); c = d; }
    SRC = c; CROP = crop; cropStep();
  }
  function rotate() {
    var d = document.createElement('canvas'); d.width = SRC.height; d.height = SRC.width;
    var g = d.getContext('2d'); g.translate(d.width, 0); g.rotate(Math.PI / 2); g.drawImage(SRC, 0, 0);
    SRC = d; CROP = { x: 1 - CROP.y - CROP.h, y: CROP.x, w: CROP.h, h: CROP.w }; cropStep();
  }

  /* step 2: the frame around the text */
  function cropStep() {
    seq++;
    var P = parts(true);
    var wrap = el('div', 'cmcrop'), view = document.createElement('canvas');
    view.width = SRC.width; view.height = SRC.height; view.getContext('2d').drawImage(SRC, 0, 0);
    var box = el('div', 'cmbox');
    ['nw', 'ne', 'sw', 'se'].forEach(function (h) { var i = el('i', h); i.dataset.h = h; box.appendChild(i); });
    wrap.append(view, box);
    P.b.append(el('p', 'cmmsg', t2('cm_crop')), wrap);
    function place() { box.style.left = CROP.x * 100 + '%'; box.style.top = CROP.y * 100 + '%'; box.style.width = CROP.w * 100 + '%'; box.style.height = CROP.h * 100 + '%'; }
    place();
    var drag = null;
    box.addEventListener('pointerdown', function (e) {
      e.preventDefault(); var R = view.getBoundingClientRect();
      drag = { h: e.target.dataset.h || 'move', x: e.clientX, y: e.clientY, c: { x: CROP.x, y: CROP.y, w: CROP.w, h: CROP.h }, W: R.width, H: R.height, id: e.pointerId };
      try { box.setPointerCapture(e.pointerId); } catch (x) {}
    });
    box.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = (e.clientX - drag.x) / drag.W, dy = (e.clientY - drag.y) / drag.H, c = drag.c, M = 0.06, n = {};
      if (drag.h === 'move') { n.w = c.w; n.h = c.h; n.x = Math.max(0, Math.min(1 - c.w, c.x + dx)); n.y = Math.max(0, Math.min(1 - c.h, c.y + dy)); }
      else {
        var L = c.x, T = c.y, Rr = c.x + c.w, B = c.y + c.h;
        if (drag.h.indexOf('w') >= 0) L = Math.max(0, Math.min(Rr - M, L + dx)); else Rr = Math.min(1, Math.max(L + M, Rr + dx));
        if (drag.h.indexOf('n') >= 0) T = Math.max(0, Math.min(B - M, T + dy)); else B = Math.min(1, Math.max(T + M, B + dy));
        n = { x: L, y: T, w: Rr - L, h: B - T };
      }
      CROP = n; place();
    });
    function up() { drag = null; }
    box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
    P.f.append(btn('⟳ ' + t2('cm_rot'), '', rotate), btn(t2('cm_retake'), '', camStep), btn(t2('cm_read'), 'p', readStep));
  }

  /* the framed part, enlarged or shrunk to a size Tesseract likes, grey, with stretched contrast (dark background -> inverted) */
  function prepared() {
    var sx = Math.round(CROP.x * SRC.width), sy = Math.round(CROP.y * SRC.height), sw = Math.max(8, Math.round(CROP.w * SRC.width)), sh = Math.max(8, Math.round(CROP.h * SRC.height));
    var big = Math.max(sw, sh), k = big > 2000 ? 2000 / big : big < 1200 ? Math.min(2.5, 1200 / big) : 1;
    var c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(SRC, sx, sy, sw, sh, 0, 0, c.width, c.height);
    try {
      var im = g.getImageData(0, 0, c.width, c.height), d = im.data, hist = new Array(256).fill(0), N = d.length / 4, i;
      for (i = 0; i < d.length; i += 4) { var y = Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]); d[i] = y; hist[y]++; }
      var acc = 0, lo = 0, hi = 255, med = 128;
      for (i = 0; i < 256; i++) { acc += hist[i]; if (acc < N * 0.02) lo = i; if (acc < N * 0.5) med = i; if (acc < N * 0.98) hi = i; }
      hi = Math.max(hi, lo + 30); var inv = med < 110, span = hi - lo;
      for (i = 0; i < d.length; i += 4) { var v = Math.max(0, Math.min(255, (d[i] - lo) * 255 / span)); if (inv) v = 255 - v; d[i] = d[i + 1] = d[i + 2] = v; }
      g.putImageData(im, 0, 0);
    } catch (e) {}
    return c;
  }
  var HANS = '\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef';
  var HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
  function clean(t) {
    var gap = new RegExp('([' + HANS + '])\\s+(?=[' + HANS + '])', 'g');
    return String(t || '').split(/\n/).map(function (l) { return l.replace(/[|_~`^\\]/g, '').replace(/\s+/g, ' ').replace(gap, '$1').replace(/\s+(?=[!?,.;:！？，。；：、])/g, '').trim(); })
      .filter(function (l) { return HAN.test(l); }).join('\n');
  }

  /* step 3: reading */
  function readStep() {
    var my = ++seq, P = parts(false), pic = prepared();
    var th = el('img', 'cmthumb'); th.src = pic.toDataURL('image/jpeg', .8);
    var bar = el('div', 'cmprog ind'), fill = el('i'); bar.appendChild(fill);
    var msg = el('p', 'cmmsg', t2(localStorage.getItem('zh-ocr') ? 'cm_prep' : 'cm_dl'));
    P.b.append(th, bar, msg);
    if (!localStorage.getItem('zh-ocr')) P.b.appendChild(el('p', 'cmsmall', t2('cm_once')));
    P.f.append(btn(t2('cm_cancel'), '', function () { cropStep(); }));
    onProg = function (m) {
      if (my !== seq) return;
      if (m.status === 'recognizing text') { bar.classList.remove('ind'); fill.style.width = Math.round((m.progress || 0) * 100) + '%'; msg.textContent = f(t2('cm_reading'), { n: Math.round((m.progress || 0) * 100) }); }
    };
    getWorker().then(function (w) {
      if (my !== seq) return null;
      msg.textContent = f(t2('cm_reading'), { n: 0 });
      return w.recognize(pic);
    }).then(function (r) {
      if (my !== seq || !r) return;
      var d = r.data || {};
      editStep(clean(d.text), d.confidence, th.src);
      idleLater();
    }).catch(function () {
      if (my !== seq) return;
      var Q = parts(false);
      Q.b.append(el('p', 'cmmsg', t2('cm_fail')));
      Q.f.append(btn(t2('cm_retake'), '', camStep), btn(t2('cm_again'), 'p', readStep));
    });
  }
  window.__zhOcrClean = clean;   /* used by tests */

  /* step 4: check / fix the text, then translate */
  function editStep(text, conf, thumb) {
    seq++;
    var P = parts(false, true), wrap = el('div', 'cmedit');
    var th = el('img', 'cmthumb'); th.src = thumb; th.style.alignSelf = 'center';
    wrap.appendChild(th);
    if (!text) {
      wrap.appendChild(el('p', 'cmmsg', t2('cm_none')));
      P.b.appendChild(wrap);
      P.f.append(btn(t2('cm_retake'), 'p', camStep));
      return;
    }
    var ta = el('textarea'); ta.lang = 'zh'; ta.value = text; ta.rows = Math.min(8, Math.max(3, text.split('\n').length + 1)); ta.spellcheck = false;
    wrap.append(el('p', 'cmmsg', t2('cm_check')), ta);
    
    P.b.appendChild(wrap);
    var tb = btn(t2('cm_tr'), 'p', function () { var v = ta.value.trim(); if (v) { close(); translate(v); } });
    ta.addEventListener('input', function () { tb.disabled = !ta.value.trim(); });
    P.f.append(btn(t2('cm_again'), '', camStep), tb);
  }

  /* ================= into the Translator ================= */
  var SCAN = '', box = null, userDst = null;
  var dsel = $('dstLang'); if (dsel) dsel.addEventListener('change', function (e) { if (e.isTrusted) userDst = dsel.value; });
  function setSel(id, v) { var s = $(id); if (s && s.value !== v) { s.value = v; s.dispatchEvent(new Event('change')); } }
  function translate(text) {
    var to = userDst === 'en' || userDst === 'ru' ? userDst : (lang === 'ru' ? 'ru' : 'en');   /* the app language, unless the learner picked one */
    tin.value = '';   /* empty first, so switching the languages does not translate the old text */
    setSel('srcLang', 'zh'); setSel('dstLang', to);
    tin.value = text; SCAN = text;
    tin.dispatchEvent(new Event('input'));
    var g = $('trGo'); if (g) g.click();
    chars(text);
    try { tview.scrollIntoView({ block: 'start' }); } catch (e) {}
  }
  function meanOf(c) {
    var ru = lang === 'ru', D = null;
    if (WORDS[c]) return (ru && RU[c]) || WORDS[c][2];
    try { D = info(c); } catch (e) {}
    var en = (D && D.d) || '';
    if (ru) { if (RU[c]) return RU[c]; try { if (typeof RUC === 'object' && RUC[en]) return RUC[en]; } catch (e) {} }
    return en;
  }
  function pyOf(c) {
    try { if (WORDS[c]) return WORDS[c][1]; var D = (typeof HZ === 'object' && HZ[c]) || info(c); return D && D.p ? D.p[0] : ''; } catch (e) { return ''; }
  }
  function chars(text) {
    if (box) { box.remove(); box = null; }
    var all = Array.from(text).filter(function (c) { return HAN.test(c); });
    if (!all.length) return;
    var b = box = el('div', 'cmchars');
    b.appendChild(el('h4', '', t2('cm_chars')));
    var grid = el('div', 'cmgrid'); b.appendChild(grid);
    var note = $('trNote'); if (note && note.parentNode === tview) tview.insertBefore(b, note); else tview.appendChild(b);
    function paint() {
      if (box !== b) return;
      grid.textContent = '';
      var ctx = window.zhPyOf ? zhPyOf(all.join('')) : [], seen = {};
      all.forEach(function (c, i) {
        if (seen[c]) return; seen[c] = 1;
        var t = el('button', 'cmch'); t.type = 'button';
        var z = el('b', '', c); z.lang = 'zh';
        var m = meanOf(c);
        t.append(z, el('i', '', String(ctx[i] || pyOf(c)).toLowerCase()), el('span', '', m.length > 50 ? m.slice(0, 48) + '…' : m));
        t.title = m;
        t.addEventListener('click', function () { openHz(c); hzFrom = 'translator'; });
        grid.appendChild(t);
      });
    }
    paint();
    try { ensureDB().then(paint); } catch (e) {}
  }
  /* the tiles belong to the scanned text: they go when the text is changed or cleared */
  tin.addEventListener('input', function () { if (box && tin.value.trim() !== SCAN.trim()) { box.remove(); box = null; } });
  var clr = $('trClear'); if (clr) clr.addEventListener('click', function () { if (box) { box.remove(); box = null; } SCAN = ''; });
  var _swp = $('swap'); if (_swp) _swp.addEventListener('click', function () { if (box) { box.remove(); box = null; } SCAN = ''; });
  /* leaving the Translator closes the scanner */
  new MutationObserver(function () { if (tview.hidden && ov) close(); }).observe(tview, { attributes: true, attributeFilter: ['hidden'] });
  var _alCm = applyLang; applyLang = function () { _alCm.apply(this, arguments); label(); if (box && SCAN) chars(SCAN); };
})();
