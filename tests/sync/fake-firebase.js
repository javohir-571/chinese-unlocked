/* Test only: stands in for the Firebase SDK. Sign-in is made up; reads and writes go to the local Firestore emulator
   (through the test server, which counts them and can cut the connection), so the real firestore.rules apply. */
(function () {
  var Q = new URLSearchParams(location.search), DEV = Q.get('dev') || 'x', P = 'demo-chinese-unlocked', HOST = location.origin + '/db/' + DEV, ROOT = 'projects/' + P + '/databases/(default)/documents';
  function b64(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function mkUser(id) {
    return id && { uid: id, displayName: 'Google ' + id, email: id.toLowerCase() + '@example.com', getIdToken: function () { var n = Math.floor(Date.now() / 1000); return Promise.resolve(b64({ alg: 'none', type: 'JWT' }) + '.' + b64({ iss: 'https://securetoken.google.com/' + P, aud: P, iat: n, exp: n + 3600, auth_time: n, sub: id, user_id: id, firebase: { sign_in_provider: 'google.com', identities: {} } }) + '.'); } };
  }
  var me = mkUser(localStorage.getItem('test-auth')), cbs = [];
  function setMe(id) { me = mkUser(id); if (id) localStorage.setItem('test-auth', id); else localStorage.removeItem('test-auth'); cbs.forEach(function (f) { f(me); }); }
  window.addEventListener('storage', function (e) { if (e.key === 'test-auth') { me = mkUser(e.newValue); cbs.forEach(function (f) { f(me); }); } });
  window.__test = { signIn: setMe, me: function () { return me && me.uid; } };

  var TS = { __ts: 1 };
  function enc(v) {
    if (v === null || v === undefined) return { nullValue: null }; if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }; if (typeof v === 'string') return { stringValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(enc) } };
    if (v.toMillis) return { timestampValue: new Date(v.toMillis()).toISOString() }; var f = {}; Object.keys(v).forEach(function (k) { f[k] = enc(v[k]); }); return { mapValue: { fields: f } };
  }
  function dec(v) {
    if ('stringValue' in v) return v.stringValue; if ('integerValue' in v) return +v.integerValue; if ('doubleValue' in v) return +v.doubleValue; if ('booleanValue' in v) return v.booleanValue;
    if ('timestampValue' in v) { var t = new Date(v.timestampValue).getTime(); return { toMillis: function () { return t; } }; }
    if ('arrayValue' in v) return (v.arrayValue.values || []).map(dec); if ('mapValue' in v) { var o = {}, f = v.mapValue.fields || {}; Object.keys(f).forEach(function (k) { o[k] = dec(f[k]); }); return o; } return null;
  }
  function esc(k) { return /^[a-zA-Z_]\w*$/.test(k) ? k : '`' + k + '`'; }
  function leaves(o, pre, out) { Object.keys(o).forEach(function (k) { var v = o[k], p = pre + esc(k); if (v === TS) return; if (v && typeof v === 'object' && !Array.isArray(v) && !v.toMillis && Object.keys(v).length) leaves(v, p + '.', out); else out.push(p); }); return out; }
  function http(path, body, method) {
    return (me ? me.getIdToken() : Promise.resolve(null)).then(function (tok) {
      var h = tok ? { Authorization: 'Bearer ' + tok } : {}; if (body) h['Content-Type'] = 'application/json';
      return fetch(HOST + '/v1/' + ROOT + path, { method: method || (body ? 'POST' : 'GET'), headers: h, body: body && JSON.stringify(body) }).catch(function (e) { e.offline = true; throw e; });
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(r.status + ' ' + JSON.stringify(j).slice(0, 200)); e.http = r.status; throw e; } return j; }); });
  }
  /* like the SDK: a write made without a connection waits and is sent later */
  function queued(f) { return f().catch(function (e) { if (!e.offline) throw e; return new Promise(function (r) { setTimeout(r, 1000); }).then(function () { return queued(f); }); }); }
  function write(ref, d, merge, must) {
    var ts = [], clean = {}; Object.keys(d).forEach(function (k) { if (d[k] === TS) ts.push({ fieldPath: k, setToServerValue: 'REQUEST_TIME' }); else clean[k] = d[k]; });
    var w = { update: { name: ROOT + '/' + ref.p, fields: enc(clean).mapValue.fields } }; if (merge) w.updateMask = { fieldPaths: leaves(clean, '', []) }; if (ts.length) w.updateTransforms = ts; if (must) w.currentDocument = { exists: true };
    return queued(function () { return http(':commit', { writes: [w] }); });
  }
  function snap(p, j) { return { id: p.split('/').pop(), exists: function () { return !!j; }, data: function () { return j ? dec({ mapValue: { fields: j.fields || {} } }) : undefined; } }; }
  window.__fb = {
    restHost: HOST,
    initializeApp: function () { return {}; }, getAuth: function () { return {}; }, initializeFirestore: function () { return {}; }, GoogleAuthProvider: function () {},
    signInWithPopup: function () { setMe(window.__nextUser || 'U1'); return Promise.resolve({ user: me }); }, signOut: function () { setMe(null); return Promise.resolve(); },
    onAuthStateChanged: function (a, cb) { cbs.push(cb); setTimeout(function () { cb(me); }, 50); return function () {}; },
    serverTimestamp: function () { return TS; },
    collection: function () { return { p: [].slice.call(arguments, 1).join('/') }; },
    doc: function (db) { var a = [].slice.call(arguments, 1); return db && db.p ? { p: db.p + '/n' + Date.now() + Math.random().toString(36).slice(2) } : { p: a.join('/') }; },
    getDoc: function (r) { return http('/' + r.p).then(function (j) { return snap(r.p, j); }, function (e) { if (e.http === 404) return snap(r.p, null); throw e; }); },
    getDocs: function (r) { return http('/' + r.p + '?pageSize=300').then(function (j) { var d = (j.documents || []).map(function (x) { return snap(x.name, x); }); return { docs: d, size: d.length, forEach: function (f) { d.forEach(f); } }; }); },
    setDoc: function (r, d, o) { return write(r, d, o && o.merge); }, updateDoc: function (r, d) { return write(r, d, true, true); },
    deleteDoc: function (r) { return queued(function () { return http('/' + r.p, null, 'DELETE'); }); }
  };
})();
