# M18.1 | The Final Deduction · dabing k poslechu

Autorka schválila výrobu 23 replik kapitoly V ve dvou variantách A/B s limitem 1 981 kreditů bez placeného opakování. Všech 46 MP3 je uloženo pro [autorský poslech](../../../previews/dabing-V.html). Běžná hra čeká na autorský výběr. Hlasové obsazení je stejné jako v kapitole IV. Joshua namluvil 11 vypravěčských bloků a čtyři Watsonovy přímé řeči, James osm Holmesových replik. Použit byl Eleven v3 s výstupem MP3.

| Scéna | Repliky | Joshua | James | Znaků | Doporučení po poslechu |
| --- | ---: | ---: | ---: | ---: | --- |
| 1 · Before we go in | 2 | 2 | 0 | 136 | BA |
| 2 · My account | 2 | 2 | 0 | 159 | BA |
| 3 · Beyond the door | 6 | 4 | 2 | 454 | BABBAA |
| 4 · On the way back | 11 | 5 | 6 | 1043 | BAABBBAABBA |
| 5 · The last page | 2 | 2 | 0 | 189 | BA |
| Celkem | 23 | 15 | 8 | 1 981 | |

Všech 23 položek [seznamu M17.5](ELEVENLABS_REMAINING_M17_5.jsonl) je nyní vyrobených. Seznam slouží jako záznam vstupů a žádnou položku není potřeba znovu generovat. Před výrobou byly porovnány texty, pořadí a mluvčí se scénářem a hrou. U všech uzlů byla ověřena shoda hlasu, textu a modelu.

## Výroba a kontrola

Odhady jednotlivých replik, čtyř skupin i celé kapitoly se shodly. Jeden požadavek na všech 23 uzlů odmítl konektor před spuštěním kvůli limitu 20. Kontrola ověřila, že všechny uzly byly stále nespustěné a počítadlo zůstalo na 2 334. Následovaly čtyři úspěšné skupiny po 4, 6, 6 a 7 replikách. Každý uzel má právě dvě dokončená generování. Placené opakování neproběhlo.

Ceny 294,9705 + 453,9546 + 605,9394 + 625,9374 dávají **1 980,8019 kreditu**. Počítadlo účtu se změnilo z 2 334 na 4 302, tedy o **1 968 kreditů**. Jsou to dva údaje ke stejné výrobě, oba pod schváleným limitem. Důvod rozdílu nebyl ověřen.

- [Odhad a kontrola před výrobou](../../../artifacts/m18-1-ch05-voices/preflight.json)
- [Výsledek výroby](../../../artifacts/m18-1-ch05-voices/receipt.json)
- [Původ souborů a pořadí variant](../../../artifacts/m18-1-ch05-voices/manifest.json)
- [Dekódování a kontrola hlasitosti](../../../artifacts/m18-1-ch05-voices/decode.json)

Všech 46 souborů má různá ID generování, ID relací a otisky SHA-256. Chrome ověřil přenos přes místní server, dekódování a délky. Žádná nahrávka nebyla tichá ani nedosáhla digitálního maxima. Obě varianty dohromady mají 301,28 s. Při poslechu všech dvojic jsem nezaznamenal chybějící větu. U Watsonových replik 10 a 23 je slyšet posun přízvuku v obou verzích.

## Výběr

Doporučená sestava má 150,40 s. Volby autorky začínají prázdné a ukládají se odděleně od IV. Pomlčka v kódu znamená nerozhodnutou volbu, X odmítnutí obou variant. Tlačítko pro doplnění doporučení zachová již vyplněné volby. Kód začíná V a má pět skupin v pořadí scén.

Přímá cesta `/?chapter=ch05&devProduction=ch05&rehearsal=1&listen=review` používá místní volby a pro nevybrané repliky doporučení, X vynechá. Postup do pozic nezapisuje. Běžný průchod nepoužívá zkušební nahrávky. Autorská stránka zpřístupňuje celé rozuzlení. Ve hře se závěrečný modul načte až po odevzdání Watsonovy zprávy.

Prošlo 21 cílených testů v audio-runtime, m16-1-night-watch a m17-final. Při šířce 320 pixelů se všech pět scén poslechu vešlo bez vodorovného přesahu. Ověřeno bylo i zrychlené souvislé přehrání doporučené sestavy, výběr A/B/X, kopírování kódu a přehrání skutečných souborů v herním náhledu beze změny uložené pozice.
