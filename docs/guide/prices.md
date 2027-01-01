# Sett opp strømpris og nettleie

Power Guard bruker samme priskilde for lading, varme og varmtvann. Ha strømavtalen og nettavtalen foran deg. Da kan du sjekke hvilke påslag og avgifter prisen allerede inneholder.

## Velg priskilde

1. Gå til **Mer → Priser og nettleie → Priskilde**.
2. Velg kilden som har strømavtalen din.
   - **Homey Energy** – Sjekk **Energi → Innstillinger → Strøm → Importpris** i Homey-appen på telefonen. Ved dynamisk pris sjekker du prisområde og prisformel. Ved fastpris kontrollerer du beløpet per kWh.
   - **Power by the Hour** – Du trenger en prisenhet i denne appen på samme Homey. Trykk **Finn prisenheter** i Power Guard. Velg **Prisenhet** og bekreft **Valuta** hvis du blir spurt.
3. Trykk **Lagre priskilde** hvis du endret valget. Se etter riktig avtale og pris. Vises **Bruk gjeldende Homey-avtale**, kontroller avtalen før du bekrefter.

Spotprisen er markedsprisen i prisområdet ditt. Prisen Power Guard bruker til styring kan også inneholde leverandørpåslag, avgifter og nettleie. Selv med fast strømpris kan totalprisen variere mellom dag og natt.

## Legg til nettleie én gang

Under **Mer → Priser og nettleie → Nettleie** velger du **Nettleiegrunnlag**.

- **Automatisk fra nettavtalen** – Velg **Nettselskap**, **Nettavtale** og **Avgiftsgrunnlag**. Hvis nye avgiftssatser mangler ved årsskiftet, merker Power Guard nettleien som et anslag.
- **Manuelle satser** – Legg inn den variable nettleien per kWh med avgifter og eventuell mva. Hold strømprisen og [kapasitetsleddet](./power.md) utenfor.
- **Deaktivert** – Bruk dette hvis priskilden allerede har lagt til nettleien.

Bekreft opplysningene hvis du blir bedt om det, og trykk **Lagre**. Åpne **Hjem → Strømpris → Prisgrunnlag og detaljer** for å sjekke hva som inngår.

## Bruk Norgespris

Har du allerede Norgespris, kan du bruke veiviseren. Den endrer oppsettet i Power Guard. Påmelding til strømavtalen skjer utenfor appen.

1. Sjekk **Importpris → Fastpris** i Homey Energy. Åpne **Mer → Priser og nettleie → Sett opp for Norgespris** i Power Guard.
2. Bekreft at avtalen er aktiv. Velg avgiftsgrunnlag, fyll inn eventuelt påslag og sammenlign **Forventet fastpris** med **Avlest fra Homey Energy**.
3. Trykk **Neste**. Bekreft nettleien og velg eventuelt hvilke ladere som skal få prisstyrt ladeplan. Kontroller mål og frist før du trykker **Bruk oppsett**.

## Les grafen og velg prisprofil

Trykk på en søyle under **Hjem → Strømpris** for å se pris og tidspunkt. **Billig** (grønn), **Normal** (blå) og **Dyr** (oransje) er relative til prisene i det lokale døgnet. En grønn søyle er ingen garanti for at bilen kan starte.

Åpne **Avanserte prisregler** under **Mer → Priser og nettleie**. **Prisnivåer og farger** gjelder grafen, widgeten og Flow. Velg **Komfort**, **Balansert** eller **Maksimal sparing** for varme, hver bereder og lading. Valgene lagres automatisk.

Alle prisstyrte ladere deler prisprofil, men du slår på prisstyring per enhet. **Maksimal sparing** velger de billigste tilgjengelige timene. **Balansert** kan velge å lade nå til 83 øre/kWh hvis det bare er 3 øre/kWh å spare på å vente.

<ExampleShot shot="prices" />

## Hvis prisdata mangler

Trykk **Oppdater** under **Hjem → Strømpris**. Sjekk priskilden hvis varselet blir stående. Power Guard kan fortsatt bruke lagrede priser som er gyldige. **Ukjent** prisnivå kan bety at deler av døgnet mangler. [Lading](./charging-paused.md) kan planlegges fra kjente perioder, men kan måtte vente. [Varme](./heating.md) bruker grunnsettpunktet når prisjusteringen mangler.
