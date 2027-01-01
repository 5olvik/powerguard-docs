# Styr én termostat med to Flows

Leter du etter en annen handling eller utløser? [Søk i alle Flow-kortene til Power Guard](./flow-cards.md).

Sett termostaten på badet til 22 °C i én time når huset bytter til **Hjem**. Går du ut før timen er over, kan en ny Flow avslutte overstyringen når profilen blir **Borte**.

Bruk en [termostat som Power Guard styrer](./devices.md), og sjekk at den kan ta imot en ny temperatur. Slå på varmestyringen. Du kan bruke eksemplene selv om prisstyring er av.

## 1. Sett 22 °C i én time

Opprett en Flow i Homey. Velg kortene fra **Power Guard** i hvert trinn.

1. **Når** – velg **Modus endret**.
2. **Og** – velg **Aktiv temperaturprofil er** og deretter **Hjemme**. Denne profilen heter **Hjem** i appen.
3. **Så** – velg **Sett midlertidig temperatur på termostat**. Velg termostaten på badet, sett temperaturen til **22 °C** og varigheten til **60 minutter**. Lagre Flowen.

Neste gang profilen skifter til Hjem, viser **Varme → Temperaturer** et midlertidig settpunkt og et sluttidspunkt. Rommet kan bruke tid på å bli varmt. Etter én time følger termostaten igjen profilen som gjelder da.

## 2. Avslutt overstyringen når huset bytter til Borte

Opprett en egen Flow med disse kortene fra **Power Guard**.

1. **Når** – velg **Modus endret**.
2. **Og** – velg **Aktiv temperaturprofil er** og deretter **Borte**.
3. **Så** – velg **Gjenoppta automatisk styring av termostat**. Velg samme termostat og lagre.

Hvis profilen blir Borte etter ti minutter, forsvinner det midlertidige settpunktet allerede da. Har du satt 18 °C i Borte-profilen, er det igjen utgangspunktet for styringen. Kortet avslutter også et eventuelt temperaturhold uten tidsfrist på denne termostaten.

## Oppdater eldre Flow-kort

Se [eldre kort i lagrede Flows](./flow-cards.md#legacy) når du oppdaterer en eksisterende Flow.

- Bruk **Sett temperaturprofil** og **Aktiv temperaturprofil er** for standardprofiler og egne profiler. Velg en ny profil i Flowen hvis du har slettet den gamle.
- Bruk **Sett Power Guard** eller **Sett Varmeplan** og velg av eller på i kortet.
- Bruk **Lad nå** og **Avbryt Lad nå** med samme valg av lader. **Alle ladere** avslutter bare det felles ladeønsket ved avbrudd. Et ladeønske fra **Hjem** avslutter du på **Hjem**. [Les om lading](./charging.md).
- Velg prisstyring per termostat under **Varme → Temperaturer**. Det gamle felleskortet for prisstyring av varme er utgått. For Høiax bruker du [styring av varmtvann](./hot-water.md) i stedet for den gamle programutløseren.

## Hvis ingenting skjer

Sjekk **Hjem → Aktiv modus**. **Modus endret** krever et faktisk profilbytte. Å åpne en profil for redigering under **Varme** utløser ingen Flow. Kontroller [varmeplanen](./heating.md) og se i **Mer → Styringsoversikt** om ledig effekt begrenser oppvarmingen.

## Hent nytt batterinivå {#battery}

Bruk **Batterinivået i bilen mangler oppdatering** under Når. Velg lader og antall minutter. **Ved tilkobling** sjekker alderen med en gang. **Under lading** krever faktisk strømtrekk i valgt tid.

Velg bilappens oppdateringskort under Så. Selve varselet fra PG leser ikke av bilen. Med **Batteri via Flow** leverer du den nye verdien med **Rapporter elbil-batterinivå** for riktig lader.

## Sett av effekt til en ekstern last {#reserve}

1. Bruk **Reserver effekt til ekstern last** med et navn, effekt i watt og varighet i minutter.
2. Vent på **Kapasitet til ekstern last er klar** med samme navn. Start enheten i egen Flow. PG forsøker å sende klarsignalet én gang per reservasjon.
3. Sørg for at Flowen også stanser enheten. Bruk **Frigi reservasjon til ekstern last** når du er ferdig.

Samme navn erstatter en reservasjon. Ulike navn summeres. Hele marginen holdes av til reservasjonen frigjøres eller utløper, også når husmåleren ser forbruket.
