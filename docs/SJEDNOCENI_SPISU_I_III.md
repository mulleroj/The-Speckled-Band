# Jednotný Case File a Evidence Board v kapitolách I–III

> Aktuální řešení pro celou knížku popisuje [sjednocení kapitol I–V](SJEDNOCENI_SPISU_I_V.md). Níže je zaznamenán původní mezikrok.

Po kontrole etapy D autorka upozornila, že třetí kapitola používá místo dvou známých záložek samostatnou tabuli pod příběhem. Všechny tři kapitoly teď používají stejné tlačítko a stejné okno z [index.html](../index.html). [Společné ovládání](../src/view/evidence-board.js) vybírá pro obě záložky stejné dostupné záznamy. V kapitolách IV a V zůstává samostatný pohled na noční poznámky a závěrečnou zprávu.

## Co uvidí žák

1. V horní liště zvolí *Case File*. Číslo s textem *this chapter* udává počet získaných stop právě čtené kapitoly.
2. V záložce *Case File* otevře *My case notebook* nebo prochází záznamy podle kapitol. Právě čtená kapitola je první, starší jsou pod ní. Ve III zůstává od příslušné scény také vstup do *Watson’s notebook · Unusual Details*. Při přímém vstupu do II je případná rekapitulace oddělená od získaných stop.
3. Na záložce *Evidence Board* vidí stopy seskupené podle druhu. Hypotézy a pracovní spojení jsou oddělené od zjištěných skutečností. Uložené spojení z I je ve II a III k přečtení. Upravit je lze v I.
4. Při posouvání zůstávají záložky a *Close ×* dostupné. K přepnutí slouží také šipky, Home a End. Escape zavře nejvyšší otevřené okno. Ze zápisníku se žák vrátí do spisu, ze spisu k původnímu tlačítku v příběhu. Další otevření začíná vždy na *Case File*.

## Kontrola

| Kapitola | Spis na telefonu | Tabule na počítači |
| --- | --- | --- |
| I | [Case File](../artifacts/case-file-unified/final-ch1-390-Case.png) | [Evidence Board](../artifacts/case-file-unified/final-ch1-1366-Evidence.png) |
| II | [Case File](../artifacts/case-file-unified/final-ch2-390-Case.png) | [Evidence Board](../artifacts/case-file-unified/final-ch2-1366-Evidence.png) |
| III | [Case File](../artifacts/case-file-unified/final-ch3-390-Case.png) | [Evidence Board](../artifacts/case-file-unified/final-ch3-1366-Evidence.png) |

- [Společný test I–III](../tests/case-journal.test.mjs) kontroluje názvy, výchozí záložku, pořadí kapitol, stejný seznam stop v obou pohledech, posouvání, návrat fokusu a nezměněný postup. U dřívějších testů třetí kapitoly se tabule otevírá přes novou záložku. Před pokračováním v příběhu se okno zavírá.
- V Chromu vzniklo 24 snímků ve velikostech 320 × 568, 390 × 844, 667 × 375 a 1366 × 768. Na telefonu jsou druh stopy a název na samostatných řádcích. [Kontrola v Edge](../artifacts/case-file-edge.log) ověřila také starší spojení a zavření kliknutím mimo okno. Dotyk byl emulovaný.
- [Celá regresní sada](../artifacts/case-file-regression.log) prošla ve 213 z 213 testů. Žádný test nebyl přeskočen.

Změna nevyžaduje migraci uložených dat. Proběhla v pracovní kopii větve `feat/detective-reading-audit-a` bez sloučení a nasazení.
