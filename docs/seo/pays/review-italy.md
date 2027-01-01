# Review pack: Italy (Italian)

Prepared 25 December 2026. Everything below is a machine-written draft. No native physiotherapist and no Italian lawyer has read it. Nothing here is public: the language is switched off on the live site.

## For a physiotherapist who speaks the language natively

Time needed: not measured. Mark anything wrong, unnatural or that no colleague would say.

| Priority | What | Where |
|---|---|---|
| 1 | Exercise names | `i18n/content/it-exercise-names.json` (307 entries) |
| 2 | Instructions, condition and session names | `i18n/content/it.json` (French text on the left, translation on the right) |
| 3 | Screens used during a session | `messages/it/exercise.json`, `patient.json` |
| 4 | Four printable sheets | `public/telechargements/`: primo-appuntamento-fisioterapia.pdf, appunti-seduta-fisioterapia.pdf, registro-esercizi-da-stampare.pdf, diario-del-dolore-da-stampare.pdf |
| 5 | Public pages | home, features, pricing, about (`messages/it/home.json`), handouts page `/it/schede-per-pazienti-fisioterapia` |
| 6 | Guides | `lib/content/local/it.ts`: software-esercizi-fisioterapia, teleriabilitazione-linee-guida-fisioterapisti, fattura-fisioterapista-iva-sistema-ts, privacy-gdpr-fisioterapista, pubblicita-fisioterapista-regole, confronto-app-esercizi-fisioterapia |
| 7 | Kiné screens | `messages/it/dashboard.json`, `demo.json`, `auth.json` |

Terms we are least sure of: stiramento / lesione, distorsione acromion-claveare, donkey kick, neurodinamica del nervo sciatico, retrazione del mento, piede corto, sleeper stretch, sindrome dello stretto toracico (o egresso toracico), Seated Figure-Four, Sciatic Nerve Glide, sindrome crociata superiore, hollow-hold.

## For an Italian lawyer (and an accountant for the tax points)

| What | Where |
|---|---|
| Terms of use, privacy, legal notice, health-data consent | `messages/it/legal.json` |
| Price acceptance, VAT and fee-note wording | `messages/it/billing.json` |
| Price and payment statements on public pages | `messages/it/home.json` (pricing and questions), comparison guide |
| Questions already written, with sources | `docs/seo/pays/italy-rules-contacts.md`, sections 1, 2 and 6 |

Also ask:
- May we name competitors and quote their published prices in the comparison guide?
- May a physiotherapist repeat « free until 31 March 2027 » to patients?

## How to check on screen

The pages show in a local or preview build, not on easyphysio.fr. Ask Claude for screenshots or a preview when a reviewer is found.
