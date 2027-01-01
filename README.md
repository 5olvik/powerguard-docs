# Power Guard for Homey

[Brukermanual på norsk](https://5olvik.github.io/powerguard-docs/) · [English user guide](https://5olvik.github.io/powerguard-docs/en/)

Her ligger den offentlige brukermanualen. Nettstedet bruker VitePress, lokalt søk og bilder fra dette prosjektet. Bygging krever ingen tilgang til Homey eller andre prosjekter.

**Trenger du hjelp med appen?** Bruk [privat support](https://5olvik.github.io/powerguard-docs/guide/support.html). Ikke legg kundesaker, konfigurasjon eller logger på GitHub.

## Kjør lokalt

Bruk Node.js 24 og npm. Kjør fra roten av dette prosjektet.

```sh
npm ci
npm run docs:dev
```

Følg adressen i terminalen, inkludert `/powerguard-docs/`. Avslutt med Ctrl+C. Kontroller produksjonsbygget før publisering.

```sh
npm run docs:build
npm run docs:check
npm run docs:preview
```

Kontrollen leser ferdig HTML og sjekker språkpar, sidetitler, appbutikk, internlenker, ankere, prosjektsti og lokale ressurser. Kjør alltid bygg på nytt etter endringer.

## Oppdater innhold

Eksempelvis ligger ladehjelpen i [norsk artikkel](docs/guide/charging-paused.md) og [English article](docs/en/guide/charging-paused.md). I en melding til en bruker deler du [den publiserte artikkelen](https://5olvik.github.io/powerguard-docs/guide/charging-paused.html).

[Redigeringsveiledningen](CONTRIBUTING.md) forklarer oppdatering av versjon, oversettelser, bilder og kvalitetssjekk. Apputgivelser endrer ikke nettstedet automatisk.

## Publisering og retting

I GitHub Pages brukes GitHub Actions som kilde. Miljøet `github-pages` skal kun tillate grenen `main`. En pull request tester bygget. Etter sammenslåing bygger arbeidsflyten på nytt og publiserer kun `docs/.vitepress/dist/`. Det kreves ingen personlige nøkler eller eget domene.

Ved feil, lag en ny gren basert på oppdatert `main`. Bruk `git revert <commit>` på endringen som innførte feilen. For en merge-commit med main som første forelder, bruk `git revert -m 1 <commit>`. Bygg, kontroller og få rettingen inn via en ny pull request. Bekreft grønn Pages-jobb og åpne begge språkene i et privat vindu. Hvis en jobb feilet uten innholdsendring, kan du kjøre den på nytt fra Actions på `main`.

Ved navnebytte må prosjektstien i [release.mjs](docs/.vitepress/release.mjs), publiserte lenker i README og kontrollen av måladresser oppdateres samlet.
