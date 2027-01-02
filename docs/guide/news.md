# Nyheter i Power Guard

<ReleaseNote history />

## Dette bør du sjekke etter oppdateringen

1. **Lading** – Åpne [ladeplanen](./charging.md). Har du brukt gamle tidsvinduer, sjekk frist, varighet og prisstyring. Bekreft planen hvis PG ber om det. OCPP og Futurehome har fått bedre håndtering av pauser, bekreftelser og automatisk gjenstart.
2. **Varme og varmtvann** – [Styringsoversikt](./overview.md) viser hvordan PG fordeler effekt når bilen ikke trenger alt den får tilbud om. Termostater får bedre oppfølging når begrensningen opphører. Du finner [forvarming](./holiday.md) under Varme.
3. **Måler og priser** – Du kan velge [reservemåler](./meter.md). Kontroller [strømavtale og nettleie](./prices.md) etter årsskiftet.
4. **Poeng** – Se [PG Smart Score](./smart-score.md) på Hjem. Her kan du også melde på husstanden til PG Smart League.

Innstillingen for tips på Hjem følger Homey på tvers av enhetene. Fra Hjem kan du også åpne [NorthGuard Support](./support.md). Ved direkte innsending får du et saksnummer og kan svare på e-post.

## Nye eksempler i manualen

Se hvilke kort du skal velge i åtte Flows for [batteriprosent](./flows.md#battery-report), [termostat](./flows.md#styr-en-termostat-med-to-flows), [åpne vinduer](./heating.md#window) og [reservasjon av effekt](./flows.md#reserve). Trykk på eksempelet for å forstørre det.

## Forhåndsvisning · 1.4.27

Ladeplanen forklarer nå [når batteriprosenten oppdateres](./charging.md#battery-updates) med bilen som batterikilde og med **Batteri via Flow**.

[Én Flow per bil](./flows.md#battery) kan be bilappen om fersk batteriprosent ved tilkobling, ved ladestart og under lading. [Bytter du lader](./flows.md#battery-move), endrer du bare **Batterikilde** i ladeplanene. Der finner du også lenken til oppskriften.

## Tidligere utgave · 1.3.27

Denne utgaven gjorde ladepauser tydeligere i appen og widgeten. Den viste også tydeligere hvor gammel en temperaturmåling var og forbedret hvordan PG bekreftet at en bereder hadde startet.
