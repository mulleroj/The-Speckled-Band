# M13.11 — Celý autorský playtest

## Výsledek

Přidán lokální Windows spouštěč na dvojklik pro celý dosud hratelný průchod. Otevře hru na začátku Chapter I s parametrem `devPreview=ch03` a vedle ní stávající checklist Chapter III. Hráčka pokračuje běžným herním ovládáním přes Chapter II do S01–S06. Chapter III zůstává `planned`, není registrována jako běžná kapitola a preview se nepřipojuje k produkční evidenci ani ukládání.

Spouštěč používá stávající `tools/serve.mjs`, který obsluhuje skutečné runtime MP3 a binduje pouze na `127.0.0.1`. Od M13.12 pro každé nové spuštění vybere nový volný loopback port, aby staré uložené Chapter II záznamy z dřívějšího autorského běhu nepřeskočily novou cestu do Chapter II. Jiný port vytváří nový origin úložiště prohlížeče; původní save na původním portu zůstává nedotčený. Před novým spuštěním se bezpečně ukončí předchozí server spravovaný launcherem. Server běží skrytě na pozadí. Volitelný `stop-full-game-author-playtest.cmd` ukončí jen proces, který spolehlivě odpovídá záznamu vytvořenému spouštěčem; jiný proces ponechá nedotčený.

## Jak playtest otevřít

1. Na počítači s Node.js 20+ a nainstalovanými závislostmi projektu dvojklikněte na `open-full-game-author-playtest.cmd` v kořeni tohoto checkoutu. Terminál ani ruční URL nejsou potřeba. Otevřou se dvě karty: hra a autorský checklist.
2. Začněte v Chapter I a hrajte po jednotlivých obrazovkách. Používejte tlačítka příběhu k pokračování, volbám a pozorování. Po dokončení Chapter I vyberte **Continue to Chapter II**; po závěru Chapter II vyberte **Continue to Chapter III S01 · Developer preview**. Pak pokračujte v pořadí S01–S06 až do obrazovky dokončení preview.
3. Text zůstává v každé scéně dostupný. Tlačítkem **Play audio** spustíte skutečný existující MP3 klip; stejným tlačítkem jej pozastavíte. Nový klip nahradí předchozí a přechod scény zvuk zastaví. Pokud audio není k dispozici, lze příběh dál číst a hrát.
4. Myš i dotyk ovládají tlačítka a interaktivní prvky. Klávesnicí přecházejte tabulátorem, volbu aktivujte Enterem nebo mezerníkem. Návrat z Chapter III proveďte tlačítkem pro návrat do dokončené Chapter II nebo Escape.
5. V kartě checklistu označte kontrolu každé scény, zapište přesné místo a připomínku do textového pole a doplňte celkové poznámky. U poslechu vyberte pouze výsledek, který jste skutečně ověřila.
6. Stiskněte **Download comments as JSON** a ponechte stažený soubor JSON jako výstup playtestu. Checklist data neposílá ani neukládá do herního save; před zavřením karty připomínky exportujte.
7. Až skončíte, dvojklikněte na `stop-full-game-author-playtest.cmd`. Pokud server spouštěč nespravuje (protože znovu použil již běžící server), zavřete příslušný server podle toho, jak byl původně spuštěn.

Checklist z M13.8 zůstává na původní cestě: `previews/m13.1-ch03-s01/author-playtest.html`. Jeho export je lokální JSON; nevzniká upload ani zápis do save/evidence.

## Testy a ověření

- PowerShell parser obou pomocných `.ps1` souborů: **PASS**.
- Cílený Chromium průchod přes server spuštěný skutečným launcherem v režimu `-NoBrowser`: **1/1 PASS**. Launcher otevírá `http://127.0.0.1:<port>/?chapter=ch01&devPreview=ch03`; test použije přesně vrácenou adresu, dokončí Chapter I a II, vstoupí do developer preview, projde S01–S06 a ověří pořadí, přenos sedmi dočasných záznamů, zachování query parametru, neaktivní Chapter III, zastavení Chapter II audia a nulovou změnu produkčního save během preview.
- Celá projektová sada `npm test`: **125/125 PASS**. Zahrnuje Chapter I/II regresi, mosty, všech šest scén preview, test checklistu/JSON a HTTP ověření všech **123/123** runtime MP3 cest.
- `git diff --check`: **PASS**. Git vypsal pouze upozornění na konverzi LF/CRLF u již existujících změněných souborů.
- Automatizované audio události používaly v Chromium mock `Audio`; testy potvrdily požadavek na interakci, zastavení/překrytí a textový fallback. HTTP testy potvrdily dostupnost skutečných MP3 souborů. **Skutečný fyzický poslech přes reproduktory/sluchátka nebyl proveden.** Autorka jej může uskutečnit při tomto playtestu.

## Změněné soubory

- `open-full-game-author-playtest.cmd` — dvojklikové spuštění.
- `tools/start-full-game-author-playtest.ps1` — bezpečné lokální spuštění/reuse serveru, automatické otevření hry a checklistu; `-NoBrowser` je určen pro automatický test.
- `stop-full-game-author-playtest.cmd` a `tools/stop-full-game-author-playtest.ps1` — bezpečné zastavení serveru spuštěného tímto launcherem.
- `tests/ch01-ch03-journey.test.cjs` — na Windows spouští skutečný launcher a Chromium připojuje na URL, kterou launcher vygeneroval; při vlastním spuštění také server bezpečně ukončí.
- `docs/M13_11_FULL_GAME_AUTHOR_PLAYTEST.md` — tento návod a report.

## Hranice ověření

Chapter III zůstává `planned`. Žádný scénář, audio soubor/manifest, save-v3, Evidence Board ani produkční registr kapitol nebyl změněn. V pracovním stromu již před touto etapou existovalo rozsáhlé WIP; zachoval jsem je a nevytvořil commit ani push. Prohlížečový průchod simuluje audio playback, proto je nutné, aby autorka zvlášť poslechla skutečné klipy a zaznamenala hodnocení v checklistu.
