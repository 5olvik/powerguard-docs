# Hvordan lader jeg bilen med soloverskudd?

<div class="pg-short">

1. [Sjekk produksjon, kjøp og salg.](#bekreft-malingene)
2. [Velg solmodus for laderen.](#velg-solmodus-for-hver-lader)
3. [Sjekk hvorfor bilen eventuelt venter.](#hvorfor-venter-bilen-selv-om-sola-skinner)

</div>

Du trenger solproduksjon som Homey kan måle, en hovedmåler som viser både kjøp og salg, og en lader med justerbar strøm. Et hjemmebatteri kan også sende strøm ut på nettet. Derfor trenger Power Guard egne produksjonstall for å finne soloverskuddet.

## Bekreft målingene

1. Åpne **Hjem → Solceller → Måleoppsett**. Mangler solkortet, sjekk at Homey har oppdaget solproduksjonen.
2. Under **Velg produksjonsmålere** velger du målerne som til sammen dekker produksjonen én gang. Har du en totalmåler og to delmålere, velg totalmåleren alene eller begge delmålerne.
3. Bekreft målerutvalget og at hovedmåleren viser netto import som positiv og eksport som negativ. Velg **Lagre måleoppsett**.
4. Se om **Solproduksjon nå**, **Kjøper fra nettet** og **Sender til nettet** stemmer med anlegget. Sjekk måledataene før du fortsetter hvis en verdi er ukjent.

## Velg solmodus for hver lader

Slå på **Mer → Power Guard-oppsett → Solstyrt lading**. Åpne **Lader → Innstillinger** på riktig kort og finn **Solstyrt lading**.

- **Kun soloverskudd** venter til overskuddet dekker startstrømmen. Skyer og forsinkede målinger kan likevel gi korte perioder med nettforbruk.
- **Sol + minimum fra nettet** tillater strøm fra nettet til start og minimumslading. Soloverskuddet kan øke ladingen utover dette.
- **Av — vanlig lading** lar den vanlige [ladeplanen](./charging.md) styre uten krav til soloverskudd.

Slår du av hovedvalget under **Power Guard-oppsett**, skjules solvalgene og vanlig lading gjelder. Power Guard husker valget for hver lader.

## Hvorfor venter bilen selv om sola skinner?

Sjekk først hvor mye huset bruker. Solproduksjon alene sier lite om hvor mye som er igjen til bilen. Før Power Guard øker ladingen basert på sol, må overskuddet være stabilt i to minutter. Målingene kan være opptil 30 sekunder gamle, og Power Guard holder av en margin på 200 W.

Ved gamle målinger venter nye økninger. Faller overskuddet, kan ladingen gå ned eller ta pause. Prisplan, batterimål og [effektgrenser](./power.md) gjelder også ved solstyring. **Lad nå** på **Hjem** overstyrer solvalget og kan føre til kjøp fra nettet.

Se [Hvorfor lader ikke bilen?](./charging-paused.md) hvis soloverskuddet er stabilt og bilen fortsatt venter.
