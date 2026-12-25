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

const R27 = "https://www.govinfo.gov/content/pkg/FR-2026-11-09/html/2026-22743.htm";
const R26 = "https://www.govinfo.gov/content/pkg/FR-2025-11-05/html/2025-19787.htm";
const R22 = "https://www.govinfo.gov/content/pkg/FR-2021-11-19/html/2021-23972.htm";
const BPM = "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/bp102c15.pdf";
const CPM = "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/clm104c05.pdf";
const CMS_THERAPY = "https://www.cms.gov/medicare/coding-billing/therapy-services";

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
  {
    slug: "codes-suivi-a-distance-etats-unis",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Kinés aux États-Unis : les codes de suivi à distance (RTM) en 2027",
        seoTitle: "Codes RTM 2027 pour les kinés aux États-Unis",
        summary: "En 2027, Medicare réserve le suivi thérapeutique à distance (RTM) aux patients déjà suivis, sous un plan de soins, après une visite où le suivi a été discuté. L'appareil utilisé doit répondre à la définition de dispositif médical de la FDA.",
        faq: [
          { q: "Un kiné peut-il facturer le RTM ?", a: "Oui, avec le modificateur GP. À partir de 2027, le patient doit être déjà suivi et sous un plan de soins." },
        ],
        description: "Codes CPT du suivi thérapeutique à distance musculo-squelettique, règles Medicare 2027, modificateurs et seuil KX, avec les textes officiels.",
        seoDescription: "Codes RTM 98975 à 98985, règles Medicare 2027, dispositif FDA et seuil KX 2 540 $. Sources officielles.",
        sections: [
          {
            heading: "Les codes pour le musculo-squelettique",
            paragraphs: ["Les montants ne sont pas donnés ici : ils changent selon la zone, consultez le barème officiel de CMS."],
            table: {
              columns: ["Code", "Ce qu'il couvre"],
              rows: [
                ["98975", "Installation et éducation du patient"],
                ["98985", "Fourniture de l'appareil, 2 à 15 jours de données sur 30 jours"],
                ["98977", "Fourniture de l'appareil, 16 à 30 jours de données sur 30 jours"],
                ["98979", "Gestion du traitement, 10 premières minutes du mois"],
                ["98980", "Gestion du traitement, 20 premières minutes du mois"],
                ["98981", "Chaque tranche de 20 minutes en plus"],
              ],
            },
          },
          {
            heading: "Les règles à connaître en 2027",
            paragraphs: [],
            bullets: [
              "patient déjà suivi, sous un plan de soins de thérapie ;",
              "visite en cabinet ou en téléconsultation où le suivi est discuté (les patients suivis avant le 1er janvier 2027 en sont dispensés) ;",
              "un échange en direct avec le patient est exigé pour la gestion du traitement ;",
              "un seul code de fourniture par paire (98985 ou 98977) ; 98979 et 98980 ne se cumulent pas ;",
              "les thérapeutes ajoutent le modificateur GP (kinés) ou GO (ergothérapeutes) ;",
              "seuil KX 2027 : 2 540 $ pour la kinésithérapie et l'orthophonie réunies.",
            ],
          },
          {
            heading: "Et le temps passé seul sur une application ?",
            paragraphs: ["Les codes chronométrés comptent le temps en tête à tête, et un exercice que le patient peut faire seul n'est pas un soin qualifié selon le manuel Medicare. Nous en déduisons que ce temps ne se facture pas en 97110 ou 97530 ; les textes cités ne nomment pas les applications."],
          },
          {
            heading: "EasyPhysio",
            paragraphs: ["Ne facturez pas de RTM du seul fait que vous utilisez EasyPhysio, que nous éditons : nous ne le présentons pas comme un dispositif médical au sens de la FDA, et nous ne signons pas de Business Associate Agreement (HIPAA)."],
          },
        ],
        sources: [
          { label: "Federal Register : règle finale Medicare 2027 (en anglais)", url: R27 },
          { label: "Federal Register : règle finale 2026", url: R26 },
          { label: "Federal Register : règle finale 2022 (définition du dispositif)", url: R22 },
          { label: "CMS : Benefit Policy Manual, chapitre 15 (PDF)", url: BPM },
          { label: "CMS : Claims Processing Manual, chapitre 5 (PDF)", url: CPM },
          { label: "CMS : Therapy services", url: CMS_THERAPY },
        ],
      },
      en: {
        title: "RTM CPT codes for physical therapists: what changes in 2027",
        seoTitle: "RTM CPT codes 2027 for physical therapists",
        summary: "From 2027, Medicare limits remote therapeutic monitoring to established patients, under a therapy plan of care, after a visit where RTM is discussed. The device must meet the FDA definition of a medical device.",
        faq: [
          { q: "What are the RTM codes for musculoskeletal patients?", a: "98975 for setup and education, 98985 (2 to 15 days of data) or 98977 (16 to 30 days) for device supply, and 98979, 98980 and 98981 for treatment management." },
          { q: "Can a physical therapist bill RTM?", a: "Yes. Therapists add the GP modifier for physical therapy. From 2027 the patient must be established and under a therapy plan of care." },
          { q: "What is the 2027 KX modifier threshold?", a: "$2,540 for physical therapy and speech-language pathology combined, with a separate $2,540 for occupational therapy." },
        ],
        description: "Musculoskeletal remote therapeutic monitoring codes, the 2027 Medicare rules, modifiers and the KX threshold, sourced to the official texts.",
        seoDescription: "RTM codes 98975 to 98985, new 2027 Medicare rules, FDA device requirement and the $2,540 KX threshold.",
        sections: [
          {
            heading: "The musculoskeletal codes",
            paragraphs: ["Payment amounts are not listed here: they vary by locality, so read them in CMS's Physician Fee Schedule lookup. Descriptions below are our own summaries, not CPT text."],
            table: {
              columns: ["Code", "What it covers"],
              rows: [
                ["98975", "Initial setup and patient education"],
                ["98985", "Device supply, 2 to 15 days of data in 30 days"],
                ["98977", "Device supply, 16 to 30 days of data in 30 days"],
                ["98979", "Treatment management, first 10 minutes in a month"],
                ["98980", "Treatment management, first 20 minutes in a month"],
                ["98981", "Each additional 20 minutes"],
              ],
            },
          },
          {
            heading: "What the 2027 final rule requires",
            paragraphs: ["Published 9 November 2026."],
            bullets: [
              "RTM is for established patients only, under a therapy plan of care for PT, OT and speech therapy.",
              "There must be an in-person or telehealth visit where RTM is discussed. Patients already monitored before 1 January 2027 are exempt.",
              "From 1 January 2029, clinical staff must be direct employees of the practice. Outside software and devices remain allowed.",
            ],
          },
          {
            heading: "Billing rules that carry over",
            paragraphs: [],
            bullets: [
              "Treatment management needs a live, two-way conversation with the patient; it does not have to fill all the time.",
              "Bill one device supply code of each pair, not both. 98979 and 98980 do not stack.",
              "Therapists always add the GP (PT) or GO (OT) modifier.",
              "The CQ assistant modifier can apply to treatment management such as 98979, not to the device supply codes.",
              "The device must meet the FDA definition of a medical device. Data can be reported by the patient.",
              "2027 KX modifier threshold: $2,540 for PT and SLP combined ($2,480 in 2026).",
            ],
          },
          {
            heading: "Can you bill the time a patient spends on a home program?",
            paragraphs: ["Timed codes count direct one-on-one minutes, and the Medicare manual says a service a patient can safely do alone is not skilled therapy. Our reading: unattended home exercise or app time cannot be billed as 97110 or 97530. Neither passage names apps."],
          },
          {
            heading: "Where EasyPhysio stands",
            paragraphs: ["Don't bill RTM because you use EasyPhysio, which we make: we do not present it as an FDA-defined medical device, and we do not sign HIPAA business associate agreements. If you only need to hand out and follow home programs, compare on [our US page](/en/home-exercise-software/us)."],
          },
        ],
        sources: [
          { label: "Federal Register: CY2027 Physician Fee Schedule final rule", url: R27 },
          { label: "Federal Register: CY2026 final rule", url: R26 },
          { label: "Federal Register: CY2022 final rule (device definition)", url: R22 },
          { label: "CMS: Benefit Policy Manual, chapter 15 (PDF)", url: BPM },
          { label: "CMS: Claims Processing Manual, chapter 5 (PDF)", url: CPM },
          { label: "CMS: therapy services", url: CMS_THERAPY },
        ],
      },
    },
  },
  {
    slug: "remboursement-kine-canada",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "La physiothérapie est-elle couverte au Canada ? Public, auto et accidents du travail",
        seoTitle: "Physiothérapie au Canada : ce qui est couvert (2026)",
        summary: "Cela dépend de la province et de la raison des soins. Les régimes publics couvrent surtout la physiothérapie à l'hôpital et dans les établissements publics ; en clinique privée, c'est en général vous, votre assurance collective, l'assureur auto ou la commission des accidents du travail qui payez.",
        description: "Couverture publique de la physiothérapie par province et territoire, et tarifs publiés par les assureurs auto et les commissions des accidents du travail, lus sur les pages officielles le 25 décembre 2026.",
        seoDescription: "Physiothérapie au Canada : couverture publique par province, tarifs SAAQ, ICBC, MPI, WorkSafeBC, WCB et WSIB.",
        faq: [
          {
            q: "La physiothérapie est-elle couverte par la RAMQ ?",
            a: "Dans les cliniques musculosquelettiques, en déploiement dans certaines régions, les services sont couverts par la RAMQ avec une référence d'un médecin ou d'une infirmière praticienne spécialisée."
          },
          {
            q: "Que paie la SAAQ pour la physiothérapie ?",
            a: "Jusqu'à 65 $ par traitement prescrit en 2026, avec une autorisation préalable."
          }
        ],
        sections: [
          {
            heading: "Couverture publique par province et territoire",
            paragraphs: [
              "L'Ontario et le Nunavut ne figurent pas : nous n'avons pas pu lire de page officielle à jour."
            ],
            table: {
              columns: [
                "Province ou territoire",
                "Ce que dit la page publique"
              ],
              rows: [
                [
                  "[Québec](https://www.quebec.ca/en/health/health-system-and-services/service-organization/musculoskeletal-clinic)",
                  "Cliniques musculosquelettiques : couvert par la RAMQ avec référence"
                ],
                [
                  "[Colombie-Britannique](https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/supplementary-benefits)",
                  "Bénéficiaires des prestations supplémentaires : 23 $ par visite, 10 visites par an avec d'autres thérapies"
                ],
                [
                  "[Alberta](https://www.albertahealthservices.ca/rehab/page17783.aspx)",
                  "Après une fracture, une chirurgie orthopédique ou une prothèse de hanche ou de genou depuis moins de 12 semaines ; sinon programmes à faible revenu"
                ],
                [
                  "[Saskatchewan](https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/fully-covered-services)",
                  "Couvert dans les hôpitaux, foyers, organismes communautaires et cliniques privées sous contrat"
                ],
                [
                  "[Manitoba](https://www.gov.mb.ca/health/mhsip/healthcoverage.html)",
                  "Couvert à l'hôpital, pas en cabinet privé ; [programme hanche et genou](https://professionals.wrha.mb.ca/community-resources/specialized-rehabilitation/private-physiotherapy/) sans assurance privée"
                ],
                [
                  "[Nouveau-Brunswick](https://horizonnb.ca/services/support-and-therapy/physiotherapy)",
                  "Service du réseau Horizon ; coût non précisé"
                ],
                [
                  "[Nouvelle-Écosse](https://nshealth.ca/clinics-programs-and-services/physiotherapy)",
                  "Service de la régie de santé ; coût non précisé"
                ],
                [
                  "[Île-du-Prince-Édouard](https://www.princeedwardisland.ca/en/information/health-pei/home-care-program)",
                  "Soins à domicile selon l'évaluation des besoins ; coût non précisé"
                ],
                [
                  "[Terre-Neuve-et-Labrador](https://www.gov.nl.ca/hcs/mcp/hospitalplan/)",
                  "Les services externes assurés des hôpitaux incluent la physiothérapie"
                ],
                [
                  "[Yukon](https://yukonhospitals.ca/en/whitehorse-general-hospital/programs-and-services/medical-rehabilitation-services)",
                  "Hôpital de Whitehorse, sur référence ; vous payez ce que le régime ne couvre pas"
                ],
                [
                  "[Territoires du Nord-Ouest](https://www.nthssa.ca/en/services/rehabilitation-services/physiotherapy)",
                  "Service public, sans référence ; coût non précisé"
                ]
              ]
            }
          },
          {
            heading: "Accidents de la route",
            paragraphs: [
              "Ce sont les tarifs publiés par l'assureur, pas forcément ceux de la clinique."
            ],
            table: {
              columns: [
                "Assureur",
                "Tarif publié"
              ],
              rows: [
                [
                  "[SAAQ, Québec](https://saaq.gouv.qc.ca/blob/saaq/documents/publications/death-benefits-table.pdf)",
                  "Jusqu'à 65 $ par traitement prescrit (2026), avec [autorisation préalable](https://saaq.gouv.qc.ca/en/extranet-sante/indemnisation-accidentes-route/professionnels-physiotherapie)"
                ],
                [
                  "[ICBC, Colombie-Britannique](https://partners.icbc.com/assets/2wSkk2HQZJ9e3xvSXTSIhH/fee-schedule-health-care-providers.pdf)",
                  "154 $ la première visite, 97 $ la visite standard (dès le 27 septembre 2026)"
                ],
                [
                  "[MPI, Manitoba](https://apps.mpi.mb.ca/HealthCare/Physiotherapy/Physiotherapy%20-%20Rates.pdf)",
                  "101 $ l'évaluation, 85 $ le suivi (avril 2026 à mars 2027)"
                ],
                [
                  "[Alberta](https://www.alberta.ca/care-first-for-health-care-practitioners)",
                  "Régime Care-First à partir du 1er janvier 2027 : soins préapprouvés jusqu'à 12 semaines"
                ]
              ]
            }
          },
          {
            heading: "Accidents du travail",
            paragraphs: [],
            table: {
              columns: [
                "Commission",
                "Tarif publié"
              ],
              rows: [
                [
                  "[WorkSafeBC](https://www.worksafebc.com/resources/health-care-providers/guides/standard-and-post-surgical-physiotherapy-fee-schedules?lang=en)",
                  "196 $ l'évaluation, 95 $ le traitement (avril 2026 à mars 2027)"
                ],
                [
                  "[WCB Alberta](https://www.wcb.ab.ca/assets/pdfs/providers/Physiotherapy_contract_reference_guide.pdf)",
                  "80 $ l'évaluation, 50 $ la visite de phase 2"
                ],
                [
                  "[WSIB, Ontario](https://www.wsib.ca/en/fee-schedule-physiotherapy)",
                  "32,36 $ la visite, frais de programme de soins à part"
                ]
              ]
            }
          },
          {
            heading: "Pour les physiothérapeutes",
            paragraphs: [
              "Nous éditons EasyPhysio, une application de programmes d'exercices en français et en anglais : voir [ce qu'elle fait et coûte au Canada](/en/home-exercise-software/canada)."
            ]
          }
        ],
        sources: [
          {
            label: "British Columbia: MSP supplementary benefits",
            url: "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/supplementary-benefits"
          },
          {
            label: "Alberta Health Services: rehabilitation",
            url: "https://www.albertahealthservices.ca/rehab/page17783.aspx"
          },
          {
            label: "Saskatchewan: fully covered services",
            url: "https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/fully-covered-services"
          },
          {
            label: "Manitoba Health: coverage",
            url: "https://www.gov.mb.ca/health/mhsip/healthcoverage.html"
          },
          {
            label: "Quebec: musculoskeletal clinics",
            url: "https://www.quebec.ca/en/health/health-system-and-services/service-organization/musculoskeletal-clinic"
          },
          {
            label: "New Brunswick: Horizon physiotherapy",
            url: "https://horizonnb.ca/services/support-and-therapy/physiotherapy"
          },
          {
            label: "Nova Scotia Health: physiotherapy",
            url: "https://nshealth.ca/clinics-programs-and-services/physiotherapy"
          },
          {
            label: "Prince Edward Island: home care",
            url: "https://www.princeedwardisland.ca/en/information/health-pei/home-care-program"
          },
          {
            label: "Newfoundland and Labrador: hospital plan",
            url: "https://www.gov.nl.ca/hcs/mcp/hospitalplan/"
          },
          {
            label: "Yukon hospitals: rehabilitation",
            url: "https://yukonhospitals.ca/en/whitehorse-general-hospital/programs-and-services/medical-rehabilitation-services"
          },
          {
            label: "NWT health authority: physiotherapy",
            url: "https://www.nthssa.ca/en/services/rehabilitation-services/physiotherapy"
          },
          {
            label: "ICBC fee schedule (PDF)",
            url: "https://partners.icbc.com/assets/2wSkk2HQZJ9e3xvSXTSIhH/fee-schedule-health-care-providers.pdf"
          },
          {
            label: "MPI physiotherapy rates (PDF)",
            url: "https://apps.mpi.mb.ca/HealthCare/Physiotherapy/Physiotherapy%20-%20Rates.pdf"
          },
          {
            label: "SAAQ table of benefits (PDF)",
            url: "https://saaq.gouv.qc.ca/blob/saaq/documents/publications/death-benefits-table.pdf"
          },
          {
            label: "Alberta: Care-First",
            url: "https://www.alberta.ca/care-first-for-health-care-practitioners"
          },
          {
            label: "WorkSafeBC fee schedules",
            url: "https://www.worksafebc.com/resources/health-care-providers/guides/standard-and-post-surgical-physiotherapy-fee-schedules?lang=en"
          },
          {
            label: "WCB Alberta contract guide (PDF)",
            url: "https://www.wcb.ab.ca/assets/pdfs/providers/Physiotherapy_contract_reference_guide.pdf"
          },
          {
            label: "WSIB fee schedule",
            url: "https://www.wsib.ca/en/fee-schedule-physiotherapy"
          }
        ]
      },
      en: {
        title: "Is physiotherapy covered in Canada? Public, car insurance and work injury rates",
        seoTitle: "Is physiotherapy covered in Canada? 2026 guide by province",
        summary: "It depends on your province and on why you need it. Public plans mostly cover physiotherapy in hospitals and health authority clinics; private clinics are usually paid by you, a workplace benefit plan, a car insurer or a workers' compensation board.",
        description: "Public physiotherapy coverage by province and territory, plus published car insurance and workers' compensation fees, read on official pages on 25 December 2026.",
        seoDescription: "Public physiotherapy coverage by province, plus ICBC, MPI, SAAQ, WorkSafeBC, WCB and WSIB fees. Official sources.",
        faq: [
          {
            q: "Does MSP cover physiotherapy in British Columbia?",
            a: "Only for people with MSP supplementary benefits, generally with adjusted net income under $42,000. MSP pays $23 a visit for up to 10 visits a year, combined with some other therapies, and clinics may charge more."
          },
          {
            q: "Is physiotherapy free in Saskatchewan?",
            a: "The province lists it as fully covered in hospitals, special care homes, community agencies and private clinics under contract with the Health Authority."
          },
          {
            q: "Do I need a referral?",
            a: "It depends on the program. Some public services accept self-referral; Quebec's musculoskeletal clinics need a doctor or specialised nurse practitioner referral."
          }
        ],
        sections: [
          {
            heading: "Public coverage by province and territory",
            paragraphs: [
              "Ontario and Nunavut are not listed: we could not read a current official page for them."
            ],
            table: {
              columns: [
                "Province or territory",
                "What the public page says"
              ],
              rows: [
                [
                  "[British Columbia](https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/supplementary-benefits)",
                  "Supplementary benefit holders only: $23 a visit, 10 visits a year shared with other therapies"
                ],
                [
                  "[Alberta](https://www.albertahealthservices.ca/rehab/page17783.aspx)",
                  "Funded after a fracture, orthopaedic surgery or hip or knee replacement in the last 12 weeks; otherwise low-income programs"
                ],
                [
                  "[Saskatchewan](https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/fully-covered-services)",
                  "Fully covered in hospitals, special care homes, community agencies and contracted private clinics"
                ],
                [
                  "[Manitoba](https://www.gov.mb.ca/health/mhsip/healthcoverage.html)",
                  "Hospital physiotherapy insured, private practice not. [Hip and knee replacement program](https://professionals.wrha.mb.ca/community-resources/specialized-rehabilitation/private-physiotherapy/) for people without private insurance"
                ],
                [
                  "[Quebec](https://www.quebec.ca/en/health/health-system-and-services/service-organization/musculoskeletal-clinic)",
                  "Musculoskeletal clinics, rolling out in some regions: covered by RAMQ with a referral"
                ],
                [
                  "[New Brunswick](https://horizonnb.ca/services/support-and-therapy/physiotherapy)",
                  "Horizon network physiotherapy; cost not stated"
                ],
                [
                  "[Nova Scotia](https://nshealth.ca/clinics-programs-and-services/physiotherapy)",
                  "Health authority physiotherapy; cost not stated"
                ],
                [
                  "[Prince Edward Island](https://www.princeedwardisland.ca/en/information/health-pei/home-care-program)",
                  "Home care physiotherapy on assessed need; cost not stated"
                ],
                [
                  "[Newfoundland and Labrador](https://www.gov.nl.ca/hcs/mcp/hospitalplan/)",
                  "Insured hospital outpatient services include physiotherapy"
                ],
                [
                  "[Yukon](https://yukonhospitals.ca/en/whitehorse-general-hospital/programs-and-services/medical-rehabilitation-services)",
                  "Whitehorse hospital, with referral; you pay what Yukon Health Care does not cover"
                ],
                [
                  "[Northwest Territories](https://www.nthssa.ca/en/services/rehabilitation-services/physiotherapy)",
                  "Health authority physiotherapy, self-referral accepted; cost not stated"
                ]
              ]
            }
          },
          {
            heading: "Car accident claims",
            paragraphs: [
              "These are the insurer's published rates, not necessarily what a clinic charges."
            ],
            table: {
              columns: [
                "Insurer",
                "Published rate"
              ],
              rows: [
                [
                  "[ICBC, British Columbia](https://partners.icbc.com/assets/2wSkk2HQZJ9e3xvSXTSIhH/fee-schedule-health-care-providers.pdf)",
                  "$154 initial visit, $97 standard visit (from 27 September 2026)"
                ],
                [
                  "[MPI, Manitoba](https://apps.mpi.mb.ca/HealthCare/Physiotherapy/Physiotherapy%20-%20Rates.pdf)",
                  "$101 assessment, $85 follow-up (April 2026 to March 2027)"
                ],
                [
                  "[SAAQ, Quebec](https://saaq.gouv.qc.ca/blob/saaq/documents/publications/death-benefits-table.pdf)",
                  "Up to $65 per prescribed treatment in 2026, with [prior authorisation](https://saaq.gouv.qc.ca/en/extranet-sante/indemnisation-accidentes-route/professionnels-physiotherapie)"
                ],
                [
                  "[Alberta](https://www.alberta.ca/care-first-for-health-care-practitioners)",
                  "Care-First starts 1 January 2027: pre-approved care for up to 12 weeks if it starts within 12 weeks of the accident"
                ]
              ]
            }
          },
          {
            heading: "Work injuries",
            paragraphs: [],
            table: {
              columns: [
                "Board",
                "Published rate"
              ],
              rows: [
                [
                  "[WorkSafeBC](https://www.worksafebc.com/resources/health-care-providers/guides/standard-and-post-surgical-physiotherapy-fee-schedules?lang=en)",
                  "$196 assessment, $95 treatment visit (April 2026 to March 2027)"
                ],
                [
                  "[WCB Alberta](https://www.wcb.ab.ca/assets/pdfs/providers/Physiotherapy_contract_reference_guide.pdf)",
                  "$80 assessment, $50 phase 2 visit; usually up to 8 visits, 16 after fracture or surgery (2025 to 2027 contract)"
                ],
                [
                  "[WSIB, Ontario](https://www.wsib.ca/en/fee-schedule-physiotherapy)",
                  "$32.36 an initial or continuing visit, program of care fees separate (page updated January 2026)"
                ]
              ]
            }
          },
          {
            heading: "Before you book",
            paragraphs: [],
            bullets: [
              "ask the clinic for its fee and whether it bills your insurer directly;",
              "check your workplace benefit plan's yearly maximum and whether it wants a referral;",
              "after a car or work accident, open the claim first."
            ]
          },
          {
            heading: "For physiotherapists",
            paragraphs: [
              "We make EasyPhysio, a home exercise program app in English and French: see [what it does and costs in Canada](/en/home-exercise-software/canada)."
            ]
          }
        ],
        sources: [
          {
            label: "British Columbia: MSP supplementary benefits",
            url: "https://www2.gov.bc.ca/gov/content/health/health-drug-coverage/msp/bc-residents/benefits/services-covered-by-msp/supplementary-benefits"
          },
          {
            label: "Alberta Health Services: rehabilitation",
            url: "https://www.albertahealthservices.ca/rehab/page17783.aspx"
          },
          {
            label: "Saskatchewan: fully covered services",
            url: "https://www.saskatchewan.ca/residents/health/prescription-drug-plans-and-health-coverage/health-benefits-coverage/fully-covered-services"
          },
          {
            label: "Manitoba Health: coverage",
            url: "https://www.gov.mb.ca/health/mhsip/healthcoverage.html"
          },
          {
            label: "Quebec: musculoskeletal clinics",
            url: "https://www.quebec.ca/en/health/health-system-and-services/service-organization/musculoskeletal-clinic"
          },
          {
            label: "New Brunswick: Horizon physiotherapy",
            url: "https://horizonnb.ca/services/support-and-therapy/physiotherapy"
          },
          {
            label: "Nova Scotia Health: physiotherapy",
            url: "https://nshealth.ca/clinics-programs-and-services/physiotherapy"
          },
          {
            label: "Prince Edward Island: home care",
            url: "https://www.princeedwardisland.ca/en/information/health-pei/home-care-program"
          },
          {
            label: "Newfoundland and Labrador: hospital plan",
            url: "https://www.gov.nl.ca/hcs/mcp/hospitalplan/"
          },
          {
            label: "Yukon hospitals: rehabilitation",
            url: "https://yukonhospitals.ca/en/whitehorse-general-hospital/programs-and-services/medical-rehabilitation-services"
          },
          {
            label: "NWT health authority: physiotherapy",
            url: "https://www.nthssa.ca/en/services/rehabilitation-services/physiotherapy"
          },
          {
            label: "ICBC fee schedule (PDF)",
            url: "https://partners.icbc.com/assets/2wSkk2HQZJ9e3xvSXTSIhH/fee-schedule-health-care-providers.pdf"
          },
          {
            label: "MPI physiotherapy rates (PDF)",
            url: "https://apps.mpi.mb.ca/HealthCare/Physiotherapy/Physiotherapy%20-%20Rates.pdf"
          },
          {
            label: "SAAQ table of benefits (PDF)",
            url: "https://saaq.gouv.qc.ca/blob/saaq/documents/publications/death-benefits-table.pdf"
          },
          {
            label: "Alberta: Care-First",
            url: "https://www.alberta.ca/care-first-for-health-care-practitioners"
          },
          {
            label: "WorkSafeBC fee schedules",
            url: "https://www.worksafebc.com/resources/health-care-providers/guides/standard-and-post-surgical-physiotherapy-fee-schedules?lang=en"
          },
          {
            label: "WCB Alberta contract guide (PDF)",
            url: "https://www.wcb.ab.ca/assets/pdfs/providers/Physiotherapy_contract_reference_guide.pdf"
          },
          {
            label: "WSIB fee schedule",
            url: "https://www.wsib.ca/en/fee-schedule-physiotherapy"
          }
        ]
      }
    }
  },
];
