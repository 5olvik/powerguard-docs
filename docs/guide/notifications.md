# Velg hvem som får varsler

[Slå opp et varsel](./messages.md) · [Slik oppretter du en API-nøkkel](#api-key)

Du kan få et pushvarsel på telefonen hvis bilen står i fare for å bli ferdig for sent, mens en annen i huset bare får effektalarmer. Push er av fra start. Du velger mottakere uavhengig av hvem som styrer [tilstedeværelse og Ferie](./holiday.md).

<div class="pg-short">

1. [Velg mottakere og type pushvarsel.](#velg-pushvarsler-per-person)
2. [Sjekk tilgang og API-nøkkel.](#api-key)
3. [Test på én telefon.](#hvis-telefonen-fortsatt-er-stille)

</div>

## Velg pushvarsler per person

1. Åpne **Mer → Tilstedeværelse og pushvarsler → Pushvarsler**.
2. Trykk på en Homey-bruker under **Mottakere**. Velg **Av**, **Vanlig push** eller **Kritisk push** for hver hendelse.
3. Gjenta for hver person. Trykk **Lagre pushvalg** når du er ferdig. **Slå av alle** gjelder personen du har valgt.
4. Under **Tilgang og test**, trykk **Kontroller tilgang**. Sjekk navnet ved **Test kun til** og velg **Test vanlig**. Testen går bare til den valgte, lagrede mottakeren.

**Godtatt av Homey** betyr at Homey har tatt imot varselet. Sjekk på telefonen at det kom frem. **Test kritisk** kan gi lyd i stillemodus. Sjekk **Mer → Tillatelser** i Homey før du tester.

## Hvilket varsel trenger du?

- **Effektalarm og vern** gir ett varsel per hendelse, for eksempel ved vedvarende overbelastning eller svikt i målingene. En vanlig reduksjon av effekten utløser ingen slik alarm.
- **Feil i styringen** kan blant annet varsle om at Power Guard stadig må korrigere samme varmeinnstilling.
- **Bil kobles til** og **Fare for forsinket lading** kan slås på hver for seg.
- **Ferie uten planlagt forvarming** kan gi én påminnelse per automatisk ferieperiode. Her kan du velge **Av** eller **Vanlig push**.

## Slå meldinger på Homey-tidslinjen av eller på

Gå til **Mer → Power Guard-oppsett → Funksjoner** og endre **Tidslinjevarsler**. Dette påvirker verken direkte push, [Flows](./flows.md), hendelsesloggen eller effektvernet.

## Hvis Power Guard mangler tilgang {#api-key}

Prøv først **Kontroller tilgang** under pushvarslene. Har du allerede lagret en nøkkel, velger du **Mer → Power Guard-oppsett → Felles Homey API-nøkkel → Kontroller lagret nøkkel**. Hvis Power Guard fortsatt mangler **Flows**-tilgang, kan du opprette en nøkkel.

<ExampleShot name="guide-key-no" size="796x1094" alt="Felles Homey API-nøkkel med Åpne my.homey.app, tomt nøkkelfelt og Kontroller og lagre." marks="63,78,89" />

1. Velg **Åpne my.homey.app** i nøkkelinnstillingene og velg riktig Homey.
2. Gå til **Innstillinger → API-nøkler → Ny API-nøkkel**. Kall nøkkelen **Power Guard**, velg **Flows** for push og trykk **Opprett**. Gi bare tilganger du trenger.
3. Kopier nøkkelen før du lukker vinduet. Homey viser den bare én gang. Lim den inn i **Ny Homey API-nøkkel** i Power Guard og trykk **Kontroller og lagre**. Hold nøkkelen utenfor bilder og støtterapporter.
4. Gå tilbake til **Tilgang og test** og prøv **Test vanlig**.

[Se også Homeys veiledning om API-nøkler](https://support.homey.app/hc/en-us/articles/8178797067292-Create-and-use-API-Keys-on-Homey-Pro).

**Flows** kan også brukes til [Futurehome](./futurehome.md), [OCPP Bridge](./ocpp.md) og programbytte for [Høiax](./hot-water.md). [Zaptec](./zaptec.md) krever andre rettigheter.

Påminnelsen på **Hjem** kan vises selv uten pushmottakere. Velger du **Skjul**, forsvinner påminnelsen for alle på denne Homeyen. Du kan slå den på igjen i nøkkelinnstillingene.

## Hvis telefonen fortsatt er stille

Sjekk at minst én hendelse er slått på og lagret for riktig person. Velg **Oppdater** hvis mottakeren mangler. Sjekk deretter **Mer → Hendelseslogg** for tidspunkt og årsak. Power Guard må være i gang for å kunne registrere og varsle om en hendelse. [Få hjelp med varsler](./support.md).
