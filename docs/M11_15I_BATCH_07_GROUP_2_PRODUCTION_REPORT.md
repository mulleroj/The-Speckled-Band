# M11.15I – Batch 07, skupina 2: výrobní report

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Výsledek:** Přesně 7 placených operací a 14 variant. Read-only kontroly potvrdily všech 14 jako completed. Konektor vykázal 569,9430 kreditů; odchylka od odhadu: 0,0000.

## Předvýrobní kontrola

- Ověřen pracovní kořen `C:\Users\mulle\source\The-Speckled-Band`; načteny M11.15A, M11.15E, report skupiny 1 a M11.15H.
- Kanonická fronta obsahuje přesně sekvence 110–114 a 116–117. ID, texty, počty znaků, hlas a model odpovídají schválení. Před výrobou bylo všech sedm nevygenerováno a neimportováno.
- Živý hlasový lookup potvrdil Megan – Young soft British female voice / `45Ax8wdajmGTaLOJAJwK`. Flow uzly potvrzují přesný text, `eleven_v3` a Voice ID.
- Zůstatek kreditů nelze ověřit; konektor nemá odpovídající read-only nástroj. Autorka předem přijala riziko rozpočtové odchylky.
- Známá dřívější odhadní Flow mají stav `not_run`, bez placených výstupů. V projektové evidenci nebyly nalezeny již hotové či importované cílové generace. Konektor neposkytuje globální seznam Flow, takže nezdokumentované Flow mimo projektovou evidenci nelze vyloučit.

## Výroba a cena

Pro každý moment proběhla právě jedna operace se dvěma variantami. Nebyl použit retry ani náhradní požadavek. Konektorové ceny při zahájení odpovídají cenám z dokončených generací.

| Sekvence | Audio Moment ID | Flow ID | Generation ID (stav) | Odhad kreditů | Vykázáno kred. |
|---:|---|---|---|---:|---:|
| 110 | ch03.s05.helen.safe-memory | JRB79B7nUef0Z9xTGRJU | ix5oLsOhoV06UcqvnudA completed<br>ry2VnUYwS2glpablHTO3 completed | 87.9912 | 87.9912 |
| 111 | ch03.s05.helen.cat-in-safe | bR5aDG3uKxWAh3jF6HEC | koSvTioNpyvlXPDxFN5u completed<br>AcSxSFEqTqdtIS4deCTk completed | 47.9952 | 47.9952 |
| 112 | ch03.s05.helen.animals | ls5FH40forMmAW08KeLg | FlGHgLYD8sE9MoR2SwFy completed<br>BXvg4nrzAUTP4P6VZcsj completed | 133.9866 | 133.9866 |
| 113 | ch03.s06.helen.agrees | RltLhrxeBJu1Yf4NMBsY | jkuKBu88FmwbQJMmw4ek completed<br>ifDtET4IfDqtECxKTwCn completed | 25.9974 | 25.9974 |
| 114 | ch03.s06.helen.crown | YifF9TjuBcwCCTRpGlAU | EK1A8Okibk46SF2hohwN completed<br>Ss8wINEIsCPc7N6RLr6I completed | 21.9978 | 21.9978 |
| 116 | ch03.s06.helen.move | mBKJnfP4RS7oJweJFeff | Kse29R8tEIEKkJTJ8NAG completed<br>cPhcU4R0j4iOkSmjcb6Z completed | 75.9924 | 75.9924 |
| 117 | ch03.s06.helen.ask-cause | ioeFSAMNm2Rvjefxhpz3 | WBR9nu7uUwQQK6wFyH4o completed<br>OxSsCdLd582JyFig0DkS completed | 175.9824 | 175.9824 |

**Celkem:** 7 operací, 14/14 completed; odhad 569.9430 kreditů; konektorem vykázáno 569.9430; rozdíl 0,0000 (0 %). Ceny v záznamech generací činí 10,36260 USD. Konečné vyúčtování účtu nebylo nezávisle ověřeno. Plán 650 kreditů nebyl překročen; není technicky vynutitelný strop.

Node ID, Session ID a ceny jednotlivých generací jsou v `artifacts/audio-batch-07-group-2-20261024/BATCH_07_GROUP_2_PRODUCTION_MANIFEST.json`.

## Stav a autorský poslech

Read-only `creative_get_flow`, `creative_get_flow_node` a `creative_show_flow_results` potvrdily completed u všech 14 Generation ID, bez selhání, a ověřily text/model/hlas. Všech sedm momentů je připraveno k poslechu.

Checklist: `artifacts/audio-batch-07-group-2-20261024/BATCH_07_GROUP_2_LISTENING_CHECKLIST.html`. Obsahuje přesně sedm replik, schválené texty, odkazy do Flow, volbu karty 1/2, potvrzení poslechu a stažení, viditelný počet výběrů, ukládání do localStorage a JSON export. Generation ID se kartám nepřiřazují. Výběr ani export nespouští výrobu; import není autorizován.

## Zachování projektu

Aktuální inventář `artifacts/audio-sprint-20261020` obsahuje 151 MP3; pokrytí zůstává 108/123. Pilot sekvence 115, MP3 skupiny 1, záloha M11.14M, původní výběry a WIP nebyly změněny. Neproběhl import, retry, commit ani push.

**STOP:** M11.15I dokončeno; bez dalších placených operací.
