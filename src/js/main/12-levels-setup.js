  var L2N = 347;
  LVW[1] = Object.keys(WORDS); TOPS[1] = TOPICS;
  LVW[2] = [];
  L2.split('\n').forEach(function (l) { var a = l.split('|'); WORDS[a[0]] = a; RU[a[0]] = a[3]; LVW[2].push(a[0]); });
  TOPS[2] = TOPS2;
  var RULS = {}; RULS[2] = RUL2[2];
  LVW[3] = [];
  L3.split('\n').forEach(function (l) { if (!l.trim()) return; var a = l.split('|'); WORDS[a[0]] = a; RU[a[0]] = a[3]; LVW[3].push(a[0]); if (a[0].length > 1 || !LPYm[a[0]]) LPYm[a[0]] = a[1]; });
  TOPS[3] = TOPS3;
  RULS[3] = RUL3[3];
  LVW[4] = [];
  L4.split('\n').forEach(function (l) { if (!l.trim()) return; var a = l.split('|'); WORDS[a[0]] = a; RU[a[0]] = a[3]; LVW[4].push(a[0]); if (a[0].length > 1 || !LPYm[a[0]]) LPYm[a[0]] = a[1]; });
  TOPS[4] = TOPS4;
  RULS[4] = RUL4[4];

