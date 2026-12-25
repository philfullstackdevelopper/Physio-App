# Netherlands, Flanders and Nordics plan (from 25 December 2026)

Replaces the earlier English-only plan. Minimum: [niveau-france.md](../niveau-france.md). Nothing is
sent, submitted or published without Philippe's yes.

## How the minimum is split

Dutch work covers the Netherlands (about three quarters) and Flanders (about one quarter), by
population. The Nordics stay on the English site only.

## Progress: done against the France minimum (25 December 2026)

| Work | Minimum | Done | Live |
|---|---|---|---|
| Dutch interface | complete | translated draft | no (hidden) |
| Country pages | 1 per country | 2 written (Netherlands, Flanders) | no |
| Home, features, pricing, comparison in Dutch | 4 | with the interface draft, plus 1 comparison guide | no |
| Guides | 35 | 5 written | no |
| Printable sheets | 12 | 1 (blank weekly logbook) | no |
| National figures page | 1 | 0 | no |
| Contacts checked, each with a draft | 50 | 53 with a contact route and a draft (some weak fits); see nl-nordics.csv | nothing sent |
| Free software listings | all | 5 free routes prepared, 1 pending | nothing submitted |
| AI questions | 15, monthly | 15 written, 1 with a baseline | - |
| Google clicks, 28 days | 40, then 400, then 1,000 | not measured | - |

## Before Dutch goes public

1. A native Dutch speaker reads the home page, sign-up and patient screens.
2. A lawyer reads the legal, consent and billing texts; a physiotherapist reads the exercise and
   condition texts.
3. Philippe approves migration `0106_more_locales.sql`, then `nl` is added to `READY_LOCALES`.
4. The English Netherlands page says the app is not in Dutch: change that the same day.
5. Five Dutch texts still say the app is in English and French (`home.json`: `productFeatures.facts.languagesV`,
   `productFeatures.abroad.body`, `productPricing.abroad`, `productAbout.facts.whatV`,
   `productAbout.fit.abroad`): update them the same day.

Texts for human review (drafts): `messages/nl/legal.json`, `messages/nl/billing.json`, the consent
screens in `messages/nl/patient.json` and `auth.json`, fee-note wording in `lib/billing/feeNotes.ts`,
and all exercise, condition and session texts in `i18n/content/nl.json`.

## The English Netherlands page

It stays. It targets searches in English (practices with expat patients); the Dutch pages target
searches in Dutch. Each declares its language (en-NL, nl-NL, nl-BE), so they do not compete.

## Schedule

| Weeks | Work |
|---|---|
| 4 to 17 January | Reviews above; publish country pages and the 5 guides; request indexing |
| 18 January to 28 February | 2 guides a week (12 more), 4 printable sheets, contacts at most 15 a day after Philippe's yes |
| March | 2 guides a week (8 more), figures page from CBS and official data, update for the end of the pilot (31 March) |
| April to June | Remaining 10 guides and 7 sheets; monthly measures |

## Next guide questions (30)

A question becomes a guide only if people search it and an official or vendor source answers it.
Fewer than 35 may survive; then the list is reported, not padded.

Software: Physitrack prijs; alternatief voor Physitrack; ExorLive ervaringen en prijs; gratis
oefensoftware; EPD met oefenmodule; oefenvideo's maken als therapeut; app zonder installatie;
oefensoftware voor kinesitherapeuten.
Rules: verwerkersovereenkomst voorbeeldpunten; NEN 7510 voor een eenmanspraktijk; dossierplicht en
bewaartermijn; toestemming voor video van een patiënt; WGBO en digitale opvolging; datalek melden.
Money, Netherlands: chronische lijst 2027; aanvullende verzekering fysiotherapie; zelfbetalende
patiënt informeren over tarief; contractvrij werken; e-health vergoeding fysiotherapie.
Money, Belgium: voorschrift kinesitherapie; directe toegang stand van zaken; telemonitoring
aanrekenen; conventie en supplementen; mHealth-terugbetaling.
Practice: therapietrouw meten; no-show bij fysiotherapie; blended care; pijnschaal 0 tot 10;
patiënten informeren in eenvoudige taal; starten als zelfstandige fysiotherapeut.

## Nordics: still no page

Rechecked 25 December 2026. Google suggestions in Denmark, Sweden, Norway and Finland for
"physiotherapy exercise software" are the generic English ones, with no country wording; suggestions
for "physiotherapy <country>" are about study, licences and jobs, not software. Local software is in
the local language. Finland is the only candidate later, and only with a Finnish interface.

## How we measure and when we stop

On the 1st of each month: Search Console clicks and queries for the Netherlands and Belgium, the 15
AI questions, links obtained, kiné sign-ups from NL and BE in `/admin`. On 31 March 2027: if the
Dutch pages together have under 50 impressions and no sign-up, stop adding guides and recheck in six
months. These thresholds are our own choice.
