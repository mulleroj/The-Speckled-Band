# M14.8 — Chapter III stage 6 author integration QA

**Datum:** 26. 10. 2026

**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`
**Stav Chapter III:** `planned`; běžná navigace zůstává vypnutá.

## Rozsah etapy 6 podle M14.1

Etapa 6 je autorská integrační QA bez publikace. Zahrnuje souvislý ruční průchod běžnou herní UI, Case File a audiem; vyřešení otevřených review z M13.8; skutečný poslech, screen reader, klávesnici/dotyk, více velikostí viewportu, reload/restart, návaznost scén a provenienci evidence. Automatizovaný mock audio ani existence MP3 nemohou potvrdit poslech, čitelnost ani správný crop. Autorské schválení scénáře/UX/assetů/audia a doložené vyřešení 35 audio položek `AUTHOR_REVIEW_SELECTION_ONLY` jsou akceptačním kritériem. Etapa neaktivuje kapitolu ani ji nepublikuje.

## Stav výsledků

| Kategorie | Stav | Výsledek |
|---|---|---|
| Automatizované kontrakty, produkční Chromium a regresní testy | **AUTOMATED PASS** | Cílené: 26/26; plná sada: 153/153. |
| Audio manifest a soubory | **AUTOMATED PASS** | 70 unikátních Chapter III ID/copy/path odpovídá; všech 123 manifestových MP3 cest včetně všech 70 Chapter III odpovídá přes HTTP 200/audio-mpeg. |
| Produkční cesta, evidence a save | **AUTOMATED PASS** | S01–S06, sedm grantů a deduplikace, reload/resume S03–S05, Evidence Board, restart III a zachování I/II ověřeny dosavadními Chromium/kontraktními testy. |
| Veřejný unlock | **AUTOMATED PASS** | `ch03` je stále `planned`; běžná navigace a přímý vstup bez podmínek III odmítají. Interní route vyžaduje loopback, `devProduction=ch03` a dokončenou II. |
| Autorův skutečný poslech MP3 | **MANUAL PENDING** | Launcher a testovací cesta jsou připraveny; fyzický poslech v tomto běhu neproběhl. |
| Souvislé autorské hodnocení scénáře/ilustrací/aktivit/evidence | **MANUAL PENDING** | Je třeba vyplnit checklist a exportovat poznámky. |
| Screen reader | **MANUAL PENDING** | Připraven samostatný checklist; kontrola nebyla provedena. |
| Výslovné autorské schválení | **MANUAL PENDING** | Schválení autorkou nebylo obdrženo; automatizované testy je nenahrazují. |

## Lokální autorské prostředí

V kořeni projektu dvakrát klikněte na [open-chapter-three-production-author-qa.cmd](../open-chapter-three-production-author-qa.cmd). Nepotřebujete zadávat URL ani pracovat v terminálu. Launcher rozšířil existující `tools/start-full-game-author-playtest.ps1`; jeho původní výchozí Chapter I → II → developer-preview režim zůstává zachovaný.

V novém režimu launcher vybere Edge nebo Chrome, spustí lokální server výhradně na `127.0.0.1` s náhodným portem a otevře dvě stránky v novém, náhodně pojmenovaném profilu pod `%TEMP%`: produkční S01 a checklist. Bootstrap vloží do tohoto izolovaného profilu soubor [author-save-v3.json](../previews/m14.8-ch03-production/author-save-v3.json), tedy syntetický save-v3 s dokončenou Chapter II a ukázkovou historií I. Není to autorčina pozice. Bootstrap nepřepíše existující save na tomto originu a při přístupu mimo loopback se zastaví. Samotný produkční renderer používá skutečný runtime audio player a existující MP3; autorův prohlížeč nepřepisuje `Audio` mockem. Po zavření testovacího okna ukončete lokální server dvojklikem na existující `stop-full-game-author-playtest.cmd`. Izolovaný profil v `%TEMP%` se automaticky nemaže.

Postup k ručnímu průchodu a formulář jsou v [author-qa.html](../previews/m14.8-ch03-production/author-qa.html). Projděte S01–S06, přehrávejte zobrazené repliky skutečnými tlačítky, v průběhu zkuste reload v S03, S04 a S05, otevřete Case File a proveďte restart. Checklist rozlišuje „Not reviewed“, „Looks right“, „Needs attention“ a „Could not check“ pro každé kritérium v každé scéně. Poznámky se ukládají pouze do staženého JSON; formulář je automaticky neukládá ani nikam neposílá.

### Ruční checklist screen readeru

V checklistu označte pouze skutečně vyzkoušené body. Obsahuje ověření názvu stránky a landmarků; oznámení nadpisu při přechodu/restartu; alternativního textu ilustrace; pořadí a speakerů textu; názvů/stavů tlačítek a audio ovládání; pokynů, feedbacku, retry/skip/postupu; přístupné alternativy k hotspotům; názvů, štítků, provenience a historie karet Evidence Boardu; a oznámení stavu ukládání, audia a chyb. Do poznámek uveďte screen reader, prohlížeč, operační systém a konkrétní problém. Doporučená kombinace je NVDA s Firefox/Chrome nebo Narrator s Edge.

## Automatizovaná QA a soubory

- Nový `tests/m14-8-author-qa.test.cjs`: launcher/loopback/izolovaný profil kontrakt; Chromium bootstrap do gated produkční S01; validní syntetický v3 save; audio ovládání bez nahrazení přehrávače; fokus a sémantická struktura; bootstrap odmítá přepsat existující origin save; šestiscénový formulář, screen-reader položky a JSON export bez storage zápisu.
- Rozšířený [tests/m14-6-stage4-production.test.cjs](../tests/m14-6-stage4-production.test.cjs): 70 audio ID/text/path mapování a předchozí produkční průchod, eventy, restore a restart.
- `tests/audio-runtime.test.cjs`: všech 123 MP3 souborů hashově shodných s auditním registrem a všechny HTTP cesty vrací MP3 odpověď; tato kontrola fyzicky nepřehrává ani neposlouchá audio.
- `tests/m14-4-stage2-save.test.cjs`, `tests/m14-5b-evidence.test.cjs`, `tests/ch03-data-contracts.test.cjs`: v3 kompatibilita, S03–S05 restore, sedm grantů, názvy/štítky a veřejné vypnutí.

**Cílené:** `node --test tests/m14-8-author-qa.test.cjs tests/m14-6-stage4-production.test.cjs tests/audio-runtime.test.cjs tests/m14-5b-evidence.test.cjs tests/m14-4-stage2-save.test.cjs tests/ch03-data-contracts.test.cjs` — **26/26 PASS**. Prohlížečové testy běžely s loopback přístupem.

**Celá sada:** `npm test -- --test-concurrency=1` — **153/153 PASS**. Zahrnuje Chapters I/II, novou/uloženou cestu I → II → interní III, všechny scény, audio HTTP smoke, evidence, reload/restart, menu/unlock, klávesnici/dotyk, responzivní scénické testy a stávající M10 preview s reduced-motion kontrolou.

**Launcher:** PowerShell parser — **PASS**. Režim `-NoBrowser -ChapterThreeProduction` otevřel správnou bootstrap URL `http://127.0.0.1:<náhodný-port>/previews/m14.8-ch03-production/bootstrap.html`; tímto ověřením spuštěný server byl následně korektně zastaven. Chromium samostatně ověřilo bootstrap i obě stránky.

Plné interaktivní spuštění launcheru s Edge/Chrome nebylo v této automatizované relaci otevřeno. Double-click příkaz a detekce izolovaného profilu jsou připravené; autorka ověří samotné otevření při zahájení ruční QA. Jeho spouštění se v reportu nepovažuje za již provedený manuální test.

**Whitespace:** `git diff --check` — **PASS**; pouze existující upozornění Git na převod LF/CRLF.

## Chyby a omezení

V závěrečných automatizovaných bězích nebyla nalezena produktová chyba. Při tvorbě nového test harnessu se upravila chybná testovací očekávání o počátečním S01 checkpointu, počtu viditelných audio ovladačů, první replice a focus orderu; opravilo se také duplicitní HTML ID ve formuláři. Finální cílená i plná sada prošly. Nový harness v headless Chromium ověřuje reálné browser `Audio` API bez stubu, ale automatický běh neprokazuje slyšitelný výstup na reproduktorech/sluchátkách ani správnost hlasu.

Veškerý předchozí Git WIP zůstal zachován. Nový launcher, fixture, formulář a testy jsou pouze lokální projektové soubory; žádný audio asset/manifest, schválený scénář, save-v3 runtime API ani `case.js` nebyl touto etapou změněn. Nebyl proveden commit ani push.

## Otevřené body a blokátory etapy 7

1. **MANUAL PENDING:** autorka musí poslechnout runtime audio v kontextu scén, ověřit hlas, soulad replik, tempo a návaznost dialogů, a poznamenat přesné problémy.
2. **MANUAL PENDING:** autorka musí zkontrolovat všech šest ilustrací/cropů, aktivity, postup/save/reload/restart, sedm karet/provenienci, ovládání, návraty a konec před noční hlídkou.
3. **MANUAL PENDING:** skutečný screen-reader průchod a případné opravy.
4. **MANUAL PENDING:** vypořádat všech 35 položek `AUTHOR_REVIEW_SELECTION_ONLY` podle M12.3/M13.8 a zaznamenat jejich jednotlivý výsledek.
5. **MANUAL PENDING:** výslovné autorské finální QA schválení zatím není doloženo; automatizované výsledky toto rozhodnutí nenahrazují.

Etapa 7 je blokována do dokončení a doložení těchto review a samostatného výslovného rozhodnutí oprávněné autorky o aktivaci. Chapter III proto zůstává `planned`; tato etapa nemění veřejnou routu, deploy ani release konfiguraci.
