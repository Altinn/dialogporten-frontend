---
title: "Instrumentation: usage statistics"
---
This page describes what the frontend sends to Application Insights for usage statistics: custom events, and properties added to page views. How Application Insights is set up, and when it runs, is described in [Observability and Instrumentation](../instrumentation/).

Nothing is sent unless the user has accepted statistics cookies, and nothing sent contains free text the user typed, identifiers, or names.

Not every event is described here yet. `ANALYTICS_EVENTS` in `packages/frontend/src/analytics/analyticsEvents.ts` lists all custom events.

## Party and dialog statistics

The frontend reports how many parties and dialogs users have, and how they switch party. Counts are always sent as buckets, never as exact numbers, and no party identifiers, names, organisation numbers or search text are sent.

### User context

Once the parties have loaded, the telemetry initializer adds these properties to every page view and custom event. Telemetry sent before that leaves them out. `useTelemetryUserContext`, called from `App`, keeps them up to date.

| Property | Counts |
| --- | --- |
| `user.partyCountBucket` | Every party the user can act for |
| `user.organizationCountBucket` | Organisations, including sub-units |
| `user.personCountBucket` | Persons, including the user and self-identified users |

The buckets are `0`, `1`, `2–5`, `6–20`, `21–100`, `101–1000` and `1001–10000`, then steps of 10,000 from `10001–20000` up to `90001–100000`, and finally `100000+`, which means more than 100,000. Each party is counted once by its URN. Deleted parties count whatever the "show deleted" setting is. A parent organisation the user can only reach the sub-units of does not count.

### Dialog count

The `Inbox` page view has `inbox.dialogCountBucket`: the number of dialogs on the first result page of the view the user had open when they left the page. The buckets are `0`, `1`, `2–5`, `6–20`, `21–99` and `100+`, where `100+` means a full page or more. There is no total count from Dialogporten, so a larger number cannot be told apart.

The property is left out while the list loads, when loading fails, and when a party, service or service owner limit stops the query. A page view ends when the user leaves the page, and switching party inside the inbox does not start a new one, so the count describes the last party and filters the user looked at. `page.title` says whether search or filters were on.

### Party switches

The `Party.Switch` event is sent when the user changes the selection in one of the account menus:

| Property | Value |
| --- | --- |
| `switch.source` | `header` (account selector in the global header), `inbox_toolbar` (account menu in the inbox toolbar) or `sub_accounts` (sub-unit menu in the inbox toolbar) |
| `switch.toType` | The selection the user ends up with: `person`, `organization`, `all_organizations` or `all_persons` |
| `switch.usedSearch` | `true` if the user typed a search in the menu while it was open. Not sent for `header`, because the account selector in altinn-components does not report searches |
| `switch.wasFavorite` | `header` only: whether the chosen party is one of the user's favourites |
| `viewport.width` | Window width at the time of the switch |

Picking the party or group that is already selected is not a switch, unless it clears a choice in the sub-unit menu. Every tick in the sub-unit menu is a switch, so report `sub_accounts` separately from the two account menus. Changes that come from the URL, such as links, saved searches, the back button or the party restored from the cookie, are not counted, and neither is paging in the account navigator.

Roles such as accountant or board chair are not available in the frontend. Segment users by behaviour (active days, working hours), device and party count instead. `user_Id` comes from the `ai_user` cookie, so it identifies a browser, not a person.

### Example queries

Users per device type and party count bucket, from the Logs blade in Application Insights:

```kusto
pageViews
| where timestamp > ago(30d) and isnotempty(customDimensions["user.partyCountBucket"])
| extend width = toint(customDimensions["viewport.width"])
| extend device = case(width < 768, "mobile", width < 1024, "tablet", "desktop")
| summarize users = dcount(user_Id) by device, partyCountBucket = tostring(customDimensions["user.partyCountBucket"])
```

Share of switches made in each account menu, and how often the user searched first:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts"
| summarize switches = count(), searched = countif(customDimensions["switch.usedSearch"] == "true") by source = tostring(customDimensions["switch.source"])
| extend share = round(100.0 * switches / toscalar(customEvents | where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts" | count), 1)
```

Party switches per active day, counting days without a switch:

```kusto
let activeDays = pageViews
| where timestamp > ago(30d)
| summarize by user_Id, day = startofday(timestamp);
let switchDays = customEvents
| where timestamp > ago(30d) and name == "Party.Switch" and customDimensions["switch.source"] != "sub_accounts"
| summarize switches = count() by user_Id, day = startofday(timestamp);
activeDays
| join kind=leftouter switchDays on user_Id, day
| summarize switchesPerActiveDay = avg(coalesce(switches, long(0))), daysWithSwitch = countif(switches > 0), activeDays = count()
```

## Activity log

The activity log opens in a modal that does not change the URL, so it has no page view of its own, and time spent in it counts towards the `Dialog Details` page view. Two events describe each visit instead. `useActivityLogTelemetry` (`components/ActivityLog/`) sends them. Neither carries the search text, `dialog.id` or any other identifier.

`Dialog.ActivityLog.Open` is sent when the log opens:

| Property | Value |
| --- | --- |
| `open.source` | `page_menu` (the menu on the dialog page) or `dialog_body` (the link in the dialog body) |
| `filter.available` | `true` if search and filters are shown: `dialogDetails.enableActivityLogFilter` is on and the log is not empty |
| `items.totalCount` | Number of entries in the log |
| `items.activityCount`, `items.transmissionCount`, `items.notificationCount`, `items.labelCount` | Number of entries of each kind |

`Dialog.ActivityLog.Close` summarises the visit. It repeats `open.source` and `filter.available`, so it can be analysed on its own:

| Property | Value |
| --- | --- |
| `duration.ms` | Milliseconds from opening to closing |
| `search.used` | `true` if the search field had text at some point |
| `search.noResults` | `true` if the log showed "no results" at some point. This includes a search the user was still typing |
| `filter.used` | `true` if the user narrowed the kind filter |
| `filter.kinds` | Every kind that was selected at some point, in log order, for example `transmission,notification`. Empty if the filter was not used |

The close event is sent when the modal closes, when the dialog page unmounts with the log open (the back button, a link), and on `pagehide` (closing the tab, reloading, leaving the app), followed by a flush. If the page comes back from the back/forward cache with the log still open, the rest of that visit is not counted.

The search and filter properties only mean something where `filter.available` is `true`. Filter on it until the feature flag is on for everyone.

Share of visits that used search or filters, and how long they lasted:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Dialog.ActivityLog.Close" and customDimensions["filter.available"] == "true"
| extend durationMs = tolong(customDimensions["duration.ms"])
| summarize visits = count(), users = dcount(user_Id),
    searched = countif(customDimensions["search.used"] == "true"),
    searchedWithoutResults = countif(customDimensions["search.noResults"] == "true"),
    filtered = countif(customDimensions["filter.used"] == "true"),
    medianSeconds = percentile(durationMs, 50) / 1000.0
    by source = tostring(customDimensions["open.source"])
```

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

## Inbox filters

`Inbox.Filter.Change` is sent when the user changes a filter in the inbox.

| Property | Value |
| --- | --- |
| `filter.category` | `org`, `status`, `systemLabel`, `isContentSeen`, `updated`, `service` or `dateRange` (a custom from and to date) |
| `filter.action` | `add` when a value is added, `remove` when one is removed, or `clear` when the user resets all filters, one event per active category |
| `filter.value` | The added or removed value. Only sent for `status`, `systemLabel`, `isContentSeen` and `updated`, never for service owners, services or dates |
| `filter.selectedCount` | Number of selected values in the category after the change |
| `filter.activeCategories` | All active categories after the change, for example `org,status` |
| `filter.source` | Where the change was made: `toolbar` (the filter bar) or `scope_shortcut` (the folder shortcuts above the search results) |
| `hasSearchText` | Whether a search of at least three characters is active |

Switching between the options in `updated`, for example from today to this week, is sent as `add` with the new option. The helpers are in `analytics/filterChange.ts`.

Most used filter categories and values:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Inbox.Filter.Change" and customDimensions["filter.action"] == "add"
| summarize changes = count() by category = tostring(customDimensions["filter.category"]), value = tostring(customDimensions["filter.value"])
| order by changes desc
```

## Inbox service filter

`Inbox.ServiceFilter.Close` is sent when the user closes the service filter in the inbox, whether or not anything changed. It is not sent while the list of services is loading.

| Property | Value |
| --- | --- |
| `service.availableCountBucket` | Number of services in the list, grouped like `user.partyCountBucket` |
| `service.selectedCount` | Number of selected services |
| `service.usedSearch` | `true` if the user typed in the search field while the filter was open |
| `service.limitReached` | `true` if more services are selected than the limit of 20 (`MAX_SERVICE_RESOURCE_SIZE`) |
| `service.isFullCatalogue` | `true` if the user has more than 1 000 parties, and so gets every service |

`service.isFullCatalogue` uses the same party count as `user.partyCountBucket`. The helpers are in `analytics/serviceFilterClose.ts`.

How often the user searched or reached the limit, per list size:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Inbox.ServiceFilter.Close"
| summarize closes = count(), searched = countif(customDimensions["service.usedSearch"] == "true"), limitReached = countif(customDimensions["service.limitReached"] == "true") by availableCountBucket = tostring(customDimensions["service.availableCountBucket"])
```

## Navigation

### How the user reached a page

Every page view has `navigation.via`, which says how the user got to the page:

| Value | When |
| --- | --- |
| `entry` | The first page the user saw: they followed a link from outside, used a bookmark, logged in or reloaded the page. A redirect, such as from `/redirect` to a dialog, does not change this |
| `back_button` | The "Back" button on the dialog page |
| `breadcrumb` | A breadcrumb link |
| `browser_back` | The browser's back or forward button, including swipe gestures and the Android back button. Also a page restored from the back/forward cache |
| `menu` | An item in the sidebar or the global menu |
| `link` | Anything else, for example opening a dialog from the inbox list, or the folder the app returns to after a dialog is moved |

The back button, breadcrumbs and menu items put the value in the router state with `navigationViaState` (`analytics/navigationVia.ts`). Browser back and forward is React Router navigation type `POP`, and it wins over any value the history entry still has in its state. `usePageTracking` works out the value when the page view starts and sends it when it ends. If the user accepts statistics cookies after moving around, the page they are on counts as `entry` unless they reached it with the back button, a breadcrumb or the menu.

Nothing is sent about where the user was before Arbeidsflate, and `refUri` is always empty.

### Links out of Arbeidsflate

`Navigation.ExternalLink.Click` is sent when the user clicks a link to another part of Altinn. Only categories are sent, never the URL, because some links contain identifiers: the delegation link has the dialog ID and `partyUuid`. The event has no `dialog.id` either.

| Property | Value |
| --- | --- |
| `link.target` | `access_management` (including the links that connect an Altinn 2 account), `help` (all help pages, including inbox and profile help), `info_portal` (about Altinn, service announcements, privacy and accessibility), `forms_overview`, `altinn_search`, `start_business`, `front_page` (the Altinn front page) or `other` (an address set in configuration, so the app cannot tell what it is) |
| `link.source` | `sidebar`, `global_menu`, `header` (the logo), `breadcrumb` ("Start"), `footer`, `dialog` ("Help me understand the message" and "Share and give power of attorney" on the dialog page), `access_info_modal` ("See my powers of attorney" in the "About power of attorney and service" modal), `party_limit_modal`, `si_notice` ("Missing messages in your inbox?" for self-identified users), `profile_settings` ("Add account" in the profile settings), `notification_settings` ("Access management" when editing a notification address for an organisation), `error_page` ("Service status"), `alert_banner` (the inbox alert banner, always with target `other`) or `service_alert` (the roles alert in the inbox) |

The event is flushed at once, because the browser leaves the page. A link opened in a new tab with Ctrl or Cmd is counted too, but a middle click is not, because it does not fire a click event. The helper is in `analytics/externalLinkClick.ts`.

Do not put the tracking in a menu item's `onClick`. Menu items and notification items from altinn-components call `onClick` when the user presses Enter, and then the browser clicks the link as well, so the event would be sent twice. Use `getExternalLinkMenuItem(target, source)` from `analytics/externalLinkMenuItem.tsx` as the item's `as`, with the address in `href`. It tracks the click on the link itself, and returns the same component for the same target and source, so the link is not remounted and does not lose focus when the menu is built again.

The link in the roles phase-out banner at the top of the page is not tracked, because altinn-components renders that link and has no click handler for it.

### Example queries

How users get back to the inbox and its folders:

```kusto
let returns = pageViews
| where timestamp > ago(30d) and name in ("Inbox", "Drafts", "Sent Items", "Archive", "Bin")
| extend via = tostring(customDimensions["navigation.via"])
| where via in ("back_button", "breadcrumb", "browser_back", "menu")
| summarize views = count(), users = dcount(user_Id) by via;
returns
| extend share = round(100.0 * views / toscalar(returns | summarize sum(views)), 1)
```

Share of users who go on to other parts of Altinn, per target:

```kusto
let users = toscalar(pageViews | where timestamp > ago(30d) | summarize dcount(user_Id));
customEvents
| where timestamp > ago(30d) and name == "Navigation.ExternalLink.Click"
| summarize clicks = count(), usersClicked = dcount(user_Id) by target = tostring(customDimensions["link.target"])
| extend shareOfUsers = round(100.0 * usersClicked / users, 1)
```

Where users open the help pages from:

```kusto
customEvents
| where timestamp > ago(30d) and name == "Navigation.ExternalLink.Click" and customDimensions["link.target"] == "help"
| summarize clicks = count(), users = dcount(user_Id) by source = tostring(customDimensions["link.source"])
```
