# M17.4 | Dabing IV k autorskému poslechu

Po schválení [odhadu M17.3](M17_3_ESTIMATE.md) vzniklo 54 MP3 pro 27 zbývajících replik kapitoly IV. Každá má varianty A a B v modelu Eleven v3. Joshua čte 19 vypravěčských replik a jednu Watsonovu přímou řeč, James sedm replik Holmese. [Výběr A, A, B z M17.2](M17_2_SELECTION.md) zůstal zachován.

## Výroba a náklady

ElevenLabs Flow `gfPyjidi4rg3w1UwxbgA` dokončil všechny čtyři skupiny po 16, 16, 14 a 8 nahrávkách. Proběhly bez placeného opakování. Další spuštění těchto uzlů by zopakovalo výrobu. Položky IV ve frontě M17.2 jsou již vyrobené. Kapitola V se negenerovala.

Součet cen skupin byl 542,9457 + 740,9259 + 656,9343 + 171,9828 = **2 112,7887 kreditu**. Počítadlo účtu se změnilo z 234 na 2 334, tedy o **2 100 kreditů**. Jde o dvě měření téže výroby, obě pod schváleným stropem 2 113. Příčina rozdílu není ověřena.

- [Záznam spotřeby](../../../artifacts/m17-3-ch04-voices/receipt.json)
- [Původní soubory, texty a otisky SHA-256](../../../artifacts/m17-3-ch04-voices/manifest.json)
- [Kontrola dekódování](../../../artifacts/m17-3-ch04-voices/decode.json)

## Poslech přes místní server

[Autorská stránka](../../../previews/dabing-IV.html) nabízí srovnání A/B, přehrání scény a celé kapitoly. Doporučení po poslechu jsou `IV BB AAAB ABABBA BABB BAB BABB BABA`. Tato sestava včetně tří dříve vybraných replik má podle délek souborů přibližně 3 minuty 12 sekund. Autorský výběr začíná prázdný. Každá skupina kódu odpovídá jedné scéně v pořadí příběhu bez dříve schválených replik. Pomlčka označuje prázdnou volbu, X odmítnutí obou variant. Opětovné stisknutí vybrané volby ji zruší. Při doplnění doporučení se vyplní pouze prázdná místa.

Náhled `/?chapter=ch04&devProduction=ch04&rehearsal=1&listen=review` používá volby ze stejného prohlížeče a adresy serveru. Pro prázdná místa zazní doporučená verze. U X zůstane samotný text. Náhled nezapisuje do herních pozic. Společný herní manifest zůstává u tří schválených nahrávek IV. Do výběru autorky ani do publikace se žádné doporučení automaticky nepřenáší.

## Kontroly

Všech 54 souborů má odlišné otisky a ID generování. Texty souhlasí s herními bloky. Chrome po HTTP ověřil otisky a dekódování všech 54 MP3, žádná nahrávka nebyla tichá ani nepřekročila digitální maximum. Při poslechu obou variant jsem nezaznamenal vynechanou větu. Doporučuji posoudit stálost Watsonova přízvuku na konci scény 3, u „He put out the lamp.“ a při přechodu ze scény 6 do 7.

Chrome v dočasném profilu přehrál zrychleně všech 30 replik v pořadí a ověřil A/B, uložení po obnovení, X, doplnění doporučení, kopírování kódu a přehrání zvolené verze přímo ve hře. Všech sedm scén se při šířce 320 CSS pixelů vešlo bez vodorovného přetečení. Fyzický telefon nebyl testován.

Prošlo 14 cílených testů včetně regresního testu náhledu s chybným textem. Příkaz pro zopakování je `node --test tests/m17-final.test.mjs tests/m16-1-night-watch.test.mjs tests/audio-runtime.test.cjs`.
