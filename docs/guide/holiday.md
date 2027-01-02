# Bruk tilstedeværelse, Ferie og forvarming

<div class="pg-short">

1. [Velg hvem som teller ved tilstedeværelse.](#velg-hvem-som-teller)
2. [Aktiver Ferie manuelt eller automatisk.](#start-og-avslutt-ferie)
3. [Planlegg varme og varmtvann til hjemkomst.](#planlegg-hjemkomst)

<ExampleShot name="guide-return-no" size="772x316" alt="Planlagt hjemkomst 10. januar 2027 kl. 17.00 i Homeys tidssone." />

</div>

La Homey velge temperaturprofil når noen kommer hjem, drar eller sovner. Skal du på tur, kan du planlegge oppvarming av rom og varmtvann før hjemkomst. Både manuell og automatisk **Ferie** fungerer uten ukeplan.

## Velg hvem som teller

1. Åpne **Mer → Tilstedeværelse og pushvarsler**.
2. Slå på **Bruk valgte Homey-brukere** og merk personene som skal telle.
3. Sjekk **Hjem → Aktiv modus** når statusen i Homey endres.

**Hjem** gjelder når minst én valgt person er hjemme og våken. **Natt** gjelder når alle de valgte som er hjemme, sover. **Borte** krever at alle valgte er bekreftet borte.

En [felles ukeplan](./heating.md) kan likevel bytte profil mens huset er tomt. Byttet varer til neste planlagte tidspunkt eller til Homey registrerer en endring i tilstedeværelse eller søvn. **Ferie** har forrang.

## Start og avslutt Ferie

- **Automatisk.** Slå på **Automatisk Ferie-modus** på samme side og angi **Borte før Ferie (t)**. Bare bekreftet fravær teller. Ferie avsluttes når Homey registrerer at en valgt person er hjemme.
- **Manuelt.** Med tilstedeværelse på og automatisk Ferie av velger du **Aktiver Ferie** på **Hjem**. Velg **Avslutt Ferie** selv når du kommer tilbake. Er tilstedeværelse av, kan du velge **Ferie** og senere **Hjem** under **Aktiv modus**.

## Planlegg hjemkomst

1. Åpne **Varme → Forvarming**. Sett **Planlagt hjemkomst** til datoen og klokkeslettet du venter å være hjemme, i Homeys tidssone.
2. Slå på **Smart forvarming av rom**. Åpne **Rom og tidsvalg**, velg termostater og angi hvor tidlig oppvarmingen kan starte. **Reservetid (min)** brukes når Power Guard mangler ferske data om hvor fort rommet blir varmt.
3. Velg **Forvarm varmtvann** separat. [Høiax må styres av Power Guard](./hot-water.md). Med **Velg rimelige timer** kan oppvarmingen starte tidligere. Mangler priser, brukes tiden som grunnlag.
4. Trykk **Lagre forvarming**. Under Ferie kan du også endre tidspunktet via **Hjem → Aktiv modus → Planlagt hjemkomst → Lagre hjemkomst**.

Se etter **Start**, **Anslått ferdig** og **Klar til** for valgte rom. Andre rom får **Hjem** som temperaturmål ved planlagt hjemkomst. Velg ny hjemkomst for hver tur. Eldre lagrede starttider beholder betydningen sin til du endrer dem.

## Hvis varmen uteblir

- Mangler en termostat i **Rom og tidsvalg**? Sjekk [Styrte enheter](./devices.md) og **Prisstyring** på termostaten under **Varme → Temperaturer**. Varmepumper vises ikke i romlisten.
- **Forvarm før profilbytte** vises bare med aktiv felles ukeplan. Slå på valget under **Varme → Forvarming** for å starte før neste høyere settpunkt i planen.
- Sjekk temperaturhold og **Mer → Styringsoversikt**. For lite ledig effekt kan forsinke oppvarmingen.
