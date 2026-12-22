# M11.15B – Batch 07: Příprava autorizace pilotu

**Projekt:** Sherlock Holmes – The Speckled Band
**Datum:** 2026-10-23
**Větev:** `feat/m06-visual-integration`
**Stav:** PŘIPRAVENO K SAMOSTATNÉMU SCHVÁLENÍ; BEZ GENERACE

## 1. Rozhodnutí o konfiguraci

M11.2 schvaluje hlasové obsazení a pokrytí, ale výslovně ponechává `TTS MODEL APPROVED = NOT YET`, `GENERATION SETTINGS APPROVED = NOT YET`, `ACCOUNT / CREDITS VERIFIED = NOT YET` a `PAID AUDIO GENERATION AUTHORIZED = NO`. Tato brána platí i přes pozdější úspěšné produkční dávky; zpětně ji nepovažuji za uzavřenou.

Batch 05 i Batch 06 pracovaly přes GPT → ElevenLabs s modelem `eleven_v3`. M11.14B potvrzuje 20 volání a 40 výstupů Batch 06 pod tímto modelem. Pro Heleniny položky v této dávce (sekvence 101–102) vykazuje výrobní report spotřebu a Generation ID; zdrojová fronta a M11.2 určují roli Helen Stoner a schválený Voice ID Megan `45Ax8wdajmGTaLOJAJwK`. M11.13G a M11.14M potvrzují pozdější výběr a import schválených variant, nikoli nové schválení modelu nebo parametrů.

**Doporučení:** pro jednorázový pilot zachovat model `eleven_v3` a schválený hlas Megan se stejným Voice ID. Jde o nastavení navazující na dosavadní doloženou výrobní praxi; před generováním musí autorka výslovně schválit jeho použití pro pilot.

Aktuální schéma GPT → ElevenLabs zpřístupňuje text, model, Voice ID a počet variant. Nezpřístupňuje parametry Stability, bitrate ani vzorkovací frekvenci. Nelze doložit, že by tyto hodnoty byly v konektoru nastaveny. U pilotu lze schválit pouze skutečně dostupné výchozí nastavení konektoru; žádná konkrétní hodnota Stability, bitrate či frekvence se nepředpokládá ani nevykazuje jako nakonfigurovaná. M11.14M zaznamenává u stažených MP3 výstupní vzorkovací frekvenci 44,1 kHz; to není důkaz požadované ani nastavované frekvence při generování.

## 2. Přesný pilotní záznam

| Pole | Hodnota |
|---|---|
| Kanonická fronta | `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl` |
| Queue sequence | `115` |
| Audio Moment ID | `ch03.s06.helen.window-visible` |
| Kapitola / scéna | `ch03` / `ch03.s06.before-nightfall` |
| Role / postava | `HELEN_STONER` / Helen Stoner |
| Hlas / Voice ID | Megan / `45Ax8wdajmGTaLOJAJwK` |
| Přesný `tts_input_text` | `Certainly.` |
| Délka | 10 znaků |
| Model navržený pro pilot | `eleven_v3` |
| Varianty | 2 |
| Plánované názvy | `ch03.s06.helen.window-visible__A.mp3`; `ch03.s06.helen.window-visible__B.mp3` |
| Dosavadní stav fronty | `PRODUCTION`; `NOT_GENERATED`; model `NOT_APPROVED` |

Hodnoty byly ověřeny v záznamu sekvence 115 v kanonické JSONL frontě a v plánu M11.15A. Zdrojový text obsahuje vnější typografické uvozovky; TTS vstup je přesně `Certainly.` podle transformace definované frontou (odstranění pouze těchto vnějších uvozovek). Zdrojová replika ani její interpunkce se dále neupravuje.

## 3. Kreditový limit

M11.15A zaznamenává předchozí dokumentovaný požadavek `creative_generate_speech(estimate_only=true)` pro tento pilot:

- 10 znaků na jednu variantu, dvě varianty;
- odhad konektoru: **19.9980 kreditů**;
- cena uvedená konektorem: **$0.36360**;
- konektor potvrdil, že odhad negeneroval audio a neúčtoval kredity.

Odhad je převzat z M11.15A; nové odhadovací volání nebylo provedeno, protože již zaznamenané volání vytvořilo prázdný Flow kontejner `tkeK8YZJxP0eQ6LBxTyZ` s uzlem `HfNRkBqUFvx5LfvCkqpI`. Tento kontejner obsahuje pouze odhadní uzel a nemá Generation ID. V této přípravné fázi jej znovu nepoužíváme ani nespouštíme.

**Navržený nepřekročitelný limit pilotu: 19.9980 kreditů.** To je přesný zaznamenaný odhad; nezaokrouhluji jej na vyšší počet kreditů. Pokud by konektor před výrobou ukázal odhad nad tímto limitem nebo neuměl tento limit bezpečně dodržet, výroba se zastaví a bude vyžádáno nové rozhodnutí. Uvedená částka v USD je výstup odhadovacího konektoru, nikoli ověření aktuální ceny fakturace.

M11.15A neuvádí aktuální zůstatek účtu a dostupné podklady neobsahují nezávislé read-only ověření zůstatku. **Zůstatek tedy zůstává neověřený**; kreditový odhad jej nedokládá.

## 4. Bezpečný postup po případném schválení

1. Vyžádat výslovné autorčino schválení přesně vymezeného pilotu níže; M11.2 ani Batch 05/06 nepředstavují automatickou autorizaci této výroby.
2. Před výrobou ověřit v GPT → ElevenLabs dostupný účet, aktuální estimate pro dvě varianty a vybraný model/Voice ID. Pokračovat jen pokud odhad nepřekročí 19.9980 kreditů a nedošlo k neobjasněné změně účtu nebo ceny. Tento krok nesmí spustit generation node.
3. Po schválení provést právě jeden GPT → ElevenLabs výrobní požadavek se dvěma variantami, přesným textem `Certainly.`, modelem `eleven_v3` a Voice ID `45Ax8wdajmGTaLOJAJwK`. Zapsat vrácená Flow, node, session a Generation ID do nového manifestu Batch 07. Žádné opakování, regenerace ani náhradní výstup bez nového schválení.
4. Autorka přehraje obě dokončené karty v původním Flow a označí preferovanou kartu. Zachovat vazbu na konkrétní Flow a její potvrzení; označení pořadí karty samo nedokazuje A/B ani mapování na Generation ID.
5. Pro vybranou kartu použít oficiální tlačítko Download v ElevenLabs. M11.14K potvrzuje funkčnost ručního stažení vybraných Batch 06 souborů do Downloads. Originál v Downloads ponechat beze změny; do samostatného pracovního adresáře Batch 07 vytvořit kopii.
6. V evidenci oddělit (a) Generation ID doložené výrobním záznamem, (b) autorčino potvrzení vybrané karty a (c) důkaz identity staženého souboru. Pokud soubor nejde propojit s vybranou kartou důkazem z metadat nebo autorčiným potvrzením, označit jej jako neověřený/karanténní. Nepřiřazovat jej podle názvu, času nebo pořadí stažení.
7. U kopie zaznamenat velikost, SHA-256, duplicitu a MPEG Layer III strukturu; po zajištění důvěryhodného dočasného FFmpeg provést úplné dekódování. M11.15A uvádí, že systémový FFmpeg nebyl dostupný. Převzatý soubor zůstává mimo kanonický archiv a import vyžaduje zvláštní autorizaci.
8. Předložit pilotní report s reálnou spotřebou, Flow/Generation evidencí, autorčiným výběrem a technickou QA. Další skupiny 2 a 3, opravy, import, commit a push vyžadují samostatné rozhodnutí.

## 5. Text navržené samostatné autorizace

> **Schvaluji pouze pilot Batch 07:** dvě varianty přesného TTS vstupu `Certainly.` pro Audio Moment ID `ch03.s06.helen.window-visible`, queue sequence 115, hlas Helen Stoner / Megan / Voice ID `45Ax8wdajmGTaLOJAJwK`, model `eleven_v3`, s nepřekročitelným limitem **19.9980 kreditů**. Schvaluji pouze dostupné výchozí nastavení konektoru, protože Stability, bitrate a vzorkovací frekvenci nelze tímto konektorem nastavit ani doložit. Před generováním musí být aktuální odhad nejvýše 19.9980 kreditů; při vyšším odhadu nebo nejasném účtování se zastav. Tato autorizace platí pouze pro dvě pilotní varianty. Neautorizuje opravy ani další položky Batch 07, import do kanonického archivu, commit ani push. Po pilotu předlož report a vyčkej na nové rozhodnutí.

## 6. Změny a stop stav

V tomto milníku byl vytvořen pouze tento přípravný dokument. Nebyl proveden žádný ElevenLabs odhad ani placená Flow operace; nevzniklo audio a nebyly čerpány kredity. Archiv, fronta, zálohy, manifesty a ostatní existující WIP zůstaly beze změny. Kanonický stav podle M11.14M zůstává **151 MP3 / 108 z 123 momentů**; zbývá 15 momentů. Nebyl proveden import, mazání, commit ani push.

**STOP:** Pilot čeká na samostatné výslovné schválení uvedeného nastavení a limitu. Po předání tohoto přípravného dokumentu se žádná výroba sama nezahájí.
