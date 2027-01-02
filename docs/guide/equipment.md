# Hvilket utstyr støtter Power Guard?

<div class="pg-short">

1. [Finn en måler for hele boligen.](#meters)
2. [Sjekk hvordan laderen kan styres.](#chargers)
3. [Kontroller enhetene i Homey.](#check)

</div>

For å holde huset under en [effektgrense](./power.md) trenger du en måler for hele boligen og minst én enhet Power Guard kan regulere. Har du allerede en måler og en lader i Homey? Da kan du begynne med bilen og legge til varme senere.

Merkene under er eksempler. Hvilke funksjoner du får, avhenger av modellen og hva appen til leverandøren lar Homey måle og styre.

## HAN-målere og annen husmåling {#meters}

**Tibber Pulse**, **Futurehome HAN** og **Easee Equalizer** er eksempler på husmålere. Sjekk at Homey får ferske målinger av hele boligens effekt i watt. Fasevern krever også gyldige strømmålinger per fase.

Velg [hovedmåler og eventuell reserve](./meter.md) under **Mer → Power Guard-oppsett → Strømmåler**. Begge må dekke samme forbruk. En måler bare på berederen kan brukes som [effektkilde for varmtvann](./hot-water.md).

## Elbilladere {#chargers}

Finn først ut hvilken app som la laderen til i Homey. Bruk én styringsmåte per fysisk lader.

- **[Easee](./easee.md)** – Med Easee-appen kan du velge dynamisk lading. Sjekk om laderen krever kort eller brikke.
- **[Zaptec](./zaptec.md)** – Direkte styring krever Zaptec-appen fra versjon 1.12.0, tilgang til installasjonen og mulighet for å endre installasjonsstrømmen.
- **[Futurehome Charge](./futurehome.md)** – Via Futurehome-appen bruker Power Guard leverandørens Flow-kort for strømgrense. Velg **Lader → Innstillinger → Futurehome → Sjekk tilgang**.
- **[OCPP Bridge](./ocpp.md)** – For kompatible OCPP 1.6 JSON-ladere med fjernstart, stopp, strømgrense og målt strøm og effekt. Velg riktig **Ladermodell** i Power Guard. Easee og Futurehome Charge håndterer pauser forskjellig.

Har laderen bare Flow-kort for styring? Sjekk [hva egne lade-Flows må kunne gjøre](./charging.md#lading-via-flow). Med solceller trenger du også produksjonsmåling og en husmåler som viser både kjøp og salg for å [lade med soloverskudd](./solar.md).

## Må bilen også være i Homey? {#cars}

Du kan [planlegge lading](./charging.md) i timer eller kWh uten en egen bilapp. For å lade til for eksempel **80 %** trenger du batteriprosenten. Under **Lader → Ladeplan → Batterikilde** kan du velge en sensor fra bilens app, den manuelle enheten **EV Batteri** eller **Batteri via Flow**. Bilbildet på Hjem påvirker ingen av disse valgene.

## Termostater, panelovner og varmepumper {#heating}

- **Termostater** – For en [varmeplan](./heating.md) må Homey kunne endre ønsket temperatur. På **Heatit Z-TRM3** og **Z-TRM6** avhenger målingen av hvilken føler termostaten regulerer etter.
- **Panelovner** – Power Guard kan slå av en **Adax** ved høy belastning og bruke gjeldende profiltemperatur når ovnen får strøm igjen.
- **Varmepumper** – På støttede modeller kan PG styre temperatur og justere vifta med romfølere. Pumpa er unntatt pris- og effektstyring.

Et vanlig av/på-relé uten egen wattmåler er som standard unntatt fra effektstyring. Se [valgene for hver enhet](./devices.md).

## Varmtvannsberedere {#hot-water}

**Høiax Connected** bruker den offisielle myUplink-appen. Du kan velge om Power Guard skal styre berederen eller bare vise målinger.

**Bereder med relé** kan styres av/på uten egen wattmåling. Berederens termostat bestemmer temperaturen. Har du en **Fibaro Smart Implant** med ekstern føler, velger du inngangen som viser temperaturen fra den tilkoblede føleren. Se [oppsett av bereder og tankføler](./hot-water.md).

## Sjekk ditt utstyr i Homey {#check}

1. Åpne enheten i Homey. Sjekk målingene og hvilke innstillinger du kan endre.
2. For utstyr PG skal styre, åpne **Enheter → Styrte enheter → Legg til enheter**. Trykk **+ Legg til** og les hvilken styring PG tilbyr før du velger **Legg til og aktiver**.
3. Se etter enheten i [Styringsoversikt](./overview.md). Mangler et valg, sjekk [tilgangene](./notifications.md#api-key) eller [send modellnavn og navnet på Homey-appen til support](./support.md).
