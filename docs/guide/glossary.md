<script setup>
import ReferenceSearch from '../.vitepress/theme/ReferenceSearch.vue'
</script>

# Ordforklaringer

Slå opp et begrep og følg lenken for å se eksempler eller finne innstillingen.

<ReferenceSearch />

## Ampere (A) {#amps}

Ampere beskriver strømstyrke. Hvor mye effekt den gir, avhenger blant annet av spenning og faser. PGs tillatte strøm er en grense. Målt strøm er det enheten faktisk bruker.

[Hvordan setter jeg opp elbillading?](./charging.md)

## Effekt (W / kW) {#power}

Effekten viser hvor mye strøm utstyret bruker akkurat nå. 1 kW er 1 000 W.

[Hold forbruket innenfor effektgrensen](./power.md)

## Energi (kWh) {#energy}

Energi beskriver forbruk over tid. For eksempel tilsvarer 1 kW i én time 1 kWh. Et energimål for lading er noe annet enn en strømgrense.

[Legg til widgeter og se forbrukshistorikk](./widgets.md)

## Faser og faselæring {#phases}

Power Guard bruker bekreftet antall faser til å beregne ladeeffekten. Det trengs også ferske målinger for å bekrefte strømtrekket. Fasevalget påvirker bare beregningen.

[Hvordan setter jeg opp Easee?](./easee.md)

## Ferdig ladet {#finished}

Laderen kan selv melde at den er ferdig. Et eventuelt klokkeslett viser når Power Guard registrerte meldingen. Sjekk i bilen hvor fullt batteriet er.

[Hvorfor lader ikke bilen?](./charging-paused.md)

## Lad nå {#charge-now}

Lad nå gir et overstyrt ladeønske, men husets effektgrenser og øvrige ladevern gjelder fortsatt. Velg samme lader eller «Alle ladere» når du starter og avbryter i Flow. Lad nå fra Hjem slås av på Hjem.

[Hvordan setter jeg opp elbillading?](./charging.md)

## Ladeplan {#plan}

Velg frist og antall timer. Med prisstyring av regner PG bakover fra fristen. Med prisstyring på velger PG de rimeligste periodene før fristen.

[Hvordan setter jeg opp elbillading?](./charging.md)

## Norgespris {#norgespris}

Fast avtalt strømpris må ses sammen med nettleie og avgiftsgrunnlag. PGs veiviser lar kunden bekrefte avtalen og sammenligne prisgrunnlaget.

[Sett opp strømpris og nettleie](./prices.md)

## Reservert kapasitet {#reserve}

Avsatt kapasitet tar hensyn til last som kan komme. En ekstern reservasjon gir ikke PG direkte styring av den eksterne enheten.

[Slik tenker Power Guard](./decisions.md)

## Sikker gjenoppvarming {#recovery}

En egen funksjon for varmtvann etter lang pause, med valgt maksimal av-tid og krav til bekreftelse. Den garanterer ikke en målt vanntemperatur.

[Varmtvannsbereder (VVB) med Høiax eller relé](./hot-water.md)

## Spar mer {#save}

En valgfri prisstrategi for varmtvann. Den kan vurdere mindre prisforskjeller i publiserte priser. Forventet besparelse, maksimal av-tid og øvrige vern gjelder fortsatt.

[Sett opp varmtvann med Høiax eller relé](./hot-water.md)

## Temperaturhold og rompause {#hold}

Et hold gjelder én termostats temperatur. En rompause gjelder PG-styrt varme i akkurat valgt Homey-rom. Gjenoppta vurderer gjeldende behov og tvinger ikke varmen på.

[Lag og kopier en varmeplan](./heating.md)

## Temperaturprofil {#profile}

Et sett ønskede temperaturer, som Hjem, Natt, Borte eller Ferie. Å åpne eller redigere en profil aktiverer den ikke.

[Lag og kopier en varmeplan](./heating.md)

## Tillatt og målt strøm {#draw}

Tillatt strøm er taket PG gir laderen. Målt strøm er det bilen faktisk trekker. En sendt eller frigitt grense beviser ikke at bilen har startet.

[Hvorfor lader ikke bilen?](./charging-paused.md)

## Time- og kvartersbudsjett {#budget}

PG vurderer kapasitet for den valgte styringsperioden. Tilgjengelig effekt nå og fast effektmål kan være ulike verdier. Dette endrer ikke automatisk nettleverandørens faktureringsmodell.

[Hold forbruket innenfor effektgrensen](./power.md)

## Ukjent eller gammel måling {#readings}

Manglende eller for gamle observasjoner er ikke bekreftet null. Se kilde og tidspunkt før du sammenligner tall eller tolker enheten som avslått.

[Hvordan velger jeg hovedmåler og reservemåler?](./meter.md)
