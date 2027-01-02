# En dag med Power Guard

<div class="pg-short">

1. [Se hvordan badet blir varmt.](#morning)
2. [Følg fordelingen av ledig effekt.](#evening)
3. [Planlegg neste morgens lading.](#night)

</div>

En mandag skal badet være varmt fra morgenen, bilen skal lades og familien trenger varmtvann til kvelden. Slik kan du følge med i Power Guard. Bildene viser eksempler fra appen med fiktive målinger og priser.

## 06.00 · Morgen på badet {#morning}

I **Varme → Varmeplan** bytter huset til **Hjem** klokka seks. Klokka åtte går det over til **Borte**, og klokka fire på ettermiddagen kommer **Hjem** tilbake. **Natt** begynner klokka elleve.

<ExampleShot shot="heating" />

Tidspunktet angir når profilen byttes. Vil du at badet skal være varmt allerede klokka seks, kan du [forvarme før profilbyttet](./holiday.md). Du kan også [kopiere mandagsplanen](./heating.md) til resten av arbeidsuka.

## 17.00 · Hva koster strømmen i kveld? {#prices}

Åpne prisgrafen på **Hjem** og trykk på en søyle. Her koster strømmen 105 øre/kWh nå. Det neste billige intervallet begynner klokka 23. Mellom klokka tre og fire i natt er prisen 28 øre/kWh.

<ExampleShot shot="prices" />

Du trenger ikke velge klokkeslett for hver ladeøkt. Med [prisstyring](./prices.md) kan PG velge rimelige timer som passer med ladebehovet og fristen. En bil som trenger mange timer, kan måtte starte før de grønne søylene.

## 18.24 · Gulvvarme, varmtvann og bil deler effekten {#evening}

I [widgeten Styrte enheter](./widgets.md) ser du at huset bruker 9 500 W og grensen nå er 9 800 W. Bilen lader med 6 800 W. For å begrense forbruket har PG senket gulvvarmen fra 26 til 24 °C og panelovnen fra 23 til 21,5 °C.

<ExampleShot shot="devices" />

Ved berederen står det **Tillatt av PG**. Det betyr at berederen får lov til å varme. I **Husoversikt** ser du også at den faktisk bruker 1,50 kW i dette eksemplet.

<ExampleShot shot="house" />

Hvis berederen nettopp har fått beskjed om å starte, kan PG ha satt av plass til den før effekten synes i målingen. [Prøv regneeksemplet om reservasjoner](./decisions.md#example).

## 23.00 · Klar for morgendagen {#night}

Før du legger deg, åpne **Lader → Ladeplan**. Her er målet 80 % innen klokka sju. Batterikilden gir PG nåværende batteriprosent. Tallet 75 kWh er størrelsen på batteriet.

<ExampleShot shot="charging" />

Sjekk at bilens egen grense tillater målet. Ladeplanen avhenger også av tiden og effekten som er tilgjengelig. Uten batterikilde kan du [velge timer eller kWh](./charging.md).

Neste morgen kan du se hvor mye strøm bilen brukte i [Energioversikt](./widgets.md#history). På **Hjem** ser du også [PG Smart Score](./smart-score.md) hvis du har en norsk prisprofil.
