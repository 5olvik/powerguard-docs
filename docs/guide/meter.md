# Hvordan velger jeg hovedmåler og reservemåler?

<div class="pg-links">

[Husmålingen er gammel](#hvis-maledataene-er-gamle) · [Feilmeldinger](./messages.md#meter)

</div>

<div class="pg-short">

1. [Velg en fast hovedmåler.](#velg-hovedmaler)
2. [Velg eventuelt en reserve for samme hus.](#legg-til-en-reserve)
3. [Bekreft med Aktiver reserve.](#legg-til-en-reserve)

<ExampleShot name="guide-meter-no" size="796x722" alt="Hovedmåler Tibber Pulse, reservemåler Equalizer og knappen Aktiver reserve." marks="19,37,71" />

</div>

Power Guard trenger en måling av hele boligens forbruk for å vite hvor mye effekt som er ledig. Finn måleren i Homey og sjekk at den viser effekt i watt. Måleren til én lader eller bereder dekker bare en del av forbruket.

## Velg hovedmåler

1. Åpne **Mer → Power Guard-oppsett → Strømmåler**.
2. Velg måleren under **Hovedmåler**. **Auto-detekter** finner én måler automatisk. Velg måleren ved navn hvis du vil bruke en bestemt måler eller legge til en reserve.
3. Vent på tilkoblingsmeldingen. Åpne **Hjem** og sammenlign **Effekt nå** med målingen i Homey. Følg med når forbruket endrer seg. Husk at 1 000 W er 1 kW.

Har du valgt en bestemt måler, venter Power Guard på den ved avbrudd med mindre du har aktivert en reserve. En [Flow](./flows.md) med **Rapporter aktuelt strømforbruk** kan levere husets wattmåling når ingen måler er valgt eller funnet. En slik Flow overtar ikke for en fast valgt måler.

## Legg til en reserve

1. Velg en annen måler under **Reservemåler**. Er feltet grått, velg først en hovedmåler som støtter denne funksjonen.
2. Sjekk at begge måler hele boligen på samme måte, også når du [sender strøm ut på nettet](./solar.md). To lesere på samme HAN-port kan miste data samtidig.
3. Trykk **Aktiver reserve**. Under **Aktiv måler** ser du hvilken måler Power Guard bruker og status for begge.

Velg **Ingen** for å fjerne reserven. Bytter du hovedmåler, må du velge reserven på nytt.

## Når bytter Power Guard måler?

Når hovedmåleren slutter å rapportere eller en fastlåst måling er bekreftet, kan en fungerende reserve ta over. **Hjem** viser **Reservemåleren er i bruk**. Trykk på meldingen for å åpne oppsettet.

Mens reserven fungerer, må hovedmåleren vise samsvarende målinger i minst fem minutter, med minst tre nye observasjoner, før den overtar igjen. Se begge byttene under **Mer → Hendelseslogg**.

Et bytte alene utløser ikke push. Med to målere kan [Effektalarm og vern](./notifications.md) varsle når begge har manglet brukbare wattmålinger i 60 sekunder.

## Hvis måledataene er gamle

- **Sist målt effekt** på Hjem kan være en tidligere verdi. Sjekk målerens tilkobling, tidspunktet for siste oppdatering og målerappen i Homey.
- **Husmålingen kan ha låst seg** betyr at husmålingen står stille mens andre enheter melder endret forbruk. Power Guard ser etter nye målinger før den avgjør om måleren har låst seg.
- **Målerne viser ulikt forbruk** betyr at Power Guard holder igjen effektøkninger. Sjekk begge målerne og at de dekker samme forbruk.
- **Manglende eller usikre fasemålinger** kan vises selv med ferske watt. Med fasevern må den aktive måleren også levere gyldige fasemålinger.

Se **Mer → Power Guard-oppsett → Vern og regulering → Husmåling** for målingens alder og grensene som gjelder. Standardgrensene er 60 sekunder for watt og 250 sekunder for strøm per fase. Nye starter kan vente allerede når målingene er for gamle. **Vernetid ved måleravbrudd** angir når Power Guard kan redusere forbruket ved bortfall, normalt etter 300 sekunder.

### Easee Equalizer

En uendret wattverdi kan fortsatt være gyldig i opptil 15 minutter etter siste bekreftede kontakt med Equalizer, både som hovedmåler og reserve. Nye målinger av for eksempel strøm på en fase kan bekrefte kontakt. Gjentatte avlesninger med samme tidsstempel forlenger ikke tiden.

Se [Easee og Equalizer](./easee.md) hvis bilen venter, eller [feilsøking](./troubleshooting.md) hvis målingene fortsatt mangler.
