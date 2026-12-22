# Book Cover v1.2 · Místní přejímka

Větev `feature/book-cover` začíná na `04ac24ad9ce42b40aaf3f7fc20506ee1e9a4956d`. Náhled je místní a patří k pracovní kopii. Staging Classroom Mode v1.1 zůstává samostatný.

[Otevřít místní náhled](http://127.0.0.1:53940/) · [Počítač](../artifacts/book-cover/desktop.png) · [Mobilní šířka](../artifacts/book-cover/mobile.png) · [Rozehraný případ](../artifacts/book-cover/resume.png) · [Potvrzení resetu](../artifacts/book-cover/confirmation.png) · [Londýnská scéna](../artifacts/book-cover/approved-london.png)

Pro opětovné spuštění na stejném portu v PowerShellu v kořeni projektu použijte následující příkazy.

```powershell
$env:PORT='53940'
node tools/serve.mjs
```

## Podoba obálky

Místní aplikace The Portrait’s Secret byla otevřena v Chromu na šířkách 1440, 1024, 768 a 390 px. Při 1440 px měla přední deska 635 × 787 px a zadní 575 × 626 px. Referenční sazba používá patkové písmo, světlý velký titul, zlatou kurzívu, drobné prostrkané kapitálky a dvě linky uvnitř rámu. Zadní deska je vpravo a svisle vystředěná. Od 850 px směrem dolů jsou desky pod sebou.

V novém návrhu je na šířce 1440 px přední deska 640 × 825 px a zadní 579 × 704 px. Delší autorská anotace má prostor v přirozeně rostoucí výšce. Při šířce 390 px se zobrazí nejprve přední deska široká 343 px a pod ní anotace. Ornamenty a lupa jsou vlastní vektorové kresby. Zrno vazby vytváří místní SVG. Krátký odlesk na slově *Band* a otevření kolem levého okraje respektují nastavení omezeného pohybu.

Anglický text dodal autor. Čas, vztah sester a slyšené hvízdání odpovídají [původní povídce](https://en.wikisource.org/wiki/The_Adventures_of_Sherlock_Holmes_(1892,_US)/The_Adventure_of_the_Speckled_Band). Původní kapitoly, ilustrace, nahrávky a obálka knihovny SchoolLab jsou beze změny.

## Postup přejímky

1. V čistém profilu otevřete kořen webu. **Open the book** ukáže zachovanou londýnskou scénu. Tlačítko **Begin the investigation →** vede dál do Watsonovy ložnice. Změnil se pouze jeho popisek.
2. V příběhu zvolte název **The Speckled Band**. **Continue the investigation** otevře uloženou kapitolu a scénu. **Start a new case** vyžaduje potvrzení. Escape nebo Cancel ponechá původní data. Reset se týká jen osobního čtení, zápisníku a deníků této knihy.
3. Na obálce zapněte **Teacher Mode** a otevřete **Classroom Mode**. Tvorba zadání sama nezaloží osobní případ. Při vstupu do čtení se volba učitelského režimu přenese do příběhu.
4. Odkaz s `assignment` nebo QR otevře přímo formulář. Pokus s `attempt` rovnou zahájí nebo obnoví školní práci. Název v záhlaví vede ze školního pokusu na obálku s možností pokračovat pod stejným ID. Při tomto návratu se reset osobního čtení nenabízí.
5. Odkazy s `chapter` stále otevírají kapitolu podle dostupnosti. Parametr `?read` otevírá přímo původní režim čtení s obnovením podle záložky. V pěti původních testovacích souborech se změnila navigace na tuto adresu. Testy průchodu první kapitolou nyní hledají nový popisek. Kontrola klávesnicí ověřuje i přesné znění všech tří tlačítek včetně šipek.

## Kontroly

**247 z 247 testů prošlo** bez vynechání. Původních 238 názvů testů odpovídá běhu v1.1, devět testů přibylo pro obálku. [Srovnání obou šířek](../artifacts/book-cover/preview.html)

Dva [průchody knihou](../artifacts/book-cover/approved-journey.log) začaly na obálce. Osobní čtení při šířce 1280 px i školní pokus při 390 px dokončily všech 31 scén a přehrály po 30 zvukových ukázkách. V obou případech proběhla kontrola bez zachycených chyb.

- [Nové testy](../tests/book-cover.test.mjs) ověřují dvě desky, úzké obrazovky, klávesnici, pohyb, všechny kapitoly, ochranu uložené práce při resetu, starší verzi uložené hry, nedostupné úložiště, historii prohlížeče, předpis aktivit a školní odkazy.
- [Edge](../artifacts/book-cover/approved-edge.json) ověřil pokračování z osobní rozehrávky, shodu obsahu vygenerovaného QR s odkazem a pokračování stejného pokusu ve druhém profilu. Mobilní náhled používá šířku telefonu v prohlížeči na počítači. Ověření fyzickým telefonem neproběhlo.
- Snímky a [protokol testů](../artifacts/book-cover/v12-approved.log) jsou v místní ignorované složce `artifacts/book-cover`.
