# M11.15H – Batch 07, skupina 1: autorské potvrzení

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum zápisu:** 2026-10-24T14:02:45.476+02:00
**Výsledek:** 7/7 souborů technicky navázáno na Flow / Generation ID v M11.15G; autorka výslovně potvrdila stažení všech sedmi z jí vybraných karet. Jde o AUTHOR_CONFIRMED, nikoli o nezávislý technický či kryptografický důkaz přiřazení karty ke Generation ID.

## Ověření před zápisem

- Původní výběrový JSON obsahuje přesně sedm unikátních momentů a sekvencí 103–109; karty odpovídají potvrzenému výběru: 2, 2, 1, 2, 2, 1, 2.
- SHA-256 výběrového JSON: 07E3A3431D094143B7E9490388B5D1B2439E31F02B92AC135A066578AA8C554E. Původní soubor nebyl změněn.
- Všech sedm zdrojových MP3 v Downloads a sedm pracovních kopií existuje. Aktuální hash zdroje i kopie odpovídá evidenci M11.15G u 7/7.
- Historické FULL_DECODE_QA z M11.15G je PASS u 7/7; protože se bajty od M11.15G nezměnily, výsledek zůstává platný.
- Každý soubor má v M11.15G ověřené Flow ID a Generation ID; přiřazení vychází z metadat Zone.Identifier a read-only evidence Flow, nikoli z pořadí karet.
- Původní výběrový JSON ani MP3 nebyly přepsány.

## Potvrzené soubory

| Sekvence | Audio Moment ID | Karta | Flow ID | Generation ID | Zdrojový MP3 | SHA-256 | FULL_DECODE_QA | Identita karty |
|---:|---|---:|---|---|---|---|---|---|
| 103 | ch03.s02.choice-group.helen-response.stay-near.helen-reply | 2 | x5rAQcjMbzaUIQGVpYUD | f2x2RdstGm8TITgQZj7P | New tts node (28).mp3 | 981839C7D219A94C711570C0223AD109BAA4668447DF709F5988B655F9EB5737 | PASS | AUTHOR_CONFIRMED |
| 104 | ch03.s02.helen.repairs | 2 | oph6zzVuyJVM7YW7ghw6 | Jf3cWtWER98IpsjyxvuA | New tts node (29).mp3 | DB6A34FD5E250DE72B23CAD8C7DC3D5119B7B7217456DF2D3616F81123A86410 | PASS | AUTHOR_CONFIRMED |
| 105 | ch03.s03.helen.map | 1 | rI3gaj0Jn3Mx9cJwMGuB | OogKduYyUYVDJW7KA0PI | New tts node (30).mp3 | B5E02F983195073EDD51091E28EEF29934B4257C55FFCA65409DD6FB8A2EA48E | PASS | AUTHOR_CONFIRMED |
| 106 | ch03.s03.helen.corridor | 2 | 0TRQmG6a7repJQrppEBk | sBce22mkUItTuZT0OPuO | New tts node (31).mp3 | 7528A3F2104704DE231384DB1FECB144161946B8B395D2A5E53A34430759E0D8 | PASS | AUTHOR_CONFIRMED |
| 107 | ch03.s04.helen.rope-belief | 2 | XHmBf0q6cvL0cHe0sTHL | DBou9XY2iOKalNHhs6bF | New tts node (32).mp3 | 1F4F1BCA6634D68624B7BCC2C78EC288CE7EBE497D020D6D90494C3D457A2074 | PASS | AUTHOR_CONFIRMED |
| 108 | ch03.s04.helen.ventilator-date | 1 | VmhvrihRSyHU6rHrsZLc | w851aRr7EMZHwEjWG9y7 | New tts node (33).mp3 | DDA96595F2042BD51DF5FE8B1D36280C960BB2A4113EDCDA7437D1BC8FE96DF3 | PASS | AUTHOR_CONFIRMED |
| 109 | ch03.s05.helen.safe-report | 2 | i1FVAsaB57L62pcJSgtG | xbTHAgVQHH52l0nIM4F7 | New tts node (34).mp3 | 86D0084AD71112DA19FA961E57A43C73C639646340BD3583E0968BCD1EB91A4E | PASS | AUTHOR_CONFIRMED |

Pracovní kopie jsou v artifacts/audio-batch-07-group-1-20261024/candidates/; přesné cesty, bajty, session ID a QA údaje jsou v takeover manifestu. Názvy kandidátů stále nesou historický suffix CARD_UNRESOLVED; pracovní kopie nebyly přejmenovány ani nahrazeny. Aktuální evidenční stav AUTHOR_CONFIRMED je zaznamenán v manifestu a potvrzení.

## Rozsah potvrzení

Autorka výslovně uvedla: „Všech sedm MP3 Batch 07, skupiny 1, jsem osobně stáhla přímo z karet, které jsem vybrala v původním výběrovém JSON.“ Toto potvrzení se vztahuje ke konkrétním sedmi souborům M11.15G a uzavírá jejich vazbu na její výběr na úrovni autorčina svědectví. Neprokazuje nezávisle, která karta odpovídá kterému Generation ID. Technická identita generace a autorsky potvrzená identita výběru jsou vedeny odděleně. Import nebyl schválen.

## Stav Batch 07

- Pilot, sekvence 115: vybrán, autorsky potvrzen a technicky ověřen; dosud neimportován.
- Skupina 1, sekvence 103–109: sedm MP3 technicky ověřeno a autorkou potvrzeno; připraveno k budoucímu samostatně autorizovanému importu.
- Skupina 2, sekvence 110–114 a 116–117: nevygenerována.
- Kanonické pokrytí: 108/123.
- Kanonický archiv: 151 MP3.

Kanonický archiv, pilotní soubor, původní výběrový JSON, zálohy a WIP nebyly změněny. Neproběhla generace, čerpání kreditů, import, commit ani push. Skupina 2 nebyla zahájena.

STOP: M11.15H je dokončeno.

