# M17.8 | Další zvuky kapitoly IV

V hratelných kapitolách I až V zůstávaly po [úpravě sovy a zvonu](M17_6_NIGHT_AUDIO.md) tři zvuky vytvářené v prohlížeči. Pro autorský poslech nyní používají místní nahrávky. [Porovnání](../../../previews/zvuky-IV.html) nabízí i zachované ukázky původní syntézy. Původní šum se vytvářel náhodně, proto jde o ukázku jednoho přehrání.

| Scéna | Tlačítko | Nahrávka | Délka |
| --- | --- | --- | --- |
| 5 a 6 | Soft, steady sound / Earlier sound | [Tiché syčení](../../../assets/audio/case01/ch04/effects/steady-sound.wav) | 2,85 s |
| 6 | Whistle as the match lit | [Sirka a hvízdnutí](../../../assets/audio/case01/ch04/effects/match-whistle.wav) | 1,86 s |
| 7 | Two knocks | [Dvojí zaklepání](../../../assets/audio/case01/ch04/effects/two-knocks.wav) | 1,85 s |

## Původ zvuků

Použity byly veřejné ukázky Freesound pod [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Nahrávky jsou místní WAV, mono, 24 kHz, 16 bitů.

- [Pressure Hiss, unfa](https://freesound.org/people/unfa/sounds/211096/) · [MP3](https://cdn.freesound.org/previews/211/211096_1038806-hq.mp3). Úsek 0,38–3,23 s se ztišenými okraji. Připomíná unikající páru. Watsonovo přirovnání neodhaluje příčinu zvuku.
- [Hvízdnutí, TheCurtainedAccompanist](https://freesound.org/people/TheCurtainedAccompanist/sounds/795020/) · [MP3](https://cdn.freesound.org/previews/795/795020_17088995-hq.mp3). Poslední tón je zpomalený na 67,5 % původní rychlosti. Zní současně s úvodem [Match Ignition 1, HunteR4708](https://freesound.org/people/HunteR4708/sounds/256793/) · [MP3](https://cdn.freesound.org/previews/256/256793_4772965-hq.mp3). Škrtnutí začíná o 53 ms dřív.
- [Nice, simple knock on door, ndhfilms](https://freesound.org/people/ndhfilms/sounds/243786/) · [MP3](https://cdn.freesound.org/previews/243/243786_1841545-hq.mp3). Zachovány dva skutečné údery na dřevěné dveře s přidaným krátkým odrazem pro chodbu.

## Kontroly

Zvuk se načítá na vyžádání. Syčení v obou scénách přehrává stejný soubor. Při chybě zůstává děj čitelný. Původní nahrávky sovy, kostelních hodin a vybraný dabing zůstaly beze změny. Výroba v ElevenLabs nebyla spuštěna.

Prošlo 20 cílených testů v m16-1-night-watch, m17-final a audio-runtime. Zahrnují kontrolu úrovně syčení, hlasitosti hvízdnutí, počtu zaklepání, pořadí stažených souborů i opětovného použití zvuku ze scény 5.

V Chrome na místním serveru při šířce 320 pixelů dohrálo všech šest ukázek na porovnávací stránce a čtyři přehrání ve scénách 5 až 7. Kontrola SHA-256 potvrdila shodu všech tří načtených souborů s místními WAV. Uložená pozice se při přehrávání v autorském náhledu nezměnila.
