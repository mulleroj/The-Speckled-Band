# M14.5 — Chapter III integrace, etapa 3

**Výsledek:** Etapu 3 nelze bezpečně dokončit bez autorského rozhodnutí o prezentaci Chapter III důkazů. Chapter III zůstává `planned`; do produkční evidence ani Case File nebyla zapsána žádná změna.

## Přesný rozsah etapy 3 podle M14.1

Schválený plán vymezuje etapu jako:

- přidání přesně sedmi produkčních záznamů z `chapterThree.evidenceContracts` do registru;
- udělování přes `acquireEvidence()` až po odpovídajícím zdrojovém story bloku, s deduplikací podle evidence ID;
- filtrování Case File / Evidence Board pro aktuální Chapter III a pouze čitelnou historii Chapter I a II, včetně viditelné kapitoly, typu a zdrojové scény;
- odmítnutí grantů způsobených pouze volbou, přeskočením, hotspotem nebo audiem a úplné oddělení preview záznamů;
- cílené ověření událostí, opakování/reloadu/re-entry, budoucích důkazů, všech tří kapitol a preview izolace.

Navigace, produkční renderer a připojení scén zůstávají etapou 4. Veřejná aktivace zůstává samostatnou etapou 7.

## Výchozí audit a blokátor

Před změnami jsem ověřil pracovní strom, M14.1–M14.4, M14.2 fixture/kontrakty, Chapter III obsahové kontrakty, save-v3, Evidence Board a veřejný registr. Checkout je na větvi `feat/m06-visual-integration`, HEAD `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`. Rozsáhlý existující WIP ve zdrojích, testech, audio, preview a dokumentaci byl zachován.

`docs/M10_4_2_CH03_DATA_CONTRACT_LOCK.md` stanoví, že `EVIDENCE_PLAN.md` schvaluje přesné neutrální popisy, ale **neschvaluje samostatné názvy karet**. Stejný lock říká, že Holmesovy testy/identifikace dosud nemají odpovídající štítky v Case File a jejich schválení či změna prezentačních štítků patří do budoucího autorského rozhodnutí. Metadata `sourceClassifications` v `ch03.js` jsou výslovně jen metadata a nelze je převést na hráčské štítky bez schválení.

Současný produkční `evidenceRegistry` a `appendEvidenceCard()` vyžadují název karty a Evidence Board nabízí pouze štítky Observation, Witness testimony a Reported research. Použít popis jako nový název, změnit štítky, nebo sloučit Holmesův test do Observation by bylo neodsouhlasené autorské/prezentační rozhodnutí a mohlo by zkreslit původ důkazu. Bez něj nelze splnit současně sedm produkčních záznamů i akceptaci jejich správného typu/provenience. Samotný produkční dispatcher bez těchto registry záznamů by nebyl bezpečně použitelnou samostatnou částí; developer preview proto nebylo připojeno k `acquireEvidence()`.

M14.4 checkpoint podporuje seznam ID těchto kontraktů jako izolovanou, validovanou historii a zachovává podmínku dokončené Chapter II. M14.5 však nezměnil save-v3, žádné existující save ani pravidla dokončení II. Žádný Chapter III event se neváže na produkční save nebo Case File.

## Provedené změny

Runtime implementace etapy 3 byla zablokována výše uvedenou chybějící autorskou volbou. Bezpečně nezávislá část nebyla k dispozici: registr, dispatch i Case File musí sdílet tutéž schválenou klasifikaci a reprezentaci záznamu. Nevznikla žádná alternativní klasifikace ani náhradní runtime cesta.

Přidán je pouze tento report. Nebyly změněny scénáře, audio/manifesty, vizuály, `state.js`, `evidence.js`, Evidence Board, registr kapitol, routování ani preview. Chapter III zůstává `planned` a veřejně nedostupná. Důkazy I/II ani save-v3 nebyly změněny.

## Testy

- Cílený běh: `node --test --test-concurrency=1 tests/ch03-data-contracts.test.cjs tests/m14-2-stage1-contracts.test.cjs tests/m14-4-stage2-save.test.cjs tests/investigation-room-restore.test.cjs tests/ch03-s03.test.cjs tests/ch03-s04.test.cjs tests/ch03-s05.test.cjs tests/ch01.test.cjs tests/ch02.test.cjs` — **74/74 PASS**. Zahrnuje Chromium regrese I/II a S03–S05, restore průzkumu, save fixture/kontrakt, deduplikaci a veřejnou izolaci.
- První běh `npm test -- --test-concurrency=1`: **139/142 PASS**. Selhaly dvě loopback HTTP/Chromium kontroly s `EACCES` / `ERR_NETWORK_ACCESS_DENIED` a PowerShell author-playtest launcher s `ETIMEDOUT`.
- Opakovaný `npm test -- --test-concurrency=1` se schváleným scoped loopback přístupem: **142/142 PASS**. Zahrnuje 123 runtime audio HTTP cest, Chromium cestu I→II→developer preview S01–S06, celou Chapter I/II regresi, Chapter III preview, M14.2/M14.4 kontrakty a restore testy. První omezený běh zůstal 139/142 kvůli sandboxovým loopback chybám a timeoutu launcheru; opakování všechny tyto kontroly provedlo a prošlo.
- `git diff --check`: **PASS**. Nový report byl samostatně zkontrolován na koncové mezery: **0 řádků**.

## Změněné soubory

- `docs/M14_5_CHAPTER_III_INTEGRATION_STAGE_3_REPORT.md` — tento report.

Všechny ostatní již existující změny/WIP zůstaly nedotčeny. Nebyl vytvořen commit ani push.

## Blokátory a připravenost na etapu 4

Před pokračováním autor musí zvolit a schválit reprezentaci sedmi karet v Case File: samostatné názvy versus použití přesně uzamčeného neutrálního popisu bez dalšího názvu, a hráčské štítky, které zachovají rozlišení přímého pozorování, Heleniny výpovědi a Holmesových testů/identifikace. Tento krok nepředjímá ani nezakládá nové copy.

Jakmile bude tato volba zaznamenána, lze dokončit registry/dispatch/Case File rozsah etapy 3 a její akceptační testy. **Etapa 4 není připravena k implementaci:** vyžaduje dokončené produkční event/evidence rozhraní z etapy 3, na které naváže produkční renderer a routing. Chapter III zůstává vypnutá.
