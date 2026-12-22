# M13.12 — Chapter I → Chapter II scene order

## Diagnostika a příčina

Po dokončení Chapter I se přechod provádí přes existující parametr `chapter=ch02`; `src/main.js` načte save-v3 a zavolá `startChapter('ch02', histories)`, pokud aktivní kapitolou dosud není Chapter II. `startChapter` v `src/engine/state.js` záměrně obnoví uložený snapshot dané kapitoly, pokud existuje. `src/view/ch02-view.js` následně validuje a vykreslí jeho `sceneId`. Save-v3 tedy může obsahovat poslední Chapter II scénu S06, přestože autorka právě přešla z Chapter I.

Chapter I nepředává své `sceneId` do Chapter II; ID scén jsou kapitolová. Parametry URL ani pořadí v historii prohlížeče scénu samy nemění. `devPreview=ch03` se zachovává při navigaci a podmínkou S01 bridge zůstává loopback host plus tento parametr.

Příčinou autorského zobrazení Scene 6/6 byla předchozí uložená historie Chapter II na stejném browser originu, který používal pevný port 4173 v M13.11. `startChapter` obnovil dříve dosažené `ch02.s06.journey-begins`. To je správné chování pro existující uložený postup, ale matoucí při očekávání nové cesty od začátku. M13.10 Chromium test spouštěl nový izolovaný browser context bez uloženého Chapter II snapshotu; ověřil titulek “The Hidden Bruises”, ale nereprodukoval existující save na autorčině profilu. Proto chybu nezachytil.

## Oprava

Nebylo nutné měnit router, `startChapter`, schéma save-v3 ani Evidence Board. Nucené přepsání uložené kapitoly by odstranilo dosavadní postup, který se má obnovovat.

Autorský launcher nyní při každém novém spuštění vybere nový volný loopback port a URL začíná `?chapter=ch01&devPreview=ch03`. Jiné číslo portu znamená nový origin úložiště prohlížeče: nová autorská cesta proto začíná v Chapter I a po jejím dokončení Chapter II S01/6, zatímco starý save na předchozím originu zůstává beze změny. Přechod na existující origin s uloženou Chapter II nadále obnoví uloženou scénu. Save-v3 se nemigruje ani nemaže. Opětovné spuštění nejprve bezpečně zastaví předchozí launcherem spravovaný server. Identitu procesu hlídá PID, cesta serverového skriptu a čas startu procesu; cizí proces zůstává nedotčen.

Chapter I→II si ponechává `devPreview=ch03`; vstup do S01 preview nadále zastaví aktivní Chapter II audio. Kapitola III zůstává `planned` a není v běžné navigaci aktivována.

## Regresní pokrytí

Automatizovaný Chromium průchod používající URL vrácenou skutečným Windows launcherem vloží dokončený Chapter II S06 save do druhého, staršího loopback originu. Poté v tomtéž Chromium kontextu ověří, že launcher otevřel jiný port bez převzetí starého save, že starý save zůstal přesně zachován, a že nová cesta projde Chapter I → Chapter II Scene 1/6 → scény 2/6 až 6/6 → Chapter III S01–S06. Test ověřuje vykreslený titulek i přesný počáteční narativ Chapter II, sedm záznamů Chapter I, `devPreview=ch03`, zastavení audia Chapter II před bridge a absenci Chapter III zápisu do produkčního save.

Samostatné Chapter II Chromium testy ověřují obnovení rozehrané scény po reloadu, obnovení dokončené S06 a zachování důkazů. S01 vstupní scénická identita a první narativ jsou nyní kontrolovány v souvislém průchodu; dříve se ověřoval zejména titulek kapitoly a počáteční badge, a navíc testovací context neobsahoval předchozí historii.

## Výsledky

- Cílené testy launcherového průchodu a Chapter II resume: **10/10 PASS**.
- Plná projektová sada `npm test`: **125/125 PASS**.
- Runtime audio manifest a HTTP cesty: **123/123 souborů MP3 nalezeno a dostupných**.
- `git diff --check`: **PASS** (zbývají pouze existující upozornění Git na převod LF/CRLF u dříve změněných souborů).
- Audio události v browserových testech používají simulovaný `Audio`; fyzický poslech nebyl součástí tohoto ověření.

## Změněné soubory

- `tools/start-full-game-author-playtest.ps1` — nový volný loopback port pro čistý autorský origin a zavření předchozího spravovaného serveru.
- `tools/stop-full-game-author-playtest.ps1` — bezpečné ověření cílového procesu přes zaznamenaný čas startu místo pomalého dotazu CIM.
- `tests/ch01-ch03-journey.test.cjs` — reprodukce starého save na jiném originu, kontrola neporušeného původního save, skutečného titulu/obsahu S01 Chapter II, všech šesti scén a úplné trasy k S06.
- `docs/M13_11_FULL_GAME_AUTHOR_PLAYTEST.md` — aktualizace návodu s chováním originu pro nový běh.
- `docs/M13_12_CHAPTER_I_TO_II_SCENE_ORDER_FIX.md` — tento report.

## Postup autorského ověření

1. Dvojklikněte na `open-full-game-author-playtest.cmd`. Otevře se nový soukromý loopback origin v Chapter I; staré uložené hry se nemění.
2. Dokončete Chapter I a zvolte **Continue to Chapter II →**. Ověřte označení **Chapter II · Scene 1/6** a první scénický text “The fire had burned low. Miss Stoner sat very still.”
3. Pokračujte přes Chapter II až po **Scene 6/6**; pak použijte **Continue to Chapter III S01 · Developer preview**.
4. Předchozí postup uložený na dřívějším originu zůstává dostupný, když se do hry otevře původní server/origin. Nové spuštění launcheru zakládá nový playtest origin.

## Omezení a další postup

Veřejná navigace, scény a obsah nebyly změněny. Nový port řeší čistý autorský „nový průchod“ bez zásahu do původní historie; není to pokyn ke smazání dřívějšího Chapter II save. Pokud by se mělo Chapter II vždy restartovat při každém návratu z Chapter I bez ohledu na existující postup, šlo by o jinou produktovou politiku a přepsání či archivaci kapitoly; tato změna nebyla provedena.

Předchozí pracovní strom obsahoval rozsáhlé WIP; všechny ostatní změny byly zachovány. Bez commitu a pushnutí.
