# M12.1 – Audit integrace kompletního audioarchivu

**Projekt:** Sherlock Holmes – The Speckled Band  
**Datum kontroly:** 2026-10-24  
**Rozsah:** pouze diagnostika; bez úprav hry, audioarchivu, záloh a Git historie.

## Současná architektura

- Hra používá statickou aplikaci s moduly ES, obsluhu obsahu řeší `src/content/*`, scény kapitol I a II vykreslují `src/view/ch01-view.js` a `src/view/ch02-view.js`.
- V runtime není obecný `AudioManager`, slovník Audio Moment ID → soubor ani přehrávač navázaný na `src/content`/scene registry. Vyhledávání `Audio Moment ID`, `audioMoment`, `.mp3` a `new Audio` v runtime našlo jen tři pevné cesty v `src/view/ch01-view.js` pro odpovědi Helen.
- Tyto tři soubory jsou v `assets/audio/case01/ch01/testimony/` a jsou verzované v Git. Odpovídají starším otázkám k výpovědi Helen; nejsou součástí fronty 123 momentů z M11.
- Ostatní audio evidence je produkční archiv v `artifacts/audio-sprint-20261020/`, nikoli runtime cesta obsluhovaná aplikací. Master manifest u vybraných souborů zaznamenává archivní kopie pod batch složkami, zatímco produkční fronta uvádí cílové cesty pod `assets/audio/case01/ch02/...` a `ch03/...`.

## Stav pokrytí jednotlivých scén audiem

Produkční fronta má 123 řádků a 123 unikátních Audio Moment ID; všechna jsou v kapitolách II a III. Všechny názvy 123 ID lze najít mezi názvy MP3 archivu (166 souborů), ale to je pouze **pokrytí názvem**. Archiv obsahuje 58 variant `__A`, 73 variant `__B` a 35 souborů bez variantního suffixu. Variantní soubory nejsou automaticky finální volbou.

| Kapitola / scéna | Audio Moment ID ve frontě | Implementace scény | Runtime audio reference |
|---|---:|---|---:|
| II · `ch02.s01.hidden-bruises` | 16 | Připravena (`ready`) | 0 |
| II · `ch02.s02.difficult-puzzle` | 8 | Připravena (`ready`) | 0 |
| II · `ch02.s03.unwelcome-visitor` | 10 | Připravena (`ready`) | 0 |
| II · `ch02.s04.bent-poker` | 7 | Připravena (`ready`) | 0 |
| II · `ch02.s05.price-of-marriage` | 7 | Připravena (`ready`) | 0 |
| II · `ch02.s06.journey-begins` | 5 | Připravena (`ready`) | 0 |
| **Kapitola II celkem** | **53** | 6 scén | **0** |
| III · `ch03.s01.arrival-leatherhead` | 6 | Obsahový návrh; kapitola `planned` | 0 |
| III · `ch03.s02.old-manor` | 12 | Obsahový návrh; kapitola `planned` | 0 |
| III · `ch03.s03.three-windows` | 9 | Obsahový návrh; kapitola `planned` | 0 |
| III · `ch03.s04.unusual-details` | 10 | Obsahový návrh; kapitola `planned` | 0 |
| III · `ch03.s05.roylott-room` | 20 | Obsahový návrh; kapitola `planned` | 0 |
| III · `ch03.s06.before-nightfall` | 13 | Obsahový návrh; kapitola `planned` | 0 |
| **Kapitola III celkem** | **70** | 6 navržených scén | **0** |

V manifestu je 38 záznamů `PRESENT_HASH_VERIFIED` / `VERIFIED`; z nich 3 jsou výše uvedené starší runtime zvuky a 35 jsou vybrané archivní soubory. Pro 88 ze 123 schválených momentů není v master manifestu uvedený ověřený vybraný lokální soubor; příslušné archivní MP3 jsou alternativní varianty nebo jiné pracovní výstupy. 123/123 proto neznamená 123 finálních vybraných souborů ani 123 napojených momentů.

## Chybějící nebo nesprávné vazby

- V produkční frontě odkazuje `proposed_mp3_path` na 123 zamýšlených runtime cest; **0/123 těchto cest aktuálně existuje**. V `assets/audio` jsou pouze 3 jiné, fungující soubory.
- Žádný runtime modul neodkazuje přímo na 123 Audio Moment ID. Hra neumí z fronty/manifesta vybrat jednu schválenou kopii pro daný moment.
- Varianta A/B, nevybrané výstupy a produkční kopie zůstávají v `artifacts/`; jejich názvy nejsou automaticky bezpečným runtime mapováním. Importní registr Batch 07 a M11.14M evidují vybrané soubory, ale neimplementují runtime vazby.
- Nenašel jsem runtime odkaz na neexistující MP3 mezi třemi existujícími cestami. Chybění se týká nových 123 momentů: nejsou ještě zapojené; jejich zamýšlené cesty jsou prázdné.

## Rizika při přehrávání

- Kapitola I vytváří jeden `HTMLAudioElement` až po explicitním kliknutí, nastavuje `preload='none'` a nabízí Play/Pause/Replay. Při každém `render()` zastaví Helenino audio (`pause`, odstranění `src`, `load`), takže výběr jiné otázky nebo změna scény přehrávání přeruší. Chyba `play()` je zachycena a text zůstává dostupný.
- Ostatní kapitoly nemají audio lifecycle ani globální koordinaci. Současná ukázka zabraňuje souběhu jen pro jedno Helenino audio; neřeší souběh dialogu, ruchů a hudby, rychlé opakované Play, zrušení při navigaci, skrytí stránky, dokončení/selhání zdroje ani přístupnost stavů napříč přehrávači.
- Kapitola II je označena `ready`, ale zatím má 53 momentů bez přehrávání. Kapitola III zůstává `planned`; samotný existující datový modul `src/content/ch03.js` není připojen k registru scén ani k routeru.
- Statické cesty s úvodním `/assets/...` jsou vhodné pro doménový root; případné nasazení pod podadresářem by vyžadovalo potvrdit base path. Ověřit je třeba také HTTP Range/seek chování hostingu pro MP3.

## Doporučené úpravy

1. Po samostatném schválení integrace definovat jediný runtime manifest se stabilními `Audio Moment ID`, přesnými texty/transkripty, cílovou cestou, statusem výběru a QA. V manifestu oddělit finální SELECTED/APPROVED soubory od A/B variant a WIP.
2. Před kopírováním do runtime ověřit všech 123 vazeb proti frontě a master manifestu: ID unikátní, právě jeden vybraný soubor na moment, cesta existuje, hash souhlasí, dekódování prošlo. Nevybrané varianty nepoužívat jako fallback.
3. Zavést sdílené přehrávání, které přijímá Audio Moment ID (nikoli ručně opakovaný filename), řeší jednu aktivní repliku, zastavení/přerušení, změnu scény, chybu načtení a explicitní uživatelské spuštění. Přidat dostupný textový přepis a stav přehrávání.
4. Připojit audio reference ke scénovým textovým blokům/odpovědím s ID, místo samostatných pořadově závislých polí.
5. Udržet příběh plně čitelný bez audia; žádné autoplay, audio gate ani blokování postupu.

## Návrh pořadí implementace

1. Schválit cílový rozsah runtime integrace a pravidla pro status souborů (vybráno vs. pouze v archivu).
2. Vytvořit strojově validovatelný manifest 123 momentů; vyřešit chybějících 88 jednoznačných finálních vazeb před integrací.
3. Připravit runtime umístění bez zásahu do historických archivů; zkontrolovat cesty, hashe, velikosti, MIME a úplné dekódování.
4. Implementovat společný přehrávač a napojit jednu pilotní připravenou scénu jako omezený vývojový krok.
5. Ověřit lifecycle/accessibility a síťové načtení; teprve poté rozšířit na kapitolu II a po implementaci kapitol na kapitolu III.
6. Spustit automatizovaný audit vazeb všech 123 ID proti runtime manifestu a fyzickým souborům; porovnat distribuční velikost a produkční konfiguraci.

## Testovací plán

Repozitář nabízí `npm test` (`node --test`), Playwright 1.62.1 a sadu testů `tests/`. `tests/ch01.test.cjs` už ověřuje tři Helenina MP3: HTTP 200, `audio/mpeg`, nenulové tělo, nepřehrávání bez kliknutí, Play/Pause/Replay, dostupný text a ovladatelnost; `tests/server.test.cjs` testuje statické servírování MP3. Tyto testy nepokrývají 123 ID, společný přehrávač, zastavení při navigaci, souběh zvuků, kapitolu III ani produkční hosting. `tests/ch02.test.cjs` a datové testy scén ověřují obsah/stav, ne audio; sada neobsahuje odpovídající audio integrační testy pro kapitolu II/III.

Po budoucí implementaci doplnit:

- statickou kontrolu 123/123 unikátních ID, cest, hashů, statusů a absence stale/orphan referencí;
- prohlížečové testy načtení každého zdroje, Play/Pause/Replay, chyby zdroje, přerušení při změně scény/kapitoly, rychlého opakovaného ovládání a zákazu autoplay;
- testy klávesnice, čtečky obrazovky, `prefers-reduced-motion` pro pohyb UI, mobilního layoutu a čitelnosti při nedostupném audiosouboru;
- kontrolu HTTP Range, cache hlaviček, MIME a výkonu na skutečném Netlify preview.

Při tomto auditu nebyly testy spuštěny; pouze jsem prohlédl dostupné skripty a existující testy. Jedná se o diagnostický report, nikoli o výsledek QA nové integrace.

## Rizika publikování velkých zvukových souborů

- Produkční archiv obsahuje 166 MP3 o celkové velikosti **19 953 469 B (~19,0 MiB)**. Zahrnuje 131 souborů s variantními suffixy A/B; umístění celého `artifacts/` do veřejného webu by zveřejnilo i pracovní/alternativní výstupy.
- Složky `artifacts/` a `backups/` nejsou v `.gitignore`; v aktuálním Git stromu jsou nezachycené (untracked), nikoli ignorované. `git check-ignore` na archivní MP3 ani na existujícím runtime MP3 nevrátil ignore pravidlo. Široké přidání `artifacts/` nebo `backups/` by mohlo zahrnout varianty, výrobní metadata, výběry a zálohy.
- Aktuálně jsou verzované pouze 3 runtime MP3. Velikost budoucího runtime balíčku se má počítat jen z vybraných souborů, nikoli ze všech 166 archivních MP3; zkontrolovat limity buildu/hostingu, cache a dobu prvního přenosu. Archivní zálohy jsou na stejném disku projektu podle M11.15L reportu a nejsou ochranou před ztrátou celého disku.

## Git a pracovní strom

Kontrolní bod: větev `feat/m06-visual-integration`, HEAD `d7b137c`. Pracovní strom již obsahuje rozsáhlé necommitnuté WIP: `artifacts/`, `backups/`, přibližně dvě desítky M11 reportů/lock dokumentů a dvě draft ilustrace kapitoly III. Tyto položky zůstaly beze změny. Tři MP3 v `assets/audio` jsou verzované; audio archiv i zálohy jsou nezachycené. Nezjistil jsem pravidlo `.gitignore`, které by audio nebo jejich metadata skrylo. Žádné soubory nebyly staged, commitnuty ani pushnuty.

## Závěr

**Současná hra není připravena k integraci/přehrávání všech 123 momentů bez významných změn runtime vrstvy.** Chybí společné ID→soubor mapování a jednotný lifecycle přehrávání; kapitoly II/III nemají runtime audio. V archivech se shodují názvy všech 123 momentů, ale jen 35 momentů má jednoznačně evidovaný vybraný archivní soubor; zbývajících 88 nelze bezpečně odvodit z A/B názvů. Nejprve je třeba vyřešit těchto 88 výběrů a vytvořit kontrolovatelný runtime manifest. Tento audit nic neimportoval ani neimplementoval.
