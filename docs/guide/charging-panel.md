# Ladepanel og ladegrenser

<div class="pg-short">

1. [Legg til et ladepanel i Homey.](#panel)
2. [Kontroller startstrøm og maksgrense.](#limits)
3. [Se hva som skjer etter en ladeordre.](#orders)

</div>

Vil du styre lading fra en flis i Homey? **Ladepanel** er en egen enhet som følger én av laderne du allerede har lagt til i Power Guard.

## Legg til et ladepanel {#panel}

1. Legg først til [laderen i Power Guard](./charging.md). Laderen må være aktiv og støtte dynamisk lading eller ladepause.
2. Legg til en enhet i Homey. Velg **Power Guard → Ladepanel**, og velg panelet med navnet på riktig lader.
3. Åpne flisen. Sjekk tilkoblingen og **Ladeeffekt** i watt. Velg gjerne Ladeeffekt som statusindikator. Fra Homey 13.5 markeres flisen ved bekreftet tilkobling.

**Lad nå** er hurtighandlingen. **Ferdig innen** har valg for hele timer og viser også en allerede lagret tid som 07.30. Bruk **Lader → Ladeplan** i PG for å velge frist på minuttet, kWh eller andre prosentmål.

- Med **Timer** velger du ladetid i trinn på en halv time.
- Med bekreftet batteristyring viser **Lad til** gjeldende mål og snarveier til 80, 90 og 100 %.
- **Ladet i** viser bekreftede minutter med lading. Feltet er tomt frem til første målte intervall. Pauser teller ikke. Etter omstart måler PG fra neste observasjon.

## Sjekk startstrøm og makseffekt {#limits}

På en direkte styrt [Easee](./easee.md) finner du **Startstrøm** og **Minimumsstrøm under lading** under **Lader → Innstillinger**. Begge er normalt 7 A. Du kan velge 6–12 A. Minimum kan ikke være høyere enn startstrømmen. Enkelte biler kan ha problemer med å starte på 6 A.

Ved start eller gjenopptakelse bruker PG valgt startstrøm før gradvis økning. En ny Easee-økt kan bruke denne strømmen for å bekrefte fasene før en automatisk plan- eller prispause. Det er ingen fast læringstid. En vanlig pause beholder bekreftede faser. Ny fysisk tilkobling kan kreve ny måling.

**Begrens ladeeffekt** er normalt av. For en lader med justerbar strøm, direkte eller via Flow, kan du velge 2–22 kW i trinn på 2 kW. Dette gjelder også **Lad nå**. Ved 400 V trefase og 6 A trenger bilen omtrent 4,2 kW. Da kan både 2 og 4 kW hindre start selv om huset har god plass. Husets og laderens øvrige grenser gjelder alltid.

## Ladeordre og bil {#orders}

Åpne **Mer → Power Guard-oppsett → Vern og regulering → Ladeordre og bil**. Sjekk hva PG venter på før du endrer tidene.

| Hva venter PG på? | Standard og betydning |
| --- | --- |
| Bekreftelse av en ladeordre | Normalt 300 sekunder. At laderen har mottatt en ordre er ikke bevis på strømtrekk. |
| Maks alder på ordren | Normalt 600 sekunder fra første forsøk, med ventetiden inkludert. Begge ordrefristene kan settes fra 60 til 600 sekunder for nye ordrer. |
| Måling etter nedregulering | Normalt aksepteres målinger opptil 60 sekunder gamle. |
| Gjenstart etter pause | Normalt 90 sekunder, justerbart fra 0 til 600 sekunder. |
| Nytt forsøk når bilen ikke trekker strøm | Normalt 30 minutter, justerbart fra 1 til 120 minutter. Tillat 1–5 forsøk. Første start teller, så standardvalget 1 gir ingen ny automatisk start i dette tilfellet. |

**Strømgrensebekreftelse** kan stå på Auto eller angis i sekunder. Ved OCPP-start, kontroll av uendret trekk etter en økning på 1 A og nedregulering av Futurehome Charge via OCPP Bridge venter PG minst 60 sekunder på den aktuelle bekreftelsen.

Utløpt ordre frigjør ikke alene reservert effekt. PG sjekker målingene. Les også om [tidlig pause og stabil kapasitet](./protection.md#charging) og [hvorfor bilen venter](./charging-paused.md).
