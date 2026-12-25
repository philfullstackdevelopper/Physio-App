# Adding a language to EasyPhysio

Written 25 December 2026. The app runs in French and English. The code also accepts
de, nl, es, it and pt, hidden from the public until each one is complete.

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
Prices use the markers `{kine}`, `{low}`, `{high}`, `{trial}` and `{pilot}`.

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
