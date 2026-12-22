# M14.5B — Chapter III: registrace schválených důkazů

**Datum:** 25. 10. 2026
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`
**Větev / výchozí HEAD:** `feat/m06-visual-integration` / `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`
**Výsledek:** etapa 3 dokončena na úrovni registru, grantového rozhraní a Evidence Boardu. Chapter III zůstává `planned` a není přístupná v běžné navigaci.

## Autorské schválení

Autorka dne 25. 10. 2026 schválila následujících sedm zobrazovaných názvů a hráčských štítků. Přesná kapitalizace, apostrofy a znak `&` jsou zachovány.

| Evidence ID | Schválený název (EN) | Schválený štítek (EN) |
|---|---|---|
| `bedroom-windows` | The Lawn-Facing Windows | Observation |
| `room-order-report` | Helen's Room Order | Testimony |
| `julia-room-shutters` | The Shutter Test | Holmes's Test |
| `julia-room-bell-rope` | The Bell Rope | Observation & Test |
| `julia-room-ventilator` | The Small Ventilator | Observation & Identification |
| `roylott-room-milk-saucer` | The Saucer of Milk | Observation |
| `roylott-room-looped-lash` | The Looped Lash | Observation |

Rozhodnutí bylo zapsáno jako následný, výslovně omezený dodatek do autorského datového locku [M10_4_2_CH03_DATA_CONTRACT_LOCK.md](M10_4_2_CH03_DATA_CONTRACT_LOCK.md). [M14_5A_CHAPTER_III_EVIDENCE_AUTHOR_REVIEW.md](M14_5A_CHAPTER_III_EVIDENCE_AUTHOR_REVIEW.md) nyní zaznamenává následné schválení a ponechává původní návrhy i formulář revize zachované. Souhlas se týká pouze zobrazovaných názvů a štítků.

## Implementace a důkazní kontrakty

- Sedm karet je registrováno v `src/content/evidence.js` jako přesně sedm záznamů `ch03`. Každý záznam má samostatné `title` a `playerLabel`; původní ID, kapitola, scéna, neutrální popis, `sourceClassifications`, `restrictions` a `revealWhen` odpovídají `chapterThree.evidenceContracts`.
- Produkční rozhraní `dispatchChapterThreeEvidence(state, eventId)` je v `src/engine/ch03-evidence.js`. Přijímá pouze známou událost typu `after-story-event`, správné ID zámku a odpovídající zdrojovou scénu. Přes `acquireEvidence()` je získání idempotentní. Odpovědi, skipy, hotspoty ani audio nemají samostatné grantové cesty.
- Vývojový `src/view/ch03-view.js` dispatcher neimportuje ani nepoužívá; jeho dočasné preview záznamy tak zůstávají oddělené od produkčních dat.
- `src/view/evidence-board.js` vykresluje schválený štítek jako štítek karty, filtruje Chapter III podle dosažené scény a při aktivním Chapter III zahrne historické záznamy I a II. Původ karty uvádí kapitolu a scénu. Dřívější kapitoly nejsou měněny.
- `validateContent()` nyní kontroluje zdrojové scény i pro katalogové záznamy plánované kapitoly proti jejímu obsahovému kontraktu. Tato kontrola nepřidává Chapter III do veřejného manifestu.

Zvláštní sémantické limity zůstaly zachovány: shutter test nevylučuje jiné přístupové cesty; lano nepřebírá Heleninu domněnku jako fakt; ventilátor nezahrnuje Helenino datování; miska neurčuje uživatele ani účel; smyčka nevysvětluje účel biče. Event ID a podmínky `after-story-event` zůstaly přesně dle M13 kontraktů, vždy po příslušném zdrojovém bloku.

## Uložený postup a izolace

M14.4 checkpoint a save-v3 nebyly změněny. Obnovení checkpointu nepřivolává dispatcher; checkpointová normalizace zachovává jen důkazy odpovídající dosaženému story bloku. Produkční event API vyžaduje stav v přesné zdrojové scéně, deduplikuje opakovanou událost a nezasahuje do ukládání. Chapter I a II zůstávají `ready` se stejnými scénami a save kontrakty.

Chapter III nadále zůstává `planned`: její `entrySceneId` i veřejný `sceneIds` jsou prázdné/null, scény nejsou v `sceneRegistry`, `main.js` nemá veřejnou trasu a `startChapter('ch03')` je odmítne. Dispatcher je produkční grantové rozhraní pro renderer etapy 4; tento milník ho nezapojuje do preview ani nevytváří veřejnou aktivaci.

## Změněné soubory

- `docs/M10_4_2_CH03_DATA_CONTRACT_LOCK.md` — výslovný autorský dodatek včetně data, původu rozhodnutí a hranice souhlasu.
- `docs/M14_5A_CHAPTER_III_EVIDENCE_AUTHOR_REVIEW.md` — dohledatelný záznam následného schválení; původní návrhy zachovány.
- `src/content/evidence.js` — sedm schválených záznamů s oddělenými zobrazovacími atributy a zachovanými kontrakty.
- `src/engine/ch03-evidence.js` — samostatný přesný event dispatcher pro produkční renderer.
- `src/view/evidence-board.js` — štítky karet a Chapter III filtr/historie pro Evidence Board.
- `src/engine/state.js` — validace katalogových zdrojových scén plánované kapitoly.
- `tests/ch03-data-contracts.test.cjs` — nové očekávání pro sedm registrovaných záznamů a zachovanou veřejnou izolaci.
- `tests/m14-5b-evidence.test.cjs` — schválené dvojice, zachování kontraktů, dispatch/deduplikace a Chromium board kontrola.
- `docs/M14_5B_CHAPTER_III_EVIDENCE_REGISTRATION_REPORT.md` — tento report.

Ostatní existující WIP zůstal nedotčen. Nebyl vytvořen commit ani push.

## Ověření

- Cílené testy M14.5B, M14.2, M14.4 a Chapter III kontraktů: **23/23 PASS**.
- `npm test -- --test-concurrency=1`: **145/145 PASS**, včetně Chromium regresí Chapter I/II, save-v3 restore, izolovaného Chapter III preview, lokální HTTP audio kontrol, existující I→II→developer-preview cesty a nového Evidence Boardu. První omezený běh bez loopback přístupu selhal v několika síťově závislých kontrolách; opakovaný běh přes schválený lokální testovací postup prošel celý.
- `git diff --check`: **PASS**.

## Blokátory a etapa 4

Nový autorský blokátor nezůstal. Etapa 3 dodala registr, přesné grantové rozhraní a Evidence Board filtr/provenienci. Etapa 4 může navázat vytvořením produkčního Chapter III rendereru a voláním dispatcheru po vykreslení uzamčeného story bloku. Do té doby není produkční cesta do Chapter III dostupná. Není zde povolení k veřejné aktivaci, commitu, pushi ani publikaci.
