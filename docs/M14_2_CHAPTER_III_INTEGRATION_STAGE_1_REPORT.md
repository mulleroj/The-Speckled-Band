# M14.2 — Chapter III integration, etapa 1

**Výsledek:** etapa 1 je dokončena jako testovací kontrakt a sada save-v3 fixture. Nezměnil se runtime, save-v3 implementace, Evidence Board, kapitoly ani developer preview. Chapter III zůstává `planned` a běžný režim ji nezpřístupňuje.

## Výchozí audit

- Autoritativní checkout: `C:\Users\mulle\source\The-Speckled-Band`.
- Větev `feat/m06-visual-integration`, HEAD `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`.
- Pracovní strom již obsahoval rozsáhlé změny souborů Chapter I/II, audio, Chapter III preview, testy, reporty, zálohy a assety. Zachoval jsem je; nic jsem nestagoval ani neodstraňoval.
- Přečetl jsem celý M14.1 a ověřil první řádek jeho etapové tabulky: **Testovací kontrakty a save fixture**. Povolený rozsah je připravit prázdný v3, existující I+II, dokončenou II, poškozený/částečný v3 a preview-only fixture, popsat návrh Chapter III snapshotu včetně voleb, mezifází a dokončení a zkontrolovat jej proti state engine, Chapter III datům a M13.1. Etapa výslovně neobsahuje runtime změnu.
- Aktuální migrátor přijímá jen `ch01` a `ch02`; `ch03` zůstává `planned`, chybí v scene registry a produkční navigaci. Preview drží záznamy v paměti a nemění save ani produkční evidence.
- `acquireEvidence()` kontroluje kapitolu, scénu a přesný trigger a již nyní deduplikuje. Evidence Board čerpá z produkčního registry a z validovaných uložených clue IDs. Etapa 1 tato rozhraní nemění.

## Provedené změny etapy 1

Přidal jsem `tests/fixtures/m14-2/save-v3-stage1.json` se šesti oddělenými případy:

1. prázdná obálka v3;
2. dokončená Chapter I a rozehraná Chapter II;
3. dokončená Chapter II s validní S05 challenge volbou a S06 dokončovací volbou;
4. částečná/poškozená v3 obálka;
5. developer preview se samostatnými in-memory záznamy;
6. **návrhová, pouze testovací** Chapter III resume obálka. Aktuální produkční migrátor ji záměrně nepřijímá.

Přidal jsem `tests/m14-2-stage1-contracts.test.cjs`, který kontroluje migraci existujících save fixture současným kódem, bezpečný fallback, zachování I/II, nepovýšení preview záznamů a konzistenci návrhového ch03 snapshotu s aktuálními scene/activity/choice/evidence IDs. Kontrola také ověřuje S05 phase checkpoint proti odpovídajícímu souvislému story bloku. Stávající testy dále potvrzují, že Chapter III není v produkčním registru ani routingu.

### Testovací návrh snapshotu Chapter III

Toto je **pouze budoucí testovací kontrakt**, nikoli nová save implementace. Zachovává obálku v3 a stávající snapshotová pole; navrhuje doplnit:

| Část | Návrhové pravidlo |
|---|---|
| `sceneId` | Pouze jedno z přesných šesti ID `chapterThree.sceneIds`. Návrhová fixture ukazuje rozehranou S05. |
| `choices` | Jen stabilní narativní choice-group ID a jeho známá volba. Výběry aktivit jsou odděleny do `activityState`. |
| `activityState` | Pro každou zahájenou aktivitu stav `pending`, `accepted` nebo `skipped`; `choiceId` se uloží jen pro existující volbu z dané aktivity. Neomezené chybné pokusy nejsou postupem ani skóre. |
| `resume` | `sceneId`, lokální index fáze tam, kde jej současné preview používá, a poslední dokončené `story block ID`. U S05 musí `phaseIndex` odpovídat hranici bloků definované stávajícím rendererem. |
| `clues` | Unikátní subset sedmi kontraktů; přítomnost záznamu musí odpovídat dosaženému zdrojovému eventu. V fixture S05 jsou pouze dřívější zdroje, ne S05 lash event z dosud nedokončeného průchodu. |
| `completed` | `false` do řádného dokončení S06. Výběr otázky lze měnit; výběr sám kapitolu nedokončuje. |

Pravidla pro odmítnutí/fallback fixture odpovídají současnému safe fallbacku: prázdný či neplatný envelope otevře Chapter I; platný I/II snapshot se zachová; preview-only data se nepřevedou na produkční historii ani důkazy. Budoucí `ch03` fixture není důkazem, že by nynější produkční save uměl Chapter III načíst.

## Blokátory a předpoklady pro etapu 2

- Prohlížečová komponenta `mountInvestigationRoom()` drží prozkoumané hotspoty a odpovědi uvnitř své instance; nemá export/import restore API. Některé odpovědi hotspotů v M10 prototypech jsou prostý text bez stabilních choice IDs. Etapa 1 proto je neukládá podle pole/pořadí tlačítka a návrhová fixture používá jen již stabilní content IDs a story block anchor.
- Před implementací etapy 2 je třeba rozhodnout, zda rozehraná fáze po reloadu znovu vykreslí interakci od bezpečného checkpointu (hotspot odpovědi se mohou zopakovat), nebo zda se rozšíří prototypový kontrakt o stabilní response IDs a serializovatelný stav explorace. Toto je technický kontrakt s dopadem na M10 UX prototypy; etapa 1 ho do runtime sama nerozhoduje.
- Implementace v etapě 2 vyžaduje samostatné schválení jejího rozsahu dle M14.1. M14.2 zde autorizuje pouze etapu 1.

## Změněné soubory

- `tests/fixtures/m14-2/save-v3-stage1.json` — výše uvedené testovací obálky.
- `tests/m14-2-stage1-contracts.test.cjs` — sedm kontraktových testů bez změny runtime.
- `docs/M14_2_CHAPTER_III_INTEGRATION_STAGE_1_REPORT.md` — tento report.

Žádný produkční zdroj `src/**`, save-v3, Evidence Board, manifest kapitol, scénář, audio soubor/manifest, ilustrace ani existující Chapter III preview se nezměnil.

## Ověření

- Cílené save/architektura/Chapter III datové testy: **28/28 PASS**.
- Cílený Chromium balík Chapter I/II, developer bridge a preview S01–S06: **71/71 PASS**.
- První paralelní `npm test` skončil **129/132**; dvě loopback HTTP/Chromium kontroly narazily na sandboxové `EACCES`/`ERR_NETWORK_ACCESS_DENIED` a souběžný launcher test na PowerShell timeoutu. Po scoped loopback povolení a sériovém spuštění `npm test -- --test-concurrency=1`: **132/132 PASS**, včetně všech 123 runtime MP3 HTTP cest, celé browser cesty Chapter I→II→preview III a Chapter III viewport/regresních testů.
- `git diff --check`: **PASS**; Git zobrazil pouze stávající upozornění na převod LF/CRLF u jiných, již změněných souborů. Nové soubory nejsou staged; jejich přímá kontrola trailing whitespace také prošla (**0 řádků**), protože `git diff --check` nezahrnuje untracked soubory.

Testy použily Playwright a testovací audio mocky; nešlo o fyzický poslech. Výsledky nepotvrzují produkční integraci ani veřejnou aktivaci.

## Připravenost na etapu 2

Etapa 1 je dokončena a vstupní save fixture i návrhová struktura jsou připravené pro review. Etapa 2 je **připravena k technickému schválení, ale nezačala**. Její implementace musí předem uzavřít výše uvedené rozhodnutí o checkpointu investigation-room, ponechat současný v3 save a Chapter I/II historie kompatibilní a zachovat Chapter III `planned` a nedostupnou běžné navigaci.

Bez commitu, pushnutí nebo veřejné aktivace. Existující WIP zůstává zachován.
