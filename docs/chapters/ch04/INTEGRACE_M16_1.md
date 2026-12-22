# M16.1 | The Night Watch v hlavní hře

[Mapa děje a návaznost na předlohu](SCENE_MAP.md) zůstává popisem prvního samostatného návrhu M16.0. Aktuální verze M16.1 se vykresluje v hlavní aplikaci. Jde o místní autorskou verzi. Ve veřejném seznamu zůstávají III a IV ve stavu planned.

## Spuštění a uložení

Po spuštění `npm start` připojit k místní adrese serveru příslušnou cestu.

- `/?chapter=ch03&devProduction=ch03` vyžaduje dohranou II. Po dokončení III nabízí odkaz na `/?chapter=ch04&devProduction=ch04`. Hra ověří dokončenou III, zpřístupní dřívější důkazy v Case File a umožní návrat do III.
- `/?chapter=ch04&devProduction=ch04&rehearsal=1` slouží k přímému autorskému zkoušení. Nečte hlavní pozici, nevytváří záznamy z I–III a nepřepisuje jejich stav.
- Obě trasy jsou omezené na loopback. Postup IV se ukládá samostatně pro každý režim v klíčích `baker-street.case01.ch04.v1.linked` a `baker-street.case01.ch04.v1.rehearsal`. Formát v3 je beze změn. Restart IV smaže pouze postup právě otevřeného režimu. Při dalším průchodu III může hráč v IV znovu otevřít svou poslední pozici. Pro nový průchod zvolí Restart Chapter IV.
- Ukládají se odpovědi, stav řazení, scéna a Teacher Mode. Zápisník se odvozuje z platných odpovědí do aktuální scény. Přeskočená volba se v něm neobjeví. Otázka na konci zůstane otázkou. Poznámky IV nejsou vložené do veřejného registru důkazů.

## Soubory a média

[Herní text](../../../src/content/ch04.js) obsahuje sedm scén, šest aktivit, textové ekvivalenty zvuků a pedagogické podněty. [Pohled](../../../src/view/ch04.js) sdílí rozvržení a styly III, stávající učitelské poznámky, hlášení potíží s uložením a zobrazení dřívějších důkazů. [Kontrola stavu](../../../src/engine/ch04.js) odděluje zkoušení od navazujícího průchodu.

Pět nových ilustrací v `assets/visual/variants/scenes/night-watch/` vzniklo nástrojem imagegen s využitím původních schválených předloh průčelí a Juliina pokoje. Předlohy zůstaly beze změny. Nové varianty v01 čekají na autorské posouzení.

| Scéna | Obraz | Volitelný zvuk |
| --- | --- | --- |
| 1–2 | Pohled z hostince, světlo v hlavní budově | Ticho |
| 3 | Lampa v prostředním okně | Ticho |
| 4 | Ciferník z prototypu ve tři hodiny | Noční pták a vzdálené hodiny, samostatný úder zvonu |
| 5 | Záblesk u otvoru nad postelí | Slabý stálý zvuk |
| 6 | Detail sirky | Porovnání dřívějšího zvuku s hvízdnutím při škrtnutí |
| 7 | Zavřené dveře ve světle lampy | Dvojí zaklepání |

[Zvuky](../../../src/audio/night-watch.js) vytváří Web Audio v prohlížeči až po stisknutí tlačítka. Přechod, skrytí stránky a otevření spisu přehrávání zastaví. Hráč nic neidentifikuje pouze sluchem. Počet úderů zvonu není vodítkem.

## Dabing

[Pracovní scénář](DABING.html) lze otevřít i přímo ze souboru, vyfiltrovat roli, vytisknout nebo stáhnout výběr do CSV. Obsahuje 20 vypravěčských bloků Watsona, dvě jeho přímé odpovědi a osm Holmesových replik. Každý blok má shodné ID a anglický text jako hra a vlastní českou režijní poznámku. Změny textů je třeba promítnout do obou souborů. Shodu ověřuje test. Hlasy se negenerovaly. Scénář, hlasové obsazení ani publikace nejsou uzavřené.

## Ověření

- V oddělené pracovní kopii prošlo všech 171 testů příkazem `node --test --test-concurrency=3`. Po poslechu a doladění efektů a přidání testu scénáře prošlo všech 11 cílených testů přes `node --test tests/m16-1-night-watch.test.mjs tests/audio-runtime.test.cjs tests/m16-0-preview.test.mjs`.
- Chrome ověřil přechod III → IV, historii, zamítnutí předčasného vstupu, oddělení hlavní pozice, návrat, restart, klávesnici, obnovení pořadí, učitelský režim, chybějící média a nedostupné úložiště. Kontroly zahrnuly šířky 320, 390 a 1366 px.
- Na běžícím místním serveru ověřeno načtení všech sedmi scén, obrazů, shoda 30 replik, výběr rolí, export osmi Holmesových vět s hlavičkou a generování tiskového PDF. Pět efektů posouzeno poslechem kontrolních vzorků. Fyzický telefon, čtečka obrazovky a reproduktory ve třídě nebyly vyzkoušeny.
