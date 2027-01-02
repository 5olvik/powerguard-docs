# Kom i gang med Power Guard

<div class="pg-links">

[Har du PG fra før og trenger hjelp?](./troubleshooting.md#guide)

</div>

<div class="pg-short">

1. [Installer PG og åpne innstillingene.](#installer-og-apne-veiviseren)
2. [Velg husmåler, avtale og enheter.](#ga-gjennom-de-fire-trinnene)
3. [Sjekk at tallene på Hjem endrer seg.](#sjekk-at-det-virker)

<ExampleShot shot="house" />

</div>

Med en husmåler og én styrbar enhet kan du se hvordan Power Guard (PG) fordeler effekten hjemme. Legg først til måleren og utstyret i Homey med appene fra leverandørene.

Usikker på om det passer hjemme hos deg? Sjekk [støttet utstyr](./equipment.md) og se [en dag med Power Guard](./a-day.md).

## Installer og åpne veiviseren

<ReleaseNote install />

1. Åpne Homey App Store fra lenken over. Velg riktig Homey og installer **Power Guard**.
2. Åpne Power Guard under **Apper** i Homey og gå til appens innstillinger. Velg **Kom i gang** når oppstartsveiviseren vises.
3. Har du vært her før? Velg **Mer → Power Guard-oppsett → Gå gjennom oppsettet på nytt**. Veiviseren fyller inn lagrede valg. **Senere** lar deg fortsette med utkastet når det passer.

## Gå gjennom de fire trinnene

1. **Boligen** – Velg [måleren for hele huset](./meter.md). Sjekk watt og når målingen kom. Bekreft strømnett og hovedsikring ut fra dokumenterte opplysninger for boligen. Velg [ønsket effektgrense](./power.md). Bruk **Avklar senere** hvis du er usikker.
2. **Strømavtalen** – Velg **Spotpris**, **Norgespris** eller **Annen fastpris** i tråd med avtalen din. Kontroller [priser og nettleie](./prices.md) før du slår på prisstyring.
3. **Utstyret** – Kryss av for [enhetene](./devices.md) PG får styre. Kontroller behov og frist for hver bil. Oppgi berederens merkeeffekt hvis du blir spurt. Du kan lage en [varmeplan](./heating.md) senere.
4. **Oversikten** – Åpne punktene som mangler opplysninger. Velg **Lagre og ta i bruk** og vent på **Oppsettet er lagret**. **Behold utkast** tar ingen nye valg i bruk.

## Sjekk at det virker

Åpne **Hjem**. Kontroller at forbruket vises og at det kommer nye målinger. Åpne [Styringsoversikt](./overview.md) og finn enheten du valgte. En enhet kan vente på kapasitet selv om oppsettet er riktig.

Mangler målingen, sjekk måleren i Homey og velg **Oppdater målingen** i veiviseren. Ber PG om tilgang til for eksempel OCPP Bridge, pushvarsler eller Høiax via myUplink, se [Felles Homey API-nøkkel](./notifications.md#api-key).
