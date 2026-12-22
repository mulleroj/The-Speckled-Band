# M11.14B – Batch 06: Report výroby (neúplné předání)

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-22  
**Větev:** `feat/m06-visual-integration`  
**Plán:** [M11.14A](M11_14A_BATCH_06_PRODUCTION_PLAN.md)

## Stav

Proběhlo 20 volání GPT → ElevenLabs s modelem `eleven_v3`, vždy požadovány dvě varianty. Konektor u každého volání vykázal dvě úspěšná spuštění; vzniklo 40 Generation ID. Skutečně vykázaná spotřeba činí **5197.4802 kreditů**, tedy pod stropem 5 198 kreditů o **0.5198 kreditu**.

**Autorizace:** Zadání M11.14B říkalo, že samotné předání zadání není autorizací platby a výroba smí nastat pouze po výslovném potvrzení limitu. Předchozí asistent považoval podmíněné znění za splnění této podmínky a výrobu provedl. V tomto reportu zaznamenávám, že k provedení došlo; nepřepisuji tím tuto instrukci ani její nejednoznačnost.

| Queue seq. | Audio Moment ID | Účtováno kreditů | Generation ID (výstupní pořadí z běhu) |
|---:|---|---:|---|
| 77 | `ch02.s06.narration.s06Departure.01` | 539.9460 | `FPMHiH62AWeXhnVeTsoR` / `akyEcZdHly2Azf3v3VQM` |
| 78 | `ch03.s01.narration.arrival` | 509.9490 | `eQ70vCXcwdM04IMVjFDU` / `7DAG9JBkjesN2mJbuU0L` |
| 79 | `ch03.s01.narration.house` | 339.9660 | `VzjI9V0AbX0x1JjGlFxA` / `wgK4bTz6GuClakEQ74cI` |
| 80 | `ch03.s01.narration.path` | 253.9746 | `OD4ZsIUFOcjmF3WLnXmG` / `qwfg7A1NEv1nJgSDpetT` |
| 81 | `ch03.s02.narration.meet` | 103.9896 | `irLKsg6D4FLecDTsHyTT` / `Vqz6RqoWg3F37KrC64SN` |
| 82 | `ch03.s02.narration.exterior` | 417.9582 | `tbCV6HKxaZipsu4bMHm0` / `PnubpcT7hwAoyV8T6Z8Z` |
| 83 | `ch03.s03.narration.windows` | 187.9812 | `cLBb25yQKwrzBo5c66M9` / `GMVhUPnhyiF501AL2ay1` |
| 85 | `ch03.s03.narration.entry` | 369.9630 | `DBDO8gwColx2emp04utw` / `IscLrgPu0kxzGvV6oFLC` |
| 86 | `ch03.s04.narration.room` | 439.9560 | `gWjIhoSqJUoPahnibAdn` / `MHKEBe2r7yN2XNOJLo8O` |
| 87 | `ch03.s04.narration.rope-test` | 83.9916 | `fhAQab9Er8kLlYlTU1vP` / `uPXsTTv3nK75xLl0MBfY` |
| 88 | `ch03.s04.narration.question` | 317.9682 | `fxRrbJHnuutYXBfNX2AY` / `bUnPrXj87U0PFickurNi` |
| 89 | `ch03.s05.narration.enter` | 239.9760 | `O1jioReIKYu58Lnnpi49` / `FTrpg3jhYVHQaYCBcDYp` |
| 90 | `ch03.s05.narration.milk` | 123.9876 | `Qr7nIca31rDzuTUg4qDb` / `1Rpdjq9fzDc1RvxqXQ2N` |
| 91 | `ch03.s05.narration.chair` | 163.9836 | `BK3G94VYweoJmWCDWeGf` / `jUQRHWgBvCAtPPMsl914` |
| 92 | `ch03.s05.narration.chair-limit` | 125.9874 | `aU9dvSC4L4xcAH3E9xwv` / `LhcUPoKlpHWNYzqOiqwP` |
| 93 | `ch03.s05.narration.lash` | 205.9794 | `NOHJsxs42MjzxpZzMDP3` / `uIFJxNyC87bajOD0Mcaq` |
| 94 | `ch03.s06.narration.lawn` | 205.9794 | `o27GH4JS4f53KelvHj1L` / `m8pKgGKjSgYYf1OrE03t` |
| 95 | `ch03.s06.narration.crown` | 279.9720 | `ZFPIbjTUk6Q254ShGP1z` / `tWPayNaNrtS9HEvhrsSG` |
| 101 | `ch03.s02.helen.realizes` | 227.9772 | `9pfvyQL8XmpXcBNkZTmW` / `5d4gnCkrmdEVyOe3Wkjw` |
| 102 | `ch03.s02.choice-group.helen-response.listen.helen-reply` | 57.9942 | `ey20SXcGLB4tAdgV8k3j` / `3ttOZLrXu3oPUblhezQ5` |

## Stažení a technické ověření

Stažen byl pouze jeden soubor: `C:\Users\mulle\Downloads\New tts node (4).mp3` (405 871 B; čas souboru 2026-10-22 20:37:49). SHA-256: `536A774551C69EB3519979006481EE1909BD7AE67552A09B53790A925FB033D5`. Jeho MPEG struktura a plné dekódování nebyly ověřeny. Soubor není přejmenován ani přiřazen k momentu či variantě, protože zachované podklady neumožňují bezpečně prokázat mapování názvu souboru na konkrétní Generation ID. Zbývajících **39 MP3 nebylo staženo**. Počet úspěšně ověřených MP3: **0/40**.

U běhů 78–102 (20 položek dávky) chybí v zachovaných lokálních předávacích datech `session_id`/ `session_ids`, které konektor vyžaduje k obnovení výsledků. Pouhý Flow ID zobrazuje prázdný TTS uzel. Spuštění uzlu by znamenalo novou zpoplatněnou generaci; nebylo provedeno. Zbývající soubory proto nyní nelze tímto bezpečným postupem stáhnout a ověřit.

## Poslechový průvodce a výběry

Průvodce Batch 06 nebyl vytvořen: bez 40 správně spárovaných místních MP3 by nebyl použitelný a mohl by chybně přiřadit varianty. Existující průvodce Batch 05 a jeho úložiště zůstaly beze změny. Pro budoucí Batch 06 je určen samostatný namespace `sherlock-holmes:speckled-band-batch-06-20261022:selection:v1`, ale žádný Batch 06 průvodce ani záznam rozhodnutí zatím neexistuje. Všechny momenty zůstávají **UNSELECTED**; nebyl vytvořen export rozhodnutí.

## Zachování projektu

Nebyl proveden import, přepis ani mazání MP3 v kanonickém archivu, úprava záloh, změna výrobních manifestů, commit ani push. Jediný stažený soubor zůstává v uživatelském Downloads a mimo kanonický archiv. Existující WIP a předchozí zálohy nebyly záměrně měněny. Git status obsahoval již před zahájením tohoto pokračování rozsáhlé necommitnuté WIP; tato zpráva je nový necommitnutý soubor.

## Další bezpečný bod

Výroba stojí; nebudu opakovat placená volání ani vydávat neověřené MP3 za připravené. K dokončení je potřeba obnovit výsledky všech 40 Generation ID způsobem, který zachová jednoznačné mapování na moment a A/B, nebo získat původní session tokeny z běhů. Poté lze stáhnout, ověřit soubory a připravit průvodce, přičemž autorčin výběr zůstane nutným dalším krokem. Import, commit a push zůstávají neprovedeny.

