<script setup>
import FlowExample from '../.vitepress/theme/FlowExample.vue'
</script>

# Lag og kopier en varmeplan

<div class="pg-links">

[Det er kaldt i huset](./troubleshooting.md#det-blir-ikke-varmt) · [Feil temperatur](#hvorfor-viser-termostaten-en-annen-temperatur)

</div>

<div class="pg-short">

1. [Velg ønsket temperatur per profil.](#still-inn-temperaturprofilene)
2. [Lag en ukeplan for hele huset.](#lag-en-felles-ukeplan)
3. [Tilpass ett rom om gangen ved behov.](#gi-ett-rom-andre-tider)

<ExampleShot shot="heating" />

</div>

Vil du ha det varmere om morgenen og kjøligere om natten? En profil angir temperaturen for hver termostat. Ukeplanen bestemmer når huset bytter profil. [Legg til termostatene](./devices.md) først.

## Still inn temperaturprofilene

1. Åpne **Varme → Temperaturer**. Velg profilen **Hjem**.
2. Bruk **−** og **+** ved hver termostat for å stille inn **Profiltemperatur**. Velg deretter **Natt** og still inn nattemperaturene.
3. Sjekk **Hjem → Aktiv modus** for å se hvilken profil som gjelder nå. Du kan redigere **Hjem**, **Natt**, **Borte** og **Ferie** uten å aktivere dem.

::: details Opprett eller kopier en profil
Under **Administrer profiler** kan du opprette opptil seks egne profiler. Velg navn, ikon, hvilke temperaturer du vil kopiere og hvordan profilen skal reagere på strømprisen.

Vil du kopiere temperaturer til en eksisterende profil? Velg **målprofilen først**. Åpne **Administrer profiler**, velg kilden under **Kopier temperaturer fra** og trykk **Kopier temperaturer → Ja, kopier**. Dette erstatter temperaturene i målprofilen. Ukeplanen og prisvalgene beholdes.
:::

## Lag en felles ukeplan

1. Åpne **Varme → Varmeplan**. Velg **Felles ukeplan** under **Planmetode**. Trykk **Bruk denne metoden** hvis du bytter metode.
2. Finn mandag og trykk **Legg til tidspunkt**. Velg for eksempel **06:00** og **Hjem**. Legg til **22:30** og **Natt** på samme måte. Du kan også endre tider som allerede ligger der.
3. Vent til du ser **Lagret automatisk**. Trykk **Kopier til …** på mandag, merk tirsdag til fredag og bekreft med **Kopier**.
4. Kontroller at dagene har de riktige tidene og at bryteren ved **Varmeplan** er på.

::: warning Kopiering erstatter hele dagen
En tom mandag vil tømme alle dagene du merker. En dag uten tidspunkter gir ingen nye profilbytter.
:::

I eksemplet bytter profilen til **Hjem** kl. 06:00 i Homeys tidssone. Skal rommet være varmt allerede da, kan du velge [forvarming før profilbytte](./holiday.md).

Vil du bytte profil frem til neste tidspunkt i fellesplanen? Med tilstedeværelse av kan du åpne Power Guard-enheten i Homey og velge **Temperaturprofil**.

## Gi ett rom andre tider

1. Velg **Romplaner** under **Planmetode** og trykk **Legg til rom**.
2. Skriv inn romnavnet, velg termostatene og merk **Bruk denne romplanen**.
3. Velg ukedag og **Legg til tidspunkt**. Angi klokkeslett og temperatur i grader. Gjenta for andre tider og velg **Lagre rom**.
4. Trykk **Bruk denne metoden** hvis du bytter metode. Sjekk at **Varmeplan** er på.

Bare én planmetode er aktiv om gangen. Fellesplanen er fortsatt lagret. Termostater uten romplan følger aktiv profil. **Borte** og **Ferie** har forrang over romplaner.

## Hvorfor viser termostaten en annen temperatur?

- Sammenlign **Profiltemperatur** med **PG-styrt temperatur** under **Varme → Temperaturer**. Det siste er settpunktet termostaten rapporterer. **Målt temperatur** er sensorens avlesning.
- **Prisstyring** gjelder én termostat på tvers av profilene. **Hjem** og **Natt** kan øke temperaturen ved billig strøm og senke den ved dyr strøm, hver fra sin grunnverdi. **Borte** kan senke temperaturen ved dyr strøm. **Ferie** beholder grunnverdien.
- Trykk **Prisregler** på termostatkortet for å [sjekke prisvalgene](./prices.md). Med pålitelige målinger kan Power Guard også lære hvor fort rommet varmes opp og flytte oppvarmingen til rimeligere timer.
- Sjekk [tilstedeværelse og Ferie](./holiday.md), temperaturhold eller rompause fra en [Flow](./flows.md) og eventuelle begrensninger i **Mer → Styringsoversikt**.

## Ved omstart, rompause eller manuell endring {#resume}

- **Etter omstart** bruker fellesplanen siste aktuelle oppføring hvis tilstedeværelse er av. Med tilstedeværelse spiller PG ikke av tapte bytter på nytt. Ferie overstyrer vanlige tidsbytter.
- **Pause varme i rom** gjelder PG-termostatene i det valgte Homey-rommet. Underrom og varmtvann følger fortsatt sine egne valg. [Se de to Flowene for lufting](#window).
- På **Namron Simplify** bruker PG Manuell modus for termostatstyring. Kontroller at enheten er satt opp som termostat. En prosentregulator tar ikke imot settpunkt i grader.

**Administrer temperaturprofiler** lar deg endre navn og ikon uten å miste temperaturer eller koblinger til planer. Når du kopierer, velger du først profilen som skal motta temperaturene. Bare temperaturene kopieres. Bytt aktiv profil og fjern den gamle fra planene før du sletter den.

## Sett varmen på pause mens du lufter {#window}

Du trenger en kontaktsensor på vinduet og minst én termostat som PG styrer i rommet. Lag **to Flows** i Homey. Velg samme sensor og samme Homey-rom i begge. Kortnavnene for åpning og lukking kan variere med sensoren.

1. **Når vinduet åpnes**, velg **Power Guard → [Pause varme i rom](./flow-cards.md#then-27)** under **Så**.
2. **Når vinduet lukkes**, velg **Power Guard → [Gjenoppta varme i rom](./flow-cards.md#then-28)** under **Så**.

<div class="flow-pair">
  <FlowExample name="open" />
  <FlowExample name="closed" />
</div>

**Flere vinduer i samme rom?** Lag ett slikt par per vindu. I hver Flow som gjenopptar varmen, legger du inn et **Og**-vilkår for hvert av de andre vinduene. Alle må være lukket. Med ett vindu lar du **Og** stå tomt.

Prøv å åpne og lukke vinduet. Når siste vindu lukkes, vurderer PG varmebehovet på nytt og husker individuelle temperaturhold. Rommet kan allerede være varmt nok.

## Varmepumpe med romsensor

Velg temperatur i profilen. På støttede pumper kan du velge **Automatisk viftehastighet** under **Varme → Temperaturer** og angi romsensorer. Vifta følger avviket fra ønsket temperatur i valgt varme- eller kjølemodus. Pumpa styrer selv av/på og driftsmodus. Effekten teller i husforbruket, men PG bruker ikke pumpa til pris- eller effektregulering.
