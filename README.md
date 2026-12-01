# مُعرِب — Arabic i'rab, offline

A rule-based i'rab (إعراب) tool for Arabic sentences. Type a sentence, get the role and the case of each word with the rule behind it. Also: practice questions, sentence transformations (for example khabar to shibh jumla), a library of disputed grammar questions (مسائل الخلاف) with the school views and the sources, a prepositions (حروف الجر) page, and a short encyclopedia of dialect forms and Quranic constructions. Everything runs on the device. No server, no network, no dependencies.

**Version 1.5.** Package `com.gamal.mu3rib`, versionCode 7. The parser and the accuracy numbers are the same as 1.3.

## After cloning

The four PNG icons are stored as text in `scripts/icons.json`. Run this once before building the APK or publishing the PWA:

```
node scripts/make-icons.js
```

It writes `android/res/mipmap-xxhdpi/ic.png`, `android/res/mipmap-xxxhdpi/ic.png`, `pwa/icon-192.png` and `pwa/icon-512.png`. The app itself (`app/mu3rib.html`) and the tests need nothing extra.

## Use it

- **One file:** open `app/mu3rib.html` in any browser. It is self-contained.
- **Android:** install `mu3rib-1.5.apk` from the Releases page. It asks for no permissions, and its web view has network loading switched off. It is signed with a self-made key (CN=Mu3rib), so Android will ask you to allow installs from the source.
- **Install as a web app:** `pwa/` is the same app with a manifest and a service worker. It needs to be served over https or localhost to install. Nothing is hosted by this repo.

## The honest accuracy numbers

The parser is a hand-written rule engine with a lexicon. It is good on the plain school sentences it was built for and weak outside them. These are measured numbers. The tests are in `test/`, run with `node test/run.js test/heldout-e.js`.

**How it is scored.** Each test sentence has a hand-written gold label for 2 to 4 words (the role of the word: فاعل، مفعول به، مبتدأ، خبر، نعت، مضاف إليه، مجرور، حرف جر، حال، ...). A check is right when the role the parser prints for that word contains the gold role. *Strict* is that. *Lenient* also accepts a different name for the same thing (for example «حرف جزم» for جازم). Case endings are not scored separately.

| Set | Sentences | Checks | 1.1.1 | 1.2 | 1.3 | Status |
|---|---|---|---|---|---|---|
| **E, voweled** | 60 | 118 | not run | 83.1% | **91.5%** | Fresh. Written after the 1.3 changes were finished and before any run on it. Run once on the final engine. |
| **E, no diacritics** | 60 | 118 | not run | 61.9% | **66.9%** | Same sentences with every diacritic removed. Run once. |
| D, voweled | 55 | 112 | not run | 81.3% | 95.5% | Used to find the 1.3 bugs. **Not held out.** |
| C, voweled | 43 | 102 | 55.9% | 98.0% | 98.0% | Held out for 1.2. Now seen, so no longer held out. |
| C, no diacritics | 43 | 102 | 56.9% | 74.5% | 74.5% | Same. |
| B, voweled | 61 | 151 | 49.7% | 98.0% | 98.0% | Guided 1.2 changes. Not held out. |
| B, no diacritics | 61 | 151 | 50.3% | 72.8% | 74.8% | Not held out. |
| A, voweled | 49 | 115 | 56.5% | 90.4% | 90.4% | Not held out. |

The 1.3 headline numbers are the two E rows: **91.5% with diacritics, 66.9% without**. They are lower than the C numbers because E has more kinds of sentence (passive, exception with إلا, conditional, relative clause, attached prepositions, absolute object, object of reason). Set D started at 81.3% on the 1.2 parser (after fixing 10 wrong gold keys I had written, before touching the parser) and reached 96.4% before the lexicon grew. Set C and B did not move, so the 1.3 changes did not break the 1.2 behaviour on them.

The first measurement of version 1.1.1 on set A was 54.7% strict (64 of 117) and 60.7% lenient. Two gold labels in my own set pointed at the wrong word index and were corrected afterwards, which is why the table shows 115 checks. Of the 46 wrong checks in that first run, 27 had a confident wrong label and 19 were marked unknown.

**What these numbers are not.**
- The author wrote the parser and the test sentences. Both come from the same idea of "a school sentence". The 98% on set C and the 91.5% on set E say the parser handles those sentences, not that it handles Arabic.
- The sentences are short (3 to 5 words), one clause, and fully voweled in the main sets. Long sentences, relative clauses (صلة), nested clauses, حال جملة, قصر, and rare vocabulary are not in the sets and the parser does not handle them well.
- Without diacritics the number drops to about 67% on the fresh set (74.5% on C), because the parser reads case endings to tell a subject from an object or an idafa from a predicate.
- Sets A, B, C and D guided changes at some point, so only the two E rows are clean for 1.3.
- Some gold keys in E are open to argument (for example the role names for «ما زال» and «لكنّ»). They were not changed after the run.
- The disputed-question cards and the Quran material are not covered by any score here. They cite their sources in the app. Check a card against its source before you teach from it.

## What changed in 1.5
- Two more disagreement cards now carry what was read in the source: the five ways of reading "la hawla wa la quwwata" (Ibn Hisham, Awdah al-Masalik, the chapter on la that works like inna), and the active participle with a past meaning (the same book, chapter on the participle's work, including al-Kisa'i's use of the verse about the dog and the reply of the majority).
- The accuracy numbers did not change.
- Still **not** re-read: inna mukhaffafa, ma al-hijaziyya, laysa, ghayr, kam, the noun after a conditional particle, kafa billah, al-hamdu lillah, and the ten hard words. They stay as in 1.3.

## What changed in 1.4
- Only one disagreement card changed: the one on what puts the present verb in the subjunctive after fa', waw, hatta and lam al-juhud. It now carries what the Basra school, the Kufa school and al-Jarmi say, read in al-Insaf fi Masa'il al-Khilaf (issues 75, 76, 82, 83). The accuracy numbers above did not change.
- The other ten cards that were only partly documented (issues on inna mukhaffafa, ma al-hijaziyya, laysa, ghayr, kam, la hawla, the noun after a conditional particle, the active participle with a past meaning, kafa billah, al-hamdu lillah) and the ten hard words were **not** re-read in this version. They stay as they were in 1.3.

## What changed in 1.3

- Passive verbs: the noun after a verb with the passive vowel pattern is نائب فاعل (فُتِحَ البابُ، يُكْرَمُ المجتهدُ).
- الاستثناء بإلا: the noun after إلا is مستثنى (or فاعل in the negative, incomplete form); ما + verb is ما النافية.
- Attached ب، ل، ك are split from the noun (بالقلم، لطلبِ، للمدرسة) and read as a preposition plus مجرور.
- A second verb in the answer of إذا / لما / لو is read as a new verb, not as an object.
- A verb right after الذي / التي is read as the relative clause (صلة).
- After a verb and its subject, an indefinite accusative noun is classified: مفعول مطلق (same root as the verb), مفعول لأجله (a reason such as خوفًا، احترامًا), تمييز (a short list), حال (a derived adjective or participle), else مفعول به.
- Coordination: a fused و before a noun with a case ending is split (وعمرو).
- Lexicon: about 60 more verbs, 140 more nouns and 70 more adjectives (school and daily life).
- The disputed-question cards were not changed in this version.

## What changed in 1.2

- The parser now guesses a word's kind from its diacritics when the word is not in the lexicon (past verb, present verb, noun with tanwin), instead of marking the rest of the sentence unknown.
- The lexicon grew (verbs, nouns, adjectives).
- Idafa after a mubtada, a fa'il or a maf'ul, agreement of the na't, fused و and ف split off, clause coordination with و and ف, a pronoun-attached noun (أخوك), a fronted jar or zarf as khabar muqaddam, ما التعجبية, لا الناهية, a verb after تاء الفاعل, and tamyiz after كم and after the numbers.
- The accuracy tab was reworded and now carries the measured numbers.

## Known failures (from the runs above)

- «مَنْ جَدَّ وَجَدَ»: جدّ is also a noun in the lexicon, so مَنْ is read as a preposition.
- «مَرَّ الوَقْتُ سَرِيعًا»: مرّ is also an adjective in the lexicon, so the verb is missed.
- «كُلُّ إِنْسَانٍ مَسْؤُولٌ»: إنسان is read as the predicate instead of the mudaf ilayh after كل.
- From the fresh set E (voweled): «إِذَا طَلَعَ الفَجْرُ اسْتَيْقَظَ النَّاسُ» (the subject of a verb the lexicon does not know is marked unknown), «مَا زَالَ العِلْمُ نَافِعًا» (read as a kana-sister with a different role name than the gold key), «لَكِنَّ الرِّحْلَةَ طَوِيلَةٌ» (read as a plain mubtada), «اشْتَرَيْتُ ثَلَاثَةَ كُتُبٍ» (the idafa after a number word is missed), «فَرِحَ الفَلَّاحُ فَرَحًا شَدِيدًا» (the absolute object is read as a conjunct), «اشْتَرَتْ أُمِّي خُبْزًا وَلَبَنًا» (أمي is not understood), «كِتَابُ مُدِيرِ المَدْرَسَةِ قَدِيمٌ» and «هَطَلَ المَطَرُ غَزِيرًا» (an adjective after a noun is read as na't instead of khabar or hal).
- Many sentences without diacritics (66.9% on set E).

## Layout

```
app/mu3rib.html     the whole app in one file (the file the APK and the release carry)
pwa/                the same app with a manifest and a service worker
android/            the Android wrapper: a web view with network loading off, no permissions
scripts/            make-icons.js and icons.json (the icons, as base64)
src/                the parser and the data, as plain scripts (part2c.js and part3.js hold most of the parser)
test/               held-out sets and the runner; sync.js checks src/ matches what ships in app/
```

`src/*.js` are the pieces that were joined into the script of `app/mu3rib.html`. `npm test` checks that they are the same code and runs set C.

## Build the APK

Run `node scripts/make-icons.js` first. The APK is `android/` plus `app/mu3rib.html` as `assets/index.html`. With the Android SDK build tools: `aapt2 link` with `--version-code 4 --version-name 1.2`, add `classes.dex`, `zipalign`, `apksigner`.

## Licence

Apache-2.0, see `LICENSE` and `NOTICE`. The embedded Cairo typeface is under the SIL Open Font License 1.1, see `NOTICE`.

© جمال أيمن
