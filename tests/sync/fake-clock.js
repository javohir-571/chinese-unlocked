/* Test only: first script on the page; with ?speed=20 minutes pass in seconds. */
(function () {
  var Q = new URLSearchParams(location.search);
  var S = +Q.get('speed') || 1;   /* fast clock: minutes pass in seconds */
  if (S > 1) {
    var RD = Date, t0 = RD.now(), si = window.setInterval, st = window.setTimeout, now = function () { return t0 + (RD.now() - t0) * S; };
    window.Date = class extends RD { constructor() { if (arguments.length) super(...arguments); else super(now()); } static now() { return now(); } };
    window.setInterval = function (f, d) { return si(f, (d || 0) / S); }; window.setTimeout = function (f, d) { return st(f, d > 900 ? d / S : d); };
  }
})();
