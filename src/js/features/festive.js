/* ===== New Year season 🎄 =====
   A seasonal layer on top of the app, on by itself from 15 December to 14 January (START / END below), then it disappears
   until the next December. Nothing is stored and nothing the learner owns is changed. Test: ?ny=1 (on), ?ny=0 (off).
   - Panda: a Santa hat in every pose (a learner's own hat stays on, then a small Santa hat sits on one ear); its world is
     snowy, with a fir tree, gifts, a snowman, string lights and falling snow; it chases a little star instead of a butterfly.
   - App: string lights under the top bar (not on pages where you read or answer), snow falling on the main menu pages,
     a greeting card on Home, snow caps on the big buttons and the bottom bar, a winter lessons path.
   Hooks: panda.js (pandaSvg, sceneSvg, pick, the butterfly), pathart.js (background) and shop.js / panda.js previews (plain).
   Kept light on purpose: the snow is a dozen tiny elements moved by CSS transforms inside one fixed, clipped box ABOVE the page
   and BELOW the bars (behind the page it would turn the tall page into one huge graphics layer, see the Swipe notes). To
   remove the feature: delete this file from src/parts.txt (every hook checks window.zhFest first). */
(function () {
  var START = [12, 15], END = [1, 14];   /* [month, day], both included */
  S2('ny_ny', 'Happy New Year!', 'С Новым годом!');
  S2('ny_xm', 'Merry Christmas!', 'С Рождеством!');
  S2('ny_left', '%n% days until %y%', 'До %y% года: %n% %d%');
  S2('ny_eve', '%y% starts tonight!', '%y% год наступит сегодня ночью!');
  S2('ny_hi', 'Welcome to %y%!', 'Добро пожаловать в %y%!');
  var force = (location.search.match(/[?&]ny=([01])/) || [])[1];
  function on() {
    if (force) return force === '1';
    var d = new Date(), k = (d.getMonth() + 1) * 100 + d.getDate();
    return k >= START[0] * 100 + START[1] || k <= END[0] * 100 + END[1];
  }
  function f(s, o) { return s.replace(/%(\w+)%/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  var GID = 0;

  /* ---------- the Santa hat ---------- */
  function hatArt(id) {
    return '<defs><linearGradient id="' + id + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0574a"/><stop offset=".5" stop-color="#d22f28"/><stop offset="1" stop-color="#981a18"/></linearGradient>' +
      '<radialGradient id="' + id + 'w" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f7f8fb"/><stop offset="1" stop-color="#cdd8e6"/></radialGradient></defs>' +
      '<path d="M29 23C31 5 43-9 61-12C80-15 97-6 102 8C103 13 98 15 95 12C92 9 89 8 86 9C90 13 92 18 91.5 24Q60 11 29 23Z" fill="url(#' + id + 'r)"/>' +
      '<path d="M86 9C80 5 73 4 67 7M91 18C85 13 78 11 72 12" stroke="#7d1212" stroke-opacity=".45" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M38 8C43-1 51-6 61-7.5" stroke="#ffb3a6" stroke-opacity=".6" stroke-width="3.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M29 26.5Q60 9.5 91 26.5" stroke="#b9c7d8" stroke-width="12.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M29 25Q60 8 91 25" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<g fill="url(#' + id + 'w)"><circle cx="28" cy="25" r="7"/><circle cx="38" cy="21" r="6.8"/><circle cx="49" cy="18" r="6.8"/><circle cx="60" cy="17" r="6.9"/><circle cx="71" cy="18" r="6.8"/><circle cx="82" cy="21" r="6.8"/><circle cx="92" cy="25" r="7"/>' +
      '<circle cx="101" cy="13" r="7.8"/></g><circle cx="98.5" cy="10" r="2.4" fill="#fff"/>';
  }
  /* drawn inside the panda's head group (panda.js), so it moves with the head in every pose */
  function hat(w) {
    var id = 'nyh' + (++GID);
    if (w && w.hat) return '<g transform="translate(17 13) rotate(-22) scale(-.42 .42) translate(-60 -24)">' + hatArt(id) + '</g>';   /* its own hat stays; a small one on the ear */
    var flip = w && w.ear ? 'translate(120 0) scale(-1 1) ' : '';   /* a bow or flower on the right ear: the tip hangs to the left */
    return '<g transform="' + flip + 'rotate(-3 60 24)">' + hatArt(id) + '</g>';
  }

  /* ---------- little drawings ---------- */
  var LC = ['#ff5a4d', '#ffcf4a', '#4fc07a', '#5aa9f0'];
  /* a string of lights between two points (hanging by sag); three groups blink in turn */
  function lights(x0, y0, x1, y1, sag, n, r, o) {
    o = o || {}; r = r || 2.6; var mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + sag * 2, g = ['', '', ''];
    var s = '<path d="M' + x0 + ' ' + y0 + 'Q' + mx + ' ' + my + ' ' + x1 + ' ' + y1 + '" stroke="' + (o.wire || '#3c4a3f') + '" stroke-width="' + r * .42 + '" fill="none"/>';
    for (var i = 0; i < n; i++) {
      var t = (i + .5) / n, u = 1 - t, x = (u * u * x0 + 2 * u * t * mx + t * t * x1).toFixed(1), y = (u * u * y0 + 2 * u * t * my + t * t * y1 + r).toFixed(1), c = LC[(i + (o.c || 0)) % 4];
      g[i % 3] += '<circle cx="' + x + '" cy="' + y + '" r="' + r * 2.3 + '" fill="' + c + '" opacity=".28"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + r * .85 + '" ry="' + r * 1.15 + '" fill="' + c + '"/><circle cx="' + (x - r * .25).toFixed(1) + '" cy="' + (y - r * .4).toFixed(1) + '" r="' + r * .28 + '" fill="#fff" opacity=".85"/>';
    }
    return s + '<g class="nytw">' + g[0] + '</g><g class="nytw b">' + g[1] + '</g><g class="nytw c">' + g[2] + '</g>';
  }
  function star(x, y, r, c) {
    var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }
    return '<path d="' + d + 'Z" fill="' + (c || '#ffd34d') + '" stroke="#d99a17" stroke-width="' + r * .1 + '" stroke-linejoin="round"/>';
  }
  /* the fir tree: base at 0,0, about 134 high, 100 wide */
  function tree() {
    var id = 'nyt' + (++GID), s = '<defs><linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#4f9d62"/><stop offset=".5" stop-color="#2c7547"/><stop offset="1" stop-color="#174a30"/></linearGradient><radialGradient id="' + id + 's"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>';
    s += '<ellipse cx="0" cy="1" rx="46" ry="6" fill="#7f9bb8" opacity=".35"/><rect x="-6" y="-16" width="12" height="16" fill="#7a5134"/><path d="M-14-5H14L11 3H-11Z" fill="#c8322a"/><path d="M-14-5H14V-2.5H-14Z" fill="#e8b93d"/>';
    [[-60, -12, 49], [-86, -40, 40], [-109, -67, 30], [-128, -93, 20]].forEach(function (t, i) {
      var a = t[0], b = t[1], h = t[2];
      s += '<path d="M0 ' + a + 'Q' + h * .32 + ' ' + (a + (b - a) * .62) + ' ' + h + ' ' + b + 'Q' + h * .82 + ' ' + (b + 7) + ' ' + h * .55 + ' ' + (b + 2.5) + 'Q' + h * .3 + ' ' + (b + 9) + ' 0 ' + (b + 4) + 'Q' + -h * .3 + ' ' + (b + 9) + ' ' + -h * .55 + ' ' + (b + 2.5) + 'Q' + -h * .82 + ' ' + (b + 7) + ' ' + -h + ' ' + b + 'Q' + -h * .32 + ' ' + (a + (b - a) * .62) + ' 0 ' + a + 'Z" fill="url(#' + id + ')"/>' +
        /* snow resting on the branches */
        '<path d="M' + -h + ' ' + b + 'Q' + -h * .6 + ' ' + (b - 9) + ' ' + -h * .42 + ' ' + (b - (b - a) * .36) + 'Q' + -h * .5 + ' ' + (b - 3) + ' ' + -h * .62 + ' ' + (b - 1) + 'Q' + -h * .82 + ' ' + (b + 4) + ' ' + -h + ' ' + b + 'Z" fill="#fff" opacity=".93"/>' +
        '<path d="M' + h + ' ' + b + 'Q' + h * .6 + ' ' + (b - 9) + ' ' + h * .5 + ' ' + (b - (b - a) * .28) + 'Q' + h * .55 + ' ' + (b - 3) + ' ' + h * .7 + ' ' + (b - 1) + 'Q' + h * .85 + ' ' + (b + 3) + ' ' + h + ' ' + b + 'Z" fill="#e6eff9" opacity=".95"/>';
      s += '<path d="M' + -h * .6 + ' ' + (b - 7) + 'Q0 ' + (b + 6) + ' ' + h * .6 + ' ' + (b - 9) + '" stroke="#f0c350" stroke-width="1.5" stroke-dasharray=".1 3" stroke-linecap="round" fill="none"/>';
    });
    [[-26, -20, 0], [8, -14, 1], [30, -22, 3], [-12, -34, 1], [18, -44, 0], [-20, -50, 3], [2, -60, 1], [15, -72, 3], [-11, -78, 0], [5, -97, 1]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.2" fill="' + ['#e2433a', '#f2bd3c', '', '#4a90d9'][p[2]] + '"/><circle cx="' + (p[0] - 1.3) + '" cy="' + (p[1] - 1.5) + '" r="1.2" fill="#fff" opacity=".85"/>';
    });
    var gr = ['', '', '']; [[-36, -14], [18, -27], [-4, -25], [-28, -41], [30, -40], [4, -47], [-17, -66], [20, -60], [0, -84], [9, -84], [-6, -106], [-3, -72]].forEach(function (p, i) { gr[i % 3] += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#ffe28a" opacity=".35"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#fff6d2"/>'; });
    s += '<g class="nytw">' + gr[0] + '</g><g class="nytw b">' + gr[1] + '</g><g class="nytw c">' + gr[2] + '</g>';
    return s + '<circle cx="0" cy="-131" r="17" fill="url(#' + id + 's)"/>' + star(0, -131, 9);
  }
  function gift(x, y, w, h, c, d, r) {   /* x = middle, y = bottom */
    var l = x - w / 2, t = y - h;
    return '<rect x="' + l + '" y="' + t + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + c + '"/><rect x="' + (l + w * .72) + '" y="' + t + '" width="' + w * .28 + '" height="' + h + '" rx="1.5" fill="' + d + '" opacity=".55"/><rect x="' + (l - 1) + '" y="' + t + '" width="' + (w + 2) + '" height="' + h * .24 + '" rx="1.5" fill="' + c + '" stroke="' + d + '" stroke-width=".6"/>' +
      '<rect x="' + (x - w * .08) + '" y="' + t + '" width="' + w * .16 + '" height="' + h + '" fill="' + r + '"/><path d="M' + x + ' ' + t + 'C' + (x - w * .42) + ' ' + (t - h * .5) + ' ' + (x - w * .42) + ' ' + (t + 1) + ' ' + x + ' ' + t + 'C' + (x + w * .42) + ' ' + (t - h * .5) + ' ' + (x + w * .42) + ' ' + (t + 1) + ' ' + x + ' ' + t + 'Z" fill="none" stroke="' + r + '" stroke-width="' + w * .1 + '" stroke-linejoin="round"/>';
  }
  function snowman() {   /* base at 0,0, about 50 high */
    var id = 'nym' + (++GID);
    return '<defs><radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f3f8fd"/><stop offset="1" stop-color="#b9cde2"/></radialGradient></defs>' +
      '<ellipse cx="0" cy="0" rx="19" ry="3.5" fill="#7f9bb8" opacity=".35"/><path d="M-11-21L-23-29M-19-26.5L-21-32M11-21L23-30M19-27L23-25" stroke="#7a5134" stroke-width="1.7" stroke-linecap="round"/>' +
      '<g fill="url(#' + id + ')"><circle cx="0" cy="-12" r="13"/><circle cx="0" cy="-30" r="9.5"/></g><circle cx="0" cy="-15" r="1.2" fill="#333"/><circle cx="0" cy="-10" r="1.2" fill="#333"/>' +
      '<path d="M-8.5-24Q0-19 8.5-24L8.8-21Q0-16 -8.8-21Z" fill="#2f8f57"/><path d="M4-20.5L7.5-11L3-11.5L1.5-19.5Z" fill="#267a49"/>' +
      '<circle cx="-3.3" cy="-32" r="1.2" fill="#26262c"/><circle cx="3.3" cy="-32" r="1.2" fill="#26262c"/><path d="M0-30.5L9-28.5L0-27.8Z" fill="#f08a24"/><path d="M-3.5-26.3Q-.5-24.6 2.5-26" stroke="#26262c" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
      '<g transform="translate(0 -37) scale(.3) rotate(-6) translate(-60 -22)">' + hatArt(id + 'h') + '</g>';
  }
  function wreath(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2f7d4a" stroke-width="' + r * .62 + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#58ab6b" stroke-width="' + r * .3 + '" stroke-dasharray="1.5 2"/><g fill="#e2433a"><circle cx="' + (x - r * .8) + '" cy="' + (y - r * .5) + '" r="1.2"/><circle cx="' + (x + r * .8) + '" cy="' + (y - r * .5) + '" r="1.2"/><circle cx="' + x + '" cy="' + (y - r) + '" r="1.2"/></g><path d="M' + x + ' ' + (y + r) + 'l-4-2.5v5zl4-2.5v5z" fill="#d33a2c"/>';
  }
  function fir(x, y, s, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-34L9-18H5L13-6H-13L-5-18H-9Z" fill="' + (c || '#7fa596') + '"/><path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-34L6-23Q0-26-6-23ZM-13-6Q-8-13-5-14Q0-9 5-14Q9-12 13-6Q0-11-13-6Z" fill="#fff" opacity=".9"/>'; }

  /* ---------- the panda's world in winter (called from sceneSvg in panda.js) ---------- */
  var SNOWROOF = {
    hut: '<path d="M275 59L324 100Q318 97 313 102Q305 96 298 103Q290 97 282 104Q274 97 266 104Q258 97 251 103Q244 96 237 102Q232 98 226 100Z" fill="#fff"/><path d="M226 100Q232 98 237 102Q244 96 251 103Q258 97 266 104Q274 97 282 104Q290 97 298 103Q305 96 313 102Q318 97 324 100" stroke="#c4d6e8" stroke-width="1.5" fill="none"/>',
    tea: '<path d="M236 96Q275 60 314 96Q308 92 302 97Q293 91 285 97Q276 91 267 97Q258 91 249 97Q243 92 236 96Z" fill="#fff"/><path d="M212 103Q275 88 338 103L334 98Q275 84 216 98Z" fill="#fff"/><path d="M212 103Q275 88 338 103" stroke="#c4d6e8" stroke-width="1.2" fill="none"/>',
    pagoda: '<path d="M254 61Q275 48 296 61Q290 58 285 62Q275 56 265 62Q260 58 254 61Z" fill="#fff"/><path d="M241 88Q275 74 309 88Q302 85 296 89Q275 80 254 89Q248 85 241 88Z" fill="#fff"/><path d="M229 118Q275 102 321 118Q312 115 305 120Q275 109 245 120Q238 115 229 118Z" fill="#fff"/>',
    palace: '<path d="M230 97Q277 60 324 97Q317 93 310 98Q300 92 291 98Q282 92 272 98Q262 92 253 98Q244 92 238 98Z" fill="#fff"/><path d="M207 107Q277 91 347 107L343 101Q277 87 211 101Z" fill="#fff"/>'
  };
  var HLIGHTS = { hut: [[206, 117, 344, 117, 3, 13], 275, 140], tea: [[204, 119, 346, 119, -8.5, 14], 275, 147], pagoda: [[222, 127, 328, 127, -6, 11], 275, 139], palace: [[200, 123, 354, 123, -8, 15], 277, 146] };
  var scene = {
    sky: function (night) { return night ? ['#1f2a4d', '#4a5b8a'] : ['#a9cdec', '#fdeee0']; },
    hills: function (night) { return night ? ['#8ea6c9', '#b4c6df'] : ['#e3eefa', '#f9fcff']; },
    back: function (st, T, night) {
      var s = '', c = night ? '#4b6a78' : '#8db3a6', i;
      s += fir(150, 141, .8, c) + fir(168, 139, 1, c) + fir(186, 139, .75, c) + fir(16, 148, .9, c) + fir(346, 146, .9, c);
      for (i = 0; i < 26; i++) s += '<circle cx="' + (i * 137.5 % 360).toFixed(0) + '" cy="' + (-T + 24 + i * 61.8 % (T + 110)).toFixed(0) + '" r="' + (1 + i % 3 * .5) + '" fill="#fff" opacity="' + (.55 + i % 4 * .12) + '"/>';
      s += '<path d="M0 171Q60 163 120 170T250 168T360 166" stroke="' + (night ? '#cfdcee' : '#fff') + '" stroke-width="3" fill="none" opacity=".8"/><g fill="' + (night ? '#95abca' : '#d3e2f2') + '" opacity=".7"><ellipse cx="146" cy="187" rx="22" ry="3"/><ellipse cx="300" cy="190" rx="28" ry="3"/><ellipse cx="40" cy="192" rx="24" ry="2.5"/></g>';
      return s;
    },
    house: function (h) {
      var L = HLIGHTS[h]; if (!L) return '';
      return (SNOWROOF[h] || '') + lights(L[0][0], L[0][1], L[0][2], L[0][3], L[0][4], L[0][5], 2.1) + wreath(L[1], L[2], 5.5) + '<path d="M204 173Q275 164 350 173Q275 178 204 173Z" fill="#fff"/>';
    },
    meadow: function (lantern) { return '<g transform="translate(' + (lantern ? 274 : 288) + ' 175) scale(1.35)">' + snowman() + '</g>'; },
    front: function (st, T, house) {
      var big = st.nopanda && T, x = big ? 78 : 36, k = big ? 1.36 : .92;
      var s = '<g transform="translate(' + x + ' 178) scale(' + k + ')">' + tree() + '</g>';
      s += gift(x + 27 * k, 182, big ? 25 : 21, big ? 19 : 16, '#c8322a', '#7d1a16', '#ffd76a') + gift(x - 27 * k, 181, big ? 21 : 16, big ? 16 : 13, '#2f8f57', '#1b5a36', '#fff') + gift(x + 9 * k, 185, big ? 18 : 15, big ? 13 : 11, '#3f7fc4', '#25528a', '#ffe08a');
      if (house && (st.deco || []).indexOf('blossom') < 0) s += '<g transform="translate(172 177) scale(.92)">' + snowman() + '</g>';
      /* lights along the top edge */
      return s + lights(-6, -T - 1, 122, -T - 1, 11, 9, 2.8) + lights(118, -T - 1, 242, -T - 1, 13, 9, 2.8, { c: 1 }) + lights(238, -T - 1, 366, -T - 1, 11, 9, 2.8, { c: 2 });
    }
  };
  /* the little star it chases instead of a butterfly */
  var FLY = '<svg class="nyfly" viewBox="-11 -9 22 18"><circle r="9" fill="#ffe79a" opacity=".55"/>' + star(0, 0, 7) + '</svg>';
  var SAY = {
    any: [['新年快乐! 🎄', '新年快乐! 🎄'], ['Happy New Year! 🎉', 'С Новым годом! 🎉'], ['How do you like my hat? 🎅', 'Как тебе моя шапка? 🎅'], ['Look at my tree! 🎄', 'Смотри, какая у меня ёлка! 🎄'], ['It’s snowing! ❄️', 'Снег идёт! ❄️'], ['What’s in the gifts? 🎁', 'А что в подарках? 🎁']],
    fly: [['A little star! ⭐', 'Звёздочка! ⭐'], ['Come back, little star!', 'Звёздочка, вернись!']]
  };
  function say(m) {
    if (m === 'fly') return SAY.fly;
    return /^(happy|love|calm|party|tap|wave|home)$/.test(m) && Math.random() < .4 ? SAY.any : null;
  }

  /* ---------- the lessons path in winter (pathart.js) ---------- */
  var PATH = ['#a9cdec', '#f3f6fb', '#fff0c4', '#fbfdff', '#dbe7f4', '#eef5fc', 0];
  function winterPath(svg, w, top) {
    var id = 'nyp' + (++GID), i, firs = '';
    svg = svg.replace(/url\(#lg-mtn\)/, 'url(#' + id + 'a)').replace(/url\(#lg-mtn2\)/, 'url(#' + id + 'b)')
      .replace(/#e4f2cf/g, '#ffffff').replace(/#7fae5b/g, '#b3c8dc').replace(/#(e8913a|c8642b)"><circle/g, '#cfe0f2"><circle').replace(/#(f2c04b|b5552a)"><circle/g, '#ffffff"><circle').replace(/r="1\.3" fill="#f2a43c"/g, 'r="1.3" fill="#d8443f"')
      .replace('</defs>', '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#a9c0da"/><stop offset="1" stop-color="#dce7f3"/></linearGradient><linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f9ff"/><stop offset=".4" stop-color="#87a6c4"/><stop offset="1" stop-color="#c9daea"/></linearGradient></defs>');
    for (i = 0; i < 7; i++) firs += fir((w * (.05 + i * .155)).toFixed(0), top - 4 + (i * 7 % 11), .75 + (i * 5 % 4) * .12, i % 2 ? '#5f9179' : '#79a894');
    return svg.replace('</svg>', firs + '</svg>');
  }
  var A = window.zhPathArt;
  if (A) {   /* extra landmarks for the paths */
    var art = function (n, fn) { Object.defineProperty(A.ART, n, { get: fn }); };   /* drawn anew each time, so every copy has its own gradient ids */
    art('nytree', function () { return '<g transform="translate(60 112) scale(.78)">' + tree() + '</g>'; });
    art('nysnowman', function () { return '<g transform="translate(60 112) scale(1.95)">' + snowman() + '</g>'; });
    art('nygifts', function () { return '<ellipse cx="60" cy="110" rx="46" ry="6" fill="#7f9bb8" opacity=".35"/>' + gift(40, 108, 40, 34, '#c8322a', '#7d1a16', '#ffd76a') + gift(80, 110, 34, 46, '#2f8f57', '#1b5a36', '#fff') + gift(60, 113, 26, 19, '#3f7fc4', '#25528a', '#ffe08a'); });
    var ORD = A.ORDER;
    Object.defineProperty(A, 'ORDER', { get: function () { return on() ? ['nytree', 'nysnowman', 'nytree', 'nygifts', 'nytree', 'nysnowman', 'nygifts'].concat(ORD) : ORD; } });
  }

  window.zhFest = { on: on, hat: hat, scene: scene, FLY: FLY, say: say, path: PATH, winterPath: winterPath, snow: function (n, h) { return flakes(n, h); } };

  /* ---------- falling snow: tiny elements, moved only by transforms ---------- */
  function flakes(n, h) {
    var box = mk('div', 'nysnow'); box.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < n; i++) {
      var e = mk('i', i % 3 ? '' : 'x'), z = i % 3 ? 4 + Math.random() * 4 : 11 + Math.random() * 6, t = 11 + Math.random() * 10;
      e.style.cssText = 'left:' + ((i + Math.random()) / n * 100).toFixed(1) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;--dx:' + (Math.random() * 70 - 35).toFixed(0) + 'px;--h:' + h + ';animation-duration:' + t.toFixed(1) + 's;animation-delay:-' + (Math.random() * t).toFixed(1) + 's';
      box.appendChild(e);
    }
    return box;
  }

  /* ---------- styles (all under html.ny, so switching off is one class) ---------- */
  function uri(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  function wrap(vb, inner) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '">' + inner + '</svg>'; }
  /* a repeating piece of the string of lights: which = the bulbs on this layer */
  function garland(which) {
    var s = which === 0 ? '<path d="M0 1Q45 21 90 1Q135 21 180 1" stroke="#4d5a4e" stroke-width="1.4" fill="none"/>' : '';
    for (var i = 0; i < 12; i++) {
      if (i % 3 !== which) continue;
      var t = ((i % 6) + .5) / 6, x = (i < 6 ? 0 : 90) + 90 * t, y = 1 + 40 * t * (1 - t), c = LC[i % 4], a = (t - .5) * -40;
      s += '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(0) + ')"><circle cy="6.5" r="7.5" fill="' + c + '" opacity=".2"/><rect x="-1.7" y="-.5" width="3.4" height="3.5" rx=".8" fill="#4d5a4e"/><path d="M0 2.5C4 2.5 4.2 7 0 12C-4.2 7-4 2.5 0 2.5Z" fill="' + c + '"/><ellipse cx="-1.2" cy="5.5" rx=".8" ry="1.5" fill="#fff" opacity=".8"/></g>';
    }
    return uri(wrap('0 0 180 26', s));
  }
  var CAP = uri(wrap('0 0 96 20', '<path d="M2 12C1 7 9 4 17 6C23 0 37 1 43 5C53 0 67 2 72 7C82 4 95 8 94 13C93 18 87 18 85 14C83 20 76 20 74 15C70 17 66 16 64 14C62 19 55 19 53 14C46 17 34 16 28 14C26 18 20 18 18 14C13 17 3 17 2 12Z" fill="#b7cbe1"/><path d="M2 11C1 6 9 3 17 5C23-1 37 0 43 4C53-1 67 1 72 6C82 3 95 7 94 12C93 16 87 16 85 12C83 18 76 18 74 13C70 15 66 14 64 12C62 17 55 17 53 12C46 15 34 14 28 12C26 16 20 16 18 12C13 15 3 15 2 11Z" fill="#fff"/>'));
  var HATU = uri(wrap('18 -16 94 52', hatArt('u')));
  function crystal(c) { return uri(wrap('-10 -10 20 20', '<g stroke="' + c + '" stroke-width="1.7" stroke-linecap="round" fill="none">' + [0, 60, 120].map(function (a) { return '<path transform="rotate(' + a + ')" d="M0-9V9M-3-7.5L0-4.5L3-7.5M-3 7.5L0 4.5L3 7.5"/>'; }).join('') + '</g>')); }
  var R = ':root.ny', darkV = '--nyfl:#fff;--nyfs:none;--nyfx:' + crystal('#e8f1fb') + ';--nyfo:.75';
  var css = mk('style'); css.id = 'festiveCss';
  css.textContent =
    R + '{--nyfl:#fff;--nyfs:0 0 3px 1px rgba(110,145,190,.55);--nyfx:' + crystal('#8fb0d6') + ';--nyfo:.9}' +
    '@media (prefers-color-scheme:dark){' + R + ':not([data-theme="light"]){' + darkV + '}}' + R + '[data-theme="dark"]{' + darkV + '}' +
    R + ' svg.pd{overflow:visible}' +
    /* lights blink in steps: a repaint now and then, not on every frame. Only in the panda's world: on Home and the paths a blinking
       group would split the tall page into extra graphics layers */
    '.pzstage .nytw{animation:nytw 3s steps(1) infinite}.pzstage .nytw.b{animation-delay:-1s}.pzstage .nytw.c{animation-delay:-2s}@keyframes nytw{0%{opacity:1}66%{opacity:.35}}' +
    /* snow */
    '.nysnow{position:absolute;inset:0;overflow:hidden;pointer-events:none;contain:strict}' +
    '.nysnow i{position:absolute;top:-20px;border-radius:50%;background:var(--nyfl);box-shadow:var(--nyfs);opacity:var(--nyfo);animation:nyfall 14s linear infinite}' +
    '.nysnow i.x{background:var(--nyfx) center/contain no-repeat;box-shadow:none;border-radius:0}' +
    '@keyframes nyfall{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--dx),var(--h)) rotate(200deg)}}' +
    '#nySnow{position:fixed;top:calc(var(--tbh,56px) + env(safe-area-inset-top,0px));z-index:4;display:none}' + R + '.nys #nySnow{display:block}' +
    R + '.nypause .nysnow i,' + R + '.nypause .nygar i,' + R + '.nypause .pzstage .nytw{animation-play-state:paused}' +
    '.pzstage .nysnow i{background:#fff;box-shadow:none;opacity:.95}.pzstage .nysnow i.x{background:' + crystal('#fff') + ' center/contain no-repeat}.pzfly svg.nyfly{animation:nystar 1.6s ease-in-out infinite;overflow:visible}@keyframes nystar{0%,100%{transform:scale(.85) rotate(-10deg)}50%{transform:scale(1.15) rotate(10deg)}}' +
    /* string of lights under the top bar */
    '.nygar{display:none;position:absolute;left:0;right:0;top:100%;height:26px;margin-top:-1px;pointer-events:none;overflow:hidden}' + R + '.nyg .nygar{display:block}' +
    '.nygar i{position:absolute;inset:0;background:center top/180px 26px repeat-x;animation:nytw 3s steps(1) infinite}.nygar i+i{animation-delay:-1s}.nygar i+i+i{animation-delay:-2s}.nygar b{position:absolute;inset:0;background:center top/180px 26px repeat-x}' +
    /* snow caps and the hat on the title */
    R + ' .hmgo{position:relative}' + R + ' .hmgo::before,' + R + ' .hmgo::after,' + R + ' #menu>.menu>.lvhead::before,' + R + ' .bar-in::before{content:"";position:absolute;pointer-events:none;background:' + CAP + ' center/100% 100% no-repeat;width:96px;height:20px;top:-8px;left:16px}' +
    R + ' .hmgo::after{left:auto;right:22px;width:74px;height:16px;top:-6px;transform:scaleX(-1)}' +
    R + ' #menu>.menu>.lvhead::before{width:78px;height:16px;top:-7px;left:14px}' + R + ' #menu>.menu>.lvhead:nth-child(even)::before{left:auto;right:18px;width:62px;height:14px;top:-6px;transform:scaleX(-1)}' +
    R + ' .bar-in::before{width:84px;height:17px;top:-8px;left:26px}' +
    R + ' #menu>.mark::before{content:"";position:absolute;width:46px;height:26px;margin:9px 0 0 -9px;transform:rotate(-20deg);background:' + HATU + ' center/contain no-repeat;pointer-events:none;z-index:1}' +
    R + ' .dr-logo{position:relative}' + R + ' .dr-logo::before{content:"";position:absolute;left:3px;top:-7px;width:26px;height:15px;background:' + HATU + ' center/contain no-repeat;pointer-events:none}' +
    /* the greeting card on Home (the same night picture in both themes) */
    '.nycard{position:relative;overflow:hidden;width:100%;min-height:124px;margin:0 0 14px;border-radius:22px;color:#fff;background:#22345f;box-shadow:0 14px 26px -18px rgba(20,30,60,.8);display:flex;align-items:center}' +
    '.nycard>svg{position:absolute;inset:0;width:100%;height:100%}.nycard .t{position:relative;padding:14px 18px;max-width:66%;text-shadow:0 1px 6px rgba(10,18,45,.65)}' +
    '.nycard .k{font-size:13.5px;font-weight:700;color:#ffe3a0}.nycard .z{font-family:"Noto Serif SC","Songti SC",serif;font-weight:700;font-size:31px;line-height:1.2;letter-spacing:.04em;white-space:nowrap}.nycard .p{font-size:13px;opacity:.92}' +
    '.nycard .c{display:inline-block;margin-top:8px;padding:3px 11px;border-radius:999px;background:rgba(22,34,72,.72);font-size:12.5px;font-weight:700;text-shadow:none}' +
    R + ' .pzcl .pv{padding-top:14px}' +
    R + ' .cppath,' + R + ' .lnpath{background:#e2ecf7;border-color:#b5c9dd}' +
    '@media (prefers-reduced-motion:reduce){#nySnow,.nysnow{display:none!important}.pzstage .nytw,.nygar i,.nyfly{animation:none!important;opacity:1}}';
  document.head.appendChild(css);

  /* ---------- the pieces on the page ---------- */
  var card = null, built = false, state = null;
  function cardArt() {   /* 620 wide: a phone shows the right part, a wide screen all of it */
    var s = '<svg viewBox="-260 0 620 130" preserveAspectRatio="xMaxYMax slice" aria-hidden="true"><defs><linearGradient id="nycs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16213f"/><stop offset=".65" stop-color="#34508a"/><stop offset="1" stop-color="#7d8fc0"/></linearGradient><radialGradient id="nycm"><stop offset="0" stop-color="#fff5d0" stop-opacity=".75"/><stop offset="1" stop-color="#fff5d0" stop-opacity="0"/></radialGradient></defs><rect x="-260" width="620" height="130" fill="url(#nycs)"/>';
    s += '<circle cx="222" cy="30" r="30" fill="url(#nycm)"/><circle cx="222" cy="30" r="11" fill="#fdf3cf"/>';
    for (var i = 0; i < 52; i++) s += '<circle cx="' + (i * 233.7 % 620 - 260).toFixed(0) + '" cy="' + (5 + i * 61.8 % 96).toFixed(0) + '" r="' + (.7 + i % 4 * .4) + '" fill="#fff" opacity="' + (.4 + i % 3 * .2) + '"/>';
    s += '<path d="M-260 100Q-180 84 -110 100T0 108Q70 84 150 100T290 92T360 98V130H-260Z" fill="#8ea7d0"/>' + fir(-40, 108, .8, '#33587a') + fir(-20, 107, 1.05, '#3b6485') + fir(168, 106, .8, '#33587a') + fir(186, 104, 1.05, '#3b6485') + fir(206, 104, .7, '#33587a') + fir(12, 108, .7, '#33587a') + fir(346, 104, .8, '#33587a');
    s += '<path d="M-260 112Q-140 126 0 118Q90 100 190 112T360 106V130H-260Z" fill="#e9f1fb"/>';
    s += '<g transform="translate(300 119) scale(.780)">' + tree() + '</g>' + gift(329, 122, 17, 13, '#c8322a', '#7d1a16', '#ffd76a') + gift(273, 121, 13, 10, '#2f8f57', '#1b5a36', '#fff') + '<g transform="translate(238 120) scale(.850)">' + snowman() + '</g>';
    return s + '</svg>';
  }
  function paintCard() {
    var m = document.getElementById('menu'), g = m && m.querySelector('.greet'); if (!g) return;
    if (!on()) { if (card) { card.remove(); card = null; } return; }
    if (!card) { card = mk('div', 'nycard'); card.innerHTML = cardArt() + '<div class="t"><div class="k"></div><div class="z" lang="zh"></div><div class="p"></div><span class="c"></span></div>'; }
    var d = new Date(), jan = d.getMonth() === 0, y = d.getFullYear() + (jan ? 0 : 1);
    var n = Math.round((new Date(y, 0, 1) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5), xm = d.getMonth() === 11 && d.getDate() >= 24 && d.getDate() <= 26;
    var days = n % 10 === 1 && n % 100 !== 11 ? 'день' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'дня' : 'дней';
    function set(q, t) { var e = card.querySelector('.t>' + q); if (e.textContent !== t) e.textContent = t; }
    set('.k', t2(xm ? 'ny_xm' : 'ny_ny')); set('.z', xm ? '圣诞快乐' : '新年快乐'); set('.p', xm ? 'Shèngdàn kuàilè' : 'Xīnnián kuàilè');
    set('.c', f(t2(jan ? 'ny_hi' : n === 1 ? 'ny_eve' : 'ny_left'), { n: n, y: y, d: days }));
    var go = m.querySelector('.hmgo'), after = go || g;
    if (after.nextElementSibling !== card && !card.parentNode) after.parentNode.insertBefore(card, after.nextSibling);
    else if (go && card.previousElementSibling && !(go.compareDocumentPosition(card) & 4)) go.parentNode.insertBefore(card, go.nextSibling);
  }
  function build() {
    if (built) return; built = true;
    var tb = document.getElementById('topbar'), g = mk('div', 'nygar'), i;
    g.setAttribute('aria-hidden', 'true');
    for (i = 0; i < 3; i++) { var l = mk('i'); l.style.backgroundImage = garland(i); g.appendChild(l); }
    if (tb) tb.appendChild(g);
    var sn = flakes(innerWidth >= 1024 ? 22 : 13, '104vh'); sn.id = 'nySnow'; document.body.appendChild(sn);
  }
  /* pages with lights / with falling snow: menus and lists only, never where the learner reads or answers */
  var LIGHTS = /^(settings|profile|levels|hsk\d|lessons|shop|friends|ach|panda|prod)$/, SNOW = /^(settings|profile|levels|hsk\d)$/;
  function refresh() {
    var is = on(), v = typeof current === 'undefined' ? null : current, h = document.documentElement.classList;
    if (is) build();
    h.toggle('ny', is); h.toggle('nyg', is && (!v || LIGHTS.test(v))); h.toggle('nys', is && (!v || SNOW.test(v)));
    if (state !== null && state !== is) { try { if (window.zhPanda) zhPanda.paint(false); } catch (e) {} }   /* the season started or ended while the app was open */
    state = is; paintCard();
  }
  var _shNy = show; show = function (v) { _shNy(v); refresh(); if (!v) setTimeout(paintCard, 30); };
  var _alNy = applyLang; applyLang = function () { _alNy.apply(this, arguments); paintCard(); };
  document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('nypause', document.hidden); if (!document.hidden) refresh(); });
  refresh(); setTimeout(paintCard, 420);
})();
