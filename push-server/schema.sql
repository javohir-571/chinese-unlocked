-- Chinese Unlocked notification sender: database tables (Cloudflare D1).
-- One row per device that allowed notifications.
CREATE TABLE IF NOT EXISTS subs (
  endpoint TEXT PRIMARY KEY,   -- the browser's push address
  uid TEXT NOT NULL,           -- Firebase user id
  p256dh TEXT NOT NULL, auth TEXT NOT NULL,   -- the browser's public keys for encrypting messages
  lang TEXT, tz TEXT,          -- app language, time zone
  hour INTEGER DEFAULT -1,     -- daily reminder hour (local time), -1 = no reminder
  owner INTEGER DEFAULT 0,     -- 1 = the app owner (gets "new learner" notifications)
  sent_day TEXT,               -- last day a reminder was sent to this device
  seen INTEGER                 -- last time the app checked in (ms)
);
CREATE INDEX IF NOT EXISTS subs_uid ON subs(uid);
-- One row per learner: the last day they studied, and whether the owner was told they joined.
CREATE TABLE IF NOT EXISTS users (uid TEXT PRIMARY KEY, studied_day TEXT, joined INTEGER DEFAULT 0);
-- Simple limits so nobody can send floods of friend-request notifications.
CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER, until INTEGER);
