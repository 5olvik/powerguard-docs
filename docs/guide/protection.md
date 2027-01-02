# Vern og regulering

<div class="pg-links">

[Hva betyr varselet?](./messages.md) · [Hvorfor venter enheten?](./overview.md)

</div>

<div class="pg-short">

1. [Les grensene for varsel og utkobling.](#power)
2. [Sjekk husmålingen og fasene.](#meter)
3. [Se når enheten kan starte igjen.](#restore)

</div>

Åpne **Mer → Power Guard-oppsett → Vern og regulering**. Hvis en enhet venter, start med **Mer → Styringsoversikt** og trykk på enheten. Se deretter hva som skjedde i **Mer → Hendelseslogg**. Ett vern kan fortsatt holde igjen enheten etter at et annet har sluppet.

## Husets effekt {#power}

<ExampleShot name="guide-protection-no" size="788x694" alt="Husets effekt viser 300 sekunder før varsel og 600 sekunder før full utkobling." marks="50,77" />

Power Guard regulerer forbruket med én gang det er behov. To ekstra tidsgrenser gjelder når målingene bekrefter at huset fortsetter å bruke for mye.

| Valg | Standard | Kan stilles til |
| --- | --- | --- |
| Varsel | 300 sekunder | 0–600 sekunder |
| Full utkobling | 600 sekunder | 0–3 600 sekunder |

Begge tidene starter ved samme bekreftede overskridelse. Begynner den kl. 17.00 og varer sammenhengende, kan du få varsel kl. 17.05 og full utkobling kl. 17.10. **0 slår av bare det valgte tiltaket** i disse to feltene. Velg mottakere under [Effektalarm og vern](./notifications.md).

Ved full utkobling prøver PG å stanse styrbare laster. Unntak, minste driftstid, trinnvis regulering og ladervern gjelder fortsatt. PG prøver igjen så lenge ferske målinger bekrefter overforbruk. Når forbruket er innenfor grensen, kan gradvis gjeninnkobling begynne. En uavklart måling, et målerbytte eller en omstart bryter tidsmålingen.

## Husmåling og fasevern {#meter}

- **Watt** gjelder hele huset. Standard maksimal alder er 60 sekunder.
- **Ampere** gjelder hver fase. Standard maksimal alder er 250 sekunder. Begge aldersgrensene kan stilles fra 5 til 600 sekunder.
- Ved gamle målinger kan nye starter og økninger vente med en gang. **Vernetid ved måleravbrudd** er en egen frist for reduksjon, normalt 300 sekunder. Se [Equalizer og reservemåler](./meter.md).
- Med fasevern på kan PG redusere forbruket når målt strøm overstiger 95 % av fasegrensen. Høy belastning på bare én fase starter ikke klokken for vedvarende overskridelse av husets wattgrense.

**HAN rapporterer ikke L2** er bare beregnet for bekreftet 230 V IT med tre ledere der måleren mangler L2. PG bruker L1 + L3 som et øvre anslag med det eldste av de to tidspunktene. En reell L2-måling har forrang. Anslaget kan begrense en start eller økning. Bare målt strøm kan utløse fasevernet.

::: details Ventetid med to målere
Har du to målere, kan et nytt livstegn fra hovedmåleren utsette byttet med inntil 60 sekunder ekstra ved standardinnstillingene når målerne er enige og forbruket er innenfor grensen. Effektøkninger venter i mellomtiden. Manglende fasedata i 60 sekunder kan gi et eget pushvarsel også når wattmålingen er i orden.
:::

## Når må ladingen ta pause? {#charging}

**Ladekapasitet** gir normalt 300 sekunder før ordinær kapasitetsstopp. PG kan ta en tidligere pause når laderen er på minimum eller bare kan pauses, og andre tiltak er brukt opp. PG må da ha minst tre nye målinger med vedvarende overskridelse i normalt 90 sekunder. Den ordinære fristen kan komme først.

Setter du **Tidlig ladepause** til 0, beholder du den ordinære fristen. Setter du den ordinære kapasitetsfristen til 0, slås også tidlig pause av. Husmåling, andre vern og kontrollen før oppstart gjelder fortsatt.

Etter en tidlig pause må hele startstrømmen få plass sammenhengende i normalt 240 sekunder. Mister PG målegrunnlaget eller plassen underveis, begynner tiden på nytt. Den vanlige gjenstartspausen løper samtidig. [Se hva laderen må bekrefte](./charging-panel.md#orders).

## Når slipper andre enheter til? {#restore}

Under **Gjeninnkobling** er minste ventetid i den vanlige køen 240 sekunder som standard. Du kan velge 60–600 sekunder. Med dynamisk vakt venter PG til begge fristene er passert. Først da vurderer PG målinger, ledig effekt og øvrige vern på nytt.

[Prøv å fordele ledig effekt](./decisions.md#example) eller [finn årsaken steg for steg](./troubleshooting.md#guide).
