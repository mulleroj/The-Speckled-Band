# M11.14C — Batch 06: Recovery report

**Režim:** READ-ONLY RECOVERY / NO PAID GENERATION  
**Větev:** `feat/m06-visual-integration`  
**Kanonický archiv a import:** beze změny / neproveden

## Výsledek obnovy

Z reportu M11.14B a uložených dat běhů dohledáno **40/40 Generation ID** v 20 dvojicích. Pro každou dvojici je záznam M11.14B svázal s jedním Audio Moment ID podle jedné výrobní položky. Pořadí uvnitř dvojice **nepovažuji za důkaz označení A/B**; všech 40 variantních štítků proto zůstává `UNKNOWN`.

Jediný lokální MP3 je `C:\Users\mulle\Downloads\New tts node (4).mp3`, 405 871 bajtů, SHA-256 `536A774551C69EB3519979006481EE1909BD7AE67552A09B53790A925FB033D5`. Zachovaný Windows `Zone.Identifier` obsahuje Generation ID `akyEcZdHly2Azf3v3VQM` a odpovídající session ID `ytUDLYlp9yoU77E0etV1`; podle výrobního reportu je to jedna z variant momentu sekvence 77 `ch02.s06.narration.s06Departure.01`. **A/B přiřazení zůstává UNKNOWN.** Soubor zůstává nepřejmenovaný a v Downloads jako karanténa; nepřesouval jsem jej.

MPEG kontrola po přeskočení ID3v2 hlavičky: **MPEG-1 Layer III, 930 souvislých rámců, 44,1 kHz, 388 701 bajtů rámců, 0 koncových bajtů** — strukturální kontrola PASS. V prostředí nejsou dostupné `ffmpeg`, `ffprobe`, `mpg123` ani `mpg321`; plné dekódování nebylo provedeno. Soubor tedy není označen jako plně technicky ověřený.

| Metrika | Stav |
|---|---:|
| Dohledaná Generation ID | 40/40 |
| MP3 skutečně přítomné lokálně | 1/40 |
| MPEG struktura PASS | 1/40 |
| Plné dekódování PASS | 0/40 |
| Bezpečně přiřazeno k Audio Moment ID | 1/40 |
| Bezpečně přiřazeno ke konkrétnímu A/B | 0/40 |
| Stále bez lokálního souboru | 39/40 |

## Generation ID a stav každé varianty

| Queue seq. | Audio Moment ID | Varianta | Generation ID | Stav obnovy |
|---:|---|---|---|---|
| 77 | `ch02.s06.narration.s06Departure.01` | UNKNOWN | `FPMHiH62AWeXhnVeTsoR` | Hotový výstup a signed URL obnoveny; stažení zablokováno prohlížečem |
| 77 | `ch02.s06.narration.s06Departure.01` | UNKNOWN | `akyEcZdHly2Azf3v3VQM` | Karanténa; MP3 strukturálně ověřeno |
| 78 | `ch03.s01.narration.arrival` | UNKNOWN | `eQ70vCXcwdM04IMVjFDU` | Nedostupné lokálně |
| 78 | `ch03.s01.narration.arrival` | UNKNOWN | `7DAG9JBkjesN2mJbuU0L` | Nedostupné lokálně |
| 79 | `ch03.s01.narration.house` | UNKNOWN | `VzjI9V0AbX0x1JjGlFxA` | Nedostupné lokálně |
| 79 | `ch03.s01.narration.house` | UNKNOWN | `wgK4bTz6GuClakEQ74cI` | Nedostupné lokálně |
| 80 | `ch03.s01.narration.path` | UNKNOWN | `OD4ZsIUFOcjmF3WLnXmG` | Nedostupné lokálně |
| 80 | `ch03.s01.narration.path` | UNKNOWN | `qwfg7A1NEv1nJgSDpetT` | Nedostupné lokálně |
| 81 | `ch03.s02.narration.meet` | UNKNOWN | `irLKsg6D4FLecDTsHyTT` | Nedostupné lokálně |
| 81 | `ch03.s02.narration.meet` | UNKNOWN | `Vqz6RqoWg3F37KrC64SN` | Nedostupné lokálně |
| 82 | `ch03.s02.narration.exterior` | UNKNOWN | `tbCV6HKxaZipsu4bMHm0` | Nedostupné lokálně |
| 82 | `ch03.s02.narration.exterior` | UNKNOWN | `PnubpcT7hwAoyV8T6Z8Z` | Nedostupné lokálně |
| 83 | `ch03.s03.narration.windows` | UNKNOWN | `cLBb25yQKwrzBo5c66M9` | Nedostupné lokálně |
| 83 | `ch03.s03.narration.windows` | UNKNOWN | `GMVhUPnhyiF501AL2ay1` | Nedostupné lokálně |
| 85 | `ch03.s03.narration.entry` | UNKNOWN | `DBDO8gwColx2emp04utw` | Nedostupné lokálně |
| 85 | `ch03.s03.narration.entry` | UNKNOWN | `IscLrgPu0kxzGvV6oFLC` | Nedostupné lokálně |
| 86 | `ch03.s04.narration.room` | UNKNOWN | `gWjIhoSqJUoPahnibAdn` | Nedostupné lokálně |
| 86 | `ch03.s04.narration.room` | UNKNOWN | `MHKEBe2r7yN2XNOJLo8O` | Nedostupné lokálně |
| 87 | `ch03.s04.narration.rope-test` | UNKNOWN | `fhAQab9Er8kLlYlTU1vP` | Nedostupné lokálně |
| 87 | `ch03.s04.narration.rope-test` | UNKNOWN | `uPXsTTv3nK75xLl0MBfY` | Nedostupné lokálně |
| 88 | `ch03.s04.narration.question` | UNKNOWN | `fxRrbJHnuutYXBfNX2AY` | Nedostupné lokálně |
| 88 | `ch03.s04.narration.question` | UNKNOWN | `bUnPrXj87U0PFickurNi` | Nedostupné lokálně |
| 89 | `ch03.s05.narration.enter` | UNKNOWN | `O1jioReIKYu58Lnnpi49` | Nedostupné lokálně |
| 89 | `ch03.s05.narration.enter` | UNKNOWN | `FTrpg3jhYVHQaYCBcDYp` | Nedostupné lokálně |
| 90 | `ch03.s05.narration.milk` | UNKNOWN | `Qr7nIca31rDzuTUg4qDb` | Nedostupné lokálně |
| 90 | `ch03.s05.narration.milk` | UNKNOWN | `1Rpdjq9fzDc1RvxqXQ2N` | Nedostupné lokálně |
| 91 | `ch03.s05.narration.chair` | UNKNOWN | `BK3G94VYweoJmWCDWeGf` | Nedostupné lokálně |
| 91 | `ch03.s05.narration.chair` | UNKNOWN | `jUQRHWgBvCAtPPMsl914` | Nedostupné lokálně |
| 92 | `ch03.s05.narration.chair-limit` | UNKNOWN | `aU9dvSC4L4xcAH3E9xwv` | Nedostupné lokálně |
| 92 | `ch03.s05.narration.chair-limit` | UNKNOWN | `LhcUPoKlpHWNYzqOiqwP` | Nedostupné lokálně |
| 93 | `ch03.s05.narration.lash` | UNKNOWN | `NOHJsxs42MjzxpZzMDP3` | Nedostupné lokálně |
| 93 | `ch03.s05.narration.lash` | UNKNOWN | `uIFJxNyC87bajOD0Mcaq` | Nedostupné lokálně |
| 94 | `ch03.s06.narration.lawn` | UNKNOWN | `o27GH4JS4f53KelvHj1L` | Nedostupné lokálně |
| 94 | `ch03.s06.narration.lawn` | UNKNOWN | `m8pKgGKjSgYYf1OrE03t` | Nedostupné lokálně |
| 95 | `ch03.s06.narration.crown` | UNKNOWN | `ZFPIbjTUk6Q254ShGP1z` | Nedostupné lokálně |
| 95 | `ch03.s06.narration.crown` | UNKNOWN | `tWPayNaNrtS9HEvhrsSG` | Nedostupné lokálně |
| 101 | `ch03.s02.helen.realizes` | UNKNOWN | `9pfvyQL8XmpXcBNkZTmW` | Nedostupné lokálně |
| 101 | `ch03.s02.helen.realizes` | UNKNOWN | `5d4gnCkrmdEVyOe3Wkjw` | Nedostupné lokálně |
| 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | UNKNOWN | `ey20SXcGLB4tAdgV8k3j` | Nedostupné lokálně |
| 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | UNKNOWN | `3ttOZLrXu3oPUblhezQ5` | Nedostupné lokálně |

## Co dovoluje připojení GPT → ElevenLabs

Dostupné dokumentované read-only operace jsou `creative_get_flow` (uzly a jejich stav) a `creative_show_flow_results` (obnoví výstupy, pokud jsou předána původní `session_ids`). `creative_show_flow_results` byl použit pouze pro běh 77, jehož dva session ID byly zachované. Odpověď potvrdila oba výstupy jako `completed`, vrátila jejich Generation ID, přesné vstupní zadání, model `eleven_v3`, hlas Joshua a dočasné signed download URL. Přímý pokus o stažení první varianty z URL v prohlížeči skončil `ERR_BLOCKED_BY_CLIENT`; stejný pokus nebudu opakovat. Neproběhla žádná generace ani nové účtování.

Pro běhy 78–102 nebyly původní session ID nalezeny v reportu ani v lokálních záznamech. `creative_get_flow` pro Flow 78 potvrdil dokončený TTS uzel, ale neposkytl session ID, Generation ID výstupů ani download URL. `creative_show_flow_results` tedy nelze bezpečně zavolat pro tyto běhy. Připojení nemá samostatnou dokumentovanou operaci „download by Generation ID“ ani historii generací; žádný jiný ElevenLabs history konektor mezi dostupnými nástroji není.

Signed URL vrácené pro běh 77 mají expiraci dvě hodiny od vytvoření (údaj v URL). Jejich platnost se nemá předpokládat po expiraci. Přes tento běh bylo potvrzeno, že již vygenerované soubory lze znovu získat, pokud jsou k dispozici původní session ID; automatické lokální stažení ale zde blokuje prohlížeč. Zbývající 39 audio nelze stáhnout pouze z Generation ID pomocí dostupného konektoru.

V právě otevřeném oficiálním ElevenLabs webovém UI se zobrazila volba **Log in**; prohlížeč nemá přihlášenou relaci. Přihlášení ani použití přihlašovacích údajů jsem neprováděl.

## Ruční krok autorky

1. Přihlásit se sama do oficiálního ElevenLabs účtu v běžném prohlížeči.
2. Otevřít historii generování/TTS a vyhledat každé Generation ID z tabulky. Pokud UI nabízí jen záznamy podle textu nebo data, porovnat přesný text z M11.14A a čas výroby; ID musí být viditelné nebo jinak jednoznačně doložené.
3. Stáhnout existující hotový výstup přes ovládací prvek Download daného historického záznamu. Nepoužívat Generate, Regenerate ani změnu hlasu/modelu.
4. Zachovat stažený soubor a jeho metadata, zapsat Generation ID ze záznamu. Samostatně doložit, zda UI označuje variantu A/B; dokud to neprokáže, ponechat štítek UNKNOWN.
5. Pokud historie není dostupná nebo nelze výstupy identifikovat, obrátit se na podporu ElevenLabs s Generation ID a požádat o obnovu existujících médií; nepoužívat nové generování.

## Ochrana a autorizace

Záznam chyby autorizace v M11.14B byl zachován. Spotřeba 5 197,4802 kreditů zůstává zaznamenaná jako již vzniklá předchozí událost; v tomto recovery kroku nebyly spuštěny placené nástroje ani nová generace. Archiv, 131 MP3, pokrytí 88/123, zálohy M11.12G/M11.13G, původní manifesty a WIP nebyly změněny. Import, mazání, commit ani push neproběhly. Není vytvořen poslechový průvodce, protože 39 souborů není lokálně dostupných a žádná varianta nemá doložený štítek A/B.

