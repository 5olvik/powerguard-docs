<script setup>
import MessageFinder from "../.vitepress/theme/MessageFinder.vue"
</script>

# Varsler og feilmeldinger

Finn teksten fra **Hjem** eller **Mer → Hendelseslogg**. Åpne meldingen for å se hva du kan sjekke først.

<MessageFinder />

[Finn årsaken steg for steg](./troubleshooting.md#guide)

Kommer meldingen tilbake? Noter tidspunkt og enhet. [Kontakt support privat](./support.md).

## Lading {#charging}

<details class="pg-message" id="charger-confirmation-timeout"><summary>Strømgrensen ble ikke bekreftet</summary>

PG fikk ikke bekreftet den nye strømgrensen i tide. Sjekk at laderen er tilgjengelig i Homey. Sammenlign **PG tillater**, **Ladergrense** og tidspunktet for siste måling i **Ladedata**. Bilen kan trekke mindre enn den får tilbud om. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-native-stop-failed"><summary>Laderen trekker fortsatt strøm etter stopp</summary>

En ny måling viser fortsatt forbruk etter stoppbeskjeden. Kontroller bilen og laderappen nå. Sjekk tidspunktet og om en ny ladeøkt har begynt. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-stop-failed"><summary>Laderen trekker fortsatt strøm etter pause</summary>

PG har bedt om pause, men ser fortsatt forbruk. Sjekk laderen og eventuell stopp-Flow nå. Bruk laderappen hvis ladingen må stoppes straks. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-reduction-stale"><summary>For gammel måling til å bekrefte nedregulering</summary>

PG mangler en ny wattmåling etter nedregulering. Sjekk siste oppdatering i Homey og hva laderen faktisk trekker. En gammel verdi alene viser ikke om laderen har fulgt beskjeden. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-retry-exhausted"><summary>Bilen startet ikke etter siste forsøk</summary>

PG har brukt opp startforsøkene uten å registrere lading. Sjekk kabel, bilens ladegrense, tidsplanen i bilen og eventuell godkjenning i laderappen før nytt forsøk. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-capacity-expired"><summary>Vernetiden for laderen er utløpt</summary>

Husforbruket er fortsatt for høyt etter ventetiden. Se **Mer → Styringsoversikt** for å finne hva som bruker effekten og hvorfor ladingen kan få pause. [Se veiledning](./protection.md#charging)

</details>

<details class="pg-message" id="charger-easee-start-6a"><summary>Easee-laderen kom ikke i gang på 6 A</summary>

PG registrerte ingen ladestart på 6 A. Sjekk bilen og laderens egne grenser. Oppgi startstrøm og tidspunkt til support hvis det gjentar seg. [Se veiledning](./easee.md)

</details>

<details class="pg-message" id="charger-unavailable"><summary>Laderen er utilgjengelig i Homey</summary>

PG får ikke kontakt med laderen. Åpne enheten i Homey, sjekk nettverket og se om leverandørens app viser en oppdatert status. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-stale"><summary>Laderens målinger er ikke oppdaterte</summary>

Se når laderen sist rapporterte strøm og effekt i Homey. Ved Flow-styring må Flowen også sende nye målinger tilbake til PG. [Sjekk ladingen](./charging-paused.md)

</details>

<details class="pg-message" id="charger-command-expired"><summary>Laderen bekreftet ikke ladeordren i tide</summary>

Fristen gikk ut uten bekreftelse. Sjekk om bilen lader eller står i ro før du prøver igjen. Kontroller tilbakemeldingen hvis du bruker Flow. [Se veiledning](./charging-panel.md#orders)

</details>

<details class="pg-message" id="charger-flow-failed"><summary>Ladeordren kunne ikke sendes med Flow</summary>

Homey fikk ikke sendt ladeordren med Flow. Kontroller at Flowen er på, at den bruker riktig lader og at kortene fortsatt finnes. [Se veiledning](./charging.md)

</details>

<details class="pg-message" id="retired-vehicle"><summary>Tidligere bilstyring venter på avklaring</summary>

En tidligere ladebestilling kan fortsatt holde av effekt. Sjekk bilen og ladekabelen. Se etter en ny måling før du vurderer hvor mye effekt som er ledig. [Se veiledning](./overview.md#capacity)

</details>

## Husmåler og fasevern {#meter}

<details class="pg-message" id="han-frozen"><summary>Husmålingen har låst seg</summary>

Husmålingen har stått stille mens enhetenes forbruk har endret seg. PG holder igjen forbruk. Sjekk at målerappen i Homey får nye verdier og hvilken måler PG bruker. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="suspect"><summary>Husmålingen kan ha låst seg</summary>

PG undersøker om målingen har stoppet. Sammenlign målingen med **Effekt nå** på Hjem og se om begge følger forbruket over tid. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="han-old"><summary>Utdaterte eller usikre HAN-målinger</summary>

PG kan vise siste kjente effekt mens nye starter venter. Sjekk HAN-leseren og siste måling i Homey. Har du en reserve, se **Aktiv måler**. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="meter-unavailable"><summary>Ferske målinger av husforbruket mangler</summary>

PG mangler en fersk måling av hele huset. Se **Mer → Power Guard-oppsett → Strømmåler** og sjekk om verdien oppdateres i Homey. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="meter-disagree"><summary>Målerne viser ulikt forbruk</summary>

Målerne viser ulike verdier. Sjekk at begge måler hele huset og behandler eventuell eksport av strøm likt. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="meter-lost"><summary>Ingen pålitelig husmåling</summary>

PG har ingen pålitelig verdi å styre etter. Se på tidspunktene hos begge målerne og kontroller felles tilkobling hvis begge er ute. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="han-backup"><summary>Byttet til reservemåleren</summary>

PG bruker reservemåleren. Sjekk hovedmåleren i Homey og følg **Aktiv måler** mens PG vurderer når den kan bytte tilbake. [Sjekk målerne](./meter.md)

</details>

<details class="pg-message" id="phase-unavailable"><summary>Målinger til fasevernet mangler</summary>

PG kan holde igjen oppstart selv om huset bruker få watt. Sjekk hvilke fasestrømmer måleren leverer og når hver fase ble oppdatert. [Se veiledning](./protection.md#meter)

</details>

<details class="pg-message" id="phase-warning"><summary>Manglende eller usikre fasemålinger</summary>

Sjekk siste ampereverdi på hver fase i Homey og sammenlign med valgt strømnett i PG. Gamle eller manglende faseverdier kan forsinke gjenstart. [Se veiledning](./protection.md#meter)

</details>

<details class="pg-message" id="phase-still-high"><summary>En fase er fortsatt for høyt belastet</summary>

Minst én fase har høy strøm. Åpne **Styringsoversikt**, sjekk fasestrømmene og se hvilke laster som er aktive. Huset kan ha ledige watt samtidig. [Se veiledning](./protection.md#meter)

</details>

## Effekt og styring {#power}

<details class="pg-message" id="electric-low-safety"><summary>Full utkobling ved vedvarende overforbruk</summary>

Forbruket har vært over grensen lenge nok til at PG prøver å stanse styrbare laster. Åpne **Mer → Styringsoversikt** og sjekk hva som fortsatt trekker strøm. Unntak og enhetsvern gjelder fortsatt. [Se hva vernet gjør](./protection.md#power)

</details>

<details class="pg-message" id="power-still-high"><summary>Forbruket er fortsatt over grensen</summary>

Flere målinger viser for høyt forbruk. Sammenlign **Effekt nå** med tillatt effekt. Se også etter utstyr som bruker strøm utenfor PG. [Se hva vernet gjør](./protection.md#power)

</details>

<details class="pg-message" id="homey-unavailable"><summary>PG får ikke kontakt med Homey-enhetene</summary>

PG mangler kontakt med enhetene. Åpne en av dem i Homey og sjekk om andre enheter også er utilgjengelige. Kontroller nettverket hvis flere er berørt. [Se veiledning](./troubleshooting.md#guide)

</details>

<details class="pg-message" id="live-status"><summary>Live-status er utilgjengelig</summary>

PG mangler oppdatert status. Sjekk at PG kjører i Homey, åpne Hjem på nytt og se om tidspunkt og målinger oppdateres. [Se veiledning](./overview.md)

</details>

<details class="pg-message" id="device-command-failed"><summary>Enheten meldte feil ved en styringskommando</summary>

PG fikk ikke bekreftet kommandoen. Sjekk enhetens faktiske status og om den er tilgjengelig i sin egen Homey-app før du prøver på nytt. [Se veiledning](./devices.md)

</details>

## Varme og varmtvann {#heat}

<details class="pg-message" id="heat-relay-contest"><summary>Mulig motstridende styring</summary>

PG har gjentatte ganger måttet rette samme innstilling. Sjekk tidsplanen på termostaten, andre apper og Flows som endrer temperatur eller slår releet av og på. [Se veiledning](./heating.md#resume)

</details>

<details class="pg-message" id="thermal-start-unconfirmed"><summary>Oppstart er ikke bekreftet etter to minutter</summary>

PG venter på bekreftelse etter start og kan fortsatt holde av effekt. Sjekk om enheten faktisk varmer og om målingene i Homey er ferske. [Se veiledning](./overview.md)

</details>

<details class="pg-message" id="vvb-restore-failed"><summary>Varmtvannsberederen kan fortsatt være avslått</summary>

Sjekk berederen og releet i Homey nå. PG mangler bekreftelse på at varmen er tilbake. Les meldingen under **Varme → Varmtvann** og kontroller om releet er slått av manuelt. [Sjekk berederen](./hot-water.md)

</details>

<details class="pg-message" id="vvb-reduction-blocked"><summary>Videre automatisk utkobling av VVB er sperret</summary>

PG venter på bekreftet gjeninnkobling før neste automatiske utkobling. Sjekk om releet er på og om Homey viser riktig status. [Sjekk berederen](./hot-water.md)

</details>

<details class="pg-message" id="vvb-power-missing"><summary>Varmtvannsberederen mangler oppgitt effekt</summary>

PG trenger oppvarmingseffekten for å beregne om det er plass til å starte. Kontroller **Berederens effekt (W)** under innstillinger for varmtvann. Bruk merkeeffekten i watt. [Sjekk berederen](./hot-water.md)

</details>

## API-nøkkel og tilgang {#access}

<details class="pg-message" id="key-missing"><summary>Homey API-nøkkel mangler</summary>

PG mangler en felles nøkkel. Sjekk hvilke funksjoner du bruker. Opprett nøkkelen i my.homey.app hvis du trenger tilgang og lagre den i **Mer → Power Guard-oppsett**. [Slik kontrollerer du nøkkelen](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-scope"><summary>API-nøkkelen mangler Flows-tilgang</summary>

Nøkkelen mangler tilgang for å kjøre Flow-handlinger. Kontroller den lagrede nøkkelen. Velg **Flows** når du oppretter en ny nøkkel for disse funksjonene. [Slik kontrollerer du nøkkelen](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-denied"><summary>Homey avviste API-nøkkelen</summary>

Kontroller at du har valgt samme Homey i nettleseren og PG. Sjekk om nøkkelen er tilbakekalt. Del aldri nøkkelen med support. [Slik kontrollerer du nøkkelen](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-check"><summary>Kunne ikke kontrollere Homey API-nøkkelen</summary>

PG kunne ikke fullføre kontrollen. Sjekk kontakten med Homey og prøv **Kontroller lagret nøkkel** igjen før du erstatter den. [Slik kontrollerer du nøkkelen](./notifications.md#api-key)

</details>

<details class="pg-message" id="key-zaptec"><summary>Sjekk tilgangen til Zaptec</summary>

Direkte Zaptec-styring trenger egne tilganger. Kontroller hvilke rettigheter PG oppgir for å lese apper og enheter og styre enheter. [Se veiledning](./zaptec.md)

</details>

## Priskilde og nettleie {#prices}

<details class="pg-message" id="grid-market-homey"><summary>Kontroller Homey Energy</summary>

PG kan ikke bekrefte prisområde eller valuta. I Homey-appen åpner du **Energi → Innstillinger → Strøm → Importpris**. Sjekk avtalen. Under **Mer → Priser og nettleie** i PG kan du se om **Prisområde** fortsatt står som **Ukjent**. Det kan skje selv om fastprisen vises. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="grid-market-pbth"><summary>Kontroller Power by the Hour</summary>

PG kan ikke bekrefte prisområde eller valuta. Åpne **Mer → Priser og nettleie → Priskilde**, og sjekk at du har valgt riktig prisenhet. Kontroller **Valuta** og **Prisområde** hvis feltene vises. Trykk **Lagre priskilde** hvis du har endret noe. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="grid-market-source"><summary>Kontroller priskilden</summary>

Åpne **Mer → Priser og nettleie → Priskilde**. Velg og lagre kilden som har riktig prisområde og valuta for avtalen din. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-source-choice-required"><summary>Velg priskilde</summary>

Det gamle prisoppsettet er avviklet. Velg priskilde i **Mer → Priser og nettleie** og sjekk prisgrafen på Hjem. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-homey-region-unsupported"><summary>Velg Power by the Hour</summary>

Homey Energy i PG krever norsk prisområde og NOK. Velg en prisenhet fra Power by the Hour hvis du har et annet område. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-not-installed"><summary>Power by the Hour mangler</summary>

PG finner ikke Power by the Hour. Sjekk at appen er installert på samme Homey og at den har en prisenhet for ditt område. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-version-unsupported"><summary>Priskilden ble avvist</summary>

PG har tidligere avvist denne kilden. Sjekk at Power by the Hour har priser og velg prisenheten på nytt i PG. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-device-missing"><summary>Prisenheten er ikke tilgjengelig</summary>

PG får ikke lest den valgte enheten. Åpne enheten i Power by the Hour og velg riktig prisenhet på nytt i PG. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-currency-unverified"><summary>Bekreft prisvalutaen</summary>

PG mangler bekreftet valuta. Sjekk enhetens valuta i Power by the Hour før du velger enheten på nytt. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-no-confirmed-slots"><summary>Venter på bekreftede strømpriser</summary>

Se om Power by the Hour har en pris for inneværende time eller kvarter. Oppdater prisene i PG når perioden er tilgjengelig. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-invalid-data"><summary>Ugyldige prisdata fra Power by the Hour</summary>

PG kunne ikke bekrefte prisserien. Sjekk perioder og priser på den valgte enheten og trykk **Oppdater** i PG. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-pbth-unavailable"><summary>Power by the Hour svarer ikke</summary>

Kontroller at Power by the Hour kjører på denne Homey-en. Åpne prisenheten og sjekk at den har nye data. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-unavailable"><summary>Strømprisene er ikke tilgjengelige</summary>

Sjekk at valgt kilde viser priser i Homey. Trykk **Oppdater** under **Hjem → Strømpris**. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="prices-missing"><summary>Prisdata er utilgjengelig</summary>

PG mangler priser til planleggingen. Kontroller dagens perioder hos priskilden og oppdater prisgrafen på Hjem. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-source-unavailable"><summary>Nye strømpriser kunne ikke hentes</summary>

PG fikk ikke hentet nye verdier. Sjekk valgt kilde i **Mer → Priser og nettleie**, og prøv **Oppdater** på Hjem. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-data-stale"><summary>De lagrede strømprisene er for gamle</summary>

De lagrede prisene kan ikke lenger brukes. Se når kilden sist ble oppdatert, og sjekk om den har priser for i dag. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-grid-confirmation"><summary>Bekreft nettleieoppsettet på nytt</summary>

Se hva priskilden inkluderer. Åpne **Mer → Priser og nettleie → Nettleie**, kontroller valgene og lagre. Unngå å legge til samme ledd to ganger. [Sjekk priskilden](./prices.md)

</details>

<details class="pg-message" id="price-grid-unavailable"><summary>Nettleien mangler i totalprisen</summary>

Totalprisen mangler nettleie. Sjekk valgt nettavtale, avgifter og status under **Nettleie**. [Sjekk priskilden](./prices.md)

</details>

## Strømavtale og prisområde {#agreement}

<details class="pg-message" id="price-currency-unsupported"><summary>Prisens valuta støttes ikke</summary>

Valutaen fra Homey Energy støttes ikke. Kontroller valutaen og hvilken priskilde du har valgt. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-currency-mismatch"><summary>Valuta og prisområde stemmer ikke</summary>

Kontroller at valuta og prisområde i Homey Energy hører sammen, og oppdater prisene. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-currency-unknown"><summary>Prisens valuta er ukjent</summary>

PG mangler valutaen som hører til beløpene. Sjekk strømavtalen i Homey Energy og oppdater prisene. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-region-unknown"><summary>Prisområdet kunne ikke bekreftes</summary>

PG mangler et støttet prisområde. Sjekk hvilket område som er valgt i Homey Energy og oppdater prisene. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-region-mismatch"><summary>Priskilden svarte med et annet prisområde</summary>

Området i prisdataene avviker fra avtalen. Kontroller prisområdet i Homey Energy og bekreft avtalen på nytt hvis du har byttet område. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-timezone-invalid"><summary>Tidssonen for prisene mangler</summary>

PG kan ikke plassere prisene på riktig døgn. Kontroller Homeys tidssone og oppdater prisene. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-interval-unsupported"><summary>Prisintervallet støttes ikke</summary>

Sjekk om kilden gir perioder på 15 eller 60 minutter. Oppgi prisintervallet til support hvis feilen fortsetter. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-coverage-invalid"><summary>Prisdataene er ufullstendige eller motstridende</summary>

Periodene kan mangle eller overlappe. Oppdater prisene og se etter hull hos priskilden. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-costs-unknown"><summary>Avtalens påslag og avgifter er ikke bekreftet</summary>

PG kan ha spotpris og likevel mangle totalpris. Kontroller påslag, avgifter og eventuell prisformel i Homey Energy. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-formula-unsupported"><summary>Prisformelen kan ikke brukes av PG</summary>

PG kan ikke tolke prisformelen. Sjekk formelen i Homey Energy. Kontakt support hvis en gyldig formel fortsatt avvises. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-formula-failed"><summary>Prisformelen ga et ugyldig resultat</summary>

Kontroller at formelen i Homey Energy også gir en gyldig pris når spotprisen er null eller negativ. Oppdater deretter prisene. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-type-unsupported"><summary>Strømavtalen i Homey Energy mangler</summary>

PG mangler en bekreftet fastpris eller dynamisk avtale. Sjekk avtaletypen i Homey Energy og hvilken kilde du bruker i PG. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-fixed-invalid"><summary>Fastprisen kunne ikke bekreftes</summary>

Kontroller beløp og valuta i fastprisavtalen. En manglende verdi betyr ikke gratis strøm. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-contract-unavailable"><summary>Strømavtalen kunne ikke leses</summary>

Kontroller at Homey Energy viser avtalen. Prøv **Oppdater** under **Mer → Priser og nettleie**. [Se prisoppsettet](./prices.md)

</details>

<details class="pg-message" id="price-contract-changed"><summary>Strømavtalen ble endret</summary>

Kilden viser en endret avtale. Oppdater prisene og bekreft nettleien på nytt hvis PG ber om det. [Se prisoppsettet](./prices.md)

</details>
