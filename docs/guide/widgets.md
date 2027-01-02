# Legg til widgeter og se forbrukshistorikk

<div class="pg-short">

1. [Legg til en widget på dashbordet.](#legg-til-en-widget-i-homey)
2. [Velg enheter i Husoversikt.](#vis-en-egen-gruppe-i-husoversikt)
3. [Sammenlign forbruk på ulike dager.](#history)

</div>

Vil du se husets effekt nå, velger du **Power Guard**. Vil du følge forbruket i kWh over tid, velger du **Energioversikt**. Du trenger et dashbord i Homey for å bruke widgeter. Du kan også [lese historikken direkte i appen](#history).

## Legg til en widget i Homey

1. Åpne dashbordet du vil bruke i Homey, og start redigering.
2. Velg å legge til en widget og finn **Power Guard** blant appene.
3. Velg en av de seks widgetene nedenfor. Velg visning hvis du får valget, og lagre dashbordet.

| Widget | Dette ser du |
| --- | --- |
| **Power Guard** | Husets effekt, tillatt effekt nå og ladestatus. |
| **Husoversikt** | Forbruk fordelt på grupper. Trykk på en bil for å se og endre ladevalg. |
| **Styrte enheter** | Enhetene som styres og hva Power Guard gjør med dem. |
| **Strømpris** | Prisen nå og valgfri graf for de neste 12 timene eller hele dagen. |
| **Energioversikt** | Forbruk over tid og valgfri visning av watt per kategori. |
| **Effekttariff** | Gjenstående budsjett, døgnmaks og månedens TOP3. |

<ExampleShot shot="house" />

## Vis en egen gruppe i Husoversikt

1. Gå til **Mer → Husoversikt → Opprett ny gruppe** i Power Guard. Skriv for eksempel **Lys**.
2. Velg plassering, ikon og enheter. Trykk **Opprett gruppe**. Du kan ha tre egne grupper. En enhet flyttes fra forrige gruppe når du lagrer.
3. Trykk på **Lys** i widgeten for å se effekten nå og anslått forbruk siden midnatt. Grupperingen påvirker bare visningen.

Vil du vise temperaturen over huset? Velg følere for **Inne** og **Ute** under **Temperatur i widgeten** og trykk **Lagre endringer**.

## Sammenlign dager og måneder {#history}

1. Åpne **Mer → Forbruk og historikk → Historikk**. Velg for eksempel **7 dager** eller **Denne måneden**.
2. Vil du at **Energioversikt** skal starte med en bestemt periode, velger du den under **Dashbord**. Under **Kategorier** kan du samle enheter og deretter velge **Vis kategorier live i widget** under **Dashbord**.
3. Åpne **Hjem → Effekttariff → Se måneder** for å sammenligne måneder. Bruk pilene for å bytte år.

**Forbruk denne måneden** er registrerte kWh hittil, inkludert dagens forbruk. **Anslått månedstotal** bygger på avsluttede døgn med nok data. Avlesninger fra Homey Insights kan supplere anslaget ved hull. De endrer ikke det registrerte forbruket.

<ExampleShot shot="energy" />

## Hvis tallene mangler eller avviker

**Delvis** betyr at målinger mangler. **Ingen data** betyr at forbruket er ukjent. En tom måned kan derfor ikke tolkes som 0 kWh. [Sjekk husmåleren](./meter.md) hvis tallene er gamle.

Husmåleren fanger også opp utstyr uten egne målinger. Derfor kan totalen avvike fra summen av enhetene. [Les om effekt og nettleie](./power.md).

## Målinger og språk i widgetene

I **Husoversikt** kan du vise tre biler per side. Gruppevisningen går tilbake etter ti sekunder uten berøring. Det gjelder ikke mens du redigerer eller lagrer. For **Inne** og **Ute** vises siste temperatur i opptil 18 timer. **Gammel måling** og **Mangler måling** betyr at du bør sjekke tidspunkt og tilgjengelighet i Homey.

Ved gammel tittel etter språkbytte kan du åpne visningen på nytt og sjekke språket i Homey. Noen titler følger språket fra da du la til widgeten. Ta vare på valgene dine hvis du velger å legge til widgeten på nytt.

## Virtuelle enheter i Homey

- **Power Guard** viser appstatus og hovedbryter.
- **[Ladepanel](./charging-panel.md)** gir hurtigvalg for én lader.
- **EV Batteri** lar deg angi prosent manuelt. Enheten henter ingen verdier fra bilen på egen hånd.

Disse enhetene bruker data i PG. De kan ikke brukes som en ekstra husmåler.

Flow-kortet **Tilbakestill statistikk** tømmer effektbuffer, tellere og tiltakshistorikk i minnet. Det beholder energihistorikken.
