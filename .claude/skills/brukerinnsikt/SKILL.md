---
name: brukerinnsikt
description: Brukerinnsikt fra bruksstatistikken i Arbeidsflate. Gjør et spørsmål om til KQL for Application Insights, og tolker resultatet utvikleren limer inn. Bruk når noen spør hvor mange som bruker en funksjon, hvordan brukere oppfører seg, hvem de er, eller om en endring har påvirket bruken. Gjelder ikke feilsøking, ytelse eller BFF-logger.
---

# Brukerinnsikt

Høsten 2026 begynte teamet å jobbe med datadrevet brukerinnsikt. Vi måler for å forstå hvem brukerne er, hvilke funksjoner de bruker og hvilke vaner de har, slik at vi kan prioritere ut fra faktisk bruk og ikke antakelser. Et godt svar hjelper teamet å ta et valg.

Arbeidet er en dialog: utvikleren spør, du gir KQL, utvikleren kjører den i Logs i Application Insights og limer inn resultatet, og du konkluderer. Utvikleren er den eneste med tilgang til dataene. Svar på norsk.

## 1. Avklar spørsmålet

Du er klar når du vet tre ting: hva som skal telles, hvem det gjelder, og hvilken periode. Mangler noe som endrer svaret, still ett til tre korte spørsmål med et forslag til hvert. Ellers går du rett videre.

Standardvalg: alle brukere, siste 14 dager.

## 2. Finn målingen

Koden er fasit for hva som måles. Slå opp hver gang:

- `packages/docs/src/content/docs/development/instrumentation-statistics.md`: felt, verdier og avgrensninger
- `packages/frontend/src/analytics/analyticsEvents.ts`: alle hendelser, også de som ikke er dokumentert
- `packages/frontend/src/analytics/analytics.ts`: sidenavn og felt på sidevisninger
- stedet der hendelsen sendes: hva som utløser den, og hva som ikke teller

Du er ferdig når du har sett hver hendelse, hvert felt og hver verdi i spørringen i koden.

**Måles det ikke?** Si det rett ut, og spør om du skal foreslå en omvei. En omvei er enten det nærmeste vi måler, med hva det ikke fanger opp, eller en ny måling med navn og felter som følger mønsteret i `analyticsEvents.ts`.

## 3. Skriv KQL

Les [kql.md](kql.md) først. Den har byggeklosser og feller i dataene.

Gi én spørring per spørsmål, klar til å limes inn. Skriv i en setning eller to hvem som telles, hvilken periode og hva kolonnene betyr. Be så om resultatet.

Alt som sendes tilbake, limes inn i en samtale. Derfor gjelder dette for alle spørringer:

- Resultatet er summert. `user_Id` og `session_Id` brukes bare til å telle og koble.
- Grupper med færre enn 10 brukere slås sammen med nabogruppen eller fjernes.
- `dialog.id`, `page.url`, `page.path`, `route.*` og `url` holdes utenfor resultatet. De kan inneholde søketekst, aktør og dialog-ID. Bruk `name` for side og `page.title` for søk og filtre.

Limer noen likevel inn ID-er, adresser eller søketekst, si fra og gjenta dem ikke.

## 4. Konkluder

Kontroller resultatet før du tolker det: Summerer andelene seg riktig? Er perioden så lang som du ba om? Er noen grupper for små til å si noe? Et svar som overrasker, bekrefter du med en spørring på et annet signal før du bygger en konklusjon på det.

Svar i denne rekkefølgen:

1. **Funnet** i én setning.
2. **Tallene** som viser det.
3. **Tolkning**, merket som tolkning. Vi måler hva folk gjør, ikke hvorfor, og kjenner verken yrke eller rolle.
4. **Forbehold** som kan endre konklusjonen. Utelat resten.

Ser du et hopp eller fall du ikke ventet, sjekk helligdager og utgivelser i perioden (`git log`, `CHANGELOG.md`). Spør så utvikleren om noe skjedde, for eksempel en stor utsendelse eller driftsavbrudd. Årsaken er ukjent til noen bekrefter den.

## 5. Spør om visning

Spør om svaret skal bli tekst, en graf eller en samlet side med flere grafer. Kan du ikke vise grafer i samtalen, lag en HTML-fil utenfor repoet. Foreslå gjerne det neste spørsmålet tallene reiser.

Repoet er offentlig. Resultater hører hjemme i samtalen eller på en privat side, ikke i filer i repoet. Trenger noen tall fra før, hentes de på nytt med KQL.
