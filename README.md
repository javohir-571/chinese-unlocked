# Learn Chinese

A free, single-page web app for learning Mandarin Chinese. It works in the browser with no account and no server: everything is in one file, `index.html`.

**What's inside**

- HSK 1–6 vocabulary (5,338 words) with pinyin, English and Russian meanings
- Placement test, lessons, grammar, practice, mock exams and word games
- Stroke-order animation for characters, with radicals and example sentences
- Notes, achievements and daily streaks
- Interface in English and Russian

Your progress is saved only in your own browser (`localStorage`). Nothing is sent to any server. Clearing your browser data erases it.

## How to use

Open the website (GitHub Pages), or download `index.html` and open it in a browser. An internet connection is needed only to load the fonts (see below).

## Where the data comes from

| What | Source | Licence |
|---|---|---|
| HSK 1–6 word lists, pinyin | [Complete HSK Vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) by Yanis Zafirópulos (drkameleon), built on [clem109/hsk-vocabulary](https://github.com/clem109/hsk-vocabulary) and [elkmovie/hsk30](https://github.com/elkmovie/hsk30) | MIT |
| English definitions | [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) (MDBG and the CC-CEDICT community) | **CC BY-SA 4.0** |
| Stroke-order graphics | [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) by Shaunak Kishore, derived from the Arphic PL KaitiM GB and Arphic PL UKai fonts | Arphic Public License |
| Character data (radicals, decomposition, etymology) | Make Me a Hanzi, derived from [Unihan](http://unicode.org/charts/unihan.html) and [CJKlib](https://github.com/cburgmer/cjklib) | LGPL v3 or later |
| Pinyin for example sentences | generated with [pypinyin](https://github.com/mozillazg/python-pinyin) and [jieba](https://github.com/fxsjy/jieba) | MIT |
| Fonts | Noto Serif SC, Noto Sans SC, Public Sans, Manrope, Playfair Display, Ma Shan Zheng | SIL Open Font License 1.1 |

The full licence texts are in the [`LICENSES`](LICENSES) folder.

### The definitions are share-alike (CC BY-SA 4.0)

The English definitions come from CC-CEDICT and may have been shortened or adapted. They are licensed under **Creative Commons Attribution-ShareAlike 4.0**. If you reuse or adapt that part of this project, you must credit CC-CEDICT and share your adapted version under the same licence. Licence text: [`LICENSES/CC-BY-SA-4.0_CC-CEDICT.txt`](LICENSES/CC-BY-SA-4.0_CC-CEDICT.txt).

### Stroke data and character data

The stroke graphics are under the Arphic Public License and the character data under the LGPL v3 or later, both as published by Make Me a Hanzi. The Unihan data carries the Unicode notice reproduced in [`LICENSES/Unihan-notice-and-LGPL-3.0_character-data.txt`](LICENSES/Unihan-notice-and-LGPL-3.0_character-data.txt). The GPL v3 text is included because the LGPL refers to it.

### Fonts

The fonts are loaded from Google Fonts when the page opens, so Google's servers see your visitor's IP address as with any web font. Each font is under the SIL Open Font License 1.1; the copyright lines are at the top of each file in `LICENSES` (`OFL_font-*.txt`).

## Lessons, translations and AI help

Lesson notes, example sentences, test questions and the Russian translations were written with the help of Claude, an AI assistant by Anthropic. They may contain mistakes. Please report anything that looks wrong.

The Russian text for every screen is stored inside the app, so the app makes no live AI calls. The built-in AI tutor ("Lao Shi") is switched off in this public version. The Translator works for dictionary words only.

## Audio

This public version does not include the short pronunciation clips that earlier versions had. Spoken Chinese uses your browser's own text-to-speech voices, if your device has a Chinese voice installed.

## Contact

Found a mistake or have an idea? Use the Feedback button in the app.
