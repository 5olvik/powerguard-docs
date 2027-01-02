# Slik tenker Power Guard

<div class="pg-short">

1. [Finn ut hvem som trenger strøm.](#hvem-far-strøm-først)
2. [Prøv regnestykket for reservert effekt.](#example)
3. [Sjekk hva som må til for ny start.](#restart)

<ExampleShot shot="devices" />

</div>

Komfyren er på, berederen vil varme og bilen er koblet til. Hvorfor må bilen vente når huset fremdeles er under effektgrensen? Åpne **Mer → Styringsoversikt** og se hvilke enheter som trenger effekt samtidig.

## Hvem får strøm først?

1. **Behov** – PG ser på aktive planer og hvilke enheter som vil starte. Et rom under ønsket temperatur har et annet behov enn et rom som allerede er varmt.
2. **Prioritet** – Ventetid og ladefrister kan endre rekkefølgen. Under et planlagt ladeintervall kan bilen få forrang. Varme og varmtvann kan fortsatt få ledig effekt.
3. **Kapasitet** – PG sjekker hvor mye som er ledig akkurat nå. Det avhenger av [effektbudsjettet](./power.md), målingene og hva som allerede er lovet bort.

Rekkefølgen under **Enheter** er alfabetisk. På **Hjem → Hva skjer nå?** ser du hva PG faktisk prioriterer.

<ExampleShot shot="devices" />

## Prøv selv – hva er en reservasjon? {#example}

PG har bedt berederen starte, men husmåleren har ennå ikke registrert forbruket. PG holder av effekt så bilen og berederen ikke får tildelt den samme kapasiteten. I dette forenklede eksemplet trenger bilen 3 kW for å starte.

<PowerExample />

Med 6,5 kW i målt forbruk og 2 kW reservert er bare 1,5 kW ledig. Flytt skyveknappen til 5 kW. Nå er det akkurat plass til bilen. Eksemplet endrer ingenting i Homey.

Når berederen begynner å trekke strøm, vil dette normalt synes på husmåleren. Å fjerne reservasjonen i eksemplet uten å øke målt forbruk tilsvarer at berederen ikke lenger trenger effekten. Se [hvordan en reservasjon vises i appen](./overview.md#capacity).

## Hvorfor kan et vern fortsatt holde igjen?

- **Husmåler** – Når [måledata](./meter.md) mangler eller er for gamle, kan PG vente med å starte flere enheter.
- **Fasevern** – Hvis det er aktivert, kan én fase være fullt belastet selv om huset samlet sett har ledig effekt.
- **Bekreftelse** – En sendt kommando kan fortsatt vente på svar. Velg enheten i Styringsoversikt og sammenlign det PG ber om med målingen.

**Lad nå** kan overstyre den planlagte starttiden og prisvalget. Manuell pause, strømgrenser og vern gjelder fortsatt.

## Hvorfor starter ikke ladingen med én gang? {#restart}

Når laderen står på minste strøm eller bare kan pauses, og ingen andre laster kan reduseres, kan PG sette ladingen tidlig på pause. Med standardinnstillingene og kapasitetsstopp aktivert kreves en vedvarende overskridelse i 90 sekunder og minst tre nye målinger.

Etter en slik pause må hele startstrømmen få plass **sammenhengende i fire minutter** med standardinnstillingene. Slik kan en kort økning i forbruket påvirke ventetiden.

| Klokkeslett | Hva skjer? |
| --- | --- |
| 17.00 | Det blir plass til bilen. PG begynner å telle. |
| 17.03 | Koketoppen slår inn. Det er for lite plass, og tiden nullstilles. |
| 17.05 | Det blir plass igjen. En ny periode begynner. |
| 17.09 | Fire stabile minutter har gått. Lading kan gjenopptas hvis de andre vilkårene er oppfylt. |

Den vanlige ladepausen løper samtidig. Tidskravene finner du under **Mer → Power Guard-oppsett → Vern og regulering → Ladekapasitet**. For andre typer pauser, se [Hvorfor lader ikke bilen?](./charging-paused.md).
