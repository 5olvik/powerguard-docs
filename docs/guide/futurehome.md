# Hvordan setter jeg opp Futurehome Charge?

<div class="pg-short">

1. [Finn laderen i Futurehome-appen.](#bruk-futurehome-appen)
2. [Kontroller tilgang til Flows.](#hvis-tilgangen-blir-avvist)
3. [Bruker du OCPP? Velg riktig modell.](#hvis-laderen-kommer-fra-ocpp-bridge)

</div>

Sjekk først hvilken app som har lagt til laderen i Homey. Bruk trinnene nedenfor hvis den kommer fra Futurehome-appen. Kommer den fra OCPP Bridge, gå til [oppsett for OCPP Bridge](./ocpp.md).

## Bruk Futurehome-appen

1. Åpne **Enheter → Legg til enheter** i Power Guard. Trykk **+ Legg til** ved Futurehome-laderen. Sjekk at **Dynamisk lading** er tilgjengelig og velg **Legg til og aktiver**.
2. Åpne **Lader → Innstillinger → Futurehome**. Trykk **Sjekk tilgang**. Power Guard sjekker at den kan bruke Flows og at Futurehomes kort for strømgrense finnes. Bilen starter ikke under kontrollen.
3. Skal du bytte fra [egne Flows](./charging.md#lading-via-flow), deaktiver først de gamle kommandoene i Homey. Slå deretter av **Flyt-styrt lader** under **Innstillinger**. Ved direkte styring bruker Power Guard Futurehomes kort selv.
4. Sett en [ladeplan](./charging.md) og koble til en bil som trenger lading. Følg effekten på **Hjem** når bilen starter, regulerer ned, tar pause og starter igjen.

## Hvis tilgangen blir avvist

Ved en 403-feil trenger Power Guard en Homey API-nøkkel med tilgang til Flows, inkludert å kjøre handlinger.

1. Åpne **Mer → Power Guard-oppsett → Felles Homey API-nøkkel**. Følg veiledningen for samme Homey som laderen er koblet til.
2. Velg **Kontroller og lagre** for en ny nøkkel eller **Kontroller lagret nøkkel** hvis du allerede har en. En nøkkel bytter ikke styringsmåte. Hold den utenfor bilder og støtterapporter.
3. Bruk **Sjekk tilgang** på laderen igjen. Mangler strømgrensekortet fortsatt, sjekk at du valgte en støttet lader fra Futurehome-appen.

## Hvis laderen kommer fra OCPP Bridge

Velg **Futurehome Charge** under **Lader → Innstillinger → OCPP Bridge → Ladermodell**. I Bridge må **Pausing may end the session** være av. Da kan Power Guard holde økten åpen ved 0 A og gjenoppta den etter en bekreftet pause.

Bruk bare én styring for samme fysiske lader. Se [Hvorfor lader ikke bilen?](./charging-paused.md) hvis bilen fortsatt venter.

## Hvorfor går strømmen opp ett trinn og ned igjen? {#current}

Med **Futurehome Charge via OCPP Bridge** kan PG prøve 1 A mer når bilen trekker opptil 3 A mindre enn tilbudt. På én fase kan fersk effekt og energimålinger som stemmer med en uendret strømmåling, være nok til forsøket. Før neste trinn må PG måle at bilen faktisk trekker mer.

Trekker bilen fortsatt like mye etter minst ett minutt med bekreftende målinger, kan PG gå tilbake til forrige grense. PG husker grensen til bilen kobles fra eller laderen bekrefter en høyere maksgrense.

For å gi plass til varme og varmtvann må laderen bekrefte både lavere grense og tilbud. PG holder av det høyeste uavklarte tilbudet til nye målinger fra laderen og huset bekrefter ledig kapasitet. [Les om fristene for ladeordrer](./charging-panel.md#orders).
