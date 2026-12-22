# M11.14L — Batch 06: FULL_DECODE_QA a příprava importu

**Datum:** 2026-10-23 (Europe/Prague)  
**Větev:** `feat/m06-visual-integration`  
**Stav:** FULL_DECODE_QA PASS 20/20; import připraven, ale neautorizován ani proveden

## FFmpeg: původ, ověření a použití

V systému, PATH ani projektových nástrojích nebyl dostupný FFmpeg/ffprobe. Windows download stránka projektu FFmpeg uvádí Gyan.dev jako zdroj Windows buildů. Použil jsem release essentials ZIP `ffmpeg-9.0.2-essentials_build.zip` z tohoto odkazu. Publikovaný SHA-256 v souboru `.sha256` i lokálně vypočtený SHA-256 archivu souhlasí:

- SHA-256: `60f467265b1e312373dbcd92200c2618a74850f98d3d078e94296bb3fa2047ba`
- Verze: `ffmpeg version 9.0.2-essentials_build-www.gyan.dev`
- Oficiální rozcestník: [ffmpeg.org/download.html](https://ffmpeg.org/download.html)
- Windows buildy a informace o checksumu: [Gyan.dev FFmpeg builds](https://www.gyan.dev/ffmpeg/builds/)
- Publikovaný kontrolní součet: [ffmpeg-9.0.2-essentials_build.zip.sha256](https://www.gyan.dev/ffmpeg/builds/packages/ffmpeg-9.0.2-essentials_build.zip.sha256)

Archiv byl stažen do nové dočasné složky v projektu, hash byl ověřen před rozbalením a spuštěním. FFmpeg běžel přímo z dočasné složky; nebyla provedena instalace ani změna PATH. Po dokončení QA bude dočasná složka odstraněna.

Pro každý soubor byl spuštěn úplný decode průchod s `-v error -xerror -i <file> -f null -`. U všech 20 vstupů FFmpeg dočetl soubor, vrátil kód `0` a nevydal chybu. Proto je souhrnné `FULL_DECODE_QA = PASS`.

## Kontrola výběru a identity

Pracovní manifest byl porovnán s původním výběrovým JSON a potvrzovacím JSON. Starší export bez přípony `(1)` a novější potvrzovací export `(1)` se shodují s výběrem ve všech 20 položkách: 20 unikátních momentů/Flow ID, 3× karta 1, 17× karta 2, bez nevybraného momentu. Žádná nesrovnalost nebyla nalezena.

Generation ID a session ID jsou technicky doloženy metadaty stažení a odpovídají výrobnímu záznamu příslušného Flow; text repliky také odpovídá. Výběr karty pro každý Flow je evidován jako **AUTHOR-ATTESTED SELECTED CARD** podle autorčina potvrzení. Potvrzení není samo o sobě kryptografickým přiřazením souboru ke kartě a pro většinu Flow neexistuje přímý záznam UI, který by na kartě zobrazil Generation ID. Tuto hranici manifest zachovává; Generation ID nebylo odvozeno z pořadí API ani souborů. Flow 77 má navíc předchozí pilotní důkaz pro kartu 1 a aktuálně vybraný druhý Generation ID.

Každý pracovní soubor má SHA-256 shodný s původním souborem v Downloads a prošel MPEG Layer III strukturální kontrolou. Duplikát stažení Flow 77 má stejný Generation ID a hash; převzata je jedna kopie. Originály v Downloads zůstaly zachovány.

## Výsledek

| Kontrola | Výsledek |
|---|---:|
| Jedinečné vybrané Audio Moment ID | 20/20 |
| Generation ID/session/Flow/text shoda | 20/20 |
| Autorkou potvrzený výběr karty | 20/20 |
| MPEG Layer III strukturální kontrola | 20/20 PASS |
| SHA-256 zdroj/pracovní kopie | 20/20 shoda |
| Úplné dekódování FFmpeg, exit 0 bez chyb | **20/20 PASS** |
| Nesrovnalosti ve výběru | 0 |
| Import do kanonického archivu | Neproveden |
| Import autorizován | Ne |

## Přesný seznam pro budoucí import

Následující soubory jsou připraveny v `artifacts/audio-batch-06-recovery-20261022/selected-mp3/`. Tento seznam je přípravný; sám o sobě nepovoluje import.
| Queue | Audio Moment ID | Výběr autorky | Generation ID | Pracovní MP3 pro budoucí import | SHA-256 | FFmpeg exit | Chyby |
|---:|---|---|---|---|---|---:|---|
| 77 | `ch02.s06.narration.s06Departure.01` | SELECTED_FLOW_OUTPUT_2 | `FPMHiH62AWeXhnVeTsoR` | `SEQ077_ch02.s06.narration.s06Departure.01_GEN_FPMHiH62AWeXhnVeTsoR.mp3` | `858ea19adbbae683791e3e7511a30146e3ce83d4d7178634a3f6a69ebc9b7ded` | 0 | Žádné |
| 78 | `ch03.s01.narration.arrival` | SELECTED_FLOW_OUTPUT_2 | `eQ70vCXcwdM04IMVjFDU` | `SEQ078_ch03.s01.narration.arrival_GEN_eQ70vCXcwdM04IMVjFDU.mp3` | `25586cf0f81f08ee8c78fe03c1fff59cb8376ec2d870c8dc276e2ce63b03c161` | 0 | Žádné |
| 79 | `ch03.s01.narration.house` | SELECTED_FLOW_OUTPUT_2 | `VzjI9V0AbX0x1JjGlFxA` | `SEQ079_ch03.s01.narration.house_GEN_VzjI9V0AbX0x1JjGlFxA.mp3` | `a488edea66f5e1b9305551cfcd97b2f1c274a5db7bb0f82b9c0bd1c001aa4ac5` | 0 | Žádné |
| 80 | `ch03.s01.narration.path` | SELECTED_FLOW_OUTPUT_2 | `OD4ZsIUFOcjmF3WLnXmG` | `SEQ080_ch03.s01.narration.path_GEN_OD4ZsIUFOcjmF3WLnXmG.mp3` | `a05192f9db2f73a17a41767306853ec6a40bc3df5e01aecd46b75570d92ac7af` | 0 | Žádné |
| 81 | `ch03.s02.narration.meet` | SELECTED_FLOW_OUTPUT_2 | `irLKsg6D4FLecDTsHyTT` | `SEQ081_ch03.s02.narration.meet_GEN_irLKsg6D4FLecDTsHyTT.mp3` | `65de9421ea118bcecde49c74ba50d49041f4542b47ed8a1d67a3a39fb0701024` | 0 | Žádné |
| 82 | `ch03.s02.narration.exterior` | SELECTED_FLOW_OUTPUT_2 | `tbCV6HKxaZipsu4bMHm0` | `SEQ082_ch03.s02.narration.exterior_GEN_tbCV6HKxaZipsu4bMHm0.mp3` | `59790c27b03a1c5269001fd05bf332dc78b3083e49a7f81fe13ae14719ed9f3a` | 0 | Žádné |
| 83 | `ch03.s03.narration.windows` | SELECTED_FLOW_OUTPUT_1 | `GMVhUPnhyiF501AL2ay1` | `SEQ083_ch03.s03.narration.windows_GEN_GMVhUPnhyiF501AL2ay1.mp3` | `6ba3ece594aa39d8a6b06328cf54729b024c652bb19e9ae40bdf212b1b40df8f` | 0 | Žádné |
| 85 | `ch03.s03.narration.entry` | SELECTED_FLOW_OUTPUT_2 | `DBDO8gwColx2emp04utw` | `SEQ085_ch03.s03.narration.entry_GEN_DBDO8gwColx2emp04utw.mp3` | `6350a527dde66d5dd11a7a23568b8ce8c3b1db54f7789eeb6ca3840fbe8f546d` | 0 | Žádné |
| 86 | `ch03.s04.narration.room` | SELECTED_FLOW_OUTPUT_2 | `gWjIhoSqJUoPahnibAdn` | `SEQ086_ch03.s04.narration.room_GEN_gWjIhoSqJUoPahnibAdn.mp3` | `2dd23aa8b7afb5adfab9215c57a903a2414093708edfc1172a83b3993500150d` | 0 | Žádné |
| 87 | `ch03.s04.narration.rope-test` | SELECTED_FLOW_OUTPUT_2 | `fhAQab9Er8kLlYlTU1vP` | `SEQ087_ch03.s04.narration.rope-test_GEN_fhAQab9Er8kLlYlTU1vP.mp3` | `8d75087bf061a21ce3839f2f0db349e8a6454dd02aa0a335e560b86e3781a58e` | 0 | Žádné |
| 88 | `ch03.s04.narration.question` | SELECTED_FLOW_OUTPUT_2 | `fxRrbJHnuutYXBfNX2AY` | `SEQ088_ch03.s04.narration.question_GEN_fxRrbJHnuutYXBfNX2AY.mp3` | `6c8846638ad044793dcd2e1cfa721873312f2e9cfd4e59233a5a4d42a5518999` | 0 | Žádné |
| 89 | `ch03.s05.narration.enter` | SELECTED_FLOW_OUTPUT_2 | `O1jioReIKYu58Lnnpi49` | `SEQ089_ch03.s05.narration.enter_GEN_O1jioReIKYu58Lnnpi49.mp3` | `d6ba67e53573a32e7d5a64f93df0d6b0d6acba755b6ef1592ac14349fca25d2a` | 0 | Žádné |
| 90 | `ch03.s05.narration.milk` | SELECTED_FLOW_OUTPUT_1 | `1Rpdjq9fzDc1RvxqXQ2N` | `SEQ090_ch03.s05.narration.milk_GEN_1Rpdjq9fzDc1RvxqXQ2N.mp3` | `f4039920d820fd37926121121708b6ecb1fed95e45ac557626483c42befdb9b9` | 0 | Žádné |
| 91 | `ch03.s05.narration.chair` | SELECTED_FLOW_OUTPUT_2 | `BK3G94VYweoJmWCDWeGf` | `SEQ091_ch03.s05.narration.chair_GEN_BK3G94VYweoJmWCDWeGf.mp3` | `1d3ea4e1bfe5f0e124160a91d219fd3167cc85e2dd19424bdc6a7ce66c17f9dc` | 0 | Žádné |
| 92 | `ch03.s05.narration.chair-limit` | SELECTED_FLOW_OUTPUT_1 | `LhcUPoKlpHWNYzqOiqwP` | `SEQ092_ch03.s05.narration.chair-limit_GEN_LhcUPoKlpHWNYzqOiqwP.mp3` | `5fdf413d2ca7b321d6943ddba4af7e64814d31976490d89ab3627a80997489b2` | 0 | Žádné |
| 93 | `ch03.s05.narration.lash` | SELECTED_FLOW_OUTPUT_2 | `NOHJsxs42MjzxpZzMDP3` | `SEQ093_ch03.s05.narration.lash_GEN_NOHJsxs42MjzxpZzMDP3.mp3` | `adbca35e67400f8827cedab990e44c52495fe4ae2961baf9d95cc8940ccbaaf8` | 0 | Žádné |
| 94 | `ch03.s06.narration.lawn` | SELECTED_FLOW_OUTPUT_2 | `o27GH4JS4f53KelvHj1L` | `SEQ094_ch03.s06.narration.lawn_GEN_o27GH4JS4f53KelvHj1L.mp3` | `3778ee87300633ea83e50e73ff3840d9769e23730189a44e65027e653fd6f4d1` | 0 | Žádné |
| 95 | `ch03.s06.narration.crown` | SELECTED_FLOW_OUTPUT_2 | `ZFPIbjTUk6Q254ShGP1z` | `SEQ095_ch03.s06.narration.crown_GEN_ZFPIbjTUk6Q254ShGP1z.mp3` | `bfefd602b473020f32895cd5a29410782cee59a4482eb174b0d7fabf43cc60d2` | 0 | Žádné |
| 101 | `ch03.s02.helen.realizes` | SELECTED_FLOW_OUTPUT_2 | `9pfvyQL8XmpXcBNkZTmW` | `SEQ101_ch03.s02.helen.realizes_GEN_9pfvyQL8XmpXcBNkZTmW.mp3` | `ec14326ce3d63c3c74e8444c778842b25e6d33cc4721865263981880aa53cc86` | 0 | Žádné |
| 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | SELECTED_FLOW_OUTPUT_2 | `ey20SXcGLB4tAdgV8k3j` | `SEQ102_ch03.s02.choice-group.helen-response.listen.helen-reply_GEN_ey20SXcGLB4tAdgV8k3j.mp3` | `ca69b3d3ec2f4f500977060ef674d0533d69d7de277eb5cf488f84ac729103f2` | 0 | Žádné |
## Aktualizovaná evidence a ochrana

Pracovní manifest `artifacts/audio-batch-06-recovery-20261022/BATCH_06_SELECTED_FILES_MANIFEST.json` zaznamenává verzi a ověřený SHA-256 FFmpeg archivu, čas QA, per-file SHA-256, FFmpeg return code, chyby a souhrnný stav `PASS`. `import_ready` je `true`; `import_authorized` a `archive_imported` zůstávají `false`.

Kanonický archiv zůstává 131 MP3 / 88/123 momentů. Downloads, původní výběrové a potvrzovací JSON, zálohy, výrobní záznamy ani ostatní WIP nebyly změněny. Nebyla spuštěna nová generace, nebyly čerpány kredity, nebyl proveden import, commit ani push. Další krok vyžaduje samostatné výslovné schválení autorky k importu.
