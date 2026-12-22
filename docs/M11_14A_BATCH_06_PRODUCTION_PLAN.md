# M11.14A — Batch 06 Production Plan

**Datum:** 22. 10. 2026  
**Projekt:** Sherlock Holmes — The Speckled Band  
**Větev:** `feat/m06-visual-integration`  
**Stav:** připraveno k autorskému schválení kreditového limitu  
**Rozsah:** plán a estimate-only odhad; placené generování není autorizováno.

## 1. Audit a deterministický výběr

Kanonickým zdrojem je `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl` (123 záznamů). Pokrytí bylo určeno podle MP3 ve snapshotu `C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261022-Batch05`, varianty `__A`/`__B` sjednoceny podle Audio Moment ID. Jeho `BACKUP_MANIFEST.json` uvádí 131 MP3 a 144/144 shod SHA-256. Snapshot obsahuje 88 unikátních ID; zbývá 35, shodně s M11.13G. Dvě předchozí zálohy `The-Speckled-Band-Audio-Backup-20261021` a `The-Speckled-Band-Audio-Backup-20261022` zůstávají zachovány.

Batch 06 tvoří prvních 20 nepokrytých záznamů v pořadí fronty: sekvence 77–95 s mezerou 84, potom 101–102. Všechny mají `batch_type=PRODUCTION`, schválený Voice ID podle M11.2 a žádný soubor odpovídajícího ID ve snapshotu. Překážka k rozhodnutí zjištěna nebyla.

## 2. Výrobní tabulka Batch 06

Text i počet znaků jsou převzaty beze změny z `tts_input_text` a `tts_input_character_count` kanonické fronty.

| Pořadí | Queue seq. | Audio Moment ID | Kap. | Scéna | Postava / schválený Voice ID | Znaky | Model | Varianty A / B | Typ / pokrytí | Odhad (2 varianty) | Přesný tts_input_text |
|---:|---:|---|---|---|---|---:|---|---|---|---:|---|
| 1 | 77 | `ch02.s06.narration.s06Departure.01` | ch02 | `ch02.s06.journey-begins` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 270 | eleven_v3 | `ch02.s06.narration.s06Departure.01__A.mp3` / `ch02.s06.narration.s06Departure.01__B.mp3` | PRODUCTION; nepokryto | 539.946 | At Waterloo, Holmes bought our tickets for Leatherhead. We found our seats. A whistle sounded, and the train began to move. Soon the streets of London slipped behind us. I looked at the notes in my case file. We had many questions still to answer. Stoke Moran lay ahead. |
| 2 | 78 | `ch03.s01.narration.arrival` | ch03 | `ch03.s01.arrival-leatherhead` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 255 | eleven_v3 | `ch03.s01.narration.arrival__A.mp3` / `ch03.s01.narration.arrival__B.mp3` | PRODUCTION; nepokryto | 509.949 | The train slowed at Leatherhead. Holmes and I stepped down into the bright spring air. At the station inn, we hired a trap, a small horse-drawn carriage. We drove through quiet Surrey lanes. The wet earth smelled fresh. Holmes sat silent, deep in thought. |
| 3 | 79 | `ch03.s01.narration.house` | ch03 | `ch03.s01.arrival-leatherhead` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 170 | eleven_v3 | `ch03.s01.narration.house__A.mp3` / `ch03.s01.narration.house__B.mp3` | PRODUCTION; nepokryto | 339.966 | Holmes tapped my shoulder and pointed across the fields. A park rose gently towards a group of trees. Between the branches I saw the gray roof and gables of an old house. |
| 4 | 80 | `ch03.s01.narration.path` | ch03 | `ch03.s01.arrival-leatherhead` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 127 | eleven_v3 | `ch03.s01.narration.path__A.mp3` / `ch03.s01.narration.path__B.mp3` | PRODUCTION; nepokryto | 253.9746 | The driver pointed to a stile. Holmes paid him, and the carriage turned back towards Leatherhead. We crossed the stile on foot. |
| 5 | 81 | `ch03.s02.narration.meet` | ch03 | `ch03.s02.old-manor` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 52 | eleven_v3 | `ch03.s02.narration.meet__A.mp3` / `ch03.s02.narration.meet__B.mp3` | PRODUCTION; nepokryto | 103.9896 | Helen hurried to meet us. She seemed glad to see us. |
| 6 | 82 | `ch03.s02.narration.exterior` | ch03 | `ch03.s02.old-manor` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 209 | eleven_v3 | `ch03.s02.narration.exterior__A.mp3` / `ch03.s02.narration.exterior__B.mp3` | PRODUCTION; nepokryto | 417.9582 | We followed Helen along the lawn. Gray stone rose into a high middle part and two curved wings. One wing was broken and empty. The occupied right-hand block looked newer. Scaffolding stood against an end wall. |
| 7 | 83 | `ch03.s03.narration.windows` | ch03 | `ch03.s03.three-windows` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 94 | eleven_v3 | `ch03.s03.narration.windows__A.mp3` / `ch03.s03.narration.windows__B.mp3` | PRODUCTION; nepokryto | 187.9812 | Holmes walked slowly along the lawn and studied the windows. Helen showed him the three rooms. |
| 8 | 85 | `ch03.s03.narration.entry` | ch03 | `ch03.s03.three-windows` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 185 | eleven_v3 | `ch03.s03.narration.entry__A.mp3` / `ch03.s03.narration.entry__B.mp3` | PRODUCTION; nepokryto | 369.963 | A small side door led into the whitewashed corridor. Three bedroom doors opened onto it. Holmes passed the third room without entering. He went to the middle one, where Helen now slept. |
| 9 | 86 | `ch03.s04.narration.room` | ch03 | `ch03.s04.unusual-details` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 220 | eleven_v3 | `ch03.s04.narration.room__A.mp3` / `ch03.s04.narration.room__B.mp3` | PRODUCTION; nepokryto | 439.956 | The middle room was small, with a low ceiling and a wide fireplace. A narrow bed stood in one corner. Beside it hung a thick bell rope, its tassel lying on the pillow. A small opening sat high in the wall above the rope. |
| 10 | 87 | `ch03.s04.narration.rope-test` | ch03 | `ch03.s04.unusual-details` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 42 | eleven_v3 | `ch03.s04.narration.rope-test__A.mp3` / `ch03.s04.narration.rope-test__B.mp3` | PRODUCTION; nepokryto | 83.9916 | Holmes took the rope and pulled it firmly. |
| 11 | 88 | `ch03.s04.narration.question` | ch03 | `ch03.s04.unusual-details` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 159 | eleven_v3 | `ch03.s04.narration.question__A.mp3` / `ch03.s04.narration.question__B.mp3` | PRODUCTION; nepokryto | 317.9682 | I looked again at the rope and the little opening. I could record what Helen said and what Holmes had tested. I still did not know why they had been put there. |
| 12 | 89 | `ch03.s05.narration.enter` | ch03 | `ch03.s05.roylott-room` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 120 | eleven_v3 | `ch03.s05.narration.enter__A.mp3` / `ch03.s05.narration.enter__B.mp3` | PRODUCTION; nepokryto | 239.976 | Dr Roylott's room was larger than Helen's, but plainly furnished. Holmes walked around, looking carefully at each thing. |
| 13 | 90 | `ch03.s05.narration.milk` | ch03 | `ch03.s05.roylott-room` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 62 | eleven_v3 | `ch03.s05.narration.milk__A.mp3` / `ch03.s05.narration.milk__B.mp3` | PRODUCTION; nepokryto | 123.9876 | Holmes lifted a small saucer of milk from the top of the safe. |
| 14 | 91 | `ch03.s05.narration.chair` | ch03 | `ch03.s05.roylott-room` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 82 | eleven_v3 | `ch03.s05.narration.chair__A.mp3` / `ch03.s05.narration.chair__B.mp3` | PRODUCTION; nepokryto | 163.9836 | Holmes crouched before a plain wooden chair and examined its seat with great care. |
| 15 | 92 | `ch03.s05.narration.chair-limit` | ch03 | `ch03.s05.roylott-room` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 63 | eleven_v3 | `ch03.s05.narration.chair-limit__A.mp3` / `ch03.s05.narration.chair-limit__B.mp3` | PRODUCTION; nepokryto | 125.9874 | Holmes put away his lens. He did not tell me what he had found. |
| 16 | 93 | `ch03.s05.narration.lash` | ch03 | `ch03.s05.roylott-room` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 103 | eleven_v3 | `ch03.s05.narration.lash__A.mp3` / `ch03.s05.narration.lash__B.mp3` | PRODUCTION; nepokryto | 205.9794 | A small dog-lash hung from the corner of the bed. Its end was curled and tied into a loop of whip-cord. |
| 17 | 94 | `ch03.s06.narration.lawn` | ch03 | `ch03.s06.before-nightfall` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 103 | eleven_v3 | `ch03.s06.narration.lawn__A.mp3` / `ch03.s06.narration.lawn__B.mp3` | PRODUCTION; nepokryto | 205.9794 | Holmes, Helen and I walked several times along the lawn. Holmes was silent. At last he turned to Helen. |
| 18 | 95 | `ch03.s06.narration.crown` | ch03 | `ch03.s06.before-nightfall` | Joshua / `XcewRAiLXNhG1QTvdTFl` | 140 | eleven_v3 | `ch03.s06.narration.crown__A.mp3` / `ch03.s06.narration.crown__B.mp3` | PRODUCTION; nepokryto | 279.972 | Holmes and I found a bedroom and sitting room at the Crown. From an upper window we could see the gate and the occupied wing of Stoke Moran. |
| 19 | 101 | `ch03.s02.helen.realizes` | ch03 | `ch03.s02.old-manor` | Megan / `45Ax8wdajmGTaLOJAJwK` | 114 | eleven_v3 | `ch03.s02.helen.realizes__A.mp3` / `ch03.s02.helen.realizes__B.mp3` | PRODUCTION; nepokryto | 227.9772 | Then he followed me. He is so cunning that I never know when I am safe from him. What will he say when he returns? |
| 20 | 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | ch03 | `ch03.s02.old-manor` | Megan / `45Ax8wdajmGTaLOJAJwK` | 29 | eleven_v3 | `ch03.s02.choice-group.helen-response.listen.helen-reply__A.mp3` / `ch03.s02.choice-group.helen-response.listen.helen-reply__B.mp3` | PRODUCTION; nepokryto | 57.9942 | Thank you, Dr Watson. I will. |

**Součet:** 20 momentů, 40 MP3, **2599 znaků**.

## 3. Zbývajících 15 momentů — Batch 07

Následující nepokryté položky v pořadí fronty (sequence 103–117):

| Queue seq. | Audio Moment ID | Kap. | Scéna | Postava / Voice ID | Znaky | Typ |
|---:|---|---|---|---|---:|---|
| 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | ch03 | `ch03.s02.old-manor` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 54 | PRODUCTION |
| 104 | `ch03.s02.helen.repairs` | ch03 | `ch03.s02.old-manor` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 76 | PRODUCTION |
| 105 | `ch03.s03.helen.map` | ch03 | `ch03.s03.three-windows` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 40 | PRODUCTION |
| 106 | `ch03.s03.helen.corridor` | ch03 | `ch03.s03.three-windows` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 61 | PRODUCTION |
| 107 | `ch03.s04.helen.rope-belief` | ch03 | `ch03.s04.unusual-details` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 134 | PRODUCTION |
| 108 | `ch03.s04.helen.ventilator-date` | ch03 | `ch03.s04.unusual-details` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 90 | PRODUCTION |
| 109 | `ch03.s05.helen.safe-report` | ch03 | `ch03.s05.roylott-room` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 32 | PRODUCTION |
| 110 | `ch03.s05.helen.safe-memory` | ch03 | `ch03.s05.roylott-room` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 44 | PRODUCTION |
| 111 | `ch03.s05.helen.cat-in-safe` | ch03 | `ch03.s05.roylott-room` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 24 | PRODUCTION |
| 112 | `ch03.s05.helen.animals` | ch03 | `ch03.s05.roylott-room` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 67 | PRODUCTION |
| 113 | `ch03.s06.helen.agrees` | ch03 | `ch03.s06.before-nightfall` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 13 | PRODUCTION |
| 114 | `ch03.s06.helen.crown` | ch03 | `ch03.s06.before-nightfall` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 11 | PRODUCTION |
| 115 | `ch03.s06.helen.window-visible` | ch03 | `ch03.s06.before-nightfall` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 10 | PRODUCTION |
| 116 | `ch03.s06.helen.move` | ch03 | `ch03.s06.before-nightfall` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 38 | PRODUCTION |
| 117 | `ch03.s06.helen.ask-cause` | ch03 | `ch03.s06.before-nightfall` | HELEN_STONER / Megan (`45Ax8wdajmGTaLOJAJwK`) | 88 | PRODUCTION |

**Batch 07:** 15 momentů, 782 znaků. Jeho odhad a limit nejsou předmětem tohoto plánu.

## 4. Rozdělení Batch 06 podle postav a scén

| Postava | Počet | Znaky |
|---|---:|---:|
| Dr. Watson — vypravěč | 18 | 2456 |
| Helen Stoner | 2 | 143 |
| **Celkem** | **20** | **2599** |

| Kapitola / scéna | Počet | Znaky |
|---|---:|---:|
| ch02 / `ch02.s06.journey-begins` | 1 | 270 |
| ch03 / `ch03.s01.arrival-leatherhead` | 3 | 552 |
| ch03 / `ch03.s02.old-manor` | 4 | 404 |
| ch03 / `ch03.s03.three-windows` | 2 | 279 |
| ch03 / `ch03.s04.unusual-details` | 3 | 421 |
| ch03 / `ch03.s05.roylott-room` | 5 | 430 |
| ch03 / `ch03.s06.before-nightfall` | 2 | 243 |
| **Celkem** | **20** | **2599** |

Hlasové rozdělení: 18 Watsonovy vypravěčské položky / Joshua / `XcewRAiLXNhG1QTvdTFl` (2456 znaků); 2 položky Helen / Megan / `45Ax8wdajmGTaLOJAJwK` (143 znaků).

## 5. Kreditový odhad GPT → ElevenLabs

Bylo provedeno 20 volání `creative_generate_speech` s `estimate_only=true`, přesným textem, schváleným Voice ID, `eleven_v3` a `generations_count=2`. Každá odpověď potvrdila, že se nic nevygenerovalo ani nenaúčtovalo. Konektor při odhadu vytvořil Flow kontejnery; ty neobsahují audio.

- **Přesný součet odhadů:** 5197.4802 kreditů pro 40 plánovaných MP3.
- **Cena uvedená konektorem:** $0.945 USD (součet 94.4996 centů).
- **Navržený maximální limit:** **5198 kreditů**, zaokrouhleno nahoru.
- **Aktuální zůstatek:** konektor jej nezpřístupňuje.
- Limit je návrh odvozený z odhadů, nikoli potvrzená cena ani povolení k čerpání. Výslovné schválení autorkou je nutné před výrobou.

## 6. Hlasy a technická omezení

M11.2: Holmes — James — `lUTamkMw7gOzZbFIwmq4`; Watson dialog i vypravěč — Joshua — `XcewRAiLXNhG1QTvdTFl`; Helen — Megan — `45Ax8wdajmGTaLOJAJwK`; Roylott — Julian — `7p1Ofvcwsv7UBPoFNcpI`; Driver — Hugh — `2UMI2FME0FFUFMlUoRER`. Batch 06 zahrnuje Watsonovo vyprávění a Helen. Model je `eleven_v3`.

Konektor neumožňuje nastavit Stability, bitrate ani vzorkovací frekvenci; nejsou tedy uvedeny jako aplikované.

## 7. Poslechové rozhraní a oddělení dávek

Po schválené výrobě a technickém ověření se znovu použije existující interaktivní rozhraní M11.13F/Batch 05: `artifacts/audio-batch-05-unselected-20261022/BATCH_05_LISTENING_GUIDE.html` a `BATCH_05_SELECTION_STUDIO.js`. Batch 06 bude mít nový dataset a vlastní storage namespace:

- `BATCH_ID = speckled-band-batch-06-20261022`
- `STORAGE_KEY = sherlock-holmes:speckled-band-batch-06-20261022:selection:v1`

Tento klíč se liší od Batch 05: `sherlock-holmes:speckled-band-batch-05-20261022:selection:v1`. Rozhodnutí z Batch 06 tak nepřepíší výběry Batch 05. Použije se stávající implementace, žádná druhá nezávislá implementace. JSON export bude mít `import_authorized=false`. Následují osobní výběr autorky → export JSON → samostatná výslovná autorizace importu → bezpečný import → nová nezávisle ověřená záloha.

## 8. Ochrana souborů, záloh a WIP

Audio je mimo Gitovou ochranu změnového diffu; zajišťují ji samostatné záložní adresáře mimo checkout a SHA-256 manifesty. Batch 05 snapshot hlásí PASS: 144/144 shod, 131 MP3. Obě předchozí zálohy zůstávají zachovány. Žádné MP3 ani záložní adresáře nebyly během plánování změněny.

Checkout `C:\Users\mulle\source\The-Speckled-Band`, větev `feat/m06-visual-integration`, obsahoval existující necommitovaný WIP. WIP zůstal nedotčen. Jediným vytvořeným souborem je tento plán; fronta, produkční manifesty, audio a zálohy beze změny. Commit ani push neproběhl.

## 9. Brána a očekávané pokrytí

**Placená výroba Batch 06 není autorizována.** Schválení Batch 05 se nepřenáší. Před generováním je třeba výslovné schválení navrženého limitu 5198 kreditů autorkou.

Po výrobě a schváleném importu by pokrytí vzrostlo z 88/123 na **108/123**. Zbývajících 15 momentů tvoří plánovaný Batch 07. M11.14A zde končí: bez generování, importu či mazání.

