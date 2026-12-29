// Pages « par pays » (2026-12-22) : /en/home-exercise-software/{uk,ireland,malta,cyprus,us}.
// En anglais seulement (comme les pages département, en français seulement) :
// un kiné qui y arrive cherche en anglais. Chaque page doit porter des faits
// propres à SON pays ; trois copies avec le nom du pays changé seraient des
// « pages satellites » pour Google. Règles lues dans les textes officiels
// (sources en bas de page) ; brouillon à relire par un juriste du pays.
// Prix : mêmes relevés que le comparatif anglais (lib/content/guides.ts).
// Marqueurs {low} {high} {kine} {trial} {pilot} : lib/billing/patientPlans.ts.

import { OVERSEAS_ENGLISH_PAGES } from "./countries/overseas-english.ts";
import { ASIA_ENGLISH_PAGES } from "./countries/asia-english.ts";
import { SOUTH_ASIA_ENGLISH_PAGES } from "./countries/south-asia-english.ts";
import { NL_NORDICS_PAGES } from "./countries/nl-nordics.ts";

export interface CountrySection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { columns: string[]; rows: string[][] };
}

export interface CountryPage {
  /** Date de relecture propre à la page (AAAA-MM-JJ) ; sinon celle des pages produit. */
  checked?: string;
  slug: string;
  country: string;
  /** Code du pays (PL, TH…) : {low} {high} {kine} affichent les montants de ce pays. Sans code : tarif France. */
  code?: string;
  metaTitle: string;
  description: string;
  title: string;
  answer: string;
  note?: string;
  /** Pas de bouton « créer un compte » : démo d'abord (États-Unis, HIPAA). */
  demoOnly?: boolean;
  sections: CountrySection[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
}

const CHECKED = "checked 22/12/2026";

export const COUNTRY_PAGES: readonly CountryPage[] = [
  {
    slug: "uk",
    country: "United Kingdom",
    metaTitle: "Physio exercise software UK 2026: prices and UK GDPR",
    description: "Home exercise software for UK physios: what Rehab My Patient, Rehab Guru and Physitrack cost in 2026, what UK GDPR asks of you, and an option free for physios.",
    title: "Home exercise software for UK physios: prices and UK GDPR",
    answer: "UK physios can expect to pay about £10 to £20 a month, before any VAT, for home exercise software. EasyPhysio is free for the physio: you build a programme with exercise videos, the patient follows it on their phone, and you see the sessions done and the pain reported. It is made for private practice, not for NHS services.",
    sections: [
      {
        heading: "What does it cost in the UK?",
        paragraphs: ["Prices for one physio, read on each vendor's own page. Check whether VAT is added on top. Two other companies also offer a way to pay nothing: MoveHealth, by VALD, is free, and Rehab Guru has a free plan limited to 6 clients."],
        table: {
          columns: ["Software", "Price for the physio", "Trial and conditions"],
          rows: [
            ["Rehab My Patient", "£11.42 a month, or £123.34 a year", "14-day trial, no card"],
            ["Rehab Guru", "Basic £10 a month excl. VAT (£12 with 20% VAT), Pro £20", "30-day trial, no card. Free plan for up to 6 clients"],
            ["Physitrack", "£19.49 a month excl. VAT, so £23.39 with 20% VAT", "2-week trial"],
            ["MoveHealth (VALD)", "£0", "Free account. More than 7,000 exercises listed"],
            ["EasyPhysio (ours)", "£0, no subscription", "Unlimited patients. The patient pays for access, in euros: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Can I keep UK patient data with a host in France?",
        paragraphs: ["Yes. The Data Protection Act 2018 treats countries in the European Economic Area as approved destinations, so sending data to France needs no extra transfer paperwork. EasyPhysio stores health data in France, with a [host certified for health data](/guides/appli-kine-hebergement-hds).", "You still have your own duties as the physio, whichever software you choose:"],
        bullets: [
          "Have a written data-processing contract with the software company (UK GDPR, Article 28). We don't publish a ready-made one yet: write to contact@easyphysio.fr before inviting a real patient.",
          "Treat pain scores and exercise history as health data, which gets extra protection (Article 9).",
          "Pay the ICO data protection fee if it applies to you: £52 or £78 a year for most organisations.",
        ],
      },
      {
        heading: "Does it replace my clinical notes?",
        paragraphs: ["No. HCPC standard 10 asks you to keep full, clear and accurate records for everyone you treat. EasyPhysio shows the programme, the sessions done and the pain reported. Keep your assessment and treatment notes in your usual record system."],
      },
      {
        heading: "How do I sign up from the UK?",
        paragraphs: ["Choose United Kingdom and enter your HCPC number, which starts with PH. If you set a price for your programme, Stripe pays it into your bank account. You can also leave it at €0."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "You work in an NHS service: we have not been through NHS digital approval.",
          "You want notes, bookings and exercises in one tool: Rehab Guru sells these as add-ons.",
          "You need thousands of exercises: Rehab My Patient lists more than 5,500 exercises and advice sheets, and our library is much smaller.",
        ],
      },
    ],
    faq: [
      { q: "Is there free exercise software for physios in the UK?", a: "Yes. MoveHealth by VALD is free, Rehab Guru has a free plan for up to 6 clients, and EasyPhysio (ours) costs the physio nothing with no client limit. With EasyPhysio, patients who join by {pilot} get their first month free. Then a patient pays €{low} to €{high} a month for access, plus the price you set for your programme." },
      { q: "Will my patients pay in pounds?", a: "Prices are set in euros. At checkout, Stripe can show the patient the amount in pounds." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `Data Protection Act 2018, Schedule 21: transfers to the EEA (${CHECKED})`, url: "https://www.legislation.gov.uk/ukpga/2018/12/schedule/21" },
      { label: `UK GDPR, Article 28: contracts with processors (${CHECKED})`, url: "https://www.legislation.gov.uk/eur/2016/679/article/28" },
      { label: `UK GDPR, Article 9: health data (${CHECKED})`, url: "https://www.legislation.gov.uk/eur/2016/679/article/9" },
      { label: `GOV.UK: data protection fee (${CHECKED})`, url: "https://www.gov.uk/data-protection-register-notify-ico-personal-data" },
      { label: `HCPC: standards of conduct, performance and ethics (${CHECKED})`, url: "https://www.hcpc-uk.org/standards/standards-of-conduct-performance-and-ethics/" },
      { label: `Rehab My Patient: pricing (${CHECKED})`, url: "https://www.rehabmypatient.com/pricing" },
      { label: "Rehab Guru: pricing (checked 25/12/2026)", url: "https://www.rehabguru.com/pricing" },
      { label: "Physitrack: pricing (checked 23/12/2026)", url: "https://www.physitrack.com/pricing" },
      { label: "Rehab Guru: free trial length (checked 24/12/2026)", url: "https://www.rehabguru.com/faq" },
      { label: "VALD: MoveHealth (checked 24/12/2026)", url: "https://valdperformance.com/products/movehealth" },
    ],
  },
  {
    slug: "ireland",
    country: "Ireland",
    metaTitle: "Physio exercise software in Ireland: free, in euros, EU data",
    description: "Home exercise software for physios in Ireland: free for the physio, prices in euros, data kept in the EU. What it costs and what tax relief really covers.",
    title: "Home exercise software for physios in Ireland",
    answer: "EasyPhysio is free for physiotherapists in Ireland. You build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. Prices are in euros and health data stays in the EU, in France.",
    sections: [
      {
        heading: "What does it cost in Ireland?",
        paragraphs: ["Several exercise tools are priced in pounds, so the amount on your statement moves with the exchange rate. These are the prices each vendor shows for one physio."],
        table: {
          columns: ["Software", "Price for the physio", "Currency"],
          rows: [
            ["Hexfit", "€50 a month (Solo plan)", "Euros"],
            ["Physitrack", "€22.95 a month excl. tax", "Euros"],
            ["Rehab Guru", "From £10 a month excl. VAT", "Pounds"],
            ["Rehab My Patient", "£11.42 a month, or £123.34 a year", "Pounds"],
            ["EasyPhysio (ours)", "€0, no subscription", "Euros. The patient pays for access: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Where does patient data go?",
        paragraphs: ["To France, with a [host certified for health data](/guides/appli-kine-hebergement-hds). France and Ireland are both in the EU, so the same GDPR applies at both ends and the health data is not hosted outside it.", "You still need a written data-processing contract with any software company that handles patient data. We don't publish a ready-made one yet: write to contact@easyphysio.fr before inviting a real patient."],
      },
      {
        heading: "Can patients claim tax relief on it?",
        paragraphs: ["Revenue gives relief at 20% on health expenses, and lists physiotherapy when a practitioner has prescribed, referred or advised it. Its page doesn't mention exercise apps. Don't tell a patient the app or the follow-up fee qualifies: they should ask Revenue."],
      },
      {
        heading: "How do I sign up from Ireland?",
        paragraphs: ["Choose Ireland and enter your CORU registration number. If you set a price for your monthly programme, the patient pays it to you in euros through Stripe, with no commission for EasyPhysio. You can also leave it at €0."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "You want video consultations, bookings or clinical notes: EasyPhysio has none of them.",
          "You need a library of thousands of exercises: ours is much smaller, though you can add your own videos.",
        ],
      },
    ],
    faq: [
      { q: "Is there other free exercise software I could use in Ireland?", a: "Yes. When we checked on 24/12/2026, VALD offered MoveHealth free, and Rehab Guru had a free plan for up to 6 clients. EasyPhysio has no client limit, but the patient pays for access after a free first month (offer for patients who join by {pilot}, {trial} days free after that)." },
      { q: "Do patients pay to use it?", a: "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then it is €{low} to €{high} a month depending on commitment, plus the price you set for your programme (€{kine} by default)." },
      { q: "Is it in English?", a: "Yes. The whole app is in English, French, German and Dutch, and each person picks their language." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `Revenue: qualifying health expenses (published 12 June 2026, ${CHECKED})`, url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/what-are-qualifying-expenses.aspx" },
      { label: `Revenue: health expenses, rate of relief (${CHECKED})`, url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/index.aspx" },
      { label: "Hexfit: pricing (checked 21/12/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
      { label: "Physitrack: pricing (checked 23/12/2026)", url: "https://www.physitrack.com/pricing" },
      { label: "Rehab Guru: pricing (checked 25/12/2026)", url: "https://www.rehabguru.com/pricing" },
      { label: `Rehab My Patient: pricing (${CHECKED})`, url: "https://www.rehabmypatient.com/pricing" },
      { label: "VALD: MoveHealth (checked 24/12/2026)", url: "https://valdperformance.com/products/movehealth" },
    ],
  },
  {
    slug: "malta",
    country: "Malta",
    checked: "2026-12-25",
    metaTitle: "Home exercise software for physios in Malta: free, in euros",
    description: "Home exercise software for physios in Malta: free for the physio, in English, prices in euros. Vendor prices compared and what the CPCM code says on advertising.",
    title: "Home exercise software for physios in Malta",
    answer: "EasyPhysio is free for physiotherapists in Malta and works in English. You build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. There is no Maltese version.",
    sections: [
      {
        heading: "What does it cost in Malta?",
        paragraphs: ["The two tools below show their price in dollars or pounds on the pages we read. EasyPhysio charges in euros, and charges the patient rather than you."],
        table: {
          columns: ["Software", "Price for the physio", "Trial or conditions"],
          rows: [
            ["Physitrack", "US$23.99 a month for one physio, before tax", "2-week trial"],
            ["Rehab My Patient", "£11.42 a month, or £123.34 a year", "14-day trial"],
            ["EasyPhysio (ours)", "€0, no subscription", "The patient pays for access: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Can you tell patients about it under the CPCM code?",
        paragraphs: ["The code of conduct of the Council for the Professions Complementary to Medicine has a section for physiotherapists. It says advertising must be accurate and professionally restrained, and that claims should not extol the superiority of your skills, equipment or facilities. It also calls soliciting potential patients unethical.", "Handing a programme to someone you already treat is a different thing from advertising. If you mention the app on your website or on social media, keep it factual, and ask the Council if you are unsure."],
      },
      {
        heading: "How are you paid from Malta?",
        paragraphs: ["You can set a price for your monthly programme, or leave it at €0. The patient pays you in euros through Stripe, with no commission for EasyPhysio; Stripe's card fees apply. This is separate from your session fees. If a patient claims on private insurance, ask the insurer what it accepts before promising anything."],
      },
      {
        heading: "Where does patient data go?",
        paragraphs: ["To France, with a [host certified for health data](/guides/appli-kine-hebergement-hds). Malta and France are both in the EU, so the GDPR applies at both ends. You still need a written data-processing contract with any software company that handles patient data. We don't publish a ready-made one yet: write to contact@easyphysio.fr before inviting a real patient."],
      },
      {
        heading: "When is it the wrong choice?",
        bullets: [
          "Your patients read Maltese or Italian only: the app is in English, French, German and Dutch.",
          "You want bookings, clinical notes or video consultations: EasyPhysio has none of them.",
          "You need a library of thousands of exercises: ours is much smaller, though you can add your own videos.",
        ],
      },
    ],
    faq: [
      { q: "Do patients pay to use it?", a: "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then it is €{low} to €{high} a month depending on commitment, plus the price you set for your programme (€{kine} by default, and it can be €0)." },
      { q: "How many physiotherapists work in Malta?", a: "World Physiotherapy lists 724 practising physiotherapists, or 12.73 per 10,000 people. It also marks direct access as permitted, so a patient can see a physio without a referral." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: "Council for the Professions Complementary to Medicine: code of professional and ethical conduct, physiotherapy section (read 25/12/2026)", url: "https://www.um.edu.mt/library/oar/bitstream/123456789/102791/1/code%20of%20professional%20and%20ethical%20conduct.pdf" },
      { label: "World Physiotherapy: Malta (checked 25/12/2026)", url: "https://world.physio/membership/malta" },
      { label: "Physitrack: pricing (checked 25/12/2026)", url: "https://www.physitrack.com/physitrack-pricing" },
      { label: "Rehab My Patient: pricing (checked 25/12/2026)", url: "https://www.rehabmypatient.com/pricing" },
    ],
  },
  {
    slug: "cyprus",
    country: "Cyprus",
    checked: "2026-12-25",
    metaTitle: "Home exercise software for physios in Cyprus, next to GeSY",
    description: "GeSY covers a limited number of physio sessions. Free software in English to follow your patient's exercises at home in Cyprus, and what it doesn't do.",
    title: "Home exercise software for physios in Cyprus",
    answer: "EasyPhysio is free for physiotherapists in Cyprus. It covers what happens between sessions: you send a programme with exercise videos, and you see the sessions done and the pain reported. It is in English, French, German and Dutch, not in Greek, and it does not handle GeSY referrals or claims.",
    sections: [
      {
        heading: "Why does the home programme matter under GeSY?",
        paragraphs: ["Sessions are counted. Politis reported on 31 May 2026 that the Health Insurance Organisation's guidelines give six sessions for mild musculoskeletal conditions, nine for more severe cases and 12 for neurological or serious diagnoses. These are indicative figures from a newspaper; check the current rules with the Organisation.", "With six sessions, most of the work happens at home. Knowing before the next visit whether the exercises were done tells you what to change."],
      },
      {
        heading: "What does it cost in Cyprus?",
        paragraphs: ["Prices each vendor shows for one physio."],
        table: {
          columns: ["Software", "Price for the physio", "Trial or conditions"],
          rows: [
            ["Physitrack", "US$23.99 a month for one physio, before tax", "2-week trial"],
            ["Rehab My Patient", "£11.42 a month, or £123.34 a year", "14-day trial"],
            ["EasyPhysio (ours)", "€0, no subscription", "The patient pays for access: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Can you charge a GeSY patient for it?",
        paragraphs: ["We have not found an official text that settles it. Before you ask a GeSY beneficiary for any extra payment, check your contract with the Health Insurance Organisation. Until then, leave your programme price at €0. After the free trial the patient still pays EasyPhysio for access, which is a separate service."],
      },
      {
        heading: "Where does patient data go?",
        paragraphs: ["To France, with a [host certified for health data](/guides/appli-kine-hebergement-hds). Cyprus and France are both in the EU, so the GDPR applies at both ends. You still need a written data-processing contract with any software company that handles patient data. We don't publish a ready-made one yet: write to contact@easyphysio.fr before inviting a real patient."],
      },
      {
        heading: "When is it the wrong choice?",
        bullets: [
          "Your patients read Greek only: the app is in English, French, German and Dutch.",
          "You are looking for GeSY billing, bookings or clinical notes: you need practice software for that.",
          "You need a library of thousands of exercises: ours is much smaller, though you can add your own videos.",
        ],
      },
    ],
    faq: [
      { q: "Do patients pay to use it?", a: "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then it is €{low} to €{high} a month depending on commitment, plus the price you set for your programme (€{kine} by default, and it can be €0)." },
      { q: "Can a patient see a physio in Cyprus without a referral?", a: "In private practice, yes: World Physiotherapy marks direct access as permitted there only. For GeSY, Cyprus Profile wrote in 2021 that a personal doctor or a specialist must refer the patient." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: "Politis: seven years of GeSY (31 May 2026, read 25/12/2026)", url: "https://en.politis.com.cy/news/health/1009202/seven-years-of-gesy-the-three-tests-of-the-day-after" },
      { label: "Cyprus Profile: physiotherapists join the national health system (22 July 2021)", url: "https://www.cyprusprofile.com/articles/physiotherapists-join-national-health-system" },
      { label: "World Physiotherapy: Cyprus (checked 25/12/2026)", url: "https://world.physio/membership/cyprus" },
      { label: "Physitrack: pricing (checked 25/12/2026)", url: "https://www.physitrack.com/physitrack-pricing" },
      { label: "Rehab My Patient: pricing (checked 25/12/2026)", url: "https://www.rehabmypatient.com/pricing" },
    ],
  },
  {
    slug: "us",
    country: "United States",
    metaTitle: "HEP software for US physical therapists: prices and HIPAA",
    description: "Home exercise program (HEP) software for US physical therapists: 2026 prices, when HIPAA requires a BAA, and who EasyPhysio is and isn't a good fit for.",
    title: "HEP software for US physical therapists: prices and HIPAA",
    answer: "If your clinic bills insurance electronically, choose HEP software whose vendor signs a HIPAA business associate agreement (BAA). EasyPhysio, ours, is free for the therapist but does not offer a BAA today, so it is not suitable for those clinics. You can still try the demo, which uses fictional patients.",
    demoOnly: true,
    sections: [
      {
        heading: "What does HEP software cost in the US?",
        paragraphs: ["Prices read on each vendor's own page. We did not check which of them sign a BAA: ask before you buy."],
        table: {
          columns: ["Software", "Price", "What to know"],
          rows: [
            ["MedBridge, one clinician", "Premium: listed at $455 a year, shown at $389", "Includes continuing education"],
            ["MedBridge, 2+ seats", "$169 per seat a year (Care Essentials), $209 (Care Elite)", "100 programs per seat a year, then $1.50 each; unlimited on Elite"],
            ["Physitrack", "$23.99 a month excl. tax", "2-week trial"],
            ["SimpleSet", "$14.24 per seat a month", "14-day trial, card required. Free for students"],
            ["EasyPhysio (ours)", "$0 for the therapist", "No BAA. The patient pays for access, in euros"],
          ],
        },
      },
      {
        heading: "When does HIPAA require a BAA?",
        paragraphs: ["Federal rules make a health care provider a covered entity when it sends health information electronically for a standard transaction, such as an insurance claim or an eligibility check.", "A company that stores patient information for a covered entity is its business associate. The clinic may only use it with a written contract that commits the company to protect that information. HEP software that holds patient names, programs or pain scores fits that description. See [what a BAA is and what to ask a vendor](/guides/logiciel-exercices-hipaa-baa)."],
      },
      {
        heading: "What if my practice is cash-only?",
        paragraphs: ["A provider that never sends those electronic transactions may fall outside HIPAA. Check this with a lawyer rather than assume it: one electronic claim can change your status, and state privacy laws may still apply.", "The FTC's Health Breach Notification Rule can also apply to health record apps that HIPAA doesn't cover, including foreign ones."],
      },
      {
        heading: "What can I ask a HEP vendor?",
        paragraphs: [],
        bullets: ["Will you sign a BAA, and is it included in this plan?", "Where is patient information stored, and who else can access it?", "What do I pay once I go past the included programs?", "Can I see completed sessions and pain between visits?", "Can I export my patients' data if I leave?"],
      },
      {
        heading: "What does EasyPhysio do?",
        paragraphs: ["The therapist builds a program with exercise videos, the patient follows it on their phone, and the therapist sees the sessions done and the pain reported. See [all the features](/fonctionnalites), or compare [ten HEP tools](/guides/comparatif-logiciel-exercices-kine).", "If you bill Medicare, read [the 2027 RTM rules for physical therapists](/en/guides/rtm-cpt-codes-physical-therapy)."],
      },
    ],
    faq: [
      { q: "Is EasyPhysio HIPAA compliant?", a: "We make no HIPAA compliance claim and don't offer a BAA today. Data is stored in France under the GDPR." },
      { q: "Can I bill remote therapeutic monitoring (RTM) with EasyPhysio?", a: "We don't offer RTM billing support. If you plan to bill for it, look at a tool built for that, such as MedBridge." },
      { q: "Is there free HEP software for physical therapists?", a: "EasyPhysio is free for the therapist, with the HIPAA limit explained above. SimpleSet is free for students." },
    ],
    sources: [
      { label: `45 CFR 160.103: covered entity and business associate (${CHECKED})`, url: "https://www.law.cornell.edu/cfr/text/45/160.103" },
      { label: `45 CFR 164.502(e): written contract with business associates (${CHECKED})`, url: "https://www.law.cornell.edu/cfr/text/45/164.502" },
      { label: `45 CFR 164.308(b): electronic health information (${CHECKED})`, url: "https://www.law.cornell.edu/cfr/text/45/164.308" },
      { label: `16 CFR 318.1: FTC Health Breach Notification Rule (${CHECKED})`, url: "https://www.law.cornell.edu/cfr/text/16/318.1" },
      { label: `MedBridge: pricing for one clinician (${CHECKED})`, url: "https://www.medbridge.com/pricing" },
      { label: `MedBridge: pricing for practices (${CHECKED})`, url: "https://www.medbridge.com/pricing/business" },
      { label: "Physitrack: pricing (checked 23/12/2026)", url: "https://www.physitrack.com/pricing" },
      { label: `SimpleSet: pricing (${CHECKED})`, url: "https://www.simpleset.net/pricing" },
    ],
  },
  ...OVERSEAS_ENGLISH_PAGES,
  ...ASIA_ENGLISH_PAGES,
  ...NL_NORDICS_PAGES,
  ...SOUTH_ASIA_ENGLISH_PAGES,
];

export const COUNTRY_PATH = "/home-exercise-software";
export const findCountryPage = (slug: string) => COUNTRY_PAGES.find((c) => c.slug === slug);
