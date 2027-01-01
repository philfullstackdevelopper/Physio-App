# Review pack: Portugal (European Portuguese)

Prepared 25 December 2026. Everything below is a machine-written draft. No native physiotherapist and no Portuguese lawyer has read it. Nothing here is public: the language is switched off on the live site.

## For a physiotherapist who speaks the language natively

Time needed: not measured. Mark anything wrong, unnatural or that no colleague would say.

| Priority | What | Where |
|---|---|---|
| 1 | Exercise names | `i18n/content/pt-exercise-names.json` (307 entries) |
| 2 | Instructions, condition and session names | `i18n/content/pt.json` (French text on the left, translation on the right) |
| 3 | Screens used during a session | `messages/pt/exercise.json`, `patient.json` |
| 4 | Four printable sheets | `public/telechargements/`: primeira-consulta-fisioterapia.pdf, notas-sessao-fisioterapia.pdf, registo-exercicios-imprimir.pdf, diario-de-dor-imprimir.pdf |
| 5 | Public pages | home, features, pricing, about (`messages/pt/home.json`), handouts page `/pt/fichas-para-pacientes-fisioterapia` |
| 6 | Guides | `lib/content/local/pt.ts`: software-exercicios-fisioterapia, fisioterapia-sem-prescricao-medica, iva-fisioterapeuta-fatura, registo-ers-fisioterapeuta, rgpd-fisioterapeuta-dados-de-saude, publicidade-saude-fisioterapeuta |
| 7 | Kiné screens | `messages/pt/dashboard.json`, `demo.json`, `auth.json` |

Terms we are least sure of: Concha (clamshell), Retração do queixo, Pé curto, Nórdico, Cadeira na parede, coifa dos rotadores, Entorse, gémeo / solear.

## For a Portuguese lawyer (and an accountant for the tax points)

| What | Where |
|---|---|
| Terms of use, privacy, legal notice, health-data consent | `messages/pt/legal.json` |
| Price acceptance, VAT and fee-note wording | `messages/pt/billing.json` |
| Price and payment statements on public pages | `messages/pt/home.json` (pricing and questions), comparison guide |
| Questions already written, with sources | `docs/seo/pays/portugal-rules-contacts.md`, sections 1, 2 and 6 |

Also ask:
- From April 2027 Portuguese patient prices differ (5.99 / 3.49 / 2.69 euros a month): check how they are announced.
- May we name competitors and quote their published prices in the comparison guide?
- May a physiotherapist repeat « free until 31 March 2027 » to patients?

## How to check on screen

The pages show in a local or preview build, not on easyphysio.fr. Ask Claude for screenshots or a preview when a reviewer is found.
