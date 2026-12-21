/* Chinese Unlocked: offline helper. Bump VERSION when data or audio files change. */
var VERSION = 'v2';
var CORE = 'cu-core-' + VERSION, BIG = 'cu-big-' + VERSION;   /* 'lc-' caches are from before the rename and get removed */
var PRECACHE_SMALL = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
var PRECACHE_BIG = ['data/db.bin?v=1', 'data/sk.bin?v=1', 'data/sl.bin?v=1', 'data/ex.bin?v=1'];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(Promise.all([
    caches.open(CORE).then(function (c) { return c.addAll(PRECACHE_SMALL); }).catch(function () {}),
    caches.open(BIG).then(function (c) { return c.addAll(PRECACHE_BIG); }).catch(function () {})
  ]));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return (k.indexOf('lc-') === 0 || k.indexOf('cu-') === 0) && k !== CORE && k !== BIG; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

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
        return hit || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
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
  /* the page itself: newest version when online, saved copy when offline */
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(function (res) {   /* always ask the server if the page changed (no 10-minute browser cache) */
    if (res.ok) { var copy = res.clone(); caches.open(CORE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || caches.match('./'); });
  }));
});
