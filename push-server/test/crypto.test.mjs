// Checks the notification encryption against an independent decryption written with Node's own crypto (RFC 8291),
// and the VAPID signature. Run: node push-server/test/crypto.test.mjs
import nodeCrypto from 'node:crypto';
import assert from 'node:assert';
import { encrypt, vapidHeader, localNow, text } from '../src/lib.js';

const ua = nodeCrypto.createECDH('prime256v1'); ua.generateKeys();
const uaPub = ua.getPublicKey(); const auth = nodeCrypto.randomBytes(16);
const msg = JSON.stringify({ t: '👥 Заявка в друзья', b: 'Тест хочет добавить вас в друзья', u: '?go=friends' });
const body = Buffer.from(await encrypt(uaPub.toString('base64url'), auth.toString('base64url'), msg));

const salt = body.subarray(0, 16), rs = body.readUInt32BE(16), idlen = body[20], asPub = body.subarray(21, 21 + idlen), ct = body.subarray(21 + idlen);
assert.equal(rs, 4096); assert.equal(idlen, 65);
const shared = ua.computeSecret(asPub);
const ikm = Buffer.from(nodeCrypto.hkdfSync('sha256', shared, auth, Buffer.concat([Buffer.from('WebPush: info\0'), uaPub, asPub]), 32));
const cek = Buffer.from(nodeCrypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
const nonce = Buffer.from(nodeCrypto.hkdfSync('sha256', ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
const d = nodeCrypto.createDecipheriv('aes-128-gcm', cek, nonce); d.setAuthTag(ct.subarray(ct.length - 16));
const plain = Buffer.concat([d.update(ct.subarray(0, ct.length - 16)), d.final()]);
assert.equal(plain[plain.length - 1], 2);
assert.equal(plain.subarray(0, plain.length - 1).toString('utf8'), msg);
console.log('encryption ok');

const k = nodeCrypto.generateKeyPairSync('ec', { namedCurve: 'prime256v1' }), j = k.privateKey.export({ format: 'jwk' });
const pub = Buffer.concat([Buffer.from([4]), Buffer.from(j.x, 'base64url'), Buffer.from(j.y, 'base64url')]).toString('base64url');
const env = { VAPID_PUBLIC: pub, VAPID_PRIVATE: j.d, VAPID_SUBJECT: 'https://example.org/' };
const h = await vapidHeader(env, 'https://fcm.googleapis.com/fcm/send/abc');
const m = h.match(/^vapid t=([^.]+)\.([^.]+)\.([^,]+), k=(.+)$/); assert(m);
assert.equal(m[4], pub);
const payload = JSON.parse(Buffer.from(m[2], 'base64url'));
assert.equal(payload.aud, 'https://fcm.googleapis.com'); assert(payload.exp > Date.now() / 1000);
assert(nodeCrypto.verify('sha256', Buffer.from(m[1] + '.' + m[2]), { key: k.publicKey, dsaEncoding: 'ieee-p1363' }, Buffer.from(m[3], 'base64url')));
console.log('vapid ok');

const n = localNow('Asia/Tashkent'); assert(/^\d{4}-\d\d-\d\d$/.test(n.day) && n.hour >= 0 && n.hour < 24);
assert.equal(localNow('Not/AZone').day.length, 10);
assert.equal(text('friend', 'ru', 'Аня').b, 'Аня хочет добавить вас в друзья');
assert.equal(text('remind', 'en', '', 5).t.length > 0, true);
console.log('time and texts ok', n);
