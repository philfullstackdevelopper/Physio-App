// Guides sur les pays anglophones (2026-12-25) : remboursements et tarifs
// publics, et « combien de kinés par pays ». Chaque chiffre vient d'une page
// officielle lue le 25/12/2026 (liens en bas de page). Rien qui n'ait pas été lu :
// DVA, NDIS et le Canada par province manquent exprès (pages non consultables).
import type { Guide } from "./guides.ts";

const AHPRA = "https://www.physiotherapyboard.gov.au/About/Statistics.aspx";
const HCPC = "https://www.hcpc-uk.org/data/the-register/register-summary/";
const CORU = "https://www.coru.ie/media/zopn5ztw/coru-state-of-the-register-report-2026.pdf";
const SG = "https://data.gov.sg/datasets/d_873e95590cfd9d0b3f8a6c6db6a5bc38/view";
const BLS = "https://www.bls.gov/ooh/healthcare/physical-therapists.htm";
const DREES = "https://data.drees.solidarites-sante.gouv.fr/explore/dataset/la-demographie-des-professionnels-de-sante-depuis-2012/";
const WP = "https://world.physio/membership/";

const MBS = "https://www9.health.gov.au/mbs/search.cfm?q=10960";
const MBS_PLAN = "https://mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/35bc9280594efa33ca258c9200126149/$FILE/PDF%20Version%20-%20Upcoming%20changes%20to%20chronic%20disease%20management%20framework%20-%20Allied%20Health%20Providers.pdf";
const MBS_REF = "https://www.mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/35bc9280594efa33ca258c9200126149/$FILE/PDF%20Version%20-%20Upcoming%20Changes%20to%20Chronic%20Disease%20Management%20Framework%20%E2%80%93%20Referral%20Arrangements%20for%20Allied%20Health%20Services.PDF";
const ACC_REG = "https://www.acc.co.nz/assets/provider/ACC1523-Specified-treatment-provider-costs.pdf";
const ACC_AHS = "https://www.acc.co.nz/assets/contracts/allied-health-services-service-schedule.pdf";

export const OVERSEAS_GUIDES: Guide[] = [
  {
    slug: "nombre-physiotherapeutes-dans-le-monde",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Combien de kinés dans le monde anglophone et en France : les chiffres officiels",
        seoTitle: "Nombre de kinés par pays : chiffres officiels",
        summary: "L'Australie compte 51 155 physiothérapeutes inscrits (30 septembre 2026), le Royaume-Uni 80 224 (2 décembre 2026), l'Irlande 8 157 (31 août 2026) et la France 111 384 kinés en activité (1er janvier 2026).",
        description: "Nombre de physiothérapeutes en Australie, au Royaume-Uni, en Irlande, à Singapour, aux États-Unis et en France, avec la date et la source officielle de chaque chiffre.",
        seoDescription: "Kinés en Australie, Royaume-Uni, Irlande, Singapour, États-Unis et France : chiffres officiels, datés et sourcés.",
        sections: [
          {
            heading: "Les chiffres des registres et des administrations",
            paragraphs: ["Attention avant de comparer : « inscrit », « en activité » et « emploi » ne mesurent pas la même chose."],
            table: {
              columns: ["Pays", "Chiffre", "Ce qui est compté", "Date"],
              rows: [
                ["France", "111 384", "kinés en activité (DREES)", "1er janvier 2026"],
                ["Royaume-Uni", "80 224", "inscrits au registre HCPC", "2 décembre 2026"],
                ["Australie", "51 155", "inscrits, dont 1 911 non-exerçants (Ahpra)", "30 septembre 2026"],
                ["Irlande", "8 157", "inscrits au registre CORU", "31 août 2026"],
                ["Singapour", "2 792", "1 248 public, 1 276 privé, 268 hors exercice (ministère de la Santé)", "2024"],
                ["États-Unis", "283 700", "emplois de « physical therapist », pas des personnes inscrites (BLS)", "2025"],
              ],
            },
          },
          {
            heading: "Comparer les pays : densité pour 10 000 habitants",
            paragraphs: ["World Physiotherapy, la fédération mondiale, publie une densité par pays. Ses pages n'indiquent pas l'année des données : prenez-les comme un ordre de grandeur."],
            table: {
              columns: ["Pays", "Pour 10 000 habitants", "Kinés en exercice"],
              rows: [
                ["Australie", "16,51", "44 895"],
                ["France", "15,52", "106 426"],
                ["Nouvelle-Zélande", "14,78", "7 816"],
                ["Irlande", "10,36", "5 590"],
                ["Royaume-Uni", "10,31", "71 378"],
                ["États-Unis", "7,08", "240 820"],
                ["Canada", "7,06", "29 153 (estimation)"],
                ["Singapour", "4,34", "2 618"],
              ],
            },
          },
          {
            heading: "Aller plus loin",
            paragraphs: ["Pour la France, voyez [le nombre de kinés par département](/chiffres-kinesitherapeutes), avec carte et données à télécharger."],
          },
        ],
        sources: [
          { label: "DREES : démographie des professionnels de santé (France)", url: DREES },
          { label: "Physiotherapy Board of Australia : statistiques", url: AHPRA },
          { label: "HCPC : register summary (Royaume-Uni)", url: HCPC },
          { label: "CORU : State of the Register 2026 (Irlande)", url: CORU },
          { label: "data.gov.sg : number of physiotherapists (Singapour)", url: SG },
          { label: "US Bureau of Labor Statistics : physical therapists", url: BLS },
          { label: "World Physiotherapy : pages des pays membres", url: `${WP}australia` },
        ],
      },
      en: {
        title: "How many physiotherapists are there? Official figures by country",
        seoTitle: "How many physiotherapists are there, by country",
        summary: "Australia has 51,155 registered physiotherapists (30 September 2026), the UK 80,224 (2 December 2026), Ireland 8,157 (31 August 2026) and France 111,384 practising physiotherapists (1 January 2026).",
        faq: [
          { q: "How many physiotherapists are in Australia?", a: "51,155 were registered on 30 September 2026, according to the Physiotherapy Board of Australia and Ahpra. That includes 1,911 non-practising registrants." },
          { q: "How many physiotherapists are in the UK?", a: "The HCPC register listed 80,224 physiotherapists on 2 December 2026." },
          { q: "How many physical therapists are in the United States?", a: "The Bureau of Labor Statistics counts about 283,700 physical therapist jobs in 2025. That is jobs, not licence holders." },
          { q: "How many physiotherapists are in Ireland?", a: "8,157 were on the CORU register on 31 August 2026." },
        ],
        description: "Physiotherapist numbers in Australia, the UK, Ireland, Singapore, the US and France, with the date and official source for each figure.",
        seoDescription: "Physios in Australia, UK, Ireland, Singapore, US and France: official figures, each dated and sourced.",
        sections: [
          {
            heading: "Figures from registers and government data",
            paragraphs: ["Before you compare: “registered”, “practising” and “jobs” are three different measures."],
            table: {
              columns: ["Country", "Figure", "What is counted", "Date"],
              rows: [
                ["France", "111,384", "practising physiotherapists (DREES)", "1 January 2026"],
                ["United Kingdom", "80,224", "HCPC registrants", "2 December 2026"],
                ["Australia", "51,155", "registrants, including 1,911 non-practising (Ahpra)", "30 September 2026"],
                ["Ireland", "8,157", "CORU registrants", "31 August 2026"],
                ["Singapore", "2,792", "1,248 public, 1,276 private, 268 not in active practice (Ministry of Health)", "2024"],
                ["United States", "283,700", "physical therapist jobs, not licence holders (BLS)", "2025"],
              ],
            },
          },
          {
            heading: "Australia by state",
            paragraphs: ["By principal place of practice, all registration types, on 30 September 2026. Another 2,805 had no principal place of practice recorded."],
            table: {
              columns: ["State or territory", "Physiotherapists"],
              rows: [
                ["New South Wales", "14,155"],
                ["Victoria", "12,433"],
                ["Queensland", "9,757"],
                ["Western Australia", "5,921"],
                ["South Australia", "3,938"],
                ["Australian Capital Territory", "1,032"],
                ["Tasmania", "800"],
                ["Northern Territory", "314"],
              ],
            },
          },
          {
            heading: "Comparing countries: physiotherapists per 10,000 people",
            paragraphs: ["World Physiotherapy, the global federation, publishes a rate for each member country. Its pages do not say which year the counts are from, so read them as an order of magnitude."],
            table: {
              columns: ["Country", "Per 10,000 people", "Practising physiotherapists"],
              rows: [
                ["Australia", "16.51", "44,895"],
                ["France", "15.52", "106,426"],
                ["New Zealand", "14.78", "7,816"],
                ["Ireland", "10.36", "5,590"],
                ["United Kingdom", "10.31", "71,378"],
                ["United States", "7.08", "240,820"],
                ["Canada", "7.06", "29,153 (estimate)"],
                ["Singapore", "4.34", "2,618"],
              ],
            },
          },
          {
            heading: "Using these numbers",
            paragraphs: ["You can quote this page with a link. Cite the official source too, listed below, and keep the date with the figure. For France, see [physiotherapists by department](/chiffres-kinesitherapeutes), with a map and data to download."],
          },
        ],
        sources: [
          { label: "Physiotherapy Board of Australia: statistics", url: AHPRA },
          { label: "HCPC: register summary (UK)", url: HCPC },
          { label: "CORU: State of the Register 2026 (Ireland, PDF)", url: CORU },
          { label: "data.gov.sg: number of physiotherapists (Singapore)", url: SG },
          { label: "US Bureau of Labor Statistics: physical therapists", url: BLS },
          { label: "DREES: health professional demography (France, in French)", url: DREES },
          { label: "World Physiotherapy: member country pages", url: `${WP}australia` },
        ],
      },
    },
  },
  {
    slug: "remboursement-kine-australie-medicare",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Kiné en Australie : ce que Medicare rembourse en 2026 (item 10960)",
        seoTitle: "Medicare et kiné en Australie : item 10960 en 2026",
        summary: "En Australie, l'item 10960 de Medicare a un tarif de 74,55 AUD, remboursé 63,40 AUD, pour une séance d'au moins 20 minutes, avec un maximum de 5 par année civile dans le cadre d'un plan pour maladie chronique.",
        description: "Item Medicare 10960 pour la physiothérapie : tarif et remboursement au 1er juillet 2026, conditions, plan du médecin et lettre d'adressage.",
        seoDescription: "Item Medicare 10960 : 74,55 AUD, remboursé 63,40 AUD, 5 séances par an sous conditions. Sources officielles.",
        sections: [
          {
            heading: "Le montant",
            paragraphs: ["Depuis le 1er juillet 2026, l'item 10960 a un tarif de référence de 74,55 AUD. Medicare rembourse 85 %, soit 63,40 AUD. Le cabinet fixe son prix : la différence reste à la charge du patient."],
          },
          {
            heading: "Les conditions",
            paragraphs: ["Cet item n'ouvre pas la kinésithérapie à tout le monde."],
            bullets: [
              "le patient a une maladie chronique et des besoins complexes, suivis par son médecin avec un plan de prise en charge ;",
              "la séance de physiothérapie est recommandée dans ce plan ;",
              "la séance dure au moins 20 minutes ;",
              "au plus 5 actes par année civile, partagés avec les autres professions paramédicales du même groupe.",
            ],
          },
          {
            heading: "Le plan et la lettre d'adressage",
            paragraphs: [
              "Depuis juillet 2025, il s'agit d'un plan de gestion de maladie chronique du médecin généraliste, préparé ou revu dans les 18 derniers mois. Les anciens plans (GPMP et TCA) restent valables jusqu'au 30 juin 2027.",
              "Le patient a besoin d'une lettre d'adressage, valable 18 mois à partir du premier acte, sauf indication contraire du médecin.",
            ],
          },
        ],
        sources: [
          { label: "MBS Online : item 10960 (en anglais)", url: MBS },
          { label: "Department of Health : changements du cadre des maladies chroniques (PDF, en anglais)", url: MBS_PLAN },
          { label: "Department of Health : adressage vers les paramédicaux (PDF, en anglais)", url: MBS_REF },
        ],
      },
      en: {
        title: "Medicare physiotherapy rebate 2026: item 10960 explained",
        seoTitle: "Medicare physio rebate 2026: item 10960",
        summary: "MBS item 10960 has a schedule fee of A$74.55 and a benefit of A$63.40 (85%) for a physiotherapy attendance of at least 20 minutes, up to 5 services per calendar year under a chronic condition management plan.",
        faq: [
          { q: "How much is the Medicare rebate for physio in 2026?", a: "A$63.40 for item 10960, which is 85% of the schedule fee of A$74.55, updated 1 July 2026." },
          { q: "How many physio sessions can I claim on Medicare?", a: "Up to 5 services per calendar year under item 10960 and related allied health items, counted together." },
          { q: "Do I need a referral?", a: "Yes. You need a referral from a doctor and the service must be recommended in your plan." },
        ],
        description: "Medicare item 10960 for physiotherapy: the fee and rebate from 1 July 2026, who is eligible, the GP plan and the referral letter.",
        seoDescription: "Medicare item 10960: fee A$74.55, rebate A$63.40, 5 services a year with a GP plan. Official sources.",
        sections: [
          {
            heading: "The amount",
            paragraphs: ["The schedule fee for item 10960 is A$74.55 from 1 July 2026 and the benefit is 85%, A$63.40. The practice sets its own price, so the patient pays any difference. The item page also lists an Extended Medicare Safety Net cap of A$223.65."],
          },
          {
            heading: "Who is eligible",
            paragraphs: ["This is not a general physiotherapy rebate. All of these apply:"],
            bullets: [
              "the patient has a chronic condition and complex care needs, managed by a medical practitioner under a care plan;",
              "physiotherapy is recommended in that plan;",
              "the attendance lasts at least 20 minutes;",
              "no more than 5 services in a calendar year, counted together with the other allied health items in the group and telehealth items 93000 and 93013.",
            ],
          },
          {
            heading: "The plan and the referral",
            paragraphs: [
              "Since July 2025 the usual route is a GP chronic condition management plan, prepared or reviewed in the last 18 months. Older GP Management Plans and Team Care Arrangements keep working until 30 June 2027.",
              "Patients need a referral letter. It is valid for 18 months from the first service unless the referrer says otherwise.",
            ],
          },
          {
            heading: "Does a home exercise app count?",
            paragraphs: ["Item 10960 pays for an attendance. Don't tell a patient that a home exercise app or the time you spend on it can be claimed under it. EasyPhysio, which we make, is separate from Medicare: see [home exercise software for Australian physios](/en/home-exercise-software/australia)."],
          },
        ],
        sources: [
          { label: "MBS Online: item 10960", url: MBS },
          { label: "Department of Health: chronic disease management changes for allied health (PDF)", url: MBS_PLAN },
          { label: "Department of Health: referral arrangements for allied health (PDF)", url: MBS_REF },
        ],
      },
    },
  },
  {
    slug: "tarifs-acc-kine-nouvelle-zelande",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Kiné en Nouvelle-Zélande : les tarifs ACC (accidents)",
        seoTitle: "Tarifs ACC kiné en Nouvelle-Zélande",
        summary: "En Nouvelle-Zélande, l'ACC paie les soins liés à un accident. Sous le contrat Allied Health Services, une première consultation de physiothérapie vaut 65,97 NZD hors taxe et un suivi 49,47 NZD.",
        description: "Les deux barèmes ACC pour la physiothérapie : le contrat Allied Health Services et le règlement sur le coût des soins, avec montants et dates.",
        seoDescription: "ACC physio : 65,97 NZD la première consultation et 49,47 NZD le suivi (hors taxe) sous contrat. Sources.",
        sections: [
          {
            heading: "Avec le contrat Allied Health Services",
            paragraphs: ["Montants hors taxe (GST), version du document datée du 1er novembre 2026."],
            table: {
              columns: ["Code", "Prestation", "NZD hors taxe"],
              rows: [
                ["PT01 / PT1T", "Première consultation (cabinet ou télésanté)", "65,97"],
                ["PT02 / PT2T", "Suivi (cabinet ou télésanté)", "49,47"],
                ["PT21", "Première consultation hors site", "46,61"],
                ["PT22", "Suivi hors site", "31,07"],
                ["PTCG", "Suivi en groupe (chirurgie programmée)", "31,07"],
              ],
            },
          },
          {
            heading: "Sans contrat : le règlement",
            paragraphs: ["Le règlement ACC sur le coût des soins, en vigueur au 1er juin 2024 selon le document consulté, prévoit pour la physiothérapie 27,42 NZD par consultation hors taxe (31,53 taxe comprise), ou 68,99 NZD de l'heure de soin direct (79,34 taxe comprise). Vérifiez qu'aucune modification n'est intervenue depuis."],
          },
        ],
        sources: [
          { label: "ACC : Allied Health Services, service schedule (PDF, en anglais)", url: ACC_AHS },
          { label: "ACC1523 : coûts des prestataires (PDF, en anglais)", url: ACC_REG },
        ],
      },
      en: {
        title: "ACC physiotherapy rates: what ACC pays in New Zealand",
        seoTitle: "ACC physiotherapy rates 2026-27: what ACC pays",
        summary: "Under the Allied Health Services contract, ACC pays NZ$65.97 for an initial physiotherapy consultation and NZ$49.47 for a follow-up, excluding GST. Without the contract, the regulations set NZ$27.42 per consultation excluding GST.",
        faq: [
          { q: "How much does ACC pay for a physio appointment?", a: "Under the Allied Health Services contract, NZ$65.97 for the initial consultation and NZ$49.47 for a follow-up, excluding GST. Under the regulations, NZ$27.42 per consultation excluding GST." },
          { q: "Do patients pay a part charge?", a: "Clinics set their own charges. Ask the clinic for its price before the appointment." },
        ],
        description: "The two ACC price lists for physiotherapy: the Allied Health Services contract and the Cost of Treatment Regulations, with amounts and dates.",
        seoDescription: "ACC physio: NZ$65.97 initial and NZ$49.47 follow-up (excl. GST) on contract. Official sources.",
        sections: [
          {
            heading: "With the Allied Health Services contract",
            paragraphs: ["Amounts excluding GST, from the service schedule version dated 1 November 2026."],
            table: {
              columns: ["Code", "Service", "NZ$ excl. GST"],
              rows: [
                ["PT01 / PT1T", "Initial consultation (in person or telehealth)", "65.97"],
                ["PT02 / PT2T", "Follow-up (in person or telehealth)", "49.47"],
                ["PT21", "Offsite initial", "46.61"],
                ["PT22", "Offsite follow-up", "31.07"],
                ["PTCG", "Group follow-up (elective surgery)", "31.07"],
              ],
            },
          },
          {
            heading: "Without the contract: the regulations",
            paragraphs: ["ACC's Cost of Treatment document, effective 1 June 2024, sets for physiotherapy a flat NZ$27.42 per consultation excluding GST (NZ$31.53 including), or NZ$68.99 an hour of direct treatment excluding GST (NZ$79.34 including), pro-rated, with at most 60 paid minutes in a clock hour. Check that no later amendment has changed these."],
          },
          {
            heading: "Home exercises between appointments",
            paragraphs: ["The rates above pay for consultations. If you want your patient's home exercises followed between them, see [home exercise software for New Zealand physios](/en/home-exercise-software/new-zealand)."],
          },
        ],
        sources: [
          { label: "ACC: Allied Health Services service schedule (PDF)", url: ACC_AHS },
          { label: "ACC1523: specified treatment provider costs (PDF)", url: ACC_REG },
        ],
      },
    },
  },
];
