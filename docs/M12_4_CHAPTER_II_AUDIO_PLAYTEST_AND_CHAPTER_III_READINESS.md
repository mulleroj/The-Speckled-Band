# M12.4 – Audio playtest Chapter II a audit připravenosti Chapter III

**Projekt:** The Speckled Band  
**Datum:** 2026-10-24  
**Rozsah:** ověření Chapter II a read-only audit Chapter III. Chapter III nebyla aktivována; žádná chyba nebyla opravována.

## 1. Výsledek playtestu Chapter II

**Automatizovaný browser průchod: PASS pro 53/53 napojených Audio Moment ID.** Test spustil lokální Chromium (Chrome, headless) nad projektovým Playwright fixture; fixture poskytoval skutečné bajty MP3 z pracovního stromu s MIME audio/mpeg. Prošel všech šest scén v jedné herní cestě a správně aktivoval navázané volby a úlohy. Pro každou unikátní položku klikl na ovládání přehrávání, ověřil správnou runtime URL a dokončené načtení média (`readyState >= 2`).

- Autoplay při načtení: **0** pokusů o přehrání.
- Unikátní momenty: **53/53**; přehrání resolve **54** (jedno navíc při kontrole opakovaného kliknutí), odmítnutí **0**.
- MP3 požadavky: **53/53 HTTP 200**, `audio/mpeg`; request failures **0**, neshody ID/cesty **0**.
- Opakované kliknutí na právě hrající repliku vyvolalo pause. Při přechodu na další repliku přehrávač zastavoval předchozí; při překreslení scény volá `stopSceneAudio()`.
- Testovaná větev: první Watsonova odpověď v II.1, správná odpověď v II.2, větev „Say nothing“ v II.3, správné pozorování pokeru v II.4, správný motiv v II.5 a první závěrečná otázka v II.6. Ostatní větve/retry pokrývají projektové browser testy, nikoli samostatný poslech každého audio souboru.

**Hranice ověření:** jde o automatizované spuštění reálného Chrome Media API nad MP3 bajty, nikoli o lidský poslech nebo potvrzení slyšitelného výstupu na reproduktorech. Integrované UI ovládání počítače nedokázalo otevřít loopback `127.0.0.1:4173` (`ERR_CONNECTION_TIMED_OUT`); proto se nepředstírá ruční viditelný playtest ani fyzický audio výstup. Projektové Playwright testy běžely samostatně přes vlastní fixture. Režim ztlumení v aplikaci není: zvuk se ovládá individuálně u repliky nebo na úrovni systému/prohlížeče. Text a postup zůstávají při odmítnutém přehrání dostupné (ověřeno existujícím testem odmítnutého `Audio.play()`).

Přehrávání je volitelné, spouští se kliknutím a nevytváří blokující dialog. Automatizovaný průchod běžnými volbami a úlohami, Case File a Evidence Board prošel projektovými testy, ale kombinaci „běžící replika při otevření každého panelu Evidence Board/Case File“ jsme samostatně neověřovali. Navigace renderuje novou scénu, která synchronně zastaví audio; kód zastaví přehrávání také při `pagehide`. Restart/návrat se zvukem právě běžícím nebyl samostatným browser scénářem.

## 2. Audit 53 audio událostí Chapter II

Událost je pojmenována stabilním zdrojovým blokem z `src/content/ch02.js`. Podmíněné skupiny se objeví pouze po uvedené volbě/odpovědi; přehrávání nastává až po kliknutí na tlačítko u příslušného textu. Každý řádek níže byl v automatizovaném Chromium průchodu individuálně otevřen a jeho cesta porovnána s runtime manifestem. Záznamy `AUTHOR_REVIEW_SELECTION_ONLY` zůstávají v této provenienci; browser úspěch nemění důkazní status.

| Audio Moment ID | Scéna | Událost / podmínka spuštění | Očekávaná runtime cesta | Výsledek ověření | Problém |
|---|---|---|---|---|---|
| ch02.s01.narration.s01Opening.01 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[0] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.02 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[1] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.holmes.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.helen.03 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[2] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.helen.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.04 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[3] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.holmes.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.narration.s01Opening.05 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[4] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01Opening.05.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.06 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[5] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.holmes.06.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.helen.07 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[6] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.helen.07.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.narration.s01Opening.08 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[7] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01Opening.08.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.09 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[8] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.holmes.09.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.narration.s01Opening.10 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[9] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01Opening.10.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.helen.11 | II.1 Hidden Bruises | chapterTwo.story.s01Opening[10] — Při vykreslení otevření scény. | /assets/audio/case01/ch02/story/ch02.s01.helen.11.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.01 | II.1 Hidden Bruises | chapterTwo.story.s01AfterChoice[0] — Po Watsonově volbě odpovědi Heleně. | /assets/audio/case01/ch02/story/ch02.s01.holmes.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.helen.02 | II.1 Hidden Bruises | chapterTwo.story.s01AfterChoice[1] — Po Watsonově volbě odpovědi Heleně. | /assets/audio/case01/ch02/story/ch02.s01.helen.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.holmes.03 | II.1 Hidden Bruises | chapterTwo.story.s01AfterChoice[2] — Po Watsonově volbě odpovědi Heleně. | /assets/audio/case01/ch02/story/ch02.s01.holmes.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.narration.s01AfterChoice.04 | II.1 Hidden Bruises | chapterTwo.story.s01AfterChoice[3] — Po Watsonově volbě odpovědi Heleně. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01AfterChoice.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s01.narration.s01Exit.01 | II.1 Hidden Bruises | chapterTwo.story.s01Exit[0] — Po volbě odpovědi a správné odpovědi úlohy. | /assets/audio/case01/ch02/story/ch02.s01.narration.s01Exit.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.narration.s02Opening.01 | II.2 A Difficult Puzzle | chapterTwo.story.s02Opening[0] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s02.narration.s02Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.holmes.02 | II.2 A Difficult Puzzle | chapterTwo.story.s02Opening[1] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s02.holmes.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.watson.03 | II.2 A Difficult Puzzle | chapterTwo.story.s02Opening[2] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s02.watson.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.holmes.01 | II.2 A Difficult Puzzle | chapterTwo.story.s02AfterAttempt[0] — Po zodpovězení hypotézy. | /assets/audio/case01/ch02/story/ch02.s02.holmes.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.watson.02 | II.2 A Difficult Puzzle | chapterTwo.story.s02AfterAttempt[1] — Po zodpovězení hypotézy. | /assets/audio/case01/ch02/story/ch02.s02.watson.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.holmes.03 | II.2 A Difficult Puzzle | chapterTwo.story.s02AfterAttempt[2] — Po zodpovězení hypotézy. | /assets/audio/case01/ch02/story/ch02.s02.holmes.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.narration.s02AfterAttempt.04 | II.2 A Difficult Puzzle | chapterTwo.story.s02AfterAttempt[3] — Po zodpovězení hypotézy. | /assets/audio/case01/ch02/story/ch02.s02.narration.s02AfterAttempt.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s02.holmes.05 | II.2 A Difficult Puzzle | chapterTwo.story.s02AfterAttempt[4] — Po zodpovězení hypotézy. | /assets/audio/case01/ch02/story/ch02.s02.holmes.05.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.narration.s03Opening.01 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[0] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.narration.s03Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.roylott.02 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[1] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.roylott.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.holmes.03 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[2] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.holmes.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.roylott.04 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[3] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.roylott.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.narration.s03Opening.05 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[4] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.narration.s03Opening.05.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.holmes.06 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[5] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.holmes.06.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.roylott.07 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[6] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.roylott.07.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.narration.s03Opening.08 | II.3 The Unwelcome Visitor | chapterTwo.story.s03Opening[7] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s03.narration.s03Opening.08.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.roylott.01 | II.3 The Unwelcome Visitor | chapterTwo.story.s03AfterChoice[0] — Po Watsonově volbě během Roylottovy návštěvy. | /assets/audio/case01/ch02/story/ch02.s03.roylott.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s03.narration.s03AfterChoice.02 | II.3 The Unwelcome Visitor | chapterTwo.story.s03AfterChoice[1] — Po Watsonově volbě během Roylottovy návštěvy. | /assets/audio/case01/ch02/story/ch02.s03.narration.s03AfterChoice.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.narration.s04Opening.01 | II.4 The Bent Poker | chapterTwo.story.s04Opening[0] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s04.narration.s04Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.holmes.01 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[0] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.holmes.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.holmes.02 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[1] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.holmes.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.holmes.03 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[2] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.holmes.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.watson.04 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[3] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.watson.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.holmes.05 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[4] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.holmes.05.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s04.narration.s04AfterAttempt.06 | II.4 The Bent Poker | chapterTwo.story.s04AfterAttempt[5] — Po odpovědi k pozorování pokeru. | /assets/audio/case01/ch02/story/ch02.s04.narration.s04AfterAttempt.06.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.narration.s05Opening.01 | II.5 The Price of Marriage | chapterTwo.story.s05Opening[0] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s05.narration.s05Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.holmes.02 | II.5 The Price of Marriage | chapterTwo.story.s05Opening[1] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s05.holmes.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.watson.03 | II.5 The Price of Marriage | chapterTwo.story.s05Opening[2] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s05.watson.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.holmes.04 | II.5 The Price of Marriage | chapterTwo.story.s05Opening[3] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s05.holmes.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.holmes.01 | II.5 The Price of Marriage | chapterTwo.story.s05AfterAttempt[0] — Po správné odpovědi k motivu. | /assets/audio/case01/ch02/story/ch02.s05.holmes.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.watson.02 | II.5 The Price of Marriage | chapterTwo.story.s05AfterAttempt[1] — Po správné odpovědi k motivu. | /assets/audio/case01/ch02/story/ch02.s05.watson.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s05.holmes.03 | II.5 The Price of Marriage | chapterTwo.story.s05AfterAttempt[2] — Po správné odpovědi k motivu. | /assets/audio/case01/ch02/story/ch02.s05.holmes.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s06.narration.s06Opening.01 | II.6 The Journey Begins | chapterTwo.story.s06Opening[0] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s06.narration.s06Opening.01.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s06.holmes.02 | II.6 The Journey Begins | chapterTwo.story.s06Opening[1] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s06.holmes.02.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s06.watson.03 | II.6 The Journey Begins | chapterTwo.story.s06Opening[2] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s06.watson.03.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s06.holmes.04 | II.6 The Journey Begins | chapterTwo.story.s06Opening[3] — Při vstupu do scény. | /assets/audio/case01/ch02/story/ch02.s06.holmes.04.mp3 | **PASS** – klik, cesta a načtení média | — |
| ch02.s06.narration.s06Departure.01 | II.6 The Journey Begins | chapterTwo.story.s06Departure[0] — Po volbě závěrečné otázky; při vykreslení odjezdu. | /assets/audio/case01/ch02/story/ch02.s06.narration.s06Departure.01.mp3 | **PASS** – klik, cesta a načtení média | — |

**Pokrytí:** 53/53 manifestových audio událostí ověřeno skutečným Chromium `Audio` playbackem ve zvolené průchozí větvi. Chyba 404 nebo nesoulad cesty nenastal. Přesný lidský poslech všech 53 klipů a fyzický výstup nejsou tímto testem doloženy.

## 3. Chování, text a stav hry

- **Spouštěč:** tlačítko Play/Pause u konkrétní textové repliky; při načtení scény se nic samo nepřehrává.
- **Souběh:** sdílený `activeAudio` v `src/audio/audio-player.js` zastaví starou repliku před spuštěním jiné; opakovaný klik na stejnou repliku ji pozastaví/uvolní.
- **Přechod scény:** `render()` v `src/view/ch02-view.js` volá `stopSceneAudio()` před vykreslením nového stavu. Odchod stránky zastavuje aktivní médium přes `pagehide`.
- **Chyba/ztlumení:** text je samostatně vykreslený v DOM a nečeká na zvuk. Existující test simuluje odmítnutí `play()` a ověřuje čitelnost textu. Neexistuje globální mute přepínač v UI.
- **Úlohy, důkazy a navigace:** plný průchod Chapter II, uložení postupu, volby/retry, čtyři důkazy, Case File/Evidence Board a kapitola III zakázaná jako planned jsou pokryté existujícími projektovými testy. Kombinace živého přehrávání a každé z těchto UI akcí nebyla ručně pozorována.

## 4. Regresní testy a kontroly

Spuštěno `node --test --test-concurrency=1`:

- **84 testů: 84 PASS, 0 FAIL, 0 skipped**, 105,798 ms.
- Včetně manifestu a 123 HTTP audio zdrojů, testů Chapter II (volitelné audio, zastavení při překreslení, čitelnost při odmítnutém zvuku, kompletní průchod, restart, klávesnice a mobil), Chapter III datových kontraktů, stavu planned a dalších regresí projektu.
- **7 cílených testů Chapter III** potvrdilo šest uspořádaných scene kontraktů, pět aktivit a pravidla odpovědí/skipu, shodu s uzamčeným scénářem, sedm evidence událostí, výtvarné zámky, absenci registrace/grantů v runtime a odmítnutí přímého startu kapitoly.
- Testy a výše popsaný browser průchod jsou automatizované. Žádný ruční poslech, test na produkčním hostingu ani test se skutečnými reproduktory nebyl proveden.

## 5. Skutečný stav Chapter III

**Stav v aplikaci je `planned`; hratelná scéna: 0.** `src/content/ch03.js` obsahuje přípravný obsahový kontrakt pro šest uzamčených scén v pořadí, dialogy, jednu skupinu Watson/Helen odpovědí, pět detektivních aktivit, volitelnou interakci, přesné ID a sedm návrhů evidence/grant-eventů. Dokumentace označuje scénář a evidence plan jako autorsky schválené a uzamčené obsahové kontrakty. To ale není implementace runtime.

| Oblast | Zjištěný stav |
|---|---|
| Scény | Šest scene datových kontraktů; žádná není v aktivním `sceneRegistry` ani `caseManifest.sceneIds`. |
| Navigace | `case.js` má `status: planned`, `entrySceneId: null`, `sceneIds: []`. Menu/engine nepovolují start. `main.js` připojuje pouze view Chapter I a II. |
| Dialogy a volby | Dialogy, stabilní ID a pravidla voleb jsou připravené v `ch03.js`; view je nevykresluje a reakce nejsou herními eventy. |
| Úkoly | Pět datových aktivit s odpověďmi/retry/skip kontraktem; žádné aktivní interaktivní UI ani handler. |
| Evidence | Sedm schválených záznamů/grant událostí v plánu; Chapter III není v `evidenceRegistry`, nemá runtime granty ani herní persistenci evidence. |
| Case File / Evidence Board | Nejsou zapojené záznamy Chapter III; existující UI čte aktivní registr a historii Chapter I/II. |
| Audio | 70 MP3 a datová mapování jsou připravená, ale 70 položek je označeno `SOURCE_EVENT_IDENTIFIED_CHAPTER_PLANNED`; není pro ně runtime view ani přehrávací spouštěč. |
| Testy | Sedm testů zajišťuje obsahové kontrakty a výslovně ověřuje neaktivní stav; nejde o testy hratelné kapitoly. |
| Další schválené podklady | Existují `docs/chapters/ch03/SCRIPT_DRAFT.md` (stavem označený AUTHOR APPROVED – SCRIPT LOCKED), `EVIDENCE_PLAN.md`, vizuální plán/locky. Dokumenty výslovně říkají, že jejich ID jsou kontrakty, nikoli runtime integrace. |

### Konkrétní blokátory

1. Chybí runtime registrace šesti scén, vstupní scéna a přechod z Chapter II/kapitolového menu.
2. Chybí view/render vrstva pro šest scén, vykreslení vypravěče a dialogů, větví odpovědí, všech pěti aktivit včetně chybného pokusu/opakování/skipu a závěru.
3. Chybí runtime-state/save v3 kontrakt pro scénu, volby, odpovědi a dokončení; přímé spuštění `ch03` je nyní zamítnuto.
4. Chybí důkazní registry karty Chapter III a granty přesně navázané na vyprávěné události; nutné zachovat oddělení přímého pozorování, svědectví Helen a Holmesových testů.
5. Chybí integrace Chapter III do Case File/Evidence Board bez předčasného zobrazování budoucích záznamů.
6. Chybí připojení 70 připravených audio bloků k aktivním scénám a jejich testy. Zachovat existující statusy provenience včetně 35 `AUTHOR_REVIEW_SELECTION_ONLY`; neměnit variantu ani status při implementaci.
7. Chybí hratelnostní, navigační, mobilní, přístupnostní, persistence a regresní browser testy skutečné Chapter III. Současné testy ověřují záměrnou neaktivitu.

## 6. Nejkratší bezpečný plán k aktivaci

1. **Runtime kostra:** v existující architektuře zaregistrovat ch03 scénáře a vstupní bod, napojit menu/router a zachovat zpětnou kompatibilitu save v3. Neměnit obsah uzamčeného scénáře.
2. **Scény a aktivity:** vytvořit view Chapter III pro šest existujících scene kontraktů; implementovat volby, pět úloh, retry/skip a sekvenční navigaci přes existující state/render vzory Chapter II.
3. **Evidence a Case File:** přidat sedm záznamů a granty přesně v uvedených source events; ověřit idempotenci, klasifikaci zdroje a filtrování v Case File/Evidence Board.
4. **Audio a média:** po napojení story blocků propojit přesně 70 vybraných ID přes existující runtime audio helper; neměnit provenienci ani automaticky nepřehrávat. Ověřit existenci/hash/path a každou spouštěcí podmínku.
5. **QA a aktivace:** browser průchod všech větví, audio/chyba/ztlumení, evidence, save/reload, zpět/restart, mobil/klávesnice/přístupnost a úplný regresní běh. Stav kapitoly změnit z `planned` až po dokončení těchto kontrol a samostatném schválení aktivace.

Tento report nepovoluje aktivaci Chapter III. Jde o návrh etap, ne o autorizaci implementace.

## 7. Provedené změny a omezení rozsahu

- Přidán pouze tento report: `docs/M12_4_CHAPTER_II_AUDIO_PLAYTEST_AND_CHAPTER_III_READINESS.md`.
- Nebyly změněny runtime soubory, MP3, manifesty, scénář, aplikace ani testy. Nebyla provedena generace, import, commit, push ani aktivace Chapter III.
- Existující pracovní změny ve stromu Git nebyly upravovány; před zahájením byly zaznamenány jako pre-existing WIP.