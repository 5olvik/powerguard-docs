<script setup>
import SupportActions from '../.vitepress/theme/SupportActions.vue'
</script>

# Meld en feil og følg saken privat

<SupportActions />

<div class="pg-short">

1. [Beskriv problemet og oppgi tidspunktet.](#send-en-supportsak)
2. [Velg selv om du vil dele en rapport.](#legg-ved-en-feilrapport-fra-homey)
3. [Bruk saksnummeret når du følger opp.](#finn-svaret-eller-legg-til-opplysninger)

<ExampleShot name="guide-support-no" size="796x384" alt="Meld en feil under Feilsøking og støtte." />

</div>

**Kontakt support** åpner skjemaet for Power Guard i NorthGuard Support. Du får svar på e-post. Har du allerede en sak, kan du også svare på e-posten med saksnummeret.

## Send en supportsak

Åpne **Mer → Feilsøking og støtte** i Power Guard. Velg **Meld en feil** for å opprette en sak. Har du et spørsmål uten behov for logger, velger du **Jeg har et spørsmål**.

1. Finn gjerne tidspunktet i **Mer → Hendelseslogg** først. Under **Hva skjedde?** beskriver du enheten og det du så. Du kan for eksempel skrive «Bilen stoppet kl. 05.10 med 62 % batteri. Målet var 80 % innen kl. 07.00.»
2. Under **Når skjedde det?** velger du **Nå** eller **Velg tidspunkt**. Åpne **Flere opplysninger (valgfritt)** for å forklare hva du forventet.
3. Ser du **E-post for svar (påkrevd)**, fyller du inn en adresse du kan lese svar på. Ser du **Gjør teksten klar**, følger du [trinnene for kontaktskjemaet](#contact-form).
4. Velg **Send til support** for å sende saken uten logger. Vil du legge ved en rapport, følger du trinnene nedenfor før du sender.

### Legg ved en feilrapport fra Homey

<ExampleShot name="guide-report-no" size="796x524" alt="Frivillig feilrapport med avkryssing for oppsett og status og knapp for forhåndsvisning." marks="10,36,85" />

Åpne **Mer → Feilsøking og støtte → Meld en feil** i Power Guard og fyll ut skjemaet. Har du allerede en sak, kan du [legge til rapporten i den](#finn-svaret-eller-legg-til-opplysninger).

1. Velg **Ta med feilrapport fra Homey** hvis valget vises. Dette krever at du har installert Power Guard fra Homey App Store.
2. **Ta med oppsett og status** er valgt på forhånd. Fjern avkryssingen hvis du vil utelate denne delen, som kan inneholde enhetsnavn og målinger.
3. Trykk **Se rapport før sending** og åpne **Rapport og tekniske opplysninger**. Loggen kan vise forbruk, lading og tiltak. Homey legger også ved applogger. Opplysningene oppdateres ved sending.
4. Velg **Send sak og feilrapport** hvis du ønsker å dele innholdet.

NorthGuard Support får beskrivelsen, tidspunktet, e-postadressen, appversjonen, PG-referansen og eventuell rapport-ID. Selve feilrapporten går separat via Homey til utvikleren. **Hold rapporter og saksopplysninger private.** Utelat passord og API-nøkler.

### Hvis du ser «Gjør teksten klar» {#contact-form}

1. Trykk **Gjør teksten klar** og les sammendraget. Saken er fortsatt et utkast.
2. Velg **Kopier tekst** og deretter **Åpne kontaktskjema**. Hvis Homey allerede har bekreftet rapporten, kan du få valget **Kopier tekst og rapport-ID**.
3. Velg **Power Guard** hvis skjemaet spør, lim inn teksten og send inn skjemaet.

## Finn svaret eller legg til opplysninger

Et **saksnummer** bekrefter at saken er opprettet. Svar på e-posten med saksnummeret for å legge til opplysninger i samme sak. Du kan også velge **Jeg har allerede en sak** i appen.

Ber support om en rapport i ettertid? Velg **Lag en feilrapport**, fyll ut beskrivelsen og trykk **Lag forhåndsvisning**. Åpne detaljene, les gjennom og velg **Kopier rapport**. Del den selv i den eksisterende saken. Forhåndsvisningen sender ingenting.

**Automatisk loggsending** er av som standard, krever eget samtykke og oppretter ingen supportsak.

## Hvis du mangler bekreftelse

Trykk **Sjekk sending** hvis knappen vises. Se etter e-post og sjekk eksisterende saker før du sender på nytt. En **PG-referanse** viser til utkastet. **Homeys rapport-ID** bekrefter bare rapporten. Hvis årsaken fortsatt er uklar, kan du [feilsøke i appen](./troubleshooting.md).

## Automatisk loggsending {#automatic}

Sjekk valget under **Mer → Feilsøking og støtte**. Funksjonen krever App Store-installasjon og eget samtykke på Homeyen. Ved utvalgte alvorlige eller gjentatte feil kan PG sende en rapport til utvikleren via Homey. Homey legger ved applogger. Vanlig venting utløser ingen rapport.

::: details Hvor ofte kan PG sende en rapport?
PG forsøker høyst tre ganger på 24 timer og høyst én gang per feil og enhet i samme tidsrom. Hvis levering er uavklart, holder PG igjen nye automatiske forsøk. Velg **Meld en feil** separat hvis du ønsker svar fra support.

Ved oppdatering kan du kontrollere appversjonen i Homey. Unngå avinstallering som første feilsøkingstiltak fordi det kan slette appdata.
:::
