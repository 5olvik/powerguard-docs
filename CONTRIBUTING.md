# Oppdater manualen

Skriv for en som står med telefonen og vil løse én oppgave. Bruk bokmål og engelsk, korte overskrifter og menynavnene fra riktig språkversjon i appen.

1. Lag en egen gren fra nyeste `main`. Kontroller utgaven i [Homey App Store](https://homey.app/no-no/app/no.powerguard/). Sammenlign forrige dokumenterte versjon med utgaven du skal beskrive. Gå gjennom menyer, vilkår for visning, Flow-kort, oppgaver og bilder.
2. Oppdater `version`, `checked` og `preview` i [release.mjs](docs/.vitepress/release.mjs). Bruk dato i formatet ÅÅÅÅ-MM-DD. La forhåndsvisning stå på til riktig versjon er bekreftet offentlig. Oppdater nyhetene i begge språk. Flytt relevante utgivelsesnotater til et historisk avsnitt når du bytter versjon.
3. Endre samme fil under `docs/guide/` og `docs/en/guide/`. Bruk små ASCII-bokstaver og bindestrek. Behold eksisterende adresser og anker-ID-er. Før opp nye kapitler i [chapters.mjs](docs/.vitepress/chapters.mjs) og begge utgaver av `manual.md`. Legg en direkte lenke til hvert nytt kapittel på [forsiden](docs/.vitepress/theme/StartPage.vue) på begge språk.
4. Start med målet og forutsetningene. Nummerer trinnene, beskriv resultatet og gi en utvei hvis noe mangler. Bruk relative Markdown-lenker som `[Ladehjelp](./charging-paused.md)`. I Vue bruker du `withBase()` på lokale bildestier og interne lenker. Del den publiserte HTML-adressen med lesere.
5. Bruk bare bilder klarert for offentlig visning. Gjennomgå hele bildet, bruk fiktive verdier, fjern metadata og oppgi alternativ tekst på begge språk. Legg bildene i `docs/public/images/`. Følg eksemplet med `ExampleShot` i `overview.md` for forstørrelse.
6. Kjør `npm ci`, `npm run docs:build`, `npm run docs:check` og `npm run docs:preview`. Prøv en smal mobil og en PC, begge tema, tastatur og forstørring. Søk på «lader ikke» og «charging paused». Bytt språk fra artikkelen, last den direkte lenken på nytt og prøv et kapittelanker. Kontroller butikk og privat support.
7. Les gjennom alle filer, diff og historikk før du deler grenen. Ta aldri med appkode, private adresser, nøkler, personopplysninger, logger eller kundesaker. Også pull requests og byggelogger er offentlige.
8. Opprett en pull request i dokumentasjonsprosjektet med kort beskrivelse av endringene og testene. Kontroller at byggejobben består og at publisering hoppes over. Etter sammenslåing, bekreft publisering og kontroller lenkene på det offentlige nettstedet uten innlogging.

Ved vedlikehold av arbeidsflyten skal handlingsversjonene sjekkes mot offisielle utgivelser og låses til full commit-ID. La bidrag bygge med lesetilgang. Behold publisering på `main` og kun for ferdig statisk innhold.
