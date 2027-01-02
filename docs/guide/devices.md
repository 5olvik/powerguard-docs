# Velg hvilke enheter Power Guard skal styre

<div class="pg-short">

1. [Åpne Enheter → Styrte enheter.](#legg-til-eller-fjern-en-enhet)
2. [Velg rom og trykk + Legg til.](#legg-til-eller-fjern-en-enhet)
3. [Sjekk effektstyringen for enheten.](#endre-effektstyring)

</div>

Start med en enhet som allerede er tilgjengelig i Homey. Du kan legge til én enhet om gangen og senere endre hvordan Power Guard får frigjøre effekt.

## Legg til eller fjern en enhet

1. Åpne **Enheter → Styrte enheter**. Finn riktig rom under **Legg til enheter**.
2. Trykk **+ Legg til** ved enheten. Les hvordan Power Guard vil styre den. Venter appen på en støttet styringsmåte, sjekk hvilke valg som finnes på enhetskortet i Homey.
3. Se gjennom **Effektstyring** hvis valget vises. Trykk **Legg til og aktiver**. Vent til enheten står blant de styrte enhetene.

For å avslutte styringen trykker du på **×** ved enheten og bekrefter med **Fjern**. Enheten blir værende i Homey.

## Hvilken enhet får strøm først?

Listen er alfabetisk. Power Guard beregner prioriteten ut fra behov, ventetid, ladefrister og ledig effekt. En bil i et planlagt ladeintervall kan få prioritet, mens varme og varmtvann kan bruke ledig kapasitet. Åpne **Mer → Styringsoversikt** for å [se hvorfor en enhet venter](./overview.md).

## Endre effektstyring

Åpne **Effektstyring** ved enheten og velg **Lagre endringer** etterpå. Valgene avhenger av hva Homey kan måle og styre.

- **Normal effektstyring** kan senke settpunktet på en termostat. For vanlige av/på-enheter hopper Power Guard som regel over enheter som melder under 50 W.
- **Unnta fra effektstyring** lar enheten følge aktuelle profiler og prisregler uten å bli redusert for å frigjøre effekt. Forbruket teller fortsatt. Vanlige enheter uten egen wattmåling er normalt unntatt. En avlesning på 0 W teller som en måling.
- **Slå av/på direkte (ikke anbefalt)** vises på termostater som støtter både settpunkt og av/på. Rommet kan bli kaldere fordi Power Guard kan slå av varmen direkte.
- **Tillat utkobling uavhengig av målt effekt** lar Power Guard slå av en vanlig av/på-enhet selv om den melder 0 W.

## Styr vifta på en varmepumpe

1. Velg varme eller kjøling på pumpa. Under **Varme → Temperaturer** angir du ønsket temperatur i [profilen](./heating.md).
2. På støttede modeller åpner du **Automatisk viftehastighet** og merker **Juster vifta etter romtemperaturen**.
3. Velg én eller flere **Romsensorer** og trykk **Lagre**.

Power Guard bruker snittet av ferske målinger til å justere viftetrinnet. Pumpa beholder kontrollen over driftsmodus og av/på. Forbruket teller med i huset, men pumpa er unntatt pris- og effektstyring.

## Hvis varmen ikke kommer tilbake

- **Adax** kan slås helt av ved effektbegrensning. Etter utkoblingen slår Power Guard ovnen på når det er ledig effekt og bruker temperaturen som gjelder da.
- Sjekk i Homey om termostaten melder **På**. Etter en utkobling venter Power Guard på bekreftelse fra releet. Et riktig settpunkt alene er ikke nok. Manuelt **Av** i Power Guard under ventingen gjelder til du velger **På** eller bytter profil.
- Sjekk målingens alder i **Mer → Styringsoversikt**. På Heatit Z-TRM3 og Z-TRM6 bruker Power Guard gulvføleren i F, intern romføler i A/AF og ekstern romføler i A2/A2F. Homey-flisen kan vise en annen føler. Mangler reguleringsmålingen, kan læring og ekstra temperaturjusteringer vente.
- Ved gjentatte endringer i settpunktet, sjekk termostatens tidsplan, [Flows](./flows.md) og andre apper. [Se flere feilsøkingstrinn](./troubleshooting.md).
