# Hvorfor lader ikke bilen?

<div class="pg-links">

[Søk etter varselet fra laderen](./messages.md#charging)

</div>

<div class="pg-short">

1. [Les ventemeldingen på Hjem.](#hva-betyr-ventemeldingen)
2. [Sjekk fristen og bilens egen plan.](#sjekk-planen-og-tilkoblingen)
3. [Sammenlign tillatt og målt strøm.](#hvor-mye-strøm-trekker-bilen)

<ExampleShot name="detail-no" alt="Bilen venter på kapasitet. Den trenger 1 225 W mer for å starte." />

</div>

Åpne **Hjem** og les meldingen på kortet til riktig lader. Står det **Venter på planlagt ladestart**, sjekk klokkeslettet først. Bilen kan vente selv om prisstyringen er av.

## Sjekk planen og tilkoblingen

1. Åpne **Lader → Ladeplan**. Sjekk målet og **Ferdig innen**. Planer i timer eller kWh avsluttes når målet er nådd eller fristen er passert.
2. Åpne **Lader → Innstillinger** og se om **Prisstyring** er på. Da kan Power Guard vente på [rimeligere timer eller nye priser](./prices.md). Med prisstyring av teller en timeplan bakover fra fristen. Fire timer innen kl. 07.00 gir normalt start kl. 03.00.
3. Hvis du ser **Bekreft ladeplanen under Lader**, gå gjennom tidene og prisvalget. Trykk **Bekreft ladeplan** i **Ladeplan** for å tillate automatisk lading igjen.
4. Sjekk at bilen er tilkoblet og godkjent for lading. Kontroller bilens egen tidsplan, batterigrense og eventuell kortgodkjenning. Se etter en manuell pause i Homey eller en Flow.

## Hva betyr ventemeldingen?

- **Pauset – venter på ledig effekt**. Åpne **Mer → Styringsoversikt** og velg laderen. Sammenlign *Trenger* og *Ledig* når begge vises. [Effektgrensen](./power.md), varmtvann eller en annen bil kan begrense ladingen.
- **Midlertidig pause – venter på fersk bekreftelse fra laderen**. Vent på ny status. Hvis meldingen blir stående, sjekk om laderen er tilgjengelig i Homey og når den sist sendte måledata.
- **Pauset – laderens effektgrense**. Sjekk **Lader → Innstillinger → Begrens ladeeffekt**. En lav grense kan hindre start også med **Lad nå**.
- **Venter på soloverskudd** eller **Pauset – venter på Equalizer**. Se [solmålingene](./solar.md) eller [Easee Equalizer](./easee.md).
- **Avsluttet – bilen tar ikke strøm**. Sjekk om bilen selv har stoppet. Du kan prøve **Lad nå** på **Hjem** når bilen er klar. En bil som trekker 0 W, kan fortsatt ha behov for lading.

## Hvorfor starter ikke bilen når det er ledig effekt igjen?

Etter en tidlig ladepause må det være plass til hele startstrømmen i en sammenhengende periode, normalt fire minutter. Blir kapasiteten for liten igjen, starter ventetiden på nytt. Se **Mer → Power Guard-oppsett → Vern og regulering → Ladekapasitet → Stabil kapasitet før ny ladestart**. Sjekk også at [husmåleren](./meter.md) gir ferske verdier.

## Hvor mye strøm trekker bilen?

**PG tillater** er strømgrensen Power Guard har bedt om. **Målt** viser faktisk strøm i ampere. Viser kortet 12 A tillatt og 8 A målt, trekker bilen 8 A. En strek betyr at målingen mangler. **Ladergrense** er grensen laderen selv rapporterer.

Med [OCPP Bridge](./ocpp.md) kan du også se **Lader tilbyr** og **Sist målt**. Sjekk alderen før du tolker et tidligere tall. **Lademål nådd** gjelder batterimålet, mens **Ferdig ladet** kan komme fra laderens egen ferdigmelding.

## Hvis bilen fortsatt venter

Åpne **Mer → Hendelseslogg** og noter tidspunkt og melding. Se guiden for [Zaptec](./zaptec.md), [Futurehome](./futurehome.md) eller [lading via Flow](./charging.md#lading-via-flow). Trenger du mer hjelp, [send en privat støtterapport](./support.md).

## Hvor gammelt er anslaget? {#estimate}

Åpne **Ladedata** på riktig lader. Batteriprosenten kan være uendret selv om bilen er tilkoblet. Se når PG sist observerte en endring. Å lese samme verdi på nytt bekrefter ikke at bilen nettopp sendte en måling. [Se hvor ofte PG leser batteriprosenten](./charging.md#battery-updates).

PG trenger fem minutter med stabile målinger før ladefarten fra laderen oppdaterer anslaget. Anslaget beholdes gjennom pauser under samme tilkobling. Når flere biler deler effekt, kan ladefarten variere gjennom planen. Sjekk [grensene og ventetidene](./charging-panel.md#orders) hvis bilen fortsatt står stille.
