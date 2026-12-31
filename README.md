# Chinese Unlocked

A free, single-page web app for learning Mandarin Chinese. It works in the browser with no account and no server of its own. The page is `index.html`; the word data and the voice recordings are small files next to it (see *Files* below).

**What's inside**

- HSK 1–6 vocabulary (5,302 words) with pinyin, English and Russian meanings
- **Lessons in short bites** (3–5 minutes, about 4 new words each): listening, meaning, matching pairs, tones, sentence building, fill-in, writing, short dialogues (HSK 1–2); mistakes come back at the end; a checkpoint test closes each lesson, and "Read more" opens the full explanations
- Placement test, grammar, practice, final exams and word games
- Stroke-order animation for characters, with radicals and example sentences
- **Smart review**: words you have met come back just before you would forget them (spaced repetition)
- **Handwriting practice**: write characters stroke by stroke; the app checks order and direction
- **Daily goal** (minutes a day) with a progress ring, and a daily reminder you can add to your phone's calendar
- **Stars** for lessons, tests, exams, daily goals, streaks, achievements and more (shown in your Profile)
- **Store**: spend stars on streak freezes (used automatically when you miss a day), streak repair and hints for lessons
- **Friends** (with Google sign-in): add friends with an invite link or a friend code, see their streaks, send them streak freezes
- **Panda friend** (from the Store): a pet you can name. A small panda sits on the home screen; tap it to open its world, where it walks, rolls, naps and eats on its own, reacts when you tap it, and can be picked up, dragged and dropped (it falls and bounces). Happy when you study, sad when you skip a day; food is an optional treat that makes it extra happy. Dress it up, give it a house and decorations
- Little decorations along each lesson path light up as you go
- Notes, achievements and daily streaks
- Interface in English and Russian

Progress is saved in your own browser (`localStorage`). Clearing your browser data erases it, unless you signed in (see below).

## Google sign-in

Lessons, grammar, vocabulary, flashcards, practice and games are free to use without an account. Some features need you to sign in with Google: the **final exams**, the **Translator**, **Settings** and the **stroke-order animations**. Signing in also keeps your progress online so you can continue on another device. This uses Google Firebase (Authentication and Firestore). If you sign in, the app stores:

- your name and email
- your status in the app (student or admin)
- your current level, streak and the time you were last active
- your learning statistics (lessons finished, time spent in the app, words learned, achievements unlocked, stars, exam results)
- a copy of your progress (learned words, passed levels, notes and settings)

If you add friends (with your friend code or invite link; emails are never shown), your friends see your name, level, streak and whether you studied today. A gift from a friend waits in the database until you open the app, and is then deleted. Only you can read your own progress copy. The app owner (and any user the owner makes an admin) can see your summary and learning statistics (name, email, status, level, streak, last active, lessons finished, time in the app, words learned, achievements, stars, exam results) in an admin panel inside the app, and can download the user list as an Excel table. Only the owner can change a user's status (student or admin). Admins can only look: they cannot change anyone's status, name, level, streak or statistics. Before signing in, the app shows this privacy information. If you don't sign in, nothing is sent anywhere and the app works as before. Sign-in uses the [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) (Apache License 2.0).

### Announcements

Admins can write announcements in the admin panel (and edit or delete them later). Everybody, signed in or not, sees them under the bell button in the top bar; a red dot shows when there is something new. Announcements are public text, so don't put private information in them.

### Final exams

The final exam of each level shows no right or wrong answer while you take it. At the end you see your score, the topics to review, and a full list of your answers with an explanation for each mistake. Where Chinese word order allows it, both orders are accepted (for example 明天我不来 and 我明天不来).

## How to use

Open the website (GitHub Pages). On a phone you can use *Add to Home screen* in the browser menu: the app then opens full-screen with its own icon and works offline after the first visit (words and lessons are saved on the device). Without a connection there is no pronunciation, no stroke-order animation, no sentence translation and no Google sign-in. Progress you make offline is saved on the device and, if you are signed in, uploaded the next time you are online.

## Files

| File or folder | What it is |
|---|---|
| `index.html` | the app (built from `src/` with `build.ps1`; do not edit it directly) |
| `src/` | the readable source of `index.html`, split into parts (`src/parts.txt` gives the order) |
| `firestore.rules`, `tests/` | the database security rules and their tests (run in the local Firebase emulator) |
| `data/` | word, stroke, sentence and example data, loaded when needed (this keeps the first load fast) |
| `audio/` | the built-in pronunciation recordings: one index plus a few large files; the app downloads only the clip you tap |
| `manifest.webmanifest`, `sw.js`, `icons/` | home-screen install and offline support |
| `LICENSES/` | licence texts |

If you change anything in `data/` or `audio/`, also change the version number in `sw.js` (`VERSION`) and the `?v=` number in `index.html`, so phones fetch the new files.

## Where the data comes from

| What | Source | Licence |
|---|---|---|
| HSK 1–6 word lists, pinyin | [Complete HSK Vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) by Yanis Zafirópulos (drkameleon), built on [clem109/hsk-vocabulary](https://github.com/clem109/hsk-vocabulary) and [elkmovie/hsk30](https://github.com/elkmovie/hsk30) | MIT |
| English definitions | [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (MDBG and the CC-CEDICT community) | **CC BY-SA 4.0** |
| Stroke-order graphics | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) by Shaunak Kishore, derived from the Arphic PL KaitiM GB and Arphic PL UKai fonts | Arphic Public License |
| Character data (radicals, decomposition, etymology) | Make Me a Hanzi, derived from [Unihan](http://unicode.org/charts/unihan.html) and [CJKlib](https://github.com/cburgmer/cjklib) | LGPL v3 or later |
| Pinyin for example sentences | generated with [pypinyin](https://github.com/mozillazg/python-pinyin) and [jieba](https://github.com/fxsjy/jieba) | MIT |
| Sign-in and online saving | [Firebase JS SDK](https://github.com/firebase/firebase-js-sdk) by Google | Apache 2.0 |
| Pronunciation recordings of words and characters (real people) | [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015), Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez | **CC BY-SA 4.0** |
| Pronunciation recordings of sentences and the remaining words (synthetic voice) | [MeloTTS](https://github.com/myshell-ai/MeloTTS) by MyShell.ai; [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) by hexgrad; run with [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) by k2-fsa | MIT; Apache 2.0; Apache 2.0 |
| Fonts | Noto Serif SC, Noto Sans SC, Public Sans, Manrope, Ma Shan Zheng | SIL Open Font License 1.1 |

The full licence texts are in the [`LICENSES`](LICENSES) folder.

### The definitions are share-alike (CC BY-SA 4.0)

The English definitions come from CC-CEDICT and may have been shortened or adapted. They are licensed under **Creative Commons Attribution-ShareAlike 4.0**. If you reuse or adapt that part of this project, you must credit CC-CEDICT and share your adapted version under the same licence. Licence text: [`LICENSES/CC-BY-SA-4.0_CC-CEDICT.txt`](LICENSES/CC-BY-SA-4.0_CC-CEDICT.txt).

### Stroke data and character data

The stroke graphics are under the Arphic Public License and the character data under the LGPL v3 or later, both as published by Make Me a Hanzi. The Unihan data carries the Unicode notice reproduced in [`LICENSES/Unihan-notice-and-LGPL-3.0_character-data.txt`](LICENSES/Unihan-notice-and-LGPL-3.0_character-data.txt). The GPL v3 text is included because the LGPL refers to it.

### Fonts

The fonts are loaded from Google Fonts when the page opens, so Google's servers see your visitor's IP address as with any web font. Each font is under the SIL Open Font License 1.1; the copyright lines are at the top of each file in `LICENSES` (`OFL_font-*.txt`).

## Lessons, translations and AI help

Lesson notes, example sentences, test questions and the Russian translations were written with the help of Claude, an AI assistant by Anthropic. They may contain mistakes. Please report anything that looks wrong.

The Russian text for every screen is stored inside the app, so the app makes no live AI calls (the only online features are the fonts, the optional Google sign-in and the Translator's sentence translation). The built-in AI tutor ("Lao Shi") is switched off in this public version.

### Translator

The Translator works between Chinese, English and Russian. Whole sentences are translated by [MyMemory](https://mymemory.translated.net/), a free online translation service: the text you type in the Translator (and nothing else) is sent to it. The free service allows about 5,000 characters a day per user. Under the translation, the app shows each Chinese word with its pinyin and meaning from its own dictionary; this part works offline too, and you can tap a word to open its details.

## Audio

The app plays its own recordings first, so everyone hears the same voice:

- **Words and characters:** real people, Yue Tan and (for about 100 characters) Chen Wang, from [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (CC BY-SA 4.0, 2015; Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez). Changes made: the clips are packed together into larger files (`audio/p20.bin` and following), and for a few characters one syllable was cut out of a word. A character without its own recording uses the recording of another character with exactly the same sound and tone. If you reuse these clips, credit the authors and share under the same licence ([text](LICENSES/CC-BY-SA-4.0_CC-CEDICT.txt)).
- **Words the real voice does not cover:** computer-generated with the [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voice (Apache 2.0).
- **Example sentences:** computer-generated with the [MeloTTS](https://github.com/myshell-ai/MeloTTS) voice (MIT licence, MyShell.ai), run through [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0).

A text without a recording is read by the device's own Mandarin voice, if it has one (never a Cantonese one). The computer voices can occasionally get a tone or a reading wrong.

## Contact

Found a mistake or have an idea? Use the Feedback button in the app.
