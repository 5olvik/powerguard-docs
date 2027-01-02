# Sett opp strømpris og nettleie

<div class="pg-links">

[Prisgrafen er tom](#hvis-prisdata-mangler) · [Norgespris](#bruk-norgespris)

</div>

<div class="pg-short">

1. [Velg hvor prisene skal hentes.](#velg-priskilde)
2. [Sjekk at nettleien er med én gang.](#legg-til-nettleie-en-gang)
3. [Kontroller prisgrafen på Hjem.](#les-grafen-og-velg-prisprofil)

<ExampleShot shot="prices" />

</div>

Power Guard bruker samme priskilde for lading, varme og varmtvann. Ha strømavtalen og nettavtalen foran deg. Da kan du sjekke hvilke påslag og avgifter prisen allerede inneholder.

## Velg priskilde

1. Gå til **Mer → Priser og nettleie → Priskilde**.
2. Velg kilden som har strømavtalen din.
   - **Homey Energy** – Sjekk **Energi → Innstillinger → Strøm → Importpris** i Homey-appen på telefonen. Ved dynamisk pris sjekker du prisområde og prisformel. Ved fastpris kontrollerer du beløpet per kWh.
   - **Power by the Hour** – Du trenger en prisenhet i denne appen på samme Homey. Trykk **Finn prisenheter** i Power Guard. Velg **Prisenhet** og bekreft **Valuta** hvis du blir spurt.
3. Trykk **Lagre priskilde** hvis du endret valget. Se etter riktig avtale og pris. Vises **Bruk gjeldende Homey-avtale**, kontroller avtalen før du bekrefter.

Spotprisen er markedsprisen i prisområdet ditt. Prisen Power Guard bruker til styring kan også inneholde leverandørpåslag, avgifter og nettleie. Selv med fast strømpris kan totalprisen variere mellom dag og natt.

## Legg til nettleie én gang

Under **Mer → Priser og nettleie → Nettleie** velger du **Nettleiegrunnlag**.

- **Automatisk fra nettavtalen** – Velg **Nettselskap**, **Nettavtale** og **Avgiftsgrunnlag**. Hvis nye avgiftssatser mangler ved årsskiftet, merker Power Guard nettleien som et anslag.
- **Manuelle satser** – Legg inn den variable nettleien per kWh med avgifter og eventuell mva. Hold strømprisen og [kapasitetsleddet](./power.md) utenfor.
- **Deaktivert** – Bruk dette hvis priskilden allerede har lagt til nettleien.

Bekreft opplysningene hvis du blir bedt om det, og trykk **Lagre**. Åpne **Hjem → Strømpris → Prisgrunnlag og detaljer** for å sjekke hva som inngår.

**Er Lagre grå?** Se etter et oransje varsel over knappen. PG må få bekreftet prisområde og valuta, også ved fastpris. Følg rådet for [Homey Energy](./messages.md#grid-market-homey) eller [Power by the Hour](./messages.md#grid-market-pbth). Når varselet forsvinner, sjekk valgene, bekreft på nytt hvis du blir bedt om det og trykk **Lagre**.

**Mangler nettavtalen din?** Power Guard viser bare avtaler som gjelder i dag for bolig eller fritidsbolig. Hvis den valgte avtalen er utløpt, prøver PG å hente nye satser. Mangler de fortsatt, kan du prøve igjen etter 30 minutter. Kontroller avtalen hos nettselskapet før du velger en annen eller legger inn manuelle satser.

## Bruk Norgespris

Har du allerede Norgespris, kan du bruke veiviseren. Den endrer oppsettet i Power Guard. Påmelding til strømavtalen skjer utenfor appen.

1. Sjekk **Importpris → Fastpris** i Homey Energy. Åpne **Mer → Priser og nettleie → Sett opp for Norgespris** i Power Guard.
2. Bekreft at avtalen er aktiv. Velg avgiftsgrunnlag, fyll inn eventuelt påslag og sammenlign **Forventet fastpris** med **Avlest fra Homey Energy**.
3. Trykk **Neste**. Bekreft nettleien og velg eventuelt hvilke ladere som skal få prisstyrt ladeplan. Kontroller mål og frist før du trykker **Bruk oppsett**.

## Les grafen og velg prisprofil

Trykk på en søyle under **Hjem → Strømpris** for å se pris og tidspunkt. **Billig** (grønn), **Normal** (blå) og **Dyr** (oransje) er relative til prisene i det lokale døgnet. En grønn søyle er ingen garanti for at bilen kan starte.

Åpne **Avanserte prisregler** under **Mer → Priser og nettleie**. **Prisnivåer og farger** gjelder grafen, widgeten og Flow. Velg **Komfort**, **Balansert** eller **Maksimal sparing** for varme, hver bereder og lading. Valgene lagres automatisk.

Alle prisstyrte ladere deler prisprofil, men du slår på prisstyring per enhet. **Maksimal sparing** velger de billigste tilgjengelige timene. **Balansert** kan velge å lade nå til 83 øre/kWh hvis det bare er 3 øre/kWh å spare på å vente.

## Hvis prisdata mangler

Trykk **Oppdater** under **Hjem → Strømpris**. Sjekk priskilden hvis varselet blir stående. Power Guard kan fortsatt bruke lagrede priser som er gyldige. **Ukjent** prisnivå kan bety at deler av døgnet mangler. [Lading](./charging-paused.md) kan planlegges fra kjente perioder, men kan måtte vente. [Varme](./heating.md) bruker grunnsettpunktet når prisjusteringen mangler.

## Finjuster prisreglene {#details}

Åpne **Mer → Priser og nettleie → Avanserte prisregler**. Hver rad viser gjeldende valg. Åpne **Finjuster** for å endre enkeltverdier. **Egendefinert** betyr at du har en egen kombinasjon. Et profilvalg lagres med en gang. Sjekk også at prisstyring er aktivert på enheten.

::: details Slik beregnes prisnivåer og grenser
- **Prisnivåer og farger** bruker medianen for hele det lokale døgnet. Hver pris teller etter hvor lenge den gjelder. I NOK er standardavstanden på hver side 5 % av medianens absoluttverdi, minst 1 øre/kWh. Med en median på 80 øre blir avstanden 4 øre. Helt like totalpriser gir Normal. Ukjent vises nøytralt. Nå-markøren viser bare tidspunktet.
- **Varme** følger avvik fra døgngjennomsnittet og egne grenser. Se **Termostater og grenser**. På en termostat med halve grader kan en økning på 0,2 °C fra 21 °C gi 21,5 °C. Ved ukjent temperaturtrinn regner PG med hele grader.
- **Varmtvann** har strategi og minste beregnede besparelse per bereder. Standard er 0,20 kr for en vanlig prispause. **Spar mer** vurderer også mindre prisforskjeller. PG tar hensyn til reserve, oppvarmingstid og maksimal av-tid. [Se Høiax og relé](./hot-water.md).
- **Lading** har felles prisprofil. Med NOK kan Balansert prioritere tidligere lading når gevinsten ved å vente er under 5 øre/kWh. For Komfort er grensen 10 øre/kWh. Maksimal sparing søker de billigste timene. Har bilen ladet to av åtte timer, planlegges de siste seks før fristen. Ved batteristyring bruker PG oppdatert batterinivå.

Et bytte mellom **15 og 60 minutter** følger bekreftet intervall fra priskilden ved neste hele time. [Effektbudsjettet](./power.md) har en buffer. Ved 10 kW kan det ordinære budsjettet for eksempel være 9,8 kWh per time eller 2,45 kWh per kvarter.
:::
