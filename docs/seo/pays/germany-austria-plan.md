# Germany, Austria, German-speaking Switzerland: plan (updated 25/12/2026)

Goal since 25/12/2026: at least the France level (docs/seo/niveau-france.md). The earlier "wait for 3 German-speaking physios" rule is dropped. The legal question stays open ([germany-austria-droit.md](germany-austria-droit.md)). Nothing is sent or published without Philippe.

## Done / France minimum

Counts for the region; split by market size DE / AT / CH.

| Work | Minimum | DE | AT | CH | Total done | State |
|---|---|---|---|---|---|---|
| Guides | 35 local | shared | shared | 0 own | 5 | written, German hidden |
| Country pages | 1 each, plus home, features, pricing, comparison | 1 | 1 | 1 | 3 | home/features/pricing screens translated with the app; comparison page missing |
| Printable sheets | 12 | | | | 0 | only a copy-paste template inside one guide |
| National figures page | 1 | 0 | 0 | 0 | 0 | not started |
| Checked contacts with own message | 50 | 17 | 12 | 19 (+4 shared) | 52 | drafts in germany-austria-messages.md, none sent; no earlier mail found in Gmail |
| Free listings | every free local one | | | | text ready | 0 submitted |
| AI questions | 15, monthly | | | | 15 written | no baseline |
| Google clicks, 28 days | 40, then 400, 1,000 | | | | not measured | |

## Pace for the missing 30 guides

2 to 4 a week from January, about 8 to 15 weeks. Next: (1) Blankoverordnung und Heimprogramm, (2) Selbstzahler-Leistungen nach der Verordnung, (3) Wahltherapie Österreich und Heimprogramm, (4) Physiotherapie ohne ärztliche Anordnung nach Land, (5) Videotherapie und Heimprogramm (GKV), (6) Auftragsverarbeitungsvertrag: Checkliste, (7) Physitrack-Alternativen, (8) Kosten einer Praxissoftware. Each only if it answers a searched question with an official source.

## Actions, by expected effect

| # | Date | Action | Owner | Measure |
|---|---|---|---|---|
| 1 | 5–16 Jan | Ask a German health-law contact the § 393 question (including private-pay practices) and an Austrian one about GTelG § 6. If only paid advice exists, stop and keep both markets on hold | Philippe | A written answer |
| 2 | 5–16 Jan | Write down what is encrypted, where and how, from the real setup | Claude | One page, checked |
| 3 | 12–30 Jan | Draft the processor contract; lawyer review | Claude, then Philippe | Draft exists |
| 4 | 12 Jan | AlternativeTo listing | Philippe | Listing live, visits from it |
| 5 | 19 Jan | OMR Reviews suggestion and ki-syndikat test offer | Philippe | Reply within 3 weeks |
| 6 | 19 Jan | physio.de directory: ask whether the entry is free | Philippe | Reply |
| 7 | 26 Jan | Information requests to Osnabrück and FH JOANNEUM | Philippe | Reply |
| 8 | 2 Feb | Physiotutors and Science of Physio | Philippe | Reply |
| 9 | 2 Feb | Add a German and Austrian hint to the registration-number field (separate change, own approval) | Claude | DE/AT sign-ups completed |
| 10 | 15 Feb | Test the three AI questions from the audit, if a tool opens without an account | Claude | Sources cited |
| 11 | 1 Mar | Gate: If actions 1–3 are done with a usable answer for Austria: publish the German Austria page, add `de` hreflang, submit it in Search Console | Claude, Philippe approves | Impressions from Austria |
| 12 | 1–31 Mar | Only after the page: IFK, up, Physio Austria | Philippe | Replies |

## How we measure

- Search Console: impressions and clicks from Germany and Austria, monthly.
- Admin activity: kiné sign-ups with country DE or AT.
- PostHog: visits arriving from the listed sites.
- Replies to actions 5–8.

No target numbers: we have no baseline.

## When we stop

- **Germany:** if the legal answer says § 393 applies and needs C5 or a German establishment, stop all German work beyond the existing listings.
- **Austria:** if on 31 March there is a page but no impression, sign-up or reply, do not translate the app.
- **Translation:** done as a draft on 25/12/2026; public only after a native speaker review and the legal answers.
- **Outreach:** one follow-up at most, only on a form or request we sent; never to individuals.

## Not doing

Cold e-mail, forum posts, paid listings, congresses, clinical content.

## Going live with German (decided 25 December 2026, not done yet)

Philippe decided the hosting question does not block the German launch. Still to do, in this order:

1. Apply `supabase/migrations/0106_more_locales.sql` to the live database, with Philippe's yes. Without it, saving German on an account fails.
2. Add `"de"` to `READY_LOCALES` in `i18n/locales.ts`.
3. Add German to the "English and French" sentences in `messages/fr/home.json` and `messages/en/home.json` (`languagesV`, `abroad.body`, the pricing `abroad` line, `productAbout`).
4. Update the test "langue du navigateur : allemand → anglais" (a German browser will now get German).
5. Merge into `main` (this deploys).

Legal, consent, billing and exercise texts are unreviewed drafts and keep their review banner.
