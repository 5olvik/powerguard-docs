# Hvordan setter jeg opp elbillading?

<div class="pg-links">

[Hvorfor lader ikke bilen?](./charging-paused.md) · [Feil batteriprosent](#battery-updates)

</div>

<div class="pg-short">

1. [Sett mål og frist i Ladeplan.](#velg-lader-og-mal)
2. [Velg bil ved lading til prosent.](#batteriprosent)
3. [Sjekk når prosenten oppdateres.](#battery-updates)

<ExampleShot shot="charging" marks="16,33,64" />

</div>

Med en lader i Homey kan du planlegge i timer eller kWh. For å lade til en bestemt prosent trenger Power Guard også bilens batterinivå.

## Velg lader og mål

1. [Legg til laderen](./devices.md) under **Enheter**. Se oppsett for [Easee](./easee.md), [Zaptec](./zaptec.md), [Futurehome](./futurehome.md) eller [OCPP Bridge](./ocpp.md).
2. Åpne **Lader → Ladeplan** på kortet til riktig lader. Velg ett av målene nedenfor.
3. Sett **Ferdig innen** i Homeys lokale tid. Vent på lagringsbekreftelsen og sjekk målet og fristen på kortet. Bilen trenger nok tid og ledig effekt for å rekke målet.

### Timer eller kWh

Velg **Ingen — uten batteristyring** under **Batterikilde** for å få frem valgene under **Planlegg etter**.

- Med **Timer** angir du **Ladetid**. Tre timer med lading og én time på pause teller som tre timer.
- Med **kWh** angir du **Energimål** og en frist. Power Guard teller energien målt ved laderen, inkludert ladetap. Bilen kan stoppe før målet er nådd.

Begge planene stopper ved målet eller fristen, avhengig av hva som kommer først.

### Batteriprosent

1. Velg bilens batterisensor i Homey som **Batterikilde**. Du kan også bruke den manuelle enheten **EV Batteri** eller velge **Batteri via Flow** og sende prosenten med **Rapporter elbil-batterinivå**.
2. Bekreft **Bruk batteriet til lading** hvis du blir spurt. Viser planen fortsatt timer eller kWh, trykk **Bruk batterikilde**.
3. Sjekk at **Batteristørrelse** er bilens brukbare kapasitet i kWh. Sett **Lad til**, for eksempel 80 %. Sjekk også bilens egen ladegrense.

**Anslått ladetid** avhenger av strømgrensene, hvor mange faser bilen bruker og ladetap. Ved lavere faktisk ladeeffekt kan det ta lengre tid.

### Når oppdateres batteriprosenten? {#battery-updates}

Med bilen som batterikilde leser Power Guard normalt batteriprosenten fra Homey **hvert 15. minutt under lading**. Ladeplanen kan derfor vise en eldre verdi enn Homey. PG kan også lese prosenten ved tilkobling og når appen starter.

Hvor fersk prosenten er, avhenger også av hvor ofte bilappen oppdaterer Homey. Hvis bilen fortsatt viser en gammel verdi i Homey, kan PG lese samme prosent flere ganger.

Med **Batteri via Flow** får PG prosenten når Flowen kjører. Da trenger du ikke vente på neste kvartersavlesning.

På **Hjem** viser **Batteri nå** siste kjente prosent. Sjekk alderen under **Ladedata**. Uten oppdaterte batteridata kan Power Guard bruke lagrede reservetimer.

Blir prosenten gammel før nattlading? [Sett opp én Flow per bil](./flows.md#battery). Velger du bilen som batterikilde på en annen lader, følger Flowen med. Se også oppsettet for [rapportering med en Flow-tag](./flows.md#battery-report).

## Når starter ladingen?

Uten batterikilde, lagrede valg eller fellesverdier fra Flow er utgangspunktet åtte timer innen kl. 07.30. **Prisstyring** er på som standard.

Åpne **Lader → Innstillinger** for riktig lader.

- **Prisstyring på** gir rimelige perioder før fristen. Ladingen kan starte tidligere og deles opp. Sjekk [strømprisene](./prices.md) hvis planen venter på prisdata.
- **Prisstyring av** gir en beregnet starttid når du velger **Timer** under **Ladeplan**. Ni timer med frist kl. 07.00 gir normalt **Beregnet ladestart** kl. 22.00 kvelden før. Kobler du til senere, kan ladingen starte når det er kapasitet.

Med [solstyrt lading](./solar.md) kan du i tillegg la bilen vente på soloverskudd.

Ser du **Bekreft ladeplan**? Kontroller mål, frist og prisstyring før du bekrefter. Automatisk lading kan vente på bekreftelsen.

## To biler deler ledig effekt

Åpne **Lader → Se ladeeksempel**. Bil 1 trenger fire timer innen kl. 07.00 og bil 2 to timer innen kl. 06.00. Her er det bare plass til én bil om gangen. Trykk på en prissøyle for å se hvordan bilene, varme og varmtvann deler effekten. Eksemplet styrer ingen enheter.

Med nok kapasitet kan to biler lade samtidig. Deler de effekten, kan det ta lengre tid å nå et kWh- eller prosentmål. Når én bil er ferdig, kan den andre få mer effekt.

## Lad nå

På **Hjem** trykker du **Lad nå** for riktig bil og bekrefter. En tilkoblet bil med ladebehov får midlertidig prioritet foran andre enheter. Knappen overstyrer pris, planlagt start og solvalg. Manuell pause, ladergrenser og husets effekt- og fasegrenser gjelder fortsatt.

Slå av **Lad nå** for å gå tilbake til planen. Knappen slås også av når bilen har vært bekreftet frakoblet i 30 minutter sammenhengende.

## Lading via Flow

Ved direkte styring sender Power Guard kommandoene til laderen. Velg **Lader → Innstillinger → Flyt-styrt lader** bare hvis du trenger egne Flows og valget finnes. Du kan rapportere batteriprosent via Flow uavhengig av styringsmåten.

::: details Sett opp strømstyring med egne Flows
Lag tre [Flows](./flows.md) for dynamisk lading. Filtrer hver på nøyaktig **Ladernavn**.

| Når Power Guard melder | Handling i laderappen |
| --- | --- |
| **Ladestrøm bør endres** | Juster strømmen med **Ladestrøm (A)**. |
| **Ladingen bør stoppes** | Sett ladingen på pause. |
| **Ladingen bør startes** | Start med **Startstrøm (A)**. |

Ved start og endring må du sjekke og videreføre **Ordre-ID** og **Ordre utløper (Unix-millisekunder)** og avvise utløpte ordrer.

Send ferske målinger med **Rapporter ladeeffekt i watt**, også 0 W ved stopp. For kWh-planer trenger Power Guard en ny måling omtrent hvert minutt, også når verdien er uendret.

Med **Rapporter ladeeffekt med valgfri strømmåling** kan du levere ampere og watt fra samme avlesning. Bruk **Rapporter om bilen er tilkoblet** når kabelstatus endres. Send faktisk målt verdi, også null ved stopp. Ikke send strømgrensen eller gjenta en gammel avlesning som en ny måling.
:::

### Kontroller eller test oppsettet

**Lader → Administrerte ladere → Kontroller laderoppsett (kun lesing)** sender ingen ladekommandoer.

På en dynamisk Flow-lader kan du også bruke **Innstillinger → Test ladeoppsett** med en tilkoblet bil som trenger lading. Etter bekreftelse kan testen starte, justere og pause lading i opptil 15 minutter. Den overstyrer pris, planlagt start og batterimål midlertidig. Velg **Avbryt test** for å stoppe testen. Den fortsetter om du bare lukker vinduet.

Hvis bilen blir stående, se [Hvorfor lader ikke bilen?](./charging-paused.md)

## Vil du ha en snarvei i Homey?

[Legg til et Ladepanel](./charging-panel.md) for å endre ladevalg fra en flis. Der finner du også hjelp til startstrøm, ladeeffekt, bekreftelser og nye forsøk.
