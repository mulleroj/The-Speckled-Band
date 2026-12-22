# M11.15A – Batch 07: Final Audio Production Plan

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-23  
**Větev:** `feat/m06-visual-integration`  
**Stav:** PLÁN PŘIPRAVEN; BEZ GENERACE A IMPORTU

## 1. Výsledek ověření

Kanonická fronta `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl` obsahuje 123 záznamů a 123 jedinečných Audio Moment ID. Porovnání se závěrečným reportem M11.14M dává přesně 15 dosud nepokrytých položek v pořadí fronty, sekvence 103–117. Všech 15 má v frontě `batch_type=PRODUCTION`, `preparation_status=READY_FOR_AUTHOR_REVIEW` a `generation_status=NOT_GENERATED`; jejich současný modelový stav v M11.4 je `NOT_APPROVED`.

Report M11.14M uvádí 151 MP3 a pokrytí 108/123. Závěrečná nezávislá kontrola tam uvedená pro zálohu Batch 06 je 171/171 SHA-256. Zde nebyl proveden import, změna fronty, archivu ani záloh.

## 2. Batch 07 – výrobní pořadí

Počty znaků jsou převzaty z `tts_input_character_count` kanonické fronty. Texty v tabulce jsou přesně její `tts_input_text`; včetně odebrání pouze vnějších typografických uvozovek, jak je zdokumentováno u každé položky ve frontě. Žádný text ani dramaturgie nebyly upraveny.

Pro všech 15 položek je hlasová role **Helen Stoner**, schválený hlas **Megan**, Voice ID `45Ax8wdajmGTaLOJAJwK` podle M11.2. Plánovaný model je `eleven_v3` podle posledního pracovního postupu Batch 06. M11.2 ale stále uvádí `TTS MODEL APPROVED = NOT YET` a `GENERATION SETTINGS APPROVED = NOT YET`; tyto brány proto musí autorka výslovně uzavřít před pilotní výrobou. Ve schválených podkladech nebyl nalezen samostatný pokyn k projevu pro Heleniny řádky Batch 07; žádný nový pokyn se nevymýšlí.

| Batch pořadí | Skupina | Queue seq. | Audio Moment ID | Kapitola / scéna | Postava / hlas / Voice ID | Znaky | Přesný `tts_input_text` | Plánované soubory |
|---:|---|---:|---|---|---|---:|---|---|
| 1 | Pilot | 115 | `ch03.s06.helen.window-visible` | ch03 / `ch03.s06.before-nightfall` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 10 | `Certainly.` | `ch03.s06.helen.window-visible__A.mp3`; `ch03.s06.helen.window-visible__B.mp3` |
| 2 | Skupina 2 | 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | ch03 / `ch03.s02.old-manor` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 54 | `That is kind of you. I am ready to show you the house.` | `ch03.s02.choice-group.helen-response.stay-near.helen-reply__A.mp3`; `ch03.s02.choice-group.helen-response.stay-near.helen-reply__B.mp3` |
| 3 | Skupina 2 | 104 | `ch03.s02.helen.repairs` | ch03 / `ch03.s02.old-manor` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 76 | `There was none, I believe. I think it was an excuse to move me from my room.` | `ch03.s02.helen.repairs__A.mp3`; `ch03.s02.helen.repairs__B.mp3` |
| 4 | Skupina 2 | 105 | `ch03.s03.helen.map` | ch03 / `ch03.s03.three-windows` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 40 | `Exactly. I sleep in the middle room now.` | `ch03.s03.helen.map__A.mp3`; `ch03.s03.helen.map__B.mp3` |
| 5 | Skupina 2 | 106 | `ch03.s03.helen.corridor` | ch03 / `ch03.s03.three-windows` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 61 | `Yes, but they are very small. No one could pass through them.` | `ch03.s03.helen.corridor__A.mp3`; `ch03.s03.helen.corridor__B.mp3` |
| 6 | Skupina 2 | 107 | `ch03.s04.helen.rope-belief` | ch03 / `ch03.s04.unusual-details` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 134 | `I thought it went to the housekeeper's room. It was put in about two years ago. I never heard Julia use it; we looked after ourselves.` | `ch03.s04.helen.rope-belief__A.mp3`; `ch03.s04.helen.rope-belief__B.mp3` |
| 7 | Skupina 2 | 108 | `ch03.s04.helen.ventilator-date` | ch03 / `ch03.s04.unusual-details` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 90 | `That was put in about the same time, about two years ago. There were several changes then.` | `ch03.s04.helen.ventilator-date__A.mp3`; `ch03.s04.helen.ventilator-date__B.mp3` |
| 8 | Skupina 2 | 109 | `ch03.s05.helen.safe-report` | ch03 / `ch03.s05.roylott-room` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 32 | `My stepfather's business papers.` | `ch03.s05.helen.safe-report__A.mp3`; `ch03.s05.helen.safe-report__B.mp3` |
| 9 | Skupina 3 | 110 | `ch03.s05.helen.safe-memory` | ch03 / `ch03.s05.roylott-room` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 44 | `Only once, years ago. It was full of papers.` | `ch03.s05.helen.safe-memory__A.mp3`; `ch03.s05.helen.safe-memory__B.mp3` |
| 10 | Skupina 3 | 111 | `ch03.s05.helen.cat-in-safe` | ch03 / `ch03.s05.roylott-room` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 24 | `No. What a strange idea!` | `ch03.s05.helen.cat-in-safe__A.mp3`; `ch03.s05.helen.cat-in-safe__B.mp3` |
| 11 | Skupina 3 | 112 | `ch03.s05.helen.animals` | ch03 / `ch03.s05.roylott-room` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 67 | `No, we don't keep a cat. But Dr Roylott has a cheetah and a baboon.` | `ch03.s05.helen.animals__A.mp3`; `ch03.s05.helen.animals__B.mp3` |
| 12 | Skupina 3 | 113 | `ch03.s06.helen.agrees` | ch03 / `ch03.s06.before-nightfall` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 13 | `I will do so.` | `ch03.s06.helen.agrees__A.mp3`; `ch03.s06.helen.agrees__B.mp3` |
| 13 | Skupina 3 | 114 | `ch03.s06.helen.crown` | ch03 / `ch03.s06.before-nightfall` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 11 | `Yes, it is.` | `ch03.s06.helen.crown__A.mp3`; `ch03.s06.helen.crown__B.mp3` |
| 14 | Skupina 3 | 116 | `ch03.s06.helen.move` | ch03 / `ch03.s06.before-nightfall` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 38 | `Yes. I can manage there for one night.` | `ch03.s06.helen.move__A.mp3`; `ch03.s06.helen.move__B.mp3` |
| 15 | Skupina 3 | 117 | `ch03.s06.helen.ask-cause` | ch03 / `ch03.s06.before-nightfall` | Helen Stoner / Megan / `45Ax8wdajmGTaLOJAJwK` | 88 | `You have already made up your mind, Mr Holmes. Please tell me what caused Julia's death.` | `ch03.s06.helen.ask-cause__A.mp3`; `ch03.s06.helen.ask-cause__B.mp3` |

**Součet:** 15 momentů / 782 znaků / 30 plánovaných variant. Každá frontová položka je `PRODUCTION`, aktuálně `NOT_GENERATED` a nepokryta v M11.14M.

### Rozdělení podle postav a scén

Všech 15 replik patří Helen Stoner / Megan. Rozdělení podle scény:

| Kapitola / scéna | Počet momentů | Znaky |
|---|---:|---:|
| ch03 / `ch03.s02.old-manor` | 2 | 130 |
| ch03 / `ch03.s03.three-windows` | 2 | 101 |
| ch03 / `ch03.s04.unusual-details` | 2 | 224 |
| ch03 / `ch03.s05.roylott-room` | 4 | 167 |
| ch03 / `ch03.s06.before-nightfall` | 5 | 160 |
| **Celkem** | **15** | **782** |

Skupiny: pilot = sekvence 115 (1 moment / 10 znaků); skupina 2 = sekvence 103–109 (7 / 487 znaků); skupina 3 = sekvence 110–114 a 116–117 (7 / 285 znaků).

## 3. Kreditový rozpočet

Byly provedeny pouze dokumentované odhady `creative_generate_speech(estimate_only=true)` s modelem `eleven_v3`, schváleným Helen/Megan Voice ID a dvěma variantami pro pilot a skupiny 2–3. Čtvrtý odhad oceňuje rezervu jedné dodatečné varianty na každý z 15 momentů. Konektor výslovně potvrdil „nothing was generated and nothing was charged“.

| Rozsah | Textové znaky na jednu variantu | Varianty | Odhad kreditů | Odhad ceny konektoru |
|---|---:|---:|---:|---:|
| Pilot, sekvence 115 | 10 | 2 | 19.9980 | $0.36360 |
| Skupina 2, sekvence 103–109 | 487 | 14 | 973.9026 | $17.70732 |
| Skupina 3, sekvence 110–114 a 116–117 | 285 | 14 | 569.9430 | $10.36260 |
| **Základní dávka, 15 momentů / 30 výstupů** | **782** | **30** | **1563.8436** | **$28.43352** |
| Opravná rezerva: 1 dodatečný výstup na moment | 782 | 15 | 781.9218 | $14.21676 |
| **Maximum včetně rezervy** |  | **45** | **2345.7654** | **$42.65028** |

**Navržený strop pro případné samostatné schválení:** přesně **2345.7654 kreditů / $42.65028** včetně rezervy. Pilotní samostatná brána má přesný odhad i limit **19.9980 kreditů / $0.36360**. Rezerva není automatické oprávnění k opakování: oprava se zastaví a samostatně předloží autorce. Pokud ElevenLabs v okamžiku výroby nabídne vyšší cenu nebo odhad, výroba se zastaví a vyžádá se nový souhlas.

Odhadní výstupy neposkytují skutečný zůstatek účtu a mezi dostupnými ElevenLabs nástroji není samostatná read-only operace pro načtení kreditu. Zůstatek je tedy **neověřený**. USD částky jsou aktuální ceny vrácené připojeným odhadním nástrojem, ne veřejný ceník ani potvrzení platby.

### Evidence odhadů a vedlejší efekt

Konektor při čtyřech odhadech vrátil `flow_created=true`, tedy založil čtyři prázdné Flow kontejnery obsahující pouze odhadní uzly. Neobsahují vygenerované audio, nemají Generation ID a nebyly účtovány kredity. ID jsou zaznamenána pro dohledatelnost; kontejnery se nemažou ani nepoužívají k výrobě.

| Účel odhadu | Flow ID | Node ID |
|---|---|---|
| Pilot, dvě varianty | `tkeK8YZJxP0eQ6LBxTyZ` | `HfNRkBqUFvx5LfvCkqpI` |
| Skupina 2, dvě varianty | `XQKEH4yky1yEb0wqXMHY` | `jqopJTWY2dQH2EbMilpR` |
| Skupina 3, dvě varianty | `fX9kb09F1GcUPI6Yji9n` | `LKzRwrBFVydZoTAOptUO` |
| Opravná rezerva, jedna varianta na moment | `c629TagvE8KsbnyJb3QZ` | `3l6z56YEwEGruzXixmbM` |

Pro cenový odhad byl každý plánovaný přesný `tts_input_text` započítán jednou v součtu znaků a dvojnásobně pro A/B; texty se při odhadu pouze spojily bez vložených znaků, aby se zachoval přesný počet znaků a model i hlas zůstaly totožné. Samostatné výrobní požadavky musí po autorizaci používat přesné jednotlivé řádky z tabulky výše.

## 4. Bezpečný postup Flow, výběr a stažení

M11.14C–M11.14K dokládají tento postup:

1. Po výslovném schválení pilotu použít konektor GPT → ElevenLabs s parametry modelu/hlasu/textu a `generations_count=2`; uchovat vrácené Flow ID, node ID, session IDs a všechna Generation ID do samostatného manifestu Batch 07.
2. Stav a výsledky lze číst dokumentovanými `creative_get_flow_run_status` a `creative_show_flow_results`, pokud jsou známa původní session IDs. Tyto identifikátory vytvoření a evidence se zapisují do manifestu včetně jednotlivých variant; pořadí výsledků se nikdy nepoužije jako mapování A/B.
3. U předchozího Flow 77 bylo přes dokumentované read-only výsledky dostupné dokončené audio a krátkodobé podepsané download URL. Pokus o stažení v prohlížeči skončil `ERR_BLOCKED_BY_CLIENT`. Tento neúspěšný pokus se nebude opakovat stejným způsobem. M11.14K naproti tomu potvrzuje funkční ruční stažení z oficiální karty Flow autorkou pro vybraných 20 MP3.
4. Pro Batch 07 je proto bezpečný plánovaný fallback: autorka poslechne A/B v původním Flow, označí konkrétní kartu v Batch 07 checklistu a přes oficiální Download stáhne pouze 15 vybraných MP3. Do exportu se uloží moment, Flow, pracovní pozice karty a potvrzení autorky. Generation ID se připojí jen z doložených metadat nebo přímého záznamu; při chybějícím důkazu zůstane `UNKNOWN` / `AUTHOR-ATTESTED SELECTED CARD`, nikoli odvození z pořadí.
5. Původní soubory zůstanou v Downloads. Batch 07 takeover má pouze kopírovat, nikdy přesouvat či přejmenovávat originály. Záznam musí spojit zdrojovou cestu, autorčino potvrzení vybrané karty, Flow/Generation ID podle dostupných důkazů, hash a QA stav. Nejasné soubory zůstávají v karanténě.

Dosavadní podklady neposkytují samostatnou dokumentovanou historii pro stažení „podle Generation ID“. Automatický přenos přes dočasný podepsaný URL zatím není spolehlivý. Bezpečnou cestou je proto pouze oficiální tlačítko Download po autorčině poslechu. Autorčino potvrzení výběru je důkazem její volby karty; samo o sobě není kryptografickým důkazem mapování karty na Generation ID.

Aktuální schéma `creative_generate_speech` přijímá text, model, Voice ID, počet variant a případně Flow/view identifikátory. Nemá parametry pro Stability, bitrate ani vzorkovací frekvenci. Tyto hodnoty tedy nelze tímto konektorem nastavit a nesmějí být vykázány jako aplikované.

### Batch 07 oddělená evidence

Před první autorizovanou generací má vzniknout samostatný manifest se 30 sloty (moment, A/B, Flow ID, node ID, session ID, Generation ID, stav dokončení, source/download path, SHA-256, MPEG QA a FULL_DECODE_QA). Výběr musí používat nový identifikátor a vlastní lokální namespace, například:

```text
BATCH_ID = speckled-band-batch-07-20261023
STORAGE_KEY = sherlock-holmes:speckled-band-batch-07-20261023:selection:v1
```

HTML výběr má použít stejnou ověřenou implementaci a pravidla z M11.13F/Batch 06, pouze s daty Batch 07 a jedinečným namespace; nesmí se měnit Batch 06 soubory ani úložiště. Všechny volby začínají `UNSELECTED`; export obsahuje přesně 15 momentů a `import_authorized=false`. Checklist a takeover musí kontrolovat 15 jedinečných momentů/Flow ID, selected card, duplicity a hash; nesmí automaticky přepisovat cíle. Toto jsou přípravné požadavky pro vlastní Batch 07 studio, nikoli nové generování.

## 5. Technické preflight kontroly

- **FFmpeg:** `Get-Command ffmpeg` jej v aktuálním systému nenašel a v dosavadním preflightu nebyl potvrzen v projektových nástrojích. M11.14L používal dočasnou kopii ověřeného buildu, která byla následně odstraněna. Před QA nových MP3 se má zopakovat důvěryhodný postup M11.13E: odkaz z oficiální stránky FFmpeg, ověření SHA-256 archivu proti publikovanému součtu, dočasné spuštění bez změny PATH a odstranění dočasných souborů. Žádný program nebyl nyní stažen ani spuštěn.
- **MP3 QA:** nejprve ověřit bajtovou velikost, duplicitní SHA-256 a MPEG Layer III rámce; potom plné dekódování `ffmpeg -v error -i <file> -f null -`. Výsledek `FULL_DECODE_QA=PASS` vyžaduje návratový kód 0 bez chyb. QA soubory a evidence zůstanou v samostatném pracovním adresáři Batch 07.
- **Obnova:** uchovat vstupní manifest/export a předimportní snapshot. Před případným importem vytvořit nový restore point a přesně ověřit cílové cesty proti frontě. Import je samostatná budoucí brána a není součástí tohoto plánu.

## 6. Záloha a ochrana audio souborů

Report M11.14M uvádí Batch 06 zálohu `C:\Users\mulle\source\The-Speckled-Band-Audio-Backup-20261023-Batch06`, 171 souborů v inventáři a nezávislou kontrolu všech 171 SHA-256. Zálohy M11.12G (`...Audio-Backup-20261022`) a M11.13G (`...Audio-Backup-20261022-Batch05`) existují a mají manifesty. Žádný jejich obsah nebyl v této fázi čten k přepisu ani změněn.

Kontrola dostupných disků ukázala připravený pevný disk C:; `G:\` je pevný disk, ale není aktuálně dostupný (`IsReady=false`). Není proto potvrzeno jiné připojené fyzicky nezávislé úložiště. Druhou kopii poslední zálohy lze plánovat až po připojení ověřeného externího disku nebo jiného schváleného cíle. Nic nebylo nahráno ani zkopírováno. Audio je v `artifacts/` a není samostatně chráněno Git změnovým diffem; ochranu zajišťují oddělené zálohy s hashi. Bez připojené nezávislé kopie existuje riziko poruchy stejného fyzického disku C:.

## 7. Git a WIP

Aktivní checkout je `C:\Users\mulle\source\The-Speckled-Band`, větev `feat/m06-visual-integration`, upstream stav při kontrole `[ahead 9]`. Git status už před touto změnou vykazoval rozsáhlé necommitnuté WIP v `artifacts/`, dokumentaci a vizuálních variantách. Audio archiv je v necommitnutém/untracked prostoru `artifacts/`; binární MP3 je proto nutné chránit samostatnými zálohami a SHA-256, nikoli spoléhat na Git. WIP, audio a všechny zálohy byly zachovány. V této fázi nebyly provedeny změny `.gitignore`, cleanup, commit ani push.

## 8. Kontrolní brány

**Brána A – pilotní schválení:** autorka schválí `eleven_v3`, dostupná nastavení, text „Certainly.“, Megan/Voice ID `45Ax8wdajmGTaLOJAJwK` a samostatný strop přesně 19.9980 kreditů. M11.2 zatím nemá formální schválení modelu ani nastavení; hlas Megan je schválen.

**Brána B – ověření pilotu:** ověřit dvě dokončené varianty, jejich Generation ID a Flow, poslech, oficiální stažení konkrétně vybrané karty, autorčino potvrzení, SHA-256, MPEG Layer III a plné dekódování. Pokud nelze soubor spojit s vybranou kartou, zůstat u pilotu a předložit technický problém; žádná náhradní generace.

**Brána C – skupiny 2 a 3:** po PASS pilotu předložit samostatné odhady a získat nové výslovné schválení pro každou sedmičlennou skupinu. Odhady jsou 973.9026 a 569.943 kreditů. Opravy se nespouští automaticky; každá vyžaduje potvrzení z rezervy nebo nový souhlas.

**Brána D – výběr autorkou:** autorka vybere preferovanou kartu přímo ve Flow; export odděleně uloží volbu, Flow a identitu momentu. Generation ID se nesmí přiřadit podle pořadí.

**Brána E – takeover a QA:** převzít pouze 15 vybraných souborů; originály v Downloads zachovat. Ověřit identitu, SHA-256, MPEG, duplicity a FULL_DECODE_QA. Nejasné přiřazení zůstává v karanténě.

**Brána F – import:** vyžaduje další samostatné výslovné schválení autorky. Po importu ověřit očekávané pokrytí 123/123 a vytvořit novou kompletní nezávisle ověřenou zálohu. Import, záloha i publikace zůstávají mimo rozsah M11.15A.

## 9. Přesný návrh zadání M11.15B

> **Schvaluji pouze pilot Batch 07:** dvě varianty textu `Certainly.` pro Audio Moment ID `ch03.s06.helen.window-visible`, queue sequence 115, hlas Helen Stoner / Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`, model `eleven_v3`, přesný odhad a maximální limit **19.9980 kreditů**. Schvaluji použití dostupných výchozích nastavení konektoru; nepodporovaná nastavení nesmí být vydávána za nakonfigurovaná. Tato autorizace se vztahuje jen na pilotní dvě varianty. Neautorizuje skupinu 2, skupinu 3, automatické opravy, import, commit ani push. Po pilotu vyžaduji report bezpečného stažení a QA před dalším rozhodnutím.

Před odesláním tohoto zadání musí autorka vědomě potvrdit také dosud neuzavřenou modelovou a nastavení bránu M11.2. Samotný plán M11.15A ani dřívější Batch 06 schválení není autorizací generace.

## 10. Změny v tomto kroku a stop stav

Vytvořen byl pouze tento plánovací dokument. Kanonický archiv zůstává na 151 MP3 a pokrytí 108/123 podle M11.14M. Původní audio, obě starší zálohy, Batch 06 záloha, výrobní manifesty a existující WIP nebyly změněny. Nebyl proveden import, placená generace, mazání, commit ani push. Čtyři nulově účtované estimate-only Flow kontejnery uvedené výše jsou jediným vedlejším externím efektem cenových odhadů.

**STOP:** M11.15A končí zde. Batch 07 nemá autorizaci k placené generaci. Pilot ani následující skupiny nebudou zahájeny, dokud autorka samostatně nepotvrdí zadání M11.15B a související kreditový limit.
