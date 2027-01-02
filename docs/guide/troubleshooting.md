<script setup>
import FindCause from '../.vitepress/theme/FindCause.vue'
</script>

# Feilsøking

## Finn årsaken steg for steg {#guide}

Fått et varsel? [Søk etter meldingen fra PG](./messages.md). Du kan også velge problemet nedenfor.

<FindCause />

Veiviseren bruker bare svarene dine og har ingen forbindelse til Homey.

## Sjekk hendelsesloggen

Start med **Mer → Styringsoversikt**. Trykk på enheten og les hva den venter på. Sjekk deretter tidspunktet i **Mer → Hendelseslogg**. Velg symptomet under.

## Bilen står på pause

1. Åpne **Lader → Ladeplan** og sjekk mål, frist og eventuell beskjed om å bekrefte planen. Prisstyring av gir ikke nødvendigvis start med én gang.
2. Sammenlign strømgrensen med målt strøm. Ved 0 A fra PG, se etter pause eller manglende kapasitet. Ved strømtilbud uten forbruk, sjekk bilens egen grense, kabelstatus og eventuell godkjenning i laderappen.

Følg [Hvorfor lader ikke bilen?](./charging-paused.md) for å skille venting fra manglende bekreftelse.

## Enheten er utilgjengelig

1. Åpne samme enhet i Homey. Sjekk om leverandørens app viser en ny status. Er enheten utilgjengelig også der, må kontakten med enheten gjenopprettes først.
2. Finn enheten under **Enheter** i PG. Kontroller valgt styring og eventuell melding om [manglende tilgang](./notifications.md#api-key). Er enheten byttet ut, sjekk at [riktig enhet er valgt](./devices.md).

## Husmålingen er gammel eller ukjent

1. Under **Mer → Power Guard-oppsett** kontrollerer du at måleren dekker hele boligen. Se etter oppdatert wattverdi og eventuelle fasestrømmer i Homey.
2. Har du en reservemåler, sjekk i hendelsesloggen hvilken måler som er i bruk. Ved store avvik eller manglende målinger kan PG holde igjen nye starter. Se [HAN, Equalizer og reservemåler](./meter.md).

## Det blir ikke varmt

1. Sjekk aktiv profil, romtemperatur og valgt temperatur under **Varme**. Se etter Ferie, tilstedeværelse, overstyring eller en egen romplan. Kontroller [hva som bestemmer temperaturen](./heating.md).
2. Se i [Styringsoversikt](./overview.md) om PG holder igjen oppvarming. For en [varmtvannsbereder](./hot-water.md) må du også sjekke hvem som styrer den, eventuell prispause og valgt temperaturføler.

## Mangler priser eller poeng?

Sjekk [priskilde og nettleie](./prices.md) hvis prisgrafen er tom. Hvis ladingen virker, men poengene mangler, sjekk [PG Smart Score og PG Smart League](./smart-score.md). Påmeldte får plass etter tre ulike ladedøgn.

## Trenger du hjelp?

Noter tidspunkt, enhet, hva du ventet og hva du så. [Send en privat sak til support](./support.md) fra appen. Del aldri nøkler eller logger offentlig.

## Har du byttet enhet eller endret navn?

Når Homey bekrefter sletting, kan PG avslutte gamle styringsoppgaver og frigjøre reservasjonene deres. Historikken beholdes. Et navnebytte eller et kort avbrudd regnes ikke som sletting. Kontroller eventuelle filtre på ladernavn i egne Flows.
