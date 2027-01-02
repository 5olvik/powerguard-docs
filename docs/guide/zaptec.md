# Hvordan setter jeg opp Zaptec?

<div class="pg-short">

1. [Sjekk tilgang til installasjonen.](#koble-til-en-lader)
2. [Legg til laderen og kontroller tilgang.](#koble-til-en-lader)
3. [Sjekk felles grenser ved flere ladere.](#flere-ladere-pa-samme-installasjon)

</div>

Direkte styring krever Zaptec-appen i Homey fra versjon 1.12.0. Laderen må vise ladestatus og la Homey endre installasjonsstrømmen. Sjekk at Zaptec-kontoen har eier- eller servicetilgang til installasjonen.

## Koble til én lader

1. Velg standardlading i Zaptec. Sjekk at Homey Energy eller andre automasjoner ikke styrer ladeeffekten samtidig.
2. Gå til **Enheter → Legg til enheter** i Power Guard. Velg **+ Legg til** ved Zaptec, sjekk **Dynamisk lading** og trykk **Legg til og aktiver**.
3. Åpne **Lader → Innstillinger**. Se etter **Direkte styring** og trykk **Kontroller tilgang**. Denne kontrollen sender ingen ladekommandoer.
4. Velg [ladeplan](./charging.md) og koble til en bil som trenger lading. Se etter målt effekt på **Hjem**. Sjekk at ladingen også følger endringer i planen og gjenopptas etter en pause.

## Bytt fra egne Flows

Viser kortet **Egne Flows**, utfører dine Flows kommandoene. Sjekk først at Zaptec-appen og kontoen oppfyller kravene. Deaktiver de gamle kommandoene i Homey før du velger **Bytt til direkte styring → Bekreft og bytt** under **Lader → Innstillinger**. Kontroller deretter tilgangen. En lagret nøkkel endrer ikke styringsmåten.

## Hvis tilgang mangler

Prøv Power Guards innebygde tilgang først. Trenger du en nøkkel, åpne **Mer → Power Guard-oppsett → Felles Homey API-nøkkel**. Bruk en nøkkel fra samme Homey med tilgang til å lese apper, lese alle enheter og styre enheter. Velg **Kontroller og lagre** eller **Kontroller lagret nøkkel**, og sjekk laderen igjen. Hold nøkkelen utenfor bilder og støtterapporter.

## Flere ladere på samme installasjon

**Felles Zaptec-styring kan være ustabil og brukes på eget ansvar. Det tilbys ikke brukerstøtte for dette oppsettet.**

Alle laderne med samme installasjons-ID må være identifisert i Homey, lagt til i Power Guard og bruke direkte dynamisk styring. Én lader med egne Flows kan sperre hele gruppen.

Power Guard setter én felles strømgrense per fase. Zaptec fordeler strømmen og bestemmer hvilken bil som starter først. En begrensning for én bil kan holde igjen hele gruppen. Du kan ikke starte eller stoppe gruppemedlemmer uavhengig med denne styringen. Dette oppsettet omfatter ikke Zaptec Sense.

Se [Hvorfor lader ikke bilen?](./charging-paused.md) for å tolke målt strøm og ventemeldinger.

[Se Zaptec i Homey App Store](https://homey.app/en-gb/app/com.zaptec/Zaptec/).
