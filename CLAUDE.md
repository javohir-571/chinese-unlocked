# Chinese Unlocked – notes for working on this project

Live site: https://javohir-571.github.io/chinese-unlocked/ (GitHub Pages, repo `javohir-571/chinese-unlocked`, branch `main`, repo root is served).
The old address /learn-chinese/ is a separate tiny repo `javohir-571/learn-chinese` (local copy `D:\Claude\learn-chinese-redirect`) that only forwards there and switches off the old offline helper; keep it.
The owner is not a developer: explain in plain words, free services only, English **and** Russian for every new text,
test in a real browser before saying something is done, ask before risky changes (data format, Firestore rules, anything
that could lose progress). The AI tutor "Lao Shi" stays off.

## Build: never edit index.html by hand
`index.html` is built from the files in `src/` (order in `src/parts.txt`):

    powershell -NoProfile -ExecutionPolicy Bypass -File build.ps1

The build only joins the parts byte-for-byte. Many parts are not stand-alone JavaScript (one big classic script
is split across `src/js/main/*.js`), so keep edits inside a part self-consistent. Commit `src/` and the built `index.html`.

- `src/js/main/` – the original app (global scope, many "wrap the old function" patches such as `var _x = show; show = function…`).
  Name collisions are a real risk: search before adding a global name.
- `src/js/gate.js` – sign-in locks (exams, Translator, Settings, stroke animations) and offline limits (pronunciation, strokes).
- `src/js/features/` – lessons as bites (`lessons.js`: generated from each lesson's words/examples/explanations, replaces `renderTopic`; progress `PROG[key] = {b, c, d, t}`), hand-written HSK 1–2 dialogues (`dialogues.js`, placed in the first bite where every character is known; checkpoints have at least 12 questions, topped up with review), smart review (`review.js`, `zh-srs`), handwriting (`writing.js`), daily goal + calendar reminder (`goal.js`, `zh-goal`: a different goal type each day (minutes / bites / review / practice / stars, size easy-normal-hard), counted by `zhGoalEvent(type)`; `h` days reached feed the stars), stars (`stars.js`, `zh-stars`), Store (`shop.js`, `zh-shop`: purchases `b` and uses `u` keyed by unique ids so syncing never doubles or loses; balance = stars earned - paid; streak freeze/repair set `ACT.d[day].f`, which `kept()` counts for streaks), panda friend (`panda.js`, SVG drawn in code: small panda by the greeting on the home screen, tap it for `show('panda')`, a page where it moves on its own, reacts to taps and can be dragged and thrown (gravity); hunger: fullness 0-100 worked out from adoption time + food eaten (`zhShop.fullness()`, -20/day, food fills 20/25/35/60, everyone started full on 2026-12-03); mood from fullness: 80+ hearts, 50-79 calm, <50 sad + hungry note (panda page and home), <25 lies down asleep and can't be played with until fed; finished bites give free bonus food 30% of the time (`zhShop.bonusFood()`, a cost-0 purchase); name in `zh-shop` `pd.nm` as {time: name}; the Store pins the adopt card at the top until it is bought; the panda costs 200 ⭐; Wardrobe and Home buttons on the panda page open a dressing-up picker and a house/decorations picker, locked items can be bought there; shown decorations are `eq.deco` as "a,b" text, missing = all owned), lesson hints (💡 in the bite header; `HINT` per exercise), simpler home screen (`home.js`: "Continue learning" button to the next lesson, home buttons as a tile grid incl. Practice, side menu hides only Practice (it is a home tile)), hand feeding (food tray on the panda page: drag or tap food, the panda walks over and eats it; food is used up only once eaten), profile stars = what the learner has now (`zhShop.balance()`, same as the Store), path scenery (`pathart.js`: painted landscape card behind the bite path, big shaded landmarks that light up when passed; gradient ids `lg-*`). Friends (`src/js/friends.js`, after cloud.js, uses `window.__zhCloud`): `codes/{code}`, `pub/{uid}`, `requests/{uid}/in/{fid}` (a code or invite link only sends a friend request; the one asked accepts and writes both friends lists), `friends/{uid}/list/{fid}`, `gifts/{uid}/in/{id}` (rules + tests); invite links `?invite=CODE`. Owner-only star changes in the admin panel: `grants/{uid}/in/{id}` `{n, t}` (rules allow only the owner), collected by friends.js into `zh-shop` as a negative-cost entry `b['a'+id]`. Personal bell notifications (e.g. a gift arrived): `window.__zhNotify` in v4ui.js, kept in `zh-inbox` on the device. Test mode for the owner and admins (Settings, the only role switch; staff see the app as a student until it is on; `isAdm()` = admin + test mode, the admin panel only needs `ADM_OK`): everything unlocked, infinite stars in a separate `zh-shop-test` copy, thrown away when turned off (also automatically if the admin role is taken away). Pinyin typing in Notes and the Translator (`pinyin.js`, one `attach(textbox, opts)` per place): a 拼 button in the note editor (and in the Translator while the source language is Chinese; Enter with nothing typed translates) opens a pinyin box with character/word choices from WORDS + `data/db.bin`, ranked by a built-in frequency list; hidden on a device once it is seen typing Chinese with its own keyboard (`zh-ime`, not synced) or when the browser language is Chinese (a web page cannot see installed keyboards).
- Lessons only use taught words (`lessons.js`): a sentence goes to the first bite where every word is known (earlier lessons = `P.prior`, plus this lesson's bites so far), sentences with words never taught are dropped; wrong answers come only from `ALLOW` (same rule). Passing a checkpoint finishes the whole lesson (`p.b` = all bites; old saves repaired at start, also old lesson tests scored 80%+). The answers-in-a-row counter is ⚡ in green, never 🔥 (that is the streak).
- Known words (`levelprog.js`: `zhKnown()` = {w, c}, `zhKnowsWord(w)`): ticked in Vocabulary + words of finished bites + every word of a passed level (exam 80%+ or below the starting level). Practice uses only these words. Games use only words ticked in Vocabulary (`gpool`), topped up with easy HSK 1 words from the first lessons when there are too few (`gtop`); Finish the character has 12 tasks. Grammar pages (the pattern's own grammar words = formula + title words, `teach(g)`, are never purple; examples are written with easy early-lesson words (HSK 1 by Lesson 8, higher levels mostly earlier-level words; no "after lesson" note is shown, the owner removed it); extra practice sentences must only use words taught by the recommended lesson, known words or the pattern's own words): new words purple + underlined (`.gnew`, tap = character page); extra practice sentences with only known words come first.
- Games (`17-grammar-games.js`): 4 = Finish the character: part of a character is drawn (writing.js `pad(..., {from, outline:false, onMiss, noRedo})`), the learner writes the missing strokes in order; wrong stroke / wrong order / Hint = +3 s. Needs sign-in like strokes.
- Settings language (`langpick.js`): one "Language" row with a globe icon opens a sheet with English / Русский + flags; it clicks the old hidden `.langs` buttons, so `setLang` stays the only way the language changes.
- New achievement (`celebrate.js`, `__zhCelebrate(list)` from `checkAch`): waits until no bite/game is open, then shows the certificate (`openCert`) with a banner, canvas fireworks and a chime.
- `social.js`: "Follow us on Instagram" (@chinese_unlocked) row in Settings + side-menu item. Sign out (Profile) writes `users.stats.out = true` (saveSummary sets it false), shown in the admin list as Signed in / Signed out; the admin list sorts by # by default.
- New-learner phone alert: the app calls `/joined` on every start during an account's first 3 days until the Worker confirms (`zh-joined` on the device); the Worker sends once. The owner's own app also adds new learners to the bell list (`zh-own-seen`).
- Level page (`levelprog.js`): progress card on top (lessons, grammar, words met in finished bites + ticked words, exam) and a bar in each tile.
- Lesson path fog (`lessons.js`, `.lnfog`): measured against the path's current position (the page scrolls while it moves); after replaying an older bite it does not move.
- `src/js/features/desktop.js` – computer layout (screens 1024px+; more columns at 1600px+): the side menu becomes a fixed
  sidebar (with Home and Practice), no bottom bar, pages laid out in columns. All of it is CSS added last, inside media
  queries, so phones are untouched. Hooks it relies on: classes `shwrap`/`shsec` (Store), `frwrap`/`frlist` (Friends),
  `pzpage` (panda page), ids `#settings`, `#profile`, `#achEl`, `#notesEl`, `#cardsEl`, `#topicEl`, `#transEl`, `#pracEl`.
  When adding a page, check it at 1366 and 1920 wide.
- `src/js/push.js` + `push-server/` – phone notifications (Web Push): friend request, new learner joined (owner only), daily
  study reminder at the learner's chosen hour if not studied yet. Sender = free Cloudflare Worker
  `https://chinese-unlocked-push.chinese-unlocked.workers.dev` (owner's Cloudflare account, D1 database `chinese-unlocked-push`,
  hourly timer). Deploy from `push-server/`: `npx wrangler deploy` (portable Node on PATH; `npx wrangler login` if signed out).
  VAPID key pair: public in push.js + wrangler.toml, private only as the Worker secret `VAPID_PRIVATE` and in
  `.claude/push-vapid.json` (never commit it). Test: `node push-server/test/crypto.test.mjs`. The Worker also has `/test` (no button in the app now; the hourly timer notes its last run in `rl` as `cron:last`). Daily reminders skip days already studied before the chosen hour. `sw.js` shows the notifications.
  Device choice in `zh-push` (not synced). No Firestore rules change: the Worker double-checks facts with the caller's own token.
- Grammar (`grammar.js`, wraps `renderGram`): pinyin over every Chinese word in explanations, formulas and examples (`dictPy`: WORDS, LPY, HZ, then `data/db.bin`); words are tappable and open the character page (`openHz`, Back returns to the same pattern and scroll). The single old practice is replaced by 6-8 exercises per pattern (build the sentence, which is correct, fill the gap, what does it mean) from the pattern's own examples plus `EX` sentences containing the key words (HSK4-5 search all levels, longer sentences; `MORE` holds hand-written sentences for key words with no examples, e.g. 何况).
- Notes tools (`notes-tools.js`, hooks in `22-notes-achievements.js`: `zh-note-open`/`zh-note-close` events, `window.__zhNoteX`, `__zh.noteLeave(then)`): list of notes beside the editor (900px+; ☰ on phones), highlighter (`note.hl` = [[start,end,colour]], drawn in a mirror behind the textarea, moves with typing), pen (`note.ink` = compact strings, 2 letters per move; capped at 40k characters per note and 250k for all notes because notes sync and the cloud save stops above ~900k), study marks + pinyin tone letters, split screen (`body.nsplit`, note docked right on computers / bottom on phones, `zh-nsplit` on the device). On computers Save keeps the note open.
- `src/js/cloud.js` – Google sign-in, sync (keys in `OBJ_KEYS`), admin panel, Excel export, announcements. The admin list shows the live streak: `users.stats.sd` = last day the streak counted; older than yesterday shows 0 (`liveStreak`).
- `src/vendor/firebase-sdk.html` – minified Firebase SDK. Do not edit.
- Text: `S2(key, en, ru)` + `t2(key)`. In new code use `%n%` placeholders (the old `tr()` eats `{n}`).

## Data and offline cache
If anything in `data/` or `audio/` changes, bump `VERSION` in `sw.js` and the `?v=` numbers (sw.js PRECACHE list and
`src/data/data-files.html`), or returning users keep old files. Files must stay under ~25 MB.

## Firestore rules
`firestore.rules` is a copy of the published rules (Firebase console, project `learn-chinese-57861`; that ID is permanent and cannot be renamed).
Test them in the local emulator (no account needed):

    $env:PATH = "$PWD\.claude\tools\node;" + (Get-ChildItem "$PWD\.claude\tools\jre")[0].FullName + "\bin;" + $env:PATH
    npm run test:rules

Publishing rules needs the owner's Google sign-in (`firebase login`, then `firebase deploy --only firestore:rules`; `.firebaserc` names the project) – ask first, explain the change.

## Local testing
`.claude/serve.ps1` serves the folder on http://localhost:8765 (supports audio Range requests). The service worker does not
register on this server; test offline behaviour on the live site. Portable Node.js and Java live in `.claude/tools/` (not committed).
