// Pages « par pays » d'Asie du Sud et du Sud-Est, en anglais (25/12/2026).
// Chaque fait vient d'une page officielle ou d'un éditeur (sources en bas de
// page) ; à faire relire par un juriste du pays avant publication.
// Marqueurs {low} {high} {trial} {pilot} : lib/billing/patientPlans.ts.
// {kine} n'a pas sa place ici : Stripe ne peut pas payer un kiné en Inde.

import type { CountryPage } from "../countryPages";

const CHECKED = "checked 25/12/2026";

export const SOUTH_ASIA_ENGLISH_PAGES: readonly CountryPage[] = [
  {
    slug: "india",
    checked: "2026-12-25",
    country: "India",
    code: "IN",
    metaTitle: "Physiotherapy exercise software in India: prices",
    description: "Home exercise software for physiotherapists in India: prices of Indian and foreign tools, patient data hosted abroad, and a free option made in France.",
    title: "Home exercise software for physiotherapists in India",
    answer: "EasyPhysio is free for the physiotherapist: you build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. It runs in English, health data is stored in France, and patients pay for access in euros from 1 April 2027.",
    sections: [
      {
        heading: "What does the software cost?",
        paragraphs: ["Prices as each vendor showed them. Several Indian tools are mainly clinic software, with billing and patient records, which EasyPhysio does not have."],
        table: {
          columns: ["Software", "Price for the physiotherapist", "What to know"],
          rows: [
            ["PlusPhysio", "Free for 10 patient records; ₹9,948 or ₹24,900 a year", "Indian vendor"],
            ["SmartPT", "₹1,099 a month, or ₹5,999 for 12 months", "Indian vendor"],
            ["PhysioCare PMS", "From ₹699 a month, GST included", "Indian vendor"],
            ["Adrine", "₹999 a month for a clinic", "Indian vendor"],
            ["Rehab My Patient", "From £11.42 a month, paid yearly", "Priced in pounds"],
            ["Physitrack", "US$23.99 per practitioner a month", "Priced in US dollars"],
            ["EasyPhysio (ours)", "Free, no subscription", "The patient pays for access, in euros, from 1 April 2027"],
          ],
        },
      },
      {
        heading: "What will my patients pay?",
        paragraphs: [
          "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then each patient pays €{low} to €{high} a month for access, depending on commitment. The price is in euros.",
          "You cannot charge your own programme fee through EasyPhysio in India: our payment provider cannot pay physiotherapists there. Your consultation fees stay between you and your patient.",
        ],
      },
      {
        heading: "Can patient data be stored in France?",
        paragraphs: [
          "Under India's 2011 rules on sensitive personal data, health information is sensitive, and sending it outside India is allowed only where the receiver gives the same protection and the transfer is needed for a contract or the person has consented. Ask your patient for written consent, and say that their data is stored in France.",
          "The Digital Personal Data Protection Act, 2023 lets the government restrict transfers to named countries. Its rules are being phased in, and we found no list of restricted countries on the date above. Check again before you rely on it.",
          "EasyPhysio stores health data in France with a [host certified for French health data](/guides/appli-kine-hebergement-hds). That certification is French. It is not an Indian approval.",
        ],
      },
      {
        heading: "Does it replace my clinic records?",
        paragraphs: ["No. It shows the programme, the sessions done and the pain reported. Assessments, notes, bills and appointments stay in your own system.", "Read more: [software prices in India](/guides/logiciel-exercices-kine-inde), [patient data hosted abroad](/guides/donnees-patients-physiotherapie-inde) and [NCAHP registration](/guides/enregistrement-ncahp-physiotherapeutes)."],
      },
      {
        heading: "Are there free printable sheets?",
        paragraphs: [
          "Yes: [four patient handouts](/fiches-patients) (first appointment, session notes, exercise log, pain diary) to print, free and without an account. They are in English.",
        ],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "You need billing, GST invoices, records or appointments in the same tool.",
          "Your patients need Hindi or another Indian language: the app is in English, French, German and Dutch only.",
          "You need thousands of exercises: we have about 100, plus the ones you film yourself.",
          "You or your patient require the data to stay in India.",
        ],
      },
    ],
    faq: [
      { q: "Is there free physiotherapy exercise software in India?", a: "EasyPhysio is free for the physiotherapist, with no subscription. Patients who join by {pilot} get their first month free, then pay €{low} to €{high} a month." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
      { q: "Can I use my own exercise videos?", a: "Yes. You can film an exercise on your phone and add it to your programmes, with the filmed person's agreement." },
    ],
    sources: [
      { label: `IT (Reasonable security practices and sensitive personal data) Rules, 2011, WIPO copy (${CHECKED})`, url: "https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf" },
      { label: `Digital Personal Data Protection Act, 2023, India Code (${CHECKED})`, url: "https://indiacode.gov.in/server/api/core/bitstreams/52f9ecbb-b927-4ba6-ae6f-ca2fac50d4df/content" },
      { label: `PlusPhysio: pricing (${CHECKED})`, url: "https://www.plusphysio.com/pricing" },
      { label: `SmartPT: pricing (${CHECKED})`, url: "https://www.smartpt.in/pricing" },
      { label: `PhysioCare PMS: pricing (${CHECKED})`, url: "https://physiocarepms.com/pricing" },
      { label: `Adrine: pricing (${CHECKED})`, url: "https://adrine.in/pricing" },
      { label: `Rehab My Patient: pricing (${CHECKED})`, url: "https://www.rehabmypatient.com/pricing" },
      { label: `Physitrack: pricing (${CHECKED})`, url: "https://www.physitrack.com/pricing" },
    ],
  },
  {
    slug: "philippines",
    checked: "2026-12-25",
    country: "Philippines",
    code: "PH",
    metaTitle: "Physical therapy exercise software in the Philippines",
    description: "Home exercise software for physical therapists in the Philippines: the prescription rule, patient data stored in France, and what your patients pay.",
    title: "Home exercise software for physical therapists in the Philippines",
    answer: "EasyPhysio is free for the physical therapist: you build a home programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. It is in English, health data is stored in France, and patients pay for access in euros from 1 April 2027. It does not replace the physician's prescription.",
    sections: [
      {
        heading: "Do you still need a physician's prescription?",
        paragraphs: [
          "Yes, as the law reads. Republic Act 5680 says no person shall practise physical therapy in the Philippines without the prescription of a duly registered physician and a valid certificate of registration. The 2018 law that amended it, Republic Act 11241, concerns occupational therapy. World Physiotherapy also lists the Philippines as without direct access.",
          "Use EasyPhysio only inside care that already meets this rule. It does not issue a prescription and does not check one. Bills to replace the 1969 law have been filed: check their status before you rely on this page.",
        ],
      },
      {
        heading: "What does it cost?",
        paragraphs: ["Foreign tools are priced in foreign currency, per practitioner or per plan."],
        table: {
          columns: ["Software", "Price for the therapist", "What to know"],
          rows: [
            ["PhysioDesk", "Free for 3 patients, then US$15, 25 or 40 a month", "Priced in US dollars"],
            ["Rehab My Patient", "From £11.42 a month, paid yearly", "Priced in pounds"],
            ["SimpleSet", "US$14.24 per seat a month", "Priced in US dollars"],
            ["Physitrack", "US$23.99 per practitioner a month", "Priced in US dollars"],
            ["EasyPhysio (ours)", "Free, no subscription", "The patient pays for access, in euros, from 1 April 2027"],
          ],
        },
      },
      {
        heading: "What will my patients pay?",
        paragraphs: [
          "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then each patient pays €{low} to €{high} a month for access, depending on commitment. The price is in euros.",
          "You cannot charge your own programme fee through EasyPhysio in the Philippines: our payment provider cannot pay therapists there. Your fees stay between you and your patient.",
        ],
      },
      {
        heading: "What about the Data Privacy Act?",
        paragraphs: [
          "Republic Act 10173 counts information about health as sensitive personal information. Processing it is prohibited except in listed cases, one of which is consent given before processing for a specific purpose.",
          "Under section 21 the controller stays responsible for personal information passed to a third party and is to use contracts or other reasonable means to keep comparable protection. EasyPhysio stores health data in France with a [host certified for French health data](/guides/appli-kine-hebergement-hds); that certification is French, not a Philippine approval. We don't publish a ready-made data-processing agreement yet: write to contact@easyphysio.fr before inviting a real patient.",
        ],
      },
      {
        heading: "Are there free printable sheets?",
        paragraphs: [
          "Yes: [four patient handouts](/fiches-patients) (first appointment, session notes, exercise log, pain diary) to print, free and without an account. They are in English.",
        ],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "You need billing, records or appointments in the same tool.",
          "Your patients need Filipino or another local language: the app is in English, French, German and Dutch only.",
          "You need thousands of exercises: we have about 100, plus the ones you film yourself.",
          "You or your patient require the data to stay in the Philippines.",
        ],
      },
    ],
    faq: [
      { q: "Is there free home exercise software for physical therapists in the Philippines?", a: "EasyPhysio is free for the therapist, with no subscription. Patients who join by {pilot} get their first month free, then pay €{low} to €{high} a month." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `Republic Act 5680, section 12 (${CHECKED})`, url: "https://chanrobles.com/republicacts/republicactno5680.html" },
      { label: `Republic Act 11241, Senate issuances library (${CHECKED})`, url: "https://issuances-library.senate.gov.ph/legislative-issuance/republic-act-no-11241" },
      { label: `World Physiotherapy: Philippines (${CHECKED})`, url: "https://www.world.physio/membership/philippines" },
      { label: `Republic Act 10173, Data Privacy Act (${CHECKED})`, url: "https://lawphil.net/statutes/repacts/ra2012/ra_10173_2012.html" },
      { label: `PhysioDesk: pricing (${CHECKED})`, url: "https://physiodesk.org/pricing" },
      { label: `Rehab My Patient: pricing (${CHECKED})`, url: "https://www.rehabmypatient.com/pricing" },
      { label: `SimpleSet: pricing (${CHECKED})`, url: "https://www.simpleset.net/pricing" },
      { label: `Physitrack: pricing (${CHECKED})`, url: "https://www.physitrack.com/pricing" },
    ],
  },
];
