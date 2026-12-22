# M14.1 — Příprava produkční integrace Chapter III

**Projekt:** The Speckled Band / The Baker Street Cases
**Výchozí checkout:** `C:\Users\mulle\source\The-Speckled-Band`
**Auditovaný stav:** větev `feat/m06-visual-integration`, HEAD `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`
**Typ výstupu:** dokumentační technický plán; bez runtime implementace a aktivace

## Rozhodnutí a hranice

Chapter III má kompletní šestiscénové developer preview S01–S06, ale není součástí produkčního toku hry. Zůstává `planned`, nemá produkční scene registry ani routu, save-v3 ji odmítá a jejích sedm záznamů existuje jen v paměti preview. Bezpečná integrace může znovu použít existující obsah, audio a schválené obrazové soubory. Vyžaduje koordinované, ale oddělené rozšíření registru, validace/postupu, navigace, Case File/Evidence Board a integračních regresních testů.

Tento dokument neurčuje veřejné odemknutí ani nezměnil žádné chování. Chapter III zůstává `planned`. Save-v3, produkční důkazy, navigace, audio, vizuály a existující WIP zůstaly nedotčené. Neproběhl commit ani push.

## 1. Audit aktuální architektury

### Podklady

- M13.8 — závěrečný audit a autorský playtest Chapter III.
- M13.9 — vývojový most Chapter II → Chapter III.
- M13.10 — souvislá developer cesta Chapter I → II → preview III.
- M13.11 — lokální launcher a checklist autorského průchodu.
- M13.12 — oprava zdánlivého skoku na Chapter II S06 způsobeného obnovením existujícího save.
- Implementační smlouvy a šestiscénový plán v `docs/M13_1_CHAPTER_III_IMPLEMENTATION_PLAN.md`, scény a důkazy v `src/content/ch03.js` a reporty M13.2–M13.7.

### Produkční tok Chapter I a II

- `src/content/case.js` je manifest kapitol. Chapter I a II mají `ready`, `entrySceneId` a pořadí scén; Chapter III má `planned`, prázdné `sceneIds` a `entrySceneId: null`.
- `src/content/scene-registry.js` skládá pouze scénáře `ch01` a `ch02`. `src/main.js` mountuje jen jejich view a přijímá pouze přímé požadavky `chapter=ch01|ch02`.
- `src/engine/state.js` obsahuje save envelope `version: 3` (klíč browser storage se historicky jmenuje `baker-street-save:v2:...`). Save obsahuje `activeChapterId`, `teacherMode` a chapter-local snapshots. Migrace a serializace ukládají pouze historie `ch01`/`ch02`; `validateState`, `startChapter` a přechod scén kapitoly přijímají jen `ready` scény v registru.
- `startChapter(ch02, histories)` obnoví uložený snapshot Chapter II, pokud existuje. Přechod z I do II proto zachovává dosavadní postup; M13.12 správně změnil jen autorský launcher, aby nový playtest dostal nový origin, nikoli aby přepisoval save.
- Chapter II ukládá volbu závěrečné aktivity a `completed` až v S06 `ch02.s06.journey-begins`. Závěrečné tlačítko pokračovat se zobrazí po volbě. Menu kapitol však v současnosti odemyká všechny `ready` kapitoly bez predikátu předchozího dokončení. Pro Chapter III musí nová pravidla zpřísnit pouze vstup do III, ne stávající dostupnost I/II.

### Developer preview Chapter III

- `src/view/ch03-view.js` vykresluje všech šest scén, aktivity a zdrojové eventy; `ch02-view.js` dynamicky mountuje S01 do modalu pouze na loopback hostu s `devPreview=ch03` a dokončenou Chapter II.
- Preview záznamy jsou vlastní `Set`/lokální hodnoty view, přenášené mezi scénami v paměti. Nevolají produkční `acquireEvidence`, neukládají se a při reloadu mizí. Preview modal zachovává podkladový stav Chapter II.
- `src/content/ch03.js` definuje šest stabilních scene ID, pět aktivit, sedm eventových kontraktů důkazů a mapování na 70 Audio Moment ID. Aktivity a choice IDs jsou smlouvy, které integrace musí zachovat.
- Developer reset preview (S01) maže pouze běhovou preview relaci. Není ekvivalentem produkčního restartu kapitoly a nesmí se stát produkčním mechanismem evidence.

### Důkazy, Case File a Evidence Board

- `src/content/evidence.js` je produkční katalog. Záznamy mají unikátní ID, `chapterId`, zdrojovou scénu, typ a `revealWhen`.
- `acquireEvidence(state, id, trigger)` přijímá pouze důkaz aktuální kapitoly, její zdrojové scény a přesného triggeru; existující ID deduplikuje. Validace snapshotu následně odstraňuje neznámé důkazy i důkazy z nedosažené scény.
- `src/view/evidence-board.js` zobrazuje aktuální chapter records a při Chapter II i historii Chapter I. Filtruje důkazy podle dosažené scény. Case File deník v `ch02-view.js` má navíc vlastní Chapter I recap/history a Chapter II sekci.
- Chapter III katalog musí převést sedm schválených kontraktů na produkční záznamy, nikoli připojit preview `li`/DOM záznamy. Grant nastane po příslušném schváleném zdrojovém bloku, nikdy kvůli volbě, hotspotu, skóre, přeskočení aktivity nebo poslechu. Důkaz zůstává chapter-local a idempotentní.

### Audio a vizuální assety

- `assets/audio/case01/audio-runtime-manifest.json` používá `items`; audit manifestu nalezl 70 jedinečných položek Chapter III. Všech 70 zapsaných `audioPath` MP3 cest existuje lokálně. `src/audio/audio-player.js` a `attachAudioControl()` jsou sdíleným klikacím přehrávačem; text zůstává dostupný a přehrávač umí zastavit předchozí klip.
- M13.8 ověřil 70 audio mapování, ale automatizované přehrávání používalo mock `Audio`. Fyzický poslech neproběhl; 35 výběrů je v M12.3 vedeno jako `AUTHOR_REVIEW_SELECTION_ONLY`. Dostupnost souboru není poslechové ani autorské schválení.
- Všechny schválené PNG scén S01–S06 z `chapterThree.sceneArt` jsou v checkoutu; stejně tak oddělené location/interior mastery pro S03, S04 a S05. Zachovat jejich rozlišení a přesné cesty/locks. Soubory `__draft.png` ani jiná neuzamčená varianta nejsou kandidátem na runtime.
- Integrace má používat současné assety a manifest beze změny. Chybějící/odmítnuté audio nesmí blokovat čtení ani scénický postup. Tento audit nekontroloval fyzický poslech ani produkční HTTP server.

## 2. Návrh postupu a save-v3

### Kapitolový snapshot

Při budoucí autorizované implementaci přidejte chapter-local snapshot `ch03` do stejného envelope v3, nikoli nový paralelní storage klíč nebo samostatný preview save. Snapshot má používat stabilní hodnoty již existujícího obsahu:

- `sceneId`: aktuální S01–S06 ID.
- `choices`: schválená S02 response choice a záznamy pěti aktivit (výběr/skip/revise dle stávajících stabilních IDs); ukládat jen definované hodnoty.
- `activityState` nebo malý chapter-local postupový objekt pro dílčí fáze S03–S05, pokud samotné `sceneId` a volby nestačí obnovit správnou fázi vyšetřovacího rendereru.
- `clues`: pouze produkční evidence IDs získaná přes zdrojové eventy; unikátní a omezená na dosažené scény.
- `completed`: false do řádného ukončení S06 po validní závěrečné volbě nebo povoleném skipu. Dokončení neotvírá Chapter IV.

Snapshot musí mít stejnou chapter-local validaci jako stávající kapitoly: odmítnout neznámou scénu/volbu/aktivitu, scénu za nejvzdálenějším oprávněným postupem, neznámé či příliš časné evidence IDs a falešné `completed`. Výsledný `sceneId` při resume musí odpovídat uložené rozehrané scéně; obnovení nepřehraje předchozí scény a znovu negrantuje důkazy.

### Důkazy a deduplikace

1. Přidejte sedm přesných položek z `chapterThree.evidenceContracts` do produkční `evidenceRegistry`, zachovejte ID, klasifikaci, popis, source scene a event ID.
2. Pro každý `after-story-event` proveďte grant až po vykreslení odpovídajícího zdrojového bloku a při znovuvstupu/re-renderu použijte existující idempotentní `acquireEvidence()`.
3. Při validaci držte `clues` unikátní a filtrujte podle zdrojové scény dosažené v chapter snapshotu. Evidence získaná před reloadem zůstává dostupná právě jednou; opakovaný event ani restart/re-entry karty neduplikuje.
4. Odlišujte preview data strukturou i životním cyklem. Developer preview nesmí volat produkční `persistGame()`/`acquireEvidence()`. Po produkční aktivaci testy musí potvrdit nulovou kontaminaci produkčního snapshotu preview relací.
5. Case File/Evidence Board v Chapter III zobrazí aktuální Chapter III karty a historické Chapter I a II záznamy pouze pro čtení, s viditelnou kapitolou, typem zdroje a zdrojovou scénou. Žádná z nich se nesmí sloučit nebo přeoznačit na pozorování Chapter III.

### Kompatibilita migrace

- Zachovejte číslo `version: 3` jen tehdy, pokud envelope a pravidla přidávají kompatibilní volitelné `chapters.ch03` snapshoty. Starý v3 se dvěma kapitolami musí beze změny načíst a znovu uložit; nevyžadujte migraci ani reset stávajících her.
- Rozšiřte migrátor s výslovným allowlistem `ch01`, `ch02`, `ch03` pro chapter history. Neznámé kapitoly/záznamy zůstávají zahozitelné; neuznaný ch03 snapshot se bezpečně zahodí a hra nabídne oprávněný vstupní bod, aniž by se změnil platný stav I/II.
- Při chybějícím/neplatném `activeChapterId` zvolte bezpečný existující validní snapshot nebo Chapter I podle současné fallback politiky. Nikdy neodvozujte dokončení III pouze z pozdějšího scene ID.
- Pokud implementace potřebuje změnit envelope, povinná pole nebo reinterpretovat existující snapshoty, změňte save version a připravte samostatnou migrační specifikaci a fixture testy před runtime změnou. M14.1 samo schema nemění.

### Bezpečný restart Chapter III

Znovu použijte chapter-local vzor restartu z `ch02-view.js`: potvrzovací dialog jasně sdělí, že restart vymaže postup a nově získané Chapter III záznamy. Po potvrzení vytvořte čistý `ch03` entry snapshot na S01, odstraňte pouze `histories.ch03`, zachovejte historie I/II, Teacher Mode a Case File records předchozích kapitol; uložte jednou a fokus vraťte na nadpis scény. Zrušení dialogu nesmí změnit save. Restart nikdy nemaže ani znovu nezapisuje I/II důkazy.

## 3. Produkční cesta mezi kapitolami

| Původ → cíl | Požadované chování |
|---|---|
| I → II | Zachovat dnešní `Continue to Chapter II`, `startChapter('ch02', histories)` a stávající obnovu Chapter II. Žádná změna pořadí nebo klíče scény podle příchozího chapter parametru. |
| II → III | Na dokončeném S06 zobrazit produkční `Continue to Chapter III →` až po potvrzené dokončovací volbě. Zachovat existující checkpoint II a všechna jeho evidence. Uložit II, směrovat na III, validovat odemčení podle dokončeného II snapshotu a spustit nebo obnovit S01–S06. Vývojové modal tlačítko zůstane výhradně loopback/query gated, dokud se vědomě neodstraní jako developer-only UI. |
| III resume | `main.js` rozpozná `chapter=ch03` pouze pokud `ch03` je nakonfigurováno jako ready a Chapter II v save je completed. `startChapter('ch03', histories)` obnoví platný snapshot. Neplatný/neoprávněný deep-link přesměruje k poslední oprávněné kapitole bez poškození save. |
| III → seznam / dřívější kapitola | Stávající volba kapitol zachová své chování pro I/II. Chapter III se v menu zpřístupní pouze na základě existujícího unlock pravidla (předchozí Chapter II completed), ne samotným nastavením `status: ready`. Přechod ukládá aktuální checkpoint a zastaví audio. |
| III dokončení | S06 uzavře Chapter III a uloží její `completed`; zobrazí Case File a možnost návratu k odemčeným kapitolám. Nepřidá Chapter IV a nepřeskočí budoucí kapitolu. |

Minimální produkční změny budou potřeba v manifestu (`case.js`: definice S01–S06 a ready status až při samostatně schválené aktivaci), registry obsahu (`scene-registry.js`), state engine (`state.js`), router/mounter (`main.js`), Chapter II konci a obou kapitolových menu, Chapter III produkčním view a Case File. Žádné stávající I/II mechanismy se nenahrazují; nové podmínky se mají přidat jen pro vstup do III.

## 4. Malé implementační etapy

Etapy 1–5 připravují nebo provádějí kontrolovatelné integrační změny. Žádná z nich sama o sobě není povolením veřejné aktivace, publikace, commitu ani push. Etapy 6–7 jsou oddělené release brány.

| Etapa | Změny (budoucí allowlist) | Rizika a mitigace | Testy | Akceptační kritéria |
|---|---|---|---|---|
| **1. Testovací kontrakty a save fixture** | Připravit samostatné fixture v3: prázdný save, validní I+II save, dokončené II, poškozené/částečné v3 a preview-only záznamy. Specifikovat validní ch03 snapshot, choices, dílčí fáze a completion. Bez runtime změny. | Riziko, že nejasný state kontrakt povede k nevratné migraci nebo přeskočení obsahu. Zmrazit přesné scene/activity IDs z `ch03.js`; nezasahovat do approved copy. | Review tabulky polí proti `state.js`, ch03 content a M13.1. Ověřit mapu snapshot fields a jeden zdroj pravdy pro pořadí. | Každá aktivita a event má jednoznačný uložitelný stav; definovány invalid/fallback stavy; Chapter I/II fixture odpovídají v3 bez ztráty. |
| **2. Save-v3 a chapter-local validace** | Po explicitním scope approval upravit `state.js` pro volitelné `ch03` histories, validaci dosažitelné scény, choices/phases, `completed`, allowlist IDs a bezpečné resume; nerozbíjet stávající obálku v3. | Příliš volná validace může odemknout pozdější scény; příliš přísná může vymazat validní rozehrané save. Validovat scénu i průběžné S03–S05 fáze a zachovat staré snapshots byte/fieldově ve smyslu hodnot. | Round-trip starý v3 I/II; save/load v každé scéně a dílčí fázi III; invalid ID/future clue/completed injection; reload, storage unavailable a corrupted JSON. | Stará v3 se dvěma kapitolami se dál otevírá; Chapter III resume vrací přesnou oprávněnou scénu a stav aktivity/evidencí; invalidní hodnoty neodemykají postup; žádný preview state se neukládá. |
| **3. Produkční evidence a Case File** | Přidat sedm registry records; propojit produkční Chapter III event dispatch s `acquireEvidence`; rozšířit filtr Case File/Evidence Board pro historii I→II→III a Chapter III provenance. | Dvojitý grant při re-render/reload; špatná klasifikace testimony vs observation; UI může historii zaměnit za aktuální chapter. Grantovat jen po event source; `Set`/unikátní ID a chapter štítky; preview renderer oddělit. | Každý zdrojový event udělí přesně jednu kartu; event opakovaný, reload a re-entry neduplikuje; volba/skip/hotspot/audio bez vlastního grant; neautorizovaná future clue odfiltrována; všechny tři kapitoly v Case File. | Sedm a pouze sedm Chapter III IDs odpovídá M13 kontraktům; správná source scene/type; zachovány I/II záznamy a spojení; preview records nikdy neprojdou do Evidence Board. |
| **4. Produkční route a odemykání** | Připojit S01–S06 do registru, přidat skutečný `mountChapterThree`, směrování z `main.js`, produkční konec Chapter II a gated menu v I/II/III. Připojit approved scene art přes manifest/data, ne duplicitní preview paths. | Přímý URL by mohl obejít Chapter II completion; menu může omylem zpřístupnit kapitolu pouze kvůli `ready`; query param může zmizet nebo obnovit starý postup neočekávaně. Centralizovat unlock predikát III a zachovat query-preserving navigaci. | Journey s novým save I→II→III; direct-link před dokončením II odmítnut; completed II odemyká III; již rozehraná III se obnoví; reload, návrat do I/II, zachování `devPreview` jen v lokálním bridge. | Chapter III startuje po Chapter II, nikoli dříve; I→II funguje stejně jako nyní; III scénář postupuje S01–S06 a neukazuje noční kapitolu/IV; všechny checkpointy přežijí reload. |
| **5. Restart, audio, a11y a regrese** | Přidat bezpečný restart Chapter III; navázat sdílený audio player na 70 manifest ID; použít schválené PNG/mastery; doplnit integr. testy přístupnosti, touch a playback fallback. Žádný nový asset. | Restart může smazat historii všech kapitol; chybné mapování ID může spustit cizí clip; media failure nesmí blokovat děj. Mazat jen `chapters.ch03`, kontrolovat manifest ID/path, udržet text/controls dostupné. | Potvrdit/zrušit restart; resume a důkazy po něm; 70 audio map/path a simulované odmítnutí/error; reálný HTTP MP3 smoke; keyboard/touch, focus, reduced motion a dostupnost alternativního seznamu. | Restart ch03 zachová I/II; všechna audio tlačítka jsou volitelná a při chybě příběh pokračuje; schválené assety se načtou; scénář zůstává ovladatelný klávesnicí i dotykem; I/II regrese green. |
| **6. Autorská integrační QA — bez publikace** | Ruční souvislý playtest přes běžnou UI, Case File a audio; vyřešit otevřená review M13.8 a zaznamenat výsledek v odděleném reportu. | Automatizovaný mock audio ani souborová existence neprokazují poslech, čitelnost či správný crop. Zaznamenat jen skutečně odzkoušené podmínky; neměnit text/lock bez samostatného schválení. | Skutečný poslech, screen reader, klávesnice/dotyk, více velikostí viewportu, reload/restart, návaznost a provenance evidence. | Autor potvrdí scénář/UX/assets/audio; 35 `AUTHOR_REVIEW_SELECTION_ONLY` položek mají samostatný doložitelný stav. Nevyřešené review blokuje ready/release. |
| **7. Samostatná aktivace / release gate** | Teprve po integraci, QA reportu a výslovném rozhodnutí oprávněného autora změnit `ch03` na `ready` a release konfiguraci. Commit, push, deploy jsou jednotlivé samostatné autority. | Předčasný veřejný unlock nebo nasazení nedokončeného díla. Udržet tento plán bez release; při aktivaci přesně vypsat soubory a prostředí ke schválení. | Finální celý browser journey, migrace v3, regresní I/II, produkční HTTP asset check a výsledný deployment smoke jen pokud je zvlášť autorizován. | Bez explicitního autorova schválení aktivace zůstává `planned`. M14.1 nic nepublikuje a žádnou kapitolu nezapíná. |

## 5. Akceptační plán pro budoucí integrační QA

- **Nová hra:** čerstvý save startuje v Chapter I; Chapter III není předčasně volitelná ani přístupná deep-linkem. Po běžném dokončení I a II je přechod do III přes S01.
- **Pokračování uložené hry:** původní v3 save I/II se načte bez ztráty postupu. Rozehrané III se obnoví na přesně uložené scéně/fázi, se stejnými volbami a existujícími jedinečnými kartami.
- **Restart kapitoly:** potvrzení restartuje pouze III na S01 a odstraní jen její lokální volby/postup/karty; historie I/II zůstává. Zrušení neprovede žádný zápis.
- **Přechody:** Chapter I → II zachová dnešní workflow. Nedokončená II nepovolí III; dokončená II ji odemkne. S01→S06 následuje stabilní pořadí. S06 žádným způsobem nespouští noční hlídku/Chapter IV.
- **Důkazy:** ověřit 3 granty v S03, 2 v S04, 2 v S05, přesné zdrojové momenty, typ a scene provenance. Reload, opakovaný render/event či návrat do scény neduplikuje. Odpověď, skip, hotspot a poslech samy kartu nevytvoří. Preview records se nikdy neobjeví v produkčním Case File.
- **Audio:** existujících 70 momentů používá přesné manifest ID a MP3 paths. Odmítnutí autoplay/problém s chybějícím souborem ponechá text, ovládání postupu i další scény funkční; fyzický poslech se eviduje zvlášť.
- **Klávesnice a dotyk:** každá volba, aktivita, Case File, návrat i restart má sémantický ovládací prvek; fokus je viditelný a po přechodu/restartu smysluplně vrácen; interaktivní plocha je použitelná na touch; respektovat reduced motion.
- **Regrese Chapter I/II:** nové scene IDs, registry a validátory nesmí změnit jejich order, completion, saved choices/clues, resume, Case File/Evidence Board, navigaci ani audio-stop chování. Ověřit stávající I/II testovací sadu i plnou cestu v jedné čisté a jedné dříve uložené session.

## 6. Evidence a omezení auditu

Přímo zkontrolován aktuální zdrojový checkout, reporty M13.8–M13.12, M13.1, case manifest, scene registry, state engine, router, Chapter I/II views, evidence registry/board, Chapter III content/view a runtime audio manifest. Metadata kontrola zjistila 70/70 jedinečných Chapter III manifest položek a existujících lokálních MP3 cest. Cesty šesti schválených scénických PNG a tří oddělených location mastery souborů jsou přítomné.

Nespouštěly se testy ani browser/HTTP QA; toto je statický read-only audit. Nebyl ověřen fyzický poslech ani produkční hosting. Git working tree obsahoval rozsáhlé necommitované a untracked WIP před tímto dokumentem; všechny soubory kromě tohoto nového reportu zůstaly nedotčené. OneDrive uvedený jako aktuální app CWD není git checkout; autoritativní projektový checkout podle zadání je `C:\Users\mulle\source\The-Speckled-Band`.

## 7. Závěr

Bezpečná cesta vede přes chapter-local rozšíření existujícího save-v3, přesnou produkční evidenci založenou na sedmi zdrojových eventech, explicitní unlock Chapter III po dokončení Chapter II, renderer napojený na současný manifest a ověřený Case File. Zachování I/II histories je výchozí podmínkou. Preview zůstává dočasné a izolované, dokud nebude hotová integrační QA a samostatně schválena aktivace.

**Stav po M14.1:** plán připraven; implementace nezačala; Chapter III zůstává `planned`; žádná veřejná aktivace, save/evidence změna, scénář, audio ani vizuál nebyl změněn.
