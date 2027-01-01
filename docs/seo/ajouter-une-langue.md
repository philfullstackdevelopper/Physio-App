# Adding a language to EasyPhysio

Written 25 December 2026. The app runs in French and English. The code also accepts
de, nl, es, it, pt, ja, ko, zh (Traditional Chinese), th, vi, id, pl, cs, hu, ro, el and tr,
hidden from the public until each one is complete. Arabic, Hebrew and other right-to-left languages
need layout work first. The Stripe payment page shows English for every language except French:
change `app/patient/suivi/actions.ts` when a language goes public.

## What to write

| What | Where |
|---|---|
| Interface | `messages/<code>/<area>.json`, same keys as `messages/en/`. `admin` is optional. |
| Exercises, conditions, sessions | `i18n/content/<code>.json`, same French keys as `en.json`, then import it in `i18n/content/load.ts` |
| Small dictionaries in code | `lib/i18n/translator.ts`, `lib/clerk/localization.ts` |
| Addresses of features, pricing, about | `LOCAL_SLUGS` in `lib/i18n/localizedPaths.ts`. Never change one after publication. |
| Country page and local guides | `lib/content/local/<code>.ts`, public address `/<code>/<slug>` |

A missing text shows in English. Keep every `{variable}` and `<tag>` of the English text.
`lib/i18n/languages.test.ts` fails on an unknown key, a changed variable, or a gap in a public language.

Local pages are written in the language from local official sources, never translated in bulk.
Prices use the markers `{kine}`, `{access}`, `{trial}` and `{pilot}`.

## Prices by country (25 December 2026)

Same model everywhere: free for the physio, the patient pays for access, the physio may charge an
optional price of their own. Patients pay nothing during the pilot, until 31 March 2027. After that the
amount follows the physio's country (`lib/billing/priceLevels.ts`, World Bank income per person against France):

| Level | Access per month (one price, no commitment, since 1 January 2027) | Physio's suggested price | Examples |
|---|---|---|---|
| Standard | 3.99 euros | 6 euros | France, Germany, UK, Spain, Italy, US, Japan, Korea, Singapore, Hong Kong, Taiwan |
| Medium | 3.49 euros | 5 euros | Portugal, Poland, Greece, Romania, Turkey, Chile, Mexico |
| Low | 2.99 euros | 4 euros | Thailand, Malaysia, Brazil, Serbia, Ukraine, South Africa |
| Lowest | 1.99 euros | 2 euros | India, Vietnam, Philippines, Indonesia, Morocco, Egypt |

On a country page, set `code: "PL"` and the markers `{access}` and `{kine}` show that country's amounts.
Stripe can pay physios in 44 countries (`STRIPE_CONNECT_COUNTRIES`). Elsewhere, India included, the physio
cannot charge through EasyPhysio yet: never write that they can.

## Look at it before it is public

Start the dev server with `NEXT_PUBLIC_PREVIEW_LOCALES=de` (several: `de,nl`), then open `/de`.
The variable has no effect in production.

## Before making it public

1. Every area complete and tests green.
2. A native speaker has read the home page, the sign-up and the patient screens.
3. Legal texts, health-data consent, billing wording and exercise instructions are drafts until a
   lawyer or a physiotherapist of that language has reviewed them. Keep the review banner.
4. Migration `0106_more_locales.sql` is applied, with Philippe's yes. Without it, saving the
   language on an account fails.
5. Country rules are settled (Germany: § 393 SGB V and the C5 attestation).
6. Add the code to `READY_LOCALES` in `i18n/locales.ts`: this one line makes it public
   (switcher, addresses, sitemap, hreflang).

## Spanish (1 January 2027): complete, hidden

Every text, exercise and guide is on the branch `langue/espagnol`, on top of the single-price branch.
No Spanish speaker, lawyer or physiotherapist has read it. To open it: add `es` to `READY_LOCALES`, and
change the test « langue du navigateur : non ouverte puis anglais » which uses Spanish as its closed
language (take `it`). Italian and Portuguese are partial drafts. Cold e-mail without consent is not
allowed in Spain or Italy.
Still in English on `/es/funciones`: the captions of the two patient screenshots (same in German, Dutch, Japanese).
