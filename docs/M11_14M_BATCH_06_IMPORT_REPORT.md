# M11.14M – Batch 06: Autorizovaný import a ověřená záloha

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-23  
**Větev:** feat/m06-visual-integration  
**Stav:** IMPORT PASS; BACKUP VERIFIED = PASS

## Předimportní kontrola

- Původní výběrový a potvrzovací JSON byly porovnány s pracovním manifestem a kanonickou frontou.
- 20 unikátních Audio Moment ID, 20 Flow ID, 3× karta 1, 17× karta 2, bez nevybraného momentu.
- Všech 20 ID bylo v 123 položkové frontě a v archivu před importem nepokryto.
- Každý zdroj existoval, SHA-256 odpovídal manifestu a FULL_DECODE_QA pro všech 20 mělo stav PASS.
- Cílové názvy vycházejí z názvů v kanonické frontě; konflikty cílových cest nebyly nalezeny.
- Předimportní snapshot je v artifacts/M11_14M_RESTORE_POINT_20261023/. Importní oprávnění je samostatně zaznamenáno v novém Batch 06 archivu.

## Import

- Importováno přesně **20 MP3** kopírováním do artifacts/audio-sprint-20261020/M11_14M_BATCH_06/.
- **20/20** cílových souborů má SHA-256 shodný se zdrojem i pracovním manifestem. Všechny zachovaly MPEG Layer III a FULL_DECODE_QA PASS z M11.14L.
- Originály v Downloads i pracovní zdrojové MP3 zůstaly zachovány. Žádná existující MP3 nebyla přepsána.
- Každý záznam uchovává moment, původní sekvenci, zdroj/cíl, Flow ID, Generation ID, vybranou kartu, SHA-256 a technický stav v BATCH_06_IMPORT_REGISTER.json.
- Autorčino potvrzení karty je evidováno odděleně od Generation ID. Karta zůstává AUTHOR-ATTESTED; není tvrzen samostatný kryptografický důkaz mapování karta na Generation ID.
- Kanonická evidence byla aktualizována pouze u 20 nových položek. Výrobní fronta a původní výběrové JSON nebyly změněny.

## Přesný seznam importu

| Sekvence | Audio Moment ID | Vybraná karta | Flow ID | Generation ID | SHA-256 | Cílový soubor |
|---:|---|---|---|---|---|---|
| 77 | ch02.s06.narration.s06Departure.01 | SELECTED_FLOW_OUTPUT_2 | dnOzrNYCyE0P7sovR3Ms | FPMHiH62AWeXhnVeTsoR | 858ea19adbbae683791e3e7511a30146e3ce83d4d7178634a3f6a69ebc9b7ded | ch02.s06.narration.s06Departure.01.mp3 |
| 78 | ch03.s01.narration.arrival | SELECTED_FLOW_OUTPUT_2 | FZ3oMrIm5acXFBeFovsS | eQ70vCXcwdM04IMVjFDU | 25586cf0f81f08ee8c78fe03c1fff59cb8376ec2d870c8dc276e2ce63b03c161 | ch03.s01.narration.arrival.mp3 |
| 79 | ch03.s01.narration.house | SELECTED_FLOW_OUTPUT_2 | FH184FFkECUCVnfrqD29 | VzjI9V0AbX0x1JjGlFxA | a488edea66f5e1b9305551cfcd97b2f1c274a5db7bb0f82b9c0bd1c001aa4ac5 | ch03.s01.narration.house.mp3 |
| 80 | ch03.s01.narration.path | SELECTED_FLOW_OUTPUT_2 | lhuetL4Cp90uBxRfz7QC | OD4ZsIUFOcjmF3WLnXmG | a05192f9db2f73a17a41767306853ec6a40bc3df5e01aecd46b75570d92ac7af | ch03.s01.narration.path.mp3 |
| 81 | ch03.s02.narration.meet | SELECTED_FLOW_OUTPUT_2 | vVNL8RS0BY5FJvu4Ljwa | irLKsg6D4FLecDTsHyTT | 65de9421ea118bcecde49c74ba50d49041f4542b47ed8a1d67a3a39fb0701024 | ch03.s02.narration.meet.mp3 |
| 82 | ch03.s02.narration.exterior | SELECTED_FLOW_OUTPUT_2 | uGnS3SjzdryTCXZ6jK4t | tbCV6HKxaZipsu4bMHm0 | 59790c27b03a1c5269001fd05bf332dc78b3083e49a7f81fe13ae14719ed9f3a | ch03.s02.narration.exterior.mp3 |
| 83 | ch03.s03.narration.windows | SELECTED_FLOW_OUTPUT_1 | YHoUe5Ji3Q6jxyqXCYVT | GMVhUPnhyiF501AL2ay1 | 6ba3ece594aa39d8a6b06328cf54729b024c652bb19e9ae40bdf212b1b40df8f | ch03.s03.narration.windows.mp3 |
| 85 | ch03.s03.narration.entry | SELECTED_FLOW_OUTPUT_2 | WVXs59aLdMn6LLKXTTb2 | DBDO8gwColx2emp04utw | 6350a527dde66d5dd11a7a23568b8ce8c3b1db54f7789eeb6ca3840fbe8f546d | ch03.s03.narration.entry.mp3 |
| 86 | ch03.s04.narration.room | SELECTED_FLOW_OUTPUT_2 | VrbGgTfg0Db2Nhm4Biqz | gWjIhoSqJUoPahnibAdn | 2dd23aa8b7afb5adfab9215c57a903a2414093708edfc1172a83b3993500150d | ch03.s04.narration.room.mp3 |
| 87 | ch03.s04.narration.rope-test | SELECTED_FLOW_OUTPUT_2 | 5g9Y6fIpkUiDqEzMmYFg | fhAQab9Er8kLlYlTU1vP | 8d75087bf061a21ce3839f2f0db349e8a6454dd02aa0a335e560b86e3781a58e | ch03.s04.narration.rope-test.mp3 |
| 88 | ch03.s04.narration.question | SELECTED_FLOW_OUTPUT_2 | 8OFtSgTzBRxoG4r9AGyB | fxRrbJHnuutYXBfNX2AY | 6c8846638ad044793dcd2e1cfa721873312f2e9cfd4e59233a5a4d42a5518999 | ch03.s04.narration.question.mp3 |
| 89 | ch03.s05.narration.enter | SELECTED_FLOW_OUTPUT_2 | OeZxDdv5epUROuqNpz1i | O1jioReIKYu58Lnnpi49 | d6ba67e53573a32e7d5a64f93df0d6b0d6acba755b6ef1592ac14349fca25d2a | ch03.s05.narration.enter.mp3 |
| 90 | ch03.s05.narration.milk | SELECTED_FLOW_OUTPUT_1 | iAKHtr2OH4TSTHedf4bd | 1Rpdjq9fzDc1RvxqXQ2N | f4039920d820fd37926121121708b6ecb1fed95e45ac557626483c42befdb9b9 | ch03.s05.narration.milk.mp3 |
| 91 | ch03.s05.narration.chair | SELECTED_FLOW_OUTPUT_2 | imYvsXF28klEfR7WK0Nb | BK3G94VYweoJmWCDWeGf | 1d3ea4e1bfe5f0e124160a91d219fd3167cc85e2dd19424bdc6a7ce66c17f9dc | ch03.s05.narration.chair.mp3 |
| 92 | ch03.s05.narration.chair-limit | SELECTED_FLOW_OUTPUT_1 | TA01heItQRLGwCYc1zxl | LhcUPoKlpHWNYzqOiqwP | 5fdf413d2ca7b321d6943ddba4af7e64814d31976490d89ab3627a80997489b2 | ch03.s05.narration.chair-limit.mp3 |
| 93 | ch03.s05.narration.lash | SELECTED_FLOW_OUTPUT_2 | QqeGqsVIjsrIMiwtiS8v | NOHJsxs42MjzxpZzMDP3 | adbca35e67400f8827cedab990e44c52495fe4ae2961baf9d95cc8940ccbaaf8 | ch03.s05.narration.lash.mp3 |
| 94 | ch03.s06.narration.lawn | SELECTED_FLOW_OUTPUT_2 | faYeGRAa7yr1cc7w0Nen | o27GH4JS4f53KelvHj1L | 3778ee87300633ea83e50e73ff3840d9769e23730189a44e65027e653fd6f4d1 | ch03.s06.narration.lawn.mp3 |
| 95 | ch03.s06.narration.crown | SELECTED_FLOW_OUTPUT_2 | 6CJYxXiDt22Nh8pfNR4A | ZFPIbjTUk6Q254ShGP1z | bfefd602b473020f32895cd5a29410782cee59a4482eb174b0d7fabf43cc60d2 | ch03.s06.narration.crown.mp3 |
| 101 | ch03.s02.helen.realizes | SELECTED_FLOW_OUTPUT_2 | JFm7b3FScDyZCIXsWJQ5 | 9pfvyQL8XmpXcBNkZTmW | ec14326ce3d63c3c74e8444c778842b25e6d33cc4721865263981880aa53cc86 | ch03.s02.helen.realizes.mp3 |
| 102 | ch03.s02.choice-group.helen-response.listen.helen-reply | SELECTED_FLOW_OUTPUT_2 | qxyIva77s9MsPTHTwB6K | ey20SXcGLB4tAdgV8k3j | ca69b3d3ec2f4f500977060ef674d0533d69d7de277eb5cf488f84ac729103f2 | ch03.s02.choice-group.helen-response.listen.helen-reply.mp3 |

## Pokrytí po importu

- Skutečný obsah archivu: **151 MP3**.
- Kanonická fronta: **123 unikátních Audio Moment ID**.
- Pokryto: **108/123**; zbývá **15**.

Zbývajících 15 momentů:

- ch03.s02.choice-group.helen-response.stay-near.helen-reply
- ch03.s02.helen.repairs
- ch03.s03.helen.map
- ch03.s03.helen.corridor
- ch03.s04.helen.rope-belief
- ch03.s04.helen.ventilator-date
- ch03.s05.helen.safe-report
- ch03.s05.helen.safe-memory
- ch03.s05.helen.cat-in-safe
- ch03.s05.helen.animals
- ch03.s06.helen.agrees
- ch03.s06.helen.crown
- ch03.s06.helen.window-visible
- ch03.s06.helen.move
- ch03.s06.helen.ask-cause

## Záloha

- Umístění: C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261023-Batch06.
- Manifest: BACKUP_MANIFEST.json v kořeni zálohy.
- Obsah zálohy: **171 souborů**, z toho **151 MP3**; fyzicky 172 souborů včetně vlastního manifestu.
- Nezávislé závěrečné SHA-256 ověření: **171/171 PASS**, shoda **171/171**.
- Celková velikost zálohovaného obsahu: 19517685 bajtů.
- Záloha je na stejném fyzickém disku C: jako zdroj a nechrání před jeho poruchou. Doporučena druhá kopie na jiném úložišti. Žádný upload nebyl proveden.

## Zachování projektu a omezení

- Záloha M11.12G zůstala v C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261022; M11.13G zůstala v C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261022-Batch05. Obě složky existují; manifest M11.13G uvádí PASS.
- Veškeré dřívější WIP zůstalo zachováno. Pracovalo se na větvi feat/m06-visual-integration.
- Nebyla spuštěna nová generace, nebyly čerpány kredity, nebylo mazáno původní audio a nedošlo ke commitu ani pushi.
- Automatická kontrola nejprve vyžádala přímé potvrzení autorizace v chatu; po něm import pokračoval. První transakční běh se zastavil při zápisu dosud neexistujících stavových polí JSON a vlastní změny vrátil ze snapshotu. Opravený běh import dokončil.
- Další produkční dávka nebyla zahájena.
