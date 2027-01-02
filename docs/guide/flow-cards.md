<script setup>
import ReferenceSearch from '../.vitepress/theme/ReferenceSearch.vue'
</script>

# Alle Flow-kort i Power Guard

Søk på navn eller det du vil gjøre. **Når** starter en Flow, **Og** tester et vilkår og **Så** utfører handlingen. Den siste gruppen viser eldre kort som kan ligge i lagrede Flows.

[Oppdater bilbatteriet](./flows.md#battery) · [Prøv to Flows for en termostat](./flows.md#styr-en-termostat-med-to-flows) · [Styr en lader](./charging.md#lading-via-flow)

<ReferenceSearch />

## NÅR – utløsere {#when}

### Effektgrense overskredet {#when-1}

Varsler overskridelse av aktuell effektgrense.

### Tiltak iverksatt på en enhet {#when-2}

PG har begrenset en enhet. Bruk enhetstaggen for eget varsel.

### Tiltak opphevet {#when-3}

PG har opphevet en begrensning. Sjekk målingene for å se om enheten bruker strøm igjen.

### Modus endret {#when-4}

Utløses ved bytte av temperaturprofil. Bruk «Aktiv temperaturprofil er» under OG for å velge hvilken profil som skal starte handlingen.

### Ladestrøm bør endres {#when-5}

Send taggen Ladestrøm (A) til valgt lader. Kontroller Ordre-ID og utløp i broen.

### Ladingen bør stoppes {#when-6}

Utfør støttet pause for laderen som Ladernavn viser.

### Ladingen bør startes {#when-7}

Utfør støttet start med Startstrøm (A). Avvis en utløpt ordre.

### Power Guard ber om oppdatert batterinivå {#when-8}

**Forhåndsvisning 1.4.27.** Velg bil og minutter (standard 60). Bruk oppdateringshandlingen for samme bil under **Så**. [Én Flow per bil](./flows.md#battery) følger bilen når du bytter lader i PG. Se også [Batteri via Flow](./flows.md#battery-report) og [det eldre kortet i 1.4.26](./flows.md#battery-legacy).

### Ladeplan beregnet {#when-9}

Bruk Planlagte timer og Neste start i eget varsel eller oversikt.

### Prisnivå for energi endret {#when-10}

Reager på endring i felles prisnivå, inkludert Ukjent.

### Prisstyrt last endret {#when-11}

Reager på en endring fra prisstyrt varme-/VVB-styring.

### Gjenoppvarming av VVB utsatt {#when-12}

VVB-gjenoppvarming må vente. Kortet tvinger ikke berederen på.

### Alle enheter uttømt — fortsatt over grensen {#when-13}

PG har ikke flere aktuelle laster å redusere mens grensen fortsatt overskrides.

### Kapasitet til ekstern last er klar {#when-14}

Start den eksterne lasten først etter klarsignal for samme reservasjonsnavn. [Se Flowen som slår på lyset](./flows.md#reserve-ready).

## OG – betingelser {#and}

### Prisnivå for energi er {#and-1}

Test Billig, Normal, Dyr eller Ukjent fra gjeldende prisgrunnlag.

### Prisstyring av varme er aktivert {#and-2}

Test om varmeprisstyring er aktiv. Velg selve termostatene under Temperaturer.

### Prisstyring av VVB er aktivert {#and-3}

Test om prisstyring av VVB er aktiv.

### En pristopp for VVB er aktiv {#and-4}

Test om minst én VVB har en aktiv planlagt prispause etter valgt prisstrategi.

### Power Guard er aktivert {#and-5}

Test PGs hovedbryter.

### Effekten er over grensen {#and-6}

Test nåværende forbruk mot aktuell effektgrense.

### Nåværende time er en planlagt ladetime {#and-7}

Test den felles manuelle ladeplanen for egne eksterne lade-Flows.

### Aktiv temperaturprofil er {#and-8}

Søk etter en standardprofil eller en egen temperaturprofil. Bare den valgte profilen gir treff.

## SÅ – handlinger {#then}

### Evaluer energistyring nå {#then-1}

Be om en ny vurdering. Gjeldende innstillinger og vern gjelder fortsatt.

### Sett energikoordinator {#then-2}

Slå energikoordinatorens varme-/VVB-automatikk av/på. Dette er ikke PGs hovedbryter.

### Sett prisstyring av VVB {#then-3}

Slå prisstyring av konfigurerte VVB-er av/på. Varmevalgene beholdes.

### Overstyr prisstyring for varme {#then-4}

Fjern prisjusteringen midlertidig for én varmeenhet. Effektvernet gjelder.

### Sett midlertidig temperatur på termostat {#then-5}

Bruk ønsket temperatur på én termostat i valgt antall minutter. [Sett badet til 22 °C i én time](./flows.md#styr-en-termostat-med-to-flows).

### Hold temperaturen på en termostat inntil videre {#then-6}

Hold én termostat på valgt temperatur inntil automatisk styring gjenopptas.

### Gjenoppta automatisk styring av termostat {#then-7}

Avslutt temperaturholdet og la PG beregne temperaturen på nytt. [Avslutt når du drar hjemmefra](./flows.md#styr-en-termostat-med-to-flows).

### Varm opp VVB nå {#then-8}

Be om oppvarming av valgt VVB i valgt tid. Kapasitet og vern kan gi venting.

### Sett Power Guard {#then-9}

Slå hovedstyringen av eller på. Å deaktivere PG stopper ikke alle enheter.

### Sett temperaturprofil {#then-10}

Velg en standardprofil eller en egen profil du har lagret under Varme. Valget følger profilen hvis du endrer navnet. Sletter du profilen, må du velge en ny i Flow.

### Tilbakestill statistikk {#then-11}

Tømmer effektbuffer, overskridelsestellere og tiltakshistorikken i minnet. Sletter ikke energihistorikken.

### Rapporter aktuelt strømforbruk {#then-12}

Rapporter ny reell effektmåling for huset i watt. Ikke repeter gammel verdi som ny.

### Suspender HAN manglende-data-beskyttelse {#then-13}

Suspender vernet for manglende HAN-data midlertidig, 1–60 minutter. Det opphever ikke alle andre vern.

### Rapporter ladeeffekt med valgfri strømmåling {#then-14}

Rapporter reelle watt og eventuelt samtidig målt ampere, også null ved stopp.

### Rapporter ladeeffekt i watt {#then-15}

Rapporter reelle watt uten ampere. Bruk laderens Effekt-tagg og rapporter også null.

### Rapporter om bilen er tilkoblet {#then-16}

Rapporter faktisk kabeltilstand for Flow-styrt lader.

### Rapporter elbil-batterinivå {#then-17}

Send bilens faktiske prosent til en lader med **Batteri via Flow**. [Slik bruker du prosenttaggen](./flows.md#battery-report).

### Rapporter gjenstående ladetid {#then-18}

Send bilappens anslag i hele minutter til den valgte laderen. Neste anslag erstatter det forrige. PG teller ned mens bilen lader og beholder fristen. Null betyr at det ikke gjenstår ladetid. Ved frakobling brukes den lagrede planen igjen.

### Velg aktiv bil for lader {#then-19}

Bytt brukbar batteristørrelse og mål når biler deler lader. Lever ny batteriprosent for den valgte bilen.

### Sett Varmeplan {#then-20}

Slå valgt ukeplan eller romplaner av eller på. Planene dine beholdes.

### Planlegg ladetimer {#then-21}

Velg 1–24 timer og frist TT:MM for felles manuell plan. Bruk Lader → Ladeplan for egne bilplaner.

### Pause lading til {#then-22}

Sett en manuell pause for valgt lader frem til klokkeslettet.

### Lad nå {#then-23}

Velg én lader eller «Alle ladere». «Til frakobling» varer til bilen kobles fra eller du avbryter. «Til neste ladestart» gir styringen tilbake til planen når PG registrerer en ny ladeøkt. Ladevernene gjelder fortsatt.

### Avbryt Lad nå {#then-24}

Velg samme lader eller «Alle ladere» som ved start. «Alle ladere» fjerner bare den felles overstyringen. Avslutt forespørsler fra Hjem på Hjem.

### Reserver effekt til ekstern last {#then-25}

Sett av effekt til en navngitt ekstern last i valgt tid. Vent på klarsignal. [Se alle tre Flowene](./flows.md#reserve).

### Frigi reservasjon til ekstern last {#then-26}

Frigi bare den navngitte reservasjonen. PG stopper ikke den eksterne lasten. [Frigi når lyset er av](./flows.md#reserve-release).

### Pause varme i rom {#then-27}

Sett PG-termostatene i det valgte Homey-rommet på pause. [Se Flowene for et åpent vindu](./heating.md#window).

### Gjenoppta varme i rom {#then-28}

Fjern rompausen og vurder varmebehovet på nytt. [Vent til alle vinduene er lukket](./heating.md#window).

## Eldre kort i lagrede Flows {#legacy}

### Batterinivået i bilen mangler oppdatering {#legacy-20}

Tilgjengelig i 1.4.26. Velg Ved tilkobling eller Under lading. Lagrede Flows fortsetter å virke i 1.4.27. [Slik går du fra to Flows til én](./flows.md#battery-legacy).

### Effektmål endret {#legacy-1}

Utgått effektmålshendelse. Brukes ikke for temperaturprofiler og sendes ikke av dagens faste effektmål.

### Power Guard ber om et Høiax-program {#legacy-2}

Utgått. Bruk «Styr berederen med Power Guard» under Varmtvann.

### Effektmål er {#legacy-3}

Kompatibilitet: fast effektmål er 100 %. Dette velger ikke varmeprofil.

### Aktivt modus er {#legacy-4}

Sjekker fortsatt standardprofiler i lagrede Flows. Bytt til «Aktiv temperaturprofil er» for egne profiler.

### Utgått: felles prisstyring av varme {#legacy-5}

Utgått fellesvalg. Handlingen gir feilmelding med beskjed om å velge prisstyring per termostat. Erstatt kortet i eksisterende Flow.

### Aktiver Power Guard {#legacy-6}

Slå PGs hovedstyring på.

### Deaktiver Power Guard {#legacy-7}

Pause PGs hovedstyring. Dette er ikke en fysisk utkobling av alle laster.

### Sett effektmål {#legacy-8}

Utgått effektmål. Handlingen endrer ingen innstillinger. Bruk «Sett temperaturprofil» for varme.

### Sett modus {#legacy-9}

Velger fortsatt standardprofiler i lagrede Flows. Bytt til «Sett temperaturprofil» for egne profiler.

### Aktiver Varmeplan {#legacy-10}

Eldre kort som fortsatt aktiverer Varmeplan. Bruk «Sett Varmeplan» i nye Flows.

### Aktiver Varmeplan {#legacy-11}

Aktiver valgt varmeplanmetode. Rom-/fellesplanens innhold beholdes.

### Deaktiver Varmeplan {#legacy-12}

Deaktiver Varmeplan med planvalg. Sletter ikke planen.

### Deaktiver Varmeplan {#legacy-13}

Deaktiver Varmeplan uten planargument. Sletter ikke planen.

### Lad nå uansett pris {#legacy-14}

Aktiver det globale Flow-valget Lad nå. Dette er en annen kilde enn Hjem-knappen.

### Avbryt 'Lad nå' {#legacy-15}

Avbryt det globale Flow-valget Lad nå.

### Lad nå — velg lader {#legacy-16}

Aktiver Flow-overstyring for én lader. Erstatter ikke en aktiv Hjem-knapp.

### Avbryt 'Lad nå' — velg lader {#legacy-17}

Avbryt laderens Flow-overstyring. En aktiv Hjem-knapp må slås av på Hjem.

### Lad nå kun for denne økten {#legacy-18}

Global Flow-overstyring som tilbakestilles ved neste ladeøkt, uten vanlig tidsutløp.

### Lad nå på valgt lader for denne økten {#legacy-19}

Laderspesifikk Flow-overstyring med tilbakestilling ved neste ladeøkt.
