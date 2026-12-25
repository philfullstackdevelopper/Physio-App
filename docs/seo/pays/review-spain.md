# Review pack: Spain (Spanish)

Prepared 25 December 2026. Everything below is a machine-written draft. No native physiotherapist and no Spanish lawyer has read it. Nothing here is public: the language is switched off on the live site.

## For a physiotherapist who speaks the language natively

Time needed: not measured. Mark anything wrong, unnatural or that no colleague would say.

| Priority | What | Where |
|---|---|---|
| 1 | Exercise names | `i18n/content/es-exercise-names.json` (307 entries) |
| 2 | Instructions, condition and session names | `i18n/content/es.json` (French text on the left, translation on the right) |
| 3 | Screens used during a session | `messages/es/exercise.json`, `patient.json` |
| 4 | Four printable sheets | `public/telechargements/`: primera-cita-fisioterapia.pdf, notas-sesion-fisioterapia.pdf, registro-ejercicios-imprimir.pdf, diario-dolor-imprimir.pdf |
| 5 | Public pages | home, features, pricing, about (`messages/es/home.json`), handouts page `/es/hojas-para-pacientes-fisioterapia` |
| 6 | Guides | `lib/content/local/es.ts`: software-ejercicios-fisioterapia, telefisioterapia-normativa-espana, precio-sesion-fisioterapia, proteccion-datos-fisioterapia, publicidad-fisioterapia-normativa, comparativa-software-ejercicios-fisioterapia |
| 7 | Kiné screens | `messages/es/dashboard.json`, `demo.json`, `auth.json` |

Terms we are least sure of: Doble mentón, Monster walk con goma, Poleoterapia de hombro, angular de la escápula, Zancada estática, Skipping rápido y corto, Puente con pasos de talón, Gemelo excéntrico a una pierna, posición de caballero, plátano / hollow, pinzamiento femoroacetabular, pubalgia, rizartrosis, síndrome piramidal, cintilla iliotibial, epitrocleítis, movilidad neural.

## For a Spanish lawyer (and an accountant for the tax points)

| What | Where |
|---|---|
| Terms of use, privacy, legal notice, health-data consent | `messages/es/legal.json` |
| Price acceptance, VAT and fee-note wording | `messages/es/billing.json` |
| Price and payment statements on public pages | `messages/es/home.json` (pricing and questions), comparison guide |
| Questions already written, with sources | `docs/seo/pays/spain-rules-contacts.md`, sections 1, 2 and 6 |

Also ask:
- The legal texts keep French governing law and cite only the French data authority (CNIL). Is that acceptable for a Spanish patient?
- French wording such as « fuera del baremo » (hors nomenclature), HDS / art. L.1111-8 and the French registration number at sign-up: keep, adapt or remove?
- May we name competitors and quote their published prices in the comparison guide?
- May a physiotherapist repeat « free until 31 March 2027 » to patients?

## How to check on screen

The pages show in a local or preview build, not on easyphysio.fr. Ask Claude for screenshots or a preview when a reviewer is found.
