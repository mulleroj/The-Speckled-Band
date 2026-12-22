# Jeden případ, pět kapitol
## Etapa A · Audit a návrh detektivního čtení pro The Speckled Band

**K rozhodnutí autorky** · Doporučuji pilot v **III/4 · Unusual Details**. Po Holmesově zkoušce nabídnout Watsonovi jedinou možnost navíc, **Find the evidence**. Žák podtrhne větu, která změnila jeho názor, a připne ji ke své domněnce. Za dvě až čtyři minuty vznikne první vlastní argument. Původní **Continue** zůstane dostupné.

**Rozsah auditu** · Místní pracovní verze M19 v `C:\Users\mulle\source\The-Speckled-Band`, včetně místně upravených i nesledovaných souborů nad `d7b137c`. Samotný commit všech pět kapitol neobsahuje. Větev `feat/detective-reading-audit-a` vychází ze stejného bodu jako původní `feat/m06-visual-integration`. Starší kopie v OneDrive nemá v kořeni Git repozitář. Předmětem návrhu je běžná cesta z [hlavního vstupu](../src/main.js), nikoli samostatné vývojové náhledy. Níže jsou uvedeny i informace pro učitele. Dokument není určen do žákovského rozhraní.

## 1. Přehled po kapitolách

Náročnost odhaduji pro přidání k současné hře. Nízká znamená obsah ve známém ovládání, střední nový typ interakce, vyšší společný stav nebo práci s citlivým odhalením. P1 označuje jádro návrhu, P2 následné rozšíření a P3 volitelné zdokonalení. Pořadí práce je v oddílu 8.

| Kapitola | Současný stav | Navrhované rozšíření | Didaktický přínos | Náročnost | Priorita |
|---|---|---|---|---|---|
| [I · An Early Visitor](../src/content/ch01.js) | 6 obrazovek včetně obálky. Prohlídka rukavice, rukávu a výrazu, okamžitá odezva, spojení jízdenky s blátem, úsudek o cestě, tři otázky s přepisem a hlasem Helen. Až 7 stop. | V závěru připnout k písknutí, kdo je slyšel a kdy. Jedna krátká předpověď, co ověřit v domě. | Rozlišit vlastní výpověď od převyprávěné, vyhledat časové výrazy, předvídat. | Střední | P1 |
| [II · The Man from Stoke Moran](../src/content/ch02.js) | 6 scén, 4 stopy. Reakce na otisky na zápěstí, pracovní hypotéza, výhrůžka, pohrabáč, zpráva o závěti, výběr otázky na cestu. Opakování a vysvětlení odpovědí. | V II/5 vybrat údaj z Holmesovy zprávy. Spojit s možností finanční ztráty a říci, co z ní neplyne. | Rychle určit téma, najít částku a podmínku, odlišit motiv od důkazu viny. | Nízká až střední po pilotu | P1 |
| [III · The House of Secrets](../src/content/ch03.js) | 6 scén, 7 stop. Lešení a Helenin názor, mapa tří oken, zkouška okenic, dva detaily v pokoji, třídění poznámek, příprava signálu. Nápovědy, textová cesta a návrat k rozpracovanému úkolu. | V III/4 propojit Heleninu domněnku, výsledek zkoušky a vlastní opravu úsudku. V III/5 později zkusit, co platilo kdysi a co víme dnes. | Doložit změnu názoru přesnou větou a odlišit pokus od vysvětlení. | Vyšší poprvé, střední pro další scénu | **P1 · pilot** |
| [IV · The Night Watch](../src/content/ch04.js) | 7 scén a přechod u dveří. Signál, původ zprávy, rozhodování za tmy, zvukové efekty, řazení tří vjemů, otázka. Poznámky podle průchodu. | Po výkřiku porovnat dva již slyšené okamžiky s Watsonovými větami. Připojit jedinou otevřenou otázku k V. | Poslech i čtení se stejnou možností uspět. Rozlišit současnost dějů, pořadí a příčinu. | Střední | P2 |
| [V · The Final Deduction](../src/content/ch05.js) | 5 scén. Seřazení čtyř událostí s možností přeskočit, zápis ze tří voleb, jeho úprava, otevření dveří, vysvětlení a volitelné třídění zdrojů. | Před otevřením přiložit vlastní citace a pochybnost. Po vysvětlení porovnat původní zápis s tím, co se změnilo. | Obhájit závěr i s neúplnými znalostmi, ocenit správný argument při chybné předpovědi. | Vyšší | P2 |

**Co už funguje.** [Spis a tabule](../src/view/evidence-board.js) rozlišují pozorování, svědectví, Holmesův výzkum a hypotézy. Karta uvádí původ. [První ruční vazba](../src/view/evidence-connections.js) je určena pro konkrétní dvojici jízdenka a bláto. Vybrané hypotézy II se vykreslují při aktivní II. [Terénní úkoly](../src/view/ch03-field-notes.js) přidávají obrázek, slovní alternativu, kontrolu, nápovědu a opakování. *Compare your notes* nabízí větné začátky. Ve IV se [poznámky odvozují z odpovědí](../src/engine/ch04.js). Ve V jsou souhrn příběhu, osobní poznámky IV a získané karty I–III oddělené části spisu.

**Co schází.** Žák zatím nemůže průběžně podepřít svou vlastní domněnku přesným úryvkem a později ho v původním kontextu znovu posoudit. Vybraná kartička, zvolená odpověď, automatický souhrn a vlastní citace mají odlišný význam. Například přímý start v II je možný. Souhrn I ve V proto nesmí automaticky založit žákovi citaci z I. Ani 18 stop z úplného průchodu není povinné minimum.

## 2. Pilot III/4 krok za krokem

**Proč právě zde.** V II/5 by šlo levněji ověřit výběr částky, ale správný úsudek už je v nabízené odpovědi. I/5–6 vyžaduje rozlišit dialog, přepis rozhovoru a souhrnnou kartu. III/4 má jeden pokoj, dva přesně oddělené okamžiky, identifikátory jednotlivých replik, obrázek, tři ověřené přehrávače a přirozený důvod názor opravit. IV potřebuje udržet napětí a V má nejvyšší riziko vyzrazení.

1. **Před zkouškou.** Ponechat nalezení šňůry a otvoru, odezvu i současnou otázku na Helenin názor. V deníku lze dobrovolně poznamenat *I think …* nebo *I’m not sure yet.* Helenino „I thought“ se označí jako její domněnka. Zatím se nenabízí výsledek ani jeho název.
2. **Po zkoušce.** Až se objeví druhá část téže scény, nabídnout *What makes you doubt that the rope calls the housekeeper? Find a line in the story.* V režimu výběru jsou označitelné už přečtené věty včetně věrohodných slabších vodítek. Přehrání zůstává samostatné. Kliknutí, dotyk, Enter nebo mezerník vyznačí úryvek inkoustovou linkou, symbolem a slovním stavem. Další stisk výběr zruší.
3. **Zápis.** *Keep this line* uloží vybraný úsek, mluvčího, scénu a odkaz na stopu. Žák doplní *I thought … / Now I think … because … / I still don’t know …* podle potřeby výběrem začátku nebo vlastními slovy. Stručná odpověď stačí. Nová poznámka se nepočítá jako další dějová stopa.
4. **Tabule.** Vybrat vlastní myšlenku o funkci šňůry, vztah *makes me doubt* a citaci. Lze změnit vazbu, přidat druhý doklad nebo vrátit předchozí verzi. Tlačítko *Read in context* ukáže jen již dostupnou okolní pasáž. Zavření vrátí fokus i polohu čtení. Původní pokračování funguje také bez zápisu.

### Klíč pro autorku a Teacher Mode

Zdroj textů je [adaptace III/4](../src/content/ch03.js), bloky `s04Opening` a `s04Inspection`. Každou z prvních dvou vět lze přijmout samostatně. Druhá vysvětluje více. Nevyžadovat obě.

| Vybrané místo | Co dokládá | Navržená krátká reakce po výběru |
|---|---|---|
| Watson · *No bell rang.* · `ch03.s04.watson.no-bell` | Přímý výsledek jednoho pokusu. V kontextu ukázat i předchozí zatažení. | *Yes. What did Holmes do just before this?* |
| Holmes · *It is not attached to any wire.* · první věta `ch03.s04.holmes.no-wire` | Konkrétní důvod pochybovat o spojení se zvonkem. | *Yes. Does that tell us what the rope is for?* |
| Helen · *I thought it went to the housekeeper's room.* · první věta `ch03.s04.helen.rope-belief` | Správný doklad původní domněnky. Samotný nedokládá výsledek zkoušky. | *That was Helen’s idea. What happened when Holmes tried it?* |
| Vypravěč · *Holmes took the rope and pulled it firmly.* · `ch03.s04.narration.rope-test` | Postup pokusu. Lze uložit jako kontext, pro výsledek ještě něco chybí. | *You found the test. What happened next?* |

**Příklad žákova zápisu B1** · *I thought the rope rang a bell. Holmes pulled it, but no bell rang. I still don’t know why it is there.* Přijatelná je i opatrnější možnost *It may be broken.* Uložit jako domněnku. Ani jedna z vět nedokazuje účel šňůry nebo úmysl konkrétní osoby. Zatím nesdělovat pozdější vysvětlení.

**Učitelská karta na 3–4 minuty.** Cílem je odlišit něčí očekávání od výsledku zkoušky a podložit změnu názoru. První minutu volí každý větu sám. Ve dvojici jeden čte jako Watson, druhý se ptá *What makes you think so? Can you show me the line?* Poté si role vymění. Skupina srovná sílu obou dokladů. Slabším nabídnout přehrání, zvýraznit *thought* a začátek *I heard …*. Pokročilým položit *Could a broken bell explain this? Which line makes you less sure?* Klíč výše je dostupný teprve po dosažení zkoušky a vědomém otevření učitelem.

**Měřítko pilotu.** Při krátké zkoušce ve třídě sledovat, zda žák bez nápovědy ukáže vhodnou větu, vysvětlí rozdíl mezi názorem a zkouškou a dokáže pojmenovat jednu nejistotu. Zvlášť zaznamenat, zda našel návrat do textu a zda aktivita nezdržela další čtení. Jde o návrh budoucího pozorování, žádná žákovská data se nyní nesbírají.

## 3. Které mechanismy mají v příběhu své místo

| Mechanismus | Rozhodnutí, místo a pravidlo | Náročnost a hlavní riziko |
|---|---|---|
| A · Detective’s Notebook | Rozšířit stávající spis od III/4, později ve všech kapitolách. Dějové stopy automaticky, vlastní komentář dobrovolně. | Střední. Devět trvale otevřených oddílů by překrylo četbu. |
| B · Investigation Board | Pilot se dvěma typy karet, citací a hypotézou. Později přidat osoby, místa, čas, motiv a vztahy. Vždy vybrat důvod vazby. | Vyšší. Volné provázky bez vysvětlení vedou k hádání. Pro alibi chybí vhodná dvojice výpovědí, žádné nedopisovat. |
| C · Evidence and Deduction | III/4, později II/5. *What did you notice? What might it mean? Which line supports your idea?* U každé zásadní stopy nabídnout zápis, pouze ve vybraných scénách žáka oslovit. | Střední. Rozlišit *may*, *probably*, *I can show that …*. Poslední možnost vyžaduje přesně vymezené tvrzení. |
| D · Find the Evidence | **Nejvyšší priorita.** Volba věty nebo části repliky, více platných dokladů, vysvětlení, uložení a návrat ke zdroji. | Střední. Změna textu může posunout hranici citace. Kontrolovat úryvek proti zdroji. |
| E · Witness Statements | V I porovnat dvě Heleniny zprávy a ve III její předpoklad s pokusem. Označit oba úseky a zvolit *same event / different time / different source / new evidence*. Přehrát každou původní repliku zvlášť. | Střední. Julia je zprostředkovaná Helenou. Nevytvářet hlas Julie ani spor tam, kde se liší čas či zdroj. |
| F · Red Herrings | Návrat k dřívějšímu úsudku v II/4, III/5 a V. Vlastní štítek lze změnit s krátkým zdůvodněním. | Nízká až střední. Předem označená falešná stopa prozrazuje závěr. |
| G · Timeline Reconstruction | Zachovat IV/5 a V/1. Přidat přesun karty tažením i tlačítka *Earlier / Later*, výběr karty a cíle a oznámení nové pozice. | Střední. Nerozdělit souběžné děje u zápalky a písknutí. Nepřidávat třetí povinné řazení. |
| H · Interactive Crime Scene | V III využít existující zvětšení, případně lupu nad původním detailem. IV/2 může připomenout denní pohled. | Nízká pro zvětšení, vyšší pro porovnání. Odložit otáčení předmětů a hledání rozdílů mezi odlišnými kresbami. Trezor zůstává uzavřený. |
| I · Sherlock’s Challenge | V III/6 navázat na volbu otázky. *Which idea would you test tonight?* Vybrat vlastní nebo nabídnutou hypotézu, doklad a chybějící údaj. | Střední. Reakce podle struktury, např. *You have a clue. What do you still need to check?* Použít pouze schválenou odpovídající nahrávku, jinak ponechat text. |
| J · Watson’s Hints | Doplnit dnešní nápovědy jako Watsonovy poznámky v první osobě. Žák zůstává Watsonem. | Nízká až střední. Hráč si o další krok řekne sám. Nápověda nezíská stopu. |
| K · Final Deduction | Ve V rozšířit dnešní zápis a zachovat jeho odevzdání i samostatné otevření dveří. Po vysvětlení porovnat s původním zápisem. | Vyšší. Žádné budoucí možnosti nebo média v nabídce, čtečce ani v předčasné zpětné vazbě. |

### Co bude v deníku a na tabuli

V pilotu otevřít ve stávajícím spisu jediný list pro práci s důkazy. Devět oddílů jsou postupné pohledy na společné záznamy. V další etapě je seskupit do tří částí.

- **Co jsem získal** zahrnuje *Evidence* s neměnným zdrojem, *Observations* pro vlastní zápisky a *Witnesses* s mluvčím i původním pozorovatelem.
- **Kde a kdy** zahrnuje *Locations* pro skutečně navštívená místa a *Timeline* pro čas události. Zvlášť ukázat, kdy se o ní Watson dozvěděl.
- **Co si myslím** zahrnuje *Hypotheses* s historií oprav, *Suspects* jen pro osoby, které žák sám vybere z již známých, *Unanswered Questions* a *Conclusions*. Zrušení podezření ponechá původní důkaz beze změny.

Na tabuli žák zvolí první kartu, vztah a druhou kartu. Například Holmesova zpráva o penězích → *supports* → možný motiv. Jiná vazba může znít *makes me doubt*, *happened before*, *was reported by* nebo *was seen in*. Příbuzenství není důkaz viny. Nepřipustit vazbu na sebe, duplicitu či neodhalený cíl. Významový nesouhlas ponechat k diskusi. Na telefonu číst vztah jako větu. Na velké ploše lze přidat provázek ke stejnému textu. Při opravě zobrazit *I changed my mind because …* a uchovat předchozí verzi.

### Jak zacházet s falešnou stopou

| První dojem | Co může žák už nyní přezkoumat | Férové přehodnocení |
|---|---|---|
| I/3 · Návštěvnici je zima. | Holmesova pobídka k ohni a návštěvničina odpověď o strachu. | Třes je vidět. Důvod uvádí sama. Opravit první vysvětlení a ponechat pozorování. |
| II/3–4 · Síla člověka dokazuje jeho vinu. | Watson byl u ohnutí pohrabáče na Baker Street. U Juliiny smrti nebyl. | Výhrůžka i pohrabáč jsou relevantní pro zastrašování. K určení pachatele nestačí. |
| III/3 · Někdo prošel zavřenými okenicemi. | Holmes zvenčí zkouší zavřené okenice. Samotné okno při zkoušce zůstává otevřené. | Konkrétní cesta je méně pravděpodobná. Pokus nevylučuje veškeré možnosti vstupu. |
| III/5 · V trezoru jsou stále jen listiny. | Helen nahlédla dovnitř jednou před lety. | Záznam o minulosti zůstává. Dnešní obsah je neověřený. |
| IV/4 až V · Hluk venku vše vysvětluje. | Watson slyšel zvuk podobný kočce. Později zaznamenal vjemy u otvoru. | Přirovnání neurčuje zdroj. Žák může oslabit hypotézu, samotný zvuk byl skutečný. |

Nabídnout osobní štítky *Confirmed evidence*, *Possible evidence*, *Unverified information*, *Irrelevant information* a *Disproved hypothesis*. Poslední přiřadit výhradně k hypotéze s uvedeným protidůkazem. *Irrelevant* vztahovat ke konkrétní otázce. Umožnit ponechat vše bez hodnocení. Potvrzená výpověď znamená, že daná slova zazněla. Jejich obsah může stále potřebovat ověření.

## 4. Další autorské náměty

| Námět a přesné místo | Co udělá Watson a co tím procvičí | Náročnost | Riziko a ochrana |
|---|---|---|---|
| **Kdo slyšel písknutí?** · I/5–6, připomenutí po IV/6 | Srovná tři časové údaje z Helenina vyprávění. Připne *Julia told me*, *On the night Julia died* a *Last night* ke správnému posluchači. Ve IV přidá vlastní zkušenost. Poslech a práce se zájmeny. | Střední | První údaj označuje několik nocí. Zobrazit tři období bez vymyšlených dat. Podobný zvuk ještě nedokazuje stejný zdroj. |
| **Modrý list** · II/5 | Podle existující ilustrace dá Holmesovým číslům krátký nadpis a najde, která částka platí za jaké podmínky. Čtení pro hlavní smysl a přesný údaj. | Nízká | List označit jako Watsonův výtah z Holmesovy zprávy. Žák originál závěti neviděl. |
| **Dopis pro mé budoucí já** · III/6 → IV/3 | Před odchodem zvolí detail, podle něhož pozná správný signál. Svou zapečetěnou poznámku otevře až po skutečném signálu a ukáže příslušné okno na staré mapě. Predikce a orientace v prostoru. | Střední | První světlo na vysoké části domu nesmí předem spustit otevření. Karta je Watsonova pomůcka, žádný nový dějový dopis. |
| **Co bych mohl dosvědčit?** · IV/6 → V/4 | Po zápalce dokončí *I heard … but I couldn’t see …* Po výkladu porovná svůj zápis s Holmesovým hlasem. Dvojice odliší vlastní smyslovou zkušenost od dodatečného výkladu. | Střední | Druhou polovinu zpřístupnit až s vysvětlením. Po návratu do IV zůstane skrytá. |

## 5. Vedení hodiny

**Čtyři volitelné úrovně pro III/4 po zkoušce.** 1. *What changed my mind?* 2. *I’ll read the lines just after Holmes pulled the rope.* 3. *What did I hear? What did Holmes check?* 4. *I’ll compare Helen’s idea with the result. I can choose a line about the sound or the wire.* Žádná úroveň větu sama nevybere. Před zkouškou ponechat nynější nápovědy k orientaci v obrázku.

**Teacher Mode dnes.** [Společná funkce](../src/teacher/teacher-mode.js) zobrazuje předanou poznámku. I má učitelské texty podle scény, II rozlišuje vedení před pokusem a vysvětlení po něm. III přidává slovní zásobu z viditelného textu a dobrovolnou reflexi. IV a V mají pokyny u scén. Přepínač se ukládá, ve IV a V i v samostatných pozicích. Při kontrole III/4 zůstal po obnovení aktivní.

**Návrh.** Ponechat doplňující otázky a viditelné označení režimu. Každá nová karta má cíl, dovednost, čas, organizaci práce, základní a pokročilou podporu. Druhou část s klíčem, zdroji, alternativami a vysvětlením otevřít až po dosažení příslušné fáze a zvláštním úkonu učitele. Při změně scény, obnovení a vypnutí klíč zavřít. Žákovská stránka nemá skryté odpovědi v popiscích. Statický přepínač chrání před náhodným promítnutím, nezajišťuje utajení souborů před cíleným čtením zdroje.

**Rozložení dovedností.** I propojí *listening*, *comparing* a *predicting*. II přidá *skimming* a *scanning*. III procvičí *reading for detail*, *making inferences* a *vocabulary in context* na slovech *shutters*, *wire* a *above*. IV rozvíjí *sequencing* a *critical reading* pomocí výrazů *as*, *then*, *much later* a *like*. V zakončí *evidence-based reasoning* a *speaking*. Stačí jedna výraznější zastávka na kapitolu. Poslech má vždy psanou cestu.

**Závěrečná zpráva.** K nynějším třem volbám připojit možnost doplnit koho podezírám, proč, jak se to mohlo stát, doklady, zavádějící stopu a otevřenou otázku. Povolit *I don’t know yet.* Při odevzdání uchovat snímek argumentu, před otevřením dveří respektovat existující úpravy. Po výkladu položit *Which fact changed your mind? Do you agree with your partner? Is there another possible explanation?* Učitel může přidělit po jednom bodu za přesný zdroj, přiměřený úsudek, práci s protidůkazem a vysvětlenou míru nejistoty. Shodu s řešením posoudit zvlášť. Automaticky kontrolovat vazby a známé úryvky, volný jazyk ponechat učiteli.

Dějové hranice vycházejí z [povídky z roku 1892](https://en.wikisource.org/wiki/The_Adventures_of_Sherlock_Holmes_%281892%2C_US%29/The_Adventure_of_the_Speckled_Band) a [projektových pravidel](../PROJECT_BIBLE.md). Zachovat geografii pokojů a posloupnost pokusů. Po konci je vhodné mluvit o Holmesově omylu a předsudcích. Etnická příslušnost nikdy není indicií. Fiktivní chování zvířete nevydávat za přírodovědný poznatek.

## 6. Technická architektura

Zachovat statické HTML, CSS a JavaScript s moduly ES, lokální média a úložiště prohlížeče. [Přehled případu](../src/content/case.js) obsahuje pět kapitol, ale úplné seznamy scén jen pro I–II. III má [vlastní produkční zobrazení](../src/view/ch03-production-view.js), IV a V samostatné moduly. Jediné procházení seznamu scén v přehledu by část případu minulo. Navrhuji společný deník s malým převodem dat v každé kapitole.

### Co se ukládá dnes

| Zdroj | Ověřené chování | Důsledek pro návrh |
|---|---|---|
| [state.js](../src/engine/state.js) · `baker-street-save:v2:case.speckled-band` | Aktuální obálka má **verzi 3**, i když název klíče obsahuje v2. Umí načíst starý formát v2 i původní `sherlock-speckled-band-ch01-v1`. I a II mají vlastní historii včetně stop, voleb a stavu úloh. | Neměnit název ani vkládat libovolná pole do validovaných dat. Normalizace může neznámé položky vypustit. |
| III · stejná obálka, `chapters.ch03` | Kontrolní bod obsahuje scénu, fázi, poslední blok, průzkum, aktivity, stopy a dokončení. Při znovuotevření II může být zachován, i když je III zamčená. | Pouhá existence záznamu nedává přístup. Obnova nebo čtení citace nesmí volat událost pro získání důkazu. |
| [IV](../src/engine/ch04.js) a [V](../src/engine/ch05.js) · `baker-street.case01.ch04.v1.linked` a `baker-street.case01.ch05.v1.linked` | IV ověřuje posloupnost odpovědí a rozpracované pořadí. V uchovává časovou osu, odpovědi, odevzdání a jazykovou reflexi. Náhledy mají oddělený režim. | Odpovědi IV zobrazit přes stávající odvozené poznámky. Při přeskočení nevytvořit osobní odpověď. Použít stávající kontrolu odevzdání V. |
| [journey.js](../src/engine/journey.js) · `baker-street.case01.last-chapter.v1` | Pamatuje poslední kapitolu. I a II jsou přístupné rovnou, III po dokončení II, IV po III a V po dokončení IV. | Záložka určuje návrat, nikdy sama neodemkne obsah. Při čtení úryvku neměnit aktivní kapitolu. |

### Navržené části a tok dat

1. **Katalog aktivit.** Společná definice obsahuje stabilní ID, kapitolu, scénu, nejčasnější blok, typ úkolu, otázku B1, dostupné segmenty, uznávané alternativy či kombinace, odezvy a nápovědy. Učitelský klíč oddělený. Nová otázka známého typu znamená nový záznam a test, bez změny ovládání.
2. **Odkaz na text.** Ukládat ID bloku a autorsky pojmenovaný úsek s ověřeným zněním. Při přípravě ověřit, že úryvek patří právě do daného bloku a je jednoznačný. V I čerpat odpovědi z [reálného přepisu](../src/view/ch01-view.js), který se liší od shrnutí. Ve II se liší čísla dialogů a nahrávek. Například věta o částkách má v textu ID `ch02.s05.holmes.02`, v přehrávači `ch02.s05.holmes.04`. Použít současné [párování replik a audia](../src/audio/audio-player.js). Zvýraznění nesmí změnit původní řetězec ani obalit tlačítko zvuku dalším tlačítkem.
3. **Pravidla viditelnosti.** Nejprve ověřit odemčení, poté hranici právě čtené kapitoly, dosaženou scénu, fázi, skutečně zvolenou větev a zdroj. Po návratu do III nepřidávat poznámky či texty IV–V ani jejich počty. Citace ze starší scény zobrazit jen v režimu čtení s původním okolím omezeným na dostupné bloky. U již dokončené III nabídnout v jejím spisu návrat k dostupné pasáži III/4 bez restartu.
4. **Společná data.** Nový samostatný klíč `baker-street.case01.notebook.v1` je návrh. Obsahuje verzi, případ, revizi, poznámky, citace, historické verze hypotéz, vztahy, rozepsané odpovědi, nápovědy a případný snímek závěrečného zápisu. Osobní položky nesou zdrojovou kapitolu a fázi. Vazba má vlastní ID, oba konce, vztah a volitelné zdůvodnění. Autoritativní seznam získaných stop se dál čte z hry. Nekopírovat do deníku celý text ani média.
5. **Rozhraní.** Sdílený obsah vložit do stávajících panelů. I–II mají dialog s kartami, III samostatnou sekci, IV–V dialog. Zachovat jejich navigaci. Uvnitř nabídnout stejný výběr textu, editor poznámky, propojení karet a čtečku zdroje. Žádné účty, síťové hodnocení, databáze nebo generování hlasů.

**Přesná hranice pilotu.** Ve scéně `ch03.s04.unusual-details` končí fáze 0 blokem `ch03.s04.helen.ventilator-date`. Po dokončení či přeskočení terénní úlohy následuje fáze 1 s koncem `ch03.s04.narration.question`. [Dějové události](../src/content/ch03.js) přidají `julia-room-bell-rope` a `julia-room-ventilator` až při příslušných replikách. Nabídku nového rozboru připojit ke konci fáze 1. Při přeskočení ponechat rozbor dostupný ve spisu, bez další výzvy. Selhání načtení deníku neblokuje Continue.

### Kompatibilita a rizika

| Situace | Přístup pro etapu B a ověření |
|---|---|
| Starší pozice bez deníku | Načíst existujícími funkcemi, odvodit viditelné stopy, začít s prázdnými osobními záznamy. Nový klíč zapsat až při vlastní akci. Porovnat před a po otevření spisu původní pozice. Otestovat M01, v2, v3 s částečnou III i dokončenou V. |
| Rozbitý zápis, plné úložiště, další karta | Kontrolovat verzi, povolená ID, délky, vazby a revizi před zápisem. Neznámou nebo poškozenou verzi automaticky nepřepisovat. U budoucí migrace nejprve ověřená kopie pod novým klíčem. Při chybě viditelně hlásit neuložené změny, ponechat je v paměti a nabídnout opakování. Nezaručovat obnovu po vymazání dat, v anonymním okně nebo na jiném zařízení. |
| Restart a sdílený počítač | Restart kapitoly předem vysvětlit. Navrhuji odpojit její staré zápisy od nového průchodu, skrýt závislé vazby a zachovat jiné kapitoly. Původní práci bez výslovného rozhodnutí nemazat. Záznamy držet bez jmen. Na sdíleném profilu může další čtenář vidět lokální práci, proto pro třídu předem zvolit společný nebo oddělený profil. |
| Předčasné odhalení | Nepřístupný obsah nevkládat ani do DOM, názvů, alternativních textů, nápověd nebo učitelského klíče. Zachovat pozdní načtení [závěru](../src/content/ch05-ending.js), ilustrací a nahrávek až po odevzdání a otevření dveří. Ověřit i návrat V → III, změnu dřívější volby a podvrženou citaci. |
| Ztráta atmosféry nebo čitelnosti | Zachovat tmavé pozadí, zlaté linky a současné ilustrace. Do otevřeného spisu vložit list s krémovým papírem, tmavým inkoustem a rukopisem jen u dekorace. Na [mobilu](../artifacts/audit-reading-a-390-16.jpg) už záhlaví zabírá několik řádků. Využít stávající tlačítko spisu. Na [větší ploše](../artifacts/audit-reading-a-1366-16.jpg) zachovat obraz vedle četby. Žádné nové povinné animace ani zvuky. |
| Přístupnost a výkon | Použít nativní tlačítka, viditelný fokus, stav výběru i slovně, Escape a návrat na konkrétní větu. Dotykové cíle přibližně 44 px, žádná závislost na přejetí myší nebo tažení. Na školní tabuli velké ovládání, bez jemného výběru písmen. Respektovat omezení pohybu. Zobrazovat jen otevřený list, ukládat text s krátkou prodlevou a dokončit zápis při opuštění pole. Poznámky vykreslovat jako čistý text. Porovnat čas spuštění, odezvu výběru a počet požadavků s totožným průchodem bez deníku. |

## 7. Co bylo skutečně ověřeno v etapě A

- Prostudovány [projektová pravidla](../PROJECT_BIBLE.md), [dřívější návrh M07](M07_INTERACTIVE_DETECTIVE_GAMEPLAY_BIBLE.md), [audit M18.4](M18_4_AUDIT_I_V.md), [změny M19](M19_FIVE_CHAPTERS.md) a současná implementace. Starší nálezy o chybějící Helenině výpovědi a ztrátě reflexe po opětovném čtení již nepopisuji jako otevřené chyby.
- Znovu spuštěn [průchod M19](../artifacts/m19-journey.mjs) s dočasným místním serverem a oddělenými názvy výstupů. Čistý Chrome přes Playwright, omezený pohyb. [1366 × 860](../artifacts/audit-reading-a-1366.json) i [390 × 860](../artifacts/audit-reading-a-390.json) dospěly od obálky po poslední stránku. V každém průchodu 68 vzorků, 31 různých kombinací kapitoly a nadpisu včetně přechodu u dveří, 30 kontrol spuštění přehrávače, 7 + 4 + 7 karet v závěrečném spisu. Bez zachycených chyb stránky, HTTP chyb a vodorovného přesahu v měřených stavech. Ověřena rozpracovaná mapa, řazení, návrat V → III → V, obnova odpovědí a odložené načtení rozuzlení.
- Doplňková kontrola v izolovaném Chromu 820 × 1180. Přímý vstup do II, restart III v testovací pozici, přeskočení mapy a úkolu III/4. Ve fázi 0 zůstaly tři stopy, ve fázi 1 jich bylo pět. Otevření spisu a přepnutí učitelského režimu nezměnilo kontrolní bod III. Obnovení zachovalo obě fáze při samostatných kontrolách. Spuštěny repliky Helen, Watsona a Holmese z klíče pilotu.
- **42/42 cílených testů prošlo**, žádný přeskočen. Sady v [tests](../tests/) začínající `m14-4-stage2-save`, `m14-5b-evidence`, `m14-8d-regressions`, `m16-1-night-watch`, `m17-final` a `m19-linked`. Zahrnují i dostupnost bez některých médií, blokované úložiště, návrat k dřívější kapitole a ochranu finále.
- **Meze ověření.** Jde o výběr testů současné hry. Nebyla opakována celá regresní sada, plný poslech ani měření rychlosti. Obnovení stránky není úplné ukončení a opětovné spuštění prohlížeče. Zbývá fyzický telefon, tablet, školní tabule, čtečka obrazovky a práce se třídou. Autorský výběr pracovních hlasů I tento audit nemění.

## 8. Doporučené pořadí a rozhodnutí

1. **B po schválení** · Pouze III/4. Nejdříve ověřit zdrojové bloky a hranice viditelnosti, potom list deníku a obnovu, výběr dokladu, opravitelnou hypotézu a jednu vazbu, nakonec učitelskou kartu. Bez dalších mediálních podkladů. Předložit místní náhled a výsledky.
2. **Přijetí pilotu** · Obě správné citace fungují samostatně, slabší doklad dostane vysvětlení. Změna názoru i rozepsaný text přežijí zavření a nové otevření téhož profilu na stejné adrese. Ani přeskočení, opakované otevření spisu či výpadek médií nezmění původní děj, počet stop ani dostupné volby. Následuje rozhodnutí autorky.
3. **C po přijetí** · I jako krátké uvedení do zdrojů, II jako první obhajoba motivu, doplnění III o časovou platnost svědectví, IV jako návrat k signálu a zvuku, V jako porovnání původního a konečného úsudku. Pokročilou grafiku tabule a lupu řešit až podle uživatelského přínosu.
4. **D** · Kompletní regrese I–V i přímého vstupu do II, staré pozice, návraty a restarty, fyzická zařízení a asistivní technologie, výkon, porovnání zdrojů a chronologie s předlohou, jazyk B1, poslech, oddělení učitelských odpovědí a kontrola spoilerů také v síťových požadavcích.

**Stav** · Etapa A uzavřena k posouzení. Navržené mechanismy nejsou implementované. Další krok vyžaduje souhlas s pilotem III/4. Sloučení a zveřejnění jsou mimo rozsah.
