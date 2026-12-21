// Tests for firestore.rules, run in the local Firebase emulator (no real data, no account needed):
//   npm run test:rules
import { test, before, after, beforeEach } from 'node:test';
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, getDocs, collection, serverTimestamp } from 'firebase/firestore';

let env;
const OWNER = 'owner1', ADMIN = 'admin1', STU = 'stu1', STU2 = 'stu2';
const summary = (extra = {}) => ({ name: 'A', email: 'a@example.com', level: 1, streak: 0, lastActive: serverTimestamp(), stats: { words: 1 }, ...extra });
const ann = (extra = {}) => ({ title: 'Hi', text: 'Hello everyone', titleRu: 'Привет', textRu: 'Всем привет', ts: Date.now(), upd: Date.now(), author: OWNER, ...extra });

before(async () => {
  env = await initializeTestEnvironment({ projectId: 'demo-chinese-unlocked', firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 } });
});
after(async () => { await env.cleanup(); });
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users', OWNER), { ...summary(), status: 'owner', createdAt: 1 });
    await setDoc(doc(db, 'users', ADMIN), { ...summary(), status: 'admin', createdAt: 1 });
    await setDoc(doc(db, 'users', STU), { ...summary(), status: 'student', createdAt: 1 });
    await setDoc(doc(db, 'progress', STU), { data: '{"zh-notes":"secret"}', updated: 1 });
    await setDoc(doc(db, 'announcements', 'a1'), ann());
  });
});
const as = (uid) => env.authenticatedContext(uid).firestore();
const anon = () => env.unauthenticatedContext().firestore();

/* ---- users ---- */
test('a new user can create their own profile as a student (what the app does on first sign-in)', async () => {
  await assertSucceeds(setDoc(doc(as(STU2), 'users', STU2), { ...summary(), status: 'student', createdAt: serverTimestamp() }, { merge: true }));
});
test('a new user cannot create their profile as admin or owner', async () => {
  await assertFails(setDoc(doc(as(STU2), 'users', STU2), { ...summary(), status: 'admin', createdAt: 1 }));
  await assertFails(setDoc(doc(as(STU2), 'users', STU2), { ...summary(), status: 'owner', createdAt: 1 }));
});
test('a new user cannot add unknown fields', async () => {
  await assertFails(setDoc(doc(as(STU2), 'users', STU2), { ...summary(), status: 'student', createdAt: 1, notesCount: 3 }));
});
test('nobody can create a profile for someone else', async () => {
  await assertFails(setDoc(doc(as(STU), 'users', STU2), { ...summary(), status: 'student', createdAt: 1 }));
});
test('a student can update their own summary (merge, like the app every 15 s)', async () => {
  await assertSucceeds(setDoc(doc(as(STU), 'users', STU), summary({ level: 2, streak: 5 }), { merge: true }));
});
test('a student cannot make themselves admin', async () => {
  await assertFails(updateDoc(doc(as(STU), 'users', STU), { status: 'admin' }));
});
test('a student can read only their own profile', async () => {
  await assertSucceeds(getDoc(doc(as(STU), 'users', STU)));
  await assertFails(getDoc(doc(as(STU), 'users', ADMIN)));
  await assertFails(getDocs(collection(as(STU), 'users')));
});
test('signed-out visitors cannot read any profile', async () => {
  await assertFails(getDoc(doc(anon(), 'users', STU)));
});
test('admins and the owner can read every profile (admin panel)', async () => {
  await assertSucceeds(getDocs(collection(as(ADMIN), 'users')));
  await assertSucceeds(getDocs(collection(as(OWNER), 'users')));
});
test('an admin cannot change anyone (status, name, level, streak, stats)', async () => {
  await assertFails(updateDoc(doc(as(ADMIN), 'users', STU), { status: 'admin' }));
  await assertFails(updateDoc(doc(as(ADMIN), 'users', STU), { name: 'X' }));
  await assertFails(updateDoc(doc(as(ADMIN), 'users', STU), { level: 6 }));
  await assertFails(updateDoc(doc(as(ADMIN), 'users', STU), { streak: 99 }));
  await assertFails(updateDoc(doc(as(ADMIN), 'users', STU), { stats: {} }));
});
test('the owner can make a student an admin and back', async () => {
  await assertSucceeds(updateDoc(doc(as(OWNER), 'users', STU), { status: 'admin' }));
  await assertSucceeds(updateDoc(doc(as(OWNER), 'users', STU), { status: 'student' }));
});
test('the owner cannot give out the owner role or change other fields', async () => {
  await assertFails(updateDoc(doc(as(OWNER), 'users', STU), { status: 'owner' }));
  await assertFails(updateDoc(doc(as(OWNER), 'users', STU), { status: 'admin', name: 'X' }));
  await assertFails(updateDoc(doc(as(OWNER), 'users', STU), { level: 6 }));
});
test('the owner status can never be changed, not even by the owner', async () => {
  await assertFails(updateDoc(doc(as(OWNER), 'users', OWNER), { status: 'student' }));
  await assertFails(updateDoc(doc(as(ADMIN), 'users', OWNER), { status: 'student' }));
});
test('nobody can delete a profile', async () => {
  await assertFails(deleteDoc(doc(as(STU), 'users', STU)));
  await assertFails(deleteDoc(doc(as(OWNER), 'users', STU)));
});

/* ---- progress (contains notes): private ---- */
test('a student can read and write their own progress copy', async () => {
  await assertSucceeds(getDoc(doc(as(STU), 'progress', STU)));
  await assertSucceeds(setDoc(doc(as(STU), 'progress', STU), { data: '{}', updated: serverTimestamp() }));
});
test('nobody else can read a progress copy (notes stay private), not even the owner or admins', async () => {
  await assertFails(getDoc(doc(as(STU2), 'progress', STU)));
  await assertFails(getDoc(doc(as(ADMIN), 'progress', STU)));
  await assertFails(getDoc(doc(as(OWNER), 'progress', STU)));
  await assertFails(getDoc(doc(anon(), 'progress', STU)));
});
test('nobody else can overwrite a progress copy', async () => {
  await assertFails(setDoc(doc(as(OWNER), 'progress', STU), { data: '{}', updated: 1 }));
});

/* ---- announcements ---- */
test('everyone, even signed out, can read announcements', async () => {
  await assertSucceeds(getDocs(collection(anon(), 'announcements')));
  await assertSucceeds(getDoc(doc(as(STU), 'announcements', 'a1')));
});
test('admins and the owner can write, edit and delete announcements', async () => {
  await assertSucceeds(setDoc(doc(as(ADMIN), 'announcements', 'a2'), ann()));
  await assertSucceeds(updateDoc(doc(as(OWNER), 'announcements', 'a1'), { text: 'Edited', upd: Date.now() }));
  await assertSucceeds(deleteDoc(doc(as(ADMIN), 'announcements', 'a1')));
});
test('students and visitors cannot write or delete announcements', async () => {
  await assertFails(setDoc(doc(as(STU), 'announcements', 'a3'), ann()));
  await assertFails(updateDoc(doc(as(STU), 'announcements', 'a1'), { text: 'Hacked', upd: Date.now() }));
  await assertFails(deleteDoc(doc(as(STU), 'announcements', 'a1')));
  await assertFails(setDoc(doc(anon(), 'announcements', 'a3'), ann()));
});
test('announcements must have text and stay within the size limits', async () => {
  await assertFails(setDoc(doc(as(ADMIN), 'announcements', 'a4'), ann({ text: '' })));
  await assertFails(setDoc(doc(as(ADMIN), 'announcements', 'a4'), ann({ text: 'x'.repeat(4001) })));
  await assertFails(setDoc(doc(as(ADMIN), 'announcements', 'a4'), ann({ title: 'x'.repeat(121) })));
  await assertFails(setDoc(doc(as(ADMIN), 'announcements', 'a4'), ann({ ts: 'yesterday' })));
});

/* ---- anything else is closed ---- */
/* ---- friends, codes and gifts ---- */
const CODE = 'K7M2QP9X';
const frDoc = (who, owner, fid) => doc(as(who), 'friends', owner, 'list', fid);
async function seedCode() { await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'codes', CODE), { uid: STU, name: 'A' }); }); }
async function seedFriends() {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'friends', STU, 'list', STU2), { name: 'B', since: 1 });
    await setDoc(doc(db, 'friends', STU2, 'list', STU), { name: 'A', since: 1 });
    await setDoc(doc(db, 'pub', STU), { name: 'A', level: 2, streak: 5, day: '2026-12-01', code: CODE });
  });
}
const gift = (extra = {}) => ({ from: STU2, fromName: 'B', item: 'freeze', t: Date.now(), ...extra });
test('a learner can create their own friend code, but not one in someone else’s name or with extra fields', async () => {
  await assertSucceeds(setDoc(doc(as(STU), 'codes', CODE), { uid: STU, name: 'A' }));
  await assertFails(setDoc(doc(as(STU2), 'codes', 'ZZZZ2222'), { uid: STU, name: 'A' }));
  await assertFails(setDoc(doc(as(STU2), 'codes', 'ZZZZ3333'), { uid: STU2, name: 'B', email: 'b@x.com' }));
});
test('a code can be looked up by anyone signed in who knows it, but codes cannot be listed or taken over', async () => {
  await seedCode();
  await assertSucceeds(getDoc(doc(as(STU2), 'codes', CODE)));
  await assertFails(getDoc(doc(anon(), 'codes', CODE)));
  await assertFails(getDocs(collection(as(STU2), 'codes')));
  await assertFails(setDoc(doc(as(STU2), 'codes', CODE), { uid: STU2, name: 'B' }));
});
const req = (extra = {}) => ({ name: 'B', code: CODE, t: 1, ...extra });
const reqDoc = (who, to, from) => doc(as(who), 'requests', to, 'in', from);
async function seedRequest() { await seedCode(); await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'requests', STU, 'in', STU2), req()); }); }
test('typing a friend code sends a request (with that person’s code), not a friendship', async () => {
  await seedCode();
  await assertSucceeds(setDoc(reqDoc(STU2, STU, STU2), req()));
  await assertFails(setDoc(frDoc(STU2, STU, STU2), { name: 'B', since: 1 }));
  await assertFails(setDoc(frDoc(STU2, STU, STU2), { name: 'B', since: 1, code: CODE }));
});
test('requests need the right code and the sender’s own name on it; extra fields are refused', async () => {
  await seedCode();
  await assertFails(setDoc(reqDoc(STU2, STU, STU2), req({ code: 'WRONG123' })));
  await assertFails(setDoc(reqDoc(STU2, OWNER, STU2), req()));
  await assertFails(setDoc(reqDoc(STU2, STU, ADMIN), req()));
  await assertFails(setDoc(reqDoc(STU2, STU, STU2), req({ email: 'b@x.com' })));
  await assertFails(setDoc(reqDoc(STU, STU, STU), req({ code: CODE })));
});
test('only the person asked can read requests; they or the sender can remove one', async () => {
  await seedRequest();
  await assertSucceeds(getDocs(collection(as(STU), 'requests', STU, 'in')));
  await assertFails(getDocs(collection(as(STU2), 'requests', STU, 'in')));
  await assertFails(getDocs(collection(as(OWNER), 'requests', STU, 'in')));
  await assertFails(deleteDoc(reqDoc(ADMIN, STU, STU2)));
  await assertSucceeds(deleteDoc(reqDoc(STU2, STU, STU2)));
});
test('accepting: the person asked adds both sides; without a request they cannot add themselves to anyone’s list', async () => {
  await seedRequest();
  await assertSucceeds(setDoc(frDoc(STU, STU2, STU), { name: 'A', since: 1 }));
  await assertSucceeds(setDoc(frDoc(STU, STU, STU2), { name: 'B', since: 1 }));
  await assertSucceeds(deleteDoc(reqDoc(STU, STU, STU2)));
  await assertFails(setDoc(frDoc(STU, OWNER, STU), { name: 'A', since: 1 }));
  await assertFails(setDoc(frDoc(STU2, STU, STU2), { name: 'B', since: 1 }));
});
test('declining: the person asked deletes the request and nothing else changes', async () => {
  await seedRequest();
  await assertSucceeds(deleteDoc(reqDoc(STU, STU, STU2)));
  await assertFails(setDoc(frDoc(STU, STU2, STU), { name: 'A', since: 1 }));
});
test('only the owner can give or take away stars; admins and students cannot', async () => {
  await assertSucceeds(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x1'), { n: 100, t: 1 }));
  await assertSucceeds(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x2'), { n: -50, t: 1 }));
  await assertFails(setDoc(doc(as(ADMIN), 'grants', STU, 'in', 'x3'), { n: 100, t: 1 }));
  await assertFails(setDoc(doc(as(STU), 'grants', STU, 'in', 'x4'), { n: 100, t: 1 }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x5'), { n: 5000000, t: 1 }));
  await assertSucceeds(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x6'), { n: 10, t: 1, m: 'Congrats!' }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x7'), { n: 10, t: 1, m: '' }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x8'), { n: 10, t: 1, m: 'x'.repeat(301) }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x9'), { n: 10, t: 1, m: 5 }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x10'), { n: 10, t: 1, z: 'extra' }));
  await assertFails(setDoc(doc(as(ADMIN), 'grants', STU, 'in', 'x11'), { n: 10, t: 1, m: 'hi' }));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x6'), { n: 10, t: 1, note: 'x' }));
});
test('only the learner reads and removes their star changes; nobody can edit one', async () => {
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'grants', STU, 'in', 'x1'), { n: 100, t: 1 }); });
  await assertSucceeds(getDocs(collection(as(STU), 'grants', STU, 'in')));
  await assertFails(getDocs(collection(as(ADMIN), 'grants', STU, 'in')));
  await assertFails(setDoc(doc(as(OWNER), 'grants', STU, 'in', 'x1'), { n: 999, t: 2 }));
  await assertFails(deleteDoc(doc(as(STU2), 'grants', STU, 'in', 'x1')));
  await assertSucceeds(deleteDoc(doc(as(STU), 'grants', STU, 'in', 'x1')));
});
test('friends lists are private: only the owner reads them; either friend can remove the friendship', async () => {
  await seedFriends();
  await assertSucceeds(getDocs(collection(as(STU), 'friends', STU, 'list')));
  await assertFails(getDocs(collection(as(STU2), 'friends', STU, 'list')));
  await assertFails(getDocs(collection(as(OWNER), 'friends', STU, 'list')));
  await assertSucceeds(deleteDoc(frDoc(STU2, STU, STU2)));
  await assertFails(deleteDoc(frDoc(ADMIN, STU2, STU)));
});
test('only friends can see a learner’s public card (name, level, streak); nobody else can write it', async () => {
  await seedFriends();
  await assertSucceeds(getDoc(doc(as(STU2), 'pub', STU)));
  await assertSucceeds(getDoc(doc(as(STU), 'pub', STU)));
  await assertFails(getDoc(doc(as(ADMIN), 'pub', STU)));
  await assertFails(setDoc(doc(as(STU2), 'pub', STU), { name: 'X', level: 1, streak: 0, day: '', code: CODE }));
  await assertFails(setDoc(doc(as(STU), 'pub', STU), { name: 'A', level: 1, streak: 0, day: '', code: CODE, email: 'a@x.com' }));
});
test('a friend can send a streak freeze; strangers, fake senders and unknown items cannot', async () => {
  await seedFriends();
  await assertSucceeds(setDoc(doc(as(STU2), 'gifts', STU, 'in', 'g1'), gift()));
  await assertFails(setDoc(doc(as(ADMIN), 'gifts', STU, 'in', 'g2'), gift({ from: ADMIN })));
  await assertFails(setDoc(doc(as(STU2), 'gifts', STU, 'in', 'g3'), gift({ from: ADMIN })));
  await assertFails(setDoc(doc(as(STU2), 'gifts', STU, 'in', 'g4'), gift({ item: 'stars' })));
  await assertFails(setDoc(doc(as(STU2), 'gifts', STU, 'in', 'g5'), gift({ amount: 1000 })));
});
test('only the recipient can read and delete their gifts, and gifts cannot be changed', async () => {
  await seedFriends();
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'gifts', STU, 'in', 'g1'), gift()); });
  await assertSucceeds(getDocs(collection(as(STU), 'gifts', STU, 'in')));
  await assertFails(getDocs(collection(as(STU2), 'gifts', STU, 'in')));
  await assertFails(getDocs(collection(as(OWNER), 'gifts', STU, 'in')));
  await assertFails(setDoc(doc(as(STU2), 'gifts', STU, 'in', 'g1'), gift({ fromName: 'C' })));
  await assertFails(deleteDoc(doc(as(STU2), 'gifts', STU, 'in', 'g1')));
  await assertSucceeds(deleteDoc(doc(as(STU), 'gifts', STU, 'in', 'g1')));
});
test('other collections are closed', async () => {
  await assertFails(setDoc(doc(as(OWNER), 'secrets', 'x'), { a: 1 }));
  await assertFails(getDoc(doc(as(OWNER), 'secrets', 'x')));
});

/* ---- reviews ---- */
const rev = (extra = {}) => ({ name: 'Ali', stars: 5, text: 'Great app', t: Date.now(), ...extra });
test('a learner can write and change their own review', async () => {
  await assertSucceeds(setDoc(doc(as(STU), 'reviews', STU), rev()));
  await assertSucceeds(setDoc(doc(as(STU), 'reviews', STU), rev({ stars: 3 })));
});
test('a learner cannot write a review for someone else, or with bad stars, extra fields or a long text', async () => {
  await assertFails(setDoc(doc(as(STU), 'reviews', STU2), rev()));
  await assertFails(setDoc(doc(as(STU), 'reviews', STU), rev({ stars: 6 })));
  await assertFails(setDoc(doc(as(STU), 'reviews', STU), rev({ stars: 0 })));
  await assertFails(setDoc(doc(as(STU), 'reviews', STU), rev({ extra: 1 })));
  await assertFails(setDoc(doc(as(STU), 'reviews', STU), rev({ text: 'x'.repeat(1001) })));
  await assertFails(setDoc(doc(anon(), 'reviews', STU), rev()));
});
test('only the writer and staff read reviews; other learners and strangers cannot', async () => {
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'reviews', STU), rev()); });
  await assertSucceeds(getDoc(doc(as(STU), 'reviews', STU)));
  await assertSucceeds(getDoc(doc(as(ADMIN), 'reviews', STU)));
  await assertSucceeds(getDocs(collection(as(OWNER), 'reviews')));
  await assertFails(getDoc(doc(as(STU2), 'reviews', STU)));
  await assertFails(getDocs(collection(as(STU), 'reviews')));
  await assertFails(getDoc(doc(anon(), 'reviews', STU)));
});
test('staff can delete a review, other learners cannot', async () => {
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'reviews', STU), rev()); });
  await assertFails(deleteDoc(doc(as(STU2), 'reviews', STU)));
  await assertSucceeds(deleteDoc(doc(as(ADMIN), 'reviews', STU)));
});
