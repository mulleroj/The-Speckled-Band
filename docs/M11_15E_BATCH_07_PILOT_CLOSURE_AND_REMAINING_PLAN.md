# M11.15E — Batch 07: Uzavření pilotu a příprava zbývajících 14 replik

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`  
**Větev / HEAD:** `feat/m06-visual-integration` / `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390`  
**Rozsah:** uzavření pilotu a plán; bez placené výroby a bez importu

## 1. Uzavření pilotu — sekvence 115

| Pole | Záznam |
|---|---|
| Audio Moment ID / fronta | `ch03.s06.helen.window-visible` / 115 |
| Přesný text | `Certainly.` |
| Hlas / Voice ID / model | Megan / `45Ax8wdajmGTaLOJAJwK` / `eleven_v3` |
| Flow ID | `RAQNEW74B61snNEYNOHT` |
| Node ID / Session IDs | `Qkn0kp26sj7XUlOJGnP5` / `pol8qlJhN22ixfvLhxj8`, `187dVS57pdRByJdhEm58` |
| Autorská volba | karta 1 |
| Generation ID souboru | `E6VU37CmUyGqvOxpAS6x` podle metadat stažení |
| Skutečně účtováno | 19.9980 kreditů celkem (2 × 9.9990); původní odhad byl 19.9980 |
| Technické QA | `PASS`; zdroj i pracovní kopie úplně dekódovány, exit 0 bez chyb |

Autorka v zadání M11.15E výslovně potvrdila: **„Soubor `New tts node (27).mp3` jsem osobně stáhla přímo z vybrané karty 1 ve Flow `RAQNEW74B61snNEYNOHT`.“** Potvrzení vztahuje kartu 1 ke konkrétnímu souboru a Flow, proto `SELECTED_CARD_IDENTITY = AUTHOR_CONFIRMED`. Není to kryptografický důkaz mapování karty 1 na Generation ID E6. Metadata stažení ukazují na Generation ID `E6VU37CmUyGqvOxpAS6x`; Flow status potvrzuje, že ID a Session ID `187dVS57pdRByJdhEm58` patří do uvedeného Flow. Mapování konkrétního Generation ID na pozici karty zůstává neprokázané.

SHA-256 zdroje v Downloads a pracovní kopie: `7D80B3699B5C498633A13C56036B8695F315EE889A8B2D96D935E7E775B081B8` (33 469 B). FFprobe hlásí MPEG audio, MP3, 44 100 Hz, mono, délku 0.960 s. FFmpeg 9.0.2 essentials build byl ověřen proti publikovanému SHA-256 `60f467265b1e312373dbcd92200c2618a74850f98d3d078e94296bb3fa2047ba`; zdroj je [odkazován oficiální stránkou FFmpeg](https://ffmpeg.org/download.html) a checksum je [publikován Gyan.dev](https://www.gyan.dev/ffmpeg/builds/packages/ffmpeg-9.0.2-essentials_build.zip.sha256). Dočasné soubory nástroje byly po QA odstraněny.

Bezpečná pracovní kopie: `artifacts/audio-batch-07-pilot-20261024/candidates/SEQ115_ch03.s06.helen.window-visible_GEN_E6VU37CmUyGqvOxpAS6x_CARD1_AUTHOR_CONFIRMED.mp3`. Zdrojový soubor v Downloads zůstal zachován. Autorčino původní `PILOT_SELECTION.json` nebylo změněno; samostatné potvrzení je v `artifacts/audio-batch-07-pilot-20261024/PILOT_AUTHOR_CARD1_ATTESTATION.json`. Aktualizovaný technický záznam je `PILOT_CANDIDATE_MANIFEST.json`.

Pilot je úspěšně dokončen na úrovni výroby, autorského výběru, převzetí a technického QA. **Není importován.** Kanonický archiv zůstává **151 MP3 / 108 z 123 momentů**; samotný pilot se do pokrytí nezapočítává.

## 2. Zdroj a výběr zbývajících replik

Zdroj je `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl`. Níže je všech 14 položek s `sequence` 103–117 po vyjmutí pilotu 115. Texty a počty znaků jsou přesně hodnoty `tts_input_text` a `tts_input_character_count`; žádný scénářový text nebyl upraven. Pro všechny řádky platí Helen Stoner / Megan / Voice ID `45Ax8wdajmGTaLOJAJwK` / `eleven_v3`. Částky jsou odhad pro dvě varianty podle dosavadní sazby odhadu 0.9999 kreditu na znak a variantu; nejde o konečné účtování ani garantovaný limit.

Pro každý moment je navržen samostatný Flow vytvořený až při později autorizované výrobě. Flow ID nyní neexistuje a nebylo vytvářeno odhadem. Názvy A/B jsou pracovní cíle; fyzické soubory vzniknou až po výběru autorkou.

| Skupina | Queue | Audio Moment ID | Přesný `tts_input_text` | Znaky | Model / hlas | Navržený Flow | Odhad 2 variant | Pracovní názvy MP3 |
|---|---:|---|---|---:|---|---|---:|---|
| 1 | 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | `That is kind of you. I am ready to show you the house.` | 54 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 107.9892 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply__A.mp3` / `__B.mp3` |
| 1 | 104 | `ch03.s02.helen.repairs` | `There was none, I believe. I think it was an excuse to move me from my room.` | 76 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 151.9848 | `ch03.s02.helen.repairs__A.mp3` / `__B.mp3` |
| 1 | 105 | `ch03.s03.helen.map` | `Exactly. I sleep in the middle room now.` | 40 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 79.9920 | `ch03.s03.helen.map__A.mp3` / `__B.mp3` |
| 1 | 106 | `ch03.s03.helen.corridor` | `Yes, but they are very small. No one could pass through them.` | 61 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 121.9878 | `ch03.s03.helen.corridor__A.mp3` / `__B.mp3` |
| 1 | 107 | `ch03.s04.helen.rope-belief` | `I thought it went to the housekeeper's room. It was put in about two years ago. I never heard Julia use it; we looked after ourselves.` | 134 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 267.9732 | `ch03.s04.helen.rope-belief__A.mp3` / `__B.mp3` |
| 1 | 108 | `ch03.s04.helen.ventilator-date` | `That was put in about the same time, about two years ago. There were several changes then.` | 90 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 179.9820 | `ch03.s04.helen.ventilator-date__A.mp3` / `__B.mp3` |
| 1 | 109 | `ch03.s05.helen.safe-report` | `My stepfather's business papers.` | 32 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 63.9936 | `ch03.s05.helen.safe-report__A.mp3` / `__B.mp3` |
| 2 | 110 | `ch03.s05.helen.safe-memory` | `Only once, years ago. It was full of papers.` | 44 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 87.9912 | `ch03.s05.helen.safe-memory__A.mp3` / `__B.mp3` |
| 2 | 111 | `ch03.s05.helen.cat-in-safe` | `No. What a strange idea!` | 24 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 47.9952 | `ch03.s05.helen.cat-in-safe__A.mp3` / `__B.mp3` |
| 2 | 112 | `ch03.s05.helen.animals` | `No, we don't keep a cat. But Dr Roylott has a cheetah and a baboon.` | 67 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 133.9866 | `ch03.s05.helen.animals__A.mp3` / `__B.mp3` |
| 2 | 113 | `ch03.s06.helen.agrees` | `I will do so.` | 13 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 25.9974 | `ch03.s06.helen.agrees__A.mp3` / `__B.mp3` |
| 2 | 114 | `ch03.s06.helen.crown` | `Yes, it is.` | 11 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 21.9978 | `ch03.s06.helen.crown__A.mp3` / `__B.mp3` |
| 2 | 116 | `ch03.s06.helen.move` | `Yes. I can manage there for one night.` | 38 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 75.9924 | `ch03.s06.helen.move__A.mp3` / `__B.mp3` |
| 2 | 117 | `ch03.s06.helen.ask-cause` | `You have already made up your mind, Mr Holmes. Please tell me what caused Julia's death.` | 88 | `eleven_v3` / Megan `45Ax8wdajmGTaLOJAJwK` | Samostatný Flow při výrobě; ID dosud není | 175.9824 | `ch03.s06.helen.ask-cause__A.mp3` / `__B.mp3` |

U každé dvojice je zkrácený pravý zápis `__B.mp3` stejný základní název jako vlevo a přípona B.

Hlas Megan je schválen v M11.2, ale `TTS MODEL APPROVED = NOT YET` a `GENERATION SETTINGS APPROVED = NOT YET`; i `model_approval_status` a `generation_settings_status` frontových řádků jsou `NOT_APPROVED`. Připravený souhlas musí tato dvě rozhodnutí výslovně pokrýt. Konektor nemá konfigurační parametry pro všechny možné nastavení, takže schválení smí zahrnout jen dostupné výchozí hodnoty; žádný nepodporovaný parametr nesmí být deklarován jako použitý.

**Kontrola:** skupina 1 má 7 momentů / 487 znaků / 14 variant; skupina 2 má 7 momentů / 285 znaků / 14 variant. Celkem zbývá 14 momentů / 772 znaků / 28 variant. Pilot 115 je mimo obě skupiny.

## 3. Rozpočty a stav autorizace

| Rozsah | Znaky | Varianty | Odhad kreditů | Stav |
|---|---:|---:|---:|---|
| Skupina 1, sekvence 103–109 | 487 | 14 | 973.9026 | připravit konkrétní autorizaci |
| Skupina 2, sekvence 110–114 a 116–117 | 285 | 14 | 569.9430 | neautorizováno; nové rozhodnutí později |
| Zbývající výroba celkem | 772 | 28 | 1543.8456 | bez autorizace |

Pilotní odhad 19.9980 a konečné účtování 19.9980 se shodly. Jde o jediný zde doložený vzorek; konečnou cenu skupin nezaručuje. Konektor neumožňuje technicky vynutit kreditový strop. Pro skupinu 1 je proto navržen **plánovaný rozpočet 1 100 kreditů**, tedy rezerva 126.0974 kreditů (asi 12.95 %) nad odhadem. Ani tento plánovaný rozpočet není stropem: skutečná cena může být vyšší. V návrhu není opravná ani náhradní generace.

Skupina 2 má zatím pouze plánovací odhad 569.9430 kreditů. Nemá navrženou výrobní autorizaci ani rozpočet; bude předložena samostatně po vyhodnocení skupiny 1. Žádná nová estimate-only operace ani Flow kontejner nebyly v M11.15E vytvořeny.

## 4. Poslechový checklist a bezpečný výrobní postup

Předpřipravený offline checklist skupiny 1: `artifacts/audio-batch-07-pilot-20261024/BATCH_07_GROUP_1_LISTENING_CHECKLIST.html`. Obsahuje všech sedm přesných textů a připravená pole pro pozdější skutečná Flow ID. Poslechové volby se odemknou po zadání Flow ID; export vyžaduje potvrdit dokončení a dostupnost obou variant a vybrat kartu u každého momentu. Checklist má oddělený localStorage namespace a exportuje skupinový JSON s `generation_id: null`, `generation_id_mapping: UNKNOWN_BY_DESIGN` a `import_authorized: false`. Neprovádí síťové volání kromě výslovně otevřeného odkazu Flow; nic negeneruje ani nestahuje. Checklist je připraven, ne naplněn; Flow ID dosud neexistují.

Navržený postup pro pozdější schválenou skupinu 1:

1. Před výrobou ověřit konkrétní schválení modelu `eleven_v3`, dostupných výchozích nastavení konektoru, počtu sedmi momentů, dvou variant na moment a plánovaného rozpočtu. Ověřit zůstatek read-only z UI, pokud je dostupný; konektor podle dosavadního auditu neposkytuje samostatný read-only balance nástroj. Pokud nelze přiměřený zůstatek potvrdit, zastavit. Použít doložený plánovací odhad 973.9026; nevytvářet opakované estimate-only Flow.
2. Pro každý z těchto sedmi momentů provést jednu placenou operaci s přesným textem a `generations_count=2`. Neopakovat timeouty, chyby ani částečné výsledky. Plánovaný rozpočet 1 100 kreditů není technicky vymahatelný; sledujeme skutečné účtování pouze read-only a po překročení soft plánu zastavíme další momenty.
3. Evidovat skutečné Flow ID, Node ID, dvě Session ID a obě Generation ID. Potom read-only ověřit dokončení a přesný text/model/hlas všech 14 výstupů. Nezaměňovat pořadí Generation ID za pořadí karet.
4. Autorka otevře přímý odkaz na každé Flow, poslechne A/B a vybere kartu v checklistu. Export JSON zachová vazbu Audio Moment ID → Flow ID → pozice karty, ale Generation ID ponechá neznámé, pokud samostatná evidence jeho mapování neprokáže. Autorka může později potvrdit, který konkrétní stažený soubor stáhla z vybrané karty.
5. Autorka stáhne pouze vybrané MP3 oficiálním Downloadem; originál v Downloads ponechat. Převzít kopírováním do karanténního pracovního adresáře, zkontrolovat ID3/metadata, původ/Generation ID, SHA-256, duplicity a MPEG Layer III rámce. Použít ověřený FFmpeg postup z M11.14L: stáhnout z odkazu na oficiální stránce FFmpeg, porovnat archiv s publikovaným SHA-256, spustit bez instalace a vyžadovat úplný decode s návratovým kódem 0 bez chyb.
6. Zaznamenat samostatně `TECHNICAL_QA` a `SELECTED_CARD_IDENTITY` (VERIFIED, AUTHOR_CONFIRMED nebo UNRESOLVED). Nejasné soubory zůstanou mimo kanonický archiv. Import bude vyžadovat novou, samostatnou výslovnou autorizaci a vlastní kontrolu zálohy.

## 5. Návrh autorizace — pouze první skupina

Následující text je návrh ke schválení, nikoli existující autorizace:

> **Schvaluji pouze Batch 07, skupinu 1:** přesně sedm momentů v sekvencích 103–109 uvedených v reportu M11.15E. Pro každý moment schvaluji právě jednu placenou výrobní operaci s přesným kanonickým `tts_input_text`, hlasem Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`, modelem `eleven_v3` a dostupným výchozím nastavením konektoru; přesně dvě varianty (`generations_count=2`), celkem 14 variant v sedmi Flow. Plánovaný kreditový rozpočet je **1 100 kreditů**; doložený odhad je **973.9026 kreditů**. Beru na vědomí, že konektor neumí rozpočet technicky vynutit a skutečné účtování může přesáhnout 1 100 kreditů. Před výrobou ověřím přiměřený zůstatek bez čerpání. Po každé operaci se stav a cena ověří read-only; pokud kumulativní skutečné čerpání dosáhne nebo překročí plánovaný rozpočet, další momenty se zastaví. Neschvaluji retry, opravné/nahrazovací varianty, druhou skupinu (sekvence 110–114 a 116–117), import pilotu ani import skupiny 1, commit, push nebo publikaci. Import bude vyžadovat nové samostatné schválení.

Skupina 2 zůstává výslovně **NEAUTORIZOVÁNA**. Odhad pro ni není svolením k výrobě.

## 6. Zálohy, archiv a Git

Ověřený manifest zálohy `C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261023-Batch06\BACKUP_MANIFEST.json` hlásí `PASS`, 171 souborů a 171/171 shod; zahrnuje 151 MP3. Záloha nebyla měněna. Kontrola dostupných úložišť neprokázala přístupné fyzicky nezávislé úložiště: `G:` je v PowerShellu uvedeno, ale přístup k jeho kořeni skončil „Access to the path 'G:\' is denied“; C: obsahuje pracovní checkout a zálohu. Nic nebylo kopírováno ani nahráno mimo pracovní adresář.

Při zahájení M11.15E měl checkout větev `feat/m06-visual-integration`, HEAD `d7b137c019bcc7f7d2b7f5dcedc1109f7e70c390` a rozsáhlý dřívější necommitnutý WIP v `artifacts/`, dokumentaci a vizuálních variantách. Tento WIP byl zachován. Kanonická fronta ani archiv nebyly měněny. Pilot zůstává mimo archiv; pokrytí je 108/123 a archiv má 151 MP3. Neproběhla placená generace, nový odhad, import, upload zálohy, commit ani push.

## STOP

Pilot je uzavřen jako autorkou potvrzený a technicky ověřený pracovní výstup, ale není kanonicky importován. Checklist skupiny 1 a návrh její autorizace jsou připravené. Ani skupina 1, ani skupina 2 zatím nemají výrobní autorizaci. Dále se nepokračuje bez nového výslovného rozhodnutí autorky.
