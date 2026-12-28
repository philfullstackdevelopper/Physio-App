import type { CountryPage } from "../countryPages";

// Pays-Bas et pays nordiques (recherche du 24/12/2026, voir
// docs/seo/pays/nl-nordics.md). Une seule page : les Pays-Bas. Les textes de
// droit néerlandais sont des brouillons à faire relire par un juriste local.

const CHECKED = "checked 24/12/2026";

export const NL_NORDICS_PAGES: readonly CountryPage[] = [
  {
    slug: "netherlands",
    checked: "2026-12-25",
    country: "Netherlands",
    metaTitle: "Physio exercise software, Netherlands: English app 2026",
    description: "Home exercise software for physios in the Netherlands who treat in English: free for the physio. Local prices, BIG, NEN 7510 and when not to use it.",
    title: "Home exercise software for physios in the Netherlands",
    answer: "EasyPhysio is free for physiotherapists in the Netherlands. You build a programme with exercise videos, your patient follows it on their phone, and you see the sessions done and the pain reported. The app is in English, French, German and Dutch, so your patient can follow the programme in Dutch.",
    sections: [
      {
        heading: "Who is it for?",
        paragraphs: ["Practices that treat some or all of their patients in English: expats, international students, sports clubs with players from abroad. Each user picks English or French. Text you write yourself is not translated, so you can write a note in Dutch, but the buttons and exercise instructions stay in English."],
      },
      {
        heading: "What does exercise software cost?",
        paragraphs: ["Prices for one physio, read on each vendor's own page. Check what each plan includes and whether VAT is added. Other tools used in the Netherlands, some with a Dutch interface and links to Dutch patient record systems, don't all publish a price."],
        table: {
          columns: ["Software", "Price for the physio", "Conditions"],
          rows: [
            ["ExorLive", "€302 a year", "One user, 12 months paid in advance, price shown in its webshop"],
            ["Physitrack", "€22.95 a month excl. tax", "Euro price on its pricing page"],
            ["EasyPhysio (ours)", "€0, no subscription", "Unlimited patients. The patient pays for access: see [pricing](/tarifs)"],
          ],
        },
      },
      {
        heading: "What does the patient pay?",
        paragraphs: [
          "The first month is free for patients who join by {pilot} ({trial} days free after that date), and they can cancel anytime. Then it is €{low} to €{high} a month for access. The app also lets a physio set their own price for the programme (€{kine} by default). In the Netherlands, set it to €0 for now: no Dutch lawyer has confirmed to us that a physio may charge it. Payment is by bank card.",
          "Treat this as a separate, out-of-pocket cost. EasyPhysio has no agreement with any Dutch health insurer and is not a way to declare treatments.",
          "Be careful with insured treatment. In April 2023 the Dutch Healthcare Authority (NZa) stated that care providers may not ask patients for an extra contribution for insured care, even a voluntary one. It did not rule on apps. Check with the NZa or your professional body whether the app's access fee is acceptable alongside their treatment.",
          "For the treatment itself, the basic health insurance covers physiotherapy only in some cases. Under 18, the first 9 treatments are covered, sometimes with an extension. From 18, only conditions on the chronic list are covered, and the patient pays the first 20 sessions. Supplementary insurance may cover more. Tariffs in physiotherapy are not fixed by the regulator, and you must tell patients clearly beforehand what care costs.",
        ],
      },
      {
        heading: "GDPR and NEN 7510: what should you check?",
        paragraphs: ["Health data is stored in France, with a [host certified for health data](/guides/appli-kine-hebergement-hds) under the French HDS scheme. Sign-in (name and e-mail) goes through a US provider. Before you invite a real patient, look at these points:"],
        bullets: [
          "You need a data-processing agreement (verwerkersovereenkomst) with any software company that processes patient data for you (GDPR, Article 28). We don't publish a ready-made one yet: write to contact@easyphysio.fr first.",
          "The Autoriteit Persoonsgegevens states that a healthcare provider must follow NEN 7510, 7512 and 7513 when using a healthcare information system with electronic exchange. We have not assessed EasyPhysio against these standards and hold no NEN 7510 certificate. The French HDS certification of our host is not the same thing.",
          "Pain scores and exercise history are health data (GDPR, Article 9).",
        ],
      },
      {
        heading: "How do I sign up from the Netherlands?",
        paragraphs: ["Choose Netherlands and enter your BIG number as your professional registration number. Fysiotherapeut is a protected title: only people in the BIG register may use it."],
      },
      {
        heading: "When is it the wrong choice?",
        paragraphs: [],
        bullets: [
          "Your patients need the app in Dutch.",
          "You want programmes linked to your Dutch patient record system (EPD): EasyPhysio connects to none.",
          "Your practice or insurer contract requires a supplier with NEN 7510 certification.",
          "You need a very large exercise library: ours is small compared with the long-established tools.",
        ],
      },
    ],
    faq: [
      { q: "Is there free exercise software for physiotherapists in the Netherlands?", a: "Yes. EasyPhysio costs the physio nothing. Patients who join by {pilot} get their first month free. Then the patient pays €{low} to €{high} a month for access. A physio can also set a price for the programme, and we advise €0 in the Netherlands for now." },
      { q: "Is EasyPhysio available in Dutch?", a: "Yes. It is available in Dutch, English, French and German." },
      { q: "Do patients need to install anything?", a: "No. They open your link or QR code in their phone's browser." },
    ],
    sources: [
      { label: `Rijksoverheid: is physiotherapy in the basic health insurance? (Dutch, ${CHECKED})`, url: "https://www.rijksoverheid.nl/documenten/vraag-en-antwoord/zorgverzekering/is-fysiotherapie-opgenomen-in-het-basispakket" },
      { label: `Ondernemersplein: tariffs and price information for independent care providers (Dutch, ${CHECKED})`, url: "https://ondernemersplein.overheid.nl/wetten-en-regels/tarieven-voor-vrije-beroepsbeoefenaren-in-de-zorg/" },
      { label: "Radar (AVROTROS), 14/04/2023: the NZa on extra patient contributions (Dutch, checked 25/12/2026)", url: "https://radar.avrotros.nl/artikel/zorgaanbieders-hengelen-naar-eigen-bijdrage-patint-mag-dit-wel-54416" },
      { label: `Autoriteit Persoonsgegevens: securing health data (${CHECKED})`, url: "https://www.autoriteitpersoonsgegevens.nl/en/themes/health/using-and-sharing-health-data/securing-health-data" },
      { label: `Autoriteit Persoonsgegevens: data-processing agreement (Dutch, ${CHECKED})`, url: "https://www.autoriteitpersoonsgegevens.nl/themas/basis-avg/avg-algemeen/verwerkersovereenkomst" },
      { label: `IGJ: questions about NEN 7510 (Dutch, ${CHECKED})`, url: "https://www.igj.nl/documenten/vraag-en-antwoord/vragen-over-nen-7510" },
      { label: `BIG register: protected titles (Dutch, ${CHECKED})`, url: "https://www.bigregister.nl/over-het-big-register" },
      { label: `ExorLive: webshop (checked 25/12/2026)`, url: "https://order.exorlive.com/?culture=nl-NL" },
      { label: "Physitrack: pricing (checked 25/12/2026)", url: "https://www.physitrack.com/pricing" },
    ],
  },
];
