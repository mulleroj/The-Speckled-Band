# M11.15L – Finální import a zálohy Batch 07

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Výsledek:** IMPORT_PASS / POST_BACKUP_PASS. Importováno přesně 15 autorkou vybraných a technicky ověřených MP3. Archiv obsahuje 166 MP3 a pokrývá všech 123 unikátních Audio Moment ID.

## Předimportní stav a předpoklady

- Před importem bylo v rtifacts/audio-sprint-20261020 **151 MP3 / 171 souborů**, pokrytí **108/123**. Pokrytí bylo read-only přepočítáno z unikátních Queue filename stemů v archivu.
- Fronta obsahuje 123 řádků a 123 unikátních Audio Moment ID. Zbývajících 15 chybějících ID přesně odpovídalo sekvencím 103–117: 103–114, 115 a 116–117. Žádné z těchto ID před importem nebylo pokryto.
- Všech 15 pracovních kopií existovalo; SHA-256 odpovídal manifestům, FULL_DECODE_QA = PASS u 15/15 a SELECTED_CARD_IDENTITY = AUTHOR_CONFIRMED u 15/15. Text, hlas/model, Flow a Generation ID odpovídají výrobní evidenci. Vztah k vybrané kartě je autorsky potvrzený, nikoli nezávislý kryptografický důkaz mapování karty na Generation ID.
- Všech 15 cílových cest podle kanonického proposed_mp3_filename bylo volných. Import použil zavedenou konvenci M11.14M: nová složka M11_15L_BATCH_07 pod archivem. Před importem neexistovala; žádný soubor nebyl přepsán.

## Předimportní záloha

- Cesta: ackups/M11_15L_PREIMPORT_20261024/.
- Snapshot celého rtifacts/audio-sprint-20261020: **171/171 souborů**, z toho **151 MP3**, 19 517 685 B.
- SHA-256 a velikost zdroje/snapshotu se shodují u **171/171** souborů; prázdné nebo chybějící soubory: 0. Snapshot zahrnuje všechny MP3, CSV master manifest, frontu JSONL, audio audit, importní registry a metadata.
- Obnovovací pokyny: ackups/M11_15L_PREIMPORT_20261024/RESTORE_INSTRUCTIONS.md; úplný seznam SHA-256: PREIMPORT_BACKUP_MANIFEST.json. Stav: **PASS**, vytvořeno před změnou kanonického archivu. Během importu záloha nebyla změněna.

## Import – přesně 15 MP3

| Queue | Audio Moment ID | Karta | Flow ID | Generation ID | SHA-256 | Cíl v archivu |
|---:|---|---:|---|---|---|---|
| 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | 2 | `x5rAQcjMbzaUIQGVpYUD` | `f2x2RdstGm8TITgQZj7P` | `981839C7D219A94C711570C0223AD109BAA4668447DF709F5988B655F9EB5737` | `M11_15L_BATCH_07/ch03.s02.choice-group.helen-response.stay-near.helen-reply.mp3` |
| 104 | `ch03.s02.helen.repairs` | 2 | `oph6zzVuyJVM7YW7ghw6` | `Jf3cWtWER98IpsjyxvuA` | `DB6A34FD5E250DE72B23CAD8C7DC3D5119B7B7217456DF2D3616F81123A86410` | `M11_15L_BATCH_07/ch03.s02.helen.repairs.mp3` |
| 105 | `ch03.s03.helen.map` | 1 | `rI3gaj0Jn3Mx9cJwMGuB` | `OogKduYyUYVDJW7KA0PI` | `B5E02F983195073EDD51091E28EEF29934B4257C55FFCA65409DD6FB8A2EA48E` | `M11_15L_BATCH_07/ch03.s03.helen.map.mp3` |
| 106 | `ch03.s03.helen.corridor` | 2 | `0TRQmG6a7repJQrppEBk` | `sBce22mkUItTuZT0OPuO` | `7528A3F2104704DE231384DB1FECB144161946B8B395D2A5E53A34430759E0D8` | `M11_15L_BATCH_07/ch03.s03.helen.corridor.mp3` |
| 107 | `ch03.s04.helen.rope-belief` | 2 | `XHmBf0q6cvL0cHe0sTHL` | `DBou9XY2iOKalNHhs6bF` | `1F4F1BCA6634D68624B7BCC2C78EC288CE7EBE497D020D6D90494C3D457A2074` | `M11_15L_BATCH_07/ch03.s04.helen.rope-belief.mp3` |
| 108 | `ch03.s04.helen.ventilator-date` | 1 | `VmhvrihRSyHU6rHrsZLc` | `w851aRr7EMZHwEjWG9y7` | `DDA96595F2042BD51DF5FE8B1D36280C960BB2A4113EDCDA7437D1BC8FE96DF3` | `M11_15L_BATCH_07/ch03.s04.helen.ventilator-date.mp3` |
| 109 | `ch03.s05.helen.safe-report` | 2 | `i1FVAsaB57L62pcJSgtG` | `xbTHAgVQHH52l0nIM4F7` | `86D0084AD71112DA19FA961E57A43C73C639646340BD3583E0968BCD1EB91A4E` | `M11_15L_BATCH_07/ch03.s05.helen.safe-report.mp3` |
| 110 | `ch03.s05.helen.safe-memory` | 2 | `JRB79B7nUef0Z9xTGRJU` | `ix5oLsOhoV06UcqvnudA` | `0C9679966688793FDFE65C0F6E3B3A2C7C8FD2B7EE9C45266A161DE7416367E2` | `M11_15L_BATCH_07/ch03.s05.helen.safe-memory.mp3` |
| 111 | `ch03.s05.helen.cat-in-safe` | 2 | `bR5aDG3uKxWAh3jF6HEC` | `koSvTioNpyvlXPDxFN5u` | `020CC88A96F6BAC70E1FB51CF6164432F70793FC98220475F0A260D6BB8CB240` | `M11_15L_BATCH_07/ch03.s05.helen.cat-in-safe.mp3` |
| 112 | `ch03.s05.helen.animals` | 2 | `ls5FH40forMmAW08KeLg` | `FlGHgLYD8sE9MoR2SwFy` | `0C282AC3389C6E3B6E82040A2F9D3443654C0E34FDEA7D14AF9836A971E9D408` | `M11_15L_BATCH_07/ch03.s05.helen.animals.mp3` |
| 113 | `ch03.s06.helen.agrees` | 1 | `RltLhrxeBJu1Yf4NMBsY` | `ifDtET4IfDqtECxKTwCn` | `C21EA04F889555A7478B4AD0C0558D6266B1AED94FF70CEC5377552CF93A7CDE` | `M11_15L_BATCH_07/ch03.s06.helen.agrees.mp3` |
| 114 | `ch03.s06.helen.crown` | 1 | `YifF9TjuBcwCCTRpGlAU` | `Ss8wINEIsCPc7N6RLr6I` | `7B2B644EDBB38EAE98D496A9FEB7089B6310235D7666CB4C51542E56F60339BE` | `M11_15L_BATCH_07/ch03.s06.helen.crown.mp3` |
| 115 | `ch03.s06.helen.window-visible` | 1 | `RAQNEW74B61snNEYNOHT` | `E6VU37CmUyGqvOxpAS6x` | `7D80B3699B5C498633A13C56036B8695F315EE889A8B2D96D935E7E775B081B8` | `M11_15L_BATCH_07/ch03.s06.helen.window-visible.mp3` |
| 116 | `ch03.s06.helen.move` | 1 | `mBKJnfP4RS7oJweJFeff` | `cPhcU4R0j4iOkSmjcb6Z` | `2ADCF1BEBBD32AE2D1F147ED8CD98849CC6A2268CD6AE30466F2CD0F3D381464` | `M11_15L_BATCH_07/ch03.s06.helen.move.mp3` |
| 117 | `ch03.s06.helen.ask-cause` | 1 | `ioeFSAMNm2Rvjefxhpz3` | `OxSsCdLd582JyFig0DkS` | `73F531B30C16A57FA1C31BE213393F2D8BD5C59F96ECD9557D51182E81E01DFA` | `M11_15L_BATCH_07/ch03.s06.helen.ask-cause.mp3` |

Všechny soubory byly kopírovány z ověřených pracovních kopií, nejprve připraveny ve stagingu a zkontrolovány, potom přesunuty do nové cílové složky. Cílový SHA-256 souhlasí se zdrojem u **15/15**. Importní registr rtifacts/audio-sprint-20261020/M11_15L_BATCH_07/BATCH_07_IMPORT_REGISTER.json obsahuje 15/15 stavů IMPORTED_BATCH_07, FULL_DECODE_QA = PASS a potřebnou vazbu na Flow, Generation ID, kartu, zdroj a hash. Importní plán: rtifacts/audio-batch-07-20261024/BATCH_07_IMPORT_PLAN.json.

Hlavní SHERLOCK_AUDIO_MASTER_MANIFEST.csv byl aktualizován pouze pro těchto 15 momentů: cesty, doporučené názvy, model, generace, lokální dostupnost a QA. Všech 125 ostatních řádků zůstalo sémanticky beze změny; výsledek ověřen proti předimportnímu snapshotu (master CSV má 140 řádků, cílových je 15). Produkční fronta M11_4_TTS_PRODUCTION_QUEUE.jsonl nebyla změněna. Souhrnná hlavička SHERLOCK_AUDIO_AUDIT.md nyní uvádí 166 MP3 / 123/123; historické souhrny pod ní zůstaly nedotčeny.

## Nezávislý audit po importu

- Skutečný počet: **166 MP3 / 189 souborů** v archivu; nová složka obsahuje přesně 15 MP3.
- Fronta: **123/123** unikátních Audio Moment ID pokryto, 0 nepokrytých a 0 MP3 s orphaned názvem. Všech 15 nových ID se přesně shoduje s Queue a importním registrem.
- Nové soubory: existence, cesta, hash a vazba manifestu PASS **15/15**.
- Původních **151 MP3**: existence a shoda SHA-256 s předimportní zálohou **151/151 PASS**.
- Master manifest: 140 řádků; 15/15 cílových momentů nyní VERIFIED, PRESENT_HASH_VERIFIED a AUTHOR_SELECTED_FULL_DECODE_PASS; ostatní řádky sémanticky nezměněny. Žádné chybějící ani duplicitní Queue ID.
- Kanonický importní archiv i pracovní kopie zachovávají původní MP3; nebylo provedeno mazání ani přepis.

## Postimportní záloha

- Cesta: ackups/M11_15L_POSTIMPORT_20261024/.
- Snapshot finálního rtifacts/audio-sprint-20261020: **189/189 souborů**, z toho **166 MP3**, 20 642 148 B.
- SHA-256 a velikost zdroje/snapshotu se shodují u **189/189**; prázdné nebo chybějící soubory: 0. Stav zálohy: **PASS**.
- Obnovovací pokyny: RESTORE_INSTRUCTIONS.md; úplný seznam/hash manifest: POSTIMPORT_BACKUP_MANIFEST.json. Předimportní záloha zůstala zachována beze změny.

## Úložiště a omezení

G: se při kontrole hlásilo jako DriveType=Fixed, ale IsReady=false; není dostupné nezávislé úložiště. Obě zálohy proto leží na C: vedle projektu. C: mělo při kontrole více než 1 TB volného místa, takže obě kopie byly vytvořitelné bez zásahu do starších záloh. Zálohy na C: chrání před chybou importu, **ne před selháním celého disku**.

Kanonický stav: **166 MP3 / 123 ze 123 Audio Moment ID**. Import přesně 15 MP3 proběhl; nebyla spuštěna nová generace, placená operace ani retry. Importní zásah se omezil na novou složku Batch 07, 15 cílových řádků master manifestu a aktuální souhrnnou hlavičku auditu. Nebyl proveden commit ani push.

**STOP:** M11.15L dokončeno; další výroba ani jiné změny nebyly zahájeny.
