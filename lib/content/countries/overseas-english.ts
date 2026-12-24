// Brouillons des pages « par pays » Australie et Canada (25/12/2026), PAS
// publiés : ils ne sont pas dans COUNTRY_PAGES (lib/content/countryPages.ts).
// Chaque fait vient d'une page officielle ou d'un éditeur (sources en bas de
// page) ; à faire relire par un juriste du pays avant publication.
// Marqueurs {low} {high} {kine} {trial} {pilot} : lib/billing/patientPlans.ts.

import type { CountryPage } from "../countryPages";

const CHECKED = "checked 25/12/2026";

export const OVERSEAS_ENGLISH_PAGES: readonly CountryPage[] = [
  {
    slug: "australia",
    country: "Australia",
    metaTitle: "Physio exercise software in Australia: prices and privacy",
    description: "Home exercise software for Australian physios: what the Privacy Act asks when data is held overseas, what some tools cost, and a free option hosted in France.",
    title: "Home exercise software for Australian physios",
    answer: "EasyPhysio is free for the physiotherapist: you build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. Health data is stored in France, and patient prices are in euros, so read the privacy section below before you invite anyone.",
    sections: [
      {
        heading: "What does it cost?",
        paragraphs: ["Prices for one physio as each vendor showed them. Not every page says which currency its dollar sign means, so check before you buy."],
        table: {
          columns: ["Software", "Price for the physio", "What to know"],
          rows: [
            ["Physitrack", "$23.99 a month on its Australian pricing page", "Its help page lists $30.99 a month for Australia. Ask which applies"],
            ["Rehab My Patient", "£11.42 a month, or £123.34 a year", "Priced in pounds"],
            ["EasyPhysio (ours)", "$0, no subscription", "The patient pays for access, in euros: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Can I use a service that stores data in France?",
        paragraphs: [
          "The Privacy Act applies to organisations that provide a health service and hold health information, whatever their turnover. Australian Privacy Principle 8 covers sending personal information overseas: before you disclose it, you must take reasonable steps so the overseas recipient does not breach the Australian Privacy Principles, and you can stay accountable if it does. There are exceptions, including informed consent with specific conditions.",
          "EasyPhysio stores health data in France, with a [host certified for French health data](/guides/appli-kine-hebergement-hds). That certification is French. It is not an Australian approval, and it does not by itself satisfy APP 8. State and territory health privacy laws may also apply to you.",
          "We don't publish a ready-made data-processing agreement yet: write to contact@easyphysio.fr before inviting a real patient.",
        ],
      },
      {
        heading: "Does it replace my patient records?",
        paragraphs: ["No. Ahpra's guidance asks practitioners to keep accurate, up-to-date and legible health records, to hold them securely and to follow the health records law of the state or territory where they practise. EasyPhysio shows the programme, the sessions done and the pain reported. Keep your assessment and treatment notes in your usual record system."],
      },
      {
        heading: "Can patients claim it on Medicare?",
        paragraphs: ["Don't tell them so. MBS item 10960 pays for a physiotherapy attendance of at least 20 minutes for eligible patients with a chronic condition plan. Its description does not mention exercise software."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "Your practice needs patient data to stay in Australia.",
          "You want notes, bookings or video consultations: EasyPhysio has none of them.",
          "You need a library of thousands of exercises: ours is much smaller, though you can add your own videos.",
        ],
      },
    ],
    faq: [
      { q: "Do patients pay to use it?", a: "Not until {pilot}. After that, €{low} to €{high} a month depending on commitment, plus the price you set for your programme (€{kine} by default, and it can be €0)." },
      { q: "Will my patients pay in Australian dollars?", a: "Prices are set in euros. At checkout, Stripe can show the patient the amount in their own currency." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `OAIC: APP 8, cross-border disclosure (${CHECKED})`, url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
      { label: `OAIC: what is a health service provider? (${CHECKED})`, url: "https://www.oaic.gov.au/privacy/your-privacy-rights/health-information/what-is-a-health-service-provider" },
      { label: `Ahpra: managing health records (${CHECKED})`, url: "https://www.ahpra.gov.au/resources/managing-health-records" },
      { label: `MBS Online: item 10960 (${CHECKED})`, url: "https://www9.health.gov.au/mbs/search.cfm?q=10960" },
      { label: `Physitrack: Australian pricing page (${CHECKED})`, url: "https://www.physitrack.com/en-au/pricing" },
      { label: `Physitrack help: cost by country (${CHECKED})`, url: "https://support.physitrack.com/article/159-how-much-does-physitrack-cost" },
      { label: `Rehab My Patient: pricing (${CHECKED})`, url: "https://www.rehabmypatient.com/pricing" },
    ],
  },
  {
    slug: "canada",
    country: "Canada",
    metaTitle: "Physio exercise software in Canada: English, French, prices",
    description: "Home exercise software for physiotherapists in Canada, in English and French: CAD prices of other tools, what PIPEDA and PHIPA say about data abroad.",
    title: "Home exercise software for physiotherapists in Canada",
    answer: "EasyPhysio is free for the physiotherapist and works in English and French: you build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. Health data is stored in France, and patient prices are in euros.",
    sections: [
      {
        heading: "What do other tools cost in Canada?",
        paragraphs: ["Read on each vendor's own page. These products do not all do the same job: some include charting and booking. Taxes may be extra."],
        table: {
          columns: ["Software", "Price a month", "What the price covers"],
          rows: [
            ["Jane", "CAD $59, $79 or $99", "Practice management. The first plan is limited to 20 appointments a month"],
            ["Embodia", "Free tier, then $15, $25 or $45 per practitioner", "Charged in Canadian dollars to Canadian practitioners"],
            ["Physitrack", "C$79.99 first practitioner, C$39.99 each extra", "The full platform, records included, without add-ons"],
            ["EasyPhysio (ours)", "$0, no subscription", "Exercise programmes and follow-up. The patient pays for access, in euros: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "Can patient data be stored outside Canada?",
        paragraphs: [
          "Under PIPEDA, the federal Privacy Commissioner's guideline says sending data abroad for processing needs no extra consent when the purpose stays the same. Your organisation remains accountable and must be open about it.",
          "In Ontario, the Information and Privacy Commissioner states that PHIPA does not require personal health information to be stored in Ontario or Canada. The health information custodian remains accountable, and disclosing it to someone outside Ontario has its own conditions.",
          "Other provinces have their own rules, Quebec and Alberta among them. Check yours before you invite a patient. We don't publish a ready-made data-processing agreement yet: write to contact@easyphysio.fr.",
        ],
      },
      {
        heading: "Does it replace my clinical record?",
        paragraphs: ["No. In Ontario, the College of Physiotherapists requires records to be kept for at least 10 years, counted from the last patient encounter for adults, and from the 18th birthday for children. EasyPhysio is not a record system: keep your notes where you keep them today."],
      },
      {
        heading: "Is it available in French?",
        paragraphs: ["Yes. The whole app is in English and French, and each person picks their own language, so you can work in one and your patient in the other. Exercise instructions you write yourself are not translated."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "Your clinic, insurer or employer requires data to stay in Canada.",
          "You want charting, billing or booking: EasyPhysio has none of them.",
          "You need a library of thousands of exercises: ours is much smaller, though you can add your own videos.",
        ],
      },
    ],
    faq: [
      { q: "Do patients pay to use it?", a: "Not until {pilot}. After that, €{low} to €{high} a month depending on commitment, plus the price you set for your programme (€{kine} by default, and it can be €0)." },
      { q: "Will my patients pay in Canadian dollars?", a: "Prices are set in euros. At checkout, Stripe can show the patient the amount in their own currency." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `Privacy Commissioner of Canada: transfers across borders, 2009 guideline (${CHECKED})`, url: "https://www.priv.gc.ca/en/privacy-topics/personal-information-transferred-across-borders/gl_dab_090127/" },
      { label: `IPC Ontario: PHIPA frequently asked questions, 2015 (${CHECKED})`, url: "https://www.ipc.on.ca/sites/default/files/legacy/2015/11/phipa-faq.pdf" },
      { label: `College of Physiotherapists of Ontario: documentation standard (${CHECKED})`, url: "https://collegept.org/standard/record-keeping-standard" },
      { label: `Jane: pricing (${CHECKED})`, url: "https://jane.app/pricing" },
      { label: `Embodia: pricing (${CHECKED})`, url: "https://embodiaapp.com/h/pricing" },
      { label: `Physitrack: physiotherapy software in Canada (${CHECKED})`, url: "https://www.physitrack.com/en-ca/insights/best-emr-software-physiotherapy-clinics-canada" },
    ],
  },
];
