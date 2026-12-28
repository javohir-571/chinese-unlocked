/* Chinese Unlocked: offline helper. Bump VERSION when data or audio files change.
   How the page opens: the copy saved on the device is shown at once and the newest version is fetched in the background, so a
   published change appears the NEXT time the app is opened. Three cases ask the server first (at most WAIT ms, then the saved
   copy): a refresh by hand, a last opening that never got to its first screen, and PAGE_FIRST = false.
   A bad release: publish the fixed page as usual, every device picks it up at its next openings. If showing the saved copy is
   itself the problem, set PAGE_FIRST to false and publish: the page then always comes from the server first, as before Dec 2026.
   Tests: npm run test:sw */
var VERSION = 'v2', PAGE_FIRST = true, WAIT = 3000;
var CORE = 'cu-core-' + VERSION, BIG = 'cu-big-' + VERSION;   /* 'lc-' caches are from before the rename and get removed */
var PRECACHE_SMALL = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PRECACHE_BIG = ['data/db.bin?v=1', 'data/sk.bin?v=1', 'data/sl.bin?v=1', 'data/ex.bin?v=1'];
var PAGE = new URL('./', self.location.href).href;             /* one saved copy, whatever stands behind the ? */
var BOOT = new URL('./__starting', self.location.href).href;   /* a note: the page was opened and has not reported its first screen yet */

function isPage(u) { var url = new URL(u); return url.origin + url.pathname === PAGE || url.origin + url.pathname === PAGE + 'index.html'; }
/* only a complete app page may replace the saved one (never an error page, a Wi-Fi login page or half a download) */
function good(t) { return t.indexOf('Chinese Unlocked') >= 0 && /<\/html>\s*$/.test(t.slice(-200)); }
/* saves a freshly downloaded page. No room: make room by dropping the old copy; if it still fails, the next opening uses the server. */
function savePage(c, res) {
  if (!res.ok || res.redirected) return Promise.resolve(false);
  var h = { 'Content-Type': 'text/html; charset=utf-8' }, tag = res.headers.get('etag'); if (tag) h.ETag = tag;
  return res.text().then(function (t) {
    if (!good(t)) return false;
    function put() { return c.put(PAGE, new Response(t, { headers: h })); }
    return put().catch(function () { return c.delete(PAGE).then(put); }).then(function () { return true; });
  });
}
/* asks the server whether the page changed; downloads and saves it only then */
function refreshPage(c, old) {
  return fetch(PAGE, { cache: 'no-cache' }).then(function (res) {
    var tag = res.headers.get('etag');
    if (res.ok && old && tag && tag === old.headers.get('etag')) { try { if (res.body) res.body.cancel().catch(function () {}); } catch (e) {} return false; }
    return savePage(c, res);
  });
}
function pause(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(Promise.all([
    caches.open(CORE).then(function (c) {
      return Promise.all([refreshPage(c, null).catch(function () {}), c.addAll(PRECACHE_SMALL).catch(function () {})]);
    }).catch(function () {}),
    /* big files never change within a version: only fetch the missing ones */
    caches.open(BIG).then(function (c) {
      return Promise.all(PRECACHE_BIG.map(function (u) { return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(function () {}); }));
    }).catch(function () {})
  ]));
});

/* old caches go only once this version has its own copy of the page (so there is always one to open without internet), and only
   when a page is opened: a page still open from the version before keeps the data files that belong to it */
function tidy() {
  return caches.open(CORE).then(function (c) {
    return c.match(PAGE).then(function (hit) {
      if (!hit) return;
      return Promise.all([
        caches.keys().then(function (keys) {
          return Promise.all(keys.filter(function (k) { return (k.indexOf('lc-') === 0 || k.indexOf('cu-') === 0) && k !== CORE && k !== BIG; }).map(function (k) { return caches.delete(k); }));
        }),
        c.keys().then(function (reqs) {   /* the old helper saved the whole page again for every ?link */
          return Promise.all(reqs.filter(function (r) { return r.url !== PAGE && isPage(r.url); }).map(function (r) { return c.delete(r); }));
        })
      ]);
    });
  });
}
self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});

/* the page reports that its first screen is there */
self.addEventListener('message', function (e) {
  if (e.data && e.data.zhUp) e.waitUntil(caches.open(CORE).then(function (c) { return c.delete(BOOT); }).catch(function () {}));
});

function openPage(e) {
  var req = e.request;
  return caches.open(CORE).then(function (c) {
    return Promise.all([c.match(PAGE), c.match(BOOT)]).then(function (x) {
      /* no copy yet under this version: one saved by an older version still helps without internet */
      return x[0] ? x : caches.match(req).then(function (h) { return h || caches.match(PAGE); }).then(function (h) { return [null, x[1], h]; });
    }).then(function (x) {
      var hit = x[0], stuck = !!x[1];
      if (!hit) {
        return fetch(PAGE, { cache: 'no-cache' }).then(function (res) {
          e.waitUntil(savePage(c, res.clone()).catch(function () {}));
          return res;
        }).catch(function (err) { if (x[2]) return x[2]; throw err; });
      }
      var news = refreshPage(c, hit).catch(function () { return false; });
      e.waitUntil(news.then(tidy).catch(function () {}));
      e.waitUntil(c.put(BOOT, new Response('1')).catch(function () {}));
      var byHand = req.cache === 'no-cache' || req.cache === 'reload';
      if (PAGE_FIRST && !stuck && !byHand) return hit;
      return (PAGE_FIRST ? Promise.race([news, pause(WAIT)]) : news).then(function (fresh) {
        return fresh ? c.match(PAGE).then(function (n) { return n || hit; }) : hit;
      });
    });
  }).catch(function () { return fetch(req); });   /* storage trouble: as if there was no helper */
}

/* phone notifications (sent by push-server/, shown here even when the app is closed) */
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { b: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.t || 'Chinese Unlocked', {
    body: d.b || '', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: d.tag || undefined, data: { u: d.u || '' }
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var u = (e.notification.data && e.notification.data.u) || '', m = u.match(/go=([a-z]+)/), url = new URL(u || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) {
      if (cs[i].url.indexOf(self.registration.scope) === 0 && 'focus' in cs[i]) { if (m) cs[i].postMessage({ zhGo: m[1] }); return cs[i].focus(); }
    }
    return self.clients.openWindow(url);
  }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.headers.get('range')) return;
  var url = new URL(req.url);
  var fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !fonts) return;

  /* big data and audio: cache first, they never change within a version */
  if (url.origin === location.origin && /\/(data|audio)\//.test(url.pathname)) {
    e.respondWith(caches.open(BIG).then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || caches.match(req).then(function (old) {   /* old = the version before, while its page is still open */
          return old || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
        });
      });
    }));
    return;
  }
  /* fonts: show the saved copy, refresh it in the background */
  if (fonts) {
    e.respondWith(caches.open(CORE).then(function (c) {
      return c.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(function () { return hit; });
        return hit || net;
      });
    }));
    return;
  }
  if (isPage(req.url)) { if (req.mode === 'navigate') e.respondWith(openPage(e)); return; }
  /* icons and other small files: newest version when online, saved copy when offline */
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(CORE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || caches.match('./'); });
  }));
});
