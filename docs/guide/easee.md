# Hvordan setter jeg opp Easee?

<div class="pg-short">

1. [Legg til Easee med Dynamisk lading.](#sla-pa-direkte-styring)
2. [Sjekk hvem som styrer laderen.](#sla-pa-direkte-styring)
3. [Kontroller Equalizer hvis bilen venter.](#venter-pa-equalizer)

</div>

Bruk denne guiden når laderen er lagt til i Homey med Easee-appen. Har du koblet den til via [OCPP Bridge](./ocpp.md), følger du den guiden i stedet. Velg én styring per fysisk lader.

## Slå på direkte styring

1. Åpne **Enheter → Legg til enheter** i Power Guard. Trykk **+ Legg til** ved Easee, se etter **Dynamisk lading** og velg **Legg til og aktiver**.
2. Åpne **Lader → Innstillinger**. La **Flyt-styrt lader** være av. Bruk **Kontroller lade-Flows** hvis andre Flows kan styre samme lader. Kontrollen leser oppsettet. Du må selv slå av eventuelle konkurrerende handlinger i Homey.
3. Bruker du ladekort eller brikke, slå på **RFID / kortautorisert lader**. Følg **RFID: Krever kortsveip** når meldingen vises.
4. Velg [ladeplan](./charging.md), koble til en bil som trenger strøm og se etter målt effekt på **Hjem** når planen tillater lading.

Med direkte Easee-styring kan Power Guard pause ved 0 A og bevare kortgodkjenningen. Via OCPP Bridge avslutter en stopp med Easee-modellen økten, og neste start kan kreve en ny godkjenning.

## Hvorfor starter ladingen kort før en pause?

Ved ny tilkobling kan ladingen begynne mens Power Guard finner ut hvor mange faser bilen bruker. Prisplanen kan så sette ladingen på pause. **Startstrøm** gjelder ved start og gjenopptakelse. **Minimumsstrøm under lading** er hvor langt Power Guard kan regulere ned underveis før den må pause.

## Venter på Equalizer

Se **Lader → Samarbeid med Easee Equalizer** når kortet er tilgjengelig. Sjekk **Begrensende fase** og **Siste oppdatering**. Equalizer kan begrense strømmen selv om **PG tillater** viser en høyere verdi. Power Guard venter mens Equalizer holder ladingen på pause.

Viser kortet **Ingen ferske data**, sjekk [måleren i Homey](./meter.md). Se også [Hvorfor lader ikke bilen?](./charging-paused.md)
