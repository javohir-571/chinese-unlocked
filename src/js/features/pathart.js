/* ===== Scenery for the lesson path (lessons.js) =====
   The path of bites sits on a painted landscape card: a sunrise panorama with misty mountains at the top,
   then a meadow (grass, flowers, pebbles) with a dirt trail. Beside the path stand big shaded landmarks
   (pagoda, bridge, cherry tree, gate, lantern, moon gate, mountains, koi pond, Great Wall, pavilion, bamboo).
   They stay misty until the learner passes them, then they light up.
   Everything is drawn in code (SVG); shared colour gradients have ids starting with "lg-". */
(function () {
  var DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<linearGradient id="lg-red" x1="0" x2="1"><stop offset="0" stop-color="#e3604f"/><stop offset=".55" stop-color="#bd3328"/><stop offset="1" stop-color="#8c2119"/></linearGradient>' +
    '<linearGradient id="lg-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b9c8b"/><stop offset=".6" stop-color="#2f5d50"/><stop offset="1" stop-color="#1f4037"/></linearGradient>' +
    '<linearGradient id="lg-gold" x1="0" x2="1"><stop offset="0" stop-color="#fbe08a"/><stop offset="1" stop-color="#d39b1a"/></linearGradient>' +
    '<linearGradient id="lg-wood" x1="0" x2="1"><stop offset="0" stop-color="#9a6a3e"/><stop offset="1" stop-color="#553620"/></linearGradient>' +
    '<linearGradient id="lg-stone" x1="0" x2="1"><stop offset="0" stop-color="#ece6da"/><stop offset=".6" stop-color="#c7bead"/><stop offset="1" stop-color="#9c9282"/></linearGradient>' +
    '<linearGradient id="lg-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6e3f2"/><stop offset="1" stop-color="#5aa3c6"/></linearGradient>' +
    '<radialGradient id="lg-pink" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff0f5"/><stop offset=".45" stop-color="#f7b7cc"/><stop offset="1" stop-color="#e2809f"/></radialGradient>' +
    '<radialGradient id="lg-leaf" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#b5e58f"/><stop offset=".5" stop-color="#6aa84f"/><stop offset="1" stop-color="#3f7a30"/></radialGradient>' +
    '<linearGradient id="lg-mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fae9f"/><stop offset="1" stop-color="#c9dccf"/></linearGradient>' +
    '<linearGradient id="lg-mtn2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f8a76"/><stop offset="1" stop-color="#a7c7b2"/></linearGradient>' +
    '<linearGradient id="lg-wall" x1="0" x2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e3d8c4"/></linearGradient>' +
    '<linearGradient id="lg-bam" x1="0" x2="1"><stop offset="0" stop-color="#a4dc7f"/><stop offset=".5" stop-color="#5f9e45"/><stop offset="1" stop-color="#3a7029"/></linearGradient>' +
    '<radialGradient id="lg-sh"><stop offset="0" stop-color="#2c3b1f" stop-opacity=".32"/><stop offset="1" stop-color="#2c3b1f" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="lg-glow"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f7c95a" stop-opacity=".8"/><stop offset="1" stop-color="#f7c95a" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="lg-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f9d9b0"/><stop offset=".55" stop-color="#fcebd2"/><stop offset="1" stop-color="#f4f0dc"/></linearGradient>' +
    '<linearGradient id="lg-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6b5"/><stop offset=".4" stop-color="#bddb9f"/><stop offset="1" stop-color="#a8cf8b"/></linearGradient>' +
    '</defs></svg>';
  var SH = function (rx) { return '<ellipse cx="60" cy="110" rx="' + (rx || 44) + '" ry="7" fill="url(#lg-sh)"/>'; };
  /* a wall with a light left side and a shaded right side */
  function wall(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#lg-red)"/>'; }
  /* a curved Chinese roof with upturned eaves */
  function roof(cx, y, w, h) {
    var l = cx - w / 2, r = cx + w / 2;
    return '<path d="M' + (l - 4) + ' ' + (y - 4) + 'Q' + (l + 4) + ' ' + (y + 2) + ' ' + (l + 10) + ' ' + y + 'L' + (r - 10) + ' ' + y + 'Q' + (r - 4) + ' ' + (y + 2) + ' ' + (r + 4) + ' ' + (y - 4) +
      'Q' + (r - 8) + ' ' + (y - h * .55) + ' ' + cx + ' ' + (y - h) + 'Q' + (l + 8) + ' ' + (y - h * .55) + ' ' + (l - 4) + ' ' + (y - 4) + 'Z" fill="url(#lg-roof)"/>' +
      '<path d="M' + (l + 6) + ' ' + (y - 1) + 'L' + (r - 6) + ' ' + (y - 1) + '" stroke="#f2c04b" stroke-width="1.6"/>';
  }
  var ART = {
    pagoda: SH(40) + '<rect x="32" y="98" width="56" height="11" rx="2" fill="url(#lg-stone)"/><rect x="28" y="106" width="64" height="5" rx="2" fill="#a59b8b"/>' +
      wall(40, 80, 40, 18) + '<rect x="55" y="86" width="10" height="12" rx="5" fill="#5b2a1e"/>' + roof(60, 81, 60, 13) +
      wall(44, 63, 32, 14) + '<rect x="56" y="66" width="8" height="8" fill="#f6d77a"/>' + roof(60, 64, 50, 12) +
      wall(47, 47, 26, 13) + '<rect x="57" y="50" width="6" height="7" fill="#f6d77a"/>' + roof(60, 48, 42, 11) +
      wall(50, 33, 20, 11) + roof(60, 34, 34, 10) +
      '<path d="M60 25V8" stroke="url(#lg-gold)" stroke-width="2.5"/><circle cx="60" cy="18" r="2.6" fill="#f2c04b"/><circle cx="60" cy="12" r="2.2" fill="#f2c04b"/><circle cx="60" cy="7" r="2" fill="#f7d774"/>',
    bridge: SH(52) + '<path d="M0 94Q60 84 120 94V114Q60 106 0 114Z" fill="url(#lg-water)"/><path d="M14 102q8-3 16 0M70 106q8-3 16 0M92 99q6-2 12 0" stroke="#fff" stroke-width="1.4" opacity=".7" fill="none"/>' +
      '<path d="M22 108Q60 128 98 108" stroke="#bd3328" stroke-width="6" fill="none" opacity=".25"/>' +
      '<path d="M4 98Q60 36 116 98L106 98Q60 52 14 98Z" fill="url(#lg-red)"/><path d="M8 84Q60 26 112 84" stroke="#8c2119" stroke-width="2.2" fill="none"/>' +
      '<path d="M14 80V90M26 66V78M40 55V68M60 49V62M80 55V68M94 66V78M106 80V90" stroke="#8c2119" stroke-width="2.4"/>' +
      '<circle cx="14" cy="79" r="2.2" fill="#f2c04b"/><circle cx="106" cy="79" r="2.2" fill="#f2c04b"/><circle cx="60" cy="48" r="2.2" fill="#f2c04b"/>',
    cherry: SH(46) + '<path d="M58 110C57 92 60 80 52 66M57 86C64 78 72 72 82 68M54 74C46 66 38 62 30 62" stroke="url(#lg-wood)" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g fill="url(#lg-pink)"><circle cx="30" cy="54" r="17"/><circle cx="52" cy="40" r="22"/><circle cx="78" cy="48" r="19"/><circle cx="92" cy="66" r="14"/><circle cx="42" cy="66" r="13"/><circle cx="66" cy="62" r="15"/><circle cx="20" cy="70" r="10"/></g>' +
      '<g fill="#fff" opacity=".65"><circle cx="46" cy="32" r="3"/><circle cx="72" cy="42" r="2.5"/><circle cx="26" cy="48" r="2.5"/><circle cx="86" cy="60" r="2"/></g>' +
      '<g class="lnpetal" fill="#f7a8c4"><ellipse cx="96" cy="88" rx="2.4" ry="1.4"/><ellipse cx="24" cy="96" rx="2.4" ry="1.4"/><ellipse cx="78" cy="100" rx="2" ry="1.2"/></g>',
    gate: SH(50) + '<rect x="18" y="104" width="16" height="6" rx="1" fill="url(#lg-stone)"/><rect x="86" y="104" width="16" height="6" rx="1" fill="url(#lg-stone)"/>' +
      '<rect x="21" y="40" width="10" height="66" fill="url(#lg-red)"/><rect x="89" y="40" width="10" height="66" fill="url(#lg-red)"/><rect x="44" y="52" width="7" height="54" fill="url(#lg-red)"/><rect x="69" y="52" width="7" height="54" fill="url(#lg-red)"/>' +
      '<rect x="16" y="44" width="88" height="9" fill="url(#lg-red)"/><rect x="16" y="52" width="88" height="2.5" fill="#f2c04b"/>' +
      '<rect x="49" y="57" width="22" height="16" rx="2" fill="url(#lg-gold)" stroke="#8c2119" stroke-width="1.5"/><text x="60" y="70" text-anchor="middle" font-size="12" font-weight="800" fill="#8c2119" font-family="serif">福</text>' +
      roof(60, 44, 96, 16) + roof(26, 60, 26, 7) + roof(94, 60, 26, 7) + '<circle cx="60" cy="26" r="3" fill="#f2c04b"/>',
    lantern: SH(42) + '<g fill="url(#lg-stone)"><ellipse cx="88" cy="104" rx="20" ry="8"/><ellipse cx="102" cy="98" rx="11" ry="7"/></g><ellipse cx="86" cy="100" rx="10" ry="3" fill="#7fae5b" opacity=".7"/>' +
      '<rect x="44" y="96" width="32" height="12" rx="2" fill="url(#lg-stone)"/><rect x="53" y="70" width="14" height="27" fill="url(#lg-stone)"/><rect x="40" y="64" width="40" height="7" rx="2" fill="url(#lg-stone)"/>' +
      '<rect x="44" y="40" width="32" height="24" rx="2" fill="url(#lg-stone)"/><circle class="lnglow" cx="60" cy="52" r="16" fill="url(#lg-glow)"/><rect x="52" y="45" width="16" height="14" rx="1" fill="#ffe08a"/>' +
      '<path d="M34 42Q60 22 86 42Z" fill="url(#lg-stone)"/><path d="M34 42H86" stroke="#9c9282" stroke-width="2"/><circle cx="60" cy="24" r="4" fill="url(#lg-stone)"/>' +
      '<path d="M18 108q4-14 8 0M24 108q3-11 6 0M30 108q2-8 4 0" stroke="#5f9e45" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    moongate: SH(54) + '<rect x="6" y="44" width="108" height="64" fill="url(#lg-wall)"/><path d="M2 46Q60 38 118 46L114 38Q60 30 6 38Z" fill="url(#lg-roof)"/><path d="M6 44H114" stroke="#1f4037" stroke-width="2"/>' +
      '<circle cx="60" cy="80" r="26" fill="url(#lg-sky)"/><path d="M34 86Q60 72 86 86V106H34Z" fill="#a8cf8b"/>' +
      '<path d="M50 106V62M58 106V58M68 106V66" stroke="url(#lg-bam)" stroke-width="4"/><path d="M50 70q10-5 14 0q-8 3-14 0zM58 64q-10-5-13 0q7 3 13 0zM68 74q9-4 12 1q-7 2-12-1z" fill="#6aa84f"/>' +
      '<circle cx="60" cy="80" r="26" fill="none" stroke="url(#lg-stone)" stroke-width="5"/><rect x="34" y="104" width="52" height="6" fill="url(#lg-stone)"/>',
    mountain: SH(54) + '<path d="M4 108L34 40L48 58L66 22L92 66L104 54L118 108Z" fill="url(#lg-mtn)"/><path d="M66 22L72 36L66 34L60 40Z" fill="#fff" opacity=".8"/>' +
      '<path d="M0 110L22 70L40 88L58 60L84 98L98 84L120 110Z" fill="url(#lg-mtn2)"/>' +
      '<path class="lnfall" d="M58 62V96" stroke="#e9f6fb" stroke-width="3" stroke-dasharray="4 3"/>' +
      '<g fill="#fff" opacity=".75"><ellipse cx="30" cy="80" rx="26" ry="5"/><ellipse cx="92" cy="72" rx="22" ry="4"/><ellipse cx="62" cy="100" rx="34" ry="5"/></g>' +
      '<rect x="62" y="16" width="8" height="6" fill="url(#lg-red)"/><path d="M58 17Q66 10 74 17Z" fill="url(#lg-roof)"/>',
    pond: SH(54) + '<ellipse cx="60" cy="92" rx="54" ry="20" fill="url(#lg-stone)"/><ellipse cx="60" cy="90" rx="47" ry="15" fill="url(#lg-water)"/>' +
      '<g class="lnkoi"><path d="M30 88q8-6 16 0q-8 6-16 0zM46 88l6-5v10z" fill="#f08a24"/><path d="M70 94q7-5 14 0q-7 5-14 0zM84 94l5-4v8z" fill="#fff"/><circle cx="74" cy="93" r="2" fill="#f08a24"/></g>' +
      '<path d="M86 82a8 5 0 1 0 2 -6l-4 3z" fill="#6aa84f"/><path d="M24 96a7 4 0 1 0 2 -5l-3 2z" fill="#7cc35a"/>' +
      '<g transform="translate(88 78)"><path d="M0 0q-6-8 0-12q6 4 0 12zM0 0q-10-4-10-10q8 0 10 10zM0 0q10-4 10-10q-8 0-10 10z" fill="url(#lg-pink)"/><circle r="2" cy="-3" fill="#f2c04b"/></g>' +
      '<g fill="url(#lg-stone)"><ellipse cx="14" cy="80" rx="9" ry="7"/><ellipse cx="108" cy="96" rx="8" ry="6"/></g>',
    wall: SH(56) + '<path d="M0 110Q30 70 60 84T120 64V112H0Z" fill="#9cc77f"/><path d="M0 112Q40 92 80 100T120 96V112Z" fill="#8bbb6e"/>' +
      '<path d="M0 98L30 74L58 84L84 62L120 52" stroke="url(#lg-stone)" stroke-width="12" fill="none" stroke-linejoin="round"/>' +
      '<path d="M0 90L30 66L58 76L84 54L120 44" stroke="#c7bead" stroke-width="4" stroke-dasharray="4 3" fill="none" stroke-linejoin="round"/>' +
      '<rect x="74" y="38" width="20" height="22" fill="url(#lg-stone)"/><path d="M74 38V34H78V38M82 38V34H86V38M90 38V34H94V38" fill="#c7bead" stroke="#c7bead" stroke-width="1"/><rect x="81" y="46" width="6" height="8" rx="3" fill="#6b5e4c"/>',
    pavilion: SH(48) + '<path d="M22 102H98L104 110H16Z" fill="url(#lg-stone)"/><rect x="30" y="60" width="5" height="42" fill="url(#lg-red)"/><rect x="85" y="60" width="5" height="42" fill="url(#lg-red)"/><rect x="50" y="62" width="5" height="40" fill="url(#lg-red)"/><rect x="65" y="62" width="5" height="40" fill="url(#lg-red)"/>' +
      '<path d="M30 92H90" stroke="#8c2119" stroke-width="2"/><path d="M30 86H90" stroke="#8c2119" stroke-width="1" stroke-dasharray="2 4"/>' +
      roof(60, 62, 76, 14) + roof(60, 46, 46, 14) + '<path d="M60 32V24" stroke="#f2c04b" stroke-width="2.5"/><circle cx="60" cy="23" r="3" fill="#f2c04b"/>' +
      '<g class="lnswing"><path d="M24 62V68" stroke="#8a6a2e"/><ellipse cx="24" cy="73" rx="5" ry="5.5" fill="#d33a2c"/></g><g class="lnswing"><path d="M96 62V68" stroke="#8a6a2e"/><ellipse cx="96" cy="73" rx="5" ry="5.5" fill="#d33a2c"/></g>',
    bamboo: SH(46) + '<g stroke-linecap="round"><path d="M30 110V22M46 110V10M64 110V30M80 110V16M96 110V40" stroke="url(#lg-bam)" stroke-width="7"/>' +
      '<path d="M27 50h6M27 80h6M43 40h6M43 72h6M61 58h6M61 88h6M77 46h6M77 78h6M93 66h6M93 92h6" stroke="#2f5d22" stroke-width="2"/></g>' +
      '<g fill="url(#lg-leaf)"><path d="M30 24q18-10 26-2q-12 8-26 2zM46 14q-18-8-24 0q12 6 24 0zM64 32q16-8 22 0q-12 6-22 0zM80 18q18-8 24 2q-14 4-24-2zM96 42q-14-10-22-4q10 8 22 4zM46 40q16-6 20 2q-12 4-20-2z"/></g>'
  };
  var ORDER = ['pagoda', 'bridge', 'cherry', 'gate', 'lantern', 'moongate', 'mountain', 'pond', 'wall', 'pavilion', 'bamboo'];

  /* the painted background: panorama on top (TOP px), meadow below; same picture every time for the same lesson */
  var TOP = 150;
  /* skies and seasons: [sky top, sky bottom, sun, grass top, grass bottom, hill, flowers?] */
  var THEMES = [
    ['#f9d9b0', '#f4f0dc', '#f7c66b', '#cfe6b5', '#a8cf8b', '#cde4b2', 1],   /* sunrise */
    ['#a9d8f0', '#eaf6fb', '#fff1b8', '#c9e8a8', '#93c977', '#c3e3a3', 1],   /* clear day */
    ['#f2a46e', '#fbe0b6', '#f5873c', '#d2e0a0', '#adc47a', '#cdd99c', 1],   /* golden evening */
    ['#f4c1d0', '#fcecf0', '#fbd3a4', '#d3e9bb', '#a9d090', '#d1e7b9', 1],   /* blossom dawn */
    ['#f0cf9c', '#fbefd8', '#f3b95c', '#e2d39a', '#c4ae6a', '#ddcf96', 0],   /* autumn */
    ['#d6e2e6', '#f3f5f2', '#fdfbf0', '#c6dfba', '#9fc492', '#c2dbb6', 1]    /* misty morning */
  ];
  function background(w, h, seed) {
    var r = seed || 1; function rnd() { r = (r * 9301 + 49297) % 233280; return r / 233280; }
    var NY = window.zhFest && zhFest.on() ? zhFest : null, T = NY ? NY.path : THEMES[(seed || 0) % THEMES.length], id = 'lgt' + (seed || 0);
    var s = '<svg class="lnbg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">';
    s += '<defs><linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + T[0] + '"/><stop offset="1" stop-color="' + T[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + T[3] + '"/><stop offset="1" stop-color="' + T[4] + '"/></linearGradient></defs>';
    s += '<rect width="' + w + '" height="' + h + '" fill="url(#' + id + 'g)"/>';
    s += '<rect width="' + w + '" height="' + (TOP - 10) + '" fill="url(#' + id + 's)"/>';
    var sx = w * (.2 + rnd() * .6);
    s += '<circle cx="' + sx + '" cy="58" r="44" fill="url(#lg-glow)" opacity=".7"/><circle cx="' + sx + '" cy="58" r="20" fill="' + T[2] + '"/>';
    s += '<g class="lncloud" fill="#fff" opacity=".85"><ellipse cx="' + w * .18 + '" cy="34" rx="30" ry="9"/><ellipse cx="' + (w * .18 + 18) + '" cy="27" rx="18" ry="10"/></g>';
    s += '<g class="lncloud c2" fill="#fff" opacity=".7"><ellipse cx="' + w * .55 + '" cy="22" rx="22" ry="6"/></g>';
    /* three layers of mountains, far to near */
    function ridge(y0, amp, fill, op) {
      var d = 'M0 ' + y0, n = 5; for (var i = 1; i <= n; i++) { var x = w * i / n; d += 'Q' + (x - w / n / 2) + ' ' + (y0 - amp * (.7 + rnd() * 1.1)) + ' ' + x + ' ' + (y0 - amp * rnd() * .25); }
      return '<path d="' + d + 'L' + w + ' ' + (TOP + 30) + 'L0 ' + (TOP + 30) + 'Z" fill="' + fill + '" opacity="' + op + '"/>';
    }
    s += ridge(110, 60, 'url(#lg-mtn)', .75) + '<ellipse cx="' + w * .5 + '" cy="112" rx="' + w * .6 + '" ry="12" fill="#fff" opacity=".55"/>';
    s += ridge(128, 40, 'url(#lg-mtn2)', .85);
    var far = ['pagoda', 'pavilion', 'gate'][Math.floor(rnd() * 3)], fx = sx > w / 2 ? w * .14 : w * .62;
    s += '<g transform="translate(' + fx + ' 60) scale(.42)" opacity=".55">' + ART[far].replace(/<ellipse cx="60" cy="110"[^>]*\/>/, '') + '</g>';
    s += '<path d="M0 ' + (TOP - 14) + 'Q' + w * .3 + ' ' + (TOP - 34) + ' ' + w * .6 + ' ' + (TOP - 18) + 'T' + w + ' ' + (TOP - 24) + 'V' + (TOP + 46) + 'H0Z" fill="' + T[5] + '"/>';
    /* the meadow: soft patches, grass, flowers and pebbles */
    for (var y = TOP + 10; y < h - 8; y += 22) {
      for (var k = 0; k < 3; k++) {
        var x = rnd() * w, t = rnd();
        if (t < .18) s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (18 + rnd() * 26) + '" ry="' + (6 + rnd() * 6) + '" fill="#e4f2cf" opacity=".45"/>';
        else if (t < .55) s += '<path d="M' + x + ' ' + y + 'q2-9 4 0M' + (x + 4) + ' ' + y + 'q3-11 5 0M' + (x + 9) + ' ' + y + 'q2-7 3 0" stroke="#7fae5b" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
        else if (t < .78) { var c = (T[6] ? ['#f7b7cc', '#fff', '#f2c04b', '#c9b6f2'] : ['#e8913a', '#c8642b', '#f2c04b', '#b5552a'])[Math.floor(rnd() * 4)]; s += '<g fill="' + c + '"><circle cx="' + x + '" cy="' + y + '" r="2.6"/><circle cx="' + (x + 2.6) + '" cy="' + (y - 2) + '" r="2.6"/><circle cx="' + (x - 2.6) + '" cy="' + (y - 2) + '" r="2.6"/></g><circle cx="' + x + '" cy="' + (y - 1.3) + '" r="1.3" fill="#f2a43c"/>'; }
        else s += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (3 + rnd() * 3) + '" ry="' + (2 + rnd() * 2) + '" fill="url(#lg-stone)"/>';
      }
    }
    return NY ? NY.winterPath(s + '</svg>', w, TOP) : s + '</svg>';   /* New Year season: a snowy path (festive.js) */
  }
  /* the shared colours sit once in the page for good: a copy inside a hidden page (the lessons path) came first in the document and
     left the landmarks of the visible lesson page without colours */
  document.body.insertAdjacentHTML('afterbegin', DEFS);
  window.zhPathArt = { DEFS: '', ART: ART, ORDER: ORDER, TOP: TOP, background: background };
})();
