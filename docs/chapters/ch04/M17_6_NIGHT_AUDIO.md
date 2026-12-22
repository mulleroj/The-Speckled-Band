# M17.6 | Noční pták a vzdálené hodiny

V kapitole IV ve scéně „In the dark“ tlačítko **Bird and distant clock** přehrává [místní nahrávku](../../../assets/audio/case01/ch04/effects/night-watch.wav). Autorka upozornila, že dvě syntetické melodické křivky a jeden úder zvonu zvukům v příběhu neodpovídaly. Pro noční prostředí jsem vybral sovu. Text dál mluví obecně o ptákovi. Počet úderů hodin nemá vliv na řešení.

## Původ zvuků

Obě nahrávky jsou na Freesoundu označené [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Pro střih byly použity veřejné MP3 ve vysoké kvalitě.

- Breviceps, [Owl Hoot](https://freesound.org/people/Breviceps/sounds/465697/), [zdroj](https://cdn.freesound.org/previews/465/465697_9159316-hq.mp3).
- JarredGibb, [Church Clock Strikes 2](https://freesound.org/people/JarredGibb/sounds/219051/), [zdroj](https://cdn.freesound.org/previews/219/219051_4056007-hq.mp3).

Výsledek je mono WAV, 24 kHz, 16 bitů, 10,55 s. Přechod vyplňuje podklad z tiché části první nahrávky. Údery začínají přibližně v čase 4,63 a 7,12 s. Oproti houkání jsou tišší přibližně o 9 dB RMS. Tlumení výšek a slabé odrazy vytvářejí dojem vzdálenosti. V této fázi zůstaly samostatné tlačítko Church bell a schválený dabing beze změny.

## M17.7 | Samostatný kostelní zvon

Po poslechu autorka požádala o použití téhož zvonu pro **Church bell**. [Samostatná nahrávka](../../../assets/audio/case01/ch04/effects/church-bell.wav) obsahuje posledních 3,60 s schválené ukázky od času 6,95 s. Obsahuje jediný úder z nahrávky JarredGibb a celý jeho dozvuk. Prvních 115 ms má plynulý náběh, amplituda je pro samostatný poslech zvýšena na 1,35násobek. Nahrávka se sovou zůstala beze změny.

V Chrome se po přepnutí z ptačího hlasu načetl správný soubor a zvon dozněl. Kontrola přímo v náhledu ověřila shodu přeneseného WAV s místním souborem a nezměněnou herní pozici. Prošlo 18 cílených testů včetně porovnání zvonu s původním úderem po náběhu.

## Ověření M17.6

Hra načte WAV až na vyžádání a dekódovaný zvuk využije i při opakovaném poslechu. Při chybě může hráč pokračovat podle textu nebo načtení zopakovat. Zastavení během načítání brání opožděnému spuštění.

V Chrome na místním serveru byl spárován obsah HTTP odpovědi s výsledným souborem podle SHA-256 a poslechnut zvuk z dekódovaného herního bufferu. Po dohrání se obnovilo ovládání a pozice zůstala nedotčená. Prošlo 17 cílených testů v m16-1-night-watch, m17-final a audio-runtime. Testy zahrnují oddělení obou částí, poměr hlasitosti, zastavení během načítání, opakování po chybě a přechod do další scény.
