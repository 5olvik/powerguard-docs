# Hold forbruket innenfor effektgrensen

<div class="pg-short">

1. [Kontroller effektgrensen i kW.](#velg-effektgrense)
2. [Sjekk hvor mye PG tillater nå.](#hvorfor-endrer-tillatt-effekt-seg)
3. [Se hva som holder enheten igjen.](#se-hvorfor-en-enhet-venter)

</div>

Power Guard bruker [husmåleren](./meter.md) til å avgjøre hvor mye strøm enhetene kan bruke samtidig. Kontroller at målingen oppdateres og at Power Guard kan [styre enhetene](./devices.md) du vil regulere.

**kW** viser effekten akkurat nå. **kWh** viser hvor mye energi du har brukt over tid. En lader som trekker 4 kW i 15 minutter, bruker 1 kWh. Du trenger begge tallene for å forstå hvorfor ladeeffekten kan endre seg i løpet av en time.

## Velg effektgrense

1. Åpne **Mer → Power Guard-oppsett → Effektstyring**.
2. Velg ønsket mål under **Effektgrense (kW)**. Valg over den bekreftede anleggsgrensen er utilgjengelige.
3. Se etter **Utnytt ledig timekapasitet** eller **Kvartersbudsjett** i oppsettet. Når budsjettet er på, viser **Hjem** både målet og **Tillatt effekt nå** for hele huset.
4. Åpne **Hjem → Effekttariff → Slik beregnes tallene**. Sammenlign **Valgt nettleiemål**, **Styringsbudsjett** og **Brukt i styringsgrunnlaget**.

## Hvorfor endrer tillatt effekt seg?

Med et mål på 10 kW og vanlig buffer er budsjettet eksempelvis **9,8 kWh per time** eller **2,45 kWh per kvarter**. Andre begrensninger kan redusere hva du får bruke.

- **60 minutter** – Etter lavt forbruk tidlig i timen kan Power Guard tillate mer enn målet en stund. Etter høyt forbruk kan tillatt effekt bli lavere.
- **15 minutter** – Budsjettet gjelder ett kvarter. Lavt forbruk gir ingen ekstra effekt over den faste grensen.

Med nok ubrukt kapasitet i et timebudsjett og bekreftet målegrunnlag og anlegg kan et mål på 10 kW for eksempel tillate opptil 16 kW. Anleggs- og fasegrenser gjelder fortsatt.

Perioden følger det bekreftede intervallet fra [priskilden](./prices.md). Et planlagt bytte trer i kraft ved neste timeskifte. Ved målehull regner ikke Power Guard ukjent forbruk som spart energi.

## Se hvorfor en enhet venter

1. Åpne **Mer → Styringsoversikt** og velg **Aktiver styringsoversikt** hvis den er av.
2. Se på **Huset bruker** og **Margin etter varmereserve**. Åpne **Effektbudsjett og reserver** for å se hva Power Guard holder av.
3. Velg en enhet under **Venter**. Se etter **Hvorfor venter den?** og **Effektbehov og kapasitet**.

I [eksemplet fra styringsoversikten](./overview.md#capacity) står det **Lite kapasitet til lading**. Power Guard holder av effekt til berederen. Da mangler bilen 1 225 W for å starte, selv om berederen ennå ikke trekker hele den reserverte effekten.

## Sjekk kapasitetsleddet i nettleien

**Hjem → Effekttariff → Månedens TOP3** viser snittet av de tre høyeste døgnmaksene fra ulike dager. Hvert døgnmaks bygger på timen med høyest gjennomsnittlig effekt. Med færre enn tre dager ser du et foreløpig snitt. Kvartersbudsjett endrer ikke timehistorikken.

Med en støttet nettavtale kan du åpne **Mer → Priser og nettleie → Nettleie → Prisgrunnlag og kapasitet**. Se **Beregnet grunnlag** og **Gjeldende trinn**. Noen avtaler bruker månedens høyeste time alene. Beløpet er et anslag som du kan kontrollere mot nettselskapet.

## Hvis tallene ikke stemmer

Styringsbudsjettet og [historikken](./widgets.md#history) kan være oppdatert på ulike tidspunkt. Se etter delvise timer og gamle målinger. Ved vedvarende overskridelser, sjekk **Mer → Hendelseslogg** og [varsler for effektalarm og vern](./notifications.md).

## Vil du endre ventetider?

Se [Vern og regulering](./protection.md) for forskjellen mellom et varsel, en faktisk utkobling og venting før enheten kan starte igjen. [Ordforklaringer](./glossary.md) forklarer forskjellen på watt, ampere og kWh.
