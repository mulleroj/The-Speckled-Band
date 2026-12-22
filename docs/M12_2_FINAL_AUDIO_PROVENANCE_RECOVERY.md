# M12.2 – Rekonstrukce finálních audio výběrů

**Projekt:** The Speckled Band  
**Aktualizace:** 2026-10-24 (M12.2-R1)  
**Rozsah:** provenience výběrů; bez runtime integrace, importu nebo kopírování MP3.

## Výsledek M12.2-R1

Autorský export `C:\Users\mulle\Downloads\M12_2_AUTHOR_REVIEW_SELECTIONS.json` obsahuje 35 unikátních momentů. Každý z nich byl v předchozím registru `UNRESOLVED`. U všech 35 existuje zadaný soubor, jeho SHA-256 odpovídá exportu a přesná kombinace cesty, názvu a hashe odpovídá kandidátovi v kanonickém registru. Export má SHA-256 `4e92c09f9b15dce31aec35e17416e748c9d450eb8445d889881ddfd8c2c9ab9b` a nebyl změněn.

Tím je nyní pro **123/123 momentů zaznamenán konkrétní jednoznačný finální výběr souboru**:

| Stav | Počet | Význam |
|---|---:|---|
| `VERIFIED_FINAL` | 35 | Dříve doložené finální výběry s technickým ověřením a záznamem výběru. |
| `AUTHOR_CONFIRMED` | 53 | Dříve dohledané historické autorské volby konkrétního souboru a hashe. |
| `AUTHOR_REVIEW_SELECTION_ONLY` | 35 | Nové konkrétní volby v exportu R1; soubor, hash a shoda s kandidátem ověřeny. Tento stav není automaticky povýšen na předchozí dvě klasifikace. |
| `RECOVERABLE` | 0 | — |
| `UNRESOLVED` | 0 | Žádné Audio Moment ID již nemá nevybranou variantu. |

**Zbývá vyřešit autorskou volbu: 0/123.** Počet finálních souborů doložených některým z dřívějších silnějších stavů zůstává 88; 35 nových výběrů je samostatně vedeno jako `AUTHOR_REVIEW_SELECTION_ONLY`. V nových záznamech není nezávisle prokázáno mapování vybrané karty na Generation ID. To nepopírá výslovný konkrétní výběr autorky, ale omezuje důkazní status.

## Kontroly exportu R1

- 35 záznamů, 35 unikátních Audio Moment ID; všechny měly před zpracováním stav `UNRESOLVED`.
- Fyzická existence: **35/35**.
- SHA-256 shoda souboru s exportem: **35/35**.
- Přesná shoda cesty, názvu a hashe s kandidátem v M12.2 registru: **35/35**.
- Export uvádí `importAuthorized=false`; import ani runtime integrace nebyly provedeny.
- Rozlišení A/B vychází z konkrétního záznamu exportu, ne z pořadí, názvu, velikosti nebo času souboru.

## Co ještě chybí

Pro zbývající výběry už nechybí autorské rozhodnutí o variantě. Pro M12.3 chybí samostatná integrační autorizace a následné technické kroky: potvrdit mapování textu/ID do runtime manifestu, zachovat přesnou zdrojovou cestu a hash, dokončit požadovanou MP3 decode/QA kontrolu a teprve v rámci autorizované integrace vytvořit runtime kopii/cestu. U 35 výběrů R1 nelze z exportu samotného ověřit Generation ID; zachovat tento limit a klasifikaci.

## Nejjednodušší uzavření

Nepotřebuje se další poslech ani opakování rozhodnutí. V M12.3 lze použít všech 123 zaznamenaných cest jako návrh mapování, ale 35 položek R1 musí nést `AUTHOR_REVIEW_SELECTION_ONLY`, dokud případná samostatná evidence neodůvodní jiné označení. Před autorizovaným importem ověřit ID, soubor, SHA-256, decode/QA a cílovou cestu; zachovat runtime cestu prázdnou do tohoto kroku.

## Návrh runtime manifestu pro M12.3

Strojově validovatelný JSON se 123 záznamy, např.:

```json
{
  "format": "speckled-band-runtime-audio-manifest",
  "formatVersion": 1,
  "importAuthorized": false,
  "items": [{
    "audioMomentId": "ch03.s01.holmes.question",
    "text": "Stoke Moran?",
    "character": "HOLMES",
    "selectionStatus": "AUTHOR_CONFIRMED",
    "sourcePath": "artifacts/audio-sprint-20261020/...mp3",
    "sha256": "...",
    "variant": "A",
    "generationId": "...",
    "flowId": null,
    "sessionId": null,
    "evidenceSources": ["..."],
    "runtimePath": null
  }]
}
```

Ponechat jednotlivé `selectionStatus` přesně podle registru, včetně `AUTHOR_REVIEW_SELECTION_ONLY`; nevytvářet `runtimePath` ani importní autorizaci tímto dokumentačním krokem. ID, text, postava, source/hash a důkazní zdroje musí být validovatelné proti frontě a registru.

## Výstupy a omezení

- Provenience všech 123 momentů: `artifacts/audio-runtime/M12_2_FINAL_AUDIO_PROVENANCE_REGISTER.json`.
- Přehled rozhodnutí, která ještě vyžadují výběr: `artifacts/audio-runtime/M12_2_AUTHOR_SELECTION_REVIEW.html` (aktuálně 0 položek k rozhodnutí).
- Původní export z Downloads zůstal nezměněn; jeho SHA-256 je zaznamenán v registru.
- Nebyla provedena generace ElevenLabs, čerpání kreditů, změna/kopie MP3, import, úprava herního kódu, runtime reference, commit ani push. Testy nebyly spuštěny; ověřeny byly export, cesty a hashe.
