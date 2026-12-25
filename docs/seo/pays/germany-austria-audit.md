# Germany and Austria: SEO, AI-answer and channel audit

Read on 25/12/2026 (competitor prices 24/12). Builds on [germany-austria.md](germany-austria.md) and the 26 targets in [germany-austria.csv](germany-austria.csv). Nothing sent, posted or published.

## Verdict

| Market | Rating | Reason |
|---|---|---|
| Germany | **Later** | § 393 SGB V question open, no German interface, crowded German results |
| Austria | **Later, but first in line** | No § 393 and Wahltherapeuten work privately, but GTelG § 6 and a German page are prerequisites |
| South Tyrol | Not audited | Italian law; leave it to whoever covers Italy |
| German-speaking Switzerland | Covered by the parent chat | |

No article is written: neither market is rated "go". The German page draft in [germany-austria.md](germany-austria.md) stays the starting text.

## 1. How it works locally

### § 393 SGB V, re-read ([official text](https://www.gesetze-im-internet.de/sgb_5/__393.html))

- Addressed to providers "im Sinne des Vierten Kapitels", sickness and care funds, and their processors. The health ministry's [FAQ](https://www.bundesgesundheitsministerium.de/ministerium/gesetze-und-verordnungen/guv-20-lp/digig/faq-digital-gesetz) repeats this and gives examples (contract doctors, hospitals, psychotherapists, pharmacies).
- **Purely private practice or Selbstzahler data: neither the statute nor that FAQ answer says.** No statement found about Heilmittel providers specifically, nor a KBV, GKV-Spitzenverband or BSI FAQ on scope.
- Location: Germany, EU, equivalent or adequacy country, "und sofern die datenverarbeitende Stelle über eine Niederlassung im Inland verfügt".
- C5: Type 1 counted until 30/06/2025; since 01/07/2025 a current Type 2. Systems first marketed after 30/06/2025 may use Type 1 for their first 18 months. The customer-side criteria in the audit report must also be met.
- Equivalents ([C5GleichwV](https://www.gesetze-im-internet.de/c5gleichwv/BJNR05B0A0025.html), 19/03/2025): ISO/IEC 27001, ISO 27001 on IT-Grundschutz, or CCM 4.0, only with a gap plan and a C5 attestation later. **French HDS is not listed.**

### Germany

- Heilmittel billed to statutory insurers need a doctor's prescription ([HeilM-RL § 3](https://www.g-ba.de/downloads/62-492-3676/HeilM-RL_2024-10-29_iK-2025-01-01.pdf), possibly not the latest version).
- [Blankoverordnung](https://www.physio-deutschland.de/thema/blankoverordnung.html) since 01/11/2024, first for shoulder diagnoses.
- A Heilpraktiker licence can be limited to physiotherapy ([BVerwG 3 C 19.08](https://www.bverwg.de/260809U3C19.08.0), quoted from a search result). Direct-access status in 2026: not found in primary sources.
- Advertising: e-mail without prior express consent is always harassment ([§ 7(2) UWG](https://www.gesetze-im-internet.de/uwg_2004/__7.html)). Whether the HWG covers software advertising to practices: not found.
- Who decides on software: presumably the practice owner. Not verified.

### Austria

- Social insurance usually requires a medical order; without one the service is private ([gesundheit.gv.at](https://www.gesundheit.gv.at/gesundheitsleistungen/berufe/gesundheitsberufe-a-z/medizinisch-therapeutisch-diagnostische-gesundheitsberufe/physiotherapeut.html)). Prevention needs no order (MTD-Gesetz § 20).
- The health professions register publishes a registration number ([public register](https://www.gesundheit.gv.at/gesundheitsleistungen/gesundheitsberuferegister/oeffentliches-register.html)); its format was not found. This fits our "professional registration number" field.
- Cloud storage of health data only if encrypted to the state of the art ([GTelG § 6(3)](https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20008120&Paragraf=6)). No C5-like rule found (search not exhaustive).
- Direct-marketing e-mail needs prior consent ([TKG § 174(3)](https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20011678&Paragraf=174)).

## 2. What physios say

A small and partly old sample. Reddit was not readable. No independent Austrian opinions found. Page contents were read through automatic summaries.

| Page | Date | Paraphrase |
|---|---|---|
| [physio.de: app advice](https://physio.de/community/physiotherapie/empfehlung-physio-uebungsapps-/1/560786/1) | 06/2023 | Some film patients or use PDFs; others name Physiotools, Physitrack, Physiotec; one fears apps replace therapists |
| [physio.de: PhysioFit](https://physio.de/community/physiotherapie/physiofit-app-erfahrungsberichte/1/600022/1) | 05–10/2025 | Cost (100 € a month mentioned), unclear terms, unpaid follow-up time, falling use; one finds it simple |
| [physio.de: Tinana](https://physio.de/community/arbeit/erfahrungen-mit-der-app-tinara/17/599005/1) | 04–05/2025 | Wants to save paper; one chose Physitrack for more features |
| [physio.de: Tinana test](https://physio.de/community/news/neues-vom-app-markt/99/11111/1) | 07/2023 | Clear layout, thin exercise choice; doubts on terms and cost |
| [physio.de: exercise sheets](https://physio.de/community/arbeit/uebungsanleitung/17/185021/1) | 12/2019 | Wants individual printable sheets; reply: film on the patient's phone |
| [physio.de: drawing exercises](https://physio.de/community/physiotherapie/uebungen-zeichnen/1/119356/1) | 10/2016 | Wants pictures for home instructions |
| [physio.de: software](https://physio.de/community/physiotherapie/software-zur-erstellung-von-uebungsprogrammen/1/128898/1) | 03/2017 | Reply: phone photos are enough |
| [physio.de: digital support](https://physio.de/community/therapiemethoden/digitale-und-oder-gamebasierte-unterstuetzung/3/148392/) | 02/2018 | Sceptical: complex, slow to set up, expensive |
| [physiowissen.de](https://www.physiowissen.de/forums/topic/10000498-rehabilitations-physiotherapie-app/) | 08–09/2017 | Physitrack cost called considerable; motivation fades |
| [App Store: PhysiApp](https://apps.apple.com/de/app/physiapp/id1047722007) | 2024–25 | 4.6 (348 ratings); videos praised |
| [App Store: PhysioFit](https://apps.apple.com/de/app/physiofit/id6471098945) | 2024–25 | 4.9 (807 ratings); clear videos |
| [OMR: Physication](https://omr.com/de/reviews/product/physication) | 12/2026 | No reviews |

Reading: the real competitor is the phone camera and the paper sheet. Objections are price, set-up time, unpaid time and drop-off. Words used: Übungsprogramm, Heimtrainingsplan, Hausaufgaben, Eigenübungen, Übungsanleitung. No physio stated a price ceiling.

**physio.de bans open or hidden self-advertising** in posts, and advertising for products competing with its own offer ([terms](https://mail.physio.de/physio/wir_ueber_uns.php)). Do not post there.

## 3. What people type

Google autocomplete for Germany and Austria, 25/12/2026. No volumes.

| Germany | Austria |
|---|---|
| physiotherapie übungsprogramm software | physiotherapie software vergleich |
| heimübungsprogramm rücken | physiotherapie software österreich |
| hausübungsprogramm physiotherapie | physiotherapie übungsprogramm software |
| physiotherapie software vergleich | wahltherapeut physiotherapie |
| physiotherapie software kostenlos | ögk physiotherapie wahltherapeut |
| physiotherapie übungen app | hausübungsprogramm physiotherapie |
| app physiotherapie übungen kostenlos | |
| trainingsplan app physiotherapie | |
| physiotherapie trainingsplan vorlage | |
| physitrack kosten | |
| physiotherapie selbstzahler ohne rezept | |

"Heimübungsprogramm" autocompletes mostly with body parts and ergotherapy: those are patient or clinical searches, which we do not target.

## 4. Who ranks

**Real German or Austrian Google and Bing positions: not verified.** DuckDuckGo asked for a robot check (not bypassed) and Bing's feed returned nothing. What follows comes from a US-only search tool.

| Query | Seen in results | Page type |
|---|---|---|
| Heimübungsprogramm erstellen App kostenlos | Physitrack insights (most), App Store pages, aerzteblatt.de | Vendor blog, app store |
| Physiotherapie Software Vergleich Österreich | hackceleration.com, Physitrack insights, omr.com | Comparison, vendor blog |
| Selbstzahler Trainingsplan App | Physitrack insights, ki-syndikat.de, iww.de | Vendor blog, review |
| Software Deutschschweiz Heimprogramm | Physitrack insights, app stores | Vendor blog |

Austrian comparisons name appointmed, Praxly, Ludwig and Synaptos (prices not checked by us): practice software, not exercise tools. Physitrack wins by publishing many dated comparison pages per country. One page will not beat that on broad terms. The narrower gap: "free", "Wahltherapeut", "ohne Praxissoftware".

## 5. AI answers

**Not tested.** No answer tool was opened without an account. Questions to test later: "Welche kostenlose App für Heimübungsprogramme gibt es für Physiotherapeuten?", "Physitrack Alternative für Wahltherapeuten in Österreich?", "Darf ich als Physiopraxis Übungs-Apps aus der EU-Cloud nutzen?"

## 6. All options

"P" = Philippe, "C" = Claude. All free.

| Option | When | Reason | Effort | Who |
|---|---|---|---|---|
| Lawyer question on § 393 and GTelG § 6 | Now | Unlocks everything | Low | P |
| Written description of our encryption | Now | Needed for GTelG and any practice | Low | C |
| Processor contract (AVV) | Now | Required by GDPR Art. 28 | Medium | C drafts, P + lawyer |
| AlternativeTo listing | Now | Appears for "alternative" searches, English fine | Low | P |
| OMR Reviews, ki-syndikat | Now | Ranking sites; say English/French | Low | P |
| Hochschule Osnabrück, FH JOANNEUM | Now (after 06/01) | Information requests, English possible | Low | P |
| Podcasts (Physiotutors, Science of Physio) | Now | English-friendly audience | Low | P |
| German page for Austria | Later | After the prerequisites below | Medium | C |
| German page for Germany | Later | After § 393 answer | Medium | C |
| Printable German exercise sheet tool | Later | Matches "Vorlage" demand; clinical content needs review | High | C + partner kiné |
| Magazines (IFK, up), Physio Austria, Physio Deutschland, VPT | Later | Better with German product | Medium | P |
| Practice-software integrations (appointmed, Praxly) | Later | Nothing to offer yet | High | C |
| Local survey or statistics page | No | No users there to survey | High | |
| App store German listing | No | App not published, no German | | |
| Congresses and events | No | Cost | | |
| physio.de or Reddit posting | No | Banned or unverified rules | | |
| Cold e-mail | No | Prior consent required | | |

## 7. Our site

- No German language. Sign-up, demo, legal texts are French or English.
- Sign-up asks German and Austrian physios for a "professional registration number" with no hint. Austria has a register number; for Germany no equivalent was verified. Suggest a country hint, or optional for DE.
- No published processor contract; no statement of what encryption applies.
- No DE or AT country page; hreflang needs a `de` entry only when a German page exists.
- Nothing was changed in the code.

## Smallest useful German presence

**One German page, written for Austrian Wahltherapeuten**, saying plainly that the app is in English and French. It is true only when: (1) a lawyer or a documented check covers GTelG § 6, (2) the processor contract exists, (3) someone can answer a German e-mail. Germany waits for the § 393 answer.

**Possible now without German:** the English listings, the two schools, the two podcasts.
