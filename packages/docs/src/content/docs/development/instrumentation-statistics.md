---
title: "Instrumentation: usage statistics"
---
This page describes what the frontend sends to Application Insights for usage statistics: custom events, and properties added to page views. How Application Insights is set up, and when it runs, is described in [Observability and Instrumentation](../instrumentation/).

Nothing is sent unless the user has accepted statistics cookies, and nothing sent contains free text the user typed, identifiers, or names.

## Inbox search

`Inbox.Search.Submit` is sent when the user submits a search in the inbox. Only the shape of the search text is sent:

| Property | Value |
| --- | --- |
| `search.option` | `text_only` (first suggestion, which removes the active filters) or `text_with_filters` (second suggestion, only shown when filters are active) |
| `search.kind` | `text`, `number` or `mixed`, depending on whether the text has letters, digits or both |
| `search.wordCount` | `1`, `2` or `3+`. Only words with a letter or digit count, and each word in a quoted phrase counts |
| `search.activeFilters` | The active filter categories, for example `status,service`. Empty for `text_only`. The date range is covered by `updated` |

A search without any letters or digits, such as `---`, is not sent. The helpers are in `analytics/searchSubmit.ts`.

Share of searches per option and kind:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Inbox.Search.Submit"
| summarize searches = count() by option = tostring(customDimensions["search.option"]), kind = tostring(customDimensions["search.kind"])
| extend share = round(100.0 * searches / toscalar(customEvents | where timestamp > ago(30d) and name == "Inbox.Search.Submit" | count), 1)
```
