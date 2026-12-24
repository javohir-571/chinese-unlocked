/* ===== Christmas drawings =====
   SVG pieces shared by the panda's wardrobe and decorations (Santa hat, Christmas tree with gifts and lights, snowman: Store items,
   available all year, panda.js) and by the New Year season (festive.js: Home card, winter lessons path). Drawings only. */
(function () {
  var GID = 0;
  /* the Santa hat (a wardrobe item, sold all year); it is taller than the picture, so panda drawings show what sticks out (svg.pd overflow) */
  function santa(id) {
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
  function tree(bare) {   /* bare: no snow on it (outside the New Year season) */
    var id = 'nyt' + (++GID), s = '<defs><linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#4f9d62"/><stop offset=".5" stop-color="#2c7547"/><stop offset="1" stop-color="#174a30"/></linearGradient><radialGradient id="' + id + 's"><stop offset="0" stop-color="#ffe9a3" stop-opacity=".95"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient></defs>';
    s += '<ellipse cx="0" cy="1" rx="46" ry="6" fill="#7f9bb8" opacity=".35"/><rect x="-6" y="-16" width="12" height="16" fill="#7a5134"/><path d="M-14-5H14L11 3H-11Z" fill="#c8322a"/><path d="M-14-5H14V-2.5H-14Z" fill="#e8b93d"/>';
    [[-60, -12, 49], [-86, -40, 40], [-109, -67, 30], [-128, -93, 20]].forEach(function (t, i) {
      var a = t[0], b = t[1], h = t[2];
      s += '<path d="M0 ' + a + 'Q' + h * .32 + ' ' + (a + (b - a) * .62) + ' ' + h + ' ' + b + 'Q' + h * .82 + ' ' + (b + 7) + ' ' + h * .55 + ' ' + (b + 2.5) + 'Q' + h * .3 + ' ' + (b + 9) + ' 0 ' + (b + 4) + 'Q' + -h * .3 + ' ' + (b + 9) + ' ' + -h * .55 + ' ' + (b + 2.5) + 'Q' + -h * .82 + ' ' + (b + 7) + ' ' + -h + ' ' + b + 'Q' + -h * .32 + ' ' + (a + (b - a) * .62) + ' 0 ' + a + 'Z" fill="url(#' + id + ')"/>' +
        (bare ? '' : '<path d="M' + -h + ' ' + b + 'Q' + -h * .6 + ' ' + (b - 9) + ' ' + -h * .42 + ' ' + (b - (b - a) * .36) + 'Q' + -h * .5 + ' ' + (b - 3) + ' ' + -h * .62 + ' ' + (b - 1) + 'Q' + -h * .82 + ' ' + (b + 4) + ' ' + -h + ' ' + b + 'Z" fill="#fff" opacity=".93"/>' +
        '<path d="M' + h + ' ' + b + 'Q' + h * .6 + ' ' + (b - 9) + ' ' + h * .5 + ' ' + (b - (b - a) * .28) + 'Q' + h * .55 + ' ' + (b - 3) + ' ' + h * .7 + ' ' + (b - 1) + 'Q' + h * .85 + ' ' + (b + 3) + ' ' + h + ' ' + b + 'Z" fill="#e6eff9" opacity=".95"/>');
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
      '<g transform="translate(0 -37) scale(.3) rotate(-6) translate(-60 -22)">' + santa(id + 'h') + '</g>';
  }
  function wreath(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2f7d4a" stroke-width="' + r * .62 + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#58ab6b" stroke-width="' + r * .3 + '" stroke-dasharray="1.5 2"/><g fill="#e2433a"><circle cx="' + (x - r * .8) + '" cy="' + (y - r * .5) + '" r="1.2"/><circle cx="' + (x + r * .8) + '" cy="' + (y - r * .5) + '" r="1.2"/><circle cx="' + x + '" cy="' + (y - r) + '" r="1.2"/></g><path d="M' + x + ' ' + (y + r) + 'l-4-2.5v5zl4-2.5v5z" fill="#d33a2c"/>';
  }
  var HLIGHTS = { hut: [[206, 117, 344, 117, 3, 13], 275, 140], tea: [[204, 119, 346, 119, -8.5, 14], 275, 147], pagoda: [[222, 127, 328, 127, -6, 11], 275, 139], palace: [[200, 123, 354, 123, -8, 15], 277, 146] };
  /* the Christmas tree decoration: tree and gifts; k = size, x,y = foot of the tree */
  function treeSet(x, y, k, bare) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + tree(bare) + '</g>' + gift(x + 27 * k, y + 4, 18.5 * k, 14 * k, '#c8322a', '#7d1a16', '#ffd76a') + gift(x - 27 * k, y + 3, 15.5 * k, 12 * k, '#2f8f57', '#1b5a36', '#fff') + gift(x + 9 * k, y + 7, 13.5 * k, 9.5 * k, '#3f7fc4', '#25528a', '#ffe08a');
  }
  /* ...and what comes with it: lights and a wreath on the house, lights along the top edge of the scene */
  function houseLights(h) { var L = HLIGHTS[h]; return L ? lights(L[0][0], L[0][1], L[0][2], L[0][3], L[0][4], L[0][5], 2.1) + wreath(L[1], L[2], 5.5) : ''; }
  function topLights(y) { return lights(-6, y, 122, y, 11, 9, 2.8) + lights(118, y, 242, y, 13, 9, 2.8, { c: 1 }) + lights(238, y, 366, y, 11, 9, 2.8, { c: 2 }); }
  window.zhXmas = { santa: santa, LC: LC, star: star, tree: tree, gift: gift, snowman: snowman, treeSet: treeSet, houseLights: houseLights, topLights: topLights };
})();
