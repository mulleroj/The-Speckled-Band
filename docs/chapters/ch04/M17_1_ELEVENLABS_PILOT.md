# M17.1 | Odhad hlasových zkoušek IV

Codex potvrdil přihlášení OAuth ke konektoru [ElevenLabs](https://elevenlabs.io/docs/eleven-api/resources/mcp-server). Účet při kontrole pokrýval celý odhad. Živé vyhledávání potvrdilo shodu obou ID s obsazením II a III. Jde o jeden odhad pro každou ze tří položek [pilotní fronty](../ch05/ELEVENLABS_PILOT.jsonl). Odhad není schválením výroby.

- Watson v obou polohách používá Joshua – Calm British Male.
- Holmes používá James – Professional British Male.
- Model eleven_v3, výstup mp3_44100_128, dvě varianty každé věty. Texty, model a hlasy byly zkontrolovány čtením vytvořených uzlů.

| ID repliky | Hlas | Flow ID | Node ID | Odhad kreditů za obě varianty |
| --- | --- | --- | --- | ---: |
| `ch04.s01.narrator.01` | Joshua | `op8nBcB1RtDCOFEPYHei` | `I1X1Vgo220qTgYAyk3TI` | 148,9851 |
| `ch04.s01.holmes.03` | James | `MD6vDvhrnBmVTlH7atpM` | `bnvNLSFYqT3tjwmc1qTk` | 76,9923 |
| `ch04.s01.watson.04` | Joshua | `RkEfB3tOyoKnSVJQynsS` | `gc2WswY5AjTjMXmHrP6Q` | 10,9989 |

Celkem 236,9763 kreditu za šest nahrávek. Volání creative_generate_speech s estimate_only=true vytvořilo tři pracovní návrhy. Konektor výslovně potvrdil nulovou útratu i nulovou výrobu při odhadu. Pro pokračování použít uvedené uzly, znovu ověřit cenu a stav a vyhnout se duplicitnímu spuštění. Pro celou kapitolu ani kapitolu V nebyla cena ověřena.

## Výsledek po schválení zkoušek

Autorka potvrdila šest ukázek s limitem 237 kreditů bez placeného opakování. Před spuštěním tří dvojic proběhlo nové ověření prázdných uzlů, modelu, hlasů, přesného textu a odhadu. U každé dvojice proběhlo právě jedno placené spuštění. Všech šest generací skončilo ve stavu completed. Konektor vykázal součet cen nahrávek 236,9763 kreditu. Počítadlo spotřeby účtu se změnilo z 0 na 234. Tyto dva různé údaje nelze sčítat.

[Poslech včetně referencí z kapitoly III](../../previews/hlasy-IV.html) · [Manifest původních MP3 a SHA-256](../../artifacts/m17-1-voice-pilot/manifest.json)

Varianty A a B jsou seřazené podle pořadí relací při spuštění, nikoli podle okamžiku dokončení. Všechny soubory mají různé otisky SHA-256. Bajty načtené přes místní server odpovídají staženým MP3.

| Blok | A | B | Poslechové doporučení |
| --- | ---: | ---: | --- |
| Watson vypravěč | 10,72 s | 11,20 s | B má zřetelnější jméno Roylott. Přízvuk obou verzí se trochu liší od poslední věty v III. |
| Holmes | 5,28 s | 4,88 s | A dává varování delší pauzu. |
| Watson v dialogu | 0,88 s | 0,96 s | A je stručná a pohotová. Obě jsou srozumitelné. |

Chrome dekódoval všech devět souborů včetně tří referencí. U žádného nového souboru naměřená absolutní špička nedosáhla 1. V dočasném profilu ověřeno pořadí všech šesti, závěrečné porovnání III → A → B, zastavení a obnovení zkušební volby po načtení. Kontrola šířek 320 a 390 px a vizuální kontrola na 1260 px. Samotné volby zůstávají v prohlížeči. Odkaz „Přehrát výběr v první scéně IV“ otevírá místní trasu `/?chapter=ch04&devProduction=ch04&rehearsal=1&listen=1`. Náhled používá pouze A nebo B pro odpovídající ID, text a soubor. Volba „Ani jedna“ i nevyplněný výběr ponechají text bez nahrávky. Náhled nevytváří ani nemění herní pozici. Ukázky nebyly zařazeny do herního manifestu a další výroba nebyla spuštěna.

