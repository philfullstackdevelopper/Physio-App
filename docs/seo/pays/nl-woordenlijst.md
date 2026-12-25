# Dutch glossary and tone (25 December 2026)

One Dutch interface for the Netherlands and Flanders. Draft: a Dutch-speaking person must read it.

**Address: "je", for patients and physios.** Checked 25/12: the HealthTrain and
Huiswerkoefeningen.nl sites and the PhysiApp and HealthTrain store pages mostly use "je".
Physitrack's Dutch page uses "u". Legal texts use "je" too, unless the lawyer asks for "u".

| French / English | Dutch | Note |
|---|---|---|
| kiné / physio, physiotherapist | fysiotherapeut | "kinesitherapeut" only on the Flanders page |
| patient | patiënt | |
| practice (cabinet) | praktijk | "Mijn praktijk" |
| exercise | oefening | |
| home exercises | huiswerkoefeningen | |
| programme | oefenprogramma | |
| session (séance) | training in the patient app: "sessie" | "Start de sessie van vandaag" |
| series / reps / hold | sets / herhalingen / vasthouden | |
| condition (pathology) | aandoening | |
| treatment | behandeling | |
| follow-up (suivi) | opvolging; "Mijn opvolging" | |
| adherence | therapietrouw | |
| pain | pijn | |
| equipment | materiaal | |
| dashboard | overzicht | |
| library | oefenbibliotheek | |
| sign up / log in / log out | registreren / inloggen / uitloggen | |
| free trial | gratis proefperiode | |
| access (platform) | toegang | |
| subscription | abonnement | |
| fee note | honorariumnota | billing: needs review |
| hors nomenclature | buiten de vergoede zorg | billing: needs review |
| consent (health data) | toestemming (gezondheidsgegevens) | legal: needs review |
| terms of use / privacy | gebruiksvoorwaarden / privacyverklaring | legal: needs review |

Product names stay: EasyPhysio, Stripe, RPPS, SIRET, HDS. Amounts in euros. Dates in nl-NL.
Sentence case for titles and buttons. No em dashes.

## For human review before Dutch goes public

- Lawyer: `messages/nl/legal.json`, `messages/nl/billing.json`, health-data consent and terms
  texts wherever they sit.
- Physiotherapist: `i18n/content/nl.json` (exercise instructions, condition and session names).
- Native speaker: home page, sign-up, patient screens.
