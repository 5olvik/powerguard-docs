# Hvordan kobler jeg en lader til OCPP Bridge?

<div class="pg-short">

1. [Sjekk maksstrømmen i OCPP Bridge.](#legg-til-laderen)
2. [Velg ladermodell i PG.](#velg-riktig-modell)
3. [Se etter målt strøm på Hjem.](#kontroller-at-ladingen-kommer-i-gang)

</div>

Bruk OCPP Bridge på samme Homey som Power Guard. Du trenger en kompatibel OCPP 1.6 JSON-lader som støtter fjernstart, stopp og strømgrenser, og som rapporterer målt strøm og effekt.

## Legg til laderen

1. Åpne **Lader → Har du en OCPP-lader?** i Power Guard. Følg lenken til Homey App Store. Installer OCPP Bridge og legg til laderen gjennom Bridge.
2. I Homey åpner du **Enheter → laderen fra OCPP Bridge → Innstillinger → Avanserte innstillinger → Highest charging current**. Sjekk at laderens maksstrøm per fase er registrert. Power Guard leser verdien automatisk.
3. I Power Guard åpner du **Enheter → Legg til enheter**. Velg **+ Legg til** ved laderen fra Bridge og deretter **Legg til og aktiver**. Finnes samme lader i en annen app, la bare én av dem styre den.
4. Åpne **Lader → Innstillinger**. La **Flyt-styrt lader** være av. Sjekk **Maksstrøm fra OCPP Bridge** og **Ladermodell** under **OCPP Bridge**.

## Velg riktig modell

- **Easee** og **Standardstyring** avslutter økten ved stopp. En ny start kan kreve kortgodkjenning. Du trenger ingen separat Easee-enhet. Finner Power Guard den samme laderen i Easee-appen, kan den laveste av de bekreftede grensene begrense ladingen også med **Lad nå**.
- **Futurehome Charge** bruker pause ved 0 A. Slå av **Pausing may end the session** i OCPP Bridge. Power Guard må kunne bekrefte innstillingen og at laderen holder pausen før den kan gjenoppta samme økt.

Blyanten på ladekortet på **Hjem** endrer bare bildet av bilen eller laderen. Endre styringsmåten under **Ladermodell**.

## Kontroller at ladingen kommer i gang

1. Velg [ladeplan](./charging.md) og koble til en bil som trenger lading. Hvis **Hjem** viser en påminnelse om tilgang, åpne **Mer → Power Guard-oppsett → Felles Homey API-nøkkel**. Bridge trenger tilgang til Flows for å kjøre handlinger direkte. Du trenger ingen egne lade-Flows.
2. Følg ladekortet på **Hjem**. Bridge har opptil 60 sekunder på å svare på start. Etter svaret kan Power Guard holde av effekten mens bilen våkner. Den vanlige fristen for hele ordren er 300 sekunder.
3. Se etter målt effekt. Viser kortet at bilen trekker 10 A av 12 A tilgjengelig, er det 10 A bilen bruker. **Sist målt** viser alderen på en eldre strømmåling. **Lader tilbyr** vises når tilbudet avviker fra grensen Power Guard har satt.

Hvis maksstrømmen mangler, venter Power Guard med start eller økning. Sjekk innstillingen i Bridge. Har bilen selv sluttet å trekke strøm, sjekk batterigrensen og tidsplanen i bilen før du prøver **Lad nå** på nytt. Se også [Hvorfor lader ikke bilen?](./charging-paused.md)

## Hvorfor fortsetter varme og varmtvann mens bilen lader? {#capacity}

Når PG har bekreftet at bilen trekker maksimalt, kan varme og varmtvann som allerede er i gang, fortsette i opptil 70 sekunder mens PG venter på nye målinger fra laderen. En ny enhet må fortsatt oppfylle de vanlige [kravene til oppstart](./protection.md#restore). Effekt- og fasevern gjelder hele tiden.
