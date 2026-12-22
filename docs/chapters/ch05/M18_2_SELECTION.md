# M18.2 | Výběr dabingu kapitoly V

Autorka potvrdila kód `V BB AB AABBBB BBABBBABBBA BB` po [poslechu variant M18.1](M18_1_PRODUCTION.md). Výběr obsahuje 6 variant A a 17 variant B. Všech 23 MP3 bylo převzato bez změny zvuku, celková délka je 150,80 s. Žádné další generování ani publikace neproběhly.

| Scéna | Výběr | Repliky |
| --- | --- | ---: |
| 1 · Before we go in | BB | 2 |
| 2 · My account | AB | 2 |
| 3 · Beyond the door | AABBBB | 6 |
| 4 · On the way back | BBABBBABBBA | 11 |
| 5 · The last page | BB | 2 |

[Záznam výběru a otisků](../../../artifacts/audio-runtime/M18_2_CH05_SELECTION.json) obsahuje pro každý herní blok přesný text, hlas, ID generování, zdrojový soubor a herní cestu. Původních 46 souborů zůstalo k porovnání.

## Přehrávání

V běžné hře i v náhledu `/?chapter=ch05&devProduction=ch05&rehearsal=1&listen=confirmed` zazní schválený výběr. Tento náhled začíná od první scény a neukládá postup. [Autorská stránka](../../../previews/dabing-V.html) přehraje volbou **Schválená kapitola** celý výběr bez ohledu na místní pracovní volby. Původní režim `listen=review` zůstává pro pracovní porovnání.

[Společný seznam nahrávek](../../../assets/audio/case01/audio-runtime-manifest.json) obsahuje 153 původních replik II až IV a čtyři úvodní repliky V. [Dalších 19 položek](../../../assets/audio/case01/ch05/audio-runtime-manifest.json) je samostatně. Při běžném průchodu si je hra vyžádá až při vykreslení scény po odevzdání Watsonovy zprávy a otevření dveří. Jde o ochranu průběhu příběhu. Na statickém serveru jsou jednotlivé soubory přístupné přímo.

## Ověření

- [Zvukový audit](M18_2_AUDIO_QA.json) v Chrome ověřil shodu otisků a dekódování všech 179 jedinečných MP3 včetně tří nahrávek I mimo společný seznam. Žádná nahrávka nebyla tichá ani na digitálním maximu.
- V místním náhledu bylo spuštěno všech 23 herních tlačítek. Otisky odpovědí se shodovaly se zdroji. Nebyl zaznamenán předčasný požadavek na závěr ani změna uložené pozice.
- Opraveno přehrávání schválené sestavy s odlišným místním výběrem. Na šířce 320 pixelů se zrychleně přehrálo všech 23 vybraných MP3 ve správném pořadí i přes místní X.
- Prošlo 40 cílených testů v audio-runtime, ch02, m14-8d-regressions, m16-1-night-watch a m17-final. Po doplnění kontroly souvislého poslechu prošlo znovu všech 10 testů m17-final.
