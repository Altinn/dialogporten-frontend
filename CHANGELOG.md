# Changelog

## [1.199.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.199.1...v1.199.2) (2026-12-29)


### Bug Fixes

* **frontend:** keep the dialog address when parties load during a redirect ([#4985](https://github.com/Altinn/dialogporten-frontend/issues/4985)) ([4ffc073](https://github.com/Altinn/dialogporten-frontend/commit/4ffc073dd95dbc2a700a6ab7dd2d403329e124b3))

## [1.199.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.199.0...v1.199.1) (2026-12-28)


### Bug Fixes

* **bff:** run as non-root on port 8080 ([#4995](https://github.com/Altinn/dialogporten-frontend/issues/4995)) ([19349a1](https://github.com/Altinn/dialogporten-frontend/commit/19349a1810cdee89a76a6d22e4ba4938b89db9fd))
* **deps:** resolve pnpm audit findings ([#4990](https://github.com/Altinn/dialogporten-frontend/issues/4990)) ([5739094](https://github.com/Altinn/dialogporten-frontend/commit/573909451849ea54db46d329b3ab962610b66998))

## [1.199.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.198.1...v1.199.0) (2026-12-23)


### Features

* **ContextMenu:** open full screen with a heading below desktop width ([#4979](https://github.com/Altinn/dialogporten-frontend/issues/4979)) ([3bda229](https://github.com/Altinn/dialogporten-frontend/commit/3bda2299703d3938c903907300c8666b767f1200))


### Bug Fixes

* **ci:** keep deployment success Slack message under block text limit ([#4972](https://github.com/Altinn/dialogporten-frontend/issues/4972)) ([33b1357](https://github.com/Altinn/dialogporten-frontend/commit/33b13574bf404fa037544a8c7a16a9fc75d66a85))
* **ci:** use live BFF versions for deployment lag alerts ([#4977](https://github.com/Altinn/dialogporten-frontend/issues/4977)) ([d2fc1f3](https://github.com/Altinn/dialogporten-frontend/commit/d2fc1f3e959ddcda1b49f9ff6d788d8299fcfe29))

## [1.198.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.198.0...v1.198.1) (2026-12-21)


### Bug Fixes

* **bff:** verify Altinn test tokens before creating sessions ([#4978](https://github.com/Altinn/dialogporten-frontend/issues/4978)) ([50cf68b](https://github.com/Altinn/dialogporten-frontend/commit/50cf68be6db310b605ac4d12ce083393522f8806))
* **deps:** pin dependency graphql-tag to 2.12.6 ([#4963](https://github.com/Altinn/dialogporten-frontend/issues/4963)) ([3abb7a2](https://github.com/Altinn/dialogporten-frontend/commit/3abb7a21ed284e3f358897784ebc08cd79134c73))

## [1.198.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.197.0...v1.198.0) (2026-12-18)


### Features

* **analytics:** track how users reach pages and links out of Arbeidsflate ([#4952](https://github.com/Altinn/dialogporten-frontend/issues/4952)) ([7607c8f](https://github.com/Altinn/dialogporten-frontend/commit/7607c8f731b1c93b3e13f632069df6662019d34f))
* **bff:** forward Dialogporten HTTP error details in GraphQL error extensions ([#4950](https://github.com/Altinn/dialogporten-frontend/issues/4950)) ([84a4d9d](https://github.com/Altinn/dialogporten-frontend/commit/84a4d9d657f722aaaa505fea04bc8df4ec6d9341))
* **dialog-builder:** connect activities and transmissions ([#4958](https://github.com/Altinn/dialogporten-frontend/issues/4958)) ([d1c0550](https://github.com/Altinn/dialogporten-frontend/commit/d1c05504719766e6adb85ede48a334842ed26249))
* **frontend:** show a fallback page and pause Dialogporten traffic during outages ([#4951](https://github.com/Altinn/dialogporten-frontend/issues/4951)) ([65ca92a](https://github.com/Altinn/dialogporten-frontend/commit/65ca92a2c5e5f5f126be9ca99d54dc449f1f50ae))
* **frontend:** show signed-in user when parties are unavailable ([#4947](https://github.com/Altinn/dialogporten-frontend/issues/4947)) ([189e5b9](https://github.com/Altinn/dialogporten-frontend/commit/189e5b9a9176c8458773703fefb66b896e70d788))


### Bug Fixes

* **bff:** exit non-zero when the server or migration fails to start ([#4954](https://github.com/Altinn/dialogporten-frontend/issues/4954)) ([233aa5d](https://github.com/Altinn/dialogporten-frontend/commit/233aa5d0fc8f46b1b2a90c18a8cfc612be568c79))
* **ci:** build the self-hosted runner image on gh-runner v0.12.1 ([#4965](https://github.com/Altinn/dialogporten-frontend/issues/4965)) ([9018b53](https://github.com/Altinn/dialogporten-frontend/commit/9018b53508c3cdb0b12dc232096b799c4a95c3af))
* **deps:** resolve all pnpm audit findings ([#4957](https://github.com/Altinn/dialogporten-frontend/issues/4957)) ([824df2a](https://github.com/Altinn/dialogporten-frontend/commit/824df2af561b22df00aff9575a2493fdb68f8595))
* **deps:** upgrade Node.js to 26.15.1 for CVE-2026-143945 ([#4970](https://github.com/Altinn/dialogporten-frontend/issues/4970)) ([77bd707](https://github.com/Altinn/dialogporten-frontend/commit/77bd7078591670f7e854a351b8c05d95fb2c540d))
* **dialog:** show "kl." in history entries and share one date format helper ([#4961](https://github.com/Altinn/dialogporten-frontend/issues/4961)) ([cedc69d](https://github.com/Altinn/dialogporten-frontend/commit/cedc69d3d5e3ffde21c135e413d05c4d74a208ad))
* **inbox:** stop malformed party query param from crashing the app ([#4969](https://github.com/Altinn/dialogporten-frontend/issues/4969)) ([d09ceaf](https://github.com/Altinn/dialogporten-frontend/commit/d09ceafa761b634d15aa5b2209fdb75593c32beb))
* **outage:** detect Dialogporten maintenance by the Dialogporten-Maintenance header instead of message ([#4959](https://github.com/Altinn/dialogporten-frontend/issues/4959)) ([bb20e6f](https://github.com/Altinn/dialogporten-frontend/commit/bb20e6f4a30742803545841e074b0e0d79ad1ef1))
* **skyra:** bump to 0.82.3 to get latest version of skyra ([#4960](https://github.com/Altinn/dialogporten-frontend/issues/4960)) ([0858ff9](https://github.com/Altinn/dialogporten-frontend/commit/0858ff9107159d7c16c01a97e7367531e9023979))

## [1.197.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.196.0...v1.197.0) (2026-12-14)


### Features

* **analytics:** track inbox search and filter usage ([#4946](https://github.com/Altinn/dialogporten-frontend/issues/4946)) ([00c8133](https://github.com/Altinn/dialogporten-frontend/commit/00c81331d303a611ac5f60dc5d53eef456f80613))

## [1.196.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.195.0...v1.196.0) (2026-12-11)


### Features

* **analytics:** track activity log opens, closes, search and filter use ([#4937](https://github.com/Altinn/dialogporten-frontend/issues/4937)) ([e6b79c6](https://github.com/Altinn/dialogporten-frontend/commit/e6b79c67cefe34c69f7881feae753a7d5119896b))

## [1.195.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.194.0...v1.195.0) (2026-12-10)


### Features

* **layout:** warn that Altinn roles are being phased out in the header banner ([#4931](https://github.com/Altinn/dialogporten-frontend/issues/4931)) ([486cf81](https://github.com/Altinn/dialogporten-frontend/commit/486cf8141365a4721a4f1b7cdb5f4c8085bc0353))

## [1.194.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.193.0...v1.194.0) (2026-12-10)


### Features

* **frontend:** align main menu with new GlobalMenu design ([#4923](https://github.com/Altinn/dialogporten-frontend/issues/4923)) ([d3c0eb5](https://github.com/Altinn/dialogporten-frontend/commit/d3c0eb52989acfa1bbc0dcb435f5dbd09d9d9e4a))


### Bug Fixes

* **activity-log:** hide activities for excluded transmissions ([#4935](https://github.com/Altinn/dialogporten-frontend/issues/4935)) ([79507a8](https://github.com/Altinn/dialogporten-frontend/commit/79507a89f2ffa04da931eb2930629f8d6c492b36))

## [1.193.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.5...v1.193.0) (2026-12-09)


### Features

* **analytics:** track party counts, inbox dialog count and party switches ([#4926](https://github.com/Altinn/dialogporten-frontend/issues/4926)) ([3855ace](https://github.com/Altinn/dialogporten-frontend/commit/3855ace466cdf2f65626a94af93e3daeca2a41bb))


### Bug Fixes

* **infra:** read Redis access key with listKeys() ([#4932](https://github.com/Altinn/dialogporten-frontend/issues/4932)) ([a13c326](https://github.com/Altinn/dialogporten-frontend/commit/a13c3264e12684608a22120c3a0993f3382532d3))

## [1.192.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.4...v1.192.5) (2026-12-07)


### Bug Fixes

* **accounts:** match org numbers however they are spaced ([#4924](https://github.com/Altinn/dialogporten-frontend/issues/4924)) ([dae8abf](https://github.com/Altinn/dialogporten-frontend/commit/dae8abf79466cf878c0bb94a5ea16e86dd30b20a))

## [1.192.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.3...v1.192.4) (2026-12-07)


### Bug Fixes

* **a11y:** label the breadcrumb as a breadcrumb ([#4921](https://github.com/Altinn/dialogporten-frontend/issues/4921)) ([79e7922](https://github.com/Altinn/dialogporten-frontend/commit/79e79227b6466ebba7b4e7cbd8492cfe83a07973))
* **modals:** give modals accessible names and a Norwegian close button ([#4918](https://github.com/Altinn/dialogporten-frontend/issues/4918)) ([8c88895](https://github.com/Altinn/dialogporten-frontend/commit/8c8889556177f398d87e875ac3a58c846953dc62))
* **notifications:** resize service list after loading ([#4922](https://github.com/Altinn/dialogporten-frontend/issues/4922)) ([027c3e8](https://github.com/Altinn/dialogporten-frontend/commit/027c3e8b31a2372562edca75c2e4e207177e9232))

## [1.192.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.2...v1.192.3) (2026-12-04)


### Bug Fixes

* **inbox:** support finding organisations by org number typed with spaces ([#4910](https://github.com/Altinn/dialogporten-frontend/issues/4910)) ([d172c13](https://github.com/Altinn/dialogporten-frontend/commit/d172c13b06685d67dc418203ca53d7a1f44da9cc))

## [1.192.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.1...v1.192.2) (2026-12-04)


### Bug Fixes

* **guiActions:** remove no-wrap from guiAction buttons ([#4911](https://github.com/Altinn/dialogporten-frontend/issues/4911)) ([a333121](https://github.com/Altinn/dialogporten-frontend/commit/a3331216b916dbbc033f74ec4f7c060d7aff52b8))

## [1.192.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.192.0...v1.192.1) (2026-12-03)


### Bug Fixes

* **ContextMenu:** stop tooltip flash on tap and menu lag on scroll ([#4908](https://github.com/Altinn/dialogporten-frontend/issues/4908)) ([77be64c](https://github.com/Altinn/dialogporten-frontend/commit/77be64c24de83e3de7850802b123c8bded70241f))

## [1.192.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.191.1...v1.192.0) (2026-12-03)


### Features

* **inbox:** show warning alert while Altinn roles are deactivated on… ([#4902](https://github.com/Altinn/dialogporten-frontend/issues/4902)) ([7d15001](https://github.com/Altinn/dialogporten-frontend/commit/7d15001269017ff7517613ba1d3197d583e9830d))

## [1.191.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.191.0...v1.191.1) (2026-12-01)


### Bug Fixes

* **a11y:** adapt to accessible altinn-components menus and fix axe tests ([#4891](https://github.com/Altinn/dialogporten-frontend/issues/4891)) ([e175e46](https://github.com/Altinn/dialogporten-frontend/commit/e175e469cc9b52a6747cef367b6be96cbc580991))
* **deps:** bump react-router to 8.5.3 and glob to 14.0.7 ([#4899](https://github.com/Altinn/dialogporten-frontend/issues/4899)) ([0060868](https://github.com/Altinn/dialogporten-frontend/commit/0060868d53ba51db32e75637b609a03c9a7243bb))
* **frontend:** show correct search hit counts in account menu and parties overview ([#4900](https://github.com/Altinn/dialogporten-frontend/issues/4900)) ([a8ded7b](https://github.com/Altinn/dialogporten-frontend/commit/a8ded7b8a1a4c2d1bb6581f98457c593e49519b1))
* **inbox:** keep page heading during search and announce hit count to screen readers ([#4895](https://github.com/Altinn/dialogporten-frontend/issues/4895)) ([6c2c628](https://github.com/Altinn/dialogporten-frontend/commit/6c2c628f0df9818bde349ecf752463e6204d6e8c))

## [1.191.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.190.0...v1.191.0) (2026-11-30)


### Features

* **frontend:** fetch excluded attachments and transmissions for dialogs ([#4883](https://github.com/Altinn/dialogporten-frontend/issues/4883)) ([9896305](https://github.com/Altinn/dialogporten-frontend/commit/9896305812911a065ecfea19ef6c2004b6fe5db2))


### Bug Fixes

* **a11y:** improve screen reader and keyboard support in the dialog list ([#4877](https://github.com/Altinn/dialogporten-frontend/issues/4877)) ([c478647](https://github.com/Altinn/dialogporten-frontend/commit/c4786477fdc211bd8d24bbeebba2d07a3e5d5b59))
* **links:** correct info portal links and consolidate link helpers ([#4888](https://github.com/Altinn/dialogporten-frontend/issues/4888)) ([2d0392f](https://github.com/Altinn/dialogporten-frontend/commit/2d0392fbb66213b90201b79ad5e5e0bedf62c0c6))

## [1.190.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.189.0...v1.190.0) (2026-11-27)


### Features

* **inbox:** include dialog summary as a column in the CSV export ([7f7d33e](https://github.com/Altinn/dialogporten-frontend/commit/7f7d33e33b241e18f4a88ff6faa8d4238d0cb059))


### Bug Fixes

* **frontend:** only suggest «Del og gi fullmakt» when the dialog can be delegated ([76466d9](https://github.com/Altinn/dialogporten-frontend/commit/76466d9dfec9b275697b022e6a08ea216da1cb71))

## [1.189.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.188.3...v1.189.0) (2026-11-20)


### Features

* **notifications:** show failed and unconfirmed notifications in the activity log ([cf1cef8](https://github.com/Altinn/dialogporten-frontend/commit/cf1cef873da138b963be26a68a73d489b136844e))

## [1.188.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.188.2...v1.188.3) (2026-11-19)


### Bug Fixes

* **a11y:** open help pages in same tab ([#4865](https://github.com/Altinn/dialogporten-frontend/issues/4865)) ([ff16b6d](https://github.com/Altinn/dialogporten-frontend/commit/ff16b6d16c399129aeefbe8579709c2775cd10a5))
* **frontend:** bump nginx to 1.31.9, fix security headers and run as non-root ([b06a504](https://github.com/Altinn/dialogporten-frontend/commit/b06a50420ae63042e374e3d74d191b01f0188a70))

## [1.188.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.188.1...v1.188.2) (2026-11-17)


### Bug Fixes

* **deps:** update @altinn/altinn-components to 0.80.0 ([#4856](https://github.com/Altinn/dialogporten-frontend/issues/4856)) ([0676be7](https://github.com/Altinn/dialogporten-frontend/commit/0676be7961786f40650d8a1e93f580db3e92e7e3))
* **deps:** update opentelemetry to 0.223.2 / 2.12.1 [security] ([1f84637](https://github.com/Altinn/dialogporten-frontend/commit/1f84637a87b50c0c2bc1e8000bf324224008cb94))

## [1.188.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.188.0...v1.188.1) (2026-11-17)


### Bug Fixes

* **bff:** use the same URN format in createSavedSearch as in savedSearches ([2c72c26](https://github.com/Altinn/dialogporten-frontend/commit/2c72c263dbe5b919d3d8ce0d0167e94ddd5d39fd))
* **e2e:** select the sender filter option explicitly in the staging saved-search test ([6a604e3](https://github.com/Altinn/dialogporten-frontend/commit/6a604e3fbe2f3a0c1ab81fcf49ff3536f20e55de))

## [1.188.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.187.4...v1.188.0) (2026-11-16)


### Features

* **fce:** support definition lists in embedded markdown ([066a0d2](https://github.com/Altinn/dialogporten-frontend/commit/066a0d2f130e8e1f4e083de52862648ffc86ffb6))


### Bug Fixes

* **deps:** update dependency astro to v7.4.7 [security] ([493b2a5](https://github.com/Altinn/dialogporten-frontend/commit/493b2a5441a849f93955256e933aab8606f2e6a4))

## [1.187.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.187.3...v1.187.4) (2026-11-12)


### Bug Fixes

* **nginx:** missing from build ([ad4d89f](https://github.com/Altinn/dialogporten-frontend/commit/ad4d89f64fccfe93c4adde8b39eb387b4ec51ec3))

## [1.187.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.187.2...v1.187.3) (2026-11-12)


### Bug Fixes

* **frontend:** update text in modal when message not is allowed to forward ([6795bc1](https://github.com/Altinn/dialogporten-frontend/commit/6795bc140c2a9d650734d526aa3c474b760b22cf))

## [1.187.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.187.1...v1.187.2) (2026-11-11)


### Bug Fixes

* **frontend:** normalize path slashes ([5eee515](https://github.com/Altinn/dialogporten-frontend/commit/5eee515314a7648fe257fc7c965b6174697d30c9))

## [1.187.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.187.0...v1.187.1) (2026-11-11)


### Bug Fixes

* **bff:** redact secrets in span URLs and crash output ([463f144](https://github.com/Altinn/dialogporten-frontend/commit/463f14402e38d9e2a3589860b46b185daabdb298))

## [1.187.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.186.0...v1.187.0) (2026-11-10)


### Features

* **bff:** include the deployed version in /api/health ([df0fa60](https://github.com/Altinn/dialogporten-frontend/commit/df0fa609e43ea9a1eda87a731be12a6add425b00))
* **bff:** tag telemetry with the release version ([70d7b23](https://github.com/Altinn/dialogporten-frontend/commit/70d7b2324fcb622eee48d539f2919337ec5b2ab1))


### Bug Fixes

* **bff:** return the reply from async route handlers ([04cc504](https://github.com/Altinn/dialogporten-frontend/commit/04cc504b399d79db7ca78fe98d2f789b84172287))
* don't cache an empty service filter when Dialogporten fails ([#4832](https://github.com/Altinn/dialogporten-frontend/issues/4832)) ([95a93bd](https://github.com/Altinn/dialogporten-frontend/commit/95a93bdf63402d4f87d2c499bfbda54ff61e8e57))
* **logger:** sanitize errors and secrets before they are logged ([5fb8990](https://github.com/Altinn/dialogporten-frontend/commit/5fb8990af9177d76fdda9201bf5a7fc7f104af9e))

## [1.186.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.185.2...v1.186.0) (2026-11-09)


### Features

* forward attachment constraints ([#4811](https://github.com/Altinn/dialogporten-frontend/issues/4811)) ([8e1f69d](https://github.com/Altinn/dialogporten-frontend/commit/8e1f69d344dd2ea44c0fd897bc01b19da475fccd))


### Bug Fixes

* **analytics:** drop exceptions from browser-injected scripts ([#4810](https://github.com/Altinn/dialogporten-frontend/issues/4810)) ([c57abd7](https://github.com/Altinn/dialogporten-frontend/commit/c57abd78587b6a8458b088d776520d5c67449978))
* **analytics:** tag frontend telemetry with the release version ([#4820](https://github.com/Altinn/dialogporten-frontend/issues/4820)) ([fb8b7b7](https://github.com/Altinn/dialogporten-frontend/commit/fb8b7b7a358e760d612d284e4b6e95cba477cf5f))
* **ci:** upgrade Playwright to 1.64.1 for Ubuntu 26.04 runners ([#4812](https://github.com/Altinn/dialogporten-frontend/issues/4812)) ([7b9d8a8](https://github.com/Altinn/dialogporten-frontend/commit/7b9d8a895d66b89c215625be2e2d17cbeac42080))

## [1.185.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.185.1...v1.185.2) (2026-11-05)


### Bug Fixes

* **toolbar:** stop the service owner filter jumping when it opens ([#4803](https://github.com/Altinn/dialogporten-frontend/issues/4803)) ([3f9af02](https://github.com/Altinn/dialogporten-frontend/commit/3f9af026fab0ad15d0ca1c0132db96bce32e7e67))

## [1.185.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.185.0...v1.185.1) (2026-11-04)


### Bug Fixes

* **analytics:** stop tracking uncaught errors twice ([#4799](https://github.com/Altinn/dialogporten-frontend/issues/4799)) ([277dc29](https://github.com/Altinn/dialogporten-frontend/commit/277dc29f8df8db7247d6d2ded3cf6ffee3e62b88))
* **frontend:** handle nullable dialog and transmission content from dialogporten-schema 1.126.0 ([#4797](https://github.com/Altinn/dialogporten-frontend/issues/4797)) ([d7b5429](https://github.com/Altinn/dialogporten-frontend/commit/d7b54290a0b4c7ab7c98dabb926128f9bf373661))

## [1.185.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.184.1...v1.185.0) (2026-11-03)


### Features

* **dialog-builder:** add dialog builder and preview for test environments ([#4792](https://github.com/Altinn/dialogporten-frontend/issues/4792)) ([bbb7b8e](https://github.com/Altinn/dialogporten-frontend/commit/bbb7b8e514906dfc75d5777cf88e35a86590965f))


### Bug Fixes

* **deps:** pin dependencies ([#4730](https://github.com/Altinn/dialogporten-frontend/issues/4730)) ([35108ae](https://github.com/Altinn/dialogporten-frontend/commit/35108ae86fd3d62cce2b43a7167f682b5974610c))
* **frontend:** stop browser page translation from crashing React (Android, Chrome) ([#4795](https://github.com/Altinn/dialogporten-frontend/issues/4795)) ([b7782db](https://github.com/Altinn/dialogporten-frontend/commit/b7782dbd9e402cfcceafff6c03baf88a8cb514d2))
* **inbox:** handle nullable dialog content from dialogporten-schema 1.125.0 ([#4791](https://github.com/Altinn/dialogporten-frontend/issues/4791)) ([c293b09](https://github.com/Altinn/dialogporten-frontend/commit/c293b095c8b2c191f09bd4a54aa35a9b544c62f4))
* **toolbar:** change icons for radio and checkbox for toolbar by bumping to latest version of altinn-components ([#4790](https://github.com/Altinn/dialogporten-frontend/issues/4790)) ([771b15f](https://github.com/Altinn/dialogporten-frontend/commit/771b15fd28b81f5f04d44e66dca836ee361bbc8a))
* **toolbar:** keep filter dropdown attached to its button by bumping altinn-components to 0.79.2 ([#4796](https://github.com/Altinn/dialogporten-frontend/issues/4796)) ([a97ff93](https://github.com/Altinn/dialogporten-frontend/commit/a97ff93271727129bb60496463626b5e1ae53bde))

## [1.184.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.184.0...v1.184.1) (2026-10-30)


### Bug Fixes

* **fce:** show no access alert when the content url is urn:dialogporten:unauthorized ([#4785](https://github.com/Altinn/dialogporten-frontend/issues/4785)) ([41c5378](https://github.com/Altinn/dialogporten-frontend/commit/41c5378bddc0cb527b7659881cdc0b0d57d71148))
* **profile:** prevent repeated saves while a request is in flight ([#4783](https://github.com/Altinn/dialogporten-frontend/issues/4783)) ([bf09c14](https://github.com/Altinn/dialogporten-frontend/commit/bf09c14b7e6c216b041a42a2c168632559ebb8f1))

## [1.184.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.183.0...v1.184.0) (2026-10-28)


### Features

* **attachments:** distinguish unauthorized from expired attachments ([#4776](https://github.com/Altinn/dialogporten-frontend/issues/4776)) ([89dce1d](https://github.com/Altinn/dialogporten-frontend/commit/89dce1da51a117435504932509274c9dafd40c4e))

## [1.183.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.182.3...v1.183.0) (2026-10-27)


### Features

* **transmissions:** support navigationalActions on transmissions ([#4774](https://github.com/Altinn/dialogporten-frontend/issues/4774)) ([9501d76](https://github.com/Altinn/dialogporten-frontend/commit/9501d76e1c66b06fd181771c527f95e779e40ea6))


### Bug Fixes

* **analytics:** send page view when the user leaves the page ([#4769](https://github.com/Altinn/dialogporten-frontend/issues/4769)) ([f0f97b2](https://github.com/Altinn/dialogporten-frontend/commit/f0f97b2c98b51d6e06a8282f09ba6aae10c6c886))
* **deps:** patch vulnerable dependencies [security] ([#4770](https://github.com/Altinn/dialogporten-frontend/issues/4770)) ([6975616](https://github.com/Altinn/dialogporten-frontend/commit/6975616ef56747436125908670ef42e8ba2fa4d2))
* **deps:** update dependency astro to v7.3.3 [security] ([#4765](https://github.com/Altinn/dialogporten-frontend/issues/4765)) ([ca0f4c2](https://github.com/Altinn/dialogporten-frontend/commit/ca0f4c266d0a1ede65a67ba3d06ae5075081800d))

## [1.182.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.182.2...v1.182.3) (2026-10-22)


### Bug Fixes

* **service-filter:** lazy-load the service list ([#4762](https://github.com/Altinn/dialogporten-frontend/issues/4762)) ([a52f29a](https://github.com/Altinn/dialogporten-frontend/commit/a52f29a8dda80a165d480ae884bf90562552b725))

## [1.182.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.182.1...v1.182.2) (2026-10-19)


### Bug Fixes

* **alert-banner:** serve banner content from cached App Configuration ([#4744](https://github.com/Altinn/dialogporten-frontend/issues/4744)) ([b699705](https://github.com/Altinn/dialogporten-frontend/commit/b699705b633cad569ac2c769ecd7f7958d278555))
* **skyra:** update to latest version of Skyra for new language fix ([#4745](https://github.com/Altinn/dialogporten-frontend/issues/4745)) ([60d551c](https://github.com/Altinn/dialogporten-frontend/commit/60d551c1d62e2689a888241fc05641d9220a7e5d))

## [1.182.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.182.0...v1.182.1) (2026-10-16)


### Bug Fixes

* **analytics:** track 'download to file' usage ([#4741](https://github.com/Altinn/dialogporten-frontend/issues/4741)) ([1b68d41](https://github.com/Altinn/dialogporten-frontend/commit/1b68d419871a37ba20ce7dab299286db85583378))

## [1.182.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.181.1...v1.182.0) (2026-10-16)


### Features

* **forward:** let users choose whether to include attachments when forwarding ([#4727](https://github.com/Altinn/dialogporten-frontend/issues/4727)) ([bde26f8](https://github.com/Altinn/dialogporten-frontend/commit/bde26f8fda5e17ab58c916fea92220b770d853ab))


### Bug Fixes

* **analytics:** send analytics events before full-page navigation ([#4738](https://github.com/Altinn/dialogporten-frontend/issues/4738)) ([7fcf7cd](https://github.com/Altinn/dialogporten-frontend/commit/7fcf7cd6ca3cb346bd6a94cb0f69c457cf8efe09))
* **auth:** enforce session ownership for saved-search mutations ([#4708](https://github.com/Altinn/dialogporten-frontend/issues/4708)) ([627d8e0](https://github.com/Altinn/dialogporten-frontend/commit/627d8e09a9eadf3ea587913b5b9c6a41081154b7))
* **footer:** bump to 0.76.1 to altinn-components to fix incorrect focus on footer links ([#4724](https://github.com/Altinn/dialogporten-frontend/issues/4724)) ([0635ead](https://github.com/Altinn/dialogporten-frontend/commit/0635eadb24f094263955ec1f76c3499ddd960e12))
* **frontend:** respect saved-search mutation results ([#4737](https://github.com/Altinn/dialogporten-frontend/issues/4737)) ([77d0636](https://github.com/Altinn/dialogporten-frontend/commit/77d06362c358b24a14606fae28e412e58335fc47))
* **skyra:** update to latest version to fix language bug in survey ([#4740](https://github.com/Altinn/dialogporten-frontend/issues/4740)) ([66a1ea4](https://github.com/Altinn/dialogporten-frontend/commit/66a1ea4da255d0a42251a023a386ae1ff09e38be))

## [1.181.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.181.0...v1.181.1) (2026-10-09)


### Bug Fixes

* **activitylogs:** search transmissions by title only so every match is visible ([#4714](https://github.com/Altinn/dialogporten-frontend/issues/4714)) ([a46e338](https://github.com/Altinn/dialogporten-frontend/commit/a46e33827a0ef61ff7fdfffc39f37ba9b15d1eee))

## [1.181.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.180.0...v1.181.0) (2026-10-09)


### Features

* forward correspondence per email ([#4668](https://github.com/Altinn/dialogporten-frontend/issues/4668)) ([891393d](https://github.com/Altinn/dialogporten-frontend/commit/891393d2457b5da353b4d607239e84ba6769cc59))

## [1.180.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.6...v1.180.0) (2026-10-08)


### Features

* **dialogs:** show all gui actions as buttons even they exceed 2 &lt;= ([#4710](https://github.com/Altinn/dialogporten-frontend/issues/4710)) ([20f8ef8](https://github.com/Altinn/dialogporten-frontend/commit/20f8ef8eed740543301952f8116b30de9805f015))


### Bug Fixes

* **auth:** omit session credentials from Redis telemetry ([#4702](https://github.com/Altinn/dialogporten-frontend/issues/4702)) ([d561e88](https://github.com/Altinn/dialogporten-frontend/commit/d561e88f3d3a2b7c50dfd0010e0b1dd00dd847d9))

## [1.179.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.5...v1.179.6) (2026-10-08)


### Bug Fixes

* **auth:** stop in-flight requests from restoring a session after logout ([#4693](https://github.com/Altinn/dialogporten-frontend/issues/4693)) ([5750661](https://github.com/Altinn/dialogporten-frontend/commit/57506618d819acdabdd6c1f010a255366853831f))

## [1.179.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.4...v1.179.5) (2026-10-07)


### Bug Fixes

* **saved-searches:** store the parties used to fetch dialogs ([#4695](https://github.com/Altinn/dialogporten-frontend/issues/4695)) ([7380b4a](https://github.com/Altinn/dialogporten-frontend/commit/7380b4a5b400ec36d7072eccf6ca86a1461622f8))

## [1.179.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.3...v1.179.4) (2026-10-07)


### Bug Fixes

* **dialogs:** label the last-updated date in list and details ([#4691](https://github.com/Altinn/dialogporten-frontend/issues/4691)) ([54dd0fb](https://github.com/Altinn/dialogporten-frontend/commit/54dd0fb14930d787ecd7d9a7c4126f782cf45995))

## [1.179.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.2...v1.179.3) (2026-10-07)


### Bug Fixes

* configure certificate Key Vault in Bicep parameters ([#4688](https://github.com/Altinn/dialogporten-frontend/issues/4688)) ([2fc4cab](https://github.com/Altinn/dialogporten-frontend/commit/2fc4cabfa80493d1770c1195577c4add7302ca88))

## [1.179.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.1...v1.179.2) (2026-09-24)


### Bug Fixes

* **menu:** remove about new altinn link from global menu ([#4670](https://github.com/Altinn/dialogporten-frontend/issues/4670)) ([bafbdeb](https://github.com/Altinn/dialogporten-frontend/commit/bafbdeb043a1fafe5657e335e8a328871d929a82))

## [1.179.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.179.0...v1.179.1) (2026-09-24)


### Bug Fixes

* **i18n:** use British spelling in English translations ([#4666](https://github.com/Altinn/dialogporten-frontend/issues/4666)) ([7991e72](https://github.com/Altinn/dialogporten-frontend/commit/7991e720b0745c6437443962f122144265a9bc20))

## [1.179.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.178.0...v1.179.0) (2026-09-23)


### Features

* **activitylogs:** add type filter and free-text search ([#4655](https://github.com/Altinn/dialogporten-frontend/issues/4655)) ([9cb7b77](https://github.com/Altinn/dialogporten-frontend/commit/9cb7b7707e3010cf579ebb6ada7cc9d91bfbd4e1))

## [1.178.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.177.4...v1.178.0) (2026-09-22)


### Features

* **notifications:** group selected services at the top of the service list ([#4663](https://github.com/Altinn/dialogporten-frontend/issues/4663)) ([de99fc0](https://github.com/Altinn/dialogporten-frontend/commit/de99fc0c5b7ed9514ca9da0dbdc5c278d39d8b26))

## [1.177.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.177.3...v1.177.4) (2026-09-21)


### Bug Fixes

* **notifications:** distinguish dialog access check failures from denials ([#4653](https://github.com/Altinn/dialogporten-frontend/issues/4653)) ([8a774c9](https://github.com/Altinn/dialogporten-frontend/commit/8a774c9bedd7b35add87b52dd507f4d3f4388b56))

## [1.177.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.177.2...v1.177.3) (2026-09-18)


### Bug Fixes

* **notification:** calculation of height of rows in list was incorrect ([#4650](https://github.com/Altinn/dialogporten-frontend/issues/4650)) ([9ef9514](https://github.com/Altinn/dialogporten-frontend/commit/9ef9514ad62fddf405debfb5236c549d3ea9c99e))

## [1.177.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.177.1...v1.177.2) (2026-09-18)


### Bug Fixes

* **notifications:** change color of deprecated badge to neutral ([#4649](https://github.com/Altinn/dialogporten-frontend/issues/4649)) ([bbdfa8a](https://github.com/Altinn/dialogporten-frontend/commit/bbdfa8a61f73f42dcc1a9d3b4ff3080db3a2d67d))
* **notifications:** sort service resources in the BFF and change rule for flag deprecated ones ([#4647](https://github.com/Altinn/dialogporten-frontend/issues/4647)) ([4bd9f9a](https://github.com/Altinn/dialogporten-frontend/commit/4bd9f9aecd5188d6e81af7e9311c80b8f79c56d1))

## [1.177.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.177.0...v1.177.1) (2026-09-18)


### Bug Fixes

* **notifications:** expand scope of service resources for notification settings and mark expired or withdrawn ones ([#4645](https://github.com/Altinn/dialogporten-frontend/issues/4645)) ([04f2753](https://github.com/Altinn/dialogporten-frontend/commit/04f2753ff96d81ec870243b599c60823904edd69))

## [1.177.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.176.3...v1.177.0) (2026-09-18)


### Features

* Add info modal for all parties, extending 100 ([#4435](https://github.com/Altinn/dialogporten-frontend/issues/4435)) ([c4c9c1e](https://github.com/Altinn/dialogporten-frontend/commit/c4c9c1e47425ad49280ad852cc0064c9b5cd5d58))


### Bug Fixes

* **Skyra:** do not load script before consent is given ([#4644](https://github.com/Altinn/dialogporten-frontend/issues/4644)) ([ceec594](https://github.com/Altinn/dialogporten-frontend/commit/ceec5945b821f6ba86ae89649ba866b559e3b991))

## [1.176.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.176.2...v1.176.3) (2026-09-17)


### Bug Fixes

* **activitylogs:** show a message when the activity log is empty ([#4637](https://github.com/Altinn/dialogporten-frontend/issues/4637)) ([5156dfc](https://github.com/Altinn/dialogporten-frontend/commit/5156dfcb928eb95190175fd80140496faada98f0))
* **name:** update heuristics for name standardization by upgrading altinn-components to 0.73.3 ([#4635](https://github.com/Altinn/dialogporten-frontend/issues/4635)) ([27306ac](https://github.com/Altinn/dialogporten-frontend/commit/27306ac685ab9fb8a75fe1eca42b7fac104d050d))

## [1.176.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.176.1...v1.176.2) (2026-09-16)


### Bug Fixes

* **analytics:** respect cookie consent for Application Insights ([#4628](https://github.com/Altinn/dialogporten-frontend/issues/4628)) ([3b95f26](https://github.com/Altinn/dialogporten-frontend/commit/3b95f26f4635aef5ab326ea24e7598bfbcff0551))
* **notifications:** show only delivered notifications in activity log ([#4634](https://github.com/Altinn/dialogporten-frontend/issues/4634)) ([d51340c](https://github.com/Altinn/dialogporten-frontend/commit/d51340ccdac68ed3629b47cab8a55d41c33b74be))
* **skyra:** bump altinn-components to fix language in survey not properly set initially ([#4629](https://github.com/Altinn/dialogporten-frontend/issues/4629)) ([6403d5f](https://github.com/Altinn/dialogporten-frontend/commit/6403d5fcd70a0e8b8ed823069ed784d8c0626c68))
* **survey:** bump altinn-components to fix language picker bug in Skyra survey ([#4626](https://github.com/Altinn/dialogporten-frontend/issues/4626)) ([5b37f5a](https://github.com/Altinn/dialogporten-frontend/commit/5b37f5aa347094bcef26ed5fb573edc0a56aaf5f))

## [1.176.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.176.0...v1.176.1) (2026-09-11)


### Bug Fixes

* **texts:** rewrite activity log sentences in active voice ([#4618](https://github.com/Altinn/dialogporten-frontend/issues/4618)) ([685e7f6](https://github.com/Altinn/dialogporten-frontend/commit/685e7f6ae99c2d78e1378cf7c2213579d31b37ce))

## [1.176.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.175.1...v1.176.0) (2026-09-08)


### Features

* **ci:** bump manifest image tags from the deploy pipelines ([#4607](https://github.com/Altinn/dialogporten-frontend/issues/4607)) ([fd70aac](https://github.com/Altinn/dialogporten-frontend/commit/fd70aacc4491d52b4354790e58355bed7f264320))
* **dialog:** add useLabelAssignmentLog hook for the label assignment… ([#4577](https://github.com/Altinn/dialogporten-frontend/issues/4577)) ([273de9f](https://github.com/Altinn/dialogporten-frontend/commit/273de9f9b17ddf8986d0ffde3abc6955db4eec2a))

## [1.175.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.175.0...v1.175.1) (2026-09-04)


### Bug Fixes

* **ci:** tag all PRs in the deployed range for prod ([#4603](https://github.com/Altinn/dialogporten-frontend/issues/4603)) ([d4413bf](https://github.com/Altinn/dialogporten-frontend/commit/d4413bf355f086d0bd9cedfeba9e3f04b3070830))
* **skyra:** update language ([#4608](https://github.com/Altinn/dialogporten-frontend/issues/4608)) ([a482890](https://github.com/Altinn/dialogporten-frontend/commit/a4828903156ce7408e8c16441b938c97ced1ce08))

## [1.175.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.174.1...v1.175.0) (2026-09-02)


### Features

* **notifications:** show notification log entries in the dialog activity log ([#4596](https://github.com/Altinn/dialogporten-frontend/issues/4596)) ([22dd881](https://github.com/Altinn/dialogporten-frontend/commit/22dd881da42a0244b4db96ce3272c32a21824da4))

## [1.174.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.174.0...v1.174.1) (2026-09-01)


### Bug Fixes

* **scripts:** biome:fix-staged invoking missing husky binary ([#4587](https://github.com/Altinn/dialogporten-frontend/issues/4587)) ([5ee8c51](https://github.com/Altinn/dialogporten-frontend/commit/5ee8c513f66ebeb1d39fd05d4d54ad16ca3b3226))

## [1.174.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.173.3...v1.174.0) (2026-08-31)


### Features

* **notifications:** fetch notification logs behind a feature flag ([#4576](https://github.com/Altinn/dialogporten-frontend/issues/4576)) ([a500ac0](https://github.com/Altinn/dialogporten-frontend/commit/a500ac06744e37dc4086116f75957e54652286fd))

## [1.173.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.173.2...v1.173.3) (2026-08-29)


### Bug Fixes

* **header:** account selector glitch when cookie banner was open ([#4580](https://github.com/Altinn/dialogporten-frontend/issues/4580)) ([e2af804](https://github.com/Altinn/dialogporten-frontend/commit/e2af804d8755a496a57aed44705b521162108561))
* **skyra:** reload on path change ([#4582](https://github.com/Altinn/dialogporten-frontend/issues/4582)) ([2888b1e](https://github.com/Altinn/dialogporten-frontend/commit/2888b1e94e9271ba4c43fc30335386a3b65d31c9))

## [1.173.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.173.1...v1.173.2) (2026-08-28)


### Bug Fixes

* **guiAction:** re-enable gui action when the prompt is declined ([#4569](https://github.com/Altinn/dialogporten-frontend/issues/4569)) ([56f08ea](https://github.com/Altinn/dialogporten-frontend/commit/56f08ea78472db4c89394f191d9423988d44334f))
* **inbox:** add read status column to CSV export ([#4579](https://github.com/Altinn/dialogporten-frontend/issues/4579)) ([6ed043b](https://github.com/Altinn/dialogporten-frontend/commit/6ed043b9c1af2508faffc6d31a0683f48231444b))
* **inbox:** never mark the end user's own transmissions as unread even though list of activities is empty ([#4567](https://github.com/Altinn/dialogporten-frontend/issues/4567)) ([a0fbdf8](https://github.com/Altinn/dialogporten-frontend/commit/a0fbdf870d242e6f2f07e44791a093bc8dd4891b))
* **inbox:** show a notice when more than 20 service owners are selected ([#4578](https://github.com/Altinn/dialogporten-frontend/issues/4578)) ([64ffaa7](https://github.com/Altinn/dialogporten-frontend/commit/64ffaa73b24de495117f5008bee8f7ac8587be70))

## [1.173.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.173.0...v1.173.1) (2026-08-20)


### Bug Fixes

* **bff:** filter invalid resource URNs from the curated service list ([#4559](https://github.com/Altinn/dialogporten-frontend/issues/4559)) ([13b7e6b](https://github.com/Altinn/dialogporten-frontend/commit/13b7e6bf675a516e646a1f2a7461cd28af5e6b73))
* **header:** bump altinn-components to 0.72.2 to fix inect header while drawer is open ([#4561](https://github.com/Altinn/dialogporten-frontend/issues/4561)) ([1b961ec](https://github.com/Altinn/dialogporten-frontend/commit/1b961ec8ef67554b15d14e174f740440fb754115))

## [1.173.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.172.4...v1.173.0) (2026-08-19)


### Features

* add Skyra survey and cookie banner behind global.enableSkyra ([#4550](https://github.com/Altinn/dialogporten-frontend/issues/4550)) ([01ffc8e](https://github.com/Altinn/dialogporten-frontend/commit/01ffc8e5a668423acb2fa523364193cbbf87cf90))


### Bug Fixes

* **inbox:** match service owner filter search on org code ([#4553](https://github.com/Altinn/dialogporten-frontend/issues/4553)) ([0bc698b](https://github.com/Altinn/dialogporten-frontend/commit/0bc698b01dac7532657394261c95e485f23b11c1))

## [1.172.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.172.3...v1.172.4) (2026-08-18)


### Bug Fixes

* **inbox:** restyle export as a download action below the list ([#4548](https://github.com/Altinn/dialogporten-frontend/issues/4548)) ([447dc9f](https://github.com/Altinn/dialogporten-frontend/commit/447dc9fc1e81a31bc00dd3bc96b3726f2be8b274))

## [1.172.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.172.2...v1.172.3) (2026-08-17)


### Bug Fixes

* **fce:** content is nullable for url - needs guard ([f57610b](https://github.com/Altinn/dialogporten-frontend/commit/f57610b0b17fc5c94a7e69500b0813391d95ec59))

## [1.172.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.172.1...v1.172.2) (2026-08-14)


### Bug Fixes

* reloads the FCE if URL changes via DIALOG_UPDATED ([#4543](https://github.com/Altinn/dialogporten-frontend/issues/4543)) ([b1efe40](https://github.com/Altinn/dialogporten-frontend/commit/b1efe40f1772800593c450a094d3cc5692e26f45))

## [1.172.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.172.0...v1.172.1) (2026-08-14)


### Bug Fixes

* **inbox:** split sender into service owner and stated sender name ([#4541](https://github.com/Altinn/dialogporten-frontend/issues/4541)) ([e555e34](https://github.com/Altinn/dialogporten-frontend/commit/e555e34d40a4713b5eaaf64d16940e4af6676929))

## [1.172.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.171.1...v1.172.0) (2026-08-13)


### Features

* **fce:** send the end user time zone as a Prefer header on content reference requests ([#4516](https://github.com/Altinn/dialogporten-frontend/issues/4516)) ([35dd093](https://github.com/Altinn/dialogporten-frontend/commit/35dd093326176d172f03eb88d449513a1a3031c1))


### Bug Fixes

* **attachments:** revert same-tab workaround for Firefox for iOS ([#4535](https://github.com/Altinn/dialogporten-frontend/issues/4535)) ([a6b5bd6](https://github.com/Altinn/dialogporten-frontend/commit/a6b5bd64f6c421b8d71bb7f27fc224287c138516))
* **inbox:** move CSV export below the list and add org number column ([#4540](https://github.com/Altinn/dialogporten-frontend/issues/4540)) ([cee97da](https://github.com/Altinn/dialogporten-frontend/commit/cee97da7d8be6f1a653950e9f6e398414d4bcb8b))

## [1.171.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.171.0...v1.171.1) (2026-08-11)


### Bug Fixes

* **attachments:** open attachments in same tab on Firefox for iOS ([#4491](https://github.com/Altinn/dialogporten-frontend/issues/4491)) ([7dcb630](https://github.com/Altinn/dialogporten-frontend/commit/7dcb6304a09805a34014dbf1b6fc3cf79cfefb1b))

## [1.171.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.170.1...v1.171.0) (2026-08-07)


### Features

* **inbox:** export search results to CSV ([#4525](https://github.com/Altinn/dialogporten-frontend/issues/4525)) ([e2b68a8](https://github.com/Altinn/dialogporten-frontend/commit/e2b68a8e078d58ad637b482efb331193b3aa7deb))

## [1.170.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.170.0...v1.170.1) (2026-08-05)


### Bug Fixes

* **a11y:** render GET gui actions as links instead of buttons ([#4517](https://github.com/Altinn/dialogporten-frontend/issues/4517)) ([cadb487](https://github.com/Altinn/dialogporten-frontend/commit/cadb4874ee5cbf60a15f1efd86d199806131af8c))

## [1.170.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.169.1...v1.170.0) (2026-08-04)


### Features

* **fce:** update embedded content when the user changes language ([#4504](https://github.com/Altinn/dialogporten-frontend/issues/4504)) ([77ea335](https://github.com/Altinn/dialogporten-frontend/commit/77ea335e1b61f4de593e10ac234f1bd371e3006a))

## [1.169.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.169.0...v1.169.1) (2026-07-28)


### Bug Fixes

* **bff:** avoid duplicate key error when creating profile concurrently ([#4500](https://github.com/Altinn/dialogporten-frontend/issues/4500)) ([e39f04f](https://github.com/Altinn/dialogporten-frontend/commit/e39f04f0dfce5e4ae5b9dd9afa764745ce9d4730))
* **profile:** saved search improvements ([#4502](https://github.com/Altinn/dialogporten-frontend/issues/4502)) ([7501eb3](https://github.com/Altinn/dialogporten-frontend/commit/7501eb36c9dfea21f36bd8330301c4cb1558eecf))

## [1.169.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.168.0...v1.169.0) (2026-07-24)


### Features

* return to the originating list after moving a dialog ([#4490](https://github.com/Altinn/dialogporten-frontend/issues/4490)) ([6388960](https://github.com/Altinn/dialogporten-frontend/commit/6388960c4a7ccff0ac9f21e3a81734eb07b4397c))


### Bug Fixes

* **dialog:** bump to 0.68.18 of alitnn-components that fixes buttons in DialogBody render on top of the global menu ([#4493](https://github.com/Altinn/dialogporten-frontend/issues/4493)) ([ffd2dfd](https://github.com/Altinn/dialogporten-frontend/commit/ffd2dfdf586a55af4439e3e102666875ed95400d))
* **frontend:** drop App Insights exceptions from browser-injected scripts ([#4481](https://github.com/Altinn/dialogporten-frontend/issues/4481)) ([c6fe343](https://github.com/Altinn/dialogporten-frontend/commit/c6fe343def0ef0e0c8768de3dcee053ce7fac0b5))

## [1.168.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.167.0...v1.168.0) (2026-07-17)


### Features

* Hide parties related settings if single user is logged in ([#4447](https://github.com/Altinn/dialogporten-frontend/issues/4447)) ([3f81eda](https://github.com/Altinn/dialogporten-frontend/commit/3f81eda79d7b525594d558d5bce5ee9f4cbdc696))
* Move dialog details modal triggers, update AC ([#4457](https://github.com/Altinn/dialogporten-frontend/issues/4457)) ([7a30a8e](https://github.com/Altinn/dialogporten-frontend/commit/7a30a8eb184ccd5991a513cdcd2c4b97e0625826))


### Bug Fixes

* **bff:** gzip GraphQL responses larger than 10 kB ([#4477](https://github.com/Altinn/dialogporten-frontend/issues/4477)) ([8897000](https://github.com/Altinn/dialogporten-frontend/commit/8897000e6847b4bcc5e76e563d190826c86967b3))
* Restore SI sms feature flag guard ([#4451](https://github.com/Altinn/dialogporten-frontend/issues/4451)) ([996f432](https://github.com/Altinn/dialogporten-frontend/commit/996f4324272f88a7406cf459fb3c89d4954adf29))

## [1.167.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.166.2...v1.167.0) (2026-07-10)


### Features

* Add help pages to side meny and mobile, support languag ([#4442](https://github.com/Altinn/dialogporten-frontend/issues/4442)) ([7a2292f](https://github.com/Altinn/dialogporten-frontend/commit/7a2292f14aa8505bd22ecd5c224657400fd10a37))


### Bug Fixes

* **docker:** upgrade Traefik to v3.6.2 for Docker 29.x support ([#4421](https://github.com/Altinn/dialogporten-frontend/issues/4421)) ([397b9be](https://github.com/Altinn/dialogporten-frontend/commit/397b9bec493ded989d49effe0fc519fd13440af8))
* Move help links to a separate group ([#4445](https://github.com/Altinn/dialogporten-frontend/issues/4445)) ([ce49260](https://github.com/Altinn/dialogporten-frontend/commit/ce4926071fa2aac2c5a5bc5d02d6e3b6fa64d8cc))


### Performance Improvements

* **frontend:** stabilize account selector inputs, add parties benchmark ([#4446](https://github.com/Altinn/dialogporten-frontend/issues/4446)) ([7f2d67e](https://github.com/Altinn/dialogporten-frontend/commit/7f2d67ec1fb245cc9be267ac8241e0c0e58a29a0))

## [1.166.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.166.1...v1.166.2) (2026-07-03)


### Bug Fixes

* **frontend:** stable key for TimelineSegment ([#4422](https://github.com/Altinn/dialogporten-frontend/issues/4422)) ([0338486](https://github.com/Altinn/dialogporten-frontend/commit/03384864876c261e9be0609dbc838c6a23174190))
* **profile:** clarify that allowed letters for username follows the pattern A-Z ([#4429](https://github.com/Altinn/dialogporten-frontend/issues/4429)) ([c926ae2](https://github.com/Altinn/dialogporten-frontend/commit/c926ae29ed1b1e888fb73e4a28eedab88a2b3506))

## [1.166.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.166.0...v1.166.1) (2026-07-03)


### Bug Fixes

* **frontend:** disable parties with hasOnlyAccessToSubParties in parties overview ([#4426](https://github.com/Altinn/dialogporten-frontend/issues/4426)) ([e3f8eba](https://github.com/Altinn/dialogporten-frontend/commit/e3f8ebafd9d4ca881d49c2fbfb8bc4c1293d3f4a))

## [1.166.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.165.0...v1.166.0) (2026-07-03)


### Features

* Add access-management link in addresses modal under profile ([#4420](https://github.com/Altinn/dialogporten-frontend/issues/4420)) ([8c27888](https://github.com/Altinn/dialogporten-frontend/commit/8c27888feb0f3ced24d301cb4096805866e36d26))

## [1.165.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.164.0...v1.165.0) (2026-07-02)


### Features

* **profile:** add username management ([#4406](https://github.com/Altinn/dialogporten-frontend/issues/4406)) ([839708c](https://github.com/Altinn/dialogporten-frontend/commit/839708cdf416dd01195bde4a5734ffff583afeff))


### Bug Fixes

* **bff:** fail fast when Maskinporten JWK is missing 'kid' ([#4412](https://github.com/Altinn/dialogporten-frontend/issues/4412)) ([76572e4](https://github.com/Altinn/dialogporten-frontend/commit/76572e4e2d3b51c4c14693cbc118de0db67ae070))
* **ci:** add word to comment to force infra deploy ([#4416](https://github.com/Altinn/dialogporten-frontend/issues/4416)) ([49ef0d9](https://github.com/Altinn/dialogporten-frontend/commit/49ef0d9bb10d8bfe9043f1bea485948fa13d3646))
* **ci:** make source map upload succeed on workflow rerun ([#4410](https://github.com/Altinn/dialogporten-frontend/issues/4410)) ([ddcf92c](https://github.com/Altinn/dialogporten-frontend/commit/ddcf92c4cf95f5d539c30272a5d9e069e1a165cf))
* Update all orgs lable to just Organizations ([#4408](https://github.com/Altinn/dialogporten-frontend/issues/4408)) ([592c8d4](https://github.com/Altinn/dialogporten-frontend/commit/592c8d42d2fc1faee3d50d6ac31e05befbdd0072))

## [1.164.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.163.3...v1.164.0) (2026-06-30)


### Features

* Profil notifications, remove badge, update texts, add bekreft badge to input ([#4405](https://github.com/Altinn/dialogporten-frontend/issues/4405)) ([ae2c4da](https://github.com/Altinn/dialogporten-frontend/commit/ae2c4da38169b83edc5f30ecc95f32e5a1840744))

## [1.163.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.163.2...v1.163.3) (2026-06-29)


### Bug Fixes

* adapt dueAt to new DialogMetadataDueAtProps and add color logic ([#4390](https://github.com/Altinn/dialogporten-frontend/issues/4390)) ([4d153bc](https://github.com/Altinn/dialogporten-frontend/commit/4d153bc6fec5fd0549ec5269b083bb9ff10cf526))

## [1.163.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.163.1...v1.163.2) (2026-06-19)


### Bug Fixes

* remove Altinn2ActiveSchemasNotification and enableAltinn2Messages flag ([#4388](https://github.com/Altinn/dialogporten-frontend/issues/4388)) ([1ddb128](https://github.com/Altinn/dialogporten-frontend/commit/1ddb128984aa6ea6613169171a39f5a627137fef))

## [1.163.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.163.0...v1.163.1) (2026-06-19)


### Bug Fixes

* **infra:** lock down source maps storage account to Entra-only access ([#4378](https://github.com/Altinn/dialogporten-frontend/issues/4378)) ([d9827ab](https://github.com/Altinn/dialogporten-frontend/commit/d9827ab4e6c640e17aa7ed53c94e2a4eea11c4b9))
* **wcag:** reset focus to top of page on route change ([#4386](https://github.com/Altinn/dialogporten-frontend/issues/4386)) ([7dc67ea](https://github.com/Altinn/dialogporten-frontend/commit/7dc67ea7fb6c01d43fc8e10b7c5de0b6e2c6ed7e))

## [1.163.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.8...v1.163.0) (2026-06-18)


### Features

* Update banner info and color after 20 june ([#4382](https://github.com/Altinn/dialogporten-frontend/issues/4382)) ([08b168b](https://github.com/Altinn/dialogporten-frontend/commit/08b168b4c08e810bec2ebf76709317b71539ce3f))

## [1.162.8](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.7...v1.162.8) (2026-06-18)


### Bug Fixes

* add Popover API polyfill for unsupported browsers ([#4379](https://github.com/Altinn/dialogporten-frontend/issues/4379)) ([34bc822](https://github.com/Altinn/dialogporten-frontend/commit/34bc822ba0d0045944031c4a14a6b96cdb35c146))

## [1.162.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.6...v1.162.7) (2026-06-18)


### Bug Fixes

* **wcag:** focus should return to context menu trigger button on dismiss dialog content opened from context menu ([#4376](https://github.com/Altinn/dialogporten-frontend/issues/4376)) ([a12e018](https://github.com/Altinn/dialogporten-frontend/commit/a12e0185a55e6073d5864b3a32e785bc51d0a391))

## [1.162.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.5...v1.162.6) (2026-06-17)


### Bug Fixes

* avatar for recipient in dialog details ([#4371](https://github.com/Altinn/dialogporten-frontend/issues/4371)) ([998d31e](https://github.com/Altinn/dialogporten-frontend/commit/998d31efbddababb54a2813deeef0e9db6db8afb))

## [1.162.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.4...v1.162.5) (2026-06-17)


### Bug Fixes

* **profile:** update color scheme to be similar to inbox ([#4368](https://github.com/Altinn/dialogporten-frontend/issues/4368)) ([43265f7](https://github.com/Altinn/dialogporten-frontend/commit/43265f773442d8e235e085aa9ccd092d39886ef2))

## [1.162.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.3...v1.162.4) (2026-06-17)


### Bug Fixes

* **wcag:** bump to altinn-components 0.68.2 for wcag improvements to … ([#4358](https://github.com/Altinn/dialogporten-frontend/issues/4358)) ([d0fb002](https://github.com/Altinn/dialogporten-frontend/commit/d0fb002cddd0484ca0c48b38d4dd360fa72ca45b))

## [1.162.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.2...v1.162.3) (2026-06-15)


### Bug Fixes

* **ci:** failing playwright tests ([#4354](https://github.com/Altinn/dialogporten-frontend/issues/4354)) ([363d97a](https://github.com/Altinn/dialogporten-frontend/commit/363d97a83f3b0f57ec8a6e0c97a9b4f2de87a420))

## [1.162.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.1...v1.162.2) (2026-06-15)


### Bug Fixes

* **contextmenu:** correct color on context menu in dialog details ([#4350](https://github.com/Altinn/dialogporten-frontend/issues/4350)) ([9d925f7](https://github.com/Altinn/dialogporten-frontend/commit/9d925f7e76ea71f3cc66d1ffe546c6fc23f12d1c))
* **inbox:** group dialogs when more than one party is applicable ([#4349](https://github.com/Altinn/dialogporten-frontend/issues/4349)) ([9f040c9](https://github.com/Altinn/dialogporten-frontend/commit/9f040c91b8d8f50bdc97609c95247135dd1f5df6))
* **wcag:** unique context menu item ids so screen readers read every dialog's menu ([#4348](https://github.com/Altinn/dialogporten-frontend/issues/4348)) ([e985a98](https://github.com/Altinn/dialogporten-frontend/commit/e985a982ad8121c85a57e5f29721b2af95c604b8))

## [1.162.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.162.0...v1.162.1) (2026-06-12)


### Bug Fixes

* **wcag:** missing aria description for switches in profile settings + remove redundant title from global menu button ([#4343](https://github.com/Altinn/dialogporten-frontend/issues/4343)) ([a1a6ede](https://github.com/Altinn/dialogporten-frontend/commit/a1a6edeb5b45ad78da5006e4f3fea25f532f1287))

## [1.162.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.161.0...v1.162.0) (2026-06-10)


### Features

* Single services new design ([#4325](https://github.com/Altinn/dialogporten-frontend/issues/4325)) ([3f45a06](https://github.com/Altinn/dialogporten-frontend/commit/3f45a061fb764e8cc3fd115c81713106b189df97))


### Bug Fixes

* **dialog-details:** place 'Om fullmakt og tjeneste' at bottom of context menu ([#4333](https://github.com/Altinn/dialogporten-frontend/issues/4333)) ([bd3e603](https://github.com/Altinn/dialogporten-frontend/commit/bd3e603fbcc9681219d30ff0b052cd6fe4757ba9))
* Profile headers level and aria hidden on line dividers ([#4336](https://github.com/Altinn/dialogporten-frontend/issues/4336)) ([047e5b6](https://github.com/Altinn/dialogporten-frontend/commit/047e5b69f24148d6454b28e27dbd361d67a0e147))
* **toolbar:** add missing titles for mobile drawer for filter in profile and inbox ([#4337](https://github.com/Altinn/dialogporten-frontend/issues/4337)) ([07da47f](https://github.com/Altinn/dialogporten-frontend/commit/07da47f6ae0340b09594cb3b1f2e170640fc3542))

## [1.161.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.160.2...v1.161.0) (2026-06-09)


### Features

* **inbox:** support all persons filter ([#4312](https://github.com/Altinn/dialogporten-frontend/issues/4312)) ([1bafbac](https://github.com/Altinn/dialogporten-frontend/commit/1bafbacf8074b9cb499f5f7602bea51ce49ab387))

## [1.160.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.160.1...v1.160.2) (2026-06-09)


### Bug Fixes

* **layout:** content in desktop was clipped when opening global menu ([#4326](https://github.com/Altinn/dialogporten-frontend/issues/4326)) ([5c6002e](https://github.com/Altinn/dialogporten-frontend/commit/5c6002e026a2582ba2ff1c371374ee17085d5016))

## [1.160.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.160.0...v1.160.1) (2026-06-09)


### Bug Fixes

* **bff:** align OpenTelemetry versions to stop trace-export crash ([#4321](https://github.com/Altinn/dialogporten-frontend/issues/4321)) ([12ac511](https://github.com/Altinn/dialogporten-frontend/commit/12ac5110ceaed3411457d9f3096cbd17b69a9c8c))
* **bff:** decrypt person identifier before Altinn 2 messages call ([#4322](https://github.com/Altinn/dialogporten-frontend/issues/4322)) ([cbd0d4e](https://github.com/Altinn/dialogporten-frontend/commit/cbd0d4e6e2ee4fe9174028b5f235b560515b4c07))

## [1.160.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.159.2...v1.160.0) (2026-06-08)


### Features

* Feature flag for floating booble ([#4318](https://github.com/Altinn/dialogporten-frontend/issues/4318)) ([9e0de63](https://github.com/Altinn/dialogporten-frontend/commit/9e0de6376fe9edc0d92657ae6ddd888f501e1583))

## [1.159.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.159.1...v1.159.2) (2026-06-08)


### Bug Fixes

* **header:** glitches on Safari / iOS ([#4316](https://github.com/Altinn/dialogporten-frontend/issues/4316)) ([11a7619](https://github.com/Altinn/dialogporten-frontend/commit/11a7619be53a291b9972bfb4720308a638b7d162))

## [1.159.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.159.0...v1.159.1) (2026-06-08)


### Bug Fixes

* Bump ac v67.5, fix docesaurus and wave errors ([#4309](https://github.com/Altinn/dialogporten-frontend/issues/4309)) ([9bf6af3](https://github.com/Altinn/dialogporten-frontend/commit/9bf6af36b3e41db0c56a6e257c9f103fd9c920f0))

## [1.159.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.5...v1.159.0) (2026-06-05)


### Features

* source filter service resources from Dialogporten ([#4304](https://github.com/Altinn/dialogporten-frontend/issues/4304)) ([235176e](https://github.com/Altinn/dialogporten-frontend/commit/235176e24135215c37b080ad8d5bf58826459f01))

## [1.158.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.4...v1.158.5) (2026-06-05)


### Bug Fixes

* **inbox:** correct party/service limit handling to avoid blank inbox ([#4305](https://github.com/Altinn/dialogporten-frontend/issues/4305)) ([3396c2d](https://github.com/Altinn/dialogporten-frontend/commit/3396c2d990813aa0b0cb7188844df610a56e13d0))

## [1.158.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.3...v1.158.4) (2026-06-04)


### Bug Fixes

* **deps:** update dependency @opentelemetry/sdk-node to v0.217.0 [security] ([#4136](https://github.com/Altinn/dialogporten-frontend/issues/4136)) ([705ded2](https://github.com/Altinn/dialogporten-frontend/commit/705ded2f6286c1bef0591efea02003def8616cf5))

## [1.158.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.2...v1.158.3) (2026-06-04)


### Bug Fixes

* **toolbar:** user should have 5 or more selectable options in accoun… ([#4299](https://github.com/Altinn/dialogporten-frontend/issues/4299)) ([2f7ba73](https://github.com/Altinn/dialogporten-frontend/commit/2f7ba732732fc2d8a615cd94928ec9da2a001cc9))

## [1.158.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.1...v1.158.2) (2026-06-04)


### Bug Fixes

* **modal:** dismissable modals eagerly close on key press ([#4296](https://github.com/Altinn/dialogporten-frontend/issues/4296)) ([7097334](https://github.com/Altinn/dialogporten-frontend/commit/7097334dcbfd780b708ca3af9bb08f87e4e9e871))

## [1.158.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.158.0...v1.158.1) (2026-06-03)


### Bug Fixes

* **inbox:** clear stale dialogs when switching to org with &gt;100 subunits ([#4289](https://github.com/Altinn/dialogporten-frontend/issues/4289)) ([ad537d0](https://github.com/Altinn/dialogporten-frontend/commit/ad537d01b41fe347d28926fd5751f86c17c7966d))

## [1.158.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.11...v1.158.0) (2026-06-03)


### Features

* **dialog:** add access info modal with service and authorization details ([#4245](https://github.com/Altinn/dialogporten-frontend/issues/4245)) ([4bd43f9](https://github.com/Altinn/dialogporten-frontend/commit/4bd43f98dfbbb85fd145c862f4c491694e04c54a))


### Bug Fixes

* **contextmenu:** button disappears on context menu open ([#4287](https://github.com/Altinn/dialogporten-frontend/issues/4287)) ([05bfccb](https://github.com/Altinn/dialogporten-frontend/commit/05bfccb4e7e85399e533082d0e57bbf24e234917))

## [1.157.11](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.10...v1.157.11) (2026-06-03)


### Bug Fixes

* **header:** hide search in account selector when 5 &lt;= parties ([#4279](https://github.com/Altinn/dialogporten-frontend/issues/4279)) ([a6ee648](https://github.com/Altinn/dialogporten-frontend/commit/a6ee648265104b896d5e82431e480edb0c1889e0))

## [1.157.10](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.9...v1.157.10) (2026-06-02)


### Bug Fixes

* Remove beta label and warning banner color ff ([#4271](https://github.com/Altinn/dialogporten-frontend/issues/4271)) ([def1e80](https://github.com/Altinn/dialogporten-frontend/commit/def1e80d0b57f265ac15ee691dfb7ec2bd894ad1))
* **search:** split and unquote search terms consistently ([#4274](https://github.com/Altinn/dialogporten-frontend/issues/4274)) ([58e2045](https://github.com/Altinn/dialogporten-frontend/commit/58e204562d01b809338bad53853ddabf723f8c5d))

## [1.157.9](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.8...v1.157.9) (2026-06-02)


### Bug Fixes

* **toolbar:** add html title for service resource title in order to se full title ([#4269](https://github.com/Altinn/dialogporten-frontend/issues/4269)) ([a51dc80](https://github.com/Altinn/dialogporten-frontend/commit/a51dc80a230affb4b7f35da2ad23af2d39889018))

## [1.157.8](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.7...v1.157.8) (2026-06-01)


### Bug Fixes

* **forms:** consolidate validation on input fields ([#4254](https://github.com/Altinn/dialogporten-frontend/issues/4254)) ([62ca767](https://github.com/Altinn/dialogporten-frontend/commit/62ca7673a6afddcddd8bada515f6e43c9cc69796))
* **snackbar:** cap visible to 3 snacks and fade older ones ([#4261](https://github.com/Altinn/dialogporten-frontend/issues/4261)) ([b088f17](https://github.com/Altinn/dialogporten-frontend/commit/b088f1795ebb3bf4f9801835f2f868db0cb0587a))

## [1.157.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.6...v1.157.7) (2026-06-01)


### Bug Fixes

* **ci:** always build docker images on release ([#4264](https://github.com/Altinn/dialogporten-frontend/issues/4264)) ([2f63489](https://github.com/Altinn/dialogporten-frontend/commit/2f634891f8a55c76c626d0a912add71d3521371e))

## [1.157.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.5...v1.157.6) (2026-06-01)


### Bug Fixes

* **docs:** update docs to force new release ([4aa3f9e](https://github.com/Altinn/dialogporten-frontend/commit/4aa3f9e78c885e748f8be4f8249bfc582d2b16d7))

## [1.157.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.4...v1.157.5) (2026-06-01)


### Bug Fixes

* **docs:** add explicit date to maintainers blog post to fix CI docker build ([8569a8c](https://github.com/Altinn/dialogporten-frontend/commit/8569a8cc32052fb59cd4e3789404c34bc7f5a08e))

## [1.157.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.3...v1.157.4) (2026-06-01)


### Bug Fixes

* **deps:** update dependency @fastify/otel to v0.18.1 ([#4109](https://github.com/Altinn/dialogporten-frontend/issues/4109)) ([ecdadc1](https://github.com/Altinn/dialogporten-frontend/commit/ecdadc12632b12b476b40fabd822b115e3ac05b1))

## [1.157.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.2...v1.157.3) (2026-06-01)


### Bug Fixes

* **a11y:** add accessible labels to toolbar search inputs ([#4257](https://github.com/Altinn/dialogporten-frontend/issues/4257)) ([576db56](https://github.com/Altinn/dialogporten-frontend/commit/576db56a7afc2c8da9fbc17b996058e631a471b9))
* **deps:** update dependency @opentelemetry/instrumentation to v0.218.0 ([#4197](https://github.com/Altinn/dialogporten-frontend/issues/4197)) ([8349a5d](https://github.com/Altinn/dialogporten-frontend/commit/8349a5d4a265944e202d24262947d8d5c82a348b))

## [1.157.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.1...v1.157.2) (2026-05-29)


### Bug Fixes

* **inbox:** hide search scope selector in archive and bin view ([#4252](https://github.com/Altinn/dialogporten-frontend/issues/4252)) ([bad28d7](https://github.com/Altinn/dialogporten-frontend/commit/bad28d7a8fd3764c7215af22a243ca375d0aa0db))

## [1.157.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.157.0...v1.157.1) (2026-05-29)


### Bug Fixes

* **globalmenu:** inbox item not selected when subfolder is selected ([#4248](https://github.com/Altinn/dialogporten-frontend/issues/4248)) ([550680e](https://github.com/Altinn/dialogporten-frontend/commit/550680ea389209a6f4671b96e62825cbe6f0a014))

## [1.157.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.156.1...v1.157.0) (2026-05-29)


### Features

* Add feature flag to hide all A2 links ([#4246](https://github.com/Altinn/dialogporten-frontend/issues/4246)) ([541bae7](https://github.com/Altinn/dialogporten-frontend/commit/541bae7c727a14ee878e3bfe75d9afe465a6d500))


### Bug Fixes

* **modal:** remove redundant helper text for title change for saved search ([#4238](https://github.com/Altinn/dialogporten-frontend/issues/4238)) ([945423b](https://github.com/Altinn/dialogporten-frontend/commit/945423befbadebf7c3f0f354057f3d67642c0152))

## [1.156.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.156.0...v1.156.1) (2026-05-27)


### Bug Fixes

* **inbox:** emphasize expired item.dueAt even stronger ([#4234](https://github.com/Altinn/dialogporten-frontend/issues/4234)) ([ffa7b0f](https://github.com/Altinn/dialogporten-frontend/commit/ffa7b0ff6b42ceb5ffb9952bd97a89a1b838da55))

## [1.156.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.155.0...v1.156.0) (2026-05-27)


### Features

* SI sms verification ([#4230](https://github.com/Altinn/dialogporten-frontend/issues/4230)) ([cb4d6f4](https://github.com/Altinn/dialogporten-frontend/commit/cb4d6f40d9f56acbae52f40cf5580da3d8c43a58))

## [1.155.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.154.1...v1.155.0) (2026-05-27)


### Features

* **si:** add support for forwaring SI email account to route for connecting account to old Altinn 2 legacy account ([#4214](https://github.com/Altinn/dialogporten-frontend/issues/4214)) ([3c4051c](https://github.com/Altinn/dialogporten-frontend/commit/3c4051c0e3cd6f5f833de241164d5c1011e97a41))

## [1.154.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.154.0...v1.154.1) (2026-05-27)


### Bug Fixes

* Bump ac v63.8, fix aria current ([#4228](https://github.com/Altinn/dialogporten-frontend/issues/4228)) ([fccb2c7](https://github.com/Altinn/dialogporten-frontend/commit/fccb2c74c3efeace1241f4d7f3614eb1cd5fd5bc))
* **inbox:** avoid nested &lt;p&gt; in empty-state description ([#4224](https://github.com/Altinn/dialogporten-frontend/issues/4224)) ([b4b306e](https://github.com/Altinn/dialogporten-frontend/commit/b4b306e0cf18ca26430f1f5ec8d5269de2242aec))

## [1.154.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.153.0...v1.154.0) (2026-05-27)


### Features

* **bff:** encrypt person URNs in GraphQL responses ([#4170](https://github.com/Altinn/dialogporten-frontend/issues/4170)) ([c3b4d41](https://github.com/Altinn/dialogporten-frontend/commit/c3b4d41be897484da2a6d31f6e8787a08f88b653))

## [1.153.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.5...v1.153.0) (2026-05-26)


### Features

* Feature flag for beta label and banner color ([#4216](https://github.com/Altinn/dialogporten-frontend/issues/4216)) ([fbe42e0](https://github.com/Altinn/dialogporten-frontend/commit/fbe42e01eeaa5e42ea969bf23715e2d1625d31f6))


### Bug Fixes

* **dialog:** emphasize dueAt in dialog list item ([#4221](https://github.com/Altinn/dialogporten-frontend/issues/4221)) ([4380757](https://github.com/Altinn/dialogporten-frontend/commit/43807572104f1cb14eb0406d56b11a84036a61a7))

## [1.152.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.4...v1.152.5) (2026-05-25)


### Bug Fixes

* **SearchField:** restore collapsible behavior with &lt;ds-field&gt; custom element by bumping altinn-components to 0.63.6 ([729031c](https://github.com/Altinn/dialogporten-frontend/commit/729031ca93bc5d42b242e705819d8bd767f60726))

## [1.152.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.3...v1.152.4) (2026-05-23)


### Bug Fixes

* **i18n:** add title and parties.subunit.change_label translation to subunit selector on mobile ([#4211](https://github.com/Altinn/dialogporten-frontend/issues/4211)) ([ea77ee3](https://github.com/Altinn/dialogporten-frontend/commit/ea77ee3f5d8dd69dcf796c9b4bd47fd33e78e0f8))

## [1.152.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.2...v1.152.3) (2026-05-22)


### Bug Fixes

* **header:** bump altinn-components to 0.63.5, fixes header scroll is… ([#4208](https://github.com/Altinn/dialogporten-frontend/issues/4208)) ([6ca78b4](https://github.com/Altinn/dialogporten-frontend/commit/6ca78b480b319458f1f2eac128e925d25d635e69))

## [1.152.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.1...v1.152.2) (2026-05-22)


### Bug Fixes

* **e2e:** update profile and saved-search tests for new flows ([#4204](https://github.com/Altinn/dialogporten-frontend/issues/4204)) ([03b0ced](https://github.com/Altinn/dialogporten-frontend/commit/03b0cedad5e935fbe8f74d1d537080fb2c2d98d4))
* **parties:** only virtualize party lists with more than 20 items which avoids virtualization overhead for small party lists in the global ([#4203](https://github.com/Altinn/dialogporten-frontend/issues/4203)) ([bcc38ae](https://github.com/Altinn/dialogporten-frontend/commit/bcc38ae351baebc216ac4eb26bc82e83b183db77))

## [1.152.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.152.0...v1.152.1) (2026-05-21)


### Bug Fixes

* **attachments:** show HTML attachments as link and open in same window ([#4200](https://github.com/Altinn/dialogporten-frontend/issues/4200)) ([784a427](https://github.com/Altinn/dialogporten-frontend/commit/784a4270c574b1298889427dba0fc693adde3b21))

## [1.152.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.151.1...v1.152.0) (2026-05-20)


### Features

* **savedsearch:** defer save until modal submit and add edit/delete modal ([#4190](https://github.com/Altinn/dialogporten-frontend/issues/4190)) ([c254197](https://github.com/Altinn/dialogporten-frontend/commit/c254197547d07000d4a6ad018067318293e107d5))

## [1.151.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.151.0...v1.151.1) (2026-05-20)


### Bug Fixes

* **savedsearches:** sort named searches A–Z, unnamed by date desc ([#4186](https://github.com/Altinn/dialogporten-frontend/issues/4186)) ([a950de0](https://github.com/Altinn/dialogporten-frontend/commit/a950de0559d5ed132cb37f4aafdfa77436bc8120))

## [1.151.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.6...v1.151.0) (2026-05-20)


### Features

* **bff:** add AAD workload-identity DB auth path ([#4133](https://github.com/Altinn/dialogporten-frontend/issues/4133)) ([e99ed0d](https://github.com/Altinn/dialogporten-frontend/commit/e99ed0d29ba2c766245c201136cc98e01fcb771a))


### Bug Fixes

* **profile:** proper validation for email before saving ([#4180](https://github.com/Altinn/dialogporten-frontend/issues/4180)) ([3889f78](https://github.com/Altinn/dialogporten-frontend/commit/3889f78ae21ff873a005245440a657d215a320d9))
* **savedsearch:** missing texts and prope navigation to route where the saved search was made ([#4185](https://github.com/Altinn/dialogporten-frontend/issues/4185)) ([0a10a50](https://github.com/Altinn/dialogporten-frontend/commit/0a10a50cd64aec3d7f0a302312cb3d8cbd17471f))

## [1.150.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.5...v1.150.6) (2026-05-19)


### Bug Fixes

* **profile:** check to determine whether email already is verified is case sensitive ([#4177](https://github.com/Altinn/dialogporten-frontend/issues/4177)) ([a841334](https://github.com/Altinn/dialogporten-frontend/commit/a8413343f6b5cf949af2784e21d02dc0e07ba6e7))
* **profile:** speed up settings build for users with many parties ([#4175](https://github.com/Altinn/dialogporten-frontend/issues/4175)) ([4f1968e](https://github.com/Altinn/dialogporten-frontend/commit/4f1968ec060a77e0cc7089361752d5e26d8b3e5c))

## [1.150.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.4...v1.150.5) (2026-05-19)


### Bug Fixes

* **profile:** misc improvements to texts and states in settings ([#4172](https://github.com/Altinn/dialogporten-frontend/issues/4172)) ([5211f27](https://github.com/Altinn/dialogporten-frontend/commit/5211f274d02c1df79c50831741977213cd906504))

## [1.150.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.3...v1.150.4) (2026-05-18)


### Bug Fixes

* **i18n:** re-add self_identified_email_user contact profile string ([ddd3644](https://github.com/Altinn/dialogporten-frontend/commit/ddd364423c7ed9e3e01034d44a6a5ce601a8871e))

## [1.150.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.2...v1.150.3) (2026-05-18)


### Bug Fixes

* **saved-searches:** set edit modal input value to current title of saved search ([#4166](https://github.com/Altinn/dialogporten-frontend/issues/4166)) ([5deefe4](https://github.com/Altinn/dialogporten-frontend/commit/5deefe4907f42e4d016f6049efb7d7137d5f5a8c))

## [1.150.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.1...v1.150.2) (2026-05-18)


### Bug Fixes

* **deps:** update dependency typeorm to v0.3.29 ([#4156](https://github.com/Altinn/dialogporten-frontend/issues/4156)) ([f31336d](https://github.com/Altinn/dialogporten-frontend/commit/f31336ded88277dbc7de5ffd1fc17071c9174846))
* **inbox:** show 'show more' when service filter is active with &gt;100 parties ([#4160](https://github.com/Altinn/dialogporten-frontend/issues/4160)) ([a6fac3d](https://github.com/Altinn/dialogporten-frontend/commit/a6fac3dc0f0307526a0f8fce3dffa973581880ad))
* **profile:** include current end user in parties overview search and filter results ([#4164](https://github.com/Altinn/dialogporten-frontend/issues/4164)) ([725fa81](https://github.com/Altinn/dialogporten-frontend/commit/725fa818380b7f8b8b1a1eee86216645cb49f478))

## [1.150.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.150.0...v1.150.1) (2026-05-18)


### Bug Fixes

* E-mail verification, typing feil then correct code now works ([#4157](https://github.com/Altinn/dialogporten-frontend/issues/4157)) ([6db1cfd](https://github.com/Altinn/dialogporten-frontend/commit/6db1cfd37a2031928654f4be836acf231e7befdf))
* Update texts and cleanup across the app ([#4134](https://github.com/Altinn/dialogporten-frontend/issues/4134)) ([d6fcf4d](https://github.com/Altinn/dialogporten-frontend/commit/d6fcf4db673e18ae55343b837044a8e95da7d6a8))

## [1.150.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.149.0...v1.150.0) (2026-05-13)


### Features

* add unread content signal based on hasUopenedContent ([#4152](https://github.com/Altinn/dialogporten-frontend/issues/4152)) ([a0582ce](https://github.com/Altinn/dialogporten-frontend/commit/a0582ce7ecbbea039014c382ac2dfc98e01e07d7))
* **profile:** add language to other settings in profile page ([#4154](https://github.com/Altinn/dialogporten-frontend/issues/4154)) ([1fa1d2d](https://github.com/Altinn/dialogporten-frontend/commit/1fa1d2d70e1c1b38c179863880556f274be4060d))

## [1.149.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.148.2...v1.149.0) (2026-05-13)


### Features

* improve navigation for profile ([#4148](https://github.com/Altinn/dialogporten-frontend/issues/4148)) ([fc77cc7](https://github.com/Altinn/dialogporten-frontend/commit/fc77cc7cda03864b1025eab53d2ef358f973b28e))

## [1.148.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.148.1...v1.148.2) (2026-05-13)


### Bug Fixes

* bump altinn-components to pick up account selector reopen fix ([#4146](https://github.com/Altinn/dialogporten-frontend/issues/4146)) ([cc6927a](https://github.com/Altinn/dialogporten-frontend/commit/cc6927a5714f268f95a911da2394762bbe8b3711))

## [1.148.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.148.0...v1.148.1) (2026-05-12)


### Bug Fixes

* **SettingsItem:** Chevron shrinks in SettingsItem ([#4144](https://github.com/Altinn/dialogporten-frontend/issues/4144)) ([9756492](https://github.com/Altinn/dialogporten-frontend/commit/9756492601c1725f60dc5d53c7dfbcd0d871df12))

## [1.148.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.147.0...v1.148.0) (2026-05-12)


### Features

* Transmissions and activity log visibility v2 ([#4142](https://github.com/Altinn/dialogporten-frontend/issues/4142)) ([c4585d8](https://github.com/Altinn/dialogporten-frontend/commit/c4585d8197fa979464c30da25fb910fe8e713a43))

## [1.147.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.146.0...v1.147.0) (2026-05-12)


### Features

* base line for re-organization of lists in profile pages ([#4138](https://github.com/Altinn/dialogporten-frontend/issues/4138)) ([3832fb7](https://github.com/Altinn/dialogporten-frontend/commit/3832fb7bb7f9cdccbf44be6f8d3461fbcb8a69ca))

## [1.146.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.145.0...v1.146.0) (2026-05-11)


### Features

* Enable info banner about a2 shutdown ([#4124](https://github.com/Altinn/dialogporten-frontend/issues/4124)) ([539f673](https://github.com/Altinn/dialogporten-frontend/commit/539f673f4e6cd0f59e87a6f418228ea9379b9597))
* Replace ChangeReporteeAndRedirect endpoint from A2 to A3 ([#4104](https://github.com/Altinn/dialogporten-frontend/issues/4104)) ([39e0673](https://github.com/Altinn/dialogporten-frontend/commit/39e0673b11a4e36e07bcbb2ba80a5d4ef761101a))


### Bug Fixes

* **notifications:** unable to remove email address on personal notification ([#4132](https://github.com/Altinn/dialogporten-frontend/issues/4132)) ([5cccae7](https://github.com/Altinn/dialogporten-frontend/commit/5cccae7c77f7ed3dd82af8c9f78d401cb5c5b041))

## [1.145.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.144.1...v1.145.0) (2026-05-07)


### Features

* reorganize notification settings ([#4118](https://github.com/Altinn/dialogporten-frontend/issues/4118)) ([ef43fc9](https://github.com/Altinn/dialogporten-frontend/commit/ef43fc907a9eab1e2c15fd2321dbd0de7fae4d8e))

## [1.144.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.144.0...v1.144.1) (2026-05-07)


### Bug Fixes

* **attachment:** zip attachments should use FilesIcon instead of FileIcon ([#4115](https://github.com/Altinn/dialogporten-frontend/issues/4115)) ([eb4b7db](https://github.com/Altinn/dialogporten-frontend/commit/eb4b7dba6268ed8c571bba55ebf1331825a320c5))
* **parties:** sub account limit reached 1 too early becase ALL accounts option was included in calculation ([#4113](https://github.com/Altinn/dialogporten-frontend/issues/4113)) ([3022049](https://github.com/Altinn/dialogporten-frontend/commit/30220497601747b5c56676bdcd729a0866d82a64))

## [1.144.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.143.0...v1.144.0) (2026-05-07)


### Features

* migrate to new profile patch endpoints for notification address verification and split SMS/email flow into separate dialogs ([#4100](https://github.com/Altinn/dialogporten-frontend/issues/4100)) ([51b49b0](https://github.com/Altinn/dialogporten-frontend/commit/51b49b0fd5db66f7ac22637d0c8be61e48c47b51))


### Bug Fixes

* Fix transmission filtering logic to show api-only attachments if summary provided ([#4107](https://github.com/Altinn/dialogporten-frontend/issues/4107)) ([901ca31](https://github.com/Altinn/dialogporten-frontend/commit/901ca3154d7188fef94b72bb3c39aa695e2ad9d1))

## [1.143.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.142.3...v1.143.0) (2026-05-04)


### Features

* Transmissions visibility logic ([#4093](https://github.com/Altinn/dialogporten-frontend/issues/4093)) ([6a8b54c](https://github.com/Altinn/dialogporten-frontend/commit/6a8b54cc252476dce931faedf35a9464b44f0deb))

## [1.142.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.142.2...v1.142.3) (2026-04-30)


### Bug Fixes

* **inbox:** enable dialog query when filtering by service resources ([#4094](https://github.com/Altinn/dialogporten-frontend/issues/4094)) ([881100a](https://github.com/Altinn/dialogporten-frontend/commit/881100a0d73f5af3a95ff811c10463384e1f4040))

## [1.142.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.142.1...v1.142.2) (2026-04-29)


### Bug Fixes

* **filter:** service filter not working properly for users with &gt; 100 companies ([#4085](https://github.com/Altinn/dialogporten-frontend/issues/4085)) ([8229a86](https://github.com/Altinn/dialogporten-frontend/commit/8229a863027913893218c6b8232d532e3bbeac84))

## [1.142.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.142.0...v1.142.1) (2026-04-28)


### Bug Fixes

* **i18n:** ensure language only is updated and service resources only are fethed once per language change ([#4082](https://github.com/Altinn/dialogporten-frontend/issues/4082)) ([61f5e8a](https://github.com/Altinn/dialogporten-frontend/commit/61f5e8aeee5f7fbd034c5fe13b0a34dcbbba7437))

## [1.142.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.141.4...v1.142.0) (2026-04-28)


### Features

* Remove onboarding tour and deps ([#4077](https://github.com/Altinn/dialogporten-frontend/issues/4077)) ([d1dce0a](https://github.com/Altinn/dialogporten-frontend/commit/d1dce0a1dfca0a83542c35024de480fd1c967be4))
* Use core API as a source of truth for language ([#4030](https://github.com/Altinn/dialogporten-frontend/issues/4030)) ([8ce57b2](https://github.com/Altinn/dialogporten-frontend/commit/8ce57b2ad8f041ddb6dff30766e1508afa598746))

## [1.141.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.141.3...v1.141.4) (2026-04-27)


### Bug Fixes

* title headers for empty state, search mode and group titles ([#4074](https://github.com/Altinn/dialogporten-frontend/issues/4074)) ([f157286](https://github.com/Altinn/dialogporten-frontend/commit/f1572864f91235be8378ea065363f9971d2970db))

## [1.141.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.141.2...v1.141.3) (2026-04-24)


### Bug Fixes

* **bff:** include MigratedApp in service resource filtering ([#4070](https://github.com/Altinn/dialogporten-frontend/issues/4070)) ([a44a2d4](https://github.com/Altinn/dialogporten-frontend/commit/a44a2d48ff0ace732f2e87ad037beef48e0944d0))

## [1.141.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.141.1...v1.141.2) (2026-04-23)


### Bug Fixes

* update comment in Readme to force new version ([#4063](https://github.com/Altinn/dialogporten-frontend/issues/4063)) ([a94c15f](https://github.com/Altinn/dialogporten-frontend/commit/a94c15fbf345348d15b59da9f6bd4f44708c7510))

## [1.141.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.141.0...v1.141.1) (2026-04-23)


### Bug Fixes

* **deps:** update dependency @easyops-cn/docusaurus-search-local to v0.55.1 ([#4055](https://github.com/Altinn/dialogporten-frontend/issues/4055)) ([656b8a6](https://github.com/Altinn/dialogporten-frontend/commit/656b8a6f887b257fc4cf7def8268501bafcc2d2b))

## [1.141.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.140.1...v1.141.0) (2026-04-23)


### Features

* filter by seen/unseen content ([#4042](https://github.com/Altinn/dialogporten-frontend/issues/4042)) ([8984959](https://github.com/Altinn/dialogporten-frontend/commit/8984959adb51a7228fc645b7b8af10fa433f659f))

## [1.140.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.140.0...v1.140.1) (2026-04-22)


### Bug Fixes

* **filters:** remove all folders option from folder filter ([#4049](https://github.com/Altinn/dialogporten-frontend/issues/4049)) ([d59976d](https://github.com/Altinn/dialogporten-frontend/commit/d59976dc9b4a7e8a25f643f4c7a22bddaf19bb1e))

## [1.140.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.139.1...v1.140.0) (2026-04-22)


### Features

* **dialog:** remove service owner contact section and move 'Trenger du hjelp?' below additionalInfo ([#4048](https://github.com/Altinn/dialogporten-frontend/issues/4048)) ([611b8a7](https://github.com/Altinn/dialogporten-frontend/commit/611b8a7624a70c4c90f75a811d332d3c7d05c279))


### Bug Fixes

* revert apim host for dialogporten url ([#4041](https://github.com/Altinn/dialogporten-frontend/issues/4041)) ([ab99b46](https://github.com/Altinn/dialogporten-frontend/commit/ab99b46754d78f4d8c949ae950748e15d9ce05b7))
* **unread:** always show unread badge for unread messages, move archive and bin label to metadata for dialog ([#4046](https://github.com/Altinn/dialogporten-frontend/issues/4046)) ([f14a757](https://github.com/Altinn/dialogporten-frontend/commit/f14a757c6ef510804fdf48c2b5c702fbdb6feff6))

## [1.139.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.139.0...v1.139.1) (2026-04-21)


### Bug Fixes

* **filters:** re-add sent to status - removed by mistake ([#4043](https://github.com/Altinn/dialogporten-frontend/issues/4043)) ([3364a40](https://github.com/Altinn/dialogporten-frontend/commit/3364a40151950e83a975742055c051ecdcda8afb))

## [1.139.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.5...v1.139.0) (2026-04-20)


### Features

* **inbox:** split folder (systemLabel) filter from status with the options of the mutually exclusive labels: archive, bin, default and none ([#4031](https://github.com/Altinn/dialogporten-frontend/issues/4031)) ([4d308d1](https://github.com/Altinn/dialogporten-frontend/commit/4d308d1ccab8a13e8954d8f3c13f32ed90709882))

## [1.138.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.4...v1.138.5) (2026-04-20)


### Bug Fixes

* **contact:** wrap contact buttons for overflow issues on mobile ([#4034](https://github.com/Altinn/dialogporten-frontend/issues/4034)) ([5df3836](https://github.com/Altinn/dialogporten-frontend/commit/5df3836b2061bcbd246b7912c214c3481ff031cb))
* **test:** playwright test failing for transmissions because of incorrect mock data ([#4036](https://github.com/Altinn/dialogporten-frontend/issues/4036)) ([b854224](https://github.com/Altinn/dialogporten-frontend/commit/b8542244859a879e02b58841c99057398ec81c94))

## [1.138.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.3...v1.138.4) (2026-04-20)


### Bug Fixes

* **bff:** patch critical protobufjs arbitrary code execution vulnerability ([#4029](https://github.com/Altinn/dialogporten-frontend/issues/4029)) ([30e9532](https://github.com/Altinn/dialogporten-frontend/commit/30e9532a9dd8eb59036eb0588f0e4432b3ba6a03))
* **toolbar:** missing padding-bottom on last element in lists when virtualized ([#4033](https://github.com/Altinn/dialogporten-frontend/issues/4033)) ([af84863](https://github.com/Altinn/dialogporten-frontend/commit/af84863438bac9d41473e14b78dbca30d01f4760))

## [1.138.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.2...v1.138.3) (2026-04-17)


### Bug Fixes

* **profile:** remove the link 'Where is notification only for a single service?' ([#4024](https://github.com/Altinn/dialogporten-frontend/issues/4024)) ([7fa8ae5](https://github.com/Altinn/dialogporten-frontend/commit/7fa8ae5d827253f4d71ff703ea06bcf885d1c7bf))

## [1.138.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.1...v1.138.2) (2026-04-16)


### Bug Fixes

* **account:** users with preselected party are randomly switched from person to the preselected one ([#4023](https://github.com/Altinn/dialogporten-frontend/issues/4023)) ([abac507](https://github.com/Altinn/dialogporten-frontend/commit/abac507b9831138cbe629ed27e0e751f04f7aa0a))
* **deps:** update dependency fastify to v5.8.5 [security] ([#3810](https://github.com/Altinn/dialogporten-frontend/issues/3810)) ([d87b7a0](https://github.com/Altinn/dialogporten-frontend/commit/d87b7a0029a67c969085da2c7706a1733fb58c3f))

## [1.138.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.138.0...v1.138.1) (2026-04-16)


### Bug Fixes

* **accounts:** count of all companies in account menu should represent number of selectable parties ([#4020](https://github.com/Altinn/dialogporten-frontend/issues/4020)) ([da4e7f3](https://github.com/Altinn/dialogporten-frontend/commit/da4e7f39dba8543251666959ec0cfa962deb7896))

## [1.138.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.5...v1.138.0) (2026-04-16)


### Features

* Add contact info and helper box for transmissions disable elements if not authorised ([#4006](https://github.com/Altinn/dialogporten-frontend/issues/4006)) ([4caa983](https://github.com/Altinn/dialogporten-frontend/commit/4caa98305f62ccfd33bd01c9df8163b1765e0ae1))

## [1.137.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.4...v1.137.5) (2026-04-16)


### Bug Fixes

* **inbox:** increase limit of all parties from 40 to 100 ([#4015](https://github.com/Altinn/dialogporten-frontend/issues/4015)) ([27981e7](https://github.com/Altinn/dialogporten-frontend/commit/27981e706f8ff230452e66d9e4316af66a252271))

## [1.137.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.3...v1.137.4) (2026-04-16)


### Bug Fixes

* **bulk:** limit dialogs in a single bulk operation to max 100 because of API limitation ([#4012](https://github.com/Altinn/dialogporten-frontend/issues/4012)) ([59e6668](https://github.com/Altinn/dialogporten-frontend/commit/59e6668b16623a7e9138a13b21794275c6664afa))

## [1.137.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.2...v1.137.3) (2026-04-14)


### Bug Fixes

* bump altinn-components to 0.58.2, update verification labels and badge styling for unread messages ([#4004](https://github.com/Altinn/dialogporten-frontend/issues/4004)) ([93120e5](https://github.com/Altinn/dialogporten-frontend/commit/93120e5438fc272ef091883422ef40017c16b04d))

## [1.137.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.1...v1.137.2) (2026-04-14)


### Bug Fixes

* **bulk:** missing actions for selected items in sent and draft folder ([#4001](https://github.com/Altinn/dialogporten-frontend/issues/4001)) ([8a82d6f](https://github.com/Altinn/dialogporten-frontend/commit/8a82d6f1e73a283581d8dd34171ead7ee8a05426))


### Performance Improvements

* **useAccounts:** avoid re-mapping 15k parties on every party switch ([#3992](https://github.com/Altinn/dialogporten-frontend/issues/3992)) ([496b701](https://github.com/Altinn/dialogporten-frontend/commit/496b7010d0cbe5e321b7cc83c1c1ee461e880c9a))

## [1.137.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.137.0...v1.137.1) (2026-04-13)


### Bug Fixes

* **bff:** rename property inbox.enabledBulkMode to inbox.enableBulkMode ([#3996](https://github.com/Altinn/dialogporten-frontend/issues/3996)) ([d4cf742](https://github.com/Altinn/dialogporten-frontend/commit/d4cf742f740e0f8478efc698803e96bd00c53fcc))

## [1.137.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.5...v1.137.0) (2026-04-13)


### Features

* bulk mode ([#3969](https://github.com/Altinn/dialogporten-frontend/issues/3969)) ([038ccaa](https://github.com/Altinn/dialogporten-frontend/commit/038ccaa99b268303d7449ffd2aa2de69d4c1f337))

## [1.136.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.4...v1.136.5) (2026-04-13)


### Bug Fixes

* **bff:** update axios to 1.15.0 to patch critical SSRF vulnerabilities ([#3991](https://github.com/Altinn/dialogporten-frontend/issues/3991)) ([bec3cff](https://github.com/Altinn/dialogporten-frontend/commit/bec3cffe72884998805335c27610f66430e3353f))
* **useDialogByIdSubscription:** ensure dialog is refetched on window focus to sync missed updates ([#3993](https://github.com/Altinn/dialogporten-frontend/issues/3993)) ([da97733](https://github.com/Altinn/dialogporten-frontend/commit/da9773339ddc99339618bc42afd5439b51f41fb5))

## [1.136.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.3...v1.136.4) (2026-04-10)


### Bug Fixes

* **useDialogByIdSubscription:** add backoff and visibility-aware reconnect ([#3971](https://github.com/Altinn/dialogporten-frontend/issues/3971)) ([ec44d8a](https://github.com/Altinn/dialogporten-frontend/commit/ec44d8acb549d678392f33fd9c90a73adbb7bc76))

## [1.136.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.2...v1.136.3) (2026-04-09)


### Bug Fixes

* change URL to DIS Core Dialogporten for at23 ([#3963](https://github.com/Altinn/dialogporten-frontend/issues/3963)) ([38327e7](https://github.com/Altinn/dialogporten-frontend/commit/38327e76616d5d62253824c5893def62b3dc6394))
* Transmission GUI action button should be visible but disabled if not allowed ([#3967](https://github.com/Altinn/dialogporten-frontend/issues/3967)) ([8cf237a](https://github.com/Altinn/dialogporten-frontend/commit/8cf237a5fd0a50d033f46e12b7cfd9ecd0ce3100))
* **useParties:** update cookie with current when all organizations selected, first party ([#3970](https://github.com/Altinn/dialogporten-frontend/issues/3970)) ([816590a](https://github.com/Altinn/dialogporten-frontend/commit/816590ab0f3f2e15d4bfde3973139dfc671a3062))

## [1.136.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.1...v1.136.2) (2026-04-07)


### Bug Fixes

* dialogs not properly marked as unread ([#3956](https://github.com/Altinn/dialogporten-frontend/issues/3956)) ([eb01a12](https://github.com/Altinn/dialogporten-frontend/commit/eb01a12034cfcdcfb50fac8a78c79ecd34aa2c58))

## [1.136.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.136.0...v1.136.1) (2026-04-01)


### Bug Fixes

* navigation after deleting dialog from bin ([#3953](https://github.com/Altinn/dialogporten-frontend/issues/3953)) ([f43aa89](https://github.com/Altinn/dialogporten-frontend/commit/f43aa89bcb76586945aa856cc10f4e4c3370a09f))
* redirect to inbox when switching person while viewing dialog details ([#3951](https://github.com/Altinn/dialogporten-frontend/issues/3951)) ([a07d946](https://github.com/Altinn/dialogporten-frontend/commit/a07d9465104e104e27a898ee7bff0b0e8dd41f88))

## [1.136.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.135.3...v1.136.0) (2026-03-31)


### Features

* add string-array support to feature flags + auth.orgsNotReadyToDealWithDelegations flag ([#3949](https://github.com/Altinn/dialogporten-frontend/issues/3949)) ([faef946](https://github.com/Altinn/dialogporten-frontend/commit/faef94663abba24feeae13a625f31fa0ad928f8b))

## [1.135.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.135.2...v1.135.3) (2026-03-31)


### Bug Fixes

* refactor inbox navigation from parties overview to use correct party data and set selected party ([#3947](https://github.com/Altinn/dialogporten-frontend/issues/3947)) ([c101742](https://github.com/Altinn/dialogporten-frontend/commit/c10174202b13238dcda07c3e75ece61a055b4960))

## [1.135.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.135.1...v1.135.2) (2026-03-30)


### Bug Fixes

* massive improvements to performance for parties calculating and handling ([#3939](https://github.com/Altinn/dialogporten-frontend/issues/3939)) ([4de4325](https://github.com/Altinn/dialogporten-frontend/commit/4de4325e75d658767b2787c60b6a17c013a4a514))

## [1.135.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.135.0...v1.135.1) (2026-03-27)


### Bug Fixes

* reduce padding in si info banners ([#3936](https://github.com/Altinn/dialogporten-frontend/issues/3936)) ([a09c650](https://github.com/Altinn/dialogporten-frontend/commit/a09c650a4c91d3a356d99d11a54f7b525ec54260))

## [1.135.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.134.3...v1.135.0) (2026-03-27)


### Features

* warn si users about lacking content and more info ([#3933](https://github.com/Altinn/dialogporten-frontend/issues/3933)) ([56d43f7](https://github.com/Altinn/dialogporten-frontend/commit/56d43f7d8bdf7424b6175f19e4f80c7d7582be28))


### Bug Fixes

* Make notifications information always visible ([#3932](https://github.com/Altinn/dialogporten-frontend/issues/3932)) ([f4aa4c2](https://github.com/Altinn/dialogporten-frontend/commit/f4aa4c27ea0021a116e4d0d85ed696c750ef1a2d))
* Saved search missing info about selected party ([#3931](https://github.com/Altinn/dialogporten-frontend/issues/3931)) ([b73e21c](https://github.com/Altinn/dialogporten-frontend/commit/b73e21ccbe1e76ed489254d81a909ad7447d1488))

## [1.134.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.134.2...v1.134.3) (2026-03-27)


### Bug Fixes

* Hide single services option if addresses are switched off ([#3929](https://github.com/Altinn/dialogporten-frontend/issues/3929)) ([9297a8b](https://github.com/Altinn/dialogporten-frontend/commit/9297a8bc252118c075e0b454a302be2c6f568b7c))

## [1.134.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.134.1...v1.134.2) (2026-03-27)


### Bug Fixes

* exclude browser extension DOM manipulation errors from analytics ([#3925](https://github.com/Altinn/dialogporten-frontend/issues/3925)) ([4d8b122](https://github.com/Altinn/dialogporten-frontend/commit/4d8b1228fa03f62ef2f2707386a861edb45e7536))
* place save search button fixe in toolbar ([#3927](https://github.com/Altinn/dialogporten-frontend/issues/3927)) ([4b2354e](https://github.com/Altinn/dialogporten-frontend/commit/4b2354e44113709dbbf1e6b7b246136996fd3ea7))
* Single services, enabled only for verified addresses ([#3928](https://github.com/Altinn/dialogporten-frontend/issues/3928)) ([07c8471](https://github.com/Altinn/dialogporten-frontend/commit/07c8471e8c3ad7a1334b1bdb60942ae52b2bfe62))

## [1.134.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.134.0...v1.134.1) (2026-03-27)


### Bug Fixes

* use MAX_DIALOG_PARTY_SIZE consistently for sub-accounts limit checks ([#3920](https://github.com/Altinn/dialogporten-frontend/issues/3920)) ([d1465f4](https://github.com/Altinn/dialogporten-frontend/commit/d1465f49803e43d440efae5bc69b71253ca90839))

## [1.134.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.133.1...v1.134.0) (2026-03-26)


### Features

* Redesign saved searches page, move saved search button in sidebar ([#3906](https://github.com/Altinn/dialogporten-frontend/issues/3906)) ([a24c132](https://github.com/Altinn/dialogporten-frontend/commit/a24c1325bf1c4d209ac98bf4412fdbc45ee95243))


### Bug Fixes

* improvements to ui performance ([#3919](https://github.com/Altinn/dialogporten-frontend/issues/3919)) ([7d7c448](https://github.com/Altinn/dialogporten-frontend/commit/7d7c448136f68a4cbe1e9a522db34d270d616ae5))
* Profile SI users - hide other settings ([#3918](https://github.com/Altinn/dialogporten-frontend/issues/3918)) ([c8408fe](https://github.com/Altinn/dialogporten-frontend/commit/c8408fe1899161340dd4c1f8d690a21cc4b1328c))
* **texts:** update share and delage button label text ([#3914](https://github.com/Altinn/dialogporten-frontend/issues/3914)) ([c1a1550](https://github.com/Altinn/dialogporten-frontend/commit/c1a15501e9c22af6a6ebf690fbbc75a16f0b12bc))

## [1.133.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.133.0...v1.133.1) (2026-03-24)


### Bug Fixes

* use senderName as display name for service owner actors and hide logo on mismatch ([#3895](https://github.com/Altinn/dialogporten-frontend/issues/3895)) ([4f0f66e](https://github.com/Altinn/dialogporten-frontend/commit/4f0f66e70a19b942409b9f2839e04d007b98da19))

## [1.133.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.132.3...v1.133.0) (2026-03-23)


### Features

* increase dialog party limit from 20 to 40 and make it configurable ([#3901](https://github.com/Altinn/dialogporten-frontend/issues/3901)) ([283d475](https://github.com/Altinn/dialogporten-frontend/commit/283d475970caeb65ae492ed89b6ed69b2cdc711b))

## [1.132.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.132.2...v1.132.3) (2026-03-20)


### Bug Fixes

* resolve search param and filter state sync issues ([#3897](https://github.com/Altinn/dialogporten-frontend/issues/3897)) ([5fb437e](https://github.com/Altinn/dialogporten-frontend/commit/5fb437e9e7dced0a2868e297e569b6f64a8c04ed))
* Update logic for enabling single service notification, prevent api overload ([#3893](https://github.com/Altinn/dialogporten-frontend/issues/3893)) ([8ca6348](https://github.com/Altinn/dialogporten-frontend/commit/8ca6348a5776fdc909c5fc9bcebc44f97a1587ef))

## [1.132.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.132.1...v1.132.2) (2026-03-19)


### Bug Fixes

* **account:** cookie from initialization only overrides selected account first ([#3888](https://github.com/Altinn/dialogporten-frontend/issues/3888)) ([b4ac781](https://github.com/Altinn/dialogporten-frontend/commit/b4ac781dc6736bac5493d02410e01f951ab3de07))
* prevent setting end user as pre-selected actor ([#3889](https://github.com/Altinn/dialogporten-frontend/issues/3889)) ([787f12a](https://github.com/Altinn/dialogporten-frontend/commit/787f12a22ccca8edd1ff4989975efbcffdd197a6))

## [1.132.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.132.0...v1.132.1) (2026-03-18)


### Bug Fixes

* Prevent user from saving unverified addresses ([#3887](https://github.com/Altinn/dialogporten-frontend/issues/3887)) ([9bb0c09](https://github.com/Altinn/dialogporten-frontend/commit/9bb0c09d4399aae0b85ff2ade91b485596872173))

## [1.132.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.131.0...v1.132.0) (2026-03-18)


### Features

* Add inbox bookmarks modal, add tests ([#3871](https://github.com/Altinn/dialogporten-frontend/issues/3871)) ([c1d9e34](https://github.com/Altinn/dialogporten-frontend/commit/c1d9e3434ffe5bfe68135033daf0c2b013f75224))
* add redirect route for return navigation from AM-UI ([#3840](https://github.com/Altinn/dialogporten-frontend/issues/3840)) ([#3875](https://github.com/Altinn/dialogporten-frontend/issues/3875)) ([b2b912e](https://github.com/Altinn/dialogporten-frontend/commit/b2b912e8662c8c2c6f9eda0c5cd522713442bd1c))


### Bug Fixes

* **accountSelector:** unable to select end user with pre selected account ([#3883](https://github.com/Altinn/dialogporten-frontend/issues/3883)) ([cdd5784](https://github.com/Altinn/dialogporten-frontend/commit/cdd5784fce6e16d0a76400464708c03f4d059cc1))
* **profile:** include existing validated addressed in verification request ([#3884](https://github.com/Altinn/dialogporten-frontend/issues/3884)) ([319c0f3](https://github.com/Altinn/dialogporten-frontend/commit/319c0f3ca7940d76fc18003e70abbd210d2725aa))
* skip empty breadcrumb when navigating directly to dialog URL ([#3877](https://github.com/Altinn/dialogporten-frontend/issues/3877)) ([85303e4](https://github.com/Altinn/dialogporten-frontend/commit/85303e451e3432877549cad56dbfc943aafffa35))

## [1.131.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.130.3...v1.131.0) (2026-03-17)


### Features

* **instanceDelegation:** add partyUuid to link to am ui for instance delegation ([#3869](https://github.com/Altinn/dialogporten-frontend/issues/3869)) ([848ef1e](https://github.com/Altinn/dialogporten-frontend/commit/848ef1e74439376b246800d7741c225d078b6ee7))
* support saving search with only subunits applied ([#3867](https://github.com/Altinn/dialogporten-frontend/issues/3867)) ([81d2554](https://github.com/Altinn/dialogporten-frontend/commit/81d25548128047ae60fa9c123447ef229da4eb80))


### Bug Fixes

* **profile:** update misleading text and conditions for validating existings address ([#3873](https://github.com/Altinn/dialogporten-frontend/issues/3873)) ([48c6991](https://github.com/Altinn/dialogporten-frontend/commit/48c6991ddaa536b48941748abe3f902aee72030d))

## [1.130.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.130.2...v1.130.3) (2026-03-16)


### Bug Fixes

* Add feature flag for profile single service settings ([#3862](https://github.com/Altinn/dialogporten-frontend/issues/3862)) ([fb2805f](https://github.com/Altinn/dialogporten-frontend/commit/fb2805fb83336b1fb574b0a2e8c9eaec7cc0b11c))

## [1.130.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.130.1...v1.130.2) (2026-03-16)


### Bug Fixes

* Hit correct re-send API point, add debounce ([#3860](https://github.com/Altinn/dialogporten-frontend/issues/3860)) ([01a3705](https://github.com/Altinn/dialogporten-frontend/commit/01a3705790ec76e764cb32854e87ed713a4d82c4))

## [1.130.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.130.0...v1.130.1) (2026-03-16)


### Bug Fixes

* optimize service resource rendering for 6000+ items ([#3856](https://github.com/Altinn/dialogporten-frontend/issues/3856)) ([7d81356](https://github.com/Altinn/dialogporten-frontend/commit/7d81356239c89e68f09a74fa059ce3528cd48582))
* use unread calculation as dot indicator instead of hasUnopenedContent ([#3857](https://github.com/Altinn/dialogporten-frontend/issues/3857)) ([acd5b1c](https://github.com/Altinn/dialogporten-frontend/commit/acd5b1c696e1483bdf0ac84d72947fc79b2165fa))

## [1.130.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.129.0...v1.130.0) (2026-03-13)


### Features

* add support for toggling showClientUnits in profile settings ([#3847](https://github.com/Altinn/dialogporten-frontend/issues/3847)) ([7c22ade](https://github.com/Altinn/dialogporten-frontend/commit/7c22ade17c254e6ec5940fdcabe7bad2536d4152))


### Bug Fixes

* **ServiceResourceNotificationsModal:** minor refactoring for ui optimization ([#3848](https://github.com/Altinn/dialogporten-frontend/issues/3848)) ([2a88ce2](https://github.com/Altinn/dialogporten-frontend/commit/2a88ce2e7ded3521406d2a80985f5ee4711c5487))

## [1.129.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.128.1...v1.129.0) (2026-03-13)


### Features

* instance delegation to am ui ([#3836](https://github.com/Altinn/dialogporten-frontend/issues/3836)) ([cd3c856](https://github.com/Altinn/dialogporten-frontend/commit/cd3c856f067e1de4b33803bce2fc8af275c2a97c))
* support instance delegation for dialog ([cd3c856](https://github.com/Altinn/dialogporten-frontend/commit/cd3c856f067e1de4b33803bce2fc8af275c2a97c))


### Bug Fixes

* Move save search button to search result/list ([#3838](https://github.com/Altinn/dialogporten-frontend/issues/3838)) ([b4db37c](https://github.com/Altinn/dialogporten-frontend/commit/b4db37cc79dbc2e9a0ba9529d0c8f6b50df6b810))
* **profile:** refactor mutation endpoints for clarity and add mutation for updating showClientUnits ([#3844](https://github.com/Altinn/dialogporten-frontend/issues/3844)) ([6fc697f](https://github.com/Altinn/dialogporten-frontend/commit/6fc697f3df45cb11d23ef617818e1565f7c87b25))

## [1.128.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.128.0...v1.128.1) (2026-03-11)


### Bug Fixes

* saved searches with subunits werent loading properly and query blocks didnt show ([#3834](https://github.com/Altinn/dialogporten-frontend/issues/3834)) ([00a8090](https://github.com/Altinn/dialogporten-frontend/commit/00a8090c0fc8d02f744247fbd6d3148eaabf2a97))

## [1.128.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.127.1...v1.128.0) (2026-03-11)


### Features

* Feature flag profile resend verification code ([#3832](https://github.com/Altinn/dialogporten-frontend/issues/3832)) ([c08ab81](https://github.com/Altinn/dialogporten-frontend/commit/c08ab81095d4fbfd7465184de47ea712563ceb6a))

## [1.127.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.127.0...v1.127.1) (2026-03-11)


### Bug Fixes

* **subAccounts:** filter hasOnlyAccessToSubParties and ensure they are properly disabled from account list ([#3829](https://github.com/Altinn/dialogporten-frontend/issues/3829)) ([2e878ac](https://github.com/Altinn/dialogporten-frontend/commit/2e878ac1df8b915d18fce15d2cc2e31ae78d44fb))

## [1.127.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.126.1...v1.127.0) (2026-03-10)


### Features

* Add single services notification managment dashboard ([#3824](https://github.com/Altinn/dialogporten-frontend/issues/3824)) ([911197a](https://github.com/Altinn/dialogporten-frontend/commit/911197a7bb144b0d1c013b776edc22f24511ebde))
* select multiple subunits ([#3801](https://github.com/Altinn/dialogporten-frontend/issues/3801)) ([a50ea3a](https://github.com/Altinn/dialogporten-frontend/commit/a50ea3a5c4e02b37b4f95fc77b1925c3e882ccdb))
* **serviceResource:** add delegable flag to service resource to determine whether the resource itself is delegable ([#3826](https://github.com/Altinn/dialogporten-frontend/issues/3826)) ([26adeb7](https://github.com/Altinn/dialogporten-frontend/commit/26adeb70826f9107905c1e5b581d1e916386d34e))


### Bug Fixes

* **onSelectAccount:** not dropping allParties in query param if organization account is selected from account selector in header ([#3825](https://github.com/Altinn/dialogporten-frontend/issues/3825)) ([163014f](https://github.com/Altinn/dialogporten-frontend/commit/163014f3d74b4fce53532d524a5c6d88805d6fe6))
* **subAccountMenu:** incorrect count of orgs for label ([#3821](https://github.com/Altinn/dialogporten-frontend/issues/3821)) ([ee114d0](https://github.com/Altinn/dialogporten-frontend/commit/ee114d00f6976e352b148d579da61518542955ee))

## [1.126.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.126.0...v1.126.1) (2026-03-06)


### Bug Fixes

* Datepicker scrollbar fix ([#3811](https://github.com/Altinn/dialogporten-frontend/issues/3811)) ([3c368e5](https://github.com/Altinn/dialogporten-frontend/commit/3c368e5ab48bdfad775fcc28d73f2fad9deff755))

## [1.126.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.125.3...v1.126.0) (2026-03-05)


### Features

* Add notifications page email and sms verification ([#3684](https://github.com/Altinn/dialogporten-frontend/issues/3684)) ([b743c11](https://github.com/Altinn/dialogporten-frontend/commit/b743c116674432bc9b3d4452bb3937a2f04a5470))

## [1.125.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.125.2...v1.125.3) (2026-03-02)


### Bug Fixes

* **bff:** filter app configuration telemetry spans ([#3788](https://github.com/Altinn/dialogporten-frontend/issues/3788)) ([9f936e8](https://github.com/Altinn/dialogporten-frontend/commit/9f936e89265f38f3d2fe04c4e9de4d5f84ccfad2))
* move search from header as link to menu ([#3798](https://github.com/Altinn/dialogporten-frontend/issues/3798)) ([30cbc71](https://github.com/Altinn/dialogporten-frontend/commit/30cbc7125d3ca033dad3f2ba2ccc593c25816523))

## [1.125.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.125.1...v1.125.2) (2026-02-27)


### Bug Fixes

* **subscription:** remove guard to prevent updates within 500 ms window ([#3793](https://github.com/Altinn/dialogporten-frontend/issues/3793)) ([1fbf27d](https://github.com/Altinn/dialogporten-frontend/commit/1fbf27d42c19eb4265f396e8e6cfcd72ef3426c7))

## [1.125.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.125.0...v1.125.1) (2026-02-27)


### Bug Fixes

* disable fetching a2 messages for SI users since this always will result in 401 ([#3787](https://github.com/Altinn/dialogporten-frontend/issues/3787)) ([6c5a69b](https://github.com/Altinn/dialogporten-frontend/commit/6c5a69bc49ae3be94fef94043a7c7f6bdafa95db))
* Double badge in profile account list ([#3790](https://github.com/Altinn/dialogporten-frontend/issues/3790)) ([e4211fb](https://github.com/Altinn/dialogporten-frontend/commit/e4211fb43e01d009c641c53f877a772c16d6c4c2))

## [1.125.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.10...v1.125.0) (2026-02-26)


### Features

* **frontend:** add global breadcrumbs and h1 headers to every route ([#3784](https://github.com/Altinn/dialogporten-frontend/issues/3784)) ([af068f0](https://github.com/Altinn/dialogporten-frontend/commit/af068f063c88f167f23c8820b2dfec988b28ad24))


### Bug Fixes

* **altinn2messages:** add support for SI users ([#3778](https://github.com/Altinn/dialogporten-frontend/issues/3778)) ([464cbef](https://github.com/Altinn/dialogporten-frontend/commit/464cbef1b4d8faf109adbab6e7943ef79f88455a))
* Profile actors missing "you" label ([#3785](https://github.com/Altinn/dialogporten-frontend/issues/3785)) ([3dca32a](https://github.com/Altinn/dialogporten-frontend/commit/3dca32a6e0aea4e838a05dae8bdee0e887a3afdf))

## [1.124.10](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.9...v1.124.10) (2026-02-25)


### Bug Fixes

* Add env flag to disable Application Insights dependency tracking ([#3776](https://github.com/Altinn/dialogporten-frontend/issues/3776)) ([0d76c07](https://github.com/Altinn/dialogporten-frontend/commit/0d76c07117dae38b9d2d9cc45beeea58645c9037))
* **e2e:** failed saved search test ([#3772](https://github.com/Altinn/dialogporten-frontend/issues/3772)) ([da1af91](https://github.com/Altinn/dialogporten-frontend/commit/da1af911e0d0690eb969cd0a7ca61f35199cf87a))

## [1.124.9](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.8...v1.124.9) (2026-02-24)


### Bug Fixes

* **AccountSelector:** falling behind on location.search for cookie overriden chosen account ([#3769](https://github.com/Altinn/dialogporten-frontend/issues/3769)) ([5a4e5e3](https://github.com/Altinn/dialogporten-frontend/commit/5a4e5e3af98a90d74f84c4db410180efa769f7f2))

## [1.124.8](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.7...v1.124.8) (2026-02-24)


### Bug Fixes

* **bookmarksection:** refactor to support api changes for bookmark section in altinn-components ([#3763](https://github.com/Altinn/dialogporten-frontend/issues/3763)) ([f321c60](https://github.com/Altinn/dialogporten-frontend/commit/f321c60dc8e8b00dcbe7e6ce7557a19533b12240))

## [1.124.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.6...v1.124.7) (2026-02-23)


### Bug Fixes

* revert auto search func fix custom range date ([#3759](https://github.com/Altinn/dialogporten-frontend/issues/3759)) ([d6fd028](https://github.com/Altinn/dialogporten-frontend/commit/d6fd028324c2844fcda626041dbf8481c8b63d80))

## [1.124.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.5...v1.124.6) (2026-02-19)


### Bug Fixes

* Add auto-search deboounce and reset on clear, minor margin improvements ([#3754](https://github.com/Altinn/dialogporten-frontend/issues/3754)) ([7ae9957](https://github.com/Altinn/dialogporten-frontend/commit/7ae9957cf6bf0c760040c4ed664c36d90ed84548))

## [1.124.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.4...v1.124.5) (2026-02-18)


### Bug Fixes

* Bump AC v.0.56.12 + fixes ([#3748](https://github.com/Altinn/dialogporten-frontend/issues/3748)) ([9f7610f](https://github.com/Altinn/dialogporten-frontend/commit/9f7610f003369306e1f72170d053403117673c3c))

## [1.124.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.3...v1.124.4) (2026-02-17)


### Bug Fixes

* Remove fixed disabled addresses for normal users in profil ([#3744](https://github.com/Altinn/dialogporten-frontend/issues/3744)) ([7721ddf](https://github.com/Altinn/dialogporten-frontend/commit/7721ddfb78d816e4bdd5e8dea7cf15c6f5256e26))

## [1.124.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.2...v1.124.3) (2026-02-17)


### Bug Fixes

* Prepare Profile actors page for self ident users ([#3742](https://github.com/Altinn/dialogporten-frontend/issues/3742)) ([748c120](https://github.com/Altinn/dialogporten-frontend/commit/748c120ea917d7e1f4f7e1cd7aad1c5d1a86c085))

## [1.124.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.1...v1.124.2) (2026-02-17)


### Bug Fixes

* Pre-selected user modal fix, delete button behaviour, snackbar duration ([#3740](https://github.com/Altinn/dialogporten-frontend/issues/3740)) ([d67b822](https://github.com/Altinn/dialogporten-frontend/commit/d67b82289814aac72d78afc159653fa2321cb049))

## [1.124.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.124.0...v1.124.1) (2026-02-17)


### Bug Fixes

* Onboarding fix after ui changes ([#3738](https://github.com/Altinn/dialogporten-frontend/issues/3738)) ([42add9e](https://github.com/Altinn/dialogporten-frontend/commit/42add9ee56afa282d6a8c7fd55b49c2c80fab590))

## [1.124.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.123.1...v1.124.0) (2026-02-16)


### Features

* Handle 422 error when deleting dialog ([#3727](https://github.com/Altinn/dialogporten-frontend/issues/3727)) ([0ad07da](https://github.com/Altinn/dialogporten-frontend/commit/0ad07da4c738519989b10b04b8fe987b0af0390e))


### Bug Fixes

* bump AC to v0.56.9, fix context menu ([#3735](https://github.com/Altinn/dialogporten-frontend/issues/3735)) ([ea4c073](https://github.com/Altinn/dialogporten-frontend/commit/ea4c0736618cff7dcd8b1389c7a098a0c8d3a2b4))
* Disable settings for self ident user ([#3734](https://github.com/Altinn/dialogporten-frontend/issues/3734)) ([b2c506f](https://github.com/Altinn/dialogporten-frontend/commit/b2c506f1be1671210b7ee45914c81289231fa0ce))
* **profile:** use party name for profile header ([#3730](https://github.com/Altinn/dialogporten-frontend/issues/3730)) ([a548164](https://github.com/Altinn/dialogporten-frontend/commit/a54816484161590c3aff5ec2255978b1c01b110e))

## [1.123.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.123.0...v1.123.1) (2026-02-13)


### Bug Fixes

* **search:** keep current folder when performing a search ([#3728](https://github.com/Altinn/dialogporten-frontend/issues/3728)) ([9ce2bf3](https://github.com/Altinn/dialogporten-frontend/commit/9ce2bf3e29710f4315c7aa68afa71016cfe96d68))

## [1.123.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.122.1...v1.123.0) (2026-02-13)


### Features

* Preselected party can now be removed. Updated design and context menu. ([4314ecc](https://github.com/Altinn/dialogporten-frontend/commit/4314ecc1897d4def026e0de646ae9637cd690dca))

## [1.122.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.122.0...v1.122.1) (2026-02-13)


### Bug Fixes

* **accountselector:** autocomplete wrapper broke the sizing of the input field in account selector ([#3723](https://github.com/Altinn/dialogporten-frontend/issues/3723)) ([964553a](https://github.com/Altinn/dialogporten-frontend/commit/964553a67603148123185a77b982553c95dd243b))
* Prepare profil pages for self identified users ([#3718](https://github.com/Altinn/dialogporten-frontend/issues/3718)) ([afdaa1d](https://github.com/Altinn/dialogporten-frontend/commit/afdaa1d8bee18c004f1448cbd2f9fc821cfe6a72))

## [1.122.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.121.0...v1.122.0) (2026-02-13)


### Features

* move inbox search to toolbar ([#3720](https://github.com/Altinn/dialogporten-frontend/issues/3720)) ([afb16ae](https://github.com/Altinn/dialogporten-frontend/commit/afb16ae76ca14076f43a685e1f61eee5a53583ae))


### Bug Fixes

* **toolbar:** minor improvements to layout ([#3716](https://github.com/Altinn/dialogporten-frontend/issues/3716)) ([fc585a2](https://github.com/Altinn/dialogporten-frontend/commit/fc585a2533d3ba7e089a1d9cd4887dbf4868e165))

## [1.121.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.120.1...v1.121.0) (2026-02-12)


### Features

* **filter:** add to and from date filter ([#3713](https://github.com/Altinn/dialogporten-frontend/issues/3713)) ([fec645c](https://github.com/Altinn/dialogporten-frontend/commit/fec645c6032415ebe578f70e5a953dfa09fb6a64))

## [1.120.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.120.0...v1.120.1) (2026-02-11)


### Bug Fixes

* **account:** improvements to selecting account ([#3709](https://github.com/Altinn/dialogporten-frontend/issues/3709)) ([2570812](https://github.com/Altinn/dialogporten-frontend/commit/2570812e0daa792b2b0cc67cc5765010b02f8d96))
* Scope FCE content cache to dialog view for mainContent and more aggressively for transmission FCE ([#3708](https://github.com/Altinn/dialogporten-frontend/issues/3708)) ([10b1741](https://github.com/Altinn/dialogporten-frontend/commit/10b1741b57957345b0f48f84cf321b1cb1c33af9))

## [1.120.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.7...v1.120.0) (2026-02-10)


### Features

* **workspace:** migrate to new Toolbar/menu + improve owner/service filters ([#3687](https://github.com/Altinn/dialogporten-frontend/issues/3687)) ([973f391](https://github.com/Altinn/dialogporten-frontend/commit/973f3915c2fd6bb1a12a135cdf2aa127f81c7787))

## [1.119.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.6...v1.119.7) (2026-02-06)


### Bug Fixes

* **footer:** update footer with new service announcement link ([#3695](https://github.com/Altinn/dialogporten-frontend/issues/3695)) ([f6f1d43](https://github.com/Altinn/dialogporten-frontend/commit/f6f1d43a2cea238c99f87b5dcb49f6b9b655b7fb))
* **onboarding:** hide welcome modal in dialog details ([#3698](https://github.com/Altinn/dialogporten-frontend/issues/3698)) ([fb91f5c](https://github.com/Altinn/dialogporten-frontend/commit/fb91f5c26aeec8c856cec7638d7054564c4d553a))

## [1.119.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.5...v1.119.6) (2026-02-04)


### Bug Fixes

* Exclude deleted parties dialogs if deleted parties are hidden ([#3688](https://github.com/Altinn/dialogporten-frontend/issues/3688)) ([711401b](https://github.com/Altinn/dialogporten-frontend/commit/711401b4805e0f7134dd4b75994f329b7a20d888))

## [1.119.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.4...v1.119.5) (2026-01-30)


### Bug Fixes

* Various deleted parties fixes and tests ([#3671](https://github.com/Altinn/dialogporten-frontend/issues/3671)) ([811174a](https://github.com/Altinn/dialogporten-frontend/commit/811174a98da4459ba3ff984da087e9fff4097868))

## [1.119.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.3...v1.119.4) (2026-01-28)


### Bug Fixes

* Fix nynorsk translations for saved search and add filter btn ([#3661](https://github.com/Altinn/dialogporten-frontend/issues/3661)) ([9298f14](https://github.com/Altinn/dialogporten-frontend/commit/9298f14038d14c67d2466577ef586d5e81f237b5))

## [1.119.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.2...v1.119.3) (2026-01-27)


### Bug Fixes

* Filter deleted units from toolbar list if switch off, refactor ([#3657](https://github.com/Altinn/dialogporten-frontend/issues/3657)) ([1bec8b4](https://github.com/Altinn/dialogporten-frontend/commit/1bec8b4c1e1658c21712ead5782004faa23ca807))

## [1.119.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.1...v1.119.2) (2026-01-26)


### Bug Fixes

* Added functionality for Preselected actor ([4dc55e8](https://github.com/Altinn/dialogporten-frontend/commit/4dc55e81896bd7b3373fe98f6b0c5fa1200befc9))
* Make order by date in Sent map ([#3654](https://github.com/Altinn/dialogporten-frontend/issues/3654)) ([d8bd34b](https://github.com/Altinn/dialogporten-frontend/commit/d8bd34b715264ead340608bcf1363c67ff2a3a00))

## [1.119.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.119.0...v1.119.1) (2026-01-26)


### Bug Fixes

* **service-filter:** change query params to upstream for service resources ([#3645](https://github.com/Altinn/dialogporten-frontend/issues/3645)) ([d3a73fc](https://github.com/Altinn/dialogporten-frontend/commit/d3a73fcfad6e23054d1be0cedf527a109b3e5782))

## [1.119.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.118.1...v1.119.0) (2026-01-23)


### Features

* support fetching dialogs for selfidentified users ([#3647](https://github.com/Altinn/dialogporten-frontend/issues/3647)) ([3ae9896](https://github.com/Altinn/dialogporten-frontend/commit/3ae989622c2a8ae0b6757f068f545e437765f280))


### Bug Fixes

* **accountSelector:** groups not showing in saved searches page ([#3649](https://github.com/Altinn/dialogporten-frontend/issues/3649)) ([ed2bccd](https://github.com/Altinn/dialogporten-frontend/commit/ed2bccd58d282ea903565adcad97c84b91c343c3))

## [1.118.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.118.0...v1.118.1) (2026-01-22)


### Bug Fixes

* **services:** improve list of suggested services ([#3642](https://github.com/Altinn/dialogporten-frontend/issues/3642)) ([64b10b3](https://github.com/Altinn/dialogporten-frontend/commit/64b10b32cfa5e8c3f66c9dd5a88be2d935454295))

## [1.118.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.6...v1.118.0) (2026-01-22)


### Features

* Add integration for filtering deleted parties ([#3629](https://github.com/Altinn/dialogporten-frontend/issues/3629)) ([4cdbaa9](https://github.com/Altinn/dialogporten-frontend/commit/4cdbaa9c5533e948fe9e03bee1ffc31e446cb392))
* support filter by service ([#3620](https://github.com/Altinn/dialogporten-frontend/issues/3620)) ([4d5d294](https://github.com/Altinn/dialogporten-frontend/commit/4d5d2943aed4d21d16ed92a548e9320804bcd25b))


### Bug Fixes

* Profile actors favourites filtering and fav-switch api fix ([#3637](https://github.com/Altinn/dialogporten-frontend/issues/3637)) ([e5440c0](https://github.com/Altinn/dialogporten-frontend/commit/e5440c068033cc062cab98fefc22a5534791310a))
* **toolbar:** i18n placeholder for resource service filter ([#3641](https://github.com/Altinn/dialogporten-frontend/issues/3641)) ([43cc26a](https://github.com/Altinn/dialogporten-frontend/commit/43cc26af286bb790d4048412930bcef8fce1da2a))

## [1.117.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.5...v1.117.6) (2026-01-20)


### Bug Fixes

* **infra:** change certificate for at23 ([#3631](https://github.com/Altinn/dialogporten-frontend/issues/3631)) ([b2f3278](https://github.com/Altinn/dialogporten-frontend/commit/b2f3278de89a8f82cbd64518e88f723e9aa52751))
* **infra:** change certificate for tt02 and yt01 ([#3634](https://github.com/Altinn/dialogporten-frontend/issues/3634)) ([e881776](https://github.com/Altinn/dialogporten-frontend/commit/e8817767b884ce9ca1e78fc519b8d5e79839156e))

## [1.117.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.4...v1.117.5) (2026-01-20)


### Bug Fixes

* **e2e:** fix flakey saved searches test ([#3627](https://github.com/Altinn/dialogporten-frontend/issues/3627)) ([83f1cf1](https://github.com/Altinn/dialogporten-frontend/commit/83f1cf1cfcb9ffb14364eb4bd026addaf9d230d0))

## [1.117.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.3...v1.117.4) (2026-01-18)


### Bug Fixes

* **e2e:** after buttons change ([#3625](https://github.com/Altinn/dialogporten-frontend/issues/3625)) ([ba2f2e2](https://github.com/Altinn/dialogporten-frontend/commit/ba2f2e2802c726014d9a33e77e20ca7fdfb7e7b9))

## [1.117.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.2...v1.117.3) (2026-01-18)


### Bug Fixes

* **bookmark:** buttons missing label ([#3623](https://github.com/Altinn/dialogporten-frontend/issues/3623)) ([ee98aff](https://github.com/Altinn/dialogporten-frontend/commit/ee98affd9f39c8fcc473efed58a9a3e4dfb53a0f))

## [1.117.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.1...v1.117.2) (2026-01-18)


### Bug Fixes

* **deps:** update dependency @opentelemetry/exporter-trace-otlp-grpc to v0.210.0 ([#3606](https://github.com/Altinn/dialogporten-frontend/issues/3606)) ([14e65e7](https://github.com/Altinn/dialogporten-frontend/commit/14e65e7941e274d97400098a6b2b89ded20c6ed6))
* **e2e:** tests breaking after using design system buttons ([#3621](https://github.com/Altinn/dialogporten-frontend/issues/3621)) ([88aa2ab](https://github.com/Altinn/dialogporten-frontend/commit/88aa2aba30c26f8b05e1637e13d8b0dd30ef1dd9))

## [1.117.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.117.0...v1.117.1) (2026-01-18)


### Bug Fixes

* **paginating:** condition was reverted for testing purposes ([#3618](https://github.com/Altinn/dialogporten-frontend/issues/3618)) ([685aed3](https://github.com/Altinn/dialogporten-frontend/commit/685aed3ec097fd6883f0a27212cefd47ffe99dec))

## [1.117.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.116.4...v1.117.0) (2026-01-16)


### Features

* Include bin and archive dialogs in Sent map ([#3612](https://github.com/Altinn/dialogporten-frontend/issues/3612)) ([09ead96](https://github.com/Altinn/dialogporten-frontend/commit/09ead963d017841bd55a513833a677d263c097aa))


### Bug Fixes

* Add filter translation nynorsk ([#3614](https://github.com/Altinn/dialogporten-frontend/issues/3614)) ([f07b61d](https://github.com/Altinn/dialogporten-frontend/commit/f07b61dfbd1e64e4b928b4bd4962689b93764ef3))
* **bff:** change URL to at23 for Dialogporten ([#3595](https://github.com/Altinn/dialogporten-frontend/issues/3595)) ([eebb34a](https://github.com/Altinn/dialogporten-frontend/commit/eebb34aaf68f25fbade02c538cd0484e0de657dd))
* use ds only buttons ([#3598](https://github.com/Altinn/dialogporten-frontend/issues/3598)) ([06e6b03](https://github.com/Altinn/dialogporten-frontend/commit/06e6b03d6f0658126a6880a1dd5f1ec636ee2722))

## [1.116.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.116.3...v1.116.4) (2026-01-14)


### Bug Fixes

* Bump AC v0.52.7, fix abbreviated company name format ([#3600](https://github.com/Altinn/dialogporten-frontend/issues/3600)) ([fe61b90](https://github.com/Altinn/dialogporten-frontend/commit/fe61b9006796ec569e539b6712b1e0fafe41f9f8))

## [1.116.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.116.2...v1.116.3) (2026-01-14)


### Bug Fixes

* Actor search ([#3195](https://github.com/Altinn/dialogporten-frontend/issues/3195)) ([69a5199](https://github.com/Altinn/dialogporten-frontend/commit/69a5199c84f9cc387c83aefb07a674a0f562339a))
* **searchbar:** icons misaligned for safari and firefox, bump to ac 0.52.5 ([#3587](https://github.com/Altinn/dialogporten-frontend/issues/3587)) ([f7d90f1](https://github.com/Altinn/dialogporten-frontend/commit/f7d90f17ccca07e0b58b09e789bb0b3162b8dd8e))
* Update AC v0.52.6, fix button label overflow ([#3597](https://github.com/Altinn/dialogporten-frontend/issues/3597)) ([19eb0ae](https://github.com/Altinn/dialogporten-frontend/commit/19eb0aec9306002ed3946ff47649f54afaddd159))

## [1.116.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.116.1...v1.116.2) (2026-01-09)


### Bug Fixes

* **systemuser:** not propertly formatted in list view ([#3580](https://github.com/Altinn/dialogporten-frontend/issues/3580)) ([df6ded3](https://github.com/Altinn/dialogporten-frontend/commit/df6ded33d58ce8c01a232880279af759639ae922))

## [1.116.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.116.0...v1.116.1) (2026-01-09)


### Bug Fixes

* **avatar:** treat system users as system instead of person ([#3573](https://github.com/Altinn/dialogporten-frontend/issues/3573)) ([054ace4](https://github.com/Altinn/dialogporten-frontend/commit/054ace417bd94c515914fa9d8b24603904b7e178))
* format endusername properly after systemusers were introduced ([#3578](https://github.com/Altinn/dialogporten-frontend/issues/3578)) ([51d5053](https://github.com/Altinn/dialogporten-frontend/commit/51d505304d8cd552058e42f6866e246b5e725ae8))

## [1.116.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.10...v1.116.0) (2026-01-06)


### Features

* **frontend:** add event tracking ([#2730](https://github.com/Altinn/dialogporten-frontend/issues/2730)) ([f44e78c](https://github.com/Altinn/dialogporten-frontend/commit/f44e78c4dd8908cd1b4f0656a443a4266af44cb9))
* **infra:** add storage account backup vault ([#3566](https://github.com/Altinn/dialogporten-frontend/issues/3566)) ([aef9627](https://github.com/Altinn/dialogporten-frontend/commit/aef962780bcfefe2c3fd5fb32ba648a94e19e86b))
* Update BFF error page with new design ([#3570](https://github.com/Altinn/dialogporten-frontend/issues/3570)) ([6c0ad15](https://github.com/Altinn/dialogporten-frontend/commit/6c0ad15466b0b21748fc68ddb123527ee0b00252))


### Bug Fixes

* **bff:** ensure max query depth for graphql ([#3512](https://github.com/Altinn/dialogporten-frontend/issues/3512)) ([d89e601](https://github.com/Altinn/dialogporten-frontend/commit/d89e60145c9175c1a25e1a5a652d8236624cdf8b))
* **deps:** update dependency typeorm to v0.3.28 ([#3559](https://github.com/Altinn/dialogporten-frontend/issues/3559)) ([7efe382](https://github.com/Altinn/dialogporten-frontend/commit/7efe382959e64f4f1750cda44c3eadee6a0a5de4))
* **frontend:** avoid duplicate page view tracking ([#3569](https://github.com/Altinn/dialogporten-frontend/issues/3569)) ([878fe36](https://github.com/Altinn/dialogporten-frontend/commit/878fe36098eb698c858e5c8c1f8f110994ff32f5))
* **guiAction:** remove changeRaporteeAndRedirect for apps entirely from gui actions ([#3528](https://github.com/Altinn/dialogporten-frontend/issues/3528)) ([c4e4a38](https://github.com/Altinn/dialogporten-frontend/commit/c4e4a38c0900b10c2254c87466df4dac6470f82c))

## [1.115.10](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.9...v1.115.10) (2026-01-05)


### Bug Fixes

* background color for dialog actions ([#3563](https://github.com/Altinn/dialogporten-frontend/issues/3563)) ([dbb2cbe](https://github.com/Altinn/dialogporten-frontend/commit/dbb2cbe93213f4b84c160d0ab3140d0540b9491a))
* Correspondance texts ([812e358](https://github.com/Altinn/dialogporten-frontend/commit/812e3589df0df4c32434d2ec3a995f1c327f1eed))
* **markdown:** lock version of mdast-util-gfm-autolink-literal to 2.0.0 for support for markdown for versions prior to ES2022 ([#3553](https://github.com/Altinn/dialogporten-frontend/issues/3553)) ([ef4ff92](https://github.com/Altinn/dialogporten-frontend/commit/ef4ff92cb01e51a7eae83c319970097003e6445f))
* regain focus on context trigger button on modal close in list view ([#3557](https://github.com/Altinn/dialogporten-frontend/issues/3557)) ([7882961](https://github.com/Altinn/dialogporten-frontend/commit/78829617978b3b95d2fe2ad0c48b5728c1eff72b))
* **tour:** keep selected party on starting tour ([#3545](https://github.com/Altinn/dialogporten-frontend/issues/3545)) ([45305e8](https://github.com/Altinn/dialogporten-frontend/commit/45305e85295af59976d19883a3b7a55ed2c18339))
* use correct color based on person or company for dialog items in list ([#3558](https://github.com/Altinn/dialogporten-frontend/issues/3558)) ([bc34ab1](https://github.com/Altinn/dialogporten-frontend/commit/bc34ab16d4eb949196edff714315f28cd91d95fb))

## [1.115.9](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.8...v1.115.9) (2025-12-19)


### Bug Fixes

* Overflow issue ([44e977d](https://github.com/Altinn/dialogporten-frontend/commit/44e977d7d7c57100a210f7c775b563ae62543a94))

## [1.115.8](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.7...v1.115.8) (2025-12-19)


### Bug Fixes

* map application/octet-stream to empty string instead of BIN ([#3541](https://github.com/Altinn/dialogporten-frontend/issues/3541)) ([4705287](https://github.com/Altinn/dialogporten-frontend/commit/470528703cce39b0806c6b6025132f0aee31f0ab))

## [1.115.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.6...v1.115.7) (2025-12-18)


### Bug Fixes

* **ai:** improvements to filtering unwanted exceptions ([#3535](https://github.com/Altinn/dialogporten-frontend/issues/3535)) ([bcef12b](https://github.com/Altinn/dialogporten-frontend/commit/bcef12bd82af6b907d25bc96854fce4fdf33e373))
* **language:** getting lost in route change because profile no longer was loaded on every route change ([#3538](https://github.com/Altinn/dialogporten-frontend/issues/3538)) ([9591199](https://github.com/Altinn/dialogporten-frontend/commit/95911993bc1f9abb3bcc20608c06c319f5b99b1e))

## [1.115.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.5...v1.115.6) (2025-12-17)


### Bug Fixes

* **e2e:** after a dot was introduced in an abbreviation ([#3529](https://github.com/Altinn/dialogporten-frontend/issues/3529)) ([45a6d50](https://github.com/Altinn/dialogporten-frontend/commit/45a6d50d23c2e36096785f350cf59bd965797c4f))

## [1.115.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.4...v1.115.5) (2025-12-17)


### Bug Fixes

* **bff:** improve security headers ([#2652](https://github.com/Altinn/dialogporten-frontend/issues/2652)) ([255cc86](https://github.com/Altinn/dialogporten-frontend/commit/255cc866f48063ea0a068607babe8cb282ebeff6))
* **i18n:** revert overriden translation of altinn.beta.exit ([#3527](https://github.com/Altinn/dialogporten-frontend/issues/3527)) ([d760988](https://github.com/Altinn/dialogporten-frontend/commit/d76098846354d4a84b97bf47fd93dcc3be6a38ec))
* remove goto url for receipt standalone apps ([#3516](https://github.com/Altinn/dialogporten-frontend/issues/3516)) ([44f207d](https://github.com/Altinn/dialogporten-frontend/commit/44f207d7ecf1596297923ad987cb316cfcab6c83))

## [1.115.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.3...v1.115.4) (2025-12-17)


### Bug Fixes

* email validation of contact info for organization ([#3515](https://github.com/Altinn/dialogporten-frontend/issues/3515)) ([43b07ad](https://github.com/Altinn/dialogporten-frontend/commit/43b07ade67d38c492cef31429e36216e913c6e87))
* hover state on dialog details page ([c21c589](https://github.com/Altinn/dialogporten-frontend/commit/c21c5895de0f4b9092745dd7efd76fc9a2e98c79))
* **i81n:** corrections to nynorsk translation after proof reading ([#3523](https://github.com/Altinn/dialogporten-frontend/issues/3523)) ([4c9d2fd](https://github.com/Altinn/dialogporten-frontend/commit/4c9d2fdecb663b9a04cee8fce7f01d8a2cf1d3e6))
* **profile:** add missing middlename to displayname under landing page for profile ([#3521](https://github.com/Altinn/dialogporten-frontend/issues/3521)) ([2fb7110](https://github.com/Altinn/dialogporten-frontend/commit/2fb711081bf2eeac72c997859b423585efe9ba5e))
* **useAccounts:** ensure parent parties are sorted before their subunits are sorted among themselves ([#3519](https://github.com/Altinn/dialogporten-frontend/issues/3519)) ([7693da8](https://github.com/Altinn/dialogporten-frontend/commit/7693da8ab37d22c74d5b88c19cc2b2726748f6db))

## [1.115.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.2...v1.115.3) (2025-12-16)


### Bug Fixes

* **frontend:** apply security configuration ([#3380](https://github.com/Altinn/dialogporten-frontend/issues/3380)) ([80521a8](https://github.com/Altinn/dialogporten-frontend/commit/80521a851892a824b914010a58ff47afc7259c96))
* **frontend:** revert apply security configuration ([#3380](https://github.com/Altinn/dialogporten-frontend/issues/3380)) ([df9f650](https://github.com/Altinn/dialogporten-frontend/commit/df9f650877a493cb1218460db8942a0309c088ec))

## [1.115.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.1...v1.115.2) (2025-12-16)


### Bug Fixes

* **bff:** filter trace requests to app configuration ([#3509](https://github.com/Altinn/dialogporten-frontend/issues/3509)) ([51355d6](https://github.com/Altinn/dialogporten-frontend/commit/51355d6723d4a111dcc2de5569559fa6c55f10cd))
* **deps:** update dependency @fastify/otel to v0.16.0 ([#2838](https://github.com/Altinn/dialogporten-frontend/issues/2838)) ([a131201](https://github.com/Altinn/dialogporten-frontend/commit/a1312017f91aae06f0a72212ec3c569d7ca4df4f))
* **deps:** update dependency @opentelemetry/exporter-metrics-otlp-grpc to v0.208.0 ([#3181](https://github.com/Altinn/dialogporten-frontend/issues/3181)) ([aa0a4d7](https://github.com/Altinn/dialogporten-frontend/commit/aa0a4d79868315d6f1f605965bc90c0a231abdcb))
* **deps:** update dependency @opentelemetry/instrumentation-graphql to v0.56.0 ([#2839](https://github.com/Altinn/dialogporten-frontend/issues/2839)) ([0483e11](https://github.com/Altinn/dialogporten-frontend/commit/0483e1113136ba787fc12112198c71107247adb3))
* disable key access for storage accounts ([#3163](https://github.com/Altinn/dialogporten-frontend/issues/3163)) ([43e4d07](https://github.com/Altinn/dialogporten-frontend/commit/43e4d0739cc199bcbfefdfc79b0a414a4d9fde03))
* **e2e:** update saved search test ([#3507](https://github.com/Altinn/dialogporten-frontend/issues/3507)) ([5c1722f](https://github.com/Altinn/dialogporten-frontend/commit/5c1722f08cd28d65cd9c00e26c6e30a2cec4dd63))
* sort accounts ([#3510](https://github.com/Altinn/dialogporten-frontend/issues/3510)) ([c57ab22](https://github.com/Altinn/dialogporten-frontend/commit/c57ab22330eba5fe8859e7c818ea8564a9a85204))

## [1.115.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.115.0...v1.115.1) (2025-12-15)


### Bug Fixes

* **bff-stream:** remove bff-stream ([#3504](https://github.com/Altinn/dialogporten-frontend/issues/3504)) ([0483af7](https://github.com/Altinn/dialogporten-frontend/commit/0483af74dfe11723b684944cb2afec854485fc14))
* **frontend:** apply security configuration ([#3380](https://github.com/Altinn/dialogporten-frontend/issues/3380)) ([00bfbe5](https://github.com/Altinn/dialogporten-frontend/commit/00bfbe55f8b2216311b943f7487cdca0cb89b665))

## [1.115.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.114.0...v1.115.0) (2025-12-15)


### Features

* display expiration for attachments ([#3497](https://github.com/Altinn/dialogporten-frontend/issues/3497)) ([79d9557](https://github.com/Altinn/dialogporten-frontend/commit/79d95570a19a67b7aff89a854bcb2531ede2d157))

## [1.114.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.113.4...v1.114.0) (2025-12-12)


### Features

* mark as unread ([#3492](https://github.com/Altinn/dialogporten-frontend/issues/3492)) ([b8b5813](https://github.com/Altinn/dialogporten-frontend/commit/b8b581315b05f51ae8fbf8abd0506507a4bb4a04))


### Bug Fixes

* E2E tests ([dce23ef](https://github.com/Altinn/dialogporten-frontend/commit/dce23ef3fb0f3d00dcf5a11f75eab0321a56e14e))
* E2E tests ([b8c88be](https://github.com/Altinn/dialogporten-frontend/commit/b8c88be21a79be2330f92fd28e4caf867e197ab3))
* PW tests ([33b517c](https://github.com/Altinn/dialogporten-frontend/commit/33b517ce3e98329cd54c68bc76cad9385fe19942))
* Saved search design update ([fe308a9](https://github.com/Altinn/dialogporten-frontend/commit/fe308a96ffed38ce89505f2e4df8f0744984acba))

## [1.113.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.113.3...v1.113.4) (2025-12-11)


### Bug Fixes

* Beta texts ([eb22493](https://github.com/Altinn/dialogporten-frontend/commit/eb224938bbb94dcb39730d3352ac4a516bfd66cf))
* **bff:** ensure logs end up in exceptions table ([#3470](https://github.com/Altinn/dialogporten-frontend/issues/3470)) ([d762c7f](https://github.com/Altinn/dialogporten-frontend/commit/d762c7f0c4494ff4b9b5d0cfd15f4ba84a3a2c94))

## [1.113.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.113.2...v1.113.3) (2025-12-11)


### Bug Fixes

* prevent retries for FCE on 404 ([#3487](https://github.com/Altinn/dialogporten-frontend/issues/3487)) ([ddeeeb4](https://github.com/Altinn/dialogporten-frontend/commit/ddeeeb40874b40466adf7520b2fd1201020a8a87))

## [1.113.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.113.1...v1.113.2) (2025-12-10)


### Bug Fixes

* prevent retries for fce if user runs into 403 ([#3484](https://github.com/Altinn/dialogporten-frontend/issues/3484)) ([159fa4e](https://github.com/Altinn/dialogporten-frontend/commit/159fa4edd9aa5435430d0417d1d7cdbe1fd308f0))

## [1.113.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.113.0...v1.113.1) (2025-12-10)


### Bug Fixes

* improved scope for filters with inbox.disableDialogCount ([#3481](https://github.com/Altinn/dialogporten-frontend/issues/3481)) ([093fed1](https://github.com/Altinn/dialogporten-frontend/commit/093fed18721dc8a59d0a89766d20de77dc9cc0ab))
* improved scope for filters with inbox.disableDialogCount ([#3483](https://github.com/Altinn/dialogporten-frontend/issues/3483)) ([91869e2](https://github.com/Altinn/dialogporten-frontend/commit/91869e2fd06032815c079740919d31d0d822fd01))

## [1.113.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.112.4...v1.113.0) (2025-12-10)


### Features

* **bff:** enable sampling ([#3469](https://github.com/Altinn/dialogporten-frontend/issues/3469)) ([d52661c](https://github.com/Altinn/dialogporten-frontend/commit/d52661c439998fb5fe168a2bbb02b361abcadaa3))


### Bug Fixes

* prevent infinite render loop in useWindowSize by using functional updates and debounced resize handling ([#3475](https://github.com/Altinn/dialogporten-frontend/issues/3475)) ([93868d1](https://github.com/Altinn/dialogporten-frontend/commit/93868d199ddb919bbd6777d3ebff1538daf043ae))
* update altinn-components to 0.50.8 for more keyboard accessible FloatingDropdown ([#3472](https://github.com/Altinn/dialogporten-frontend/issues/3472)) ([420ac8a](https://github.com/Altinn/dialogporten-frontend/commit/420ac8a151357a4e14ffcd91abf761aafb3b47fe))

## [1.112.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.112.3...v1.112.4) (2025-12-09)


### Bug Fixes

* **fce:** show proper info message to user instead of error message when user is forbidden to view front channel embeds ([#3465](https://github.com/Altinn/dialogporten-frontend/issues/3465)) ([13522da](https://github.com/Altinn/dialogporten-frontend/commit/13522da342726a5418384689c04a0b3c86d43633))

## [1.112.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.112.2...v1.112.3) (2025-12-08)


### Bug Fixes

* **filters:** remove unreliable count from filters ([#3459](https://github.com/Altinn/dialogporten-frontend/issues/3459)) ([be2dbde](https://github.com/Altinn/dialogporten-frontend/commit/be2dbde5c9048ff2c53aae4c313b094bfa2ca8cd))
* Migration read status ([c5a22d4](https://github.com/Altinn/dialogporten-frontend/commit/c5a22d49982fc2c4b4bf619ef44452c45dbf7239))
* Updated exit beta texts ([590325d](https://github.com/Altinn/dialogporten-frontend/commit/590325d4babddf51847515de0f97929417878400))

## [1.112.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.112.1...v1.112.2) (2025-12-08)


### Bug Fixes

* Migration read status ([66074a4](https://github.com/Altinn/dialogporten-frontend/commit/66074a49d811593fc54c3887c31f9a3304f78a20))

## [1.112.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.112.0...v1.112.1) (2025-12-08)


### Bug Fixes

* **searchbar:** icon was misplaced on Safari desktop ([#3456](https://github.com/Altinn/dialogporten-frontend/issues/3456)) ([6fb0c5b](https://github.com/Altinn/dialogporten-frontend/commit/6fb0c5bfb1cc69e6e293846c702460b1ab813cc9))

## [1.112.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.111.2...v1.112.0) (2025-12-05)


### Features

* enable sse subscriptions without bff as proxy ([#3440](https://github.com/Altinn/dialogporten-frontend/issues/3440)) ([29c8c4f](https://github.com/Altinn/dialogporten-frontend/commit/29c8c4ffb7d86533e6ae956e763f422ff5a13d5a))
* **frontend:** add environment variable for dialogporten stream url ([#3437](https://github.com/Altinn/dialogporten-frontend/issues/3437)) ([8bfe048](https://github.com/Altinn/dialogporten-frontend/commit/8bfe048ad6f1bca5931c7dfe9c6281721ab2fa0b))


### Bug Fixes

* bump altinn-components to 0.50.5 ([#3451](https://github.com/Altinn/dialogporten-frontend/issues/3451)) ([f2e72ac](https://github.com/Altinn/dialogporten-frontend/commit/f2e72ac317c9b314d0bb744d9d218d2c1c3d37da))
* disable autocomplete querying for allParties=true and selected parties &gt; 20 ([#3448](https://github.com/Altinn/dialogporten-frontend/issues/3448)) ([bf8b012](https://github.com/Altinn/dialogporten-frontend/commit/bf8b012e497e97bab44b3897e662f541a85e1bd9))
* parties overview bugs ([#3442](https://github.com/Altinn/dialogporten-frontend/issues/3442)) ([4f53254](https://github.com/Altinn/dialogporten-frontend/commit/4f53254b8903dc5ae7cc79012832355e82bc5123))

## [1.111.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.111.1...v1.111.2) (2025-12-03)


### Bug Fixes

* Storing active connections in Redis ([1aa0d8f](https://github.com/Altinn/dialogporten-frontend/commit/1aa0d8fc45fc791a10cc50eaf53795616fe334b7))

## [1.111.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.111.0...v1.111.1) (2025-12-02)


### Bug Fixes

* clean up dead aborted or cancelled connections for upstream subscriptions ([#3425](https://github.com/Altinn/dialogporten-frontend/issues/3425)) ([cd5f560](https://github.com/Altinn/dialogporten-frontend/commit/cd5f56011ec33bbd4a42c9897638fd8c451ca89b))

## [1.111.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.7...v1.111.0) (2025-12-02)


### Features

* **bff:** separate GraphQL subscription as a separate app ([#3419](https://github.com/Altinn/dialogporten-frontend/issues/3419)) ([7c247a9](https://github.com/Altinn/dialogporten-frontend/commit/7c247a97468964cd61e56fff0b8da0c0176003e4))


### Bug Fixes

* Force refresh of dialog details after gui action ([13cd468](https://github.com/Altinn/dialogporten-frontend/commit/13cd468f2298b97a9eabd1375ddad5cafeaa040a))

## [1.110.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.6...v1.110.7) (2025-12-01)


### Bug Fixes

* feature toggle disable subscriptions ([#3414](https://github.com/Altinn/dialogporten-frontend/issues/3414)) ([638b69f](https://github.com/Altinn/dialogporten-frontend/commit/638b69f534513840914bcbb31b0f00d1e6f73463))

## [1.110.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.5...v1.110.6) (2025-12-01)


### Bug Fixes

* **bff:** add timeouts for all axios requests ([#3412](https://github.com/Altinn/dialogporten-frontend/issues/3412)) ([ca73998](https://github.com/Altinn/dialogporten-frontend/commit/ca73998b92b2ae437d00eccf31a3ae38ceab04a7))

## [1.110.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.4...v1.110.5) (2025-12-01)


### Bug Fixes

* set max timeout 30_000 for bff against dialogporten ([#3408](https://github.com/Altinn/dialogporten-frontend/issues/3408)) ([9c8d2a0](https://github.com/Altinn/dialogporten-frontend/commit/9c8d2a0861cd8111fbec546933f77b7802fc2feb))

## [1.110.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.3...v1.110.4) (2025-12-01)


### Bug Fixes

* add optional search language for search dialogs ([#3404](https://github.com/Altinn/dialogporten-frontend/issues/3404)) ([9bc670d](https://github.com/Altinn/dialogporten-frontend/commit/9bc670dadfd5cfed631cae02f5076fb580811ba3))

## [1.110.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.2...v1.110.3) (2025-12-01)


### Bug Fixes

* **ui:** new favicon, remove colored badges and fix name in sidebar for profile ([b27fb4b](https://github.com/Altinn/dialogporten-frontend/commit/b27fb4b9174a30f0a6ad27794b28ebbcf7c51429))

## [1.110.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.1...v1.110.2) (2025-11-30)


### Bug Fixes

* **cookie:** ensure altinnPartyId is updated when updating party ([#3394](https://github.com/Altinn/dialogporten-frontend/issues/3394)) ([adc2613](https://github.com/Altinn/dialogporten-frontend/commit/adc26132441c500f61702fe69840e9442116ef50))

## [1.110.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.110.0...v1.110.1) (2025-11-30)


### Bug Fixes

* patch unread logic for migrated a2 messages ([#3391](https://github.com/Altinn/dialogporten-frontend/issues/3391)) ([d838525](https://github.com/Altinn/dialogporten-frontend/commit/d838525d95504693dae3c8288d7b7bacd59b3fc0))

## [1.110.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.109.3...v1.110.0) (2025-11-29)


### Features

* Alert Banner can be updated with Azure App Config ([a949bc9](https://github.com/Altinn/dialogporten-frontend/commit/a949bc989772dfbb06525c1b19079b0ecc231280))


### Bug Fixes

* Added link to A2 in inbox empty state ([23be0f3](https://github.com/Altinn/dialogporten-frontend/commit/23be0f38f8e41f969a3d5c8170799c72548e0bf7))
* patch lastname and firstname order with feature flag entries of actors in dialog meta data with unti this is fixed in dialogporten ([#3387](https://github.com/Altinn/dialogporten-frontend/issues/3387)) ([fc519fd](https://github.com/Altinn/dialogporten-frontend/commit/fc519fde8747db216debb98b855b1660e04d6229))
* rename feature flag for alert banner ([#3389](https://github.com/Altinn/dialogporten-frontend/issues/3389)) ([da9c3de](https://github.com/Altinn/dialogporten-frontend/commit/da9c3dec819c0ae74a8bd656ba4962c6b5edb382))
* Translations on notifications page ([450387b](https://github.com/Altinn/dialogporten-frontend/commit/450387b0054e4f865eadf42715940c61314628d7))

## [1.109.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.109.2...v1.109.3) (2025-11-28)


### Bug Fixes

* notificatoin urls ([30864f6](https://github.com/Altinn/dialogporten-frontend/commit/30864f6a83f20228cc02127892dc1318e582632f))
* save party to cookie on change ([#3381](https://github.com/Altinn/dialogporten-frontend/issues/3381)) ([7fec6e2](https://github.com/Altinn/dialogporten-frontend/commit/7fec6e27a3eb657a1294587c7f156db8d77549b3))

## [1.109.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.109.1...v1.109.2) (2025-11-28)


### Bug Fixes

* Fixing issue where read A2 messages is showing as unread in AF ([e00ab43](https://github.com/Altinn/dialogporten-frontend/commit/e00ab43d78933bab3e2ab5521e1030ac77381794))
* Move AlertBox below toolbar ([#3376](https://github.com/Altinn/dialogporten-frontend/issues/3376)) ([d40b4e2](https://github.com/Altinn/dialogporten-frontend/commit/d40b4e257e20033cf7cf5733d4e77e28dfb3c589))

## [1.109.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.109.0...v1.109.1) (2025-11-28)


### Bug Fixes

* **frontend:** revert apply security headers for nginx ([#3365](https://github.com/Altinn/dialogporten-frontend/issues/3365)) ([fe3b67c](https://github.com/Altinn/dialogporten-frontend/commit/fe3b67cfb4b2569d8bf4ba193e7b3f403196d6fd))

## [1.109.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.108.1...v1.109.0) (2025-11-28)


### Features

* Add onboarding steps for sidebar, fix texts ([#3374](https://github.com/Altinn/dialogporten-frontend/issues/3374)) ([7d57ab1](https://github.com/Altinn/dialogporten-frontend/commit/7d57ab10b6d848b307b044e4d57fd99d3e8b7b28))


### Bug Fixes

* do not delete altinn cookie on rehydrate ([#3375](https://github.com/Altinn/dialogporten-frontend/issues/3375)) ([70d2393](https://github.com/Altinn/dialogporten-frontend/commit/70d2393cf938afc70ccf75c62bc33c64481e1267))
* **frontend:** apply security headers for nginx ([#3365](https://github.com/Altinn/dialogporten-frontend/issues/3365)) ([d7199a3](https://github.com/Altinn/dialogporten-frontend/commit/d7199a32e6da9917b12927c0ab0af4bb80ba26bf))
* **frontend:** hide server info in nginx ([#3368](https://github.com/Altinn/dialogporten-frontend/issues/3368)) ([b9ed06e](https://github.com/Altinn/dialogporten-frontend/commit/b9ed06e95e9a9cea415ab846cc9b76950e28b9d2))
* **header:** bump ac to have correct title for header logo ([#3366](https://github.com/Altinn/dialogporten-frontend/issues/3366)) ([e387aa7](https://github.com/Altinn/dialogporten-frontend/commit/e387aa74f7896cd57a7060d2624826bfff472887))

## [1.108.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.108.0...v1.108.1) (2025-11-27)


### Bug Fixes

* e2e tests ([#3363](https://github.com/Altinn/dialogporten-frontend/issues/3363)) ([38259f7](https://github.com/Altinn/dialogporten-frontend/commit/38259f7709e20771ab489073fff6eeb29ce0e520))

## [1.108.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.107.0...v1.108.0) (2025-11-27)


### Features

* Add extra Inbox onboarding steps ([#3362](https://github.com/Altinn/dialogporten-frontend/issues/3362)) ([bdcf533](https://github.com/Altinn/dialogporten-frontend/commit/bdcf533b8c76ab474903c15229bc7d7cd01de37a))


### Bug Fixes

* Removed 'x' from notifiation box ([6b054bc](https://github.com/Altinn/dialogporten-frontend/commit/6b054bc06ed8e2a693b02b7a15d93ab08dd5b128))
* Update footer links and translations for address ([#3361](https://github.com/Altinn/dialogporten-frontend/issues/3361)) ([0657c5b](https://github.com/Altinn/dialogporten-frontend/commit/0657c5be174954b23dcdec83bf7e1e504c198e9e))

## [1.107.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.106.4...v1.107.0) (2025-11-27)


### Features

* Added link to notification settings ([1fca283](https://github.com/Altinn/dialogporten-frontend/commit/1fca2836ad03944e685494e9c398306fdd99b097))


### Bug Fixes

* Fix onboarding issues in inbox and profile ([#3356](https://github.com/Altinn/dialogporten-frontend/issues/3356)) ([35ebf03](https://github.com/Altinn/dialogporten-frontend/commit/35ebf034597d121876c707ff28b08582d9afc3b0))

## [1.106.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.106.3...v1.106.4) (2025-11-27)


### Bug Fixes

* Bump AC v0.50.0, update badge color and placement ([#3352](https://github.com/Altinn/dialogporten-frontend/issues/3352)) ([d40bdfd](https://github.com/Altinn/dialogporten-frontend/commit/d40bdfd8afcbb972ce758bd42a6d9d2b48cc82af))

## [1.106.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.106.2...v1.106.3) (2025-11-26)


### Bug Fixes

* **performance:** decrease limit for autocomplete for performance gain ([#3347](https://github.com/Altinn/dialogporten-frontend/issues/3347)) ([74fe476](https://github.com/Altinn/dialogporten-frontend/commit/74fe47645bd80fe880d9e83bf3f37291d910ff93))

## [1.106.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.106.1...v1.106.2) (2025-11-26)


### Bug Fixes

* **debounce:** increase debounce from 300 to 500 ms for autocomplete ([#3342](https://github.com/Altinn/dialogporten-frontend/issues/3342)) ([4326dbf](https://github.com/Altinn/dialogporten-frontend/commit/4326dbf1ced3514b254aa11622df39b16531758c))

## [1.106.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.106.0...v1.106.1) (2025-11-26)


### Bug Fixes

* use party.dateOfBirth instead of extracting this from party.party ([#3339](https://github.com/Altinn/dialogporten-frontend/issues/3339)) ([8e01c3d](https://github.com/Altinn/dialogporten-frontend/commit/8e01c3d15bc404de737b3b3fba9aef30e7805ba1))

## [1.106.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.5...v1.106.0) (2025-11-26)


### Features

* Add alert banner informing about old messages ([#3334](https://github.com/Altinn/dialogporten-frontend/issues/3334)) ([f15b9e2](https://github.com/Altinn/dialogporten-frontend/commit/f15b9e2adef2a127e9da383c274ddca5b2ae5aff))

## [1.105.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.4...v1.105.5) (2025-11-26)


### Bug Fixes

* Altinn text typo ([c1712f2](https://github.com/Altinn/dialogporten-frontend/commit/c1712f248b20c3123d546b61f7f16d94d954d64b))

## [1.105.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.3...v1.105.4) (2025-11-26)


### Bug Fixes

* Date format ([21456ee](https://github.com/Altinn/dialogporten-frontend/commit/21456ee3fb7bceef20361baad2fce2ab25b4c3c1))

## [1.105.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.2...v1.105.3) (2025-11-25)


### Bug Fixes

* add i18n as language code to root provider ([#3327](https://github.com/Altinn/dialogporten-frontend/issues/3327)) ([3f81f89](https://github.com/Altinn/dialogporten-frontend/commit/3f81f895dc0624c9b2fb91ebc6e1a192ddacd307))
* Fixing persons birth date bug ([7b07572](https://github.com/Altinn/dialogporten-frontend/commit/7b075722eff2e7dc5bce085ca9e6f0887390217e))

## [1.105.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.1...v1.105.2) (2025-11-25)


### Bug Fixes

* OIDC to prod ([54ecde3](https://github.com/Altinn/dialogporten-frontend/commit/54ecde344a7875d31bf32624f44b3dc7dcc37d04))

## [1.105.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.105.0...v1.105.1) (2025-11-25)


### Bug Fixes

* Enable OIDC in prod ([6e6e2e1](https://github.com/Altinn/dialogporten-frontend/commit/6e6e2e13e7df1aa9d930e6545ded845bd47f0fa4))

## [1.105.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.104.1...v1.105.0) (2025-11-25)


### Features

* **infra:** enable HA for app gateway in production ([#3320](https://github.com/Altinn/dialogporten-frontend/issues/3320)) ([d8e8f26](https://github.com/Altinn/dialogporten-frontend/commit/d8e8f2696b33c9ac2b64773f8f95698ce030846f))


### Bug Fixes

* Showing read migrated A2 messages as read ([0c1e519](https://github.com/Altinn/dialogporten-frontend/commit/0c1e519502b19ddbe55d831733f09d4b3b958a31))

## [1.104.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.104.0...v1.104.1) (2025-11-25)


### Bug Fixes

* Bump AC v0.48.3 - AccountList virtualized global menu overlap fix ([#3314](https://github.com/Altinn/dialogporten-frontend/issues/3314)) ([9f04fd1](https://github.com/Altinn/dialogporten-frontend/commit/9f04fd1dd1d956fbfacbe5fa69f35a734ee5797e))
* **ci:** deployment lag monitor ([#3308](https://github.com/Altinn/dialogporten-frontend/issues/3308)) ([d5f0320](https://github.com/Altinn/dialogporten-frontend/commit/d5f032027eeef85825fc482b5ca21735b7cfcf17))
* **frontend:** ensure enough ajax calls are tracked per session ([#3290](https://github.com/Altinn/dialogporten-frontend/issues/3290)) ([d645a06](https://github.com/Altinn/dialogporten-frontend/commit/d645a0640aba20e72c85504c54066ccf1e4bb0ed))
* Welcome modal navigation, link to help in floating dropdown ([#3312](https://github.com/Altinn/dialogporten-frontend/issues/3312)) ([2e0d4af](https://github.com/Altinn/dialogporten-frontend/commit/2e0d4afa76df9e07297a92741cc25bed812bea8b))

## [1.104.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.103.1...v1.104.0) (2025-11-25)


### Features

* Bump AC v0.48 - virtualized profile list ([#3305](https://github.com/Altinn/dialogporten-frontend/issues/3305)) ([cbd9c18](https://github.com/Altinn/dialogporten-frontend/commit/cbd9c18a64d8f98a203cbba85d8742ee24758a92))

## [1.103.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.103.0...v1.103.1) (2025-11-24)


### Bug Fixes

* Altinn 2 active elements notification now behind feature flag ([9ffa2bc](https://github.com/Altinn/dialogporten-frontend/commit/9ffa2bca511a987eba563011176e3fa5a9f9858f))
* **fce:** connectivity problems or idle time unneccessary unmounts FCE content ([#3301](https://github.com/Altinn/dialogporten-frontend/issues/3301)) ([32967fe](https://github.com/Altinn/dialogporten-frontend/commit/32967fe44e71ac884e1d8f723f2e757f0cc11ba2))
* **routing:** ensure AltinnPartyId cookie updates when navigating from inbox to app ([#3302](https://github.com/Altinn/dialogporten-frontend/issues/3302)) ([a45151b](https://github.com/Altinn/dialogporten-frontend/commit/a45151b8f08f58e70ecdbddc2378e3e2ec5b29fe))
* Texts ([97dacfc](https://github.com/Altinn/dialogporten-frontend/commit/97dacfcb28487408b087a09eef27804546f88fee))

## [1.103.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.102.4...v1.103.0) (2025-11-24)


### Features

* always display all organizations option from 2 or more orgs ([#3277](https://github.com/Altinn/dialogporten-frontend/issues/3277)) ([adf38f8](https://github.com/Altinn/dialogporten-frontend/commit/adf38f880220dd635c5a5ec31a3b3ab11208944b))
* New welcome modal, design and functionality ([#3281](https://github.com/Altinn/dialogporten-frontend/issues/3281)) ([5f04d02](https://github.com/Altinn/dialogporten-frontend/commit/5f04d02559ba9e05d1e24cb675455f3d13d42eb9))


### Bug Fixes

* Align left global menu beta label ([#3288](https://github.com/Altinn/dialogporten-frontend/issues/3288)) ([590611d](https://github.com/Altinn/dialogporten-frontend/commit/590611dca41f695cff24118fd0208ac24f4c275c))
* avoid redudant profile calls on every page load ([#3294](https://github.com/Altinn/dialogporten-frontend/issues/3294)) ([fce0d82](https://github.com/Altinn/dialogporten-frontend/commit/fce0d82120f7a7949b1b97faf9add57b6cda06c0))
* bump ac to 0.47.5 ([#3295](https://github.com/Altinn/dialogporten-frontend/issues/3295)) ([6894e0d](https://github.com/Altinn/dialogporten-frontend/commit/6894e0dddd056ddd45c604b88067ffa96e930533))
* **frontend:** improve security in nginx and ensure security policies do not break features ([#3285](https://github.com/Altinn/dialogporten-frontend/issues/3285)) ([2cab476](https://github.com/Altinn/dialogporten-frontend/commit/2cab4763f466e4789c47ca9bd720576eb314dbca))
* **frontend:** revert improve security in nginx ([20f07f2](https://github.com/Altinn/dialogporten-frontend/commit/20f07f2038d101ce1f900352489aa77564b08f5c))
* Notifications from A2 now showing the chosen party's data ([e34fe20](https://github.com/Altinn/dialogporten-frontend/commit/e34fe20dce2a25ab4341c5dd3d11db32b9cf79ff))
* support feature toggle for dialogs count ([#3291](https://github.com/Altinn/dialogporten-frontend/issues/3291)) ([bb686a7](https://github.com/Altinn/dialogporten-frontend/commit/bb686a7e9d9d2912198e6dd3bb6ff5f33a0f2fd7))

## [1.102.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.102.3...v1.102.4) (2025-11-21)


### Bug Fixes

* **frontend:** add security headers ([#3238](https://github.com/Altinn/dialogporten-frontend/issues/3238)) ([b23970b](https://github.com/Altinn/dialogporten-frontend/commit/b23970bb407f8d8573be20de3b4ccffb17bab8b1))
* **frontend:** revert security changes ([2766091](https://github.com/Altinn/dialogporten-frontend/commit/2766091d8a4f60dd6094882181454253f4d1fbcc))
* **infra:** disable HA for app gateway in prod ([eb18199](https://github.com/Altinn/dialogporten-frontend/commit/eb18199a1d6ecf09d9a7b8c6d2ca85f468a004b1))

## [1.102.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.102.2...v1.102.3) (2025-11-21)


### Bug Fixes

* Altinn 2 active elements notification showing correctly ([7ae878c](https://github.com/Altinn/dialogporten-frontend/commit/7ae878c08a551a7af58d3913ce28e0627bdff420))
* **frontend:** filter out 401 issues ([#3282](https://github.com/Altinn/dialogporten-frontend/issues/3282)) ([09c91ab](https://github.com/Altinn/dialogporten-frontend/commit/09c91ab80c6e911bc719e93f11d6e10d1609dc22))

## [1.102.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.102.1...v1.102.2) (2025-11-20)


### Bug Fixes

* **infra:** avoid duplicate zonal IPs ([a992985](https://github.com/Altinn/dialogporten-frontend/commit/a992985a6fb4147beee8340399b0d9836094f09a))

## [1.102.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.102.0...v1.102.1) (2025-11-20)


### Bug Fixes

* **infra:** add zonal public ip for app gateway ([#3263](https://github.com/Altinn/dialogporten-frontend/issues/3263)) ([deb8fe6](https://github.com/Altinn/dialogporten-frontend/commit/deb8fe6b2c149b38bcb9653886c836cce90d5e53))

## [1.102.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.101.0...v1.102.0) (2025-11-20)


### Features

* **apps:** add resources and move apps to dedicated profile ([#3272](https://github.com/Altinn/dialogporten-frontend/issues/3272)) ([1429e7b](https://github.com/Altinn/dialogporten-frontend/commit/1429e7b9a1601da66b897749716f1af47da8599c))

## [1.101.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.100.3...v1.101.0) (2025-11-20)


### Features

* **infra:** add dedicated workload profile types to yt01 and prod ([#3271](https://github.com/Altinn/dialogporten-frontend/issues/3271)) ([66c9f21](https://github.com/Altinn/dialogporten-frontend/commit/66c9f2199f471d6381b8423cbc44004359c639c9))


### Bug Fixes

* Altinn 2 showing other than skjema messages ([b960353](https://github.com/Altinn/dialogporten-frontend/commit/b9603532b8930023b20134e851a8245918f0874e))
* revert Altinn 2 showing other than skjema messages ([3dc5eb2](https://github.com/Altinn/dialogporten-frontend/commit/3dc5eb224527e3ec7c0273a6cc7135c482e6d82c))

## [1.100.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.100.2...v1.100.3) (2025-11-20)


### Bug Fixes

* **infra:** test zonal public ip addresses ([#3264](https://github.com/Altinn/dialogporten-frontend/issues/3264)) ([e73226d](https://github.com/Altinn/dialogporten-frontend/commit/e73226d58c82bfc32b204d9bc41074dd23fa1766))

## [1.100.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.100.1...v1.100.2) (2025-11-19)


### Bug Fixes

* **infra:** remove zones from application gateway in staging ([#3259](https://github.com/Altinn/dialogporten-frontend/issues/3259)) ([9708c50](https://github.com/Altinn/dialogporten-frontend/commit/9708c50c8c891846504937eae3fab09ad76343e9))

## [1.100.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.100.0...v1.100.1) (2025-11-19)


### Bug Fixes

* always load feature flag first ([#3258](https://github.com/Altinn/dialogporten-frontend/issues/3258)) ([2c9cf1c](https://github.com/Altinn/dialogporten-frontend/commit/2c9cf1c05a36c3dbc39997d93a192f930771a91c))
* do not encode ul value in altinnPersistentContext for A2 compabilities ([#3256](https://github.com/Altinn/dialogporten-frontend/issues/3256)) ([9d7561c](https://github.com/Altinn/dialogporten-frontend/commit/9d7561c96d5badd95fcdbbd1759bc4d70d868816))

## [1.100.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.99.0...v1.100.0) (2025-11-19)


### Features

* Update GlobalMenu with new design ref and links ([#3254](https://github.com/Altinn/dialogporten-frontend/issues/3254)) ([dc45c79](https://github.com/Altinn/dialogporten-frontend/commit/dc45c79bbf36624663daa9976f1d20071f584541))


### Bug Fixes

* 4xx errors against correspondence and graphql ([#3253](https://github.com/Altinn/dialogporten-frontend/issues/3253)) ([2309462](https://github.com/Altinn/dialogporten-frontend/commit/2309462e72c3535f51696a058eacbc2f8b2ce77b))
* **ci:** ensure deployment lag monitor doesnt fail on long msgs ([#3250](https://github.com/Altinn/dialogporten-frontend/issues/3250)) ([32ecae4](https://github.com/Altinn/dialogporten-frontend/commit/32ecae48ce2b3086090f878d0de12749a0453fcb))

## [1.99.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.9...v1.99.0) (2025-11-19)


### Features

* add support for self-identified user with warning that will not be able to have any content atm ([#3239](https://github.com/Altinn/dialogporten-frontend/issues/3239)) ([ecd4f61](https://github.com/Altinn/dialogporten-frontend/commit/ecd4f61094468c70ea135d5ed95e895dad0e3e60))


### Bug Fixes

* Global menu updates ([35924ce](https://github.com/Altinn/dialogporten-frontend/commit/35924ce3b4f26cf524328e4247ed8c4332968a31))

## [1.98.9](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.8...v1.98.9) (2025-11-18)


### Bug Fixes

* **ci:** ensure deployment success message is run ([#3243](https://github.com/Altinn/dialogporten-frontend/issues/3243)) ([a6929ca](https://github.com/Altinn/dialogporten-frontend/commit/a6929ca3a03157b156043d00d16512e583f02e50))

## [1.98.8](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.7...v1.98.8) (2025-11-18)


### Bug Fixes

* oidc url in yt01 ([#3241](https://github.com/Altinn/dialogporten-frontend/issues/3241)) ([30f4b9b](https://github.com/Altinn/dialogporten-frontend/commit/30f4b9bdd2d1720b73df7810b30b3a2cb5f6079d))

## [1.98.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.6...v1.98.7) (2025-11-18)


### Bug Fixes

* enable new oidc in yt01 ([#3240](https://github.com/Altinn/dialogporten-frontend/issues/3240)) ([919a589](https://github.com/Altinn/dialogporten-frontend/commit/919a5896e1154752b8064c5e3ca9ea867e165cc2))
* Update E2E_BASE_URL ([#3236](https://github.com/Altinn/dialogporten-frontend/issues/3236)) ([e582afa](https://github.com/Altinn/dialogporten-frontend/commit/e582afa97238f89bc89e4d23006430ae64e7d705))

## [1.98.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.5...v1.98.6) (2025-11-18)


### Bug Fixes

* E2e tests, global menu enabled ([#3234](https://github.com/Altinn/dialogporten-frontend/issues/3234)) ([96be6f9](https://github.com/Altinn/dialogporten-frontend/commit/96be6f958ac1392b6c3400aa928557429bf82f5b))
* update locale for link for infoportal new schema ([#3232](https://github.com/Altinn/dialogporten-frontend/issues/3232)) ([330bc10](https://github.com/Altinn/dialogporten-frontend/commit/330bc10bd58c27f8a7489aa342165c3ca52e9f81))

## [1.98.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.4...v1.98.5) (2025-11-17)


### Bug Fixes

* **node-logger:** ensure correct node-version and npm version ([#3229](https://github.com/Altinn/dialogporten-frontend/issues/3229)) ([39b2556](https://github.com/Altinn/dialogporten-frontend/commit/39b2556a28509b22c5c11ddc4a3989af9bd35bfd))

## [1.98.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.3...v1.98.4) (2025-11-17)


### Bug Fixes

* **infra:** fix compile issue for altinn2baseurl ([#3227](https://github.com/Altinn/dialogporten-frontend/issues/3227)) ([d13021c](https://github.com/Altinn/dialogporten-frontend/commit/d13021cce5f9aa605196b116c75bcf3dc69d92a2))

## [1.98.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.2...v1.98.3) (2025-11-17)


### Bug Fixes

* **infra:** add redirect from tt to tt02 ([#3223](https://github.com/Altinn/dialogporten-frontend/issues/3223)) ([7f13e99](https://github.com/Altinn/dialogporten-frontend/commit/7f13e992f157c3757e8828515999446602d54a25))

## [1.98.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.1...v1.98.2) (2025-11-17)


### Bug Fixes

* Update info portal links with language ([#3224](https://github.com/Altinn/dialogporten-frontend/issues/3224)) ([8e9c11c](https://github.com/Altinn/dialogporten-frontend/commit/8e9c11cc4ca0155d2c53726bd178cefdc30e19ce))

## [1.98.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.98.0...v1.98.1) (2025-11-17)


### Bug Fixes

* Set correct theme colors in inbox ([#3217](https://github.com/Altinn/dialogporten-frontend/issues/3217)) ([deff209](https://github.com/Altinn/dialogporten-frontend/commit/deff20968de96380d4ee938f077d9d90d9337919))

## [1.98.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.97.1...v1.98.0) (2025-11-17)


### Features

* Old inbox active elements notification ([d741928](https://github.com/Altinn/dialogporten-frontend/commit/d741928c1392ed90c1c169b780d9383f85c92260))


### Bug Fixes

* bump ac which includes improvements to header ([#3219](https://github.com/Altinn/dialogporten-frontend/issues/3219)) ([486d879](https://github.com/Altinn/dialogporten-frontend/commit/486d879caba009989f8f9d9fcc3bc3d929d765df))
* cookie overriding local preferred language ([#3207](https://github.com/Altinn/dialogporten-frontend/issues/3207)) ([2f873b3](https://github.com/Altinn/dialogporten-frontend/commit/2f873b37fde1fb5927e73e9d6d7f9f98cfa1d7ad))
* remove search for inbox from profile ([#3208](https://github.com/Altinn/dialogporten-frontend/issues/3208)) ([7897843](https://github.com/Altinn/dialogporten-frontend/commit/7897843f23f57306350144c9946e4ea83cb528e9))
* Update environment in footer links ([#3215](https://github.com/Altinn/dialogporten-frontend/issues/3215)) ([b4a7ea1](https://github.com/Altinn/dialogporten-frontend/commit/b4a7ea1130434d862483a70324288a34a4238322))
* update icon for access management ui link ([#3209](https://github.com/Altinn/dialogporten-frontend/issues/3209)) ([96af093](https://github.com/Altinn/dialogporten-frontend/commit/96af093d28cc9a5c35a5e0e79042441f88b10e8c))

## [1.97.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.97.0...v1.97.1) (2025-11-14)


### Bug Fixes

* Update AC with virtualized account menu fix ([#3199](https://github.com/Altinn/dialogporten-frontend/issues/3199)) ([239eba3](https://github.com/Altinn/dialogporten-frontend/commit/239eba3f3369c13bea24b708ea8ec60e966595b5))

## [1.97.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.7...v1.97.0) (2025-11-14)


### Features

* ensure party is forwarded on linking to external routes ([#3193](https://github.com/Altinn/dialogporten-frontend/issues/3193)) ([e00b104](https://github.com/Altinn/dialogporten-frontend/commit/e00b104a6222cddcc30408d11b028cf8a2a9df86))


### Bug Fixes

* encoding for ul value in altinnPersistentContext ([#3196](https://github.com/Altinn/dialogporten-frontend/issues/3196)) ([bde28ac](https://github.com/Altinn/dialogporten-frontend/commit/bde28ac11cd86d2505b2d38222b35ba7eff68043))
* Fix for 'Cannot write headers after they are sent to the client' error ([859236e](https://github.com/Altinn/dialogporten-frontend/commit/859236e1f5c09d95184902522cb47256d61bd7ed))
* Profile texts ([#3152](https://github.com/Altinn/dialogporten-frontend/issues/3152)) ([6f763b2](https://github.com/Altinn/dialogporten-frontend/commit/6f763b2331bff21579ceb55e21bb6785d7ac3437))

## [1.96.7](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.6...v1.96.7) (2025-11-13)


### Bug Fixes

* **infra:** add support for several hosts ([#3186](https://github.com/Altinn/dialogporten-frontend/issues/3186)) ([dc6c15e](https://github.com/Altinn/dialogporten-frontend/commit/dc6c15e0d73b2efd661377040f8823639d2936c5))
* **infra:** naming length issue ([#3188](https://github.com/Altinn/dialogporten-frontend/issues/3188)) ([f1db0b6](https://github.com/Altinn/dialogporten-frontend/commit/f1db0b64d2e68376ec00d7afbc283cb995a790db))

## [1.96.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.5...v1.96.6) (2025-11-13)


### Bug Fixes

* revert back to tt ([#3183](https://github.com/Altinn/dialogporten-frontend/issues/3183)) ([02a3d3e](https://github.com/Altinn/dialogporten-frontend/commit/02a3d3e6cd2f9d38b3c50f181e33546f4b3d83a4))
* Set correct account cookie after selecting account ([#3184](https://github.com/Altinn/dialogporten-frontend/issues/3184)) ([c0b12b1](https://github.com/Altinn/dialogporten-frontend/commit/c0b12b136afff9604315fbcecd2bd34aa9c022cc))

## [1.96.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.4...v1.96.5) (2025-11-13)


### Bug Fixes

* check for new links form ([#3180](https://github.com/Altinn/dialogporten-frontend/issues/3180)) ([139624b](https://github.com/Altinn/dialogporten-frontend/commit/139624bd0b43afb99f56b93f26d60b0af8b4b8a3))
* Improved rules for validation of email addresses ([e97990d](https://github.com/Altinn/dialogporten-frontend/commit/e97990d7b29bf1554691e6e6b6ade92adddd1204))

## [1.96.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.3...v1.96.4) (2025-11-12)


### Bug Fixes

* Saved Searches title position fix ([#3178](https://github.com/Altinn/dialogporten-frontend/issues/3178)) ([5c2b382](https://github.com/Altinn/dialogporten-frontend/commit/5c2b382ce6f4afdd4374ccff562c7154f7f9e623))

## [1.96.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.2...v1.96.3) (2025-11-12)


### Bug Fixes

* Bumb AC containing fixes for saved search and searchbar ([#3176](https://github.com/Altinn/dialogporten-frontend/issues/3176)) ([87039f7](https://github.com/Altinn/dialogporten-frontend/commit/87039f71d69a1b52b224e919c18a32cf400ff71c))
* form links after new domain in at and tt ([#3175](https://github.com/Altinn/dialogporten-frontend/issues/3175)) ([2546381](https://github.com/Altinn/dialogporten-frontend/commit/2546381efd4915efdb732bba466afc1db702b296))

## [1.96.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.1...v1.96.2) (2025-11-12)


### Bug Fixes

* ensure links to access am ui are env aware ([#3173](https://github.com/Altinn/dialogporten-frontend/issues/3173)) ([816307d](https://github.com/Altinn/dialogporten-frontend/commit/816307d9f636d2bb2fe2afc1a658b602cdeb02f1))
* hydrate preferred language in cookie if cookie is not set ([#3172](https://github.com/Altinn/dialogporten-frontend/issues/3172)) ([9cc8ef6](https://github.com/Altinn/dialogporten-frontend/commit/9cc8ef681a2573d92e2f5237d5634e91bfa815b9))

## [1.96.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.96.0...v1.96.1) (2025-11-12)


### Bug Fixes

* **bff:** fix hostname for staging ([#3171](https://github.com/Altinn/dialogporten-frontend/issues/3171)) ([ac82a55](https://github.com/Altinn/dialogporten-frontend/commit/ac82a55daf65e0cc5ba3813e8ec764a4c1d3ba6f))
* update condition for correct links now that af has changed host in at and tt ([#3169](https://github.com/Altinn/dialogporten-frontend/issues/3169)) ([16a80fe](https://github.com/Altinn/dialogporten-frontend/commit/16a80fe2304bcbaf0b28fbc88b5a30a5274794b2))

## [1.96.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.95.2...v1.96.0) (2025-11-12)


### Features

* activate new oid in staging ([#3167](https://github.com/Altinn/dialogporten-frontend/issues/3167)) ([1e8968d](https://github.com/Altinn/dialogporten-frontend/commit/1e8968dca813426076a7fa7b163375cce3e7a577))


### Bug Fixes

* change host names for environments ([#3165](https://github.com/Altinn/dialogporten-frontend/issues/3165)) ([f2b6d33](https://github.com/Altinn/dialogporten-frontend/commit/f2b6d331d3b76a323ff57f8a7b712a7218dcf9b2))

## [1.95.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.95.1...v1.95.2) (2025-11-11)


### Bug Fixes

* ensure correct name order for name for profile landing page ([#3154](https://github.com/Altinn/dialogporten-frontend/issues/3154)) ([ab6446f](https://github.com/Altinn/dialogporten-frontend/commit/ab6446fd6e6965a46744022daf32107af4e944f0))
* fallback to sub for self-identified users without pid ([#3156](https://github.com/Altinn/dialogporten-frontend/issues/3156)) ([4598964](https://github.com/Altinn/dialogporten-frontend/commit/4598964731a18aebd616ef279cf95a9930379283))
* Fix data parties data structure for Global Header ([#3150](https://github.com/Altinn/dialogporten-frontend/issues/3150)) ([34124cd](https://github.com/Altinn/dialogporten-frontend/commit/34124cdec6713578214f2dad9858f505c5016838))
* Fix global search routing ([#3135](https://github.com/Altinn/dialogporten-frontend/issues/3135)) ([2768dff](https://github.com/Altinn/dialogporten-frontend/commit/2768dffa74266198e2093d85e3575c78a7019174))
* Fix GlobalHeader inconsistencies across apps ([#3138](https://github.com/Altinn/dialogporten-frontend/issues/3138)) ([09a37bb](https://github.com/Altinn/dialogporten-frontend/commit/09a37bb5eb31abf1296fbce25ae1fc251c8738ca))
* Ignore benign ReizeObserver errors ([c10f7c7](https://github.com/Altinn/dialogporten-frontend/commit/c10f7c70298408ef12069b8e0b9991653c9e14d6))
* Map GlobalHeader properties, fix styling ([#3133](https://github.com/Altinn/dialogporten-frontend/issues/3133)) ([4cb8f39](https://github.com/Altinn/dialogporten-frontend/commit/4cb8f39763dd14c5ff0021240794200382617fe5))
* Map inbox color to match global header, fix icon sizes ([#3157](https://github.com/Altinn/dialogporten-frontend/issues/3157)) ([e719fcd](https://github.com/Altinn/dialogporten-frontend/commit/e719fcd14cd5d8c993fb85c11e0d55d4ecf7de0e))
* Now using secure cookies and blocks framing attempts ([778726d](https://github.com/Altinn/dialogporten-frontend/commit/778726dd08210cc6bc6fc9821b1b14fa0ad5e9c4))
* Sidebar links ([6010c5f](https://github.com/Altinn/dialogporten-frontend/commit/6010c5f9dea0a446db79bb3ef8d34c76d89ae2a2))

## [1.95.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.95.0...v1.95.1) (2025-11-07)


### Bug Fixes

* env variables for cookie domain ([#3126](https://github.com/Altinn/dialogporten-frontend/issues/3126)) ([acd3af3](https://github.com/Altinn/dialogporten-frontend/commit/acd3af33965a2cdc1867ad146cece69e6c05e006))

## [1.95.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.94.1...v1.95.0) (2025-11-07)


### Features

* read language and write to altinnPersistentContext on language change ([#3121](https://github.com/Altinn/dialogporten-frontend/issues/3121)) ([e36bb5e](https://github.com/Altinn/dialogporten-frontend/commit/e36bb5ecb91fb11d34c194100315f25dfe3f7315))


### Bug Fixes

* improvements to parties overview filter ([#3124](https://github.com/Altinn/dialogporten-frontend/issues/3124)) ([5656dc6](https://github.com/Altinn/dialogporten-frontend/commit/5656dc6147e3d79843f3f3ab2288528a53a84fe0))
* Inbox search not visible with global header ([#3120](https://github.com/Altinn/dialogporten-frontend/issues/3120)) ([ad00089](https://github.com/Altinn/dialogporten-frontend/commit/ad00089154cfa839c5f848f566e4002c806495c2))
* remove same-site strict in altinn context cookie ([#3125](https://github.com/Altinn/dialogporten-frontend/issues/3125)) ([52f646c](https://github.com/Altinn/dialogporten-frontend/commit/52f646c9946ad0d096060b065705fc73c0144ecb))

## [1.94.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.94.0...v1.94.1) (2025-11-06)


### Bug Fixes

* **bff:** change URL for graphql subscriptions ([#3089](https://github.com/Altinn/dialogporten-frontend/issues/3089)) ([b829bcb](https://github.com/Altinn/dialogporten-frontend/commit/b829bcb687e9270e2874c2c5c337323c5e166125))
* include only sub parties with same name for fetching dialogs ([#3112](https://github.com/Altinn/dialogporten-frontend/issues/3112)) ([845d1a9](https://github.com/Altinn/dialogporten-frontend/commit/845d1a94938048cf4eb1d57addd01d1d7d3c9f87))

## [1.94.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.93.1...v1.94.0) (2025-11-05)


### Features

* Enable Global Menu in AF ([#3101](https://github.com/Altinn/dialogporten-frontend/issues/3101)) ([05db726](https://github.com/Altinn/dialogporten-frontend/commit/05db7263a8a30ece6e6590aaf4104bad08f775fb))
* support new altinn oidc ([#3095](https://github.com/Altinn/dialogporten-frontend/issues/3095)) ([ed912f8](https://github.com/Altinn/dialogporten-frontend/commit/ed912f801bd96f8b1317348840364fd5fb78ae61))


### Bug Fixes

* **bff:** ensure secrets for oidc are stored as secrets ([#3111](https://github.com/Altinn/dialogporten-frontend/issues/3111)) ([e42a47a](https://github.com/Altinn/dialogporten-frontend/commit/e42a47aa1adffb862aa12b2a6f4efdaf85d24ca7))
* Fix e2e after savedSearches changes ([#3104](https://github.com/Altinn/dialogporten-frontend/issues/3104)) ([41f6d0b](https://github.com/Altinn/dialogporten-frontend/commit/41f6d0b0413e5e93b6c537a5cd84a00576bdf96a))
* **node-logger:** move package to [@altinn](https://github.com/altinn) and enable trusted publishers ([#3084](https://github.com/Altinn/dialogporten-frontend/issues/3084)) ([4d2a773](https://github.com/Altinn/dialogporten-frontend/commit/4d2a77381d3281b74c6d2004ca63deba5567e24b))

## [1.93.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.93.0...v1.93.1) (2025-11-04)


### Bug Fixes

* disappearing search from account menu ([#3102](https://github.com/Altinn/dialogporten-frontend/issues/3102)) ([93bf892](https://github.com/Altinn/dialogporten-frontend/commit/93bf89207bcf6e79a59a58473ac4146a8a747bd9))

## [1.93.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.92.2...v1.93.0) (2025-11-04)


### Features

* Replace BookmarksSection with BookmarksSettingsList ([#3093](https://github.com/Altinn/dialogporten-frontend/issues/3093)) ([77e159f](https://github.com/Altinn/dialogporten-frontend/commit/77e159f535e92fc280c188b146ded20c81919056))


### Bug Fixes

* Double gui action issue ([c91f2b7](https://github.com/Altinn/dialogporten-frontend/commit/c91f2b73691752096508ec649fb8048cfce6ba8e))

## [1.92.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.92.1...v1.92.2) (2025-11-03)


### Bug Fixes

* Gui button now disables while waiting for subscription event ([e801c9f](https://github.com/Altinn/dialogporten-frontend/commit/e801c9f1aad8d5d650c2bf43959c2b81913c9cab))

## [1.92.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.92.0...v1.92.1) (2025-11-03)


### Bug Fixes

* Fix for the 'Cannot write headers after they are sent to the client' error ([bb0c05c](https://github.com/Altinn/dialogporten-frontend/commit/bb0c05c110dc0b8e6b586bcaa1ce2494e92bf23e))

## [1.92.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.91.0...v1.92.0) (2025-11-03)


### Features

* add feature-flag for not reversing person names due to ongoing API changes ([#3079](https://github.com/Altinn/dialogporten-frontend/issues/3079)) ([68f2928](https://github.com/Altinn/dialogporten-frontend/commit/68f29284f1f688f53fc7a1a720c343934ff6b833))


### Bug Fixes

* always refetch dialog on mount to ensure correct content is loaded ([#3088](https://github.com/Altinn/dialogporten-frontend/issues/3088)) ([d1c4f1b](https://github.com/Altinn/dialogporten-frontend/commit/d1c4f1be6574ef1650d04054edf3abb5d8c0ebb7))
* Change root with content extendedStatus ([#3072](https://github.com/Altinn/dialogporten-frontend/issues/3072)) ([80807c9](https://github.com/Altinn/dialogporten-frontend/commit/80807c9bb3d7853702f02650b45733bae00cc8f8))

## [1.91.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.5...v1.91.0) (2025-10-30)


### Features

* Add returnUrl parameter on URLs to apps with receipt to ensure that closing receipt returns back to correct inbox ([#3070](https://github.com/Altinn/dialogporten-frontend/issues/3070)) ([ad558e6](https://github.com/Altinn/dialogporten-frontend/commit/ad558e662ee335f0176707f36b6bac47a1c200e4))

## [1.90.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.4...v1.90.5) (2025-10-29)


### Bug Fixes

* **ci:** include more packages when checking for app changes ([#3067](https://github.com/Altinn/dialogporten-frontend/issues/3067)) ([ebdd29e](https://github.com/Altinn/dialogporten-frontend/commit/ebdd29e686596badc9231a9a2a45cec1a953758a))

## [1.90.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.3...v1.90.4) (2025-10-29)


### Bug Fixes

* support left, center and right alignment for tables ([#3065](https://github.com/Altinn/dialogporten-frontend/issues/3065)) ([b9ccf7b](https://github.com/Altinn/dialogporten-frontend/commit/b9ccf7b3ea160c7affb73a364841d405c6ae2584))

## [1.90.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.2...v1.90.3) (2025-10-29)


### Bug Fixes

* format name and type of avatar of party representative based on actor id ([#3060](https://github.com/Altinn/dialogporten-frontend/issues/3060)) ([58102e4](https://github.com/Altinn/dialogporten-frontend/commit/58102e4651af9442e58d6a4818fd52fcd793d8ef))

## [1.90.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.1...v1.90.2) (2025-10-27)


### Bug Fixes

* About page texts ([#3050](https://github.com/Altinn/dialogporten-frontend/issues/3050)) ([322bc01](https://github.com/Altinn/dialogporten-frontend/commit/322bc0133d4e6cca4207f49081580445aa79021f))

## [1.90.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.90.0...v1.90.1) (2025-10-24)


### Bug Fixes

* Implement new texts for About page ([b124b51](https://github.com/Altinn/dialogporten-frontend/commit/b124b512a3af19c33525f858a8f99901832cb84a))
* Update MainContentRef error message ([#3043](https://github.com/Altinn/dialogporten-frontend/issues/3043)) ([08034e0](https://github.com/Altinn/dialogporten-frontend/commit/08034e0e472e2ff7752d540b2ad33e387f536d26))

## [1.90.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.89.3...v1.90.0) (2025-10-23)


### Features

* Added paries expanded view organization tree ([6d3e3fa](https://github.com/Altinn/dialogporten-frontend/commit/6d3e3fad25b9444ab30c2d4cd8bd0da21dc8e13b))


### Bug Fixes

* Account list - support org search ([#3035](https://github.com/Altinn/dialogporten-frontend/issues/3035)) ([570c784](https://github.com/Altinn/dialogporten-frontend/commit/570c784d766f9e288cf6b0e318992bd2b5dcada5))

## [1.89.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.89.2...v1.89.3) (2025-10-23)


### Bug Fixes

* Add extended status to detailed view ([#3011](https://github.com/Altinn/dialogporten-frontend/issues/3011)) ([72bd20f](https://github.com/Altinn/dialogporten-frontend/commit/72bd20ff50d0120cf380bf752b3855da05363e8d))
* Set correct sender name for sub parties ([#3017](https://github.com/Altinn/dialogporten-frontend/issues/3017)) ([403449d](https://github.com/Altinn/dialogporten-frontend/commit/403449da3f4022974ee8945219b8d62bb43bcd4d))

## [1.89.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.89.1...v1.89.2) (2025-10-20)


### Bug Fixes

* Revert default values for refresh token ([#3005](https://github.com/Altinn/dialogporten-frontend/issues/3005)) ([b87b96b](https://github.com/Altinn/dialogporten-frontend/commit/b87b96b5c995eabe509bd746ff0e1febab743612))

## [1.89.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.89.0...v1.89.1) (2025-10-20)


### Bug Fixes

* refresh token default values ([#3002](https://github.com/Altinn/dialogporten-frontend/issues/3002)) ([d4f122c](https://github.com/Altinn/dialogporten-frontend/commit/d4f122c220df8a346ab17d1bc400bf0dcac4167d))

## [1.89.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.88.2...v1.89.0) (2025-10-17)


### Features

* **bff:** use otel exporter to export logs, metrics and traces ([#2990](https://github.com/Altinn/dialogporten-frontend/issues/2990)) ([600b320](https://github.com/Altinn/dialogporten-frontend/commit/600b32075ec2ceedf2747eea7e1684f6d2f6f3ce))


### Bug Fixes

* Add row gab to header ([d73e9d8](https://github.com/Altinn/dialogporten-frontend/commit/d73e9d82f46fbdb8777afa78d20f29b9d618db33))
* **bff:** remove hardcoded otel endpoint and protocol ([#2996](https://github.com/Altinn/dialogporten-frontend/issues/2996)) ([e08c2b8](https://github.com/Altinn/dialogporten-frontend/commit/e08c2b8a86068b14ff45d582e961f5724e12f519))
* Remove bankruptcy group title and description ([#2993](https://github.com/Altinn/dialogporten-frontend/issues/2993)) ([39f96db](https://github.com/Altinn/dialogporten-frontend/commit/39f96db89b9843a34408f2dcf58790a19f66848e))
* Set correct default window size ([#2998](https://github.com/Altinn/dialogporten-frontend/issues/2998)) ([3066acc](https://github.com/Altinn/dialogporten-frontend/commit/3066accf4a689e45f50e933c7d880666a9c8eb96))
* title for account menu on mobile ([#2997](https://github.com/Altinn/dialogporten-frontend/issues/2997)) ([5e4fbfd](https://github.com/Altinn/dialogporten-frontend/commit/5e4fbfd5d0fc8f05c1317a0169c00e0aec8c072d))

## [1.88.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.88.1...v1.88.2) (2025-10-16)


### Bug Fixes

* flaky e2e profile test ([#2991](https://github.com/Altinn/dialogporten-frontend/issues/2991)) ([686e459](https://github.com/Altinn/dialogporten-frontend/commit/686e459c4b53350fa7aa3d125fc528a7d3a286aa))

## [1.88.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.88.0...v1.88.1) (2025-10-16)


### Bug Fixes

* feature api error ([#2988](https://github.com/Altinn/dialogporten-frontend/issues/2988)) ([fada77b](https://github.com/Altinn/dialogporten-frontend/commit/fada77b90461f4d7e0696ea86e266ac0e835a0ff))

## [1.88.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.87.0...v1.88.0) (2025-10-16)


### Features

* Add extended status label to dialog list ([#2985](https://github.com/Altinn/dialogporten-frontend/issues/2985)) ([72f7ad5](https://github.com/Altinn/dialogporten-frontend/commit/72f7ad55cf4891db35ecce4e4f87a5b639078a07))


### Bug Fixes

* Improving issue where Header breaks into two lines ([9708621](https://github.com/Altinn/dialogporten-frontend/commit/9708621dd1d0616f35f37d194fc7cd5873e0a547))
* Output folder path ([4cf08d4](https://github.com/Altinn/dialogporten-frontend/commit/4cf08d40a27bf487accaf81b97f8238a5d79ea89))
* Output path for polaris extraction ([a991447](https://github.com/Altinn/dialogporten-frontend/commit/a99144703c8e15ef80b89daaf44e151c9c4ab22b))

## [1.87.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.86.0...v1.87.0) (2025-10-16)


### Features

* Add integration between Polaris and Github ([8317a16](https://github.com/Altinn/dialogporten-frontend/commit/8317a168a09e4575083f401769230a57cd8fe573))


### Bug Fixes

* subscription issues ([#2979](https://github.com/Altinn/dialogporten-frontend/issues/2979)) ([d6f7720](https://github.com/Altinn/dialogporten-frontend/commit/d6f77202bc5c74311a5d4f93a8d0de8883316161))

## [1.86.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.85.0...v1.86.0) (2025-10-15)


### Features

* **infra:** Enable OTEL for container app env ([#2968](https://github.com/Altinn/dialogporten-frontend/issues/2968)) ([1286382](https://github.com/Altinn/dialogporten-frontend/commit/1286382fe80aacfb9c50919b3a84aadede4bff70))


### Bug Fixes

* **bff:** ensure more errors are logged using node-logger ([#2967](https://github.com/Altinn/dialogporten-frontend/issues/2967)) ([0b5f016](https://github.com/Altinn/dialogporten-frontend/commit/0b5f0168c903e133169c2dbf1a3e2139d76dc0cd))
* minor tweaks to props for deleted accounts ([#2973](https://github.com/Altinn/dialogporten-frontend/issues/2973)) ([7184c01](https://github.com/Altinn/dialogporten-frontend/commit/7184c01fc9740a1f3ed3cd2615877d6c8cacf266))
* Skip onboarding steps for hidden elements ([#2971](https://github.com/Altinn/dialogporten-frontend/issues/2971)) ([1b619a2](https://github.com/Altinn/dialogporten-frontend/commit/1b619a2104f711f93e75d66176b22dd47dbe7941))

## [1.85.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.84.1...v1.85.0) (2025-10-15)


### Features

* Bump AC v42.5 ([#2966](https://github.com/Altinn/dialogporten-frontend/issues/2966)) ([416526e](https://github.com/Altinn/dialogporten-frontend/commit/416526e7c50f0a07848c3839e123581c14b659b3))


### Bug Fixes

* **bff:** ensure error logger is used for errors ([#2953](https://github.com/Altinn/dialogporten-frontend/issues/2953)) ([157b738](https://github.com/Altinn/dialogporten-frontend/commit/157b738283e1b51af2ec9ffd3af491129cb21090))
* Bump AC v42.4 ([#2960](https://github.com/Altinn/dialogporten-frontend/issues/2960)) ([e4c341e](https://github.com/Altinn/dialogporten-frontend/commit/e4c341e240fc45ebb6e5177fdbdebd70d3041ad9))
* **frontend:** ensure we trace feature flag request ([#2963](https://github.com/Altinn/dialogporten-frontend/issues/2963)) ([6122bf4](https://github.com/Altinn/dialogporten-frontend/commit/6122bf4b8151216880bd49ff01c113665d178424))
* only show attachment links with consumer type AttachmentUrlConsumer.Gui ([#2965](https://github.com/Altinn/dialogporten-frontend/issues/2965)) ([b9af5be](https://github.com/Altinn/dialogporten-frontend/commit/b9af5be37421591053c274e4fe230fe030d7e4c0))

## [1.84.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.84.0...v1.84.1) (2025-10-15)


### Bug Fixes

* Fixing notification settings on deleted party ([#2956](https://github.com/Altinn/dialogporten-frontend/issues/2956)) ([4be90ea](https://github.com/Altinn/dialogporten-frontend/commit/4be90ea52af0c895e976703cd777acb7a704bd74))

## [1.84.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.5...v1.84.0) (2025-10-14)


### Features

* Added i18n strings for Profile page. ([5ba95cb](https://github.com/Altinn/dialogporten-frontend/commit/5ba95cb0777137e88e1b53bca1ce48ab05f7ef61))


### Bug Fixes

* Fixed companies string ([95bc41f](https://github.com/Altinn/dialogporten-frontend/commit/95bc41fd8e30f39c5c6c9de03cbbbf78fc34ad3d))

## [1.83.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.4...v1.83.5) (2025-10-14)


### Bug Fixes

* disable save button for notification setting if there are no changes ([#2948](https://github.com/Altinn/dialogporten-frontend/issues/2948)) ([3bbf3a8](https://github.com/Altinn/dialogporten-frontend/commit/3bbf3a8da51ff48bcd7a2cc68ac2affedc7d9d60))

## [1.83.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.3...v1.83.4) (2025-10-14)


### Bug Fixes

* **bff:** increase max replicas ([#2941](https://github.com/Altinn/dialogporten-frontend/issues/2941)) ([3b5837c](https://github.com/Altinn/dialogporten-frontend/commit/3b5837cc37d74b5ef4013c8dbfde0450419af71f))
* Hide onboarding trigger on profile notifications and settings ([#2944](https://github.com/Altinn/dialogporten-frontend/issues/2944)) ([c52e162](https://github.com/Altinn/dialogporten-frontend/commit/c52e162bdf7dacbcfce84b12af65a8556c870b95))
* tweaks before release ([#2947](https://github.com/Altinn/dialogporten-frontend/issues/2947)) ([844ebe3](https://github.com/Altinn/dialogporten-frontend/commit/844ebe3d28e8bdb8e20026b25d891f2ac4889ee6))
* Updated link and about texts ([a2fa7bc](https://github.com/Altinn/dialogporten-frontend/commit/a2fa7bcc55e8913a9e7fad11dc4751643f321529))

## [1.83.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.2...v1.83.3) (2025-10-14)


### Bug Fixes

* enable api integration for core in production ([#2933](https://github.com/Altinn/dialogporten-frontend/issues/2933)) ([9103ace](https://github.com/Altinn/dialogporten-frontend/commit/9103acef9afa8b0074ff91f8a6d709c8ab3be35c))
* **frontend:** clean up errors reported on failed queries ([#2940](https://github.com/Altinn/dialogporten-frontend/issues/2940)) ([dd1ee49](https://github.com/Altinn/dialogporten-frontend/commit/dd1ee49b48071e405840880e9fe13fd121fdd345))

## [1.83.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.1...v1.83.2) (2025-10-14)


### Bug Fixes

* re-enable feature toggle api ([#2930](https://github.com/Altinn/dialogporten-frontend/issues/2930)) ([63fc65d](https://github.com/Altinn/dialogporten-frontend/commit/63fc65ddad23e1b45eaaab161e2144a80519106b))

## [1.83.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.83.0...v1.83.1) (2025-10-13)


### Bug Fixes

* format ssn consistently across af ([#2929](https://github.com/Altinn/dialogporten-frontend/issues/2929)) ([ecbc813](https://github.com/Altinn/dialogporten-frontend/commit/ecbc813cb103856119015955a853a6acb54338ef))
* Page title beta suffix ([#2924](https://github.com/Altinn/dialogporten-frontend/issues/2924)) ([a5695ee](https://github.com/Altinn/dialogporten-frontend/commit/a5695eeb7ee06fa7fb79f8d27fe43a38efc41dfc))

## [1.83.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.82.3...v1.83.0) (2025-10-13)


### Features

* Onboarding profile ([#2867](https://github.com/Altinn/dialogporten-frontend/issues/2867)) ([dcdd801](https://github.com/Altinn/dialogporten-frontend/commit/dcdd8016a86488b23668bd4bc3b56b8b0ac842f8))


### Bug Fixes

* sub parties with different names than parent does not get grouped ([#2921](https://github.com/Altinn/dialogporten-frontend/issues/2921)) ([a23e9c2](https://github.com/Altinn/dialogporten-frontend/commit/a23e9c2240d76324956ed32cabae6b9aacb5be5d))

## [1.82.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.82.2...v1.82.3) (2025-10-13)


### Bug Fixes

* inconsistent avatar groups for used by for notifications ([#2919](https://github.com/Altinn/dialogporten-frontend/issues/2919)) ([c2b010a](https://github.com/Altinn/dialogporten-frontend/commit/c2b010ab63718cb71db54a70e2397c2338db06f5))

## [1.82.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.82.1...v1.82.2) (2025-10-13)


### Bug Fixes

* **bff:** use correct secret ref for app configuration conn string ([#2911](https://github.com/Altinn/dialogporten-frontend/issues/2911)) ([778c960](https://github.com/Altinn/dialogporten-frontend/commit/778c960ef9c5ea2cc83ead1e91712ad2c1964512))
* **infra:** ensure correct hostname for maintenance backend ([#2884](https://github.com/Altinn/dialogporten-frontend/issues/2884)) ([102a4dc](https://github.com/Altinn/dialogporten-frontend/commit/102a4dcd45c73a7a3ef7088cc0b7803978c3b97c))

## [1.82.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.82.0...v1.82.1) (2025-10-13)


### Bug Fixes

* deleted parties not possible to choose as selected or current party ([#2904](https://github.com/Altinn/dialogporten-frontend/issues/2904)) ([c703ea6](https://github.com/Altinn/dialogporten-frontend/commit/c703ea6d330fe892774ffee4e4dcbc58698e8cf4))

## [1.82.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.81.1...v1.82.0) (2025-10-10)


### Features

* basic feature toggle API  ([6efc36a](https://github.com/Altinn/dialogporten-frontend/commit/6efc36aa6f260a763f521601d39b737a95a874ae))
* basic feature toggle API  ([#2835](https://github.com/Altinn/dialogporten-frontend/issues/2835)) ([6efc36a](https://github.com/Altinn/dialogporten-frontend/commit/6efc36aa6f260a763f521601d39b737a95a874ae))
* organize accounts across AF ([#2890](https://github.com/Altinn/dialogporten-frontend/issues/2890)) ([02f0b8d](https://github.com/Altinn/dialogporten-frontend/commit/02f0b8dc464a0d83b36142869fa15e940c747a02))

## [1.81.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.81.0...v1.81.1) (2025-10-08)


### Bug Fixes

* Fix savedsearch icon size and globalmenu icons on safari ([#2887](https://github.com/Altinn/dialogporten-frontend/issues/2887)) ([e59d051](https://github.com/Altinn/dialogporten-frontend/commit/e59d051bbc2a409145ab6542f75adca3faef091d))

## [1.81.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.80.0...v1.81.0) (2025-10-07)


### Features

* Fixed actor list bugs. Added grouping logic. Refactoring ([3b75b98](https://github.com/Altinn/dialogporten-frontend/commit/3b75b9879a13369f32bde6e77812ef2f26b60169))


### Bug Fixes

* saved search safari fix ([#2873](https://github.com/Altinn/dialogporten-frontend/issues/2873)) ([3774a4e](https://github.com/Altinn/dialogporten-frontend/commit/3774a4ea490e18d9512850a18815c027a391bd21))

## [1.80.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.79.0...v1.80.0) (2025-10-07)


### Features

* Added skeleton loading to Profile pages ([26f2d03](https://github.com/Altinn/dialogporten-frontend/commit/26f2d03d8377cce641a2a29ec638f5c08f787b58))


### Bug Fixes

* Fix savedSearch icon on Safari zoom ([#2872](https://github.com/Altinn/dialogporten-frontend/issues/2872)) ([cd90497](https://github.com/Altinn/dialogporten-frontend/commit/cd90497d094082a0a3654d4807fc51205209f726))
* **infra:** ensure correct naming for app configuration ([#2866](https://github.com/Altinn/dialogporten-frontend/issues/2866)) ([6ddfb07](https://github.com/Altinn/dialogporten-frontend/commit/6ddfb07991bdb7202d1683c625ffeba71c6148d1))

## [1.79.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.78.1...v1.79.0) (2025-10-03)


### Features

* Added toolbar filter to Notification Page ([47bb7da](https://github.com/Altinn/dialogporten-frontend/commit/47bb7dabb4ca7066fd8448ddfba33d72e7aca72f))
* **infra:** add app configuration ([#2859](https://github.com/Altinn/dialogporten-frontend/issues/2859)) ([335466e](https://github.com/Altinn/dialogporten-frontend/commit/335466ecc5d980e1ac09a35fa5235775ea32c476))


### Bug Fixes

* **frontend:** improve error tracking ([#2853](https://github.com/Altinn/dialogporten-frontend/issues/2853)) ([5047109](https://github.com/Altinn/dialogporten-frontend/commit/5047109ae3f0b8bd15a0a6e3ca80b4cbffce807d))

## [1.78.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.78.0...v1.78.1) (2025-10-02)


### Bug Fixes

* fix safari icons on zoom ([#2851](https://github.com/Altinn/dialogporten-frontend/issues/2851)) ([a817271](https://github.com/Altinn/dialogporten-frontend/commit/a817271f9f44f21d25104f5c1b78ee535324be1a))
* improvements to filtering party types in party overview ([#2849](https://github.com/Altinn/dialogporten-frontend/issues/2849)) ([7d8326d](https://github.com/Altinn/dialogporten-frontend/commit/7d8326d623026abd750c99f22854e076df53bd39))

## [1.78.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.77.0...v1.78.0) (2025-10-02)


### Features

* Settings page + other profile improvements ([c054d5b](https://github.com/Altinn/dialogporten-frontend/commit/c054d5ba908065bd7da88a454584b33c48bad45a))


### Bug Fixes

* **frontend:** avoid tracking unhandled exceptions ([#2845](https://github.com/Altinn/dialogporten-frontend/issues/2845)) ([0a57683](https://github.com/Altinn/dialogporten-frontend/commit/0a5768391ea43420339d53ae8660d17ef10a510a))
* Some minor fixes to Settings page ([4af0faa](https://github.com/Altinn/dialogporten-frontend/commit/4af0faa104c4feac3f6a17e02a368eb4e6446b7e))

## [1.77.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.76.1...v1.77.0) (2025-10-01)


### Features

* Added counter to usage of private notification email/phone ([29663f7](https://github.com/Altinn/dialogporten-frontend/commit/29663f7f6671bbdcb7eaa0f7ff6e18df6a1ac761))


### Bug Fixes

* Remove link indication for org no. ([098ccb5](https://github.com/Altinn/dialogporten-frontend/commit/098ccb52ccedc2b948ae089d4c10b82fe887ed65))
* Remove link indication for org no. ([a16bfea](https://github.com/Altinn/dialogporten-frontend/commit/a16bfea48ca9c93f4ff0a1514f0afeb5cce5a56c))
* update url to access management to point to at23 ([#2828](https://github.com/Altinn/dialogporten-frontend/issues/2828)) ([61f3e6c](https://github.com/Altinn/dialogporten-frontend/commit/61f3e6c53b2edb0b5426f06eca9357e5424719c3))

## [1.76.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.76.0...v1.76.1) (2025-10-01)


### Bug Fixes

* update to latest version of altinn-components 0.41.0 ([#2823](https://github.com/Altinn/dialogporten-frontend/issues/2823)) ([64de38f](https://github.com/Altinn/dialogporten-frontend/commit/64de38f625ff7a4ba725f9fa3506bb4731c6c1e7))

## [1.76.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.75.0...v1.76.0) (2025-09-30)


### Features

* Added phone number validation same as Core backend ([531f81f](https://github.com/Altinn/dialogporten-frontend/commit/531f81fb001a1f9ab6a5c8371b64300130b0d48f))
* Implemented new Altinn Core API endpoint for notifications ([ada23e9](https://github.com/Altinn/dialogporten-frontend/commit/ada23e92619b854844ee79ced0d79722acd6c6fc))
* refactor global menu for profile ([#2818](https://github.com/Altinn/dialogporten-frontend/issues/2818)) ([bb9611b](https://github.com/Altinn/dialogporten-frontend/commit/bb9611bd45a6214c1977ed79cc51362f6e82a384))


### Bug Fixes

* **env:** point to at23 instead of at22 for test url + SLO A2-fix ([#2809](https://github.com/Altinn/dialogporten-frontend/issues/2809)) ([4d47236](https://github.com/Altinn/dialogporten-frontend/commit/4d472368dbdc16ab4699691fa27a77be2acb1fbf))
* User address change URL for test env ([aa19a81](https://github.com/Altinn/dialogporten-frontend/commit/aa19a8133676efe430762ac720097dcc12709a5b))
* wrong env assumed ([#2819](https://github.com/Altinn/dialogporten-frontend/issues/2819)) ([6f06a96](https://github.com/Altinn/dialogporten-frontend/commit/6f06a9654d735898c18c2615780b7e5f4824c07a))

## [1.75.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.74.0...v1.75.0) (2025-09-26)


### Features

* Use Core AT env and enable profile in AF AT env ([5de0ef7](https://github.com/Altinn/dialogporten-frontend/commit/5de0ef7b3a7090076071b37d1877f0cd4a49c85d))


### Bug Fixes

* Notification page texts ([43ea997](https://github.com/Altinn/dialogporten-frontend/commit/43ea99710e2da89cec5f48796af692f83361589b))

## [1.74.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.73.0...v1.74.0) (2025-09-26)


### Features

* Introduce bankruptcy dialogs group and put on top of the dialog list ([#2794](https://github.com/Altinn/dialogporten-frontend/issues/2794)) ([724935c](https://github.com/Altinn/dialogporten-frontend/commit/724935ce42e0af77c7017ae2a9bb58b63ab79a63))


### Bug Fixes

* display service owners with name for preferred locale ([#2802](https://github.com/Altinn/dialogporten-frontend/issues/2802)) ([1f21aa6](https://github.com/Altinn/dialogporten-frontend/commit/1f21aa65274683d290455b15036d9e64172dc828))
* Using test API for personal notification settings in all env except in prod ([48e4bbb](https://github.com/Altinn/dialogporten-frontend/commit/48e4bbba133bb601366abc7b303da53ceaf7018e))

## [1.73.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.72.2...v1.73.0) (2025-09-26)


### Features

* Added search to Profile Notifications Page ([fdb0fe3](https://github.com/Altinn/dialogporten-frontend/commit/fdb0fe34b6b7cf6a4e584aeca9c962070b703eb5))
* format party names by formatDisplayName ([#2796](https://github.com/Altinn/dialogporten-frontend/issues/2796)) ([9d4ca73](https://github.com/Altinn/dialogporten-frontend/commit/9d4ca73f5bd697d3817bf51a2ad019bca6c01b68))

## [1.72.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.72.1...v1.72.2) (2025-09-25)


### Bug Fixes

* add authenticated query hooks and improve token handling ([#2783](https://github.com/Altinn/dialogporten-frontend/issues/2783)) ([efc7625](https://github.com/Altinn/dialogporten-frontend/commit/efc7625f0c6c6261cfe5b301b39e1290f01080f7))

## [1.72.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.72.0...v1.72.1) (2025-09-25)


### Bug Fixes

* broken e2e tests after aria label change on close button ([#2785](https://github.com/Altinn/dialogporten-frontend/issues/2785)) ([5234bb3](https://github.com/Altinn/dialogporten-frontend/commit/5234bb3e094f6e640289f94e78e0e5cabb9233e8))
* **frontend:** make sure we can identify the app in AI easier ([#2781](https://github.com/Altinn/dialogporten-frontend/issues/2781)) ([d689179](https://github.com/Altinn/dialogporten-frontend/commit/d6891794ed298dd42950cabdc03d90698b39063c))

## [1.72.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.71.4...v1.72.0) (2025-09-24)


### Features

* Implemented new design for subparties ([5f02ae1](https://github.com/Altinn/dialogporten-frontend/commit/5f02ae142fc05a80c15a5717f03cf75701fcaa47))


### Bug Fixes

* Focus trap for tour popover og modal esc support ([#2769](https://github.com/Altinn/dialogporten-frontend/issues/2769)) ([4b8fe7c](https://github.com/Altinn/dialogporten-frontend/commit/4b8fe7c5935466569f26b9acedb1f0bd5663e8da))

## [1.71.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.71.3...v1.71.4) (2025-09-24)


### Bug Fixes

* remove unwanted logged in label in sidebar ([#2772](https://github.com/Altinn/dialogporten-frontend/issues/2772)) ([05dd0e5](https://github.com/Altinn/dialogporten-frontend/commit/05dd0e5005c8e68b78bf9acdf1b56bfa878aae39))

## [1.71.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.71.2...v1.71.3) (2025-09-24)


### Bug Fixes

* reintroduce logged in as label in global menu after it disappeared because of api changes ([#2770](https://github.com/Altinn/dialogporten-frontend/issues/2770)) ([325e46c](https://github.com/Altinn/dialogporten-frontend/commit/325e46c0183c160e3cddcb8c9ae156571f5da926))

## [1.71.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.71.1...v1.71.2) (2025-09-23)


### Bug Fixes

* **frontend:** use start and stop tracking to avoid timing issues ([#2766](https://github.com/Altinn/dialogporten-frontend/issues/2766)) ([e54d074](https://github.com/Altinn/dialogporten-frontend/commit/e54d074d25015b0054ec55729a721a0590aa6dac))

## [1.71.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.71.0...v1.71.1) (2025-09-23)


### Bug Fixes

* e2e test ([#2764](https://github.com/Altinn/dialogporten-frontend/issues/2764)) ([b371b8a](https://github.com/Altinn/dialogporten-frontend/commit/b371b8ad32a648dbadc4f9a25f05251a97144006))

## [1.71.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.70.1...v1.71.0) (2025-09-23)


### Features

* keyboard navigation for toolbar ([#2762](https://github.com/Altinn/dialogporten-frontend/issues/2762)) ([5c24632](https://github.com/Altinn/dialogporten-frontend/commit/5c2463225ff858032e3d7c1de97d01f5094b1c8c))
* Showing deleted actors if chosen in filter on Parties profile page ([402c030](https://github.com/Altinn/dialogporten-frontend/commit/402c0305ab73f805795521f72c22cfd94deae965))

## [1.70.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.70.0...v1.70.1) (2025-09-22)


### Bug Fixes

* Capitalize double names with dash ([#2745](https://github.com/Altinn/dialogporten-frontend/issues/2745)) ([9fe8800](https://github.com/Altinn/dialogporten-frontend/commit/9fe880091fbc58ff0bca6f430345499a9e2130ea))
* **frontend:** make page tracking more robust ([#2760](https://github.com/Altinn/dialogporten-frontend/issues/2760)) ([04c24af](https://github.com/Altinn/dialogporten-frontend/commit/04c24afc39693886b3414e9ff73ea26e9c54ea6f))

## [1.70.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.69.0...v1.70.0) (2025-09-19)


### Features

* Added modal for changing user notifications. ([5dd21de](https://github.com/Altinn/dialogporten-frontend/commit/5dd21de155df694e193402431fc9376b62982269))
* Notification settings for user's parties ([c35e39d](https://github.com/Altinn/dialogporten-frontend/commit/c35e39d0db04377ef54fab585c1faa6ad9593066))


### Bug Fixes

* **frontend:** avoid errors from AI calculating page durations ([#2748](https://github.com/Altinn/dialogporten-frontend/issues/2748)) ([2c5b466](https://github.com/Altinn/dialogporten-frontend/commit/2c5b4661bfa2ca6f311cdec22a6fceafea51862e))

## [1.69.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.68.2...v1.69.0) (2025-09-18)


### Features

* Close button for welcome modal ([#2736](https://github.com/Altinn/dialogporten-frontend/issues/2736)) ([6bc9041](https://github.com/Altinn/dialogporten-frontend/commit/6bc90410d32cfeb4a9882f9239058697786bc2be))

## [1.68.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.68.1...v1.68.2) (2025-09-18)


### Bug Fixes

* **frontend:** remove pageview calculations ([#2739](https://github.com/Altinn/dialogporten-frontend/issues/2739)) ([1ad7c26](https://github.com/Altinn/dialogporten-frontend/commit/1ad7c2637715ba69553f0f9ea11b303dc84e9299))

## [1.68.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.68.0...v1.68.1) (2025-09-17)


### Bug Fixes

* correct page title translations ([#2733](https://github.com/Altinn/dialogporten-frontend/issues/2733)) ([82f718a](https://github.com/Altinn/dialogporten-frontend/commit/82f718ac1b8ffe88839126d1fe6f0a95a2c9aeb2))

## [1.68.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.67.0...v1.68.0) (2025-09-16)


### Features

* Added validation to phone number and email fields ([aad7219](https://github.com/Altinn/dialogporten-frontend/commit/aad7219d27afc7e2a884c4eeefebfc4cf74165a9))


### Bug Fixes

* **frontend:** fix pageview calculations ([#2731](https://github.com/Altinn/dialogporten-frontend/issues/2731)) ([ab2cf2a](https://github.com/Altinn/dialogporten-frontend/commit/ab2cf2a8cf8756e7e19c9f28cb3d73b4c7599343))

## [1.67.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.5...v1.67.0) (2025-09-16)


### Features

* Dymanic page title ([#2723](https://github.com/Altinn/dialogporten-frontend/issues/2723)) ([54b0d67](https://github.com/Altinn/dialogporten-frontend/commit/54b0d67efeb0f4c714c8f75058293234eaa24722))


### Bug Fixes

* **lang:** change html lang tag on language change ([#2725](https://github.com/Altinn/dialogporten-frontend/issues/2725)) ([bf6a79a](https://github.com/Altinn/dialogporten-frontend/commit/bf6a79a3702361ff479ec262b89598f2e11d1352))

## [1.66.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.4...v1.66.5) (2025-09-15)


### Bug Fixes

* improve page tracking ([#2696](https://github.com/Altinn/dialogporten-frontend/issues/2696)) ([c0eaca1](https://github.com/Altinn/dialogporten-frontend/commit/c0eaca1ff93d17851df05f31a260990bbbff37ca))

## [1.66.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.3...v1.66.4) (2025-09-15)


### Bug Fixes

* duplicate test ids for sub items in sidemenu ([#2718](https://github.com/Altinn/dialogporten-frontend/issues/2718)) ([b231759](https://github.com/Altinn/dialogporten-frontend/commit/b231759246c5dc42258e5089862cfdd7b6789a15))

## [1.66.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.2...v1.66.3) (2025-09-15)


### Bug Fixes

* improve instrumentation ([#2658](https://github.com/Altinn/dialogporten-frontend/issues/2658)) ([dbbd384](https://github.com/Altinn/dialogporten-frontend/commit/dbbd3842765699085244864cee1ee5c9ca06e680))

## [1.66.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.1...v1.66.2) (2025-09-12)


### Bug Fixes

* **bff:** add dialogporten to health check ([#2704](https://github.com/Altinn/dialogporten-frontend/issues/2704)) ([f6c11db](https://github.com/Altinn/dialogporten-frontend/commit/f6c11dbe0c8712a8c6eb1889246c0c5323290d73))
* use sender in filters instead of senders from 100 first dialogs ([#2710](https://github.com/Altinn/dialogporten-frontend/issues/2710)) ([1eb3d79](https://github.com/Altinn/dialogporten-frontend/commit/1eb3d792914c67b06da44d381152448887be014b))

## [1.66.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.66.0...v1.66.1) (2025-09-12)


### Bug Fixes

* tour not showing ([#2702](https://github.com/Altinn/dialogporten-frontend/issues/2702)) ([66d4a7f](https://github.com/Altinn/dialogporten-frontend/commit/66d4a7f0d80ef3aac27d671f99bd389235da7c30))

## [1.66.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.65.3...v1.66.0) (2025-09-12)


### Features

* New modal design. Improved logic for notification settings. ([daabc56](https://github.com/Altinn/dialogporten-frontend/commit/daabc566dee85e1484eb28a5af7337ecb92134fd))

## [1.65.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.65.2...v1.65.3) (2025-09-12)


### Bug Fixes

* **deps:** update dependency typeorm to v0.3.26 ([#2288](https://github.com/Altinn/dialogporten-frontend/issues/2288)) ([c6e2abe](https://github.com/Altinn/dialogporten-frontend/commit/c6e2abe68dfdbc277cf36d552bd0daf688f558a0))
* prevent cursor jump in search input ([#2697](https://github.com/Altinn/dialogporten-frontend/issues/2697)) ([e51aeb9](https://github.com/Altinn/dialogporten-frontend/commit/e51aeb93d375892975b06f199a88a1c6842eea68))

## [1.65.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.65.1...v1.65.2) (2025-09-11)


### Bug Fixes

* add test ids to sidebar menu items ([#2691](https://github.com/Altinn/dialogporten-frontend/issues/2691)) ([1d882f1](https://github.com/Altinn/dialogporten-frontend/commit/1d882f11f2d2264bf81ed0a1b32097bcccfef9bc))
* **autocomplete:** avoid duplicate params when org matches query ([#2689](https://github.com/Altinn/dialogporten-frontend/issues/2689)) ([a4974c4](https://github.com/Altinn/dialogporten-frontend/commit/a4974c445837024942a90f92bc428562692c45d5))

## [1.65.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.65.0...v1.65.1) (2025-09-09)


### Bug Fixes

* wait on subscription to be established before loading fce ([#2671](https://github.com/Altinn/dialogporten-frontend/issues/2671)) ([d2a84e1](https://github.com/Altinn/dialogporten-frontend/commit/d2a84e17c88e0d21e06ae6645e75f438ad2acd17))

## [1.65.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.64.3...v1.65.0) (2025-09-08)


### Features

* support for github flavored markdown for table support in markdown/html ([#2669](https://github.com/Altinn/dialogporten-frontend/issues/2669)) ([611594f](https://github.com/Altinn/dialogporten-frontend/commit/611594f781eea4b92d044de90fe4bdddedce997e))

## [1.64.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.64.2...v1.64.3) (2025-09-08)


### Bug Fixes

* group search results into a single group with a description ([#2662](https://github.com/Altinn/dialogporten-frontend/issues/2662)) ([ab8d638](https://github.com/Altinn/dialogporten-frontend/commit/ab8d6384381bb21b76f55e253d50336656bfffc9))
* Update maintenance page support email ([#2660](https://github.com/Altinn/dialogporten-frontend/issues/2660)) ([d1ce046](https://github.com/Altinn/dialogporten-frontend/commit/d1ce04614b404e3ce9b3ed058375b54b4ba6d029))

## [1.64.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.64.1...v1.64.2) (2025-09-05)


### Bug Fixes

* set secure cookie only when session exists ([#2656](https://github.com/Altinn/dialogporten-frontend/issues/2656)) ([613cf34](https://github.com/Altinn/dialogporten-frontend/commit/613cf346d406120aed10c1a5f4a75604d820dd88))

## [1.64.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.64.0...v1.64.1) (2025-09-04)


### Bug Fixes

* **bff:** ensure security headers are always exposed ([#2651](https://github.com/Altinn/dialogporten-frontend/issues/2651)) ([348b440](https://github.com/Altinn/dialogporten-frontend/commit/348b440d5eb7d1a955f3a0c0cc4975deb24136f0))
* ensure gql requests are instrumented properly ([#2653](https://github.com/Altinn/dialogporten-frontend/issues/2653)) ([05f9182](https://github.com/Altinn/dialogporten-frontend/commit/05f9182ca0bed08dafa513e006abbdf7342ce1a5))
* improvements to searchbar ([#2648](https://github.com/Altinn/dialogporten-frontend/issues/2648)) ([272c2c3](https://github.com/Altinn/dialogporten-frontend/commit/272c2c3f9701f3eebe3702f17327e1babc7ea235))

## [1.64.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.6...v1.64.0) (2025-09-03)


### Features

* **frontend:** add tracking for dialog actions ([#2646](https://github.com/Altinn/dialogporten-frontend/issues/2646)) ([eb9ad76](https://github.com/Altinn/dialogporten-frontend/commit/eb9ad765e16c6025d177aeba15cc61453847e2c9))


### Bug Fixes

* **app-insights:** avoid tracing every http request ([#2636](https://github.com/Altinn/dialogporten-frontend/issues/2636)) ([84c677b](https://github.com/Altinn/dialogporten-frontend/commit/84c677b28ea3eacc45aecf2139af3648eb02bdfa))
* **frontend:** use correct way of setting headers when tracking ([#2647](https://github.com/Altinn/dialogporten-frontend/issues/2647)) ([fb94d13](https://github.com/Altinn/dialogporten-frontend/commit/fb94d13d43981aaef191c633213f7710068fc1c6))

## [1.63.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.5...v1.63.6) (2025-09-01)


### Bug Fixes

* beta modal navigation to onboarding missing ctx ([#2621](https://github.com/Altinn/dialogporten-frontend/issues/2621)) ([1a65565](https://github.com/Altinn/dialogporten-frontend/commit/1a655659cac64ef2a212f16e0e4b393f7eedb400))
* do not fetch isAuthenticated in background ([#2623](https://github.com/Altinn/dialogporten-frontend/issues/2623)) ([63019be](https://github.com/Altinn/dialogporten-frontend/commit/63019be2e9c2f5d6516dd968dc2a3677daaca9c2))

## [1.63.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.4...v1.63.5) (2025-08-29)


### Bug Fixes

* adjustments to texts in folders ([#2617](https://github.com/Altinn/dialogporten-frontend/issues/2617)) ([6b9878e](https://github.com/Altinn/dialogporten-frontend/commit/6b9878eb12f757771106aa56f72577011e314f67))

## [1.63.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.3...v1.63.4) (2025-08-29)


### Bug Fixes

* add links to about the new Altinn ([#2614](https://github.com/Altinn/dialogporten-frontend/issues/2614)) ([576c970](https://github.com/Altinn/dialogporten-frontend/commit/576c970e1daa869fc6b382825b80e14a0bb981ea))
* change translations for awaiting and not_applicable ([#2615](https://github.com/Altinn/dialogporten-frontend/issues/2615)) ([cebbadc](https://github.com/Altinn/dialogporten-frontend/commit/cebbadc31defcfcc5cb7af49ba05a8f05444a6aa))
* update texts for folder and use take me back in stead of leave beta as link text ([#2612](https://github.com/Altinn/dialogporten-frontend/issues/2612)) ([ce3e20b](https://github.com/Altinn/dialogporten-frontend/commit/ce3e20bca2b40132e93c797ce95c384454201808))

## [1.63.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.2...v1.63.3) (2025-08-29)


### Bug Fixes

* **infra:** increase resources for bff ([#2610](https://github.com/Altinn/dialogporten-frontend/issues/2610)) ([30bfdda](https://github.com/Altinn/dialogporten-frontend/commit/30bfdda58fbe6f70c9cb647e134af72e827fcc72))

## [1.63.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.1...v1.63.2) (2025-08-29)


### Bug Fixes

* beta modal texts ([#2603](https://github.com/Altinn/dialogporten-frontend/issues/2603)) ([864d7d0](https://github.com/Altinn/dialogporten-frontend/commit/864d7d0245cf7cee64ad258f82fcd19c691a81d6))
* changes to contact section for about inbox page ([#2608](https://github.com/Altinn/dialogporten-frontend/issues/2608)) ([1015810](https://github.com/Altinn/dialogporten-frontend/commit/10158104130185df49e7386dbf6e7183eaa4f595))
* use aktør intead of konto and avgivere consistently ([#2606](https://github.com/Altinn/dialogporten-frontend/issues/2606)) ([1a24794](https://github.com/Altinn/dialogporten-frontend/commit/1a24794fcfbef86373dcacac3e40f490f32c37ae))

## [1.63.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.63.0...v1.63.1) (2025-08-29)


### Bug Fixes

* **graphql:** avoid unnecessary tracing of fields without resolvers ([#2604](https://github.com/Altinn/dialogporten-frontend/issues/2604)) ([ea02f45](https://github.com/Altinn/dialogporten-frontend/commit/ea02f450693d12cc70f6f245677c5a26fbee4d84))

## [1.63.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.62.0...v1.63.0) (2025-08-28)


### Features

* Implement Organization endpoint from core + bugfixes and enhancements ([a991165](https://github.com/Altinn/dialogporten-frontend/commit/a9911655cd0e3ffa0d17f1b8a88e1ba902deb519))


### Bug Fixes

* change html title ([#2598](https://github.com/Altinn/dialogporten-frontend/issues/2598)) ([1b584ff](https://github.com/Altinn/dialogporten-frontend/commit/1b584ff569a672f0ac01eaf47efeab025d82bf53))

## [1.62.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.5...v1.62.0) (2025-08-28)


### Features

* Add e2e for saved searches ([#2591](https://github.com/Altinn/dialogporten-frontend/issues/2591)) ([400d965](https://github.com/Altinn/dialogporten-frontend/commit/400d965bb53f9fa0aafcc03539b9a21ec6e943ba))


### Bug Fixes

* error page translations ([#2593](https://github.com/Altinn/dialogporten-frontend/issues/2593)) ([e586c96](https://github.com/Altinn/dialogporten-frontend/commit/e586c96a2b258e464092cceaaf37290efc4e0875))

## [1.61.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.4...v1.61.5) (2025-08-28)


### Bug Fixes

* Creating SavedSearch now works again ([#2586](https://github.com/Altinn/dialogporten-frontend/issues/2586)) ([cdacf47](https://github.com/Altinn/dialogporten-frontend/commit/cdacf47e665157c96481b11357c640e7c709ca46))
* Creating SavedSearch now works again ([#2589](https://github.com/Altinn/dialogporten-frontend/issues/2589)) ([d2003a6](https://github.com/Altinn/dialogporten-frontend/commit/d2003a622f023b74d83dd5620cc021a124cf41ab))

## [1.61.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.3...v1.61.4) (2025-08-28)


### Bug Fixes

* use only contentUpdatedAfter instead of updatedAt for filter and display label ([#2582](https://github.com/Altinn/dialogporten-frontend/issues/2582)) ([35e3903](https://github.com/Altinn/dialogporten-frontend/commit/35e39031ec813de8fc5b8e1410962d6ed1e57fd5))

## [1.61.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.2...v1.61.3) (2025-08-28)


### Bug Fixes

* update texts for no results and empty folders ([#2580](https://github.com/Altinn/dialogporten-frontend/issues/2580)) ([9d078aa](https://github.com/Altinn/dialogporten-frontend/commit/9d078aa2f2ff042668eb59036b3038be5356d01e))

## [1.61.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.1...v1.61.2) (2025-08-27)


### Bug Fixes

* **text:** update About page with new text ([#2577](https://github.com/Altinn/dialogporten-frontend/issues/2577)) ([0a01eb1](https://github.com/Altinn/dialogporten-frontend/commit/0a01eb1b694ca164e35199d338f150be859b7265))

## [1.61.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.61.0...v1.61.1) (2025-08-27)


### Bug Fixes

* add whitelisted IPs to infra dispatch ([#2575](https://github.com/Altinn/dialogporten-frontend/issues/2575)) ([f37df12](https://github.com/Altinn/dialogporten-frontend/commit/f37df12d244ac8ad7440dd63c1142021de4ccf34))

## [1.61.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.60.0...v1.61.0) (2025-08-27)


### Features

* Hiding profile pages in prod env ([68a92b7](https://github.com/Altinn/dialogporten-frontend/commit/68a92b78b882e6f050f2e66b920bfea364cede1f))
* remove counting and unread badge for accounts ([#2572](https://github.com/Altinn/dialogporten-frontend/issues/2572)) ([6a2faab](https://github.com/Altinn/dialogporten-frontend/commit/6a2faaba8891f3c4b051aa218cac75d9a5eb5a90))


### Bug Fixes

* Improve logic for welcome modal and onboarding ([#2571](https://github.com/Altinn/dialogporten-frontend/issues/2571)) ([839744d](https://github.com/Altinn/dialogporten-frontend/commit/839744d07bedf1caac092ebb781d1449f894caeb))

## [1.60.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.59.0...v1.60.0) (2025-08-27)


### Features

* **infra:** add maintenance page to application gateway ([#2561](https://github.com/Altinn/dialogporten-frontend/issues/2561)) ([7c4b63b](https://github.com/Altinn/dialogporten-frontend/commit/7c4b63bf804d46b03a844b22e5e290f0960f5627))


### Bug Fixes

* **e2e:** close intro modal before clicking dialog ([#2563](https://github.com/Altinn/dialogporten-frontend/issues/2563)) ([5f8f13f](https://github.com/Altinn/dialogporten-frontend/commit/5f8f13fbb1c9db483ba0f3a354356df5effab487))

## [1.59.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.58.0...v1.59.0) (2025-08-26)


### Features

* Add interactive user onboarding ([#2527](https://github.com/Altinn/dialogporten-frontend/issues/2527)) ([4b7bebb](https://github.com/Altinn/dialogporten-frontend/commit/4b7bebbaf75fe77bf08af68d678fbb7713addf8d))


### Bug Fixes

* menu items for global menu ([#2557](https://github.com/Altinn/dialogporten-frontend/issues/2557)) ([fee7e28](https://github.com/Altinn/dialogporten-frontend/commit/fee7e287fe7f747c11c847f2c2965be2f63bd903))

## [1.58.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.57.1...v1.58.0) (2025-08-26)


### Features

* introduce beta modal ([#2554](https://github.com/Altinn/dialogporten-frontend/issues/2554)) ([67fd187](https://github.com/Altinn/dialogporten-frontend/commit/67fd1877ad2bbae2f21b704600394ba4585f57eb))


### Bug Fixes

* floating button was incorrectly placed ([#2556](https://github.com/Altinn/dialogporten-frontend/issues/2556)) ([ed80947](https://github.com/Altinn/dialogporten-frontend/commit/ed809474f6f7576ac096d8a35ff3e2d24c5a37e9))

## [1.57.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.57.0...v1.57.1) (2025-08-25)


### Bug Fixes

* prepare global menu for beta release + couple of fixes to about routing ([#2552](https://github.com/Altinn/dialogporten-frontend/issues/2552)) ([f750821](https://github.com/Altinn/dialogporten-frontend/commit/f75082182cc61b1927a89cec18db0e2d60d29bcb))

## [1.57.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.56.0...v1.57.0) (2025-08-25)


### Features

* add about page ([#2550](https://github.com/Altinn/dialogporten-frontend/issues/2550)) ([5be9889](https://github.com/Altinn/dialogporten-frontend/commit/5be98895ec4562c8f9c4f3f49ac47b78c6bed8ff))


### Bug Fixes

* **release-please:** update new version of release please ([#2548](https://github.com/Altinn/dialogporten-frontend/issues/2548)) ([266c83d](https://github.com/Altinn/dialogporten-frontend/commit/266c83d217689745e3f9b90d75e1f9970ffcfb9a))

## [1.56.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.55.1...v1.56.0) (2025-08-25)


### Features

* Notification settings can now be changed + other improvements ([fe98914](https://github.com/Altinn/dialogporten-frontend/commit/fe98914820db4622281d86e4128aa0c084b73798))
* remove beta banner ([#2540](https://github.com/Altinn/dialogporten-frontend/issues/2540)) ([c0ac8bd](https://github.com/Altinn/dialogporten-frontend/commit/c0ac8bdccb6f2b5cb6b6b3e1a2a723d4078d98fc))


### Bug Fixes

* Redirect end user to Altinn landing page after logout ([#2534](https://github.com/Altinn/dialogporten-frontend/issues/2534)) ([8ddf2b2](https://github.com/Altinn/dialogporten-frontend/commit/8ddf2b2d553f19aeafe67cd8f05e62e98ce7d346))

## [1.55.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.55.0...v1.55.1) (2025-08-22)


### Bug Fixes

* sort order for activity log + url in homepage redirect ([#2532](https://github.com/Altinn/dialogporten-frontend/issues/2532)) ([56aeb3f](https://github.com/Altinn/dialogporten-frontend/commit/56aeb3ff043cf358b5d446437af26263ebae9ec0))

## [1.55.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.54.2...v1.55.0) (2025-08-22)


### Features

* change logo url in header ([#2525](https://github.com/Altinn/dialogporten-frontend/issues/2525)) ([10a3dab](https://github.com/Altinn/dialogporten-frontend/commit/10a3dab19ffe5713e72338207d81b01d8c835562))

## [1.54.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.54.1...v1.54.2) (2025-08-21)


### Bug Fixes

* Change e2e test actor, fix tests ([#2520](https://github.com/Altinn/dialogporten-frontend/issues/2520)) ([fceb360](https://github.com/Altinn/dialogporten-frontend/commit/fceb36091feecf8154b3cce6297c639af0b2f4ad))

## [1.54.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.54.0...v1.54.1) (2025-08-21)


### Bug Fixes

* improvements to accessbility: contextmenu and language picker now have keyboard navigation + introduce skip link ([#2514](https://github.com/Altinn/dialogporten-frontend/issues/2514)) ([69efab9](https://github.com/Altinn/dialogporten-frontend/commit/69efab9fb5ef1eb259780027898a0bb312f5e8e4))
* sorting of activity history ([#2512](https://github.com/Altinn/dialogporten-frontend/issues/2512)) ([a36d98b](https://github.com/Altinn/dialogporten-frontend/commit/a36d98bebca056f2e46a51514ed7983896580d05))

## [1.54.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.53.1...v1.54.0) (2025-08-20)


### Features

* Fetching notificationSettings from Core API ([11c1b5f](https://github.com/Altinn/dialogporten-frontend/commit/11c1b5f188398aed3be91f8b6e3e5a524c48aef9))


### Bug Fixes

* Bump AC to v.0.37.0, remove double scrollbar ([#2508](https://github.com/Altinn/dialogporten-frontend/issues/2508)) ([5fe2408](https://github.com/Altinn/dialogporten-frontend/commit/5fe2408e650af718eb9bc5be8b7a7ae99691c578))
* ensure end-user transmissions are never marked as unread ([#2509](https://github.com/Altinn/dialogporten-frontend/issues/2509)) ([2985473](https://github.com/Altinn/dialogporten-frontend/commit/2985473ccabeec0a208e3ec8bf3deeb5b305bc1a))
* Hide sender filters with zero hits ([#2507](https://github.com/Altinn/dialogporten-frontend/issues/2507)) ([7614798](https://github.com/Altinn/dialogporten-frontend/commit/7614798722a09d90471258045249ef98d285073e))

## [1.53.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.53.0...v1.53.1) (2025-08-19)


### Bug Fixes

* improve getActorProps handling of ServiceOwner vs PartyRepresentative ([#2499](https://github.com/Altinn/dialogporten-frontend/issues/2499)) ([b7c70f9](https://github.com/Altinn/dialogporten-frontend/commit/b7c70f9223c28714ab99abf05c08ec376094c580))
* remove count and alert for sidebar ([#2484](https://github.com/Altinn/dialogporten-frontend/issues/2484)) ([fb27169](https://github.com/Altinn/dialogporten-frontend/commit/fb27169dff68d36c3d1c236a18f05c13bdf881bf))
* revisions to plain langauge ([#2471](https://github.com/Altinn/dialogporten-frontend/issues/2471)) ([#2497](https://github.com/Altinn/dialogporten-frontend/issues/2497)) ([2d7506e](https://github.com/Altinn/dialogporten-frontend/commit/2d7506ed9365c2b183794353b471a370eab2242c))
* Sort by contentUpdatedAt in all inbox views ([#2495](https://github.com/Altinn/dialogporten-frontend/issues/2495)) ([03d080a](https://github.com/Altinn/dialogporten-frontend/commit/03d080a38356fc740d814c4bf768b51907469900))

## [1.53.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.52.3...v1.53.0) (2025-08-15)


### Features

* Update AC-lib with new awaiting labels ([#2491](https://github.com/Altinn/dialogporten-frontend/issues/2491)) ([f87ff49](https://github.com/Altinn/dialogporten-frontend/commit/f87ff49aab06bea8f7c9514a624fa411d66af105))

## [1.52.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.52.2...v1.52.3) (2025-08-14)


### Bug Fixes

* change kl to kl. as clock prefix for bm and nn ([#2479](https://github.com/Altinn/dialogporten-frontend/issues/2479)) ([fe6eae0](https://github.com/Altinn/dialogporten-frontend/commit/fe6eae0d19795b5984e7c3163b61d56ff6a18d60))
* simplify by always directing user to main entry on successful login ([#2471](https://github.com/Altinn/dialogporten-frontend/issues/2471)) ([dc77090](https://github.com/Altinn/dialogporten-frontend/commit/dc77090b95669c312a5ddf6e8054c1c848c3d89a))

## [1.52.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.52.1...v1.52.2) (2025-08-12)


### Bug Fixes

* Disclaimers spacing and size ([75606c5](https://github.com/Altinn/dialogporten-frontend/commit/75606c5e76d06dec9904cfa837df92a6b12aae2c))
* prevent unnecessary initial fetch of saved searches ([#2431](https://github.com/Altinn/dialogporten-frontend/issues/2431)) ([22100da](https://github.com/Altinn/dialogporten-frontend/commit/22100dabc74174049d96c774721560bd1977b1ec))
* when previous data is being used for dialogs and a fetch is being done, it should show a loading indicator ([#2451](https://github.com/Altinn/dialogporten-frontend/issues/2451)) ([32ac64d](https://github.com/Altinn/dialogporten-frontend/commit/32ac64d5a43ab0cb8fead7f2799a0da25daf12f4))

## [1.52.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.52.0...v1.52.1) (2025-08-11)


### Bug Fixes

* bump up AC-lib for virtualized list fix ([#2428](https://github.com/Altinn/dialogporten-frontend/issues/2428)) ([b988995](https://github.com/Altinn/dialogporten-frontend/commit/b9889954315eb1da584f6ff6910adb38eff3cdaf))
* Read by mark is now greyed if dialog is read by anyone ([#2426](https://github.com/Altinn/dialogporten-frontend/issues/2426)) ([2ceb5ba](https://github.com/Altinn/dialogporten-frontend/commit/2ceb5ba3d67e12722ddaed97c4d1a27f89f78452))

## [1.52.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.51.2...v1.52.0) (2025-08-11)


### Features

* Add awaiting status to dialog filters ([#2418](https://github.com/Altinn/dialogporten-frontend/issues/2418)) ([22e0989](https://github.com/Altinn/dialogporten-frontend/commit/22e0989fd206e8437535faabe7922c2594bde5a4))
* add i18n query param for QA translation validation ([#2421](https://github.com/Altinn/dialogporten-frontend/issues/2421)) ([c885bfe](https://github.com/Altinn/dialogporten-frontend/commit/c885bfe921dd4556eec034dfd7a84ec1d8dfa1b0))

## [1.51.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.51.1...v1.51.2) (2025-08-08)


### Bug Fixes

* maintain sidebar selection when viewing dialogs ([#2419](https://github.com/Altinn/dialogporten-frontend/issues/2419)) ([b81bf46](https://github.com/Altinn/dialogporten-frontend/commit/b81bf46c67f6e8fe2fab6289f718f44d80226e5e))

## [1.51.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.51.0...v1.51.1) (2025-08-08)


### Bug Fixes

* bump a-c to latest to include logical keyboard navigation order in global layout ([#2417](https://github.com/Altinn/dialogporten-frontend/issues/2417)) ([fbfc017](https://github.com/Altinn/dialogporten-frontend/commit/fbfc0171837b69991d1973acad46739a026fca40))
* consist check for comparing if a saved search can be saved or not ([#2414](https://github.com/Altinn/dialogporten-frontend/issues/2414)) ([b6d006f](https://github.com/Altinn/dialogporten-frontend/commit/b6d006f2ed4dee331ea2df2b4a5b424e1c20e8a9))

## [1.51.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.50.2...v1.51.0) (2025-08-07)


### Features

* Dialog is considered as sent based on systemLabel-sent ([#2406](https://github.com/Altinn/dialogporten-frontend/issues/2406)) ([94646e3](https://github.com/Altinn/dialogporten-frontend/commit/94646e388a0bcb7cd9345aee3e7680e856a57642))


### Bug Fixes

* Added missing transmission counts on Dialog Details ([2ab9847](https://github.com/Altinn/dialogporten-frontend/commit/2ab9847cf25daba2ee1bef6647c6e13069118508))
* incorrect badge color for trasnmissions in activity log ([#2402](https://github.com/Altinn/dialogporten-frontend/issues/2402)) ([ea1c072](https://github.com/Altinn/dialogporten-frontend/commit/ea1c072b9ff01c610e25724ac564d92a1492f7c8))
* Transmission sent/received count now showing correct numbers ([611d0f2](https://github.com/Altinn/dialogporten-frontend/commit/611d0f25364535f9c5caf6d5f93956aab0c79f5f))

## [1.50.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.50.1...v1.50.2) (2025-08-06)


### Bug Fixes

* couple of missing aria attributes in search bar by upgrading to latest version of altinn-components ([#2390](https://github.com/Altinn/dialogporten-frontend/issues/2390)) ([ede71fb](https://github.com/Altinn/dialogporten-frontend/commit/ede71fb99bf57b007cadb023ff9018021ae59d30))

## [1.50.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.50.0...v1.50.1) (2025-08-05)


### Bug Fixes

* Fixes saved search bug ([e092c73](https://github.com/Altinn/dialogporten-frontend/commit/e092c73d64ccb8aeeb899591f06bde41c48ec362))
* incorrect badge color ([#2385](https://github.com/Altinn/dialogporten-frontend/issues/2385)) ([97f4164](https://github.com/Altinn/dialogporten-frontend/commit/97f41640bad9ce4898cb7a7a904248f8ef7f6a2a))

## [1.50.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.49.1...v1.50.0) (2025-08-05)


### Features

* **bff:** add /init-session endpoint for performance testing ([#2380](https://github.com/Altinn/dialogporten-frontend/issues/2380)) ([9d42a5f](https://github.com/Altinn/dialogporten-frontend/commit/9d42a5fec78b1799632c9760b57115c20e391988))

## [1.49.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.49.0...v1.49.1) (2025-08-04)


### Bug Fixes

* ensure source map filenames matches build filenames ([#2375](https://github.com/Altinn/dialogporten-frontend/issues/2375)) ([760810b](https://github.com/Altinn/dialogporten-frontend/commit/760810bd607e2a791d9ca6a8464e664445142537))
* Giving list items a unique key prop ([d9d3fe7](https://github.com/Altinn/dialogporten-frontend/commit/d9d3fe78e08a0f204471bc5a9982f894ae4abd85))
* **infra:** ensure devs has access to source maps in appinsights ([#2357](https://github.com/Altinn/dialogporten-frontend/issues/2357)) ([9011d1c](https://github.com/Altinn/dialogporten-frontend/commit/9011d1c8e0ebddf26d03d0ec2390e2ec81b82143))
* prioritize emblem over logo for org avatar with generic logo as fallback ([#2379](https://github.com/Altinn/dialogporten-frontend/issues/2379)) ([83de458](https://github.com/Altinn/dialogporten-frontend/commit/83de458ad1baa39a6ebfacf5d0cdf9ae115edb7e))

## [1.49.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.48.0...v1.49.0) (2025-07-30)


### Features

* Implement read/add/remove favorites from Core ([556a207](https://github.com/Altinn/dialogporten-frontend/commit/556a2074646903c517b2b6edaf6c4f8f1f1333e6))


### Bug Fixes

* Banner no longer covers filters on mobile ([6892d21](https://github.com/Altinn/dialogporten-frontend/commit/6892d216c4221fb7cc450bf31386a104ba0aa64d))
* Context menu is now opening modal ([#2368](https://github.com/Altinn/dialogporten-frontend/issues/2368)) ([3da84a8](https://github.com/Altinn/dialogporten-frontend/commit/3da84a853afaac6e9dddf94de82b7a0bd761e39b))
* Updated graphql files according to changes in DP schema ([1ca773a](https://github.com/Altinn/dialogporten-frontend/commit/1ca773a172f69694a9edd05cf2ac732c3ad9cd82))

## [1.48.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.47.0...v1.48.0) (2025-07-23)


### Features

* Added partyUuid to parties ([334c30d](https://github.com/Altinn/dialogporten-frontend/commit/334c30d54ad9ad8d9edd0cd79e0fcef10bd55f0b))


### Bug Fixes

* Fix logo on dialog detailed view ([#2353](https://github.com/Altinn/dialogporten-frontend/issues/2353)) ([05a1702](https://github.com/Altinn/dialogporten-frontend/commit/05a170248d87a038b5821bec667b2e3dbebe2bcb))

## [1.47.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.46.1...v1.47.0) (2025-07-22)


### Features

* Banner now without close/hide button. Updated text with translations. ([fd5f089](https://github.com/Altinn/dialogporten-frontend/commit/fd5f0893dbfc1950721aae3463732fad4038361a))
* Show number of sent/received transmissions ([50bd06f](https://github.com/Altinn/dialogporten-frontend/commit/50bd06f0a31453c365abcf3ae0413ad8bc3a1dda))
* Transmission will now be shown as read based on activities ([554f6d8](https://github.com/Altinn/dialogporten-frontend/commit/554f6d831b1178164456b2708cbeccf65e37eb62))


### Bug Fixes

* Filters calculating label dynamically based on all views and providing expected result ([#2348](https://github.com/Altinn/dialogporten-frontend/issues/2348)) ([af8b98d](https://github.com/Altinn/dialogporten-frontend/commit/af8b98dae8991e42cf32403c1a59ada32163b907))
* Filters now showing count label of all dialogs found ([#2341](https://github.com/Altinn/dialogporten-frontend/issues/2341)) ([afe5471](https://github.com/Altinn/dialogporten-frontend/commit/afe5471f6f7ada3bb6184ab93c2c7dcd21ec9be5))
* Update filters number label dynamically ([#2347](https://github.com/Altinn/dialogporten-frontend/issues/2347)) ([6fc506a](https://github.com/Altinn/dialogporten-frontend/commit/6fc506ad56e0fabcfa28dd7ad382029fe8560bcc))

## [1.46.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.46.0...v1.46.1) (2025-07-11)


### Bug Fixes

* Org logo looks off on dialog list item ([#2338](https://github.com/Altinn/dialogporten-frontend/issues/2338)) ([e1180b1](https://github.com/Altinn/dialogporten-frontend/commit/e1180b152ae1a800cb73720ec3dbc9aa205dcc79))

## [1.46.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.45.0...v1.46.0) (2025-07-11)


### Features

* Mark unread based on seenSinceLastContentUpdate ([#2330](https://github.com/Altinn/dialogporten-frontend/issues/2330)) ([dd0b79e](https://github.com/Altinn/dialogporten-frontend/commit/dd0b79e43f178935da49bc2ae47c2cbedb4c9eae))


### Bug Fixes

* **infra:** ensure correct role assignment for uploading source maps ([#2337](https://github.com/Altinn/dialogporten-frontend/issues/2337)) ([d4edaad](https://github.com/Altinn/dialogporten-frontend/commit/d4edaadb4f20fd71f49ee484af53c171db8eae11))

## [1.45.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.44.0...v1.45.0) (2025-07-10)


### Features

* Added information to Archive and Bin ([5c5fd98](https://github.com/Altinn/dialogporten-frontend/commit/5c5fd98550b442a188509889826c23a9f9ec6897))


### Bug Fixes

* **infra:** ensure name is correctly formatted for storage-account ([54c4790](https://github.com/Altinn/dialogporten-frontend/commit/54c4790ac97979a944885d887cb000c0a91504f5))
* **infra:** ensure tags are correctly formatted for app insights ([2fdb849](https://github.com/Altinn/dialogporten-frontend/commit/2fdb849501cdc554d3a86600d4fc2e6fd85c2555))

## [1.44.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.43.0...v1.44.0) (2025-07-08)


### Features

* Added hasUnopenedContent to dialog list view [#2230](https://github.com/Altinn/dialogporten-frontend/issues/2230) ([7d94562](https://github.com/Altinn/dialogporten-frontend/commit/7d94562c79216d71983d042c2e6f04572f2b8a77))
* Dialog list view now sorting by contentUpdatedAt prop ([#2231](https://github.com/Altinn/dialogporten-frontend/issues/2231)) ([eb20f60](https://github.com/Altinn/dialogporten-frontend/commit/eb20f6098e11a81def3093305f04daafc8a4e3ac))
* Update error page content ([#2321](https://github.com/Altinn/dialogporten-frontend/issues/2321)) ([df3ecaa](https://github.com/Altinn/dialogporten-frontend/commit/df3ecaab673d85b137eab562384f29ca1f5acba4))

## [1.43.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.42.0...v1.43.0) (2025-07-04)


### Features

* add context menu to dialog list item with functionality for archiving and putting to bin ([#2316](https://github.com/Altinn/dialogporten-frontend/issues/2316)) ([4af10c1](https://github.com/Altinn/dialogporten-frontend/commit/4af10c1edc4ce960b8e30a03d78bc7682e672dc6))
* add seen by log details in modal from dialog list view ([#2318](https://github.com/Altinn/dialogporten-frontend/issues/2318)) ([6d8c24b](https://github.com/Altinn/dialogporten-frontend/commit/6d8c24b9126f432122548eb12cc1add0a766d9b2))
* Added filters to PartiesOverview and added Feature Toggle ([13e73c6](https://github.com/Altinn/dialogporten-frontend/commit/13e73c648ce26d637a51d7cb37720c8000f211f6))
* **orgs:** prioritize emblem over logo for org avatar with generic logo as fallback ([#2315](https://github.com/Altinn/dialogporten-frontend/issues/2315)) ([c2e5dc0](https://github.com/Altinn/dialogporten-frontend/commit/c2e5dc0b4eaa59c803ee46e061d401235fb2fe09))

## [1.42.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.41.0...v1.42.0) (2025-07-03)


### Features

* add badge for archived and binned dialogs in listview and dialog details ([#2313](https://github.com/Altinn/dialogporten-frontend/issues/2313)) ([aa22156](https://github.com/Altinn/dialogporten-frontend/commit/aa2215606512c308d8930d56bef01cc3a9aaf83c))
* add error page and error boundary logic ([#2303](https://github.com/Altinn/dialogporten-frontend/issues/2303)) ([3fa233d](https://github.com/Altinn/dialogporten-frontend/commit/3fa233d5ea8e347d0ce88af13546a064da30d0dc))
* structural updates to transmissions and activities ([#2298](https://github.com/Altinn/dialogporten-frontend/issues/2298)) ([8163d8a](https://github.com/Altinn/dialogporten-frontend/commit/8163d8ad5b9ed463091251c9785e14030cbb9e95))


### Bug Fixes

* disable errorBoundary in dev ([#2312](https://github.com/Altinn/dialogporten-frontend/issues/2312)) ([92117d8](https://github.com/Altinn/dialogporten-frontend/commit/92117d830cdb3e4aa20ae7e69f0ca3c27272c6c5))
* Include senders from search params in filters ([#2301](https://github.com/Altinn/dialogporten-frontend/issues/2301)) ([32c38dd](https://github.com/Altinn/dialogporten-frontend/commit/32c38dd027ac44c881bbc8b5f4fb07e45f177d99))

## [1.41.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.40.1...v1.41.0) (2025-06-26)


### Features

* add grant_access profil page ([#2291](https://github.com/Altinn/dialogporten-frontend/issues/2291)) ([87dd69f](https://github.com/Altinn/dialogporten-frontend/commit/87dd69ff5e9326a2ff042d6fd5a8681fdfed2fa3))


### Bug Fixes

* add mock for show more logic ([#2278](https://github.com/Altinn/dialogporten-frontend/issues/2278)) ([a927072](https://github.com/Altinn/dialogporten-frontend/commit/a92707201b34fc420a8542aa49aa21bca1bd2d36))

## [1.40.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.40.0...v1.40.1) (2025-06-26)


### Bug Fixes

* exclude parent parties when user only has access to sub partieds from party list ([#2293](https://github.com/Altinn/dialogporten-frontend/issues/2293)) ([16ad4c1](https://github.com/Altinn/dialogporten-frontend/commit/16ad4c169e9e8ebdad68bf9ee3e32cab07f5fdcf))

## [1.40.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.39.3...v1.40.0) (2025-06-26)


### Features

* add profile grant-access page ([#2265](https://github.com/Altinn/dialogporten-frontend/issues/2265)) ([eb7f80e](https://github.com/Altinn/dialogporten-frontend/commit/eb7f80e7861c1a04744ddbf1fe23914349240eeb))
* Implemented AC components, grouped favorites, design implementation ([#2228](https://github.com/Altinn/dialogporten-frontend/issues/2228)) ([4c3c95a](https://github.com/Altinn/dialogporten-frontend/commit/4c3c95a20850e764cf8030a9108a3aafc643b3bb))


### Bug Fixes

* **deps:** change (downgrade) missing cdn links that disappeared ([#2287](https://github.com/Altinn/dialogporten-frontend/issues/2287)) ([f2710e2](https://github.com/Altinn/dialogporten-frontend/commit/f2710e27a65e805bb322a8a28319157a46bfe42b))
* remove Altinn As from footer ([#2283](https://github.com/Altinn/dialogporten-frontend/issues/2283)) ([01e7eb9](https://github.com/Altinn/dialogporten-frontend/commit/01e7eb9ac95dd7b4cd5f766206fd1693f4ef4566))

## [1.39.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.39.2...v1.39.3) (2025-06-23)


### Bug Fixes

* breaking changes from new-&gt;not_applicable and sent-&gt;awaiting ([#2261](https://github.com/Altinn/dialogporten-frontend/issues/2261)) ([a84d1e2](https://github.com/Altinn/dialogporten-frontend/commit/a84d1e271a8a30b95ff63ec853e65439ffcdefd4))
* update to be compatible with dialogporten-schema v 1.70.0-29be76e - summary is now nullable and interface for retrieving system labels and mutating them have changed ([f23a07c](https://github.com/Altinn/dialogporten-frontend/commit/f23a07c04056fae5f0460b02aaaaddb6e66bd506))
* update to latest version of altinn-components ([#2246](https://github.com/Altinn/dialogporten-frontend/issues/2246)) ([ec4d258](https://github.com/Altinn/dialogporten-frontend/commit/ec4d258dd524473beaa9b58bc2460c431330a3f7))
* use the new beta banner from altinn-components ([#2252](https://github.com/Altinn/dialogporten-frontend/issues/2252)) ([8b4265f](https://github.com/Altinn/dialogporten-frontend/commit/8b4265fe5bf7befaf7655a4d8194a92bcda3cdc9))

## [1.39.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.39.1...v1.39.2) (2025-06-12)


### Bug Fixes

* missing saved search for other folders than inbox ([#2232](https://github.com/Altinn/dialogporten-frontend/issues/2232)) ([b06f703](https://github.com/Altinn/dialogporten-frontend/commit/b06f70363f478e9946c42fd0d307a54cb20bc5af))

## [1.39.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.39.0...v1.39.1) (2025-06-11)


### Bug Fixes

* show counts only for contented that is fetched when filter is applied + group results ([#2225](https://github.com/Altinn/dialogporten-frontend/issues/2225)) ([530a663](https://github.com/Altinn/dialogporten-frontend/commit/530a663363a89bb673d0f32103680937dcaeb9ab))

## [1.39.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.38.0...v1.39.0) (2025-06-10)


### Features

* Profile notifications dummy page ([#2197](https://github.com/Altinn/dialogporten-frontend/issues/2197)) ([c493deb](https://github.com/Altinn/dialogporten-frontend/commit/c493deb03c15f78865a0500d321c3b16b5f9d007))

## [1.38.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.37.0...v1.38.0) (2025-06-06)


### Features

* Add dummy profile activity page ([#2209](https://github.com/Altinn/dialogporten-frontend/issues/2209)) ([4f68bdc](https://github.com/Altinn/dialogporten-frontend/commit/4f68bdc91f4dea2b7804571d688e4dc5d1b2e8c0))
* Added interim solution for actor favorite categories ([c7f198b](https://github.com/Altinn/dialogporten-frontend/commit/c7f198b519ea55cdfb29b319cc773c759b0da654))


### Bug Fixes

* remove quasi status DEFAULT from bookmark links ([#2220](https://github.com/Altinn/dialogporten-frontend/issues/2220)) ([474c014](https://github.com/Altinn/dialogporten-frontend/commit/474c01477f43cd96886911edf552a38163888ca8))

## [1.37.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.36.1...v1.37.0) (2025-06-03)


### Features

* Profile settings page ([#2125](https://github.com/Altinn/dialogporten-frontend/issues/2125)) ([2f585f2](https://github.com/Altinn/dialogporten-frontend/commit/2f585f23f3d67f35ab4f224ce4e38393281377ec))


### Bug Fixes

* disable getting dialogs for parties over 20 and render state as inconclusive if so ([#2205](https://github.com/Altinn/dialogporten-frontend/issues/2205)) ([1c38f89](https://github.com/Altinn/dialogporten-frontend/commit/1c38f8995eb124737140f89cbc69a689fdfe8229))

## [1.36.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.36.0...v1.36.1) (2025-05-30)


### Bug Fixes

* translation of sender to recipient word ([#2203](https://github.com/Altinn/dialogporten-frontend/issues/2203)) ([dc4b1ba](https://github.com/Altinn/dialogporten-frontend/commit/dc4b1ba7764b4caebd6fa01f7796bceb63f29b88))

## [1.36.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.35.1...v1.36.0) (2025-05-28)


### Features

* **infra:** enable HA and higher SKU for postgresql ([#2195](https://github.com/Altinn/dialogporten-frontend/issues/2195)) ([5cfc71f](https://github.com/Altinn/dialogporten-frontend/commit/5cfc71f09e22ee0ce97b4643edd3ee6f0aeedb2e))


### Bug Fixes

* Fix tanstack query console errors ([#2194](https://github.com/Altinn/dialogporten-frontend/issues/2194)) ([7f9ee7a](https://github.com/Altinn/dialogporten-frontend/commit/7f9ee7a0759ecaa538546f38376ab3bd354faa3b))
* **infra:** add missing type for sku in postgresql ([#2198](https://github.com/Altinn/dialogporten-frontend/issues/2198)) ([a007a90](https://github.com/Altinn/dialogporten-frontend/commit/a007a908fee06e12d949e798104af5bb32ff5319))

## [1.35.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.35.0...v1.35.1) (2025-05-23)


### Bug Fixes

* **infra:** avoid issues with private link in app gateway ([#2184](https://github.com/Altinn/dialogporten-frontend/issues/2184)) ([c8e9284](https://github.com/Altinn/dialogporten-frontend/commit/c8e9284a60d4c095ad752dc47e340f3799e64596))
* **infra:** use correct param for workload profile for apps ([#2186](https://github.com/Altinn/dialogporten-frontend/issues/2186)) ([469dc10](https://github.com/Altinn/dialogporten-frontend/commit/469dc107352bd1587bb3b318d9d8891c506805b8))

## [1.35.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.34.4...v1.35.0) (2025-05-23)


### Features

* **infra:** enable workload profiles for CAE ([#2154](https://github.com/Altinn/dialogporten-frontend/issues/2154)) ([a496c84](https://github.com/Altinn/dialogporten-frontend/commit/a496c848a44ee103e0d8192b28aa1d93d9d5b497))


### Bug Fixes

* Fix breaking changes after ac v28 update ([#2177](https://github.com/Altinn/dialogporten-frontend/issues/2177)) ([bb41503](https://github.com/Altinn/dialogporten-frontend/commit/bb415039ff0bedcaa567abb62d5a621024029150))
* **infra:** avoid using containerappenv subnet for private link in app gateway ([#2183](https://github.com/Altinn/dialogporten-frontend/issues/2183)) ([d035bd0](https://github.com/Altinn/dialogporten-frontend/commit/d035bd0a5d68b71d93a7ddef2a03fb985c915722))
* **infra:** set default workload profile for CAEs ([#2182](https://github.com/Altinn/dialogporten-frontend/issues/2182)) ([2682b14](https://github.com/Altinn/dialogporten-frontend/commit/2682b14e55a2c8a1162fa5eee90a4615b61e0ee4))

## [1.34.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.34.3...v1.34.4) (2025-05-22)


### Bug Fixes

* Display raw ssn from profile api ([#2176](https://github.com/Altinn/dialogporten-frontend/issues/2176)) ([9daa7f1](https://github.com/Altinn/dialogporten-frontend/commit/9daa7f1405c2dfa109f90fcdb90abdbb4d6218aa))
* sanitize html tags for embedable content + doc ([#2174](https://github.com/Altinn/dialogporten-frontend/issues/2174)) ([b3a2d12](https://github.com/Altinn/dialogporten-frontend/commit/b3a2d12976cf0d28ecb022015ba92df451ea0e08))

## [1.34.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.34.2...v1.34.3) (2025-05-19)


### Bug Fixes

* use idp sid instead of session id for destroying session correctly ([#2163](https://github.com/Altinn/dialogporten-frontend/issues/2163)) ([05610d1](https://github.com/Altinn/dialogporten-frontend/commit/05610d1adc1c4f0cdcbeea8407589a4e72273d5d))

## [1.34.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.34.1...v1.34.2) (2025-05-19)


### Bug Fixes

* destroy current session if found directly - terminated session immediately ([#2159](https://github.com/Altinn/dialogporten-frontend/issues/2159)) ([d34a416](https://github.com/Altinn/dialogporten-frontend/commit/d34a416fa0df2ef6fbfe02430ddc314760e75580))

## [1.34.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.34.0...v1.34.1) (2025-05-16)


### Bug Fixes

* clear cookie (if present) after destroying session for front channel logout ([#2155](https://github.com/Altinn/dialogporten-frontend/issues/2155)) ([518092a](https://github.com/Altinn/dialogporten-frontend/commit/518092a794b72b57f2054eea011c2ab8c2f6da5d))
* suggested order order + query will produce the same outcome ([#2153](https://github.com/Altinn/dialogporten-frontend/issues/2153)) ([6268645](https://github.com/Altinn/dialogporten-frontend/commit/6268645e4a368c6f86681990fedb9cb927e55937))

## [1.34.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.33.1...v1.34.0) (2025-05-15)


### Features

* Scroll to previous position on going back from dialog details ([#2141](https://github.com/Altinn/dialogporten-frontend/issues/2141)) ([7987abe](https://github.com/Altinn/dialogporten-frontend/commit/7987abeb9c24d6fc310847091c540c01883d22f5))


### Bug Fixes

* ensure fresh dialog token by setting refetch interval of maximum 10 minutes ([#2142](https://github.com/Altinn/dialogporten-frontend/issues/2142)) ([b410039](https://github.com/Altinn/dialogporten-frontend/commit/b4100390f89ca7415561995f63f8db2c1377326d))

## [1.33.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.33.0...v1.33.1) (2025-05-12)


### Bug Fixes

* remove trailing slash in uri for issuer check ([#2137](https://github.com/Altinn/dialogporten-frontend/issues/2137)) ([f49faae](https://github.com/Altinn/dialogporten-frontend/commit/f49faae9aac6e8917517fe08e81dc4f024774688))

## [1.33.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.32.1...v1.33.0) (2025-05-09)


### Features

* add route for front channel logout responsibility ([#2134](https://github.com/Altinn/dialogporten-frontend/issues/2134)) ([0085f1e](https://github.com/Altinn/dialogporten-frontend/commit/0085f1efa6933058ce6fa95474354d0e048bc7ac))

## [1.32.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.32.0...v1.32.1) (2025-05-09)


### Bug Fixes

* Fix mobile actor list styles ([#2132](https://github.com/Altinn/dialogporten-frontend/issues/2132)) ([a603be7](https://github.com/Altinn/dialogporten-frontend/commit/a603be717147a03ce5a1549b81e0ea54863444b4))

## [1.32.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.31.0...v1.32.0) (2025-05-09)


### Features

* Added profile data to Actor page. ([00bb414](https://github.com/Altinn/dialogporten-frontend/commit/00bb4141cf2fbff74c7b9a16c9f1df9537bb3a98))


### Bug Fixes

* Make actor lists responsive ([#2130](https://github.com/Altinn/dialogporten-frontend/issues/2130)) ([f8bcc33](https://github.com/Altinn/dialogporten-frontend/commit/f8bcc3384a8b19b1301fe55b882c4ddeda14ab99))

## [1.31.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.30.2...v1.31.0) (2025-05-06)


### Features

* support upgrade of security level when needed for content ([#2122](https://github.com/Altinn/dialogporten-frontend/issues/2122)) ([1247bd5](https://github.com/Altinn/dialogporten-frontend/commit/1247bd5bda4ff643af0550a8ea67e415e5ca71fc))

## [1.30.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.30.1...v1.30.2) (2025-05-06)


### Bug Fixes

* Add links to profile dashboard cards, fix styling ([#2120](https://github.com/Altinn/dialogporten-frontend/issues/2120)) ([cb0c26b](https://github.com/Altinn/dialogporten-frontend/commit/cb0c26bf9c40dc0623dc3ebbc8aede105656186f))

## [1.30.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.30.0...v1.30.1) (2025-05-05)


### Bug Fixes

* keep query params when navigated to inbox upon dialog delete ([#2118](https://github.com/Altinn/dialogporten-frontend/issues/2118)) ([65e77e6](https://github.com/Altinn/dialogporten-frontend/commit/65e77e67df8923ff0f0dd3364bcbd2fb1514574d))

## [1.30.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.29.1...v1.30.0) (2025-05-05)


### Features

* profile landing page layout ([#2088](https://github.com/Altinn/dialogporten-frontend/issues/2088)) ([2559985](https://github.com/Altinn/dialogporten-frontend/commit/2559985d04d74e3db35f223f0b9cb5ac5625d544))


### Bug Fixes

* add missing translations for query drafts ([#2109](https://github.com/Altinn/dialogporten-frontend/issues/2109)) ([a61742b](https://github.com/Altinn/dialogporten-frontend/commit/a61742bdd5da37411554dbdc49a7a6e9728372f9))
* bumpt to latest version of ac including fix badge height to be fixed ([#2116](https://github.com/Altinn/dialogporten-frontend/issues/2116)) ([09bbab9](https://github.com/Altinn/dialogporten-frontend/commit/09bbab96f0992d3fc717b7b2ce3110e14556d602))
* Display full SSN and fix translations ([#2115](https://github.com/Altinn/dialogporten-frontend/issues/2115)) ([821ddf5](https://github.com/Altinn/dialogporten-frontend/commit/821ddf5f215ba4d11d745f3262e8b5aa1bf37c16))

## [1.29.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.29.0...v1.29.1) (2025-04-30)


### Bug Fixes

* bump ac to 0.24.4 containing fix to prevent unneccessary reload of page on enter in search bar when item is rendered as link ([#2093](https://github.com/Altinn/dialogporten-frontend/issues/2093)) ([16db6e6](https://github.com/Altinn/dialogporten-frontend/commit/16db6e6950ea8a74ffae34b78c9cd14dcbfa0762))

## [1.29.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.28.0...v1.29.0) (2025-04-29)


### Features

* scalable faceted search ([#2052](https://github.com/Altinn/dialogporten-frontend/issues/2052)) ([48f03cf](https://github.com/Altinn/dialogporten-frontend/commit/48f03cf7eaa31aa599b98c68b73d4eddf19710d7))

## [1.28.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.27.0...v1.28.0) (2025-04-28)


### Features

* Added routes and skeleton for further development of profile pages ([d1c19a8](https://github.com/Altinn/dialogporten-frontend/commit/d1c19a88bc2ee82c9bfddbeb98e32a6e01bd6b4e))

## [1.27.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.26.0...v1.27.0) (2025-04-23)


### Features

* Added fetching of profile data from Core platform API ([346ea27](https://github.com/Altinn/dialogporten-frontend/commit/346ea27839935eae203630efd20e2f5e1d2a5b6c))
* **infra:** enable HA for container app envs ([#2019](https://github.com/Altinn/dialogporten-frontend/issues/2019)) ([989a5d1](https://github.com/Altinn/dialogporten-frontend/commit/989a5d1e97012d471ffde21f50c88d85e0f237a9))


### Bug Fixes

* add isLoading to dialogList ([#2062](https://github.com/Altinn/dialogporten-frontend/issues/2062)) ([66d2fb0](https://github.com/Altinn/dialogporten-frontend/commit/66d2fb0a91d69f0c8822beb35a37b564d9e220a5))
* **infra:** ensure only relevant envs has CAE HA ([#2066](https://github.com/Altinn/dialogporten-frontend/issues/2066)) ([bb76c60](https://github.com/Altinn/dialogporten-frontend/commit/bb76c60355fab886f0dc89890acbf3f7ac524eb0))
* **infra:** ensure vm version is supported by auto vm patching ([#2064](https://github.com/Altinn/dialogporten-frontend/issues/2064)) ([d27e869](https://github.com/Altinn/dialogporten-frontend/commit/d27e86941f00e12e8d023e3cf5ca53344f866767))
* **infra:** upgrade os version for virtual machines ([#2061](https://github.com/Altinn/dialogporten-frontend/issues/2061)) ([05903ad](https://github.com/Altinn/dialogporten-frontend/commit/05903ad0705b596be9fc34a7e9d64df3eb53f5fc))

## [1.26.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.25.0...v1.26.0) (2025-04-14)


### Features

* Add language picker support, add nynorsk translation ([#2034](https://github.com/Altinn/dialogporten-frontend/issues/2034)) ([c18fe8e](https://github.com/Altinn/dialogporten-frontend/commit/c18fe8e961864c2a49579f57413309ec89134023))
* Added interim solution for storing actor favorites in BFF ([7189d91](https://github.com/Altinn/dialogporten-frontend/commit/7189d91d488118e8c5cbb023c0de02a0b5fcd4a8))
* Added rough draft of actors list, mainly to merge favorite functionality ([39fe61c](https://github.com/Altinn/dialogporten-frontend/commit/39fe61cf46b0640d1befecf6bc155f642a315174))
* support fetch more ([#2042](https://github.com/Altinn/dialogporten-frontend/issues/2042)) ([0788b6a](https://github.com/Altinn/dialogporten-frontend/commit/0788b6afbc02ba6339fed72fdd69923c8983849a))


### Bug Fixes

* use ds components from altinn-components instead of from ds directly ([#2047](https://github.com/Altinn/dialogporten-frontend/issues/2047)) ([f871be0](https://github.com/Altinn/dialogporten-frontend/commit/f871be02406e036e9927eaa7a086e299d1d6585e))

## [1.25.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.24.3...v1.25.0) (2025-04-07)


### Features

* add actors to activites and translate missing activity types ([#2020](https://github.com/Altinn/dialogporten-frontend/issues/2020)) ([a44ad78](https://github.com/Altinn/dialogporten-frontend/commit/a44ad787004731b051e20bbbbd62fc5af80b1cdb))

## [1.24.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.24.2...v1.24.3) (2025-04-04)


### Bug Fixes

* change sort order for items in dialog history for activities ([#2016](https://github.com/Altinn/dialogporten-frontend/issues/2016)) ([4a6098c](https://github.com/Altinn/dialogporten-frontend/commit/4a6098cdc60e5408646c01f140c3d0c44cb74acb))
* **deps:** update dependency @opentelemetry/instrumentation-fastify to v0.45.0 ([#1851](https://github.com/Altinn/dialogporten-frontend/issues/1851)) ([b803a8a](https://github.com/Altinn/dialogporten-frontend/commit/b803a8a1724b8f1e456b5d09c98e04ea4a1ac93a))
* **deps:** update dependency @opentelemetry/instrumentation-graphql to v0.48.0 ([#1852](https://github.com/Altinn/dialogporten-frontend/issues/1852)) ([3f92293](https://github.com/Altinn/dialogporten-frontend/commit/3f92293b273d18f40ef45a263d8f961607eb27cd))
* **deps:** update dependency @opentelemetry/instrumentation-ioredis to v0.48.0 ([#1901](https://github.com/Altinn/dialogporten-frontend/issues/1901)) ([5f91fe0](https://github.com/Altinn/dialogporten-frontend/commit/5f91fe01da74f55ff753955e9f4d0029ae629676))

## [1.24.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.24.1...v1.24.2) (2025-04-03)


### Bug Fixes

* disregard fce user is not authorized to access ([#2006](https://github.com/Altinn/dialogporten-frontend/issues/2006)) ([46b905e](https://github.com/Altinn/dialogporten-frontend/commit/46b905e9883962ae82cdf4a9cd7f7ce15228f2de))

## [1.24.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.24.0...v1.24.1) (2025-04-02)


### Bug Fixes

* reduce requests to fce and increase staale time for dialog by id requests ([#2003](https://github.com/Altinn/dialogporten-frontend/issues/2003)) ([8bd5dea](https://github.com/Altinn/dialogporten-frontend/commit/8bd5dea3cd3b12f795ac0c8c5c3ebe74905839d4))

## [1.24.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.23.0...v1.24.0) (2025-04-01)


### Features

* Replace Activities with DialogHistory ([#1996](https://github.com/Altinn/dialogporten-frontend/issues/1996)) ([d91ffdb](https://github.com/Altinn/dialogporten-frontend/commit/d91ffdb792433e5712b7f52f38bc35dab0a57bef))


### Bug Fixes

* **infra:** ensure we enable periodic assessment updates for ssh-jumpers ([#1994](https://github.com/Altinn/dialogporten-frontend/issues/1994)) ([cb522eb](https://github.com/Altinn/dialogporten-frontend/commit/cb522eb89ef52c93f8d240e2dfa6bda78c1de0cd))

## [1.23.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.22.1...v1.23.0) (2025-03-28)


### Features

* Enable virtualization for accounts lists ([#1992](https://github.com/Altinn/dialogporten-frontend/issues/1992)) ([f64347f](https://github.com/Altinn/dialogporten-frontend/commit/f64347f784976fefe749c8b0c3aa1028b5b751fb))

## [1.22.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.22.0...v1.22.1) (2025-03-25)


### Bug Fixes

* **infra:** enable JIT for ssh-jumpers ([#1984](https://github.com/Altinn/dialogporten-frontend/issues/1984)) ([d711de3](https://github.com/Altinn/dialogporten-frontend/commit/d711de3989aff5f2a2a588f16b3c9591f55d5b80))
* **infra:** separate subnet for ssh jumper with restricted rules ([#1982](https://github.com/Altinn/dialogporten-frontend/issues/1982)) ([f2b9309](https://github.com/Altinn/dialogporten-frontend/commit/f2b9309a1592f914d46f9bdcb3b6f84f7e55c33f))
* prevent duplicate entries of searching for same sender ([#1987](https://github.com/Altinn/dialogporten-frontend/issues/1987)) ([a9cae4f](https://github.com/Altinn/dialogporten-frontend/commit/a9cae4fb1f416b0af22be0e212533c14cb74c84b))

## [1.22.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.21.1...v1.22.0) (2025-03-25)


### Features

* Display transmissions as DialogHistory ([#1969](https://github.com/Altinn/dialogporten-frontend/issues/1969)) ([6793351](https://github.com/Altinn/dialogporten-frontend/commit/6793351a7dfe1b687b08ce1d76291cadb2ed51d3))

## [1.21.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.21.0...v1.21.1) (2025-03-17)


### Bug Fixes

* update ac to 21.6, fix filtering of gui actions ([#1959](https://github.com/Altinn/dialogporten-frontend/issues/1959)) ([5eeda04](https://github.com/Altinn/dialogporten-frontend/commit/5eeda04571a800709283dbfbe378366eb57210aa))

## [1.21.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.6...v1.21.0) (2025-03-14)


### Features

* Added integrity check for Altinn CDN css file ([d8233c1](https://github.com/Altinn/dialogporten-frontend/commit/d8233c1422b09ed041117107515c0abc5c9d529e))
* Exclude Parent Parties When Only Access to Sub-Parties ([a356892](https://github.com/Altinn/dialogporten-frontend/commit/a3568924684a99fdb1a851c2a2e55ce4f9d1c8dd))


### Bug Fixes

* Add hidden prop to guiActions mapping, update altinn components ([#1955](https://github.com/Altinn/dialogporten-frontend/issues/1955)) ([c7f7845](https://github.com/Altinn/dialogporten-frontend/commit/c7f7845d4ce1e40a4cd13c676e2c4be37fca6fbf))
* update to v. 0.21.4 of altinn-components without font imports from altinn cdn ([#1949](https://github.com/Altinn/dialogporten-frontend/issues/1949)) ([7e13aef](https://github.com/Altinn/dialogporten-frontend/commit/7e13aef6f5d355da0757b2b51440a7cacbd7995c))

## [1.20.6](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.5...v1.20.6) (2025-03-13)


### Bug Fixes

* The numbers in the 'actor menu' do not match either the new or the total number of dialogues ([#1945](https://github.com/Altinn/dialogporten-frontend/issues/1945)) ([159444e](https://github.com/Altinn/dialogporten-frontend/commit/159444e87096e07ae39493274af3ef88051c4261))

## [1.20.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.4...v1.20.5) (2025-03-13)


### Bug Fixes

* check for if filter already was saved ignored fromView property ([#1941](https://github.com/Altinn/dialogporten-frontend/issues/1941)) ([f34733c](https://github.com/Altinn/dialogporten-frontend/commit/f34733cbb7414e4693dab527844ed033be090af8))
* Fix grouping dialogs by updatedAt, add sorting dialogs in groups by updatedAt ([#1933](https://github.com/Altinn/dialogporten-frontend/issues/1933)) ([b008c31](https://github.com/Altinn/dialogporten-frontend/commit/b008c31d44319cd264a99acf209abb57b5719b51))

## [1.20.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.3...v1.20.4) (2025-03-10)


### Bug Fixes

* Hide delete gui action if systemLabel is not BIN ([#1925](https://github.com/Altinn/dialogporten-frontend/issues/1925)) ([1f9ddce](https://github.com/Altinn/dialogporten-frontend/commit/1f9ddce039c6b204620fe277a6ea0042cf2d8c92))

## [1.20.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.2...v1.20.3) (2025-03-10)


### Bug Fixes

* show technical error with link to log out if user has no profile ([#1926](https://github.com/Altinn/dialogporten-frontend/issues/1926)) ([7093161](https://github.com/Altinn/dialogporten-frontend/commit/7093161f875c810c82da57fcf40f7c74c5fbead7))

## [1.20.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.1...v1.20.2) (2025-03-10)


### Bug Fixes

* ensure filters are active in Toolbar on reload of state ([#1922](https://github.com/Altinn/dialogporten-frontend/issues/1922)) ([a22689a](https://github.com/Altinn/dialogporten-frontend/commit/a22689a6569b92dcd201cfd30de6ae9a3d240684))
* Remove search parameters if searh value is empty ([#1916](https://github.com/Altinn/dialogporten-frontend/issues/1916)) ([589804d](https://github.com/Altinn/dialogporten-frontend/commit/589804dabafc06fbd747e0e4775c9180f7da5771))

## [1.20.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.20.0...v1.20.1) (2025-03-07)


### Bug Fixes

* issues with dialog actions with click away not working and primary button in combo button not being triggered ([#1915](https://github.com/Altinn/dialogporten-frontend/issues/1915)) ([630a292](https://github.com/Altinn/dialogporten-frontend/commit/630a2926ac7ac558321450a3fab154900345c78f))
* Refetch data on going back from dialog, avoid unnecessary request when only org is provided ([#1903](https://github.com/Altinn/dialogporten-frontend/issues/1903)) ([b51442a](https://github.com/Altinn/dialogporten-frontend/commit/b51442a45e15d0f1d51dda33d38883138ef2a0cd))

## [1.20.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.19.0...v1.20.0) (2025-03-07)


### Features

* Hide 'All actors' button if there are more than 20 ([8062138](https://github.com/Altinn/dialogporten-frontend/commit/8062138a8c1517249f4142222c8768f907aaa614))


### Bug Fixes

* consistent actor props for all dialogs elements ([#1908](https://github.com/Altinn/dialogporten-frontend/issues/1908)) ([a62d717](https://github.com/Altinn/dialogporten-frontend/commit/a62d717556eb70e11cc74d29e8c55e1743e33cc7))
* Fix loading dialogs stuck after refresh ([#1904](https://github.com/Altinn/dialogporten-frontend/issues/1904)) ([b758605](https://github.com/Altinn/dialogporten-frontend/commit/b75860584fbdf5e6fdd813e493f27f30fa7a8e2a))

## [1.19.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.5...v1.19.0) (2025-03-06)


### Features

* use loading state for dialog from altinn-components ([#1884](https://github.com/Altinn/dialogporten-frontend/issues/1884)) ([0ed7832](https://github.com/Altinn/dialogporten-frontend/commit/0ed78327bf37bab5b7fcf97dfec492baa54cc6e5))


### Bug Fixes

* Fix dialogs sorting by date ([#1881](https://github.com/Altinn/dialogporten-frontend/issues/1881)) ([6adce4d](https://github.com/Altinn/dialogporten-frontend/commit/6adce4db373efa92a21aefaa221bb41fec19e1af))
* **vitest:** fix issues with imports of react-router-dom outside of scope ([#1894](https://github.com/Altinn/dialogporten-frontend/issues/1894)) ([883d700](https://github.com/Altinn/dialogporten-frontend/commit/883d700805f8008153df8a630a2cbccddabae585))

## [1.18.5](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.4...v1.18.5) (2025-03-04)


### Bug Fixes

* Adjust sorting function for DialogList ([#1879](https://github.com/Altinn/dialogporten-frontend/issues/1879)) ([2946971](https://github.com/Altinn/dialogporten-frontend/commit/2946971e34769ca428f0beb1a282787106e62ab0))

## [1.18.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.3...v1.18.4) (2025-03-03)


### Bug Fixes

* remove filters that should not be displayed ([#1875](https://github.com/Altinn/dialogporten-frontend/issues/1875)) ([978ca9e](https://github.com/Altinn/dialogporten-frontend/commit/978ca9e80955ad4e0b0a4ab8be4be29e92a65fe2))

## [1.18.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.2...v1.18.3) (2025-03-03)


### Bug Fixes

* Add sorting function to DialogList ([#1874](https://github.com/Altinn/dialogporten-frontend/issues/1874)) ([359adeb](https://github.com/Altinn/dialogporten-frontend/commit/359adeb2e047b3356266d593dcc90ca1d48b8929))
* saved search button was visible even though no filters were applied ([#1872](https://github.com/Altinn/dialogporten-frontend/issues/1872)) ([005106f](https://github.com/Altinn/dialogporten-frontend/commit/005106ff198571a298c0056df0e667a8129714a6))

## [1.18.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.1...v1.18.2) (2025-02-27)


### Bug Fixes

* scroll to top on navigating between routes ([#1846](https://github.com/Altinn/dialogporten-frontend/issues/1846)) ([9de045d](https://github.com/Altinn/dialogporten-frontend/commit/9de045d322afb3619cf71bc056c24a13c9781902))
* show sender name if provided for transmission ([#1854](https://github.com/Altinn/dialogporten-frontend/issues/1854)) ([d375ffc](https://github.com/Altinn/dialogporten-frontend/commit/d375ffc3903b80c07f1ecb762b921108d2567cf7))

## [1.18.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.18.0...v1.18.1) (2025-02-26)


### Bug Fixes

* replace additional info content with DialogSection from altinn-components ([#1838](https://github.com/Altinn/dialogporten-frontend/issues/1838)) ([d562ccf](https://github.com/Altinn/dialogporten-frontend/commit/d562ccf4fd03ca4b6a73e95d4c16416cae112846))
* use DialogContent ([#1841](https://github.com/Altinn/dialogporten-frontend/issues/1841)) ([4c16180](https://github.com/Altinn/dialogporten-frontend/commit/4c16180defe8b46ed238714b29370646e36051ab))

## [1.18.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.17.0...v1.18.0) (2025-02-24)


### Features

* Use 'pid' instead of 'sub' as primary key for profile database ([023142b](https://github.com/Altinn/dialogporten-frontend/commit/023142b6dc2b49d84e621df753c6e039b11e1a4c))


### Bug Fixes

* re-potion saved search button ([#1831](https://github.com/Altinn/dialogporten-frontend/issues/1831)) ([0ec966a](https://github.com/Altinn/dialogporten-frontend/commit/0ec966a30046c7eb3add0634a803c1eef8002fa7))
* refetch data after gui action delete ([#1835](https://github.com/Altinn/dialogporten-frontend/issues/1835)) ([3e93749](https://github.com/Altinn/dialogporten-frontend/commit/3e93749cc4676aaab42757531a041f7e62760cfb))

## [1.17.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.16.0...v1.17.0) (2025-02-24)


### Features

* add dialog header and fix wrapper for dialog details page ([#1825](https://github.com/Altinn/dialogporten-frontend/issues/1825)) ([d54356c](https://github.com/Altinn/dialogporten-frontend/commit/d54356c3ad6d9b20d95e40c101c90178e76119fa))
* **infra:** add availability test for frontend ([#1818](https://github.com/Altinn/dialogporten-frontend/issues/1818)) ([6418e5c](https://github.com/Altinn/dialogporten-frontend/commit/6418e5c20205d7e3b8d72da6975c6cf9635f91d4))


### Bug Fixes

* incorrect date for calculating date options - forgot to remove static date for testing ([#1830](https://github.com/Altinn/dialogporten-frontend/issues/1830)) ([ebb2137](https://github.com/Altinn/dialogporten-frontend/commit/ebb213796c777be0e63148cebc15d03a296313ff))

## [1.16.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.15.1...v1.16.0) (2025-02-20)


### Features

* Add autocomplete senders suggestions ([#1799](https://github.com/Altinn/dialogporten-frontend/issues/1799)) ([99eb04d](https://github.com/Altinn/dialogporten-frontend/commit/99eb04d3814df46992fb3f13042e7a8c32cc9d51))
* add Toolbar and remove legacy components ([#1788](https://github.com/Altinn/dialogporten-frontend/issues/1788)) ([7c2ecd0](https://github.com/Altinn/dialogporten-frontend/commit/7c2ecd0583ded6b5cd58a43e3111b98dc448f2d0))
* Improve ID-porten integration ([#1796](https://github.com/Altinn/dialogporten-frontend/issues/1796)) ([d394707](https://github.com/Altinn/dialogporten-frontend/commit/d394707d2dfd3f339a58b66c3c119dd74ee423ea))
* **infra:** enable access logs for application gateway ([#1805](https://github.com/Altinn/dialogporten-frontend/issues/1805)) ([0dee2ef](https://github.com/Altinn/dialogporten-frontend/commit/0dee2ef02a197b833542b531ad1131c5f9d5dae1))

## [1.15.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.15.0...v1.15.1) (2025-02-07)


### Bug Fixes

* Log info correct app version ([#1785](https://github.com/Altinn/dialogporten-frontend/issues/1785)) ([0113b01](https://github.com/Altinn/dialogporten-frontend/commit/0113b0197bc6510f9e7374af47fa13cf0eca8fe9))

## [1.15.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.14.1...v1.15.0) (2025-02-07)


### Features

* Display sender name if provided, update altinn components ([#1778](https://github.com/Altinn/dialogporten-frontend/issues/1778)) ([07c24a3](https://github.com/Altinn/dialogporten-frontend/commit/07c24a33d4a2c26f1331af5c878b056f469741a3))
* **infra:** only allow connection to production from selected IPs and azure-infrastructure ([#1766](https://github.com/Altinn/dialogporten-frontend/issues/1766)) ([0b23017](https://github.com/Altinn/dialogporten-frontend/commit/0b230170523d30ce08ec67c27381f81a2eb095aa))
* Sort saved searches ([#1780](https://github.com/Altinn/dialogporten-frontend/issues/1780)) ([6eb0bee](https://github.com/Altinn/dialogporten-frontend/commit/6eb0bee405ca5a7e8ec8a1fd16303347e0e0aef3))


### Bug Fixes

* Add secure coookie env variable ([48d3ed9](https://github.com/Altinn/dialogporten-frontend/commit/48d3ed97a0ab33509eeaaaae7f08e0c5a9a56c0c))
* Added sameSite true for cookies ([cacb700](https://github.com/Altinn/dialogporten-frontend/commit/cacb7005d00beca29944e76ee2989af551e024cb))
* icons missing in global menu ([#1782](https://github.com/Altinn/dialogporten-frontend/issues/1782)) ([c7f2c01](https://github.com/Altinn/dialogporten-frontend/commit/c7f2c01d84528a17f56dbf2040dd41f42e0d0fcf))
* process boolean variables correctly with zod ([#1756](https://github.com/Altinn/dialogporten-frontend/issues/1756)) ([ae55aa7](https://github.com/Altinn/dialogporten-frontend/commit/ae55aa7ce00144465449b96fdce671b8b0a1d077))
* revert attempts to secure cookie ([#1770](https://github.com/Altinn/dialogporten-frontend/issues/1770)) ([c5bdacd](https://github.com/Altinn/dialogporten-frontend/commit/c5bdacdb07346d65b89c234455c1ce569e2ba915))
* saved search input didnt get correct initial value ([#1764](https://github.com/Altinn/dialogporten-frontend/issues/1764)) ([b7a02ea](https://github.com/Altinn/dialogporten-frontend/commit/b7a02ea5a47e1afb42cf0b82262acd74d712a9d7))
* Secure cookie ([dce5367](https://github.com/Altinn/dialogporten-frontend/commit/dce536762a08e891d5e034c13f3fa84f8ee0a4fa))
* Secure cookies in staging/test/prod ([9248694](https://github.com/Altinn/dialogporten-frontend/commit/92486940993a34cb05a6d573612c0a93d5a9428a))
* set default enable_graphiql to true ([#1759](https://github.com/Altinn/dialogporten-frontend/issues/1759)) ([36feefe](https://github.com/Altinn/dialogporten-frontend/commit/36feefe47100ee3cf6e92f3abd500d25f1ffda84))

## [1.14.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.14.0...v1.14.1) (2025-01-30)


### Bug Fixes

* **bff:** disable secure cookie in test ([#1754](https://github.com/Altinn/dialogporten-frontend/issues/1754)) ([6521923](https://github.com/Altinn/dialogporten-frontend/commit/652192397f87e0c54549f1438efc7fd779b20f2f))
* **bff:** ensure no redirect loop in test ([#1755](https://github.com/Altinn/dialogporten-frontend/issues/1755)) ([4bc13e7](https://github.com/Altinn/dialogporten-frontend/commit/4bc13e72f927f0ec3343b6b2ef2a4a6f7e225a88))
* ensure cookie env variables are properly parsed ([#1749](https://github.com/Altinn/dialogporten-frontend/issues/1749)) ([b6ddbd6](https://github.com/Altinn/dialogporten-frontend/commit/b6ddbd6ad6b4df5ed4dd03763d1db9c695180878))
* ensure cookie is secure in test environment ([#1748](https://github.com/Altinn/dialogporten-frontend/issues/1748)) ([71ccdb5](https://github.com/Altinn/dialogporten-frontend/commit/71ccdb5a0fa7cd29175800d109e807e1dad0f901))
* **infra:** use correct ssl certificate in app gateway for production ([#1747](https://github.com/Altinn/dialogporten-frontend/issues/1747)) ([b3ed370](https://github.com/Altinn/dialogporten-frontend/commit/b3ed3705e6a6e7eeffa601843578931ae600a573))
* Secure cookies in staging/test/prod ([935e3a3](https://github.com/Altinn/dialogporten-frontend/commit/935e3a3e44da9f36633bd38494e663d9117da11e))
* use only digdir:dialogporten.noconsent in order to remove consent screen ([#1753](https://github.com/Altinn/dialogporten-frontend/issues/1753)) ([cb5b198](https://github.com/Altinn/dialogporten-frontend/commit/cb5b198c45a0efe8aec9d12bc3964db72ab07d41))

## [1.14.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.13.4...v1.14.0) (2025-01-28)


### Features

* add inconclusive badge for sidebar when dialog count is unknown ([#1735](https://github.com/Altinn/dialogporten-frontend/issues/1735)) ([92ee700](https://github.com/Altinn/dialogporten-frontend/commit/92ee700634eee7398c6a35f527cae9bf1fe61de9))

## [1.13.4](https://github.com/Altinn/dialogporten-frontend/compare/v1.13.3...v1.13.4) (2025-01-28)


### Bug Fixes

* adds new media types for front channel embeds: application/vnd.dialogporten.frontchannelembed-url;type=text/markdown and application/vnd.dialogporten.frontchannelembed-url;type=text/html ([#1731](https://github.com/Altinn/dialogporten-frontend/issues/1731)) ([95663b2](https://github.com/Altinn/dialogporten-frontend/commit/95663b239462258845b640b05de3e95efc231393))

## [1.13.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.13.2...v1.13.3) (2025-01-24)


### Bug Fixes

* update dialogporten schema to latest + order by updated date DESC for search dialogs ([#1724](https://github.com/Altinn/dialogporten-frontend/issues/1724)) ([ace8a22](https://github.com/Altinn/dialogporten-frontend/commit/ace8a22788e27861f2e0c0b5a548115393da6be6))

## [1.13.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.13.1...v1.13.2) (2025-01-23)


### Bug Fixes

* CI/CD Pipeline issue ([d876431](https://github.com/Altinn/dialogporten-frontend/commit/d87643149f2d3d1dc690d22687376714fecd23b1))
* Saved searches database issue ([8baa88a](https://github.com/Altinn/dialogporten-frontend/commit/8baa88a416d602fc3ea2078bd3060aa950b15fa3))
* SubParties missing in filters ([#1701](https://github.com/Altinn/dialogporten-frontend/issues/1701)) ([fb675ba](https://github.com/Altinn/dialogporten-frontend/commit/fb675ba59ac4a618ea254baa77d0e84bf5bb2432))

## [1.13.1](https://github.com/Altinn/dialogporten-frontend/compare/v1.13.0...v1.13.1) (2025-01-22)


### Bug Fixes

* Render sidebar navigation items in the global menu on tablet viewports (768px-1024px) ([#1710](https://github.com/Altinn/dialogporten-frontend/issues/1710)) ([f38753c](https://github.com/Altinn/dialogporten-frontend/commit/f38753cd1af90f4eac720aeaa00df28361481667))

## [1.13.0](https://github.com/Altinn/dialogporten-frontend/compare/v1.12.3...v1.13.0) (2025-01-21)


### Features

* implement new counting for dialogs: unread by end user, total per party or count inconclusive ([#1697](https://github.com/Altinn/dialogporten-frontend/issues/1697)) ([87edf51](https://github.com/Altinn/dialogporten-frontend/commit/87edf51b467f4ba851ab86690d4f9700f61aa256))
* **infra:** provision yt01 ([#1691](https://github.com/Altinn/dialogporten-frontend/issues/1691)) ([9b4899e](https://github.com/Altinn/dialogporten-frontend/commit/9b4899e2f2535a49d64fc6f634a406321ae4f3cb))


### Bug Fixes

* **infra:** add permissions to ssh into ssh-jumper ([#1703](https://github.com/Altinn/dialogporten-frontend/issues/1703)) ([896643a](https://github.com/Altinn/dialogporten-frontend/commit/896643ab11d72d824722e4ca6f70bfeb5f2c17fb))

## [1.12.3](https://github.com/Altinn/dialogporten-frontend/compare/v1.12.2...v1.12.3) (2025-01-16)


### Bug Fixes

* selecting account from global menu account should also send user to inbox ([#1678](https://github.com/Altinn/dialogporten-frontend/issues/1678)) ([1f348d3](https://github.com/Altinn/dialogporten-frontend/commit/1f348d3a74cca71ae679b150c956eb023ff84b06))

## [1.12.2](https://github.com/Altinn/dialogporten-frontend/compare/v1.12.1...v1.12.2) (2025-01-13)


### Bug Fixes

* include sub parties in accounts results in global menu ([#1669](https://github.com/Altinn/dialogporten-frontend/issues/1669)) ([e0ea4ba](https://github.com/Altinn/dialogporten-frontend/commit/e0ea4ba027f3e1fcfebbbb4eb69d2944c4661683))
* Postgres healthchecks ([#1658](https://github.com/Altinn/dialogporten-frontend/issues/1658)) ([cce5cc3](https://github.com/Altinn/dialogporten-frontend/commit/cce5cc352ff23e3bccfca573cad2edeac3a3ee4d))

## [1.12.1](https://github.com/digdir/dialogporten-frontend/compare/v1.12.0...v1.12.1) (2025-01-07)


### Bug Fixes

* Set httpOnly to true when using https ([b2a946a](https://github.com/digdir/dialogporten-frontend/commit/b2a946ad692186fcc66c9e2ace2690304458412f))
* when changing between all organizations and a company party, query params should be mutually excluding ([#1657](https://github.com/digdir/dialogporten-frontend/issues/1657)) ([d5b18f8](https://github.com/digdir/dialogporten-frontend/commit/d5b18f8426f4b6cbf1220632a9a54ecd9f08342d))

## [1.12.0](https://github.com/digdir/dialogporten-frontend/compare/v1.11.5...v1.12.0) (2024-12-27)


### Features

* write and read filters as query params in url ([#1601](https://github.com/digdir/dialogporten-frontend/issues/1601)) ([52252dd](https://github.com/digdir/dialogporten-frontend/commit/52252ddbccffcc6ec1794708292b4a4c23111c98))

## [1.11.5](https://github.com/digdir/dialogporten-frontend/compare/v1.11.4...v1.11.5) (2024-12-23)


### Bug Fixes

* Locale will now be updated in BFF database based on IDPorten selection ([f6ce240](https://github.com/digdir/dialogporten-frontend/commit/f6ce240b2490fcab2cdd7dafb8476d1893ebf612))

## [1.11.4](https://github.com/digdir/dialogporten-frontend/compare/v1.11.3...v1.11.4) (2024-12-20)


### Bug Fixes

* ui improvements to autocomplete dialog items and menu ([#1624](https://github.com/digdir/dialogporten-frontend/issues/1624)) ([d109bc6](https://github.com/digdir/dialogporten-frontend/commit/d109bc6ec251d4ae10caec93c73a29f830eb70df))

## [1.11.3](https://github.com/digdir/dialogporten-frontend/compare/v1.11.2...v1.11.3) (2024-12-19)


### Bug Fixes

* flattened subparties were undefined when subparty list was empty ([#1613](https://github.com/digdir/dialogporten-frontend/issues/1613)) ([02d77f9](https://github.com/digdir/dialogporten-frontend/commit/02d77f9f60cbf5fa0cc448e6e5b3e704b9986dc5))

## [1.11.2](https://github.com/digdir/dialogporten-frontend/compare/v1.11.1...v1.11.2) (2024-12-18)


### Bug Fixes

* autocomplete includes results for sub parties belonging to selected party ([#1595](https://github.com/digdir/dialogporten-frontend/issues/1595)) ([1def168](https://github.com/digdir/dialogporten-frontend/commit/1def168b4fbd4e29ae7cdaf1a5569d039abd8f35))
* read search query param on reload ([#1597](https://github.com/digdir/dialogporten-frontend/issues/1597)) ([21be5c8](https://github.com/digdir/dialogporten-frontend/commit/21be5c85711c9e6266d705e2212630ef4eb4acc1))

## [1.11.1](https://github.com/digdir/dialogporten-frontend/compare/v1.11.0...v1.11.1) (2024-12-17)


### Bug Fixes

* Search autocomplete translations ([ed721e4](https://github.com/digdir/dialogporten-frontend/commit/ed721e49fc908ff997b0a45cb9d0064eebe16bc4))
* unable to save search ([#1581](https://github.com/digdir/dialogporten-frontend/issues/1581)) ([ec9e232](https://github.com/digdir/dialogporten-frontend/commit/ec9e2325e15088c5c4fc9d1e02c5d99deaa47bbb))

## [1.11.0](https://github.com/digdir/dialogporten-frontend/compare/v1.10.1...v1.11.0) (2024-12-13)


### Features

* Optimization of search autocomplete. Refactoring of Inbox. ([#1560](https://github.com/digdir/dialogporten-frontend/issues/1560)) ([5b4a761](https://github.com/digdir/dialogporten-frontend/commit/5b4a76161895781ac68d90c68fc3e0a62f62b82b))
* use global components from altinn-components ([#1399](https://github.com/digdir/dialogporten-frontend/issues/1399)) ([ff75093](https://github.com/digdir/dialogporten-frontend/commit/ff75093e78869642aff008e98ddaed1a9a5f8e83))


### Bug Fixes

* autocomplete not working when searching within scope of inbox ([#1577](https://github.com/digdir/dialogporten-frontend/issues/1577)) ([bf88992](https://github.com/digdir/dialogporten-frontend/commit/bf88992fe66cb5a6263a2adcc60d74b2ac55dbcf))
* **deps:** update dependency @digdir/dialogporten-schema to v1.40.0 ([#1484](https://github.com/digdir/dialogporten-frontend/issues/1484)) ([f948e8b](https://github.com/digdir/dialogporten-frontend/commit/f948e8b9a3a5743595f8e442463d1239815687bb))
* **deps:** update dependency @easyops-cn/docusaurus-search-local to v0.46.1 ([#1485](https://github.com/digdir/dialogporten-frontend/issues/1485)) ([df54cad](https://github.com/digdir/dialogporten-frontend/commit/df54cad174de55f5154af9365b45e0fb29810890))
* update to altinn-components v 0.8.3 for fixing on click on auto complete to dismiss search bar ([#1503](https://github.com/digdir/dialogporten-frontend/issues/1503)) ([d2cbf95](https://github.com/digdir/dialogporten-frontend/commit/d2cbf952f8c64f892e8d38ca4aaf93be0203480c))

## [1.10.1](https://github.com/digdir/dialogporten-frontend/compare/v1.10.0...v1.10.1) (2024-12-05)


### Bug Fixes

* Party and subparty with the same name is shown as one option and will display all coresponding messages ([#1468](https://github.com/digdir/dialogporten-frontend/issues/1468)) ([2514b22](https://github.com/digdir/dialogporten-frontend/commit/2514b22a961a6590fd6d876b5d6e67f887d89e60))

## [1.10.0](https://github.com/digdir/dialogporten-frontend/compare/v1.9.5...v1.10.0) (2024-12-04)


### Features

* Added interim implementation of Dialog Transmissions ([0c60883](https://github.com/digdir/dialogporten-frontend/commit/0c6088340ad0b106e2a8b92a5c13e500281cbfe2))
* Added interim implementation of Dialog Transmissions ([#1465](https://github.com/digdir/dialogporten-frontend/issues/1465)) ([0c60883](https://github.com/digdir/dialogporten-frontend/commit/0c6088340ad0b106e2a8b92a5c13e500281cbfe2))

## [1.9.5](https://github.com/digdir/dialogporten-frontend/compare/v1.9.4...v1.9.5) (2024-12-04)


### Bug Fixes

* filters now show correct numbers of remaining messages after selecting another filter ([#1403](https://github.com/digdir/dialogporten-frontend/issues/1403)) ([61b1aef](https://github.com/digdir/dialogporten-frontend/commit/61b1aef50dae798385b1339964c3a6594af650ab))

## [1.9.4](https://github.com/digdir/dialogporten-frontend/compare/v1.9.3...v1.9.4) (2024-12-02)


### Bug Fixes

* **deps:** update dependency @opentelemetry/instrumentation to v0.55.0 ([#1370](https://github.com/digdir/dialogporten-frontend/issues/1370)) ([2cbf387](https://github.com/digdir/dialogporten-frontend/commit/2cbf387f40bf735ff1037836a451a3f2a08735b0))
* **deps:** update dependency @opentelemetry/instrumentation-graphql to v0.45.0 ([#1442](https://github.com/digdir/dialogporten-frontend/issues/1442)) ([fd2998f](https://github.com/digdir/dialogporten-frontend/commit/fd2998f862d9cf7aee4a8e403392cfa6d2db3c0c))
* **deps:** update dependency @opentelemetry/instrumentation-http to v0.55.0 ([#1371](https://github.com/digdir/dialogporten-frontend/issues/1371)) ([4fa8d31](https://github.com/digdir/dialogporten-frontend/commit/4fa8d3122b59ab0197598066d928272253a73f7d))
* **deps:** update dependency @opentelemetry/instrumentation-ioredis to v0.45.0 ([#1443](https://github.com/digdir/dialogporten-frontend/issues/1443)) ([cbf3091](https://github.com/digdir/dialogporten-frontend/commit/cbf3091cd6c8d6f921382617b849654aa8c740a9))
* Notification counter now gets updated when reading a dialog ([#1398](https://github.com/digdir/dialogporten-frontend/issues/1398)) ([7ca8424](https://github.com/digdir/dialogporten-frontend/commit/7ca8424614d32464282ef6a166fa51fe333053b9))
* Notification counter now gets updated when reading a dialog ([#1398](https://github.com/digdir/dialogporten-frontend/issues/1398)) ([#1404](https://github.com/digdir/dialogporten-frontend/issues/1404)) ([7ca8424](https://github.com/digdir/dialogporten-frontend/commit/7ca8424614d32464282ef6a166fa51fe333053b9))
* Showing org name if not found in organiszations JSON ([#1448](https://github.com/digdir/dialogporten-frontend/issues/1448)) ([047480e](https://github.com/digdir/dialogporten-frontend/commit/047480e268ed155a93f7c1faf8a12edd32825b72))

## [1.9.3](https://github.com/digdir/dialogporten-frontend/compare/v1.9.2...v1.9.3) (2024-11-25)


### Bug Fixes

* refactor back button logic ([#1391](https://github.com/digdir/dialogporten-frontend/issues/1391)) ([b42ad05](https://github.com/digdir/dialogporten-frontend/commit/b42ad0575a51c134dcb0aa9b95b8148fe308ae0b))

## [1.9.2](https://github.com/digdir/dialogporten-frontend/compare/v1.9.1...v1.9.2) (2024-11-22)


### Bug Fixes

* update dialogporten-schema to 1.38.x ([#1393](https://github.com/digdir/dialogporten-frontend/issues/1393)) ([77b065a](https://github.com/digdir/dialogporten-frontend/commit/77b065a1ad4ac0279c79221c52647df6806ded39))

## [1.9.1](https://github.com/digdir/dialogporten-frontend/compare/v1.9.0...v1.9.1) (2024-11-14)


### Bug Fixes

* Add search parameters to inbox message link ([#1366](https://github.com/digdir/dialogporten-frontend/issues/1366)) ([4196f0f](https://github.com/digdir/dialogporten-frontend/commit/4196f0f30779daa1218848f125c4c0f9653c7413))
* prevent context color flickering while navigating ([#1365](https://github.com/digdir/dialogporten-frontend/issues/1365)) ([fe107a6](https://github.com/digdir/dialogporten-frontend/commit/fe107a6611671492a7e848d337a14c7e9109be4a))

## [1.9.0](https://github.com/digdir/dialogporten-frontend/compare/v1.8.6...v1.9.0) (2024-11-13)


### Features

* Added inbox context to 'No messages' header ([efba0f5](https://github.com/digdir/dialogporten-frontend/commit/efba0f5752e2ad542e74e84b3e57cb9b9b4cea2e))
* Added inbox context to 'No messages' header ([#1337](https://github.com/digdir/dialogporten-frontend/issues/1337)) ([efba0f5](https://github.com/digdir/dialogporten-frontend/commit/efba0f5752e2ad542e74e84b3e57cb9b9b4cea2e))


### Bug Fixes

* Application freezing but when moving dialog to bin ([#1352](https://github.com/digdir/dialogporten-frontend/issues/1352)) ([532f2df](https://github.com/digdir/dialogporten-frontend/commit/532f2df1b15d38fd290150716095705e48e371d2))
* saved search link is now including parties parameters ([#1360](https://github.com/digdir/dialogporten-frontend/issues/1360)) ([71aac4b](https://github.com/digdir/dialogporten-frontend/commit/71aac4bec1700c5bcdb0874de40fed3b6112b5f8))

## [1.8.6](https://github.com/digdir/dialogporten-frontend/compare/v1.8.5...v1.8.6) (2024-11-12)


### Bug Fixes

* dialog attachments should be opened in a new window or tab ([#1359](https://github.com/digdir/dialogporten-frontend/issues/1359)) ([6eebad7](https://github.com/digdir/dialogporten-frontend/commit/6eebad7868f22d15a6d22a980ad0ff8f7aa416bc))
* Improve logic to saved searches including searchbar ([#1354](https://github.com/digdir/dialogporten-frontend/issues/1354)) ([a6be41c](https://github.com/digdir/dialogporten-frontend/commit/a6be41cd186c3d1a5a120049f28b75d5518ddefb))

## [1.8.5](https://github.com/digdir/dialogporten-frontend/compare/v1.8.4...v1.8.5) (2024-11-11)


### Bug Fixes

* Fix multiple browser history push when navigating and using search bar ([#1351](https://github.com/digdir/dialogporten-frontend/issues/1351)) ([90fa546](https://github.com/digdir/dialogporten-frontend/commit/90fa546ffdfaae761a3fe34bc371ff1142d4154f))

## [1.8.4](https://github.com/digdir/dialogporten-frontend/compare/v1.8.3...v1.8.4) (2024-11-08)


### Bug Fixes

* Back button will update application state based on query params ([#1350](https://github.com/digdir/dialogporten-frontend/issues/1350)) ([4480ae4](https://github.com/digdir/dialogporten-frontend/commit/4480ae40031b3f407d637fc0cce8974d64e6e826))
* Searchbar results will now reflect selected party. Added pre push hook. ([e15c158](https://github.com/digdir/dialogporten-frontend/commit/e15c158310c3734eb9d686e347ff5dbd465b9aec))
* Searchbar results. Added pre push tests. ([#1329](https://github.com/digdir/dialogporten-frontend/issues/1329)) ([e15c158](https://github.com/digdir/dialogporten-frontend/commit/e15c158310c3734eb9d686e347ff5dbd465b9aec))

## [1.8.3](https://github.com/digdir/dialogporten-frontend/compare/v1.8.2...v1.8.3) (2024-11-04)


### Bug Fixes

* improve query parameter consistency and state persistence across navigation ([#1328](https://github.com/digdir/dialogporten-frontend/issues/1328)) ([1ad78cb](https://github.com/digdir/dialogporten-frontend/commit/1ad78cbabb9a2e8f0fef302044b95d22739eb300))

## [1.8.2](https://github.com/digdir/dialogporten-frontend/compare/v1.8.1...v1.8.2) (2024-10-28)


### Bug Fixes

* Set min and max date values as default. Providing empty values will show all dialogs ([#1309](https://github.com/digdir/dialogporten-frontend/issues/1309)) ([5c1ad25](https://github.com/digdir/dialogporten-frontend/commit/5c1ad25845d23c680ec22b00881a48edf95ac4a7))

## [1.8.1](https://github.com/digdir/dialogporten-frontend/compare/v1.8.0...v1.8.1) (2024-10-28)


### Bug Fixes

* clear filters every time party is selected making it safe to switch + fix incorrect check for query defined selected org causing unwanted switch ([fe2c3e6](https://github.com/digdir/dialogporten-frontend/commit/fe2c3e68bbce4fedfa4fb63230ecd9843067ab77))

## [1.8.0](https://github.com/digdir/dialogporten-frontend/compare/v1.7.1...v1.8.0) (2024-10-25)


### Features

* GuiAction show spinner while awaiting response after click ([#1300](https://github.com/digdir/dialogporten-frontend/issues/1300)) ([92a0e41](https://github.com/digdir/dialogporten-frontend/commit/92a0e415acbb7f7066ec6167773119ee5759d0fc))

## [1.7.1](https://github.com/digdir/dialogporten-frontend/compare/v1.7.0...v1.7.1) (2024-10-24)


### Bug Fixes

* Save search button now behaves as expected. ([#1284](https://github.com/digdir/dialogporten-frontend/issues/1284)) ([27e1c06](https://github.com/digdir/dialogporten-frontend/commit/27e1c069cd08e4268cc9e51806c7b4f24288f5c3))

## [1.7.0](https://github.com/digdir/dialogporten-frontend/compare/v1.6.1...v1.7.0) (2024-10-23)


### Features

* Save search button will now reflect wether search already exists. ([#1270](https://github.com/digdir/dialogporten-frontend/issues/1270)) ([82dabd5](https://github.com/digdir/dialogporten-frontend/commit/82dabd543893c55d5ee06903bc2b8fde493e00b3))
* Saved search button will now reflect wether search already exists. ([82dabd5](https://github.com/digdir/dialogporten-frontend/commit/82dabd543893c55d5ee06903bc2b8fde493e00b3))


### Bug Fixes

* Added missing translations ([#1282](https://github.com/digdir/dialogporten-frontend/issues/1282)) ([313d5bb](https://github.com/digdir/dialogporten-frontend/commit/313d5bb92ac8f02b6ccff7a372a333ed47a90d30))
* allow refreshing of access token when graphql request is executed through graphiql IDE ([5ba3c5d](https://github.com/digdir/dialogporten-frontend/commit/5ba3c5db86460b96dda7289dee803cb853d944fe))
* Check on query response success variable to display correct snackbar messages, add tests ([#1277](https://github.com/digdir/dialogporten-frontend/issues/1277)) ([22edfcc](https://github.com/digdir/dialogporten-frontend/commit/22edfcc519efcf7c0820353e49211aea4cee3310))
* Counter on 'inbox' now reflects number of unread items ([#1278](https://github.com/digdir/dialogporten-frontend/issues/1278)) ([3d47049](https://github.com/digdir/dialogporten-frontend/commit/3d470496f9f589679654949e6e7a42042b754027))

## [1.6.1](https://github.com/digdir/dialogporten-frontend/compare/v1.6.0...v1.6.1) (2024-10-17)


### Bug Fixes

* date range of custom date period in filters was based on created date of dialogs, not updated date ([66811b7](https://github.com/digdir/dialogporten-frontend/commit/66811b707d8af5fc9b3667943e55a1d518d17c71))
* fix date input field styles and popup not showing ([#1243](https://github.com/digdir/dialogporten-frontend/issues/1243)) ([d9c5616](https://github.com/digdir/dialogporten-frontend/commit/d9c561615d49c423a90acd9a9cc71c028a26fc66))
* Fixed crashing behaviour when refreshing with query params ([#1247](https://github.com/digdir/dialogporten-frontend/issues/1247)) ([871ae5f](https://github.com/digdir/dialogporten-frontend/commit/871ae5f5bbd64f05162212030d230b16f58aad37))

## [1.6.0](https://github.com/digdir/dialogporten-frontend/compare/v1.5.0...v1.6.0) (2024-10-16)


### Features

* support legacy html as front channel embeds for main content reference ([85045f5](https://github.com/digdir/dialogporten-frontend/commit/85045f5db029b41b2d3e8865daae10f8bda05040))


### Bug Fixes

* Filter menu no longer covers global menu bar ([a3c8fb7](https://github.com/digdir/dialogporten-frontend/commit/a3c8fb7659feeefbb8182bc8dd1cc04f0ed425b8))
* Fixed menu button toggle button not closing the menu ([afe336e](https://github.com/digdir/dialogporten-frontend/commit/afe336e6520b5d12aa6431accbd1b6e807483438))
* Fixed menu button toggle button not closing the menu ([c990958](https://github.com/digdir/dialogporten-frontend/commit/c9909589672d409a70c9d134833cf13c5f43b233))
* SavedSearch action menu showing correctly on large screen sizes ([2427e3e](https://github.com/digdir/dialogporten-frontend/commit/2427e3ea03f5b26a0a6bcc5ef17261c20e77c8e0))

## [1.5.0](https://github.com/digdir/dialogporten-frontend/compare/v1.4.0...v1.5.0) (2024-10-14)


### Features

* refactor to support more flexibility when picking valueType based on langueCode ([2db72e9](https://github.com/digdir/dialogporten-frontend/commit/2db72e994faceda9ae76cef376767dfd5001855e))
* support text/markdown and text/html for additional info section in inbox details ([7b46733](https://github.com/digdir/dialogporten-frontend/commit/7b46733ea4b7c8c6ad7a38989637cf09b138a65a))


### Bug Fixes

* ensure attachment are only counted if they have urls with consumer type GUI ([18a7600](https://github.com/digdir/dialogporten-frontend/commit/18a7600d9fe64f62a57f47691a3a9b4708d96ed1))
* remove deprecated relatedActivityId ([046b2af](https://github.com/digdir/dialogporten-frontend/commit/046b2afd64b2ce933fedae64bb3572d8858acc81))

## [1.4.0](https://github.com/digdir/dialogporten-frontend/compare/v1.3.1...v1.4.0) (2024-10-07)


### Features

* add support for listing dialogs as archived or in bin and move dialogs to bin or archive ([5d4d667](https://github.com/digdir/dialogporten-frontend/commit/5d4d66707a625aaa8bdcfb9a96d16994f984407e))
* Organizations now being fetched in BFF and stored in Redis ([7c784b3](https://github.com/digdir/dialogporten-frontend/commit/7c784b381dd9c1eb4698805c05aecb18160ec3fd))


### Bug Fixes

* Updated according to PR comments ([accd02a](https://github.com/digdir/dialogporten-frontend/commit/accd02a1e6ddf47be898ee5ea7aaf19204f0941b))

## [1.3.1](https://github.com/digdir/dialogporten-frontend/compare/v1.3.0...v1.3.1) (2024-10-04)


### Bug Fixes

* fixes auth issues in bff ([e809b86](https://github.com/digdir/dialogporten-frontend/commit/e809b8681a3c30be35607941223fa1a2aaec9986))

## [1.3.0](https://github.com/digdir/dialogporten-frontend/compare/v1.2.0...v1.3.0) (2024-10-03)


### Features

* Party now stored in URL as query param for organizations ([c2afe7a](https://github.com/digdir/dialogporten-frontend/commit/c2afe7a8e4707b2026a5108ed6cf78208271d698))


### Bug Fixes

* adds missing sub parties to partylist ([2560750](https://github.com/digdir/dialogporten-frontend/commit/2560750baffbc159e00694547b16602bb48ae249))
* improvements to auth / refresh flow ([076d7d6](https://github.com/digdir/dialogporten-frontend/commit/076d7d656ed66502caabffbeeae8b1b16e8ce813))

## [1.2.0](https://github.com/digdir/dialogporten-frontend/compare/v1.1.1...v1.2.0) (2024-10-01)


### Features

* add dialog token as headers for graphql subscription on dialogEvents ([d5379fd](https://github.com/digdir/dialogporten-frontend/commit/d5379fd6754d544b49607e9fbc97d868af5ac4f3))
* **frontend:** enable application insights ([#1177](https://github.com/digdir/dialogporten-frontend/issues/1177)) ([f8d47ea](https://github.com/digdir/dialogporten-frontend/commit/f8d47ea2c8ce4d6fd71d0eb689d079f70df2b74d))
* refactor context menu for button actions for saved searches ([93668eb](https://github.com/digdir/dialogporten-frontend/commit/93668ebe2e29e447b6c4023bfe2e124650575447))


### Bug Fixes

* **frontend:** avoid instrumenting application insights if bad key ([#1195](https://github.com/digdir/dialogporten-frontend/issues/1195)) ([558aaab](https://github.com/digdir/dialogporten-frontend/commit/558aaab53ef7257b85842e73b5d5b068b2d8ed82))

## [1.1.1](https://github.com/digdir/dialogporten-frontend/compare/v1.1.0...v1.1.1) (2024-09-27)


### Bug Fixes

* add padding for 404 dialog not found fallback ([3cd4ebe](https://github.com/digdir/dialogporten-frontend/commit/3cd4ebe6573b2a27008c1ade15660285c4c6d1eb))
* Global menu bar bug on mobile using Safari ([35c48d3](https://github.com/digdir/dialogporten-frontend/commit/35c48d3c18e0de88dacc77cdc560a2b718d1ec43))
* incorrect casing on svg attributes ([cfd6b1e](https://github.com/digdir/dialogporten-frontend/commit/cfd6b1eaa9889493fc551371310740492587cc34))
* redesign meta field and status fields ([6ba8ac7](https://github.com/digdir/dialogporten-frontend/commit/6ba8ac730e534b6f9bf6ebb3635c810c80f65e0e))

## [1.1.0](https://github.com/digdir/dialogporten-frontend/compare/v1.0.2...v1.1.0) (2024-09-26)


### Features

* Summary field now has maximum two lines, overflow will be cut with ellipsis ([5f1f507](https://github.com/digdir/dialogporten-frontend/commit/5f1f507c33b97c464f14afbb62fcda59a8341671))


### Bug Fixes

* align elements in inbox details ([424256b](https://github.com/digdir/dialogporten-frontend/commit/424256b8f3908b0d175c2f76bf527c23c48face9))
* Filter label names ([135b22f](https://github.com/digdir/dialogporten-frontend/commit/135b22f8088862f87773168493eef8cbbd540071))
* Seen by bug ([ea2079d](https://github.com/digdir/dialogporten-frontend/commit/ea2079d8cca2a409ba56bc206ff390edba2ce9f7))

## [1.0.2](https://github.com/digdir/dialogporten-frontend/compare/v1.0.1...v1.0.2) (2024-09-26)


### Bug Fixes

* change format for date and display updated date instead of create date ([36414fa](https://github.com/digdir/dialogporten-frontend/commit/36414fae59eb55fa4a72bdd2b76e6f9297ab4b7a))
* font-weight for title in InboxItem, differing between read and unread ([4b15a56](https://github.com/digdir/dialogporten-frontend/commit/4b15a5620c4652a2a69529c7465ce09b4abe9488))
* merge to a single group of inbox items in for the viewtypes draft and sent ([f4587b8](https://github.com/digdir/dialogporten-frontend/commit/f4587b8f7640c639e31d1cfd6b5befba03f776c3))
* remove section header for activities and attachments if respective lists are empty ([d7cd488](https://github.com/digdir/dialogporten-frontend/commit/d7cd488df913b0ddb8c43a5538559002c62253f4))
* selected parties being nuked and improvements to app cache ([f02b818](https://github.com/digdir/dialogporten-frontend/commit/f02b8188237f567b45e234f39fa5e594679b4059))
* Unread status for search results ([0fc465a](https://github.com/digdir/dialogporten-frontend/commit/0fc465ad1ebe24e1cb9721864b7a81f7ecb2696e))
* use correct profile for avatar as sender in Inbox item detail page ([05ce083](https://github.com/digdir/dialogporten-frontend/commit/05ce0834736fe1cb40d0e6e1b97a6c074071be63))

## [1.0.1](https://github.com/digdir/dialogporten-frontend/compare/v1.0.0...v1.0.1) (2024-09-25)


### Bug Fixes

* Seen logic now works as expected ([ffa5265](https://github.com/digdir/dialogporten-frontend/commit/ffa52651e82e3b5b205fdfa9fdba8f28d739a2c5))
