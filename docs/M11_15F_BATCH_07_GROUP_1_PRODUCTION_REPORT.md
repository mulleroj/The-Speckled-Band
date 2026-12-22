# M11.15F – Batch 07, skupina 1: výrobní report

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum:** 2026-10-24  
**Checkout:** `C:\Users\mulle\source\The-Speckled-Band`  
**Výsledek:** 7 autorizovaných operací odesláno; 14 variant zahájeno; při odeslání všech 14 `pending`.

## Předvýrobní kontrola

- Načteny M11.15A, M11.15E a výslovná autorizace M11.15F. Autorizace se vztahuje jen na sekvence 103–109, dvě varianty na moment, Megan / `45Ax8wdajmGTaLOJAJwK`, `eleven_v3`, plánovaný rozpočet 1 100 kreditů s přijatým rizikem přečerpání.
- Kanonická fronta `artifacts/audio-sprint-20261020/M11_4_TTS_PRODUCTION_QUEUE.jsonl` obsahuje právě sedm odpovídajících položek. Jejich přesné texty a 54, 76, 40, 61, 134, 90 a 32 znaků odpovídají M11.15A a M11.15E; role je Helen Stoner a hlas Megan se správným Voice ID.
- Všechny tyto položky před výrobou uváděly `generation_status=NOT_GENERATED`, prázdné Generation ID a žádné skutečné kredity. Jejich ID se objevovala pouze v plánech/checklistu, ne jako již vyrobená nebo importovaná varianta. Kanonická fronta nebyla upravena.
- Model `eleven_v3` a počet 2 byly zadány přesně podle autorizace. Součet schválených položkových odhadů je 973,9026 kreditů; současné výrobní odpovědi se s nimi shodovaly.
- Mezi připojenými ElevenLabs nástroji nebyla read-only kontrola zůstatku. Zůstatek je **neověřený**, nikoli potvrzeně dostatečný nebo nedostatečný.
- Jedna operace na moment je v konektoru reprezentována jedním voláním s `generations_count=2`. Nebyl použit retry, odhadový požadavek ani další model/hlas/text.

## Výroba a evidence

Bylo provedeno **přesně 7 placených volání**, jedno na každý moment; všechna vrátila `summary.generations_started=2`, `failed=0`. Celkem tedy bylo zahájeno **14 variant**. Flow view každého běhu hlásilo, že pokračuje samo a výslovně instruovalo nevolat `creative_get_flow_run_status`; proto žádný status polling nebyl proveden. Stav zaznamenaný při návratu všech běhů je `pending`. Dokončení ani přehratelnost zatím nejsou potvrzeny.

| Seq. | Audio Moment ID | Přesný text | Flow ID | Node ID | Generation ID / Session ID / stav / konektorové náklady |
|---:|---|---|---|---|---|
| 103 | `ch03.s02.choice-group.helen-response.stay-near.helen-reply` | `That is kind of you. I am ready to show you the house.` | `x5rAQcjMbzaUIQGVpYUD` | `N3TsGQFyteD7npWvfJxW` | `f2x2RdstGm8TITgQZj7P` / `BoAClZQ1x0wNtl9Gu360` / pending / 53.9946; `sZFdDrEM2ZqMVakHt3nj` / `LUYMmcCyVJF9bzywaIRk` / pending / 53.9946 |
| 104 | `ch03.s02.helen.repairs` | `There was none, I believe. I think it was an excuse to move me from my room.` | `oph6zzVuyJVM7YW7ghw6` | `A5JMN1GQogZoV7bgXe8g` | `Jf3cWtWER98IpsjyxvuA` / `9WnkRfn2YZ1rYrTyAAXn` / pending / 75.9924; `nPkZ6JoaTpWSOkUoTZm4` / `2eU4DlS9OMDdWz0PykdM` / pending / 75.9924 |
| 105 | `ch03.s03.helen.map` | `Exactly. I sleep in the middle room now.` | `rI3gaj0Jn3Mx9cJwMGuB` | `gzyFu4663KDixMwfP30S` | `ShoGDhK2oKUQZbH2uvqU` / `eL0Z74YgHD2m5uaknMb5` / pending / 39.9960; `OogKduYyUYVDJW7KA0PI` / `5U5eCWrBg4n18AldCeYG` / pending / 39.9960 |
| 106 | `ch03.s03.helen.corridor` | `Yes, but they are very small. No one could pass through them.` | `0TRQmG6a7repJQrppEBk` | `hTbJiqR5uHmyT9AYddhV` | `sBce22mkUItTuZT0OPuO` / `ZnYmQ7XfFUGIxQL7Lh31` / pending / 60.9939; `EmNNYo37itpohxP2VbYF` / `2Cqttt7TftxFc8uDYgUO` / pending / 60.9939 |
| 107 | `ch03.s04.helen.rope-belief` | `I thought it went to the housekeeper's room. It was put in about two years ago. I never heard Julia use it; we looked after ourselves.` | `XHmBf0q6cvL0cHe0sTHL` | `RrXgkTJWpGNC2AdM5wyJ` | `DBou9XY2iOKalNHhs6bF` / `0YJKSbmAmejcusiQxjbT` / pending / 133.9866; `nomB5OblRLD3UlRZa2oJ` / `fb5gfk6eqZhg1rfltyiI` / pending / 133.9866 |
| 108 | `ch03.s04.helen.ventilator-date` | `That was put in about the same time, about two years ago. There were several changes then.` | `VmhvrihRSyHU6rHrsZLc` | `M12ZjSVlyHZT6YZTww68` | `7dRCGHc48nNAc8Z1hpb1` / `h8onxj9w311jntKmo4Nr` / pending / 89.9910; `w851aRr7EMZHwEjWG9y7` / `0pqs5BJTXAVZzyN4ovow` / pending / 89.9910 |
| 109 | `ch03.s05.helen.safe-report` | `My stepfather's business papers.` | `i1FVAsaB57L62pcJSgtG` | `lUM73lLQQLU7Fns5Hwb3` | `xbTHAgVQHH52l0nIM4F7` / `ewfDoa3xvohvxVSPlWy2` / pending / 31.9968; `JYmukPSj52k3LQx5Rqw4` / `e17HMPO1mhOl1ozQivk1` / pending / 31.9968 |

## Kreditová evidence

| Metrika | Kredity | Výklad |
|---|---:|---|
| Plánovaný odhad pro 7 položek / 14 variant | 973.9026 | Dříve schválený estimate; nikoli garantovaný strop |
| Součet `credit_costs` vrácených při zahájení | 973.9026 | Vykázané konektorem pro jednotlivé Generation ID; shoduje se s odhadem |
| Nezávisle potvrzené konečné účtování / účetní výpis | neověřeno | Konektor neposkytl konečný výpis ani read-only stav zůstatku |
| Přijatý plánovaný rozpočet | 1,100 | Není technicky vynutitelný strop; autorizace výslovně přijímá riziko překročení |

Při každém dalším volání byl kontrolován součet dosud vrácených `credit_costs` a dalšího položkového odhadu. Každá cena se shodovala s položkovým plánem; souhrn konektorových částek nepřekročil schválený plán. `credit_costs` se zde nepředstavují jako nezávisle ověřená faktura.

## Poslech, výběr a bezpečné převzetí

- Checklist `artifacts/audio-batch-07-pilot-20261024/BATCH_07_GROUP_1_LISTENING_CHECKLIST.html` je doplněn o přesné texty, skutečné Flow odkazy, volbu karty 1/2 a samostatné potvrzení oficiálního stažení včetně volitelného názvu souboru. JSON export uchovává Generation ID jako `null`, mapování jako `UNKNOWN_BY_DESIGN` a `import_authorized=false`.
- Checklist umí exportovat výběr, ale autorka zatím neposlouchala ani nepotvrdila dostupnost dokončených výstupů/stažení; právě teď proto není připraveno k výběru. Po zobrazení dokončení ve Flow může autorka otevřít jednotlivé odkazy:
  - 103: https://elevenlabs.io/app/flows/x5rAQcjMbzaUIQGVpYUD
  - 104: https://elevenlabs.io/app/flows/oph6zzVuyJVM7YW7ghw6
  - 105: https://elevenlabs.io/app/flows/rI3gaj0Jn3Mx9cJwMGuB
  - 106: https://elevenlabs.io/app/flows/0TRQmG6a7repJQrppEBk
  - 107: https://elevenlabs.io/app/flows/XHmBf0q6cvL0cHe0sTHL
  - 108: https://elevenlabs.io/app/flows/VmhvrihRSyHU6rHrsZLc
  - 109: https://elevenlabs.io/app/flows/i1FVAsaB57L62pcJSgtG
- Download, lokální MP3, hash, MPEG QA ani dekódování této skupiny zatím neexistují. Nebyly staženy kandidáty ani přiřazena Generation ID k pořadí karet.

Strojově čitelná evidence operací: `artifacts/audio-batch-07-pilot-20261024/BATCH_07_GROUP_1_PRODUCTION_MANIFEST.json`.

## Archiv a stop

- Skupina 2 (sekvence 110–114 a 116–117) nebyla spuštěna.
- Pilotní sekvence 115 zůstává oddělená jako autorkou potvrzený pracovní kandidát; není importován.
- Kanonický archiv zůstává podle posledního ověřeného M11.14M na **151 MP3 / 108 z 123**. Fronta i archiv nebyly změněny; původní zálohy a existující WIP zachovány.
- Nebyl proveden import, commit, push, retry ani další placená generace.

**STOP:** limit sedmi autorizovaných operací je vyčerpán. Následuje pouze autorský poslech a výběr těchto 14 výstupů; žádná další produkce není součástí M11.15F.
