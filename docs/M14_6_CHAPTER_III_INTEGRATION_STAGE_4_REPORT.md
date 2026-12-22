# M14.6 — Chapter III production integration, stage 4

**Datum:** 26. 10. 2026
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`
**Větev / HEAD před prací:** `feat/m06-visual-integration` / `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`
**Výsledek:** interní produkční renderer S01–S06 je propojen s existujícím event dispatcherem, Evidence Boardem a chapter-local checkpoint-v3 API. Chapter III zůstává `planned` a běžným hráčům nepřístupná.

## Rozsah etapy 4

M14.1 etapa 4 předepisuje renderer a trasu Chapter III, přechod po dokončené Chapter II, schválené scény a ilustrace, resume uloženého postupu a regresní ověření I→II→III. Podle požadavku M14.6 je nová cesta dostupná pouze jako vývojová trasa na loopback hostu s `chapter=ch03&devProduction=ch03`; vyžaduje validní dokončenou Chapter II.

Chapter III zůstává `planned`, její veřejné `sceneIds` a `entrySceneId` jsou prázdné/null, není přidaná do veřejného `sceneRegistry` ani do běžného menu a `startChapter('ch03')` ji stále odmítá. Dokončený konec II nabízí interní trasu jen při explicitním `devProduction=ch03`. Dosavadní autorský launcher a `devPreview=ch03` zůstaly zachované.

## Implementace

- Nový `src/view/ch03-production-view.js` vykresluje schválené texty a šest schválených ilustrací. Pořadí S01–S06 vychází z `chapterThree`; zachovány jsou lokální aktivity, M10.1/M10.2/M10.3 průzkumná prostředí, jejich fázování a obnovitelný stav hotspotů.
- Sedm důkazních událostí volá existující `dispatchChapterThreeEvidence()` až po vložení konkrétního zdrojového story bloku. Hotspoty, odpovědi, opakované volby, skip a obnova nepovolávají dispatcher. Získané IDs zůstávají deduplikované přes existující `acquireEvidence()` a validaci checkpointu.
- Evidence Board používá existující katalog a zobrazuje schválené názvy, štítky, neutrální popisy, zdroj scény a read-only historii I/II. Vývojové záznamy preview se do uložené hry nepřevádějí.
- Produkční renderer používá existující `loadChapterThreeCheckpoint`, `createChapterThreeCheckpoint`, `validateChapterThreeCheckpoint` a `persistChapterThreeCheckpoint`. Ukládá fázi, volbu/aktivitu, průzkum a získaná ID do stávajícího save-v3. Obnova vykreslí dřívější story bloky bez dispatcheru; checkpoint ponechává veřejnou `activeChapterId` na II a zachovává historii I/II.
- Audio používá existující sdílený přehrávač a manifest podle textových mapování. Při změně scény se aktivní přehrávání zastaví. MP3, manifest ani Audio Moment IDs nebyly tímto milníkem změněny.
- `src/view/investigation-room.js` přijal volitelný callback pro změnu serializovaného lokálního průzkumu; výchozí chování dosavadních preview zůstává beze změny.

## Změněné soubory

- `src/main.js` — loopback a dokončení II gated route; veřejná trasa se nemění.
- `src/view/ch02-view.js` — explicitně gated interní tlačítko na dokončeném konci II; zachován existující autorský bridge.
- `src/view/ch03-production-view.js` — nový produkční renderer a jeho vazby.
- `src/view/investigation-room.js` — volitelná serializace změn hotspotového stavu.
- `tests/ch03-data-contracts.test.cjs` — kontrakty aktualizované pro soukromý, gated renderer při zachování veřejného vypnutí.
- `tests/m14-6-stage4-production.test.cjs` — nové contractové a Chromium integrační kontroly.
- `docs/M14_6_CHAPTER_III_INTEGRATION_STAGE_4_REPORT.md` — tento report.

Rozsáhlý předchozí WIP v pracovním stromu byl zachován. Nedotkl jsem se `src/engine/state.js`, schváleného scénáře, `case.js`, veřejného scene registry, audio manifestu ani MP3. Neproběhl commit ani push.

## Ověření

- Cílené M14.6 + Chapter III datové kontrakty po dokončení: **10/10 PASS**.
- Chromium produkční trasa: ověřeno pořadí všech šesti scén, sedm unikátních grantů, přesné názvy a štítky všech karet, Evidence Board s historií I/II, uložení a obnovení S03 hotspotu a přijatých aktivit S03–S05, absence nových grantů při restore, nepovýšení preview záznamů, zamítnutí vstupu bez dokončené II a návrat ke standardní veřejné hře.
- Audio kontrola v Chromium mocku: Audio Moment ID S01 zůstává při přehrání přiřazené a změna scény zastaví aktivní zvuk. Jde o automatizované ověření; fyzický poslech proveden nebyl.
- `npm test -- --test-concurrency=1`: **148/148 PASS**. Běh proběhl s loopback přístupem; zahrnul lokální HTTP MP3 odpovědi, Chromium průchod I→II→developer preview, regrese kapitol I/II, M14.2/M14.4/M14.5B, nové M14.6 testy a izolovaná M10 preview.
- `git diff --check`: **PASS**. Git pouze ohlásil obvyklé převody LF/CRLF na již existujících pozměněných souborech.

## Autorský lock, blokátory a další etapa

Scénář, stabilní ID, pořadí scén, sedm eventů, neutrální provenience a schválené páry názvů/štítků z M10.4.2/M14.5B zůstaly beze změny. Pracovní renderer nijak nepřepisuje datový lock. Chapter III nadále zůstává `planned`.

Pro zahájení etapy 5 nezůstal nový blokátor. Etapa 5 může navázat na hotový interní renderer, především restart kapitoly, finální audio regresi a scénickou přístupnost. Automatizované kontroly ani přítomnost audio souborů nenahrazují fyzický poslech a autorskou integrační QA; ty zůstávají samostatným pozdějším gate. Veřejná aktivace, commit, push ani publikace nejsou součástí tohoto výsledku.
