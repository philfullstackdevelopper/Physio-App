// Pages Hong Kong et Malaisie (publiées le 25/12/2026). Sources en bas de page ;
// à faire relire par un juriste local. Non vérifié, donc absent : accès direct
// en Malaisie, durée de conservation des dossiers, prix des outils concurrents.
// Marqueurs {low} {high} {kine} {trial} {pilot} : lib/billing/patientPlans.ts.

import type { CountryPage } from "../countryPages";

const CHECKED = "checked 25/12/2026";

export const ASIA_ENGLISH_PAGES: readonly CountryPage[] = [
  {
    slug: "hong-kong",
    checked: "2026-12-25",
    country: "Hong Kong",
    metaTitle: "Physio exercise software in Hong Kong: access and privacy",
    description: "Home exercise software for Hong Kong physiotherapists: what direct access changed in 2025, where patient data is held, and what the physio and patient pay.",
    title: "Home exercise software for physiotherapists in Hong Kong",
    answer: "EasyPhysio is free for the physiotherapist: you build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. It runs in English, health data is stored in France, and patient prices are in euros.",
    sections: [
      {
        heading: "What has direct access changed?",
        paragraphs: [
          "The Supplementary Medical Professions (Amendment) Ordinance 2025 came into effect on 25 July 2025. It renamed the law the Allied Health Professions Ordinance and lets patients see a physiotherapist without a doctor's referral in specified circumstances.",
          "Those circumstances include a diagnosis from a registered doctor or Chinese medicine practitioner within the past 12 months, a condition covered by a recognised clinical guideline, and a Primary Healthcare Commission collaboration arrangement. The Commission's guideline for first-contact physiotherapists and your Board's code of practice set the conditions: read them before you see a patient without a referral. EasyPhysio does not triage or diagnose. More in our [guide to referrals in Hong Kong](/guides/acces-direct-kine-hong-kong).",
        ],
      },
      {
        heading: "Can patient data be held in France?",
        paragraphs: [
          "Section 33 of the Personal Data (Privacy) Ordinance, which would restrict transfers out of Hong Kong, has never been brought into force, according to a 2024 Legislative Council research paper. That does not remove your other duties under the Ordinance, such as keeping data secure when someone else processes it for you. The Privacy Commissioner publishes recommended model contract clauses for transfers abroad.",
          "EasyPhysio stores health data in France under the GDPR, with a [host certified for French health data](/guides/appli-kine-hebergement-hds). That certification is French, not a Hong Kong approval. We don't publish a ready-made data-processing agreement yet: write to contact@easyphysio.fr before inviting a real patient.",
        ],
      },
      {
        heading: "What does it cost?",
        paragraphs: ["The physiotherapist pays nothing: no subscription and no patient limit. Patients who join by {pilot} get their first month free ({trial} days free after that date) and can cancel anytime. Then each patient pays for access, in euros: see [pricing](/tarifs)."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "Your clinic requires patient data to stay in Hong Kong.",
          "Your patients need the app in Chinese: it is in English, French, German and Dutch only.",
          "You want notes, bookings, billing or video consultations: EasyPhysio has none of them.",
        ],
      },
    ],
    faq: [
      { q: "Will my patients pay in Hong Kong dollars?", a: "Prices are set in euros. At checkout, Stripe can show the patient the amount in their own currency." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
      { q: "Can I use my own exercise videos?", a: "Yes. You can film an exercise on your phone and add it to your programmes, with the filmed person's agreement." },
    ],
    sources: [
      { label: `Legislative Council: Panel on Health Services paper, March 2026 (${CHECKED})`, url: "https://www.legco.gov.hk/yr2026/english/panels/hs/papers/hs20260320cb3-199-3-e.pdf" },
      { label: `Primary Healthcare Commission: clinical guideline for first-contact physiotherapists, December 2025 (${CHECKED})`, url: "https://www.healthbureau.gov.hk/phcc/rfs/assets/pdf/home/discipline-based_guidelines/clinical_guideline_on_first_contact_assessment_and_cross-disciplinary_management_approach_for_common_msk_problems.pdf" },
      { label: `Legislative Council Research Office: information note IN02/2024 (${CHECKED})`, url: "https://app7.legco.gov.hk/rpdb/en/uploads/2024/IN/IN02_2024_20240126_en.pdf" },
      { label: `Privacy Commissioner: recommended model contractual clauses (${CHECKED})`, url: "https://www.pcpd.org.hk/english/resources_centre/publications/files/guidance_model_contractual_clauses.pdf" },
    ],
  },
  {
    slug: "malaysia",
    checked: "2026-12-25",
    country: "Malaysia",
    code: "MY",
    metaTitle: "Physio exercise software in Malaysia: PDPA and price",
    description: "Home exercise software for physiotherapists in Malaysia: the PDPA conditions for sending patient data abroad, what physio and patient pay, and the limits.",
    title: "Home exercise software for physiotherapists in Malaysia",
    answer: "EasyPhysio is free for the physiotherapist: you build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. It runs in English, health data is stored in France, and patient prices are in euros.",
    sections: [
      {
        heading: "Can patient data be held in France?",
        paragraphs: [
          "Section 129 of the Personal Data Protection Act 2010 limits transfers out of Malaysia to the conditions it lists. The Commissioner's Guidelines No. 3/2025 explain them: for example a destination with a substantially similar law or an adequate level of protection, or the patient's consent.",
          "If you rely on consent, the guidelines say you first give the patient a notice naming the classes of third parties who receive the data and the purpose of the transfer, then obtain the consent and keep a record of it. Which condition fits your practice is your decision, so settle it before you invite anyone.",
          "EasyPhysio stores health data in France under the GDPR, with a [host certified for French health data](/guides/appli-kine-hebergement-hds). That certification is French, not a Malaysian approval. We don't publish a ready-made data-processing agreement yet: write to contact@easyphysio.fr.",
        ],
      },
      {
        heading: "What does it cost?",
        paragraphs: ["The physiotherapist pays nothing: no subscription and no patient limit. Patients who join by {pilot} get their first month free ({trial} days free after that date) and can cancel anytime. Then each patient pays for access, €{low} to €{high} a month depending on commitment, plus the price you set for your own programme (€{kine} suggested, and it can be €0). Compare that total with your own session fee before you offer it."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "Your centre requires patient data to stay in Malaysia.",
          "Your patients need the app in Malay, Chinese or Tamil: it is in English, French, German and Dutch only.",
          "You want notes, bookings, billing or video consultations: EasyPhysio has none of them.",
        ],
      },
    ],
    faq: [
      { q: "Will my patients pay in ringgit?", a: "Prices are set in euros. At checkout, Stripe can show the patient the amount in their own currency." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
      { q: "Can I use my own exercise videos?", a: "Yes. You can film an exercise on your phone and add it to your programmes, with the filmed person's agreement." },
    ],
    sources: [
      { label: `Personal Data Protection Commissioner: Guidelines No. 3/2025, cross-border transfer (${CHECKED})`, url: "https://www.pdp.gov.my/wp-content/uploads/2025/08/GP_CBPDT_EN-1.pdf" },
    ],
  },
];
