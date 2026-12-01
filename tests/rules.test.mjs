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
  env = await initializeTestEnvironment({ projectId: 'demo-learn-chinese', firestore: { rules: readFileSync('firestore.rules', 'utf8'), host: '127.0.0.1', port: 8080 } });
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
/* ---- gifts ---- */
const asMail = (uid, email) => env.authenticatedContext(uid, { email }).firestore();
const gift = (extra = {}) => ({ from: STU, fromName: 'A', item: 'freeze', t: Date.now(), ...extra });
test('a signed-in learner can send a streak freeze to a friend’s email', async () => {
  await assertSucceeds(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift()));
});
test('gifts cannot be sent signed out, in someone else’s name, with unknown items or extra fields, or to yourself', async () => {
  await assertFails(setDoc(doc(anon(), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift()));
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift({ from: STU2 })));
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift({ item: 'stars' })));
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift({ amount: 1000 })));
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'a@example.com', 'in', 'g1'), gift()));
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'Friend@Gmail.com', 'in', 'g1'), gift()));
});
test('only the recipient can read and delete their gifts; the sender, admins and the owner cannot', async () => {
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift()); });
  await assertSucceeds(getDocs(collection(asMail(STU2, 'friend@gmail.com'), 'gifts', 'friend@gmail.com', 'in')));
  await assertFails(getDocs(collection(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in')));
  await assertFails(getDocs(collection(asMail(OWNER, 'owner@example.com'), 'gifts', 'friend@gmail.com', 'in')));
  await assertFails(deleteDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1')));
  await assertSucceeds(deleteDoc(doc(asMail(STU2, 'friend@gmail.com'), 'gifts', 'friend@gmail.com', 'in', 'g1')));
});
test('a gift cannot be changed after it is sent', async () => {
  await env.withSecurityRulesDisabled(async (ctx) => { await setDoc(doc(ctx.firestore(), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift()); });
  await assertFails(setDoc(doc(asMail(STU, 'a@example.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), gift({ fromName: 'B' })));
  await assertFails(updateDoc(doc(asMail(STU2, 'friend@gmail.com'), 'gifts', 'friend@gmail.com', 'in', 'g1'), { item: 'freeze', t: 1 }));
});
test('other collections are closed', async () => {
  await assertFails(setDoc(doc(as(OWNER), 'secrets', 'x'), { a: 1 }));
  await assertFails(getDoc(doc(as(OWNER), 'secrets', 'x')));
});
