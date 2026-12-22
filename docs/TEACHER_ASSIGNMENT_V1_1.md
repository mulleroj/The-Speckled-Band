# Classroom Mode v1.1 · Teacher Assignment

Výchozí verze v1 je uložená v místním commitu `bf25085ad24ed00f166843328c06ac6132107e3e`. Rozšíření v1.1 navazuje na v1 ve větvi `feature/classroom-mode`. Příběh, ilustrace, nahrávky a klíče pro ukládání zůstaly stejné.

## Přejímka na jednom počítači

1. V [knize](http://127.0.0.1:53940/) zapněte **Teacher Mode**. V **Classroom Mode** napište název bez osobních údajů, zvolte aktivity I až IV a stiskněte **Create assignment**. Pátá aktivita je vždy povinná. Pro každý výběr vznikne nové ID.
2. Uložte si ID a seznam aktivit. **Copy assignment** připraví celé zadání do schránky pro ruční vložení do Teams. **Copy link** zkopíruje jen adresu. **Save QR code** uloží PNG. **Duplicate assignment** převezme název a volby do nového formuláře. Odkaz na původní zadání zůstává platný.
3. Pro kontrolu otevřete **Open student view** nebo [ukázku 8.B](http://127.0.0.1:53940/?assignment=sb1.4DF1C7FAA25D.1345.OC5CIMK3IFN0b3B5IHYgcMWZw61ixJtodQ.9D4E0FC4). Má ID `SB-4DF1C7FAA25D-9D4E0FC4` a povinné aktivity I, III, IV a V. Zadejte žákovský kód a vyberte **Start assignment**. Seznam nelze upravovat. Při poškození odkazu si žák musí vyžádat novou kopii.
4. Stejný odkaz a stejný kód v témže profilu a na stejné adrese včetně portu otevřou poslední pokus pro toto zadání. Záleží na velikosti písmen. Jiný kód zahájí samostatnou práci. **New attempt** ponechá předchozí práci v prohlížeči a nabídne export. Nový pokus přebírá předpis učitele. Starší pokusy lze vybrat v **Classroom Mode** podle kódu a ID.
5. Ověřte **Export draft** před otevřením dveří a **Preview my PDF** po uložení původní dedukce. Vytiskněte A4 bez záhlaví a zápatí prohlížeče. [Ukázka po průchodu pěti kapitolami](../artifacts/assignment/wrong-final.pdf) obsahuje i zdůvodněnou chybnou hypotézu. Vlastní práce u nepovinné aktivity zůstává viditelná s označením **Not assigned**. Do souhrnu splněných povinností se započítávají jen předepsané aktivity.
6. V **Reading Mode** s vypnutým **Teacher Mode** lze spustit **Independent practice**. Všech pět úloh je povinných. **Show activity descriptions** ovládá délku zobrazeného popisu. Dříve uložené pokusy v1 si ponechají původní úkoly i původní záznam. Protože nemají ID učitelova zadání, spis uvádí **Independent practice · No teacher assignment**.

## Co ověřuje odkaz

- Statický web používá jediný parametr `assignment` ve formátu `sb1.<náhodná část ID>.<čísla úloh>.<název UTF-8 v base64url>.<kontrolní součet>`. Název je veřejný, může se objevit v historii či protokolu hostitele. Odkaz ani QR neobsahují žákovský kód, odpovědi, identifikátor pokusu nebo data původního čtení.
- Kontrolní součet Adler-32 pomáhá odhalit chyby při kopírování. Učitelský režim je přepínač dostupný komukoli. Učitel musí porovnat ID, název a předepsané aktivity ve spisu se svou kopií. Aplikace neověřuje totožnost, pravost PDF ani úmyslné změny dat. Nové zadání neruší starý odkaz.
- Každý pokus má samostatná data v localStorage. Sdílený profil neposkytuje soukromí. Žákovský kód slouží k vyhledání práce, není heslem. Používejte oddělené profily a exportujte PDF. Odevzdání do Teams je ruční. Úložiště se nesynchronizuje mezi zařízeními.
- Adresy localhost a 127.0.0.1 včetně QR fungují jen na počítači, kde běží server. Pro výuku je nutná dostupná HTTPS adresa a pro uložení originálu prohlížeč s Web Locks. Při zastaveném náhledu lze z kořene projektu v PowerShellu spustit `$env:PORT='53940'; npm.cmd start`.
- Kódování QR probíhá v prohlížeči při vytvoření odkazu. Použitý [qrcode-generator 2.0.4](../src/vendor/qrcode-generator.LICENSE.txt) pochází ze souboru `dist/qrcode.mjs` balíčku npm. Je uložen jako místní modul JS pro statický server. Archiv má SHA-256 `02e2e18a99a90b02dad940851f59b7c3c5fd1ab79cbdece8595cb06328878159`. Dekodér jsQR 1.4.0 sloužil jen k místní kontrole.

## Návrat ze školního pokusu

V Microsoft Edge 160.0.4443.27 se při použití **Zpět** obnovil z BFCache celý formulář včetně vypnutého tlačítka **Start assignment**. Při návratu s `pageshow.persisted === true` formulář znovu povolí odeslání a odebere obsluhu této události. Běžné načtení z historie vytváří nový formulář. Dokud probíhá přechod do pokusu, další událost `submit` se ignoruje.

Po opravě v Edge prošly dva návraty s BFCache a dva s běžným načtením z historie. Další zkouška v místním náhledu zahrnovala tři návraty s opakovaným odesláním. Stejný kód žáka zachoval ID pokusu, jiný kód založil samostatný pokus. Uložily se přesně dva pokusy se stejným předpisem aktivit.

## Kontroly

Výsledek místního běhu je **238 z 238** bez vynechaných testů. Porovnání s protokolem v1 potvrdilo shodu všech 228 původních názvů testů. Git nehlásí změny v jejich souborech. [Úplný místní protokol](../artifacts/classroom/v11-back-final.log) a ukázkové PDF jsou v ignorované složce `artifacts`.

- `node --test --test-concurrency=3 "tests/*.test.*"` spouští původní sadu a deset testů v [teacher-assignment.test.mjs](../tests/teacher-assignment.test.mjs). Původní test s prvním přepínačem v dialogu nyní přepíná popisy. První stav v přehledu označuje přiřazení zadání. Nový test samostatně kontroluje uložená čísla aktivit i všech pět stavů úloh po skrytí popisů.
- Místní Chrome prošel odkazem ukázky na šířce 390 px přes 31 scén až k exportu, reflexi a novému načtení. Kontrola zahrnovala 18 položek spisu a tabule. Pro tuto zkoušku byla upravena pouze vstupní cesta v místní kopii kontrolního skriptu v `artifacts/assignment`. Obě strany výstupního PDF byly zkontrolovány po vykreslení.
- Na šířkách 320, 390, 768 a 1280 px prošly kontroly vodorovného přesahu, ručního kopírování při nedostupné schránce a spuštění klávesou Enter. Nezávislá čtečka přečetla i QR delší adresy při zobrazení na 256 px. Fyzický telefon, sdílení ve skutečných Teams ani veřejné nasazení nebyly součástí ověření.
