# M11.15C – Batch 07 pilot report

**Project:** Sherlock Holmes – The Speckled Band  
**Date:** 2026-10-23  
**Branch / HEAD:** `feat/m06-visual-integration` / `d7b137c`  
**Outcome:** STOPPED BEFORE PAID GENERATION — ACTUAL-SPEND CEILING NOT GUARANTEED

## Authorized pilot and preflight

The author authorized only two variants for this pilot, with a hard aggregate spending ceiling of 19.9980 credits. No other Batch 07 moments or variants were authorized.

| Field | Verified value |
|---|---|
| Queue sequence | `115` |
| Audio Moment ID | `ch03.s06.helen.window-visible` |
| Exact TTS input | `Certainly.` |
| Voice | Megan, `45Ax8wdajmGTaLOJAJwK` |
| Model | `eleven_v3` |
| Requested variants | Exactly `2` |
| Requested ceiling | `19.9980` credits |
| Canonical source | `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl`, record 115 |
| Script cross-check | `docs/chapters/ch03/SCRIPT_DRAFT.md`, Helen line `ch03.s06.helen.window-visible` |

The queue record confirms the exact spoken text, 10-character TTS input, speaker Helen, and Megan voice ID. The source line is quoted as “Certainly.”; the queue transformation strips only the paired outer typographic quotation marks.

## Current price-only estimate

A fresh `creative_generate_speech` request was made with `estimate_only=true`, `generations_count=2`, `model_id=eleven_v3`, `voice_id=45Ax8wdajmGTaLOJAJwK`, and prompt `Certainly.`.

- Estimated credits returned: `19.997999999999998` (displayed as 19.9980 when rounded to four decimal places).
- Estimated connector price: `0.3636 USD` (`price_cents=0.3636`).
- Estimated runtime: 5 seconds.
- Connector explicitly reported: “Estimate only — nothing was generated and nothing was charged.”
- Estimate response: `flow_id=eQ0c3AwYsX60fcDbNH7a`, `node_id=WsH1Dn8KNgroo7OK8eDF`, `flow_created=true`.

The estimate operation created an estimate-only Flow container. It contains no audio and no Generation ID. No account balance was exposed by this estimate.

## Stop reason and actions taken

The estimate matches the authorized ceiling only as an estimate. The available generation operation has no hard maximum-charge parameter and the estimate response does not guarantee a cap on actual billing. The requested sufficiently reliable upper bound for actual spend could therefore not be established. Under the author's explicit instruction, production was stopped before any paid generation.

- Paid generation calls: **0**.
- Audio variants generated: **0**.
- Generation IDs: **none**.
- Actual credits charged: **0**, as explicitly stated by the estimate-only response.
- Audio download safety: **not assessed; no audio was generated and no download is available**.
- A/B listening preparation: **not available; no audio was generated**.
- No additional variants or moments were generated.
- No import, commit, or push was performed.

The estimate-only Flow and node IDs above are recorded for provenance; they are not production Flow/Generation evidence. No retry or second estimate was made.

## Stop

M11.15C ends here in a pre-generation stop state. A new authorization would be required if a future operation can enforce or otherwise reliably guarantee that the actual aggregate charge will not exceed 19.9980 credits.

---

## M11.15C-R2 – autorizovaná pilotní operace (2026-10-24)

**Stav:** JEDINÁ PLACENÁ OPERACE ODESLÁNA; DVĚ VARIANTY ZAHÁJENY A ČEKAJÍ NA DOKONČENÍ V POHLEDU ELEVENLABS.

### Předvýrobní kontrola

- Ověřen checkout `C:\Users\mulle\source\The-Speckled-Band`, větev `feat/m06-visual-integration`, HEAD `d7b137c`; ostatní existující WIP zachován.
- Načteny reporty M11.15B a M11.15C a záznam kanonické fronty sekvence 115.
- Fronta obsahuje právě jeden odpovídající záznam: `ch03.s06.helen.window-visible`, přesný TTS text `Certainly.` (10 znaků), `HELEN`, Megan, Voice ID `45Ax8wdajmGTaLOJAJwK`. Aktuální fronta ještě uvádí `NOT_GENERATED`, bez Generation ID a skutečných kreditů.
- Předchozí report M11.15C uváděl 0 placených volání, žádné Generation ID a 0 účtovaných kreditů. Read-only kontrola předchozího estimate-only Flow `eQ0c3AwYsX60fcDbNH7a` potvrdila uzel `WsH1Dn8KNgroo7OK8eDF` ve stavu `not_run`; tento Flow neobsahoval placenou generaci.
- Připojené ElevenLabs nástroje nenabízejí read-only kontrolu zůstatku. Zůstatek proto nebylo možné doložit; nebyl zjištěn blokovaný účet. Autorka autorizovala variantu B a přijala riziko překročení 24 kreditů.
- Nebyly přidány žádné nové výrobní parametry. Jedno volání konektoru bylo zadáno s `generations_count=2`, modelem `eleven_v3`, hlasem `45Ax8wdajmGTaLOJAJwK` a textem `Certainly.`.

### Výsledek jediné výrobní operace

- Počet placených výrobních volání: **1**.
- Konektor vrátil `generations_started=2`, `failed=0`; obě varianty jsou zahájené a v odpovědi označené jako `pending`.
- Flow ID: `RAQNEW74B61snNEYNOHT`.
- Node ID: `Qkn0kp26sj7XUlOJGnP5`.
- Session ID první varianty: `pol8qlJhN22ixfvLhxj8`.
- Session ID druhé varianty: `187dVS57pdRByJdhEm58`.
- Generation ID první varianty: `lwLuOPu9r8xwHRHoH0Ri`.
- Generation ID druhé varianty: `E6VU37CmUyGqvOxpAS6x`.
- Konektor vrátil náklad `9.998999999999999` kreditů pro každé Generation ID; součet je `19.997999999999998`, tedy při zobrazení na čtyři desetinná místa **19,9980 kreditů**. To je hodnota `credit_costs` vrácená při zahájení generací, nikoli nezávislý výpis účtu ani finální fakturační výkaz. Oddělený původní estimate zůstává `19.997999999999998` kreditů a `$0.3636`.
- Konektor neposkytl skutečnou USD cenu ani finální charge ledger. Skutečné konečné vyúčtování zatím **neověřeno**.
- Pořadí ID výše slouží jen k evidenci odpovědi konektoru; **nepřiřazuje** Generation ID ke kartě A/B.
- Nevznikla žádná další generace ani retry.

### Poslech, stažení a archiv

Konektor vrátil přehrávací pohled `speech_generation`, který automaticky sleduje dokončení. Výsledek zatím označuje oba výstupy jako `pending`; v této fázi nejsou potvrzeny hotové přehratelné soubory ani bezpečné stažení. Konektor výslovně požaduje nepollovat stav, protože zobrazený pohled aktualizuje průběh automaticky. Autorka může otevřít [pilotní Flow RAQNEW74B61snNEYNOHT](https://elevenlabs.io/app/flows/RAQNEW74B61snNEYNOHT), po dokončení poslechnout obě varianty a vybrat kartu; Generation ID se kartám nepřiřazuje podle pořadí.

- Automatické stažení neproběhlo; nevznikly lokální MP3 ani ověření jejich integrity.
- Výběr varianty autorkou: **čeká**.
- Kanonický archiv nebyl změněn: **151 MP3 / 108 z 123 momentů**.
- Import, změna předchozích záloh, commit ani push nebyly provedeny.
- Skupina dalších sedmi replik Batch 07 nebyla spuštěna.

**STOP:** Jediná povolená placená výrobní operace byla provedena. Nebude spuštěn retry, další varianta, import ani další moment. Completion, poslech, výběr a stažení čekají na automatické dokončení Flow a následnou autorčinu kontrolu.
