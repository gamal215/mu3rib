# مُعرِب — Arabic i'rab, offline

A rule-based i'rab (إعراب) tool for Arabic sentences. Type a sentence, get the role and the case of each word with the rule behind it. Also: practice questions, sentence transformations (for example khabar to shibh jumla), a library of disputed grammar questions (مسائل الخلاف) with the school views and the sources, a prepositions (حروف الجر) page, and a short encyclopedia of dialect forms and Quranic constructions. Everything runs on the device. No server, no network, no dependencies.

**Version 1.2.** Package `com.gamal.mu3rib`, versionCode 4.

## After cloning

The four PNG icons are stored as text in `scripts/icons.json`. Run this once before building the APK or publishing the PWA:

```
node scripts/make-icons.js
```

It writes `android/res/mipmap-xxhdpi/ic.png`, `android/res/mipmap-xxxhdpi/ic.png`, `pwa/icon-192.png` and `pwa/icon-512.png`. The app itself (`app/mu3rib.html`) and the tests need nothing extra.

## Use it

- **One file:** open `app/mu3rib.html` in any browser. It is self-contained.
- **Android:** install `mu3rib-1.2.apk` from the Releases page. It asks for no permissions, and its web view has network loading switched off. It is signed with a self-made key (CN=Mu3rib), so Android will ask you to allow installs from the source.
- **Install as a web app:** `pwa/` is the same app with a manifest and a service worker. It needs to be served over https or localhost to install. Nothing is hosted by this repo.

## The honest accuracy numbers

The parser is a hand-written rule engine with a lexicon. It is good on the plain school sentences it was built for and weak outside them. These are measured numbers. The tests are in `test/`, run with `node test/run.js test/heldout-c.js`.

**How it is scored.** Each test sentence has a hand-written gold label for 2 to 4 words (the role of the word: فاعل، مفعول به، مبتدأ، خبر، نعت، مضاف إليه، مجرور، حرف جر، حال، ...). A check is right when the role the parser prints for that word contains the gold role. *Strict* is that. *Lenient* also accepts a different name for the same thing (for example «حرف جزم» for جازم). Case endings are not scored separately.

| Set | Sentences | Checks | Version 1.1.1 | Version 1.2 | Status |
|---|---|---|---|---|---|
| A, voweled | 49 | 115 | 56.5% | 90.4% | Used to find the bugs. **Not held out.** |
| B, voweled | 61 | 151 | 49.7% | **88.7%** on the first run, 98.0% after the fixes it found | The 88.7% was the first run, before any fix from this set. After that it is not held out. |
| C, voweled | 43 | 102 | 55.9% | **98.0%** | Written after all fixes, run once. |
| C, no diacritics | 43 | 102 | 56.9% | **74.5%** | Same sentences with every diacritic removed, run once. |
| B, no diacritics | 61 | 151 | 50.3% | 72.8% | Not held out. |

The first measurement of version 1.1.1 on set A was 54.7% strict (64 of 117) and 60.7% lenient. Two gold labels in my own set pointed at the wrong word index and were corrected afterwards, which is why the table shows 115 checks. Of the 46 wrong checks in that first run, 27 had a confident wrong label and 19 were marked unknown.

**What these numbers are not.**
- The author wrote the parser and the test sentences. Both come from the same idea of "a school sentence". 98% on set C says the parser handles those sentences, not that it handles Arabic.
- The sentences are short (3 to 5 words), one clause, and fully voweled in the main sets. Long sentences, relative clauses (صلة), nested clauses, حال جملة, قصر, and rare vocabulary are not in the sets and the parser does not handle them well.
- Without diacritics the number drops to about 75%, because the parser reads case endings to tell a subject from an object or an idafa from a predicate.
- Set A and B stopped being independent as soon as they guided changes. Only the first run of B and the single run of C are clean.
- The disputed-question cards and the Quran material are not covered by any score here. They cite their sources in the app. Check a card against its source before you teach from it.

## What changed in 1.2

- The parser now guesses a word's kind from its diacritics when the word is not in the lexicon (past verb, present verb, noun with tanwin), instead of marking the rest of the sentence unknown.
- The lexicon grew (verbs, nouns, adjectives).
- Idafa after a mubtada, a fa'il or a maf'ul, agreement of the na't, fused و and ف split off, clause coordination with و and ف, a pronoun-attached noun (أخوك), a fronted jar or zarf as khabar muqaddam, ما التعجبية, لا الناهية, a verb after تاء الفاعل, and tamyiz after كم and after the numbers.
- The accuracy tab was reworded and now carries the measured numbers.

## Known failures (from the runs above)

- «مَنْ جَدَّ وَجَدَ»: جدّ is also a noun in the lexicon, so مَنْ is read as a preposition.
- «مَرَّ الوَقْتُ سَرِيعًا»: مرّ is also an adjective in the lexicon, so the verb is missed.
- «كُلُّ إِنْسَانٍ مَسْؤُولٌ»: إنسان is read as the predicate instead of the mudaf ilayh after كل.
- Many sentences without diacritics.

## Layout

```
app/mu3rib.html     the whole app in one file (the file the APK and the release carry)
pwa/                the same app with a manifest and a service worker
android/            the Android wrapper: a web view with network loading off, no permissions
scripts/            make-icons.js and icons.json (the icons, as base64)
src/                the parser and the data, as plain scripts (part2c.js and part3.js are the 1.2 parser)
test/               held-out sets and the runner; sync.js checks src/ matches what ships in app/
```

`src/*.js` are the pieces that were joined into the script of `app/mu3rib.html`. `npm test` checks that they are the same code and runs set C.

## Build the APK

Run `node scripts/make-icons.js` first. The APK is `android/` plus `app/mu3rib.html` as `assets/index.html`. With the Android SDK build tools: `aapt2 link` with `--version-code 4 --version-name 1.2`, add `classes.dex`, `zipalign`, `apksigner`.

## Licence

Apache-2.0, see `LICENSE` and `NOTICE`. The embedded Cairo typeface is under the SIL Open Font License 1.1, see `NOTICE`.

© جمال أيمن
