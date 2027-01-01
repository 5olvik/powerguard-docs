# Hvordan setter jeg opp Futurehome Charge?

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
