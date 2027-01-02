<script setup>
import FlowExample from '../.vitepress/theme/FlowExample.vue'
</script>

# Flow for bil, varme og andre laster

[Oppdater bilen](#battery) · [Batteri via Flow](#battery-report) · [Termostat](#styr-en-termostat-med-to-flows) · [Åpent vindu](./heating.md#window) · [Reserver effekt](#reserve) · [Alle Flow-kort](./flow-cards.md)

## Oppdater batteriprosenten med én Flow per bil {#battery}

::: info Forhåndsvisning av PG 1.4.27
Ser du bare **Batterinivået i bilen mangler oppdatering**? Følg [oppskriften for det eldre kortet](#battery-legacy).
:::

Bruk denne Flowen hvis bilen kan stå tilkoblet i flere timer før ladingen begynner, og batteriprosenten i Homey blir gammel. Bilappen må ha en handling som henter ny status. Hvis den allerede oppdaterer seg selv, trenger du vanligvis ingen Flow.

### Slik setter du den opp

1. Åpne **Lader → Ladeplan** i Power Guard. Velg bilen i Homey som **Batterikilde** for riktig lader. Behold [den vanlige ladestyringen](./charging.md). Du trenger ikke slå på «Flyt-styrt lader» for dette.
2. Lag en vanlig Flow i Homey. Under **Når** velger du **Power Guard → Power Guard ber om oppdatert batterinivå**. Velg **bilen** i feltet **Bil**. Skriv **60** minutter eller la feltet stå tomt for samme grense.
3. La **Og** stå tomt. Under **Så** velger du **samme bil** i bilappen og handlingen som henter oppdatert status. Med MyNissan heter den **Refresh vehicle status**. Unngå handlinger som starter lading.
4. Lagre og aktiver Flowen. Har du to biler som trenger oppdatering, lager du én Flow for hver bil.

### Eksempel med MyNissan {#battery-example}

<div class="flow-example">
  <ExampleShot class="leaf-flow" name="leaf-battery-flow.jpg" alt="Flow i Homey. Power Guard ber om oppdatert batterinivå for Leaf etter 60 minutter uten oppdatering. Og er tomt. Så kjører Leaf handlingen Refresh vehicle status." />
  <dl>
    <dt>Når</dt>
    <dd>Power Guard ber om oppdatert batterinivå for <strong>Leaf</strong> etter <strong>60 min</strong> uten oppdatering.</dd>
    <dt>Og</dt>
    <dd>La feltet stå tomt. PG sjekker selv om bilen er tilkoblet eller lader.</dd>
    <dt>Så</dt>
    <dd>Velg <strong>Leaf → Refresh vehicle status</strong>. Sjekk at du har valgt samme bil i begge kortene.</dd>
  </dl>
</div>

### Når bilen bytter lader {#battery-move}

Flytter du Leaf fra garasjen til en annen lader, endrer du bare **Batterikilde** i ladeplanene. Velg **Ingen** eller riktig bil på den gamle laderen og **Leaf** på den nye. Behold Flowen som den er. PG bruker valget ditt for å vite hvilken bil som er tilkoblet. Velger du samme bil på to ladere, kan begge be om status, med én felles ventetid for bilen.

Finner du ikke bilen i **Når**? Kontroller at den er valgt som batterikilde på en aktiv lader i PG. Har du allerede en Flow med **laderens navn** i dette kortet fra en tidligere forhåndsvisning, åpner du kortet én gang, velger bilen og lagrer. Sjekk at **Så** fortsatt gjelder samme bil.

### Når ber PG om ny status?

- **Ved tilkobling** sjekker PG alderen straks, også ved 0 W. En måling som er minst 60 minutter gammel kan utløse Flowen.
- **Ved ladestart** sjekker PG på nytt når bilen faktisk trekker strøm. Kobler du til kl. 18 med en fersk måling og ladingen starter kl. 01, kan Flowen kjøre kl. 01 hvis målingen fortsatt er fra kl. 18.
- **Under lading** kan PG be om ny status hvis oppdateringene uteblir. Med 60 minutter som grense går det minst 60 minutter mellom forespørslene for samme bil, også etter omstart og laderbytte. En ny måling utsetter neste forespørsel.
- **I en pause** venter PG på nytt strømtrekk. Når du kobler fra, avsluttes oppfølgingen.

### Slik kontrollerer du resultatet

Sjekk først batteriprosenten på bilen i Homey. Deretter ser du **Batteri nå** på Hjem og tidspunktet under **Ladedata**.

**15 minutter** er det vanlige intervallet mellom [PGs avlesninger fra Homey](./charging.md#battery-updates) under lading. **60 minutter** i Leaf-eksempelet er grensen for hvor gammel verdien kan bli før Flowen ber bilappen om ny status. Du kan endre grensen i Flowen uten å endre hvor ofte PG leser Homey.

Hvis tallet står stille, sjekk at bilappen kan hente ny status og at Flowen bruker riktig bil. Noen handlinger vekker bilen. Velg en lengre grense om nødvendig. En kjørt Flow bekrefter bare at oppdatering er forespurt.

### Hvis prosenten bare finnes som en Flow-tag {#battery-report}

Har du valgt bilen som batterikilde i PG, kan du hoppe over dette. Hvis bilappen bare gir deg prosenten som en tagg, velger du **Batteri via Flow** i ladeplanen. PG får prosenten når Flowen kjører.

<FlowExample name="battery">

1. **Når** – velg bilappens kort for ny batteriprosent. Kortet og taggen kan ha andre navn i din bilapp.
2. **Og** – la stå tomt.
3. **Så** – velg **Power Guard → [Rapporter elbil-batterinivå](./flow-cards.md#then-17)** og riktig lader. Dra talltaggen fra **Når** inn i prosentfeltet. Da får PG ny verdi hver gang Flowen kjører.

</FlowExample>

Sjekk **Ladedata** neste gang bilen rapporterer. Hvis bilappen også trenger en forespørsel om ny status, lager du en egen [oppdaterings-Flow](#battery). I feltet **Bil** velger du da **laderens navn (Flow)**.

En prosentverdi alene forteller ikke PG hvilken bil den gjelder. Ved laderbytte må du derfor oppdatere ladervalget i disse Flowene.

### Fra to Flows til én {#battery-legacy}

I PG 1.4.26 bruker du **Batterinivået i bilen mangler oppdatering** under **Når**. For begge sjekkene lager du to Flows med samme lader, minutter og oppdateringshandling. Velg **Ved tilkobling** i den ene og **Under lading** i den andre. Sistnevnte venter på strømtrekk i hele tidsrommet.

Lagrede Flows virker fortsatt i den nye utgaven. Når du bytter til det nye kortet, deaktiver de gamle oppdaterings-Flowene for bilen for å unngå doble forespørsler.

<div class="flow-anchor" id="control-one-thermostat-with-two-flows"></div>

## Styr én termostat med to Flows {#styr-en-termostat-med-to-flows}

Sett termostaten på badet til 22 °C i én time når huset bytter til **Hjem**. Går du ut før timen er over, kan en ny Flow avslutte overstyringen når profilen blir **Borte**.

Bruk en [termostat som Power Guard styrer](./devices.md), og sjekk at den kan ta imot en ny temperatur. Slå på varmestyringen. Du kan bruke eksemplene selv om prisstyring er av.

## 1. Sett 22 °C i én time

Opprett en Flow i Homey. Velg kortene fra **Power Guard** i hvert trinn.

<FlowExample name="home">

1. **Når** – velg **Modus endret**.
2. **Og** – velg **Aktiv temperaturprofil er** og deretter **Hjemme**. Denne profilen heter **Hjem** i appen.
3. **Så** – velg **Sett midlertidig temperatur på termostat**. Velg termostaten på badet, sett temperaturen til **22 °C** og varigheten til **60 minutter**. Lagre Flowen.

</FlowExample>

Neste gang profilen skifter til Hjem, viser **Varme → Temperaturer** et midlertidig settpunkt og et sluttidspunkt. Rommet kan bruke tid på å bli varmt. Etter én time følger termostaten igjen profilen som gjelder da.

## 2. Avslutt overstyringen når huset bytter til Borte

Opprett en egen Flow med disse kortene fra **Power Guard**.

<FlowExample name="away">

1. **Når** – velg **Modus endret**.
2. **Og** – velg **Aktiv temperaturprofil er** og deretter **Borte**.
3. **Så** – velg **Gjenoppta automatisk styring av termostat**. Velg samme termostat og lagre.

</FlowExample>

Hvis profilen blir Borte etter ti minutter, forsvinner det midlertidige settpunktet allerede da. Har du satt 18 °C i Borte-profilen, er det igjen utgangspunktet for styringen. Kortet avslutter også et eventuelt temperaturhold uten tidsfrist på denne termostaten.

## Oppdater eldre Flow-kort

Se [eldre kort i lagrede Flows](./flow-cards.md#legacy) når du oppdaterer en eksisterende Flow.

- Bruk **Sett temperaturprofil** og **Aktiv temperaturprofil er** for standardprofiler og egne profiler. Velg en ny profil i Flowen hvis du har slettet den gamle.
- Bruk **Sett Power Guard** eller **Sett Varmeplan** og velg av eller på i kortet.
- Bruk **Lad nå** og **Avbryt Lad nå** med samme valg av lader. **Alle ladere** avslutter bare det felles ladeønsket ved avbrudd. Et ladeønske fra **Hjem** avslutter du på **Hjem**. [Les om lading](./charging.md).
- Velg prisstyring per termostat under **Varme → Temperaturer**. Det gamle felleskortet for prisstyring av varme er utgått. For Høiax bruker du [styring av varmtvann](./hot-water.md) i stedet for den gamle programutløseren.

## Hvis ingenting skjer

Sjekk **Hjem → Aktiv modus**. **Modus endret** krever et faktisk profilbytte. Å åpne en profil for redigering under **Varme** utløser ingen Flow. Kontroller [varmeplanen](./heating.md) og se i **Mer → Styringsoversikt** om ledig effekt begrenser oppvarmingen.

## Sett av effekt til en ekstern last {#reserve}

Her skal en veggknapp be om strøm til et arbeidslys på 300 W. Lyset skal først tennes når PG gir klarsignal. Lag tre Flows i Homey og bruk **Arbeidslys** som reservasjonsnavn i alle tre. Bytt ut knappen og lyset med dine egne enheter.

### 1. Be om effekt {#reserve-request}

<FlowExample name="reserve">

Velg veggknappen under **Når**. Under **Så** velger du **Power Guard → [Reserver effekt til ekstern last](./flow-cards.md#then-25)**.

Sett **300 W** i **30 minutter**. Tiden løper fra du trykker på knappen. Lyset skal fortsatt være av.

</FlowExample>

### 2. Slå på lyset når det er plass {#reserve-ready}

<FlowExample name="ready">

Velg **Power Guard → [Kapasitet til ekstern last er klar](./flow-cards.md#when-14)** under **Når**. PG forsøker å gi klarsignal én gang per reservasjon.

Legg inn to handlinger for lyset under **Så**. Slå det på straks og legg **10 minutters forsinkelse** bare på **Slå av**.

</FlowExample>

### 3. Frigi effekten når lyset er av {#reserve-release}

<FlowExample name="release">

Bruk lysets eget **Når**-kort for avslått lys. Velg **Power Guard → [Frigi reservasjon til ekstern last](./flow-cards.md#then-26)** under **Så**.

Slår du av lyset tidligere, frigjør Flowen effekten med én gang lyset melder at det er av.

</FlowExample>

**Husk å styre avslåingen selv.** PG slår ikke av lyset når reservasjonen utløper eller frigis. Beregn tid til både venting og bruk. Kommer klarsignalet etter 25 minutter, gjenstår bare 5 minutter av reservasjonen.

Samme navn erstatter en reservasjon. Ulike navn summeres. Hele marginen holdes av til reservasjonen frigjøres eller utløper, også når husmåleren ser forbruket.
