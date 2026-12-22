# M14.4 — Save-v3 a checkpoint Chapter III

**Rozsah:** M14.1 etapa 2 — volitelné `chapters.ch03` ve stávající save-v3 obálce a chapter-local validace dosažitelného stavu.
**Stav Chapter III:** `planned`; není připojena do veřejné navigace ani produkčního registru.

## Výsledek

Přidal jsem chapter-local kontrakt checkpointu a izolované čtecí/zapisovací API nad existujícím save-v3. Datový tvar obálky ani její verze se nemění. Zápis Chapter III je povolen pouze tehdy, když validovaná historie Chapter II potvrzuje její dokončení. Checkpoint se ukládá pod `chapters.ch03`; `activeChapterId` se tím nemění. Běžný `loadGame()` dál vrací aktivní kapitolu I/II a `startChapter('ch03')` dál vrací `null`.

Tento krok dodává a testuje save kontrakt, nikoli veřejný renderer/caller pro Chapter III. Developer preview zůstává izolované, dále nepíše save-v3 ani produkční evidenci. Produkční načtení checkpointu z view, evidence/Case File a navigace náleží pozdějším etapám M14.1.

## Uložený stav

`chapters.ch03` používá stávající v3 chapter snapshot pole a přidává:

- `sceneId` a `resume: { sceneId, phaseIndex, lastCompletedStoryBlockId, explorationState }`;
- `choices` pouze pro známou skupinu odpovědi S02;
- `activityState` s povolenými ID aktivit, stavem `pending` / `accepted` / `skipped` a pouze známou volbou;
- `clues` pouze ze sedmi kontraktů Chapter III a pouze po zdrojovém eventu;
- `completed`, které projde jen v S06 s platně dokončenou nebo přeskočenou závěrečnou aktivitou.

`explorationState` navazuje na M14.3 v1 (`exploredIds`, `responses` s `interactionId` a `choiceId`). Validátor filtruje neznámé hotspoty/odpovědi, S05 hotspoty budoucích fází, duplicitní clues a důkazy z budoucích bloků. Obnova je čistá validace dat; nevolá view callback, `acquireEvidence`, skórování ani příběhový event.

Exporty v `src/engine/state.js`:

- `createChapterThreeCheckpoint()` — čistý S01 checkpoint;
- `validateChapterThreeCheckpoint(value)` — čistý chapter-local validátor/normalizátor;
- `persistChapterThreeCheckpoint(storage, value)` — idempotentně uloží jen validní checkpoint, pokud je Chapter II dokončená;
- `loadChapterThreeCheckpoint(storage)` — načte a validuje uložený checkpoint bez zápisu.

`migrateSave()` přijme jen validní volitelnou historii ch03 za validní dokončenou II. Pokud envelope uvádí ch03 jako aktivní, běžný runtime zůstane na bezpečné dokončené II; ch03 není spuštěno. Při serializaci se nejprve uloží aktuální historie veřejné kapitoly a potom se zachová validní ch03 historie, pokud dokončená II stále platí. Poškozený/chybně dosažitelný ch03 snapshot se zahodí bez změny zachovaných I/II hodnot.

## Změněné soubory

- `src/engine/state.js` — validace, migrace, serializace a izolované checkpoint API.
- `tests/m14-4-stage2-save.test.cjs` — kontraktové kontroly všech S01–S06 checkpointů, S03–S05 průzkumu, reloadu v Chromium, validace, deduplikace a izolace veřejného stavu.
- `tests/m14-2-stage1-contracts.test.cjs` — M14.2 návrhový fixture nyní ověřuje přijmutí platné volitelné historie při zachování veřejného vypnutí III.
- `tests/fixtures/m14-2/save-v3-stage1.json` — doplněno správné dokončovací choice ID II a vzorový M14.3 S05 restore payload; fixture zůstává testovací.
- `tests/ch03-data-contracts.test.cjs` — kontrakt nově povoluje chapter-local save podporu a dál hlídá chybějící veřejný registry, route a důkazní napojení.
- `docs/M14_4_CHAPTER_III_SAVE_CHECKPOINT_REPORT.md` — tento report.

Nezměnil jsem produkční Evidence Board/registry, scénář, audio manifest/soubory, vizuály, `case.js`, `scene-registry.js`, `main.js` ani view preview. Ostatní již existující WIP ve stromu zůstává zachován.

## Testy

- Cílené M14.2/M14.4 a Chapter III datové kontrakty včetně Chromium reloadu, všech fází S02–S05, platného dokončení a poškozeného storage: **20/20 PASS**.
- `git diff --check`: **PASS**; Git pouze ohlásil standardní převod LF/CRLF na již pozměněných pracovních souborech.
- První úplný `npm test -- --test-concurrency=1` bez loopback oprávnění: **138/142 PASS**. Dvě HTTP/Chromium kontroly skončily sandboxovým `EACCES` / `ERR_NETWORK_ACCESS_DENIED`; jedna kontrola obsahovala zastaralý předpoklad, že `state.js` nesmí znát Chapter III; PowerShell launcher vypršel. Zastaralý test byl upraven tak, aby kontroloval aktuální hranici etapy 2.
- Opakování celé sady se schváleným jednorázovým loopback oprávněním na finálním stromu: **142/142 PASS**; zahrnuje HTTP MP3 cesty, Chromium průchod I → II → developer preview a regresní kontroly scén.

Automatizované Chromium kontroly používají izolované browser contexty a fixture data; nebylo provedeno skutečné autorské hraní ani zápis do autorova běžného browser originu.

## Hranice a další etapa

Chapter III zůstává `planned` a běžnému hráči nepřístupná. M14.4 neimplementuje reset UI (etapa 5), nepropojuje checkpoint s view, nepřidává produkční evidence ani navigaci. Další etapa může pokračovat po úspěšném plném regresním běhu; před integrací evidence je nutné zachovat oddělení preview a produkčních grantů.

Bez commitu a pushnutí.
