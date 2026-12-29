# KQL for bruksstatistikk

Spørringene kjøres i Logs på Application Insights-ressursen, med tabellene `pageViews` og `customEvents` og kolonnene `timestamp`, `name`, `user_Id`, `session_Id` og `customDimensions`.

## Feller i dataene

**Hvem som er med**
- Bare brukere som har godtatt statistikk-cookies, sender noe. Andeler og mønstre er nyttige, men totaltall er lavere enn virkeligheten.
- `user_Id` er en nettleser. Samme person på PC og mobil er to brukere.
- `session_Id` er et besøk, og avsluttes etter 30 minutter uten aktivitet.

**Tid**
- `timestamp` på en sidevisning er da visningen startet. Den sendes når brukeren forlater siden, så den siste visningen kan mangle, særlig på mobil.
- Tidene er UTC. Bruk `datetime_utc_to_local(timestamp, "Europe/Oslo")` for klokkeslett og ukedag.
- Datoen i git er ikke datoen i produksjon. Finn første registrering med KQL før du bruker en ny måling.
- Sammenlign perioder med like mange av hver ukedag, og se etter helligdager.

**Grupper**
- Aktørgruppene er verdiene frontend sender i `user.partyCountBucket`. Bruk dem som de er. De har lang tankestrek (`2–5`), så sorter på det første tallet.
- Feltet mangler til aktørene er lastet. Filtrer bort tomme verdier.
- Gruppene er svært ulike i størrelse. Vis andel av gruppens egne brukere eller besøk.

**Telling**
- Skill mellom andel brukere og andel hendelser. Noen få ivrige brukere kan stå for de fleste hendelsene.
- Teller og nevner må dekke samme periode. Startet hendelsen midt i perioden, skal begge starte der.
- Samme bruker kan være med i flere kategorier. Da kan ikke andelene summeres.
- Bytte til «Alle» finnes bare i innboksen (`inbox_toolbar`), ikke i toppmenyen (`header`). `sub_accounts` teller hvert kryss og holdes utenfor.
- `inbox.dialogCountBucket` gjelder første resultatside for aktøren og filtrene brukeren så sist. `100+` er høyeste verdi.

**Syntaks**
- `time` kan ikke være kolonnenavn. Bruk `klokke`.
- Kolonnenavn med mellomrom, prosenttegn eller æøå skrives `["Andel (%)"]`.
- Etter `leftouter` er manglende tall null: `coalesce(antall, long(0))`.

## Byggeklosser

### Når startet målingen?

```kusto
customEvents
| where timestamp > ago(90d) and name == "Inbox.Search.Submit"
| summarize Hendelser = count(), Brukere = dcount(user_Id) by Dag = startofday(datetime_utc_to_local(timestamp, "Europe/Oslo"))
| where Brukere >= 10
| order by Dag asc
```

Målingen er i produksjon fra dagen antallet stiger tydelig. Enkelttreff før det kan være testing. For et felt på sidevisninger: bytt til `pageViews` og filtrer på `isnotempty(tostring(customDimensions["feltet"]))`. Er den første dagen også den eldste i hele tabellen, kan målingen være eldre enn lagringstiden.

### Andel som bruker en funksjon, per aktørgruppe

```kusto
let fra = ago(14d);
let brukere = pageViews
| where timestamp > fra
| extend Gruppe = tostring(customDimensions["user.partyCountBucket"])
| where isnotempty(Gruppe) and isnotempty(user_Id)
| summarize arg_max(timestamp, Gruppe) by user_Id
| extend nr = tolong(extract(@"^\d+", 0, Gruppe))
| extend Gruppe = iff(nr > 10000, "Over 10000", Gruppe), nr = min_of(nr, long(10001))
| project user_Id, Gruppe, nr;
let brukte = customEvents
| where timestamp > fra and name == "Inbox.Search.Submit"
| summarize antall = count() by user_Id;
brukere
| join kind=leftouter brukte on user_Id
| extend antall = coalesce(antall, long(0))
| summarize Brukere = count(), ["Brukte den (%)"] = round(100.0 * countif(antall > 0) / count(), 1), Hendelser = sum(antall) by nr, Gruppe
| where Brukere >= 10
| order by nr asc
| project-away nr
```

`brukere` er grunnlaget for alle spørringer per gruppe. Hver bruker får gruppen fra sin siste sidevisning.

### Sammenlign med forrige periode

```kusto
let lengde = 14d;
let slutt = startofday(now());
let start = slutt - lengde;
let brukere = pageViews
| where timestamp >= start - lengde and timestamp < slutt
| extend Periode = iff(timestamp >= start, "Denne", "Forrige")
| summarize Brukere = dcount(user_Id) by Periode;
let brukte = customEvents
| where timestamp >= start - lengde and timestamp < slutt and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts"
| extend Periode = iff(timestamp >= start, "Denne", "Forrige")
| summarize BrukteDen = dcount(user_Id) by Periode;
brukere
| join kind=leftouter brukte on Periode
| extend BrukteDen = coalesce(BrukteDen, long(0))
| where BrukteDen >= 10
| project Periode, Brukere, BrukteDen, ["Andel (%)"] = round(100.0 * BrukteDen / Brukere, 1)
```

Gyldig bare når målingen dekker begge periodene.

### Ukedag og klokkeslett

```kusto
pageViews
| where timestamp > ago(14d) and isnotempty(session_Id)
| summarize start = min(timestamp), bruker = take_any(user_Id) by session_Id
| extend lokal = datetime_utc_to_local(start, "Europe/Oslo")
| summarize Besok = count(), Brukere = dcount(bruker) by Ukedag = toint(dayofweek(lokal) / 1d), klokke = hourofday(lokal)
| where Brukere >= 10
| order by Ukedag asc, klokke asc
```

`Ukedag` 0 er søndag.

### Hva gjør de etterpå?

```kusto
let fra = ago(14d);
let sok = customEvents
| where timestamp > fra and name == "Inbox.Search.Submit" and isnotempty(session_Id)
| project session_Id, sokt = timestamp, sokId = itemId;
let neste = union
    (pageViews | where timestamp > fra and name == "Dialog Details" | project session_Id, tid = timestamp, Handling = "Åpnet dialog"),
    (customEvents | where timestamp > fra and name == "Inbox.Search.Submit" | project session_Id, tid = timestamp, Handling = "Søkte på nytt"),
    (customEvents | where timestamp > fra and name == "Inbox.Filter.Change" | project session_Id, tid = timestamp, Handling = "Endret filter");
let forste = sok
| join kind=inner neste on session_Id
| where tid > sokt and tid <= sokt + 10m
| summarize arg_min(tid, Handling) by sokId
| project sokId, Handling;
sok
| join kind=leftouter forste on sokId
| extend Handling = iff(isempty(Handling), "Ingenting målt", Handling)
| summarize Sok = count(), Besok = dcount(session_Id) by Handling
| where Besok >= 10
| order by Sok desc
```

«Ingenting målt» betyr ikke at brukeren ga opp. Treffet kan ha vært synlig i listen.

### Skjerm

Bruk `toint(customDimensions["viewport.width"])`: under 768 er mobil, 768–1023 nettbrett, og 1024 og oppover PC. Det er vindusbredde, ikke enhetstype.
