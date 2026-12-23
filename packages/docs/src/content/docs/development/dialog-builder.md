---
title: "Dialog builder"
---
The dialog builder lets developers, testers, designers and service owners create a dialog and see how it looks in Arbeidsflate, without creating anything in Dialogporten. 
It must never be available in production, or used with real data and comes with some deliberate limitations, cf [Security](#security).

## Using it

Open `/dialog-builder`. There is no menu entry.

1. Select the recipient in the party selector in the header.
2. Fill in the form, or paste a dialog as JSON.
3. Fix anything listed under **Resultat**. Clicking an error opens the right section and puts the cursor in the field.
4. Click **Forhåndsvis**, or copy the link to share it.


### What you can paste

- The body of `POST /api/v1/serviceowner/dialogs`.
- The response from `GET /api/v1/serviceowner/dialogs/{dialogId}` or `GET /api/v1/enduser/dialogs/{dialogId}`.
- The response from the `getDialogById` GraphQL query in Arbeidsflate. It has no `serviceResource`, so the builder fills in `urn:altinn:resource:fyll-inn`.

**Kopier JSON** gives you a body you can send to the API. If the recipient is a person, replace `party` with the real URN first: the frontend only has the encrypted URN.

### Activities for a transmission

A `TransmissionOpened` activity has the field **Relatert forsendelse**, which lists the dialog's transmissions. Dialogporten only accepts `transmissionId` on this activity type, and requires it there. Transmissions added in the builder get a UUIDv7 `id`, which Dialogporten requires when the service owner sets the id. A pasted transmission without an `id` is not listed until you give it one.

The switch **Brukeren har åpnet forsendelsen (legger til ny aktivitet)** on a transmission is a shortcut: it adds a `TransmissionOpened` activity for that transmission, performed by *Kari Nordmann*, and removes it again. It is on whenever such an activity exists, so it also matches pasted JSON. A transmission without this activity is shown as unread.

The field **Relatert forsendelse** sets `relatedTransmissionId`. Related transmissions are shown together as one thread in the preview. A transmission cannot be related to itself.

## Differences from a real dialog

- **Actions:** GET actions work as links. All other actions turn into links that do nothing, so nothing is ever sent.
- **Access:** the builder cannot evaluate access, so every element with an [`authorizationContext`](https://docs.altinn.studio/nb/dialogporten/reference/authorization/authorization-contexts/) is shown the way a user without access sees it. `unauthorizedPresentation: Disabled` shows it disabled, and `Excluded` leaves it out and counts it in a line such as *+ 1 vedlegg du ikke har tilgang til å se.* Attachments, GUI actions, transmissions, and the attachments and navigational actions of a transmission all have the switch **Brukeren har ikke tilgang**. It adds a context with only `unauthorizedPresentation`, so add `parties` or `dialogPartyChecks` in the JSON before sending it to Dialogporten. On a GUI action the policy action moves into `authorizationContext.action`, because the API does not accept both.
- **Front channel embeds:** never fetched. The URLs are kept in the JSON, but the preview shows no embedded content.
- **Access info and context menu:** not available, since the dialog does not exist.
- **Party:** a dialog is always shown for the selected party. `party` is not part of the link.
- **Person names:** shown exactly as written. Real names from Dialogporten are stored last name first, and the frontend reverses them, but the names here are typed in or already formatted.

## Security

The preview renders content that comes from a URL, so a crafted link is the threat to design against. Anyone can send one.

- **Never in production.** `AVAILABLE_HOSTNAMES` in `availability.ts` is an exact list of hostnames, checked when routes are registered and again when they render. Anything not on the list gets no routes, and the code is never loaded. The JavaScript files are still part of the deployed image, because at23, tt02 and production share a build, but nothing in production can reach them. Do not add a production hostname, or replace the list with a looser check.
- **Nothing is trusted from the link.** The dialog is validated again when it is loaded, and an invalid dialog is not rendered at all. Do not skip this, even if the builder has already validated it.
- **Only `https:` URLs.** `format: uri` in the API specification accepts `javascript:`, so `isHttpsUrl` does the check, and it also rejects URLs with embedded credentials.
- **Text is sanitized.** Plain text is rendered by React, and Markdown goes through the same allowlist as real dialogs, which has no `script`, `img` or `iframe`.
- **No requests based on the link.** Embeds are dropped in `toDialogFragment`, because fetching them would let a link trigger requests from the user's browser, with cookies if the URL is on our own host. Actions that send data do nothing, and no real dialog token exists.
- **No data sent anywhere.** Nothing from the preview is sent to the BFF or to Dialogporten.
- **Always marked as a preview.** The banner, the page title and the breadcrumb all say Forhåndsvisning, so a shared link does not pass for a real dialog from a service owner.

Do not paste real dialogs from production into the builder: the link contains the dialog in compressed form, not encrypted.

## Limits

- **Link length:** full page loads fail above about 8 KB, which is the default limit in nginx. That covers reloads, shared links and the redirect after login. **Forhåndsvis** navigates inside the app and works at any size. The builder warns above 7 KB.
- **Link contents:** the dialog is compressed, not encrypted. It appears in gateway logs and in Application Insights page views in test environments. `party` is removed and person identifiers are masked before encoding.
- **Validation:** the builder says «Ingen feil funnet», not that the dialog is valid, because `dialogSchema.ts` is written by hand from the OpenAPI specification and the main Dialogporten validator. It does not follow API changes automatically, and it does not check maximum lengths. Unknown fields are shown as warnings, so a new API field does not block a preview.

The schema can be compared with `swagger.verified.json` in `@digdir/dialogporten-schema`. Look for `V1ServiceOwnerDialogsCommandsCreate_Dialog`.
