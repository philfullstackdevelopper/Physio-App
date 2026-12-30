// Guides sur les pays anglophones (2026-12-25) : remboursements et tarifs
// publics, et « combien de kinés par pays ». Chaque chiffre vient d'une page
// officielle lue le 25/12/2026 (liens en bas de page). Rien qui n'ait pas été lu :
// DVA, NDIS et le Canada par province manquent exprès (pages non consultables).
import type { Guide } from "./guides.ts";


const MBS = "https://www9.health.gov.au/mbs/search.cfm?q=10960";
const MBS_PLAN = "https://mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/35bc9280594efa33ca258c9200126149/$FILE/PDF%20Version%20-%20Upcoming%20changes%20to%20chronic%20disease%20management%20framework%20-%20Allied%20Health%20Providers.pdf";
const MBS_REF = "https://www.mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/35bc9280594efa33ca258c9200126149/$FILE/PDF%20Version%20-%20Upcoming%20Changes%20to%20Chronic%20Disease%20Management%20Framework%20%E2%80%93%20Referral%20Arrangements%20for%20Allied%20Health%20Services.PDF";


const IN_SPDI = "https://www.wipo.int/edocs/lexdocs/laws/en/in/in098en.pdf";
const IN_DPDP = "https://indiacode.gov.in/server/api/core/bitstreams/52f9ecbb-b927-4ba6-ae6f-ca2fac50d4df/content";

const IN_PIB = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2346613";
const IN_PORTAL = "https://swasthyasangam.ncahp.gov.in/ncahp/ApplicationInstructions";
const IN_ACT = "https://cdnbbsr.s3waas.gov.in/s3feecee9f1643651799ede2740927317a/uploads/2025/07/202507151122014282.pdf";

const V_PHYSITRACK = "https://www.physitrack.com/security";
const V_PHYSITRACK_BAA = "https://www.physitrack.com/legal/sign-a-business-associate-agreement-baa";
const V_SIMPLESET = "https://www.simpleset.net/priv/priv.html";
const V_SIMPLESET_TOS = "https://www.simpleset.net/tos/tos.html";
const V_JANE = "https://jane.app/security-and-trust";
const V_CLINIKO = "https://cliniko.com/security/";
const V_MEDBRIDGE = "https://www.medbridge.com/privacy";
const V_MEDBRIDGE_TOS = "https://www.medbridge.com/terms";
const V_REHABGURU = "https://rehabguru.com/trust/security";
const V_PHYDEO = "https://phydeo.com/confidentialite/";
const CAI = "https://www.cai.gouv.qc.ca/protection-renseignements-personnels/information-entreprises-privees/utilisation-communication-renseignements-personnels";
const AB_PIA = "https://oipc.ab.ca/privacy-impact-assessments/";
const BC_OIPC = "https://www.oipc.bc.ca/for-private-organizations/";

export const OVERSEAS_GUIDES: Guide[] = [
  {
    slug: "nombre-physiotherapeutes-dans-le-monde",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Nombre de kinés par pays : les chiffres officiels",
        seoTitle:
          "Nombre de kinés par pays : les chiffres officiels 2026",
        summary:
          "La France compte 111 384 kinés en activité (1er janvier 2026), le Royaume-Uni 80 224 inscrits (2 décembre 2026), l'Australie 51 155 (30 septembre 2026) et l'Irlande 8 157 (31 août 2026). Ces comptages ne mesurent pas exactement la même chose.",
        description:
          "Registres et administrations pour la France, le Royaume-Uni, l'Australie, l'Irlande, Singapour et les États-Unis, avec année, source et densité.",
        seoDescription:
          "Nombre de kinés par pays selon les registres et administrations : France, Royaume-Uni, Australie, Irlande, Singapour, États-Unis, avec année et densité.",
        faq: [
          {
            q: "Dans lequel de ces pays y a-t-il le plus de kinés par habitant ?",
            a: "Parmi les quatre pays calculés, la France, avec environ 161 pour 100 000. Nous n'avons pas calculé l'Australie ni Singapour ; dans le tableau de World Physiotherapy, c'est l'Australie qui arrive en tête.",
          },
          {
            q: "Pourquoi le chiffre des États-Unis est-il d'une autre nature ?",
            a: "Le Bureau of Labor Statistics compte des emplois, pas des personnes autorisées à exercer. Une personne avec deux emplois peut compter deux fois.",
          },
          {
            q: "Kinésithérapeute et physiothérapeute, est-ce le même métier ?",
            a: "Oui. « Physiotherapist » au Royaume-Uni et « physical therapist » aux États-Unis désignent la même profession. Les titres et les études changent selon le pays : voyez [physiothérapie ou kiné, la différence](/guides/physiotherapie-ou-kine-difference).",
          },
          {
            q: "Où sont l'Inde et le Canada ?",
            a: "Nous n'avons pas lu de total de registre national assez sûr pour eux, donc aucun chiffre récent n'est donné. Le Canada figure seulement dans le tableau de World Physiotherapy.",
          },
        ],
        sections: [
          {
            heading: "Combien de kinés par pays ?",
            paragraphs: [
              "« Inscrit », « en activité » et « emploi » sont trois comptages différents.",
              "La DREES arrondit le chiffre français à 111 400 dans sa publication. En Australie, une fois les non-exerçants retirés, il reste 49 244 inscrits.",
            ],
            table: {
              columns: ["Pays", "Chiffre", "Ce qui est compté", "Date", "Source"],
              rows: [
                ["France", "111 384", "kinés en activité", "1er janvier 2026", "DREES"],
                ["Royaume-Uni", "80 224", "inscrits au registre HCPC", "2 décembre 2026", "HCPC"],
                ["Australie", "51 155", "inscrits, dont 1 911 non-exerçants", "30 septembre 2026", "Ahpra"],
                ["Irlande", "8 157", "inscrits au registre CORU", "31 août 2026", "CORU"],
                ["Singapour", "2 792", "2 524 en exercice, 268 hors exercice", "2024", "Ministère de la Santé"],
                ["États-Unis", "283 700", "emplois de kiné, pas des personnes", "2025", "BLS"],
              ],
            },
          },
          {
            heading: "Densité : kinés pour 100 000 habitants",
            paragraphs: [
              "Notre calcul : chiffre divisé par la population, multiplié par 100 000. Nous ne le faisons que lorsque les deux nombres ont été lus sur une page officielle. Les dates ne coïncident pas toujours : ce sont des ordres de grandeur.",
              "Nous n'avons calculé la densité ni pour l'Australie ni pour Singapour : nous n'avons pas pu lire de chiffre officiel de population.",
            ],
            table: {
              columns: ["Pays", "Calcul", "Pour 100 000", "Source de la population"],
              rows: [
                ["France", "111 384 ÷ 69 082 000", "161,2", "INSEE, 1er janvier 2026, provisoire"],
                ["Irlande", "8 157 ÷ 5 525 600", "147,6", "CSO, avril 2026"],
                ["Royaume-Uni", "80 224 ÷ 69 564 000", "115,3", "ONS, mi-2026"],
                ["États-Unis (emplois)", "283 700 ÷ 343 260 000", "82,6", "FRED, novembre 2026"],
              ],
            },
          },
          {
            heading: "La densité selon World Physiotherapy",
            paragraphs: [
              "World Physiotherapy, la fédération mondiale, publie ses propres chiffres pour 10 000 habitants. Les pages lues ne donnent pas l'année des données.",
              "Ces effectifs sont inférieurs aux registres récents pour plusieurs pays, ce qui laisse penser à des données plus anciennes. Ne mélangez pas les deux tableaux dans une même comparaison.",
            ],
            table: {
              columns: ["Pays", "Pour 10 000 habitants", "Kinés en exercice"],
              rows: [
                ["Australie", "16,51", "44 895"],
                ["France", "15,52", "106 426"],
                ["Nouvelle-Zélande", "14,78", "7 816"],
                ["Irlande", "10,36", "5 590"],
                ["Royaume-Uni", "10,31", "71 378"],
                ["Canada", "7,06", "29 153 (estimation)"],
                ["Singapour", "4,34", "2 618"],
              ],
            },
          },
          {
            heading: "Les kinés en Australie, État par État",
            paragraphs: [
              "Chiffres de l'Ahpra au 30 septembre 2026, selon le lieu d'exercice principal, toutes inscriptions comprises.",
            ],
            table: {
              columns: ["État ou territoire", "Inscrits"],
              rows: [
                ["Nouvelle-Galles du Sud", "14 155"],
                ["Victoria", "12 433"],
                ["Queensland", "9 757"],
                ["Australie-Occidentale", "5 921"],
                ["Australie-Méridionale", "3 938"],
                ["Territoire de la capitale", "1 032"],
                ["Tasmanie", "800"],
                ["Territoire du Nord", "314"],
                ["Sans lieu d'exercice principal", "2 805"],
              ],
            },
          },
          {
            heading: "Comment citer un chiffre",
            paragraphs: [
              "Pour vérifier une personne et non un total, voyez [comment vérifier l'inscription d'un kiné au Royaume-Uni et en Irlande](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande). Le coût de l'inscription est détaillé dans [les cotisations au Royaume-Uni](/guides/cotisations-physiotherapeute-royaume-uni) et [les frais du CORU en Irlande](/guides/frais-coru-physiotherapeute-irlande). Pour les remboursements, lisez [la kinésithérapie avec Medicare en Australie](/guides/remboursement-kine-australie-medicare). Si vous suivez les exercices à domicile de vos patients, [la démo](/demo) montre EasyPhysio, que nous éditons. Pour la France, département par département, voyez [nos chiffres sur les kinésithérapeutes](/chiffres-kinesitherapeutes).",
              "Recopiez cette phrase et complétez-la, pour que votre lecteur puisse vérifier.",
            ],
            bullets: [
              "« Au [date], [pays] comptait [chiffre] kinés [inscrits / en activité / en emploi], selon [organisme]. »",
              "Exemple : « Au 31 août 2026, l'Irlande comptait 8 157 kinés inscrits, selon le CORU. »",
            ],
          },
        ],
        sources: [
          {
            label: "DREES : démographie des professionnels de santé au 1er janvier 2026, publication donnant 111 400 (lu le 26/12/2026)",
            url: "https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260702-demographie-des-professionnels-de-sante-au-1er-janvier-2026",
          },
          {
            label: "DREES : jeu de données avec le chiffre exact (lu le 25/12/2026)",
            url: "https://data.drees.solidarites-sante.gouv.fr/explore/dataset/la-demographie-des-professionnels-de-sante-depuis-2012/",
          },
          {
            label: "INSEE : population au 1er janvier 2026 (lu le 26/12/2026)",
            url: "https://www.insee.fr/fr/statistiques/8719824",
          },
          {
            label: "HCPC : register summary, en anglais (lu le 26/12/2026)",
            url: "https://www.hcpc-uk.org/data/the-register/register-summary/",
          },
          {
            label: "ONS : estimations de population, en anglais (lu le 26/12/2026)",
            url: "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates",
          },
          {
            label: "CORU : State of the Register 2026, PDF en anglais (lu le 26/12/2026)",
            url: "https://www.coru.ie/media/zopn5ztw/coru-state-of-the-register-report-2026.pdf",
          },
          {
            label: "CSO : estimations de population d'avril 2026, en anglais (lu le 26/12/2026)",
            url: "https://www.cso.ie/en/releasesandpublications/ep/p-pme/populationandmigrationestimatesapril2026/",
          },
          {
            label: "Physiotherapy Board of Australia : données d'inscription, en anglais (lu le 26/12/2026)",
            url: "https://www.physiotherapyboard.gov.au/About/Statistics.aspx",
          },
          {
            label: "data.gov.sg : nombre de physiothérapeutes à Singapour, en anglais (lu le 26/12/2026)",
            url: "https://data.gov.sg/datasets/d_873e95590cfd9d0b3f8a6c6db6a5bc38/view",
          },
          {
            label: "US Bureau of Labor Statistics : physical therapists, en anglais (lu le 26/12/2026)",
            url: "https://www.bls.gov/ooh/healthcare/physical-therapists.htm",
          },
          {
            label: "Federal Reserve Bank of St. Louis : population des États-Unis, en anglais (lu le 26/12/2026)",
            url: "https://fred.stlouisfed.org/series/POPTHM",
          },
          {
            label: "World Physiotherapy : Australie (lu le 26/12/2026)",
            url: "https://world.physio/membership/australia",
          },
          {
            label: "World Physiotherapy : France (lu le 26/12/2026)",
            url: "https://world.physio/membership/france",
          },
          {
            label: "World Physiotherapy : Nouvelle-Zélande (lu le 26/12/2026)",
            url: "https://world.physio/membership/new-zealand",
          },
          {
            label: "World Physiotherapy : Irlande (lu le 26/12/2026)",
            url: "https://world.physio/membership/ireland",
          },
          {
            label: "World Physiotherapy : Royaume-Uni (lu le 26/12/2026)",
            url: "https://world.physio/membership/united-kingdom",
          },
          {
            label: "World Physiotherapy : Canada (lu le 26/12/2026)",
            url: "https://world.physio/membership/canada",
          },
          {
            label: "World Physiotherapy : Singapour (lu le 26/12/2026)",
            url: "https://world.physio/membership/singapore",
          },
        ],
      },
      en: {
        title:
          "Number of physiotherapists by country: official figures",
        seoTitle:
          "Number of physiotherapists by country: official figures",
        summary:
          "France has 111,384 physiotherapists in activity (1 January 2026), the UK 80,224 on its register (2 December 2026), Australia 51,155 (30 September 2026) and Ireland 8,157 (31 August 2026). These counts do not measure exactly the same thing.",
        faq: [
          {
            q: "Which of these countries has the most physiotherapists per person?",
            a: "Of the four countries we computed, France, with about 161 per 100,000. We did not compute Australia or Singapore; in World Physiotherapy's table, Australia comes first.",
          },
          {
            q: "Why is the US figure so different in nature?",
            a: "The Bureau of Labor Statistics counts jobs from employment data, not licensed people. One person with two jobs may count twice.",
          },
          {
            q: "Is a physiotherapist the same as a physical therapist?",
            a: "Yes, they are two names for the same profession. In France the title is masseur-kinésithérapeute. See [kiné or physiotherapist, the difference](/guides/physiotherapie-ou-kine-difference).",
          },
          {
            q: "Where can I find India or Canada?",
            a: "We have not read a national register total we could stand behind for India or Canada, so no recent figure is listed. Canada appears only in the World Physiotherapy table.",
          },
        ],
        description:
          "Registers and government counts for France, the UK, Australia, Ireland, Singapore and the US, with year, source and physiotherapists per 100,000 people.",
        seoDescription:
          "Number of physiotherapists by country from registers and government data: France, UK, Australia, Ireland, Singapore, US, with year, source and density.",
        sections: [
          {
            heading: "Number of physiotherapists by country",
            paragraphs: [
              "\"Registered\", \"in activity\" and \"jobs\" are three different counts.",
              "DREES rounds the French figure to 111,400 in its release. In Australia, taking out the non-practising registrants leaves 49,244.",
            ],
            table: {
              columns: ["Country", "Figure", "What is counted", "Date", "Source"],
              rows: [
                ["France", "111,384", "physiotherapists in activity", "1 January 2026", "DREES"],
                ["United Kingdom", "80,224", "on the HCPC register", "2 December 2026", "HCPC"],
                ["Australia", "51,155", "registered, including 1,911 non-practising", "30 September 2026", "Ahpra"],
                ["Ireland", "8,157", "on the CORU register", "31 August 2026", "CORU"],
                ["Singapore", "2,792", "2,524 in practice, 268 not", "2024", "Ministry of Health"],
                ["United States", "283,700", "physical therapist jobs, not people", "2025", "BLS"],
              ],
            },
          },
          {
            heading: "Physiotherapists per 100,000 people",
            paragraphs: [
              "Our calculation: figure divided by population, times 100,000. We compute it only where we read both numbers on an official page. The dates do not always match, so read these as approximations.",
              "We did not compute Australia or Singapore: we could not read an official population figure.",
            ],
            table: {
              columns: ["Country", "Calculation", "Per 100,000", "Population source"],
              rows: [
                ["France", "111,384 ÷ 69,082,000", "161.2", "INSEE, 1 January 2026, provisional"],
                ["Ireland", "8,157 ÷ 5,525,600", "147.6", "CSO, April 2026"],
                ["United Kingdom", "80,224 ÷ 69,564,000", "115.3", "ONS, mid-2026"],
                ["United States (jobs)", "283,700 ÷ 343,260,000", "82.6", "FRED, November 2026"],
              ],
            },
          },
          {
            heading: "Density according to World Physiotherapy",
            paragraphs: [
              "World Physiotherapy, the international federation, publishes its own figures per 10,000 people. The pages we read give no reference year.",
              "These counts are lower than the recent registers for several countries, which suggests older data. Do not mix the two tables in one comparison.",
            ],
            table: {
              columns: ["Country", "Per 10,000", "Practising physiotherapists"],
              rows: [
                ["Australia", "16.51", "44,895"],
                ["France", "15.52", "106,426"],
                ["New Zealand", "14.78", "7,816"],
                ["Ireland", "10.36", "5,590"],
                ["United Kingdom", "10.31", "71,378"],
                ["Canada", "7.06", "29,153 (estimate)"],
                ["Singapore", "4.34", "2,618"],
              ],
            },
          },
          {
            heading: "Australian physiotherapists by state",
            paragraphs: [
              "Ahpra's figures for 30 September 2026, by principal place of practice, include all registration types.",
            ],
            table: {
              columns: ["State or territory", "Registrants"],
              rows: [
                ["New South Wales", "14,155"],
                ["Victoria", "12,433"],
                ["Queensland", "9,757"],
                ["Western Australia", "5,921"],
                ["South Australia", "3,938"],
                ["ACT", "1,032"],
                ["Tasmania", "800"],
                ["Northern Territory", "314"],
                ["No principal place of practice", "2,805"],
              ],
            },
          },
          {
            heading: "How to quote a figure",
            paragraphs: [
              "To check one person, not a total, see [how to check a physiotherapist's registration in the UK and Ireland](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande). Costs of staying registered are covered in [UK physiotherapist fees](/guides/cotisations-physiotherapeute-royaume-uni) and [CORU fees in Ireland](/guides/frais-coru-physiotherapeute-irlande). For funding, see [Medicare physiotherapy rebates in Australia](/guides/remboursement-kine-australie-medicare). If you follow patients' home exercises, [the demo](/demo) shows EasyPhysio, which we make. For France, area by area, see [our figures on French physiotherapists](/chiffres-kinesitherapeutes).",
              "Copy this sentence and fill it in, so your reader can check it.",
            ],
            bullets: [
              "\"In [date], [country] counted [figure] physiotherapists [registered / in activity / in jobs], according to [organisation].\"",
              "Example: \"On 31 August 2026, Ireland counted 8,157 registered physiotherapists, according to CORU.\"",
            ],
          },
        ],
        sources: [
          {
            label: "DREES: health professionals in France on 1 January 2026, release giving 111,400 (read 26/12/2026)",
            url: "https://drees.solidarites-sante.gouv.fr/communique-de-presse-jeux-de-donnees/jeux-de-donnees/260702-demographie-des-professionnels-de-sante-au-1er-janvier-2026",
          },
          {
            label: "DREES: dataset with the exact figure (read 25/12/2026)",
            url: "https://data.drees.solidarites-sante.gouv.fr/explore/dataset/la-demographie-des-professionnels-de-sante-depuis-2012/",
          },
          {
            label: "INSEE: population at 1 January 2026 (read 26/12/2026)",
            url: "https://www.insee.fr/fr/statistiques/8719824",
          },
          {
            label: "HCPC: register summary (read 26/12/2026)",
            url: "https://www.hcpc-uk.org/data/the-register/register-summary/",
          },
          {
            label: "ONS: population estimates (read 26/12/2026)",
            url: "https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationestimates",
          },
          {
            label: "CORU: State of the Register 2026, PDF (read 26/12/2026)",
            url: "https://www.coru.ie/media/zopn5ztw/coru-state-of-the-register-report-2026.pdf",
          },
          {
            label: "CSO: population estimates, April 2026 (read 26/12/2026)",
            url: "https://www.cso.ie/en/releasesandpublications/ep/p-pme/populationandmigrationestimatesapril2026/",
          },
          {
            label: "Physiotherapy Board of Australia: registrant data (read 26/12/2026)",
            url: "https://www.physiotherapyboard.gov.au/About/Statistics.aspx",
          },
          {
            label: "Singapore data.gov.sg: physiotherapists (read 26/12/2026)",
            url: "https://data.gov.sg/datasets/d_873e95590cfd9d0b3f8a6c6db6a5bc38/view",
          },
          {
            label: "US Bureau of Labor Statistics: physical therapists (read 26/12/2026)",
            url: "https://www.bls.gov/ooh/healthcare/physical-therapists.htm",
          },
          {
            label: "Federal Reserve Bank of St. Louis: US population (read 26/12/2026)",
            url: "https://fred.stlouisfed.org/series/POPTHM",
          },
          {
            label: "World Physiotherapy: Australia (read 26/12/2026)",
            url: "https://world.physio/membership/australia",
          },
          {
            label: "World Physiotherapy: France (read 26/12/2026)",
            url: "https://world.physio/membership/france",
          },
          {
            label: "World Physiotherapy: New Zealand (read 26/12/2026)",
            url: "https://world.physio/membership/new-zealand",
          },
          {
            label: "World Physiotherapy: Ireland (read 26/12/2026)",
            url: "https://world.physio/membership/ireland",
          },
          {
            label: "World Physiotherapy: United Kingdom (read 26/12/2026)",
            url: "https://world.physio/membership/united-kingdom",
          },
          {
            label: "World Physiotherapy: Canada (read 26/12/2026)",
            url: "https://world.physio/membership/canada",
          },
          {
            label: "World Physiotherapy: Singapore (read 26/12/2026)",
            url: "https://world.physio/membership/singapore",
          },
        ],
      },
    },
  },
  {
    slug: "remboursement-kine-australie-medicare",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Kiné en Australie : ce que Medicare rembourse en 2026 (item 10960)",
        seoTitle: "Medicare et kiné en Australie : item 10960 en 2026",
        summary: "En Australie, l'item 10960 de Medicare a un tarif de 74,55 AUD, remboursé 63,40 AUD, pour une séance d'au moins 20 minutes, avec un maximum de 5 par année civile dans le cadre d'un plan pour maladie chronique.",
        description: "Item Medicare 10960 pour la physiothérapie : tarif et remboursement au 1er juillet 2026, conditions, plan du médecin et lettre d'adressage.",
        seoDescription:
          "Medicare et kiné en Australie, item 10960 : tarif 74,55 AUD, remboursement 63,40 AUD, 5 séances par an avec un plan du médecin. Conditions et reste à payer.",
        faq: [
          { q: "Combien Medicare rembourse-t-il une séance de kiné en 2026 ?", a: "63,40 A$ pour l'item 10960, soit 85 % du tarif de référence de 74,55 A$, à jour au 1er juillet 2026." },
          { q: "Combien de séances sont remboursées par an ?", a: "Jusqu'à 5 actes par année civile, comptés avec les autres actes paramédicaux du groupe." },
          { q: "Faut-il une lettre d'un médecin ?", a: "Oui. Il faut une lettre d'adressage, et la kinésithérapie doit être recommandée dans votre plan." },
          { q: "Mon ancien Team Care Arrangement est-il encore valable ?", a: "Oui, jusqu'au 30 juin 2027. Ensuite, il faut un GP chronic condition management plan." },
          { q: "Que se passe-t-il après la cinquième séance ?", a: "Medicare ne verse plus rien à ce titre jusqu'au 1er janvier. Vous payez le prix entier du cabinet." },
        ],
        sections: [
          {
            heading: "Ce que Medicare rend, et ce qui reste à payer",
            paragraphs: ["Le tarif de référence de l'item 10960 est de 74,55 A$ depuis le 1er juillet 2026. Medicare en verse 85 %, soit 63,40 A$, quel que soit le prix du cabinet. Le reste est à votre charge. Les prix ci-dessous sont des exemples, pour montrer le calcul :"],
            table: {
              columns: ["Si le cabinet demande", "Medicare verse", "Vous payez par séance", "Vous payez pour 5 séances"],
              rows: [
                ["63,40 A$ (bulk billing)", "63,40 A$", "0 A$", "0 A$"],
                ["80 A$", "63,40 A$", "16,60 A$", "83 A$"],
                ["100 A$", "63,40 A$", "36,60 A$", "183 A$"],
                ["120 A$", "63,40 A$", "56,60 A$", "283 A$"],
              ],
            },
          },
          {
            heading: "Cinq séances par an, partagées avec d'autres professions",
            paragraphs: [
              "La limite est de 5 actes par année civile, soit 317 A$ au total. Ils sont comptés avec les autres actes paramédicaux du groupe et avec les items de téléconsultation 93000 et 93013. Deux rendez-vous chez un podologue dans le même plan en laissent trois pour le kiné.",
              "Le compteur repart le 1er janvier. Avant de réserver, demandez au cabinet combien il vous en reste.",
            ],
          },
          {
            heading: "Qui y a droit",
            paragraphs: ["Ce n'est pas un remboursement pour toute séance de kiné. Il faut remplir toutes ces conditions :"],
            bullets: [
              "avoir une maladie chronique et des besoins de soins complexes, suivis par un médecin dans un plan de soins ;",
              "que la kinésithérapie soit recommandée dans ce plan ;",
              "avoir une lettre d'adressage ;",
              "que la séance dure au moins 20 minutes.",
            ],
          },
          {
            heading: "Le plan et l'adressage : quelles dates comptent",
            paragraphs: [
              "Depuis juillet 2025, on passe en général par un « GP chronic condition management plan ». Il doit avoir été établi ou revu dans les 18 derniers mois. Les anciens GP Management Plans et Team Care Arrangements restent valables jusqu'au 30 juin 2027.",
              "La lettre d'adressage a son propre délai : 18 mois à partir du premier acte, sauf si le médecin écrit autre chose. Une lettre peut être encore valable alors que le plan ne l'est plus : vérifiez les deux.",
            ],
          },
          {
            heading: "Quatre questions à poser avant de réserver",
            bullets: [
              "Pratiquez-vous le « bulk billing » pour l'item 10960, ou y a-t-il un reste à payer ? Combien ?",
              "Combien de mes cinq actes me reste-t-il cette année ?",
              "Mon plan est-il assez récent, et avez-vous la lettre d'adressage ?",
              "La séance durera-t-elle au moins 20 minutes ?",
            ],
            paragraphs: ["Un appel suffit, et il évite une facture inattendue."],
          },
          {
            heading: "Pour les kinés : une application d'exercices compte-t-elle ?",
            paragraphs: ["L'item 10960 paie une séance. Ne dites pas à un patient qu'une application d'exercices, ou le temps que vous y passez, peut être facturé à ce titre. EasyPhysio, que nous éditons, est séparé de Medicare : voyez [notre page pour les kinés d'Australie](/home-exercise-software/australia) et [où stocker les données des patients](/guides/donnees-patients-hors-australie).", "Avant de confier des données de patients à un logiciel étranger, lisez [ce que demande l'APP 8](/guides/donnees-patients-hors-australie)."],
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
        seoTitle:
          "Medicare physiotherapy rebate 2026: item 10960 explained",
        summary: "MBS item 10960 has a schedule fee of A$74.55 and a benefit of A$63.40 (85%) for a physiotherapy attendance of at least 20 minutes, up to 5 services per calendar year under a chronic condition management plan.",
        faq: [
          { q: "How much is the Medicare rebate for physio in 2026?", a: "A$63.40 for item 10960, which is 85% of the schedule fee of A$74.55, updated 1 July 2026." },
          { q: "How many physio sessions can I claim on Medicare?", a: "Up to 5 services per calendar year, counted together with the other allied health items in the group." },
          { q: "Do I need a referral?", a: "Yes. You need a referral letter, and physiotherapy must be recommended in your plan." },
          { q: "Is my old Team Care Arrangement still valid?", a: "Yes, until 30 June 2027. After that you need a GP chronic condition management plan." },
          { q: "What happens after the fifth visit?", a: "Medicare pays nothing more under this item until 1 January. You pay the clinic's full fee." },
        ],
        description: "Medicare item 10960 for physiotherapy: the fee and rebate from 1 July 2026, who is eligible, the GP plan and the referral letter.",
        seoDescription:
          "Medicare physiotherapy rebate 2026, item 10960: fee A$74.55, rebate A$63.40, 5 services a year with a GP plan. Who can claim it, and what you still pay.",
        sections: [
          {
            heading: "What you get back, and what you still pay",
            paragraphs: ["The schedule fee for item 10960 is A$74.55 from 1 July 2026. Medicare pays 85% of it, A$63.40, whatever the clinic charges. The rest is the gap. The fees below are examples, to show the sum:"],
            table: {
              columns: ["If the clinic charges", "Medicare pays", "You pay per visit", "You pay for 5 visits"],
              rows: [
                ["A$63.40 (bulk billed)", "A$63.40", "A$0", "A$0"],
                ["A$80", "A$63.40", "A$16.60", "A$83"],
                ["A$100", "A$63.40", "A$36.60", "A$183"],
                ["A$120", "A$63.40", "A$56.60", "A$283"],
              ],
            },
          },
          {
            heading: "Five visits a year, shared with other professions",
            paragraphs: [
              "The limit is 5 services per calendar year, so A$317 in total. They are counted together with the other allied health items in the group and with telehealth items 93000 and 93013. Two visits to a podiatrist under the same plan leave three for physiotherapy.",
              "The count starts again on 1 January. Before you book, ask the clinic how many you have left.",
            ],
          },
          {
            heading: "Who can claim",
            paragraphs: ["This isn't a rebate for every physio visit. All of these must be true:"],
            bullets: [
              "you have a chronic condition and complex care needs, managed by a medical practitioner under a care plan;",
              "physiotherapy is recommended in that plan;",
              "you have a referral letter;",
              "the visit lasts at least 20 minutes.",
            ],
          },
          {
            heading: "The plan and the referral: which dates count",
            paragraphs: [
              "Since July 2025 the usual route is a GP chronic condition management plan. It must have been prepared or reviewed in the last 18 months. Older GP Management Plans and Team Care Arrangements keep working until 30 June 2027.",
              "The referral letter has its own clock: 18 months from the first service, unless the referrer writes something else. A letter can still be valid when the plan is not, so check both.",
            ],
          },
          {
            heading: "Four questions to ask before you book",
            bullets: [
              "Do you bulk bill item 10960, or is there a gap? How much?",
              "How many of my five services are left this year?",
              "Is my plan recent enough, and do you have the referral letter?",
              "Will the visit last at least 20 minutes?",
            ],
            paragraphs: ["The answers fit in one phone call, and they spare you a bill you didn't expect."],
          },
          {
            heading: "For physios: does a home exercise app count?",
            paragraphs: ["Item 10960 pays for an attendance. Don't tell a patient that a home exercise app, or the time you spend on it, can be claimed under it. EasyPhysio, which we make, is separate from Medicare: see [home exercise software for Australian physios](/home-exercise-software/australia) and [where patient data may be stored](/guides/donnees-patients-hors-australie).", "Before you give patient data to software hosted abroad, read [what APP 8 asks of Australian physios](/guides/donnees-patients-hors-australie)."],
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
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Tarifs ACC kiné : ce que l'ACC paie en Nouvelle-Zélande",
        seoTitle:
          "Tarifs ACC kiné en Nouvelle-Zélande 2026-27 : les montants",
        summary:
          "Avec le contrat Allied Health Services, l'ACC paie 65,97 NZD la première consultation de kinésithérapie et 49,47 NZD la consultation de suivi, hors GST (la TVA locale). Sans ce contrat, le règlement prévoit 27,42 NZD par consultation, hors GST. Le cabinet peut aussi demander une participation au patient.",
        description:
          "Les deux barèmes de l'ACC pour la kinésithérapie, ce que le cabinet peut demander au patient et un exemple chiffré sur six séances.",
        seoDescription:
          "Tarifs ACC kiné en Nouvelle-Zélande : montants avec et sans contrat, ce que le cabinet peut facturer au patient et un exemple chiffré sur six séances.",
        faq: [
          {
            q: "Faut-il une ordonnance du médecin pour voir un kiné avec l'ACC ?",
            a: "Le contrat prévoit l'auto-orientation : le patient peut appeler le kiné ou se présenter. L'envoi par un médecin, un autre soignant ou l'ACC compte aussi.",
          },
          {
            q: "Sous quel délai les soins doivent-ils commencer ?",
            a: "Avec le contrat, dans les cinq jours ouvrés après l'acceptation de l'envoi, sauf circonstances exceptionnelles.",
          },
          {
            q: "L'ACC paie-t-elle la kinésithérapie à distance ?",
            a: "Le contrat contient les codes à distance PT1T et PT2T, au même prix que les consultations au cabinet.",
          },
          {
            q: "Ces montants comprennent-ils la GST ?",
            a: "Pas les prix du contrat. Le document du règlement donne les deux, par exemple 27,42 NZD hors GST et 31,53 NZD avec.",
          },
          {
            q: "Qui envoie la facture à l'ACC ?",
            a: "Le prestataire facture l'ACC directement. Le patient ne paie que sa participation et les frais annoncés à l'avance.",
          },
        ],
        sections: [
          {
            heading: "Tarifs ACC kiné avec le contrat",
            paragraphs: [
              "L'ACC est l'assurance publique néo-zélandaise des accidents. Les montants ci-dessous sont hors GST. Ils viennent de l'annexe de service Allied Health Services datée du 1er novembre 2026. Le prestataire facture directement l'ACC.",
              "L'annexe interdit de cumuler ces codes de consultation entre eux. PT01, PT02, PT1T et PT2T ne servent pas pour Health NZ, le service public de santé, qui a ses propres codes.",
              "Elle liste aussi du matériel : location de béquilles jusqu'à 24,11 NZD (PTE1, une paire par dossier), botte de marche (PTE2) ou genouillère (PTE3) au coût réel et raisonnable, jusqu'à 120,49 NZD.",
            ],
            table: {
              columns: ["Code", "Acte", "NZD hors GST"],
              rows: [
                ["PT01", "Première consultation", "65,97"],
                ["PT02", "Consultation de suivi", "49,47"],
                ["PT1T", "Première consultation à distance", "65,97"],
                ["PT2T", "Suivi à distance", "49,47"],
                ["PT21", "Première consultation hors cabinet", "46,61"],
                ["PT22", "Suivi hors cabinet", "31,07"],
                ["PTCG", "Suivi en groupe après chirurgie programmée, par participant", "31,07"],
              ],
            },
          },
          {
            heading: "Tarifs ACC sans le contrat",
            paragraphs: [
              "Un kiné hors contrat est payé selon les Cost of Treatment Regulations. Le document ACC1523, applicable depuis le 1er juin 2024, donne ces montants pour la kinésithérapie.",
              "Le kiné peut choisir le tarif horaire à la place du forfait. Il s'agit alors du plus bas entre 68,99 NZD et son tarif horaire habituel, avec au plus 60 minutes payées par heure d'horloge. Nous n'avons pas pu vérifier si une modification ultérieure a changé ces chiffres : confirmez-les auprès de l'ACC.",
            ],
            table: {
              columns: ["Mode de paiement", "NZD hors GST", "NZD GST comprise"],
              rows: [
                ["Forfait par consultation", "27,42", "31,53"],
                ["Tarif horaire du soin direct, au prorata", "68,99", "79,34"],
              ],
            },
          },
          {
            heading: "Le kiné peut-il demander une participation au patient ?",
            paragraphs: [
              "Oui. Le contrat permet aux prestataires de kinésithérapie de fixer une participation (« co-payment ») et de la facturer au patient. Chaque cabinet choisit son montant.",
            ],
            table: {
              columns: ["Situation", "Ce que dit l'annexe"],
              rows: [
                ["Participation à la consultation", "Autorisée, montant fixé par le cabinet"],
                ["Affichage des prix", "Frais clairement affichés et connus du patient avant le soin"],
                ["Rendez-vous manqué", "Ne peut pas être facturé à l'ACC"],
                ["Frais d'absence facturés au patient", "Possibles pour une absence non annoncée, si le patient a été prévenu de ces frais"],
                ["Bandages adhésifs, orthèses et autre matériel", "Facturables, avec information préalable"],
                ["Déplacement", "Facturable, avec information préalable"],
                ["Santé pelvienne", "Participation égale à l'écart entre le tarif hors ACC et le prix ACC"],
              ],
            },
          },
          {
            heading: "Exemple : ce que rapportent six séances ACC",
            paragraphs: [
              "Exemple : un cabinet sous contrat voit un patient pour une première consultation puis cinq consultations de suivi. La participation de 30 NZD est inventée pour le calcul. Ce n'est ni un prix courant ni un prix conseillé.",
              "Sur ces chiffres, l'ACC paie 148,80 NZD hors GST de plus avec le contrat qu'avec le forfait du règlement. Ce calcul ne tient pas compte des obligations du contrat, à lire avant de comparer.",
            ],
            table: {
              columns: ["Ligne", "Calcul", "Montant"],
              rows: [
                ["Payé par l'ACC, contrat", "65,97 + 5 × 49,47", "313,32 NZD hors GST"],
                ["Payé par le patient, participation d'exemple", "6 × 30", "180 NZD"],
                ["Mêmes six séances sans contrat", "6 × 27,42", "164,52 NZD hors GST"],
              ],
            },
          },
          {
            heading: "Une affichette de prix à recopier",
            paragraphs: [
              "Complétez avec vos montants et affichez-la à l'accueil et dans vos confirmations de rendez-vous. Traduisez-la en anglais pour vos patients.",
            ],
            bullets: [
              "L'ACC paie une partie de vos soins.",
              "Votre part par séance : ___ NZD pour la première, ___ NZD pour chaque suivi.",
              "En cas d'absence sans prévenir, nous facturons ___ NZD.",
              "Bandages, attelles et autres articles sont en plus. Nous vous donnons le prix avant de les fournir.",
            ],
          },
          {
            heading: "Les exercices à la maison entre deux séances ACC",
            paragraphs: [
              "Les montants ci-dessus paient des consultations et du matériel listé. Pour donner un programme à domicile entre deux rendez-vous, vous pouvez [envoyer des vidéos d'exercices à votre patient](/guides/envoyer-exercices-video-patient) et vérifier [si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices).",
              "EasyPhysio, que nous éditons, le fait dans un navigateur web. Il est gratuit pour le kiné, sans limite de patients. Le patient coche ses séances, note sa douleur et peut vous écrire. C'est le patient qui paie l'accès : {trial} jours d'essai gratuit, puis {low} € à {high} € par mois, plus votre forfait de programme, {kine} € par défaut. Les montants sont en euros. EasyPhysio ne facture pas l'ACC, ne gère pas l'agenda et ne fait pas de consultation vidéo. Les données de santé sont hébergées en France et la connexion est gérée par un service situé aux États-Unis. Voyez [la démo](/demo) ou [comment fonctionne un programme d'exercices à domicile](/guides/programme-exercices-domicile-patient).",
            ],
          },
        ],
        sources: [
          {
            label: "ACC : annexe de service Allied Health Services, 1er novembre 2026, PDF en anglais (lu le 26/12/2026)",
            url: "https://www.acc.co.nz/assets/contracts/allied-health-services-service-schedule.pdf",
          },
          {
            label: "ACC1523 : montants des prestataires désignés, applicables au 1er juin 2024, PDF en anglais (lu le 26/12/2026)",
            url: "https://www.acc.co.nz/assets/provider/ACC1523-Specified-treatment-provider-costs.pdf",
          },
        ],
      },
      en: {
        title:
          "ACC physiotherapy rates: what ACC pays in New Zealand",
        seoTitle:
          "ACC physiotherapy rates 2026-27: what ACC pays per visit",
        summary:
          "Under the Allied Health Services contract, ACC pays NZ$65.97 for an initial physiotherapy consultation and NZ$49.47 for a follow-up, excluding GST. Without that contract, the regulations set NZ$27.42 per consultation, excluding GST. A clinic may also charge the patient a co-payment.",
        faq: [
          {
            q: "Do I need a GP referral to see a physio on ACC?",
            a: "The contract lists self-referral: you can phone the physio or walk in. Referral by a medical practitioner, another treatment provider or ACC also counts.",
          },
          {
            q: "How soon must treatment start after a referral?",
            a: "Under the contract, within five business days after the referral is accepted, unless there are exceptional circumstances.",
          },
          {
            q: "Does ACC pay for physio by video or phone?",
            a: "The contract has telehealth codes, PT1T and PT2T, priced like the in-person consultations.",
          },
          {
            q: "Are these amounts with GST?",
            a: "No for the contract prices. The regulation document shows both, for example NZ$27.42 excluding and NZ$31.53 including GST.",
          },
          {
            q: "Who sends the bill to ACC?",
            a: "The supplier invoices ACC directly. The patient is only asked for the co-payment and any extra charge they were told about.",
          },
        ],
        description:
          "The two ACC price lists for physiotherapy, the extra charges a clinic may ask the patient for, and a worked example for a course of six visits.",
        seoDescription:
          "ACC physiotherapy rates for New Zealand: contract and regulation amounts, what a clinic may charge the patient, and a worked example with six ACC visits.",
        sections: [
          {
            heading: "ACC physiotherapy rates under the contract",
            paragraphs: [
              "These amounts exclude GST. They come from the Allied Health Services service schedule dated 1 November 2026. The supplier invoices ACC directly.",
              "The schedule says these consultation codes cannot be invoiced at the same time as each other. PT01, PT02, PT1T and PT2T are not used for Health NZ, which has its own codes.",
              "It also lists equipment: crutch hire up to NZ$24.11 (PTE1, one pair per claim), and a moon boot (PTE2) or knee brace (PTE3) at actual and reasonable cost up to NZ$120.49.",
            ],
            table: {
              columns: ["Code", "Service", "NZ$ excl. GST"],
              rows: [
                ["PT01", "Initial consultation", "65.97"],
                ["PT02", "Follow-up consultation", "49.47"],
                ["PT1T", "Initial consultation by telehealth", "65.97"],
                ["PT2T", "Follow-up by telehealth", "49.47"],
                ["PT21", "Offsite initial consultation", "46.61"],
                ["PT22", "Offsite follow-up", "31.07"],
                ["PTCG", "Group follow-up after elective surgery, per participant", "31.07"],
              ],
            },
          },
          {
            heading: "ACC rates without the contract",
            paragraphs: [
              "A provider outside the contract is paid under the Cost of Treatment Regulations. ACC's document ACC1523, effective 1 June 2024, gives these physiotherapy amounts.",
              "A provider can choose the hourly rate instead of the flat one. It is then the lower of NZ$68.99 and the provider's usual hourly rate, with at most 60 paid minutes in a clock hour. We could not check whether a later amendment changed these figures, so confirm them with ACC.",
            ],
            table: {
              columns: ["Payment method", "NZ$ excl. GST", "NZ$ incl. GST"],
              rows: [
                ["Flat rate per consultation", "27.42", "31.53"],
                ["Hourly rate for direct treatment, pro-rated", "68.99", "79.34"],
              ],
            },
          },
          {
            heading: "Can a physio charge an ACC co-payment?",
            paragraphs: [
              "Yes. The contract says physiotherapy suppliers may set a co-payment and charge it to the client. The clinic sets the amount, so two clinics can ask for different sums.",
            ],
            table: {
              columns: ["Situation", "What the schedule says"],
              rows: [
                ["Co-payment for the consultation", "Allowed, the clinic sets it"],
                ["Showing the price", "Charges must be clearly displayed and known to the client before the service"],
                ["Missed appointment", "Cannot be charged to ACC"],
                ["\"Did not attend\" fee to the client", "Allowed for a no-show not announced in advance, if the client was told about the fee"],
                ["Strapping, orthoses and other materials", "May be charged, with prior notice"],
                ["Travel", "May be charged, with prior notice"],
                ["Pelvic health services", "Co-payment is the gap between the non-ACC rate and the ACC price"],
              ],
            },
          },
          {
            heading: "Example: what six ACC visits bring in",
            paragraphs: [
              "Example: a clinic on the contract sees a patient once for an initial consultation and five times for follow-up. The NZ$30 co-payment is invented for the calculation. It is not a usual or recommended price.",
              "On these figures, ACC pays NZ$148.80 more excluding GST with the contract than with the flat regulation rate. This does not count the contract's obligations, which you should read before comparing.",
            ],
            table: {
              columns: ["Line", "Calculation", "Amount"],
              rows: [
                ["ACC pays, contract", "65.97 + 5 × 49.47", "NZ$313.32 excl. GST"],
                ["Patient pays, example co-payment", "6 × 30", "NZ$180"],
                ["Same six visits without the contract", "6 × 27.42", "NZ$164.52 excl. GST"],
              ],
            },
          },
          {
            heading: "A price notice you can copy",
            paragraphs: [
              "Fill in your own amounts and show it at reception and in your booking confirmation.",
            ],
            bullets: [
              "ACC pays part of the cost of your treatment.",
              "Your part, per visit: NZ$ ___ for the first visit, NZ$ ___ for each follow-up.",
              "If you miss a visit without telling us in advance, we charge NZ$ ___.",
              "Strapping, braces and other items are extra. We tell you the price before supplying them.",
            ],
          },
          {
            heading: "Home exercises between ACC visits",
            paragraphs: [
              "The amounts above pay for consultations and listed items. To give a home programme between two of them, you can [send exercise videos to your patient](/guides/envoyer-exercices-video-patient) and check [whether your patient does the exercises](/guides/savoir-si-patient-fait-ses-exercices).",
              "EasyPhysio, which we make, does this in a web browser. It is free for the physio, with unlimited patients. The patient marks sessions done, reports pain and can message you. Your patient pays for access: a {trial}-day free trial, then €{low} to €{high} a month, plus your programme fee, €{kine} by default. Amounts are in euros. It does not invoice ACC, book appointments or run video consultations. Health data is hosted in France and sign-in is handled by a service in the United States. See [the demo](/demo) or [how a home exercise programme works](/guides/programme-exercices-domicile-patient). More on [our New Zealand page](/en/home-exercise-software/new-zealand).",
            ],
          },
        ],
        sources: [
          {
            label: "ACC: Allied Health Services service schedule, 1 November 2026, PDF (read 26/12/2026)",
            url: "https://www.acc.co.nz/assets/contracts/allied-health-services-service-schedule.pdf",
          },
          {
            label: "ACC1523: specified treatment provider costs, effective 1 June 2024, PDF (read 26/12/2026)",
            url: "https://www.acc.co.nz/assets/provider/ACC1523-Specified-treatment-provider-costs.pdf",
          },
        ],
      },
    },
  },
  {
    slug: "codes-suivi-a-distance-etats-unis",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Codes RTM pour les kinés aux États-Unis : ce qui change en 2027",
        seoTitle:
          "Codes RTM 2027 pour les kinés aux États-Unis : les règles",
        summary:
          "Les codes RTM (suivi thérapeutique à distance) du musculo-squelettique sont 98975 (mise en route), 98985 et 98977 (appareil) et 98979, 98980 et 98981 (gestion du traitement). À partir de 2027, Medicare ne couvre ce suivi que pour un patient déjà suivi, qui pour un kiné doit avoir un plan de soins en cours.",
        faq: [
          {
            q: "Un kiné peut-il facturer le RTM à Medicare ?",
            a: "Oui, avec le modificateur GP. À partir de 2027, le patient doit être déjà suivi et avoir un plan de soins en cours.",
          },
          {
            q: "Le RPM et le RTM, est-ce la même chose ?",
            a: "Non. La CMS décrit le suivi physiologique à distance (RPM) comme des données du corps transmises numériquement. Le RTM peut porter sur d'autres données, déclarées par le patient.",
          },
          {
            q: "Mes patients actuels peuvent-ils continuer en janvier 2027 ?",
            a: "Ceux déjà suivis à distance avant le 1er janvier 2027 n'ont pas besoin d'une nouvelle consultation de départ, si les autres conditions sont remplies.",
          },
          {
            q: "Un prestataire extérieur peut-il passer les appels de suivi ?",
            a: "La sous-traitance est permise jusqu'au 31 décembre 2028. À partir de 2029, le personnel clinique devra être salarié directement.",
          },
          {
            q: "Les assureurs privés suivent-ils ces règles ?",
            a: "Ces textes concernent Medicare. Vérifiez la politique de chaque assureur privé avant de facturer.",
          },
        ],
        description:
          "Les codes de suivi thérapeutique à distance pour le musculo-squelettique, les règles Medicare de 2027, un exemple de mois et le seuil KX.",
        seoDescription:
          "Codes RTM 2027 pour les kinés aux États-Unis : ce que couvre chaque code, les nouvelles conditions Medicare, les modificateurs et le seuil KX de 2 540 $.",
        sections: [
          {
            heading: "Les codes RTM pour le musculo-squelettique",
            paragraphs: [
              "Les descriptions sont nos propres résumés, pas le texte officiel des codes CPT. Les montants varient selon la zone : lisez-les dans l'outil de recherche du barème Medicare (Physician Fee Schedule) sur le site de la CMS, l'agence qui gère Medicare.",
              "Les codes 98985 et 98979 existent depuis 2026. On facture 98985 ou 98977 pour une période de 30 jours, jamais les deux. De même, 98979 ou 98980, pas les deux.",
            ],
            table: {
              columns: ["Code", "Ce qu'il couvre", "Fréquence"],
              rows: [
                ["98975", "Mise en route et formation du patient au matériel", "À la mise en route"],
                ["98985", "Mise à disposition de l'appareil, 2 à 15 jours de données", "Par période de 30 jours"],
                ["98977", "Mise à disposition de l'appareil, 16 à 30 jours de données", "Par période de 30 jours"],
                ["98979", "Gestion du traitement, 10 premières minutes", "Par mois civil"],
                ["98980", "Gestion du traitement, 20 premières minutes", "Par mois civil"],
                ["98981", "Chaque tranche de 20 minutes en plus, après 98980", "Par mois civil"],
              ],
            },
          },
          {
            heading: "Ce que la règle Medicare 2027 exige",
            paragraphs: [
              "La CMS a publié la règle finale 2027 le 9 novembre 2026.",
            ],
            bullets: [
              "Le RTM est réservé aux patients déjà connus du cabinet. En kinésithérapie, ergothérapie et orthophonie, cela comprend un patient soigné selon un plan de soins.",
              "Le praticien qui facture doit lancer le suivi lors d'une consultation en personne ou à distance. Si le suivi n'y est pas abordé, la consultation ne compte pas.",
              "Cette consultation de départ n'est exigée qu'une fois. Les patients déjà suivis à distance avant le 1er janvier 2027 en sont dispensés.",
              "À partir du 1er janvier 2029, le personnel clinique qui assure le suivi devra être salarié directement. La sous-traitance reste permise jusqu'au 31 décembre 2028.",
            ],
          },
          {
            heading: "Les règles de facturation qui restent",
            paragraphs: [
              "La gestion du traitement demande un échange en direct, dans les deux sens, avec le patient ou son aidant. Cet échange n'a pas à occuper tout le temps facturé.",
              "Les kinés ajoutent le modificateur GP et les ergothérapeutes le modificateur GO. Le modificateur d'assistant CQ peut s'appliquer aux codes de gestion du traitement, comme 98979, pas aux codes d'appareil. Quand CQ est utilisé, il accompagne GP.",
              "La CMS a indiqué en 2021 que l'appareil doit répondre à la définition d'un dispositif médical de la FDA (l'agence américaine du médicament), et que les données RTM peuvent être déclarées par le patient.",
            ],
          },
          {
            heading: "Exemple : quels codes pour un mois ?",
            paragraphs: [
              "Exemple : trois patients déjà équipés, avec un plan de soins et la consultation de départ faite. Les chiffres sont inventés.",
              "Le patient C n'a pas de code de gestion : le temps est inférieur à 10 minutes et il n'y a pas eu d'échange en direct. Le code de mise en route 98975 ne revient pas chaque mois. Vérifiez les règles de temps CPT et celles de votre organisme payeur Medicare avant de facturer.",
            ],
            table: {
              columns: ["Patient", "Jours avec données sur 30", "Temps de gestion dans le mois", "Codes à envisager"],
              rows: [
                ["A", "12", "14 minutes, un appel", "98985 et 98979"],
                ["B", "21", "42 minutes, deux appels", "98977, 98980 et un 98981"],
                ["C", "18", "6 minutes, aucun appel", "98977 seul"],
              ],
            },
          },
          {
            heading: "Une note de dossier à adapter",
            paragraphs: [
              "Ces lignes sont un aide-mémoire, pas une norme de dossier. Votre organisme payeur peut demander davantage.",
            ],
            bullets: [
              "Date de la consultation où le suivi a été abordé : ___",
              "Plan de soins en cours, daté du : ___",
              "Ce qui est suivi, avec quel appareil : ___",
              "Jours avec données sur la période de 30 jours : ___",
              "Minutes de gestion ce mois-ci, et date de l'échange en direct : ___",
            ],
          },
          {
            heading: "Le seuil du modificateur KX en 2027",
            paragraphs: [
              "Le seuil 2027 est de 2 540 $ pour la kinésithérapie et l'orthophonie réunies, avec 2 540 $ à part pour l'ergothérapie. Il était de 2 480 $ en 2026. Le seuil de contrôle médical ciblé reste à 3 000 $.",
            ],
          },
          {
            heading: "Peut-on facturer le temps passé par le patient sur son programme ?",
            paragraphs: [
              "Les codes chronométrés comptent le temps en tête à tête. Le manuel Medicare dit aussi qu'un acte que le patient peut faire seul sans danger n'est pas un soin qualifié. Notre lecture : le temps d'exercice seul à la maison, ou sur une application, ne se facture pas en 97110 ni en 97530. C'est un résumé, pas un conseil de facturation ni un conseil juridique.",
            ],
          },
          {
            heading: "Ce que fait EasyPhysio, et ce qu'il ne fait pas",
            paragraphs: [
              "EasyPhysio, que nous éditons, ne fait pas de facturation RTM. Nous ne le présentons pas comme un dispositif médical au sens de la FDA et nous ne signons pas d'accord HIPAA de sous-traitance (BAA). Si la HIPAA s'applique à vous, n'y mettez pas d'informations de santé protégées. Pour remettre et suivre des programmes à domicile, comparez les [alternatives à MedBridge](/guides/alternative-medbridge), les [alternatives à Physitrack](/guides/alternative-physitrack) ou les [logiciels qui signent un BAA](/guides/logiciel-exercices-hipaa-baa). Sur le fond, voyez [comment savoir si un patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
        ],
        sources: [
          {
            label: "Federal Register : règle finale 2027 du barème Medicare, 9 novembre 2026, en anglais (lu le 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2026-11-09/html/2026-22743.htm",
          },
          {
            label: "Federal Register : règle finale 2026 du barème Medicare, en anglais (lu le 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2025-11-05/html/2025-19787.htm",
          },
          {
            label: "Federal Register : règle finale 2022, définition de l'appareil RTM, en anglais (lu le 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2021-11-19/html/2021-23972.htm",
          },
          {
            label: "CMS : Benefit Policy Manual, chapitre 15, PDF en anglais (lu le 26/12/2026)",
            url: "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/bp102c15.pdf",
          },
          {
            label: "CMS : Claims Processing Manual, chapitre 5, PDF en anglais (lu le 26/12/2026)",
            url: "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/clm104c05.pdf",
          },
          {
            label: "CMS : page des services de thérapie, en anglais (lu le 26/12/2026)",
            url: "https://www.cms.gov/medicare/coding-billing/therapy-services",
          },
        ],
      },
      en: {
        title:
          "RTM CPT codes for physical therapists: what changes in 2027",
        seoTitle:
          "RTM CPT codes 2027 for physical therapists: the new rules",
        summary:
          "The musculoskeletal RTM codes are 98975 (setup), 98985 and 98977 (device supply) and 98979, 98980 and 98981 (treatment management). From 2027, Medicare covers remote therapeutic monitoring only for established patients, and a therapist's patient must be under a therapy plan of care.",
        faq: [
          {
            q: "Can a physical therapist bill RTM to Medicare?",
            a: "Yes. Therapists report it with the GP modifier. From 2027 the patient must be established and under a therapy plan of care.",
          },
          {
            q: "Is RPM the same as RTM?",
            a: "No. CMS describes remote patient monitoring as physiologic data uploaded digitally. RTM can cover non-physiologic data, which the patient may report.",
          },
          {
            q: "Can my current patients continue RTM in January 2027?",
            a: "Those already receiving remote monitoring before 1 January 2027 do not need a new starting visit, provided the other requirements are met.",
          },
          {
            q: "Can a billing company's staff do the monitoring calls?",
            a: "Third-party contracting is allowed until 31 December 2028. From 2029 the clinical staff must be direct employees.",
          },
          {
            q: "Do private insurers follow these rules?",
            a: "These texts are Medicare rules. Check each private plan's own policy before billing.",
          },
        ],
        description:
          "The musculoskeletal remote therapeutic monitoring codes, the Medicare rules for 2027, an example month and the KX threshold, from the official texts.",
        seoDescription:
          "RTM CPT codes for physical therapists in 2027: what each musculoskeletal code covers, the new Medicare conditions, modifiers and the $2,540 KX threshold.",
        sections: [
          {
            heading: "RTM CPT codes for musculoskeletal patients",
            paragraphs: [
              "The descriptions are our own short summaries, not the CPT text. Payment amounts vary by locality, so read them in the CMS Physician Fee Schedule lookup.",
              "Codes 98985 and 98979 are new since 2026. You bill one of 98985 or 98977 for a 30-day period, never both. You also bill 98979 or 98980, never both.",
            ],
            table: {
              columns: ["Code", "What it covers", "How often"],
              rows: [
                ["98975", "Initial setup and patient education on the equipment", "Setup stage"],
                ["98985", "Device supply, 2 to 15 days of data", "Per 30 days"],
                ["98977", "Device supply, 16 to 30 days of data", "Per 30 days"],
                ["98979", "Treatment management, first 10 minutes", "Per calendar month"],
                ["98980", "Treatment management, first 20 minutes", "Per calendar month"],
                ["98981", "Each additional 20 minutes, after 98980", "Per calendar month"],
              ],
            },
          },
          {
            heading: "What the 2027 Medicare rule requires",
            paragraphs: [
              "CMS published the CY 2027 final rule on 9 November 2026.",
            ],
            bullets: [
              "RTM is only for established patients. For physical, occupational and speech therapy, that includes a patient receiving services under a therapy plan of care.",
              "The billing practitioner must start the monitoring during an in-person or telehealth visit. If monitoring is not discussed at that visit, it does not count.",
              "The starting visit is needed once, before monitoring begins. Patients already monitored before 1 January 2027 do not need one.",
              "From 1 January 2029, clinical staff doing the monitoring work must be direct employees. Contracting a third party is allowed until 31 December 2028.",
            ],
          },
          {
            heading: "Billing rules that still apply",
            paragraphs: [
              "Treatment management needs a live, two-way conversation with the patient or caregiver. The conversation does not have to fill all the billed time.",
              "Physical therapists add the GP modifier and occupational therapists the GO modifier. The CQ assistant modifier can apply to treatment management such as 98979, not to the device supply codes. When CQ is used, it goes with GP.",
              "CMS said in 2021 that the device must meet the FDA definition of a medical device, and that RTM data can be reported by the patient.",
            ],
          },
          {
            heading: "Example month: which codes fit?",
            paragraphs: [
              "Example: three patients, each already set up, under a plan of care and past the starting visit. The figures are invented.",
              "Patient C gets no management code: the time is under 10 minutes and there was no live conversation. The setup code 98975 does not come back each month. Check the CPT time rules and your Medicare contractor before billing.",
            ],
            table: {
              columns: ["Patient", "Days with data in 30 days", "Management time in the month", "Codes to consider"],
              rows: [
                ["A", "12", "14 minutes, one phone call", "98985 and 98979"],
                ["B", "21", "42 minutes, two calls", "98977, 98980 and one 98981"],
                ["C", "18", "6 minutes, no call", "98977 only"],
              ],
            },
          },
          {
            heading: "A chart note you can adapt",
            paragraphs: [
              "These lines are a memory aid, not a documentation standard. Your contractor may ask for more.",
            ],
            bullets: [
              "Date of the visit where RTM was discussed: ___",
              "Patient under a therapy plan of care dated: ___",
              "What is monitored, with which device: ___",
              "Days with data in this 30-day period: ___",
              "Management minutes this month, and date of the live conversation: ___",
            ],
          },
          {
            heading: "The KX modifier threshold in 2027",
            paragraphs: [
              "The 2027 threshold is $2,540 for physical therapy and speech-language pathology combined, with a separate $2,540 for occupational therapy. It was $2,480 in 2026. The targeted medical review threshold remains $3,000.",
            ],
          },
          {
            heading: "Can you bill the time a patient spends on a home program?",
            paragraphs: [
              "Timed therapy codes count direct one-on-one time. The Medicare manual also says a service that a patient can safely perform alone is not skilled therapy. Our reading: unattended home exercise or app time cannot be billed as 97110 or 97530. This is a summary, not billing or legal advice.",
            ],
          },
          {
            heading: "Where EasyPhysio stands",
            paragraphs: [
              "EasyPhysio, which we make, does not do RTM billing. We do not present it as an FDA-defined medical device, and we do not sign HIPAA business associate agreements. Do not put protected health information in it if HIPAA applies to you. For handing out and following home programs, compare [alternatives to MedBridge](/guides/alternative-medbridge), [alternatives to Physitrack](/guides/alternative-physitrack) or [software that signs a BAA](/guides/logiciel-exercices-hipaa-baa). Our prices are on [the US page](/en/home-exercise-software/us).",
            ],
          },
        ],
        sources: [
          {
            label: "Federal Register: CY 2027 Physician Fee Schedule final rule, 9 November 2026 (read 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2026-11-09/html/2026-22743.htm",
          },
          {
            label: "Federal Register: CY 2026 Physician Fee Schedule final rule (read 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2025-11-05/html/2025-19787.htm",
          },
          {
            label: "Federal Register: CY 2022 final rule, RTM device definition (read 26/12/2026)",
            url: "https://www.govinfo.gov/content/pkg/FR-2021-11-19/html/2021-23972.htm",
          },
          {
            label: "CMS: Benefit Policy Manual, chapter 15, PDF (read 26/12/2026)",
            url: "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/bp102c15.pdf",
          },
          {
            label: "CMS: Claims Processing Manual, chapter 5, PDF (read 26/12/2026)",
            url: "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/clm104c05.pdf",
          },
          {
            label: "CMS: therapy services page (read 26/12/2026)",
            url: "https://www.cms.gov/medicare/coding-billing/therapy-services",
          },
        ],
      },
    },
  },
  {
    slug: "remboursement-kine-canada",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "La physiothérapie est-elle couverte au Canada ? Public, auto et accidents du travail",
        seoTitle: "Physiothérapie au Canada : ce qui est couvert (2026)",
        summary: "En partie, et cela change selon la province. L'Ontario paie si vous avez 65 ans ou plus, 19 ans ou moins, ou besoin de physiothérapie après une opération ou une nuit à l'hôpital dans les 12 derniers mois. La Colombie-Britannique paie 23 $ par visite, seulement avec les prestations supplémentaires. En clinique privée, la facture va en général à vous, à votre assurance collective, à l'assureur auto ou à la commission des accidents du travail.",
        description: "Couverture publique de la physiothérapie par province et territoire, et tarifs publiés par les assureurs auto et les commissions des accidents du travail, lus sur les pages officielles le 25 décembre 2026.",
        seoDescription:
          "La physiothérapie est-elle couverte au Canada ? Régime public province par province, puis tarifs SAAQ, ICBC, MPI, WorkSafeBC, WCB et WSIB. Sources datées.",
        faq: [
          {
            q: "L'Ontario paie-t-il la physiothérapie ?",
            a: "Oui, dans les cliniques financées par la province, si vous avez 65 ans ou plus, 19 ans ou moins, si vous recevez Ontario au travail ou le POSPH, ou dans les 12 mois après une nuit à l'hôpital ou une chirurgie d'un jour pour un problème qui demande de la physiothérapie. C'est alors gratuit."
          },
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
              "Le Nunavut ne figure pas : nous n'avons pas pu lire de page officielle à jour."
            ],
            table: {
              columns: [
                "Province ou territoire",
                "Ce que dit la page publique"
              ],
              rows: [
                [
                  "Québec",
                  "Cliniques musculosquelettiques : couvert par la RAMQ avec référence"
                ],
                [
                  "Ontario",
                  "Gratuit dans les cliniques financées par la province si vous avez 65 ans ou plus, 19 ans ou moins, si vous recevez Ontario au travail ou le POSPH, ou dans les 12 mois après une nuit à l'hôpital ou une chirurgie d'un jour pour un problème qui demande de la physiothérapie"
                ],
                [
                  "Colombie-Britannique",
                  "Bénéficiaires des prestations supplémentaires : 23 $ par visite, 10 visites par an avec d'autres thérapies"
                ],
                [
                  "Alberta",
                  "Après une fracture, une chirurgie orthopédique ou une prothèse de hanche ou de genou depuis moins de 12 semaines ; sinon programmes à faible revenu"
                ],
                [
                  "Saskatchewan",
                  "Couvert dans les hôpitaux, foyers, organismes communautaires et cliniques privées sous contrat"
                ],
                [
                  "Manitoba",
                  "Couvert à l'hôpital, pas en cabinet privé. Exception après une prothèse programmée de hanche ou de genou, sans assurance privée complète : jusqu'à 6 séances individuelles ou 10 en groupe"
                ],
                [
                  "Nouveau-Brunswick",
                  "Service du réseau Horizon ; coût non précisé"
                ],
                [
                  "Nouvelle-Écosse",
                  "Service de la régie de santé ; coût non précisé"
                ],
                [
                  "Île-du-Prince-Édouard",
                  "Soins à domicile selon l'évaluation des besoins ; coût non précisé"
                ],
                [
                  "Terre-Neuve-et-Labrador",
                  "Les services externes assurés des hôpitaux incluent la physiothérapie"
                ],
                [
                  "Yukon",
                  "Hôpital de Whitehorse, sur référence ; coût non précisé"
                ],
                [
                  "Territoires du Nord-Ouest",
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
                  "SAAQ, Québec",
                  "Jusqu'à 65 $ par traitement prescrit (2026), avec autorisation préalable"
                ],
                [
                  "ICBC, Colombie-Britannique",
                  "154 $ la première visite, 97 $ la visite standard (dès le 27 septembre 2026)"
                ],
                [
                  "MPI, Manitoba",
                  "101 $ l'évaluation, 85 $ le suivi (avril 2026 à mars 2027)"
                ],
                [
                  "Alberta",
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
                  "WorkSafeBC",
                  "196 $ l'évaluation, 95 $ le traitement (avril 2026 à mars 2027)"
                ],
                [
                  "WCB Alberta",
                  "80 $ l'évaluation, 50 $ la visite de phase 2"
                ],
                [
                  "WSIB, Ontario",
                  "32,36 $ la visite, frais de programme de soins à part"
                ]
              ]
            }
          },
          {
            heading: "Pour les physiothérapeutes",
            paragraphs: [
              "Nous éditons EasyPhysio, une application de programmes d'exercices en français, en anglais, en allemand et en néerlandais : voir [ce qu'elle fait et coûte au Canada](/en/home-exercise-software/canada).",
              "Si l'outil héberge ses données à l'étranger, lisez [ce que disent les commissaires à la vie privée](/guides/donnees-patients-hors-canada). Pour les prix, voir [le comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ]
          }
        ],
        sources: [
          {
            label: "Ontario : cliniques de physiothérapie financées par la province",
            url: "https://www.ontario.ca/fr/page/cliniques-physiotherapie-finances-par-gouvernement"
          },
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
            label: "Manitoba: physiotherapy after hip and knee replacement (PDF)",
            url: "https://wrha.mb.ca/files/joint-replacement-post-op-physio-faq.pdf"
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
            label: "Alberta: Care-First start date",
            url: "https://www.alberta.ca/care-first-auto-insurance"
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
        summary: "Partly, and it changes with the province. Ontario pays if you are 65 or over, 19 or under, or need physiotherapy after surgery or a hospital night in the last 12 months. British Columbia pays $23 a visit, for people with supplementary benefits only. In a private clinic, the bill usually goes to you, your workplace plan, a car insurer or the workers' compensation board.",
        description: "Public physiotherapy coverage by province and territory, plus published car insurance and workers' compensation fees, read on official pages on 25 December 2026.",
        seoDescription:
          "Is physiotherapy covered in Canada? Public coverage province by province, plus what ICBC, MPI, SAAQ, WorkSafeBC, WCB and WSIB pay. Official sources, dated.",
        faq: [
          {
            q: "Does OHIP cover physiotherapy in Ontario?",
            a: "Yes, in government-funded clinics, if you are 65 or over, 19 or under, on Ontario Works or the Ontario Disability Support Program, or within 12 months of an overnight hospital stay or day surgery for a condition that needs physiotherapy. There is no fee if you are eligible."
          },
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
              "Nunavut is not listed: we could not read a current official page for it."
            ],
            table: {
              columns: [
                "Province or territory",
                "What the public page says"
              ],
              rows: [
                [
                  "Ontario",
                  "Free in government-funded clinics if you are 65 or over, 19 or under, on Ontario Works or ODSP, or within 12 months of an overnight hospital stay or day surgery for a condition that needs physiotherapy"
                ],
                [
                  "British Columbia",
                  "Supplementary benefit holders only: $23 a visit, 10 visits a year shared with other therapies"
                ],
                [
                  "Alberta",
                  "Funded after a fracture, orthopaedic surgery or hip or knee replacement in the last 12 weeks; otherwise low-income programs"
                ],
                [
                  "Saskatchewan",
                  "Fully covered in hospitals, special care homes, community agencies and contracted private clinics"
                ],
                [
                  "Manitoba",
                  "Hospital physiotherapy insured, private practice not. Exception after elective hip or knee replacement, without full private insurance: up to 6 individual or 10 group sessions"
                ],
                [
                  "Quebec",
                  "Musculoskeletal clinics, rolling out in some regions: covered by RAMQ with a referral"
                ],
                [
                  "New Brunswick",
                  "Horizon network physiotherapy; cost not stated"
                ],
                [
                  "Nova Scotia",
                  "Health authority physiotherapy; cost not stated"
                ],
                [
                  "Prince Edward Island",
                  "Home care physiotherapy on assessed need; cost not stated"
                ],
                [
                  "Newfoundland and Labrador",
                  "Insured hospital outpatient services include physiotherapy"
                ],
                [
                  "Yukon",
                  "Whitehorse hospital, with referral; cost not stated"
                ],
                [
                  "Northwest Territories",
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
                  "ICBC, British Columbia",
                  "$154 initial visit, $97 standard visit (from 27 September 2026)"
                ],
                [
                  "MPI, Manitoba",
                  "$101 assessment, $85 follow-up (April 2026 to March 2027)"
                ],
                [
                  "SAAQ, Quebec",
                  "Up to $65 per prescribed treatment in 2026, with prior authorisation"
                ],
                [
                  "Alberta",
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
                  "WorkSafeBC",
                  "$196 assessment, $95 treatment visit (April 2026 to March 2027)"
                ],
                [
                  "WCB Alberta",
                  "$80 assessment, $50 phase 2 visit; usually up to 8 visits, 16 after fracture or surgery (2025 to 2027 contract)"
                ],
                [
                  "WSIB, Ontario",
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
              "We make EasyPhysio, a home exercise program app in English, French, German and Dutch: see [what it does and costs in Canada](/en/home-exercise-software/canada).",
              "If a tool stores its data abroad, read [what the privacy commissioners say](/guides/donnees-patients-hors-canada). For prices, see [our comparison of exercise software](/guides/comparatif-logiciel-exercices-kine).",
            ]
          }
        ],
        sources: [
          {
            label: "Ontario: government-funded physiotherapy clinics",
            url: "https://www.ontario.ca/page/physiotherapy-clinics-government-funded"
          },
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
            label: "Manitoba: physiotherapy after hip and knee replacement (PDF)",
            url: "https://wrha.mb.ca/files/joint-replacement-post-op-physio-faq.pdf"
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
            label: "Alberta: Care-First start date",
            url: "https://www.alberta.ca/care-first-auto-insurance"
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
  {
    slug: "remboursement-kine-irlande-impots-assurance",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Kiné en Irlande : crédit d'impôt et assurance santé",
        seoTitle:
          "Remboursement kiné en Irlande : impôts et assurance 2027",
        seoDescription:
          "En Irlande, les impôts rendent 20 % du coût des séances de kiné, après l'assurance. Condition de prescription, délais de quatre assureurs et exemple chiffré.",
        description: "En Irlande, la kiné peut donner droit à 20 % d'allègement d'impôt sur la part que l'assurance ne rembourse pas.",
        summary:
          "Le fisc irlandais rend 20 % de ce que vous avez payé pour la kinésithérapie, si un praticien l'a prescrite, demandée ou conseillée. Commencez par l'assureur : seul le reste à charge compte pour l'impôt.",
        sections: [
          {
            heading: "Combien le fisc irlandais rend-il sur la kiné ?",
            paragraphs: [
              "Vous récupérez 20 % du coût resté à votre charge. C'est le taux standard de Revenue, l'administration fiscale irlandaise. Il s'applique à la kinésithérapie prescrite, demandée ou conseillée par un praticien.",
              "Il faut retirer tout ce qui a déjà été couvert par un assureur, par le HSE (le service public de santé), par un autre organisme public ou par une indemnisation. Vous pouvez aussi demander pour un proche ou une autre personne, si c'est vous qui avez payé.",
              "Vous avez quatre ans pour demander. En 2027, les frais payés en 2023 sont encore acceptés.",
            ],
          },
          {
            heading: "Exemple chiffré : huit séances, puis l'assureur, puis les impôts",
            paragraphs: [
              "Les prix ci-dessous sont inventés pour montrer l'ordre des étapes. Remplacez-les par ceux de vos reçus.",
              "Sans assurance, les mêmes huit séances donneraient 96 € de retour d'impôt, car les 480 € compteraient en entier.",
            ],
            table: {
              columns: ["Étape", "Calcul", "Montant"],
              rows: [
                ["Vous payez le kiné", "8 séances × 60 €", "480 €"],
                ["L'assureur rembourse", "8 × 25 €", "200 €"],
                ["Reste à votre charge", "480 € − 200 €", "280 €"],
                ["Les impôts rendent", "20 % de 280 €", "56 €"],
                ["Coût final pour vous", "280 € − 56 €", "224 €"],
              ],
            },
          },
          {
            heading: "L'assureur ou les impôts d'abord ?",
            paragraphs: [
              "Commencez par l'assureur. Son remboursement change le montant à déclarer : demander l'impôt en premier oblige souvent à corriger ensuite.",
            ],
            bullets: [
              "Vérifiez votre franchise de soins de ville. L'autorité irlandaise de l'assurance santé (HIA) explique qu'elle est en général annuelle et porte sur le total des frais admis. Avec 250 € de franchise, rien n'est remboursé tant que ces frais ne dépassent pas 250 €.",
              "Vérifiez le plafond par visite. Beaucoup de contrats remboursent une somme fixe ou une part de chaque séance, pour un nombre limité de visites.",
              "Gardez le relevé de l'assureur. Il prouve la part que vous avez payée vous-même.",
            ],
          },
          {
            heading: "Les délais des assureurs irlandais",
            paragraphs: [
              "Passé le délai, le remboursement est perdu, même avec un reçu valable. Voici les limites publiées par les assureurs ou par le régulateur, lues le 25 décembre 2026.",
              "Votre contrat a le dernier mot : les formules anciennes peuvent prévoir autre chose.",
            ],
            table: {
              columns: ["Assureur", "Délai"],
              rows: [
                ["Vhi", "3 ans"],
                ["Laya Healthcare", "12 mois"],
                ["Irish Life Health", "6 mois"],
                ["Level Health", "6 mois après la fin de l'année de contrat"],
              ],
            },
          },
          {
            heading: "Que doit contenir le reçu ?",
            paragraphs: [
              "Demandez le reçu le jour même. Vhi exige quatre éléments, qui conviennent aussi aux autres assureurs et au fisc.",
              "Un numéro d'inscription au CORU aide, car les assureurs ne remboursent que les kinésithérapeutes reconnus. Vous pouvez [vérifier l'inscription d'un kiné irlandais](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande) avant la première visite.",
            ],
            bullets: [
              "Le nom complet du patient.",
              "La date de chaque visite.",
              "Le traitement réalisé.",
              "Le nom du praticien et ses coordonnées.",
            ],
          },
          {
            heading: "Comment envoyer la demande à Revenue ?",
            paragraphs: [
              "Salariés et retraités passent par myAccount, en ligne. Pour l'année en cours, ouvrez « Manage your tax for the current year », puis ajoutez un crédit dans Health, puis Health expenses. Pour une année passée, remplissez la déclaration de l'année concernée.",
              "Les indépendants utilisent le formulaire 11 dans ROS. L'ancien formulaire papier Med 1 n'existe plus.",
              "Aucun reçu n'est à joindre. Gardez-les six ans : Revenue peut demander à les voir.",
            ],
          },
          {
            heading: "Si vous êtes le kinésithérapeute",
            paragraphs: [
              "Un reçu complet évite un second appel du patient. Mettez les quatre éléments ci-dessus sur chacun, avec votre numéro CORU. Notre guide détaille [le coût de l'inscription au CORU en 2027](/guides/frais-coru-physiotherapeute-irlande).",
              "Entre deux visites, le patient doit aussi se rappeler quoi faire chez lui. EasyPhysio est notre outil : il envoie en vidéo les exercices que vous choisissez et vous montre ce qui a été fait. Il est gratuit pour le kiné. Voir [EasyPhysio pour les kinés d'Irlande](/en/home-exercise-software/ireland) (page en anglais).",
            ],
          },
        ],
        faq: [
          {
            q: "Faut-il une ordonnance pour le crédit d'impôt en Irlande ?",
            a: "Il faut qu'un praticien ait prescrit, demandé ou conseillé le traitement. On peut consulter un kiné irlandais sans médecin, mais le crédit d'impôt dépend de cet avis : gardez-en une trace écrite.",
          },
          {
            q: "Peut-on demander à la fois à l'assureur et aux impôts ?",
            a: "Oui, pour des parts différentes de la facture. Le fisc ne compte que ce que l'assureur n'a pas remboursé.",
          },
          {
            q: "Jusqu'à quand peut-on demander ?",
            a: "Quatre ans pour le fisc. Les assureurs sont plus stricts : de six mois à trois ans selon la compagnie.",
          },
          {
            q: "Peut-on demander pour son enfant ou un parent ?",
            a: "Oui. Revenue accepte les frais d'un proche ou d'une autre personne, si vous les avez payés vous-même.",
          },
        ],
        sources: [
          {
            label: "Revenue : dépenses de santé admises (lu le 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/what-are-qualifying-expenses.aspx"
          },
          {
            label: "Revenue : comment demander (lu le 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/how-do-you-claim-health-expenses.aspx"
          },
          {
            label: "Revenue : allègement sur les frais de santé (lu le 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/index.aspx"
          },
          {
            label: "Health Insurance Authority : remboursements et reste à charge (lu le 25/12/2026)",
            url: "https://www.hia.ie/information/claims-and-excesses"
          },
          {
            label: "Vhi : claims (lu le 25/12/2026)",
            url: "https://www1.vhi.ie/claims"
          },
          {
            label: "Laya : how to claim (lu le 25/12/2026)",
            url: "https://www.layahealthcare.ie/howtoclaim"
          }
        ]
      },
      en: {
        title:
          "Physio in Ireland: claiming tax relief and insurance",
        seoTitle:
          "Physio tax relief and insurance claims in Ireland (2027)",
        seoDescription:
          "Physio tax relief in Ireland is 20% of what you paid, after any insurer refund. See the referral rule, the deadlines of four insurers and a worked example.",
        description: "In Ireland, physio can qualify for 20% tax relief on the part your insurer does not pay.",
        summary:
          "Revenue refunds 20% of what you paid for physiotherapy, if a practitioner prescribed, referred or advised it. Claim from your insurer first: only the part nobody refunded counts for tax.",
        sections: [
          {
            heading: "How much physio tax relief can you get in Ireland?",
            paragraphs: [
              "You get back 20% of the cost that stayed with you. Revenue calls it relief at the standard rate, and it applies to physiotherapy that was prescribed, referred or advised by a practitioner.",
              "You must take off any amount already covered by an insurer, the HSE, another public body or a compensation payment. You can also claim for a relative or anyone else, as long as you paid the bill.",
              "You have four years to claim. In 2027 you can still go back to costs paid in 2023.",
            ],
          },
          {
            heading: "Worked example: eight sessions, then the insurer, then Revenue",
            paragraphs: [
              "The prices below are invented to show the order of the steps. Replace them with your own receipts.",
              "Without insurance, the same eight sessions would give €96 back from Revenue, because the full €480 would count.",
            ],
            table: {
              columns: ["Step", "Calculation", "Amount"],
              rows: [
                ["You pay the physio", "8 sessions × €60", "€480"],
                ["Your insurer refunds", "8 × €25", "€200"],
                ["Cost left with you", "€480 − €200", "€280"],
                ["Revenue refunds", "20% of €280", "€56"],
                ["Final cost to you", "€280 − €56", "€224"],
              ],
            },
          },
          {
            heading: "Which comes first, the insurer or Revenue?",
            paragraphs: [
              "Start with the insurer. Its refund changes the amount you may declare to Revenue, so claiming tax first often means correcting the claim later.",
            ],
            bullets: [
              "Check your out-patient excess. The Health Insurance Authority explains that it is usually yearly and applies to your total allowable expenses. With a €250 excess, nothing is refunded until those expenses go over €250.",
              "Check the cap per visit. Many policies refund a set amount or a share of each physio session, up to a number of visits.",
              "Keep the insurer's statement. It proves which part of the bill you paid yourself.",
            ],
          },
          {
            heading: "Insurer deadlines for a physio claim",
            paragraphs: [
              "Miss the deadline and the refund is lost, even with a valid receipt. These are the limits each company or the regulator published on 25 December 2026.",
              "Your own policy document has the last word. Older plans can differ.",
            ],
            table: {
              columns: ["Insurer", "Time limit"],
              rows: [
                ["Vhi", "3 years"],
                ["Laya Healthcare", "12 months"],
                ["Irish Life Health", "6 months"],
                ["Level Health", "6 months from the end of the policy year"],
              ],
            },
          },
          {
            heading: "What should the receipt show?",
            paragraphs: [
              "Ask for the receipt on the day. Vhi asks for four things, and they suit the other insurers and Revenue too.",
              "A CORU registration number helps, because insurers only refund recognised physiotherapists. You can [check that a physio is registered](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande) before the first visit.",
            ],
            bullets: [
              "The patient's full name.",
              "The date of each visit.",
              "The treatment given.",
              "The name of the practitioner, with their details.",
            ],
          },
          {
            heading: "How do you send the claim to Revenue?",
            paragraphs: [
              "Employees and pensioners claim online in myAccount. For this year's costs, open \"Manage your tax for the current year\", then add a new credit under Health, then Health expenses. For past years, complete an income tax return for the year concerned.",
              "Self-assessed taxpayers use Form 11 in ROS. The old Med 1 paper form is no longer available.",
              "You do not send receipts with the claim. Keep them for six years, because Revenue may ask to see them.",
            ],
          },
          {
            heading: "If you are the physiotherapist",
            paragraphs: [
              "A clear receipt saves your patient a second phone call. Put the four items above on every one, along with your CORU number. Our guide covers [what CORU registration costs in 2027](/guides/frais-coru-physiotherapeute-irlande).",
              "Between visits, patients also need to remember what to do at home. EasyPhysio is our own tool: it sends the exercises you choose, on video, and shows you what was done. It is free for the physio. See [EasyPhysio for physios in Ireland](/en/home-exercise-software/ireland).",
            ],
          },
        ],
        faq: [
          {
            q: "Do I need a GP referral to claim tax relief on physio?",
            a: "You need a practitioner to have prescribed, referred or advised the treatment. You can book a physio in Ireland without a GP, but the relief depends on that advice, so keep a written trace of it.",
          },
          {
            q: "Can I claim from both my insurer and Revenue?",
            a: "Yes, for different parts of the bill. Revenue only counts what was not refunded by the insurer.",
          },
          {
            q: "How far back can I claim physio costs?",
            a: "Four years for Revenue. Insurers are stricter: from six months to three years depending on the company.",
          },
          {
            q: "Can I claim for my child or a parent?",
            a: "Yes. Revenue lets you claim for a relative or any other person, provided you paid the cost yourself.",
          },
        ],
        sources: [
          {
            label: "Revenue: qualifying health expenses (read 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/what-are-qualifying-expenses.aspx"
          },
          {
            label: "Revenue: how to claim (read 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/how-do-you-claim-health-expenses.aspx"
          },
          {
            label: "Revenue: tax relief on health expenses (read 25/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/health-expenses/index.aspx"
          },
          {
            label: "Health Insurance Authority: claims and excesses (read 25/12/2026)",
            url: "https://www.hia.ie/information/claims-and-excesses"
          },
          {
            label: "Vhi: claims (read 25/12/2026)",
            url: "https://www1.vhi.ie/claims"
          },
          {
            label: "Laya: how to claim (read 25/12/2026)",
            url: "https://www.layahealthcare.ie/howtoclaim"
          }
        ]
      }
    }
  },
  {
    slug: "prix-logiciel-exercices-kine-royaume-uni",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Logiciels d'exercices pour kinés au Royaume-Uni : les prix en livres",
        seoTitle:
          "Logiciel d'exercices kiné au Royaume-Uni : les prix 2027",
        seoDescription:
          "Un logiciel d'exercices pour kiné coûte de 0 à 250 £ par an au Royaume-Uni. Sept outils comparés TVA comprise, avec les limites des formules gratuites.",
        description: "Pour un kiné seul, de 0 £ à environ 250 £ par an selon l'outil.",
        summary:
          "Les prix publiés pour un kiné seul au Royaume-Uni vont de 0 à 250 £ par an environ. Physitrack revient à 252,59 £ par an TVA comprise, Rehab Guru Basic à 120 £, Rehab My Patient à 123,34 £. MoveHealth et EasyPhysio sont gratuits pour le kiné. Prix lus les 24 et 25 décembre 2026.",
        sections: [
          {
            heading: "Combien coûte un logiciel d'exercices au Royaume-Uni ?",
            paragraphs: [
              "Entre 0 et 250 £ par an pour un kiné. Trois outils publient un prix payant, deux sont gratuits pour le kiné et un seul fonctionne sur devis. La TVA complique la comparaison : la dernière colonne l'ajoute.",
              "Si vous n'êtes pas assujetti à la TVA, les 20 % sont un vrai coût : 19,49 £ par mois deviennent 23,39 £.",
            ],
            table: {
              columns: ["Outil", "Prix publié pour un kiné", "Sur un an, payé à l'année"],
              rows: [
                ["Physitrack", "19,49 £ + TVA par mois ou 210,49 £ + TVA par an", "252,59 £ TTC"],
                ["Rehab My Patient", "11,42 £ par mois ou 123,34 £ par an (TVA non précisée)", "123,34 £ affichés"],
                ["Rehab Guru Basic", "10 £ + TVA par mois ou 100 £ + TVA par an", "120 £ TTC"],
                ["Rehab Guru Pro", "20 £ + TVA par mois ou 200 £ + TVA par an", "240 £ TTC"],
                ["Wibbi", "sur devis, essai gratuit", "non publié"],
                ["MoveHealth (VALD)", "gratuit", "0 £"],
                ["EasyPhysio (notre outil)", "gratuit pour le kiné ; le patient paie l'accès", "0 £"],
              ],
            },
          },
          {
            heading: "Vaut-il mieux payer au mois ou à l'année ?",
            paragraphs: [
              "À l'année, avec 13,70 à 48 £ d'écart. En échange, vous êtes engagé douze mois : faites d'abord un essai avec deux ou trois vrais programmes.",
              "Calcul fait par nous à partir des prix publiés, avec 20 % de TVA ajoutés pour Physitrack et Rehab Guru.",
            ],
            table: {
              columns: ["Outil", "Douze paiements mensuels", "Un paiement annuel", "Économie"],
              rows: [
                ["Physitrack", "280,66 £", "252,59 £", "28,07 £"],
                ["Rehab My Patient", "137,04 £", "123,34 £", "13,70 £"],
                ["Rehab Guru Basic", "144 £", "120 £", "24 £"],
                ["Rehab Guru Pro", "288 £", "240 £", "48 £"],
              ],
            },
          },
          {
            heading: "Combien cela fait-il par patient ?",
            paragraphs: [
              "Divisez le prix annuel par le nombre de patients qui reçoivent vraiment un programme. Avec 60 patients par an, 252,59 £ font 4,21 £ chacun et 120 £ font 2 £. Avec 10 patients, les mêmes outils coûtent 25,26 £ et 12 £ chacun.",
              "Si vous envoyez peu de programmes, commencez par une formule gratuite ou des [fiches d'exercices à imprimer](/guides/fiche-exercices-kine-imprimer-pdf).",
            ],
          },
          {
            heading: "Que laissent de côté les formules gratuites ?",
            paragraphs: [
            ],
            bullets: [
              "MoveHealth : gratuit, édité par VALD, une société qui vend des appareils de mesure. Nous l'avons comparé en détail dans notre [guide MoveHealth](/guides/alternative-movehealth).",
              "Rehab Guru : la formule gratuite s'arrête à 6 clients, sans les options rendez-vous, paiements et notes.",
              "Rehab My Patient : pas de formule gratuite, mais 14 jours d'essai sans carte bancaire.",
              "EasyPhysio : aucun plafond de patients pour le kiné. L'outil n'a ni visio, ni agenda, ni dossier clinique, ni facturation aux assureurs.",
            ],
          },
          {
            heading: "Où se place EasyPhysio ?",
            paragraphs: [
              "EasyPhysio est notre outil : lisez cette partie en le sachant. Le kiné ne paie rien. Le patient paie l'accès, de {low} à {high} € par mois selon l'engagement, après {trial} jours d'essai. Les prix sont en euros.",
              "Vous avez une centaine d'exercices filmés, vos propres vidéos, les séances cochées par le patient, ses douleurs et une messagerie. La [page Royaume-Uni](/en/home-exercise-software/uk) (en anglais) dit ce qui manque, et la [démo](/demo) s'ouvre sans compte.",
            ],
          },
          {
            heading: "Lequel choisir ?",
            paragraphs: [
              "Dans tous les cas, demandez où sont stockées les données et réclamez le contrat de sous-traitance. Notre guide sur [l'envoi de vidéos aux patients au Royaume-Uni](/guides/envoyer-videos-patient-royaume-uni) détaille ce point.",
            ],
            bullets: [
              "Vous voulez rendez-vous, notes ou paiements au même endroit : Rehab Guru et ses options.",
              "Vous voulez une grande bibliothèque chez un éditeur installé : Physitrack ou Rehab My Patient. Voir notre [comparaison avec Physitrack](/guides/alternative-physitrack) et celle [avec Rehab My Patient](/guides/alternative-rehab-my-patient).",
              "Ni vous ni vos patients ne devez payer : MoveHealth.",
              "Vous voulez que le patient suive des séances filmées et savoir s'il les a faites : essayez EasyPhysio à côté d'un des autres.",
            ],
          },
        ],
        faq: [
          {
            q: "Combien coûte Physitrack au Royaume-Uni ?",
            a: "19,49 £ + TVA par praticien et par mois, ou 210,49 £ + TVA par an, soit 252,59 £ TTC, d'après le centre d'aide de Physitrack lu le 25/12/2026.",
          },
          {
            q: "Existe-t-il un logiciel d'exercices gratuit pour les kinés ?",
            a: "Oui. MoveHealth de VALD est gratuit, Rehab Guru a une formule gratuite limitée à 6 clients, et EasyPhysio est gratuit pour le kiné, le patient payant l'accès.",
          },
          {
            q: "Quel prix pour une équipe ?",
            a: "Rehab My Patient affiche des prix à partir de 14,42 £ par mois pour deux praticiens ou plus. Physitrack facture par praticien. Demandez un devis écrit avant de signer pour plusieurs personnes.",
          },
          {
            q: "Ces prix comprennent-ils la TVA ?",
            a: "Pas chez Physitrack ni Rehab Guru, qui affichent des prix hors TVA. La page de Rehab My Patient ne le précisait pas le 25/12/2026.",
          },
        ],
        sources: [
          {
            label: "Physitrack : prix par pays (lu le 25/12/2026)",
            url: "https://support.physitrack.com/article/159-how-much-does-physitrack-cost"
          },
          {
            label: "Rehab My Patient : tarifs (lu le 25/12/2026)",
            url: "https://www.rehabmypatient.com/pricing"
          },
          {
            label: "Rehab Guru : tarifs (lu le 25/12/2026)",
            url: "https://www.rehabguru.com/pricing"
          },
          {
            label: "Wibbi : tarifs (lu le 25/12/2026)",
            url: "https://wibbi.com/pricing/"
          },
          {
            label: "VALD : MoveHealth (lu le 24/12/2026)",
            url: "https://valdperformance.com/products/movehealth"
          }
        ]
      },
      en: {
        title: "Exercise prescription software for UK physios: prices in pounds",
        seoTitle:
          "UK exercise prescription software: 2027 prices compared",
        seoDescription:
          "Exercise prescription software for UK physios costs £0 to £250 a year. Seven tools compared with VAT included, yearly savings and the limits of free plans.",
        description: "For one physio, from £0 to about £250 a year depending on the tool.",
        summary:
          "Published prices for one UK physio run from £0 to about £250 a year. Physitrack costs £252.59 a year with VAT, Rehab Guru Basic £120, Rehab My Patient £123.34. MoveHealth and EasyPhysio are free for the physio. Prices read on 24 and 25 December 2026.",
        sections: [
          {
            heading: "How much does exercise prescription software cost in the UK?",
            paragraphs: [
              "Between £0 and £250 a year for one physio. Three tools publish a paid price, two are free for the physio and one only gives quotes. VAT makes the prices hard to compare, so the last column adds it.",
              "If you are not VAT-registered, the 20% is a real cost. £19.49 a month becomes £23.39.",
            ],
            table: {
              columns: ["Tool", "Published price for one physio", "Over a year, paid yearly"],
              rows: [
                ["Physitrack", "£19.49 + VAT a month or £210.49 + VAT a year", "£252.59 incl. VAT"],
                ["Rehab My Patient", "£11.42 a month or £123.34 a year (VAT not stated)", "£123.34 as shown"],
                ["Rehab Guru Basic", "£10 + VAT a month or £100 + VAT a year", "£120 incl. VAT"],
                ["Rehab Guru Pro", "£20 + VAT a month or £200 + VAT a year", "£240 incl. VAT"],
                ["Wibbi", "quote only, free trial", "not published"],
                ["MoveHealth (VALD)", "free", "£0"],
                ["EasyPhysio (ours)", "free for the physio; the patient pays for access", "£0"],
              ],
            },
          },
          {
            heading: "Is it cheaper to pay monthly or yearly?",
            paragraphs: [
              "Yearly, by £13.70 to £48. The catch is that you are committed for twelve months, so run a trial first with two or three real programmes.",
              "Our calculation from the published prices, with 20% VAT added for Physitrack and Rehab Guru.",
            ],
            table: {
              columns: ["Tool", "Twelve monthly payments", "One yearly payment", "You save"],
              rows: [
                ["Physitrack", "£280.66", "£252.59", "£28.07"],
                ["Rehab My Patient", "£137.04", "£123.34", "£13.70"],
                ["Rehab Guru Basic", "£144", "£120", "£24"],
                ["Rehab Guru Pro", "£288", "£240", "£48"],
              ],
            },
          },
          {
            heading: "What does that make per patient?",
            paragraphs: [
              "Divide the yearly price by the number of patients who really get a programme. With 60 patients a year, £252.59 comes to £4.21 each and £120 to £2. With 10 patients, the same tools cost £25.26 and £12 each.",
              "If you send few programmes, start with a free plan or [printable exercise sheets](/guides/fiche-exercices-kine-imprimer-pdf).",
            ],
          },
          {
            heading: "What do the free plans leave out?",
            paragraphs: [
            ],
            bullets: [
              "MoveHealth: free, made by VALD, a company that sells testing equipment. We compared it in detail in our [MoveHealth guide](/guides/alternative-movehealth).",
              "Rehab Guru: the free plan is limited to 6 clients, without the bookings, payments and notes add-ons.",
              "Rehab My Patient: no free plan, but a 14-day trial that asks for no card.",
              "EasyPhysio: no client limit for the physio. It has no video calls, diary, clinical records or insurer billing.",
            ],
          },
          {
            heading: "Where does EasyPhysio fit?",
            paragraphs: [
              "EasyPhysio is our own tool, so weigh this part accordingly. The physio pays nothing. The patient pays for access, €{low} to €{high} a month depending on the commitment, after a {trial}-day trial. Prices are in euros.",
              "You get about 100 filmed exercises, your own videos, sessions ticked off by the patient, pain reports and messages. The [UK page](/en/home-exercise-software/uk) lists what is missing, and the [demo](/demo) opens without an account.",
            ],
          },
          {
            heading: "Which one should you choose?",
            paragraphs: [
              "Whatever you pick, ask where the data is stored and get the processor contract. Our guide on [sending videos to patients in the UK](/guides/envoyer-videos-patient-royaume-uni) covers that point.",
            ],
            bullets: [
              "You need bookings, notes or payments in the same place: Rehab Guru and its add-ons.",
              "You want a large library from an established vendor: Physitrack or Rehab My Patient. See our [Physitrack comparison](/guides/alternative-physitrack) and our [Rehab My Patient comparison](/guides/alternative-rehab-my-patient).",
              "Neither you nor your patients should pay: MoveHealth.",
              "You want patients to follow filmed sessions and see whether they did them: try EasyPhysio next to one of the others.",
            ],
          },
        ],
        faq: [
          {
            q: "How much does Physitrack cost in the UK?",
            a: "£19.49 plus VAT per practitioner a month, or £210.49 plus VAT a year. That is £252.59 with VAT, according to Physitrack's help centre read on 25/12/2026.",
          },
          {
            q: "Is there free exercise software for physios?",
            a: "Yes. MoveHealth by VALD is free, Rehab Guru has a free plan limited to 6 clients, and EasyPhysio is free for the physio while the patient pays for access.",
          },
          {
            q: "What does it cost for a team?",
            a: "Rehab My Patient shows prices from £14.42 a month for two or more practitioners. Physitrack charges per practitioner. Ask for a written quote before you sign for several people.",
          },
          {
            q: "Do these prices include VAT?",
            a: "Not at Physitrack or Rehab Guru, which show prices before VAT. Rehab My Patient's page did not say on 25/12/2026.",
          },
        ],
        sources: [
          {
            label: "Physitrack: price by country (read 25/12/2026)",
            url: "https://support.physitrack.com/article/159-how-much-does-physitrack-cost"
          },
          {
            label: "Rehab My Patient: pricing (read 25/12/2026)",
            url: "https://www.rehabmypatient.com/pricing"
          },
          {
            label: "Rehab Guru: pricing (read 25/12/2026)",
            url: "https://www.rehabguru.com/pricing"
          },
          {
            label: "Wibbi: pricing (read 25/12/2026)",
            url: "https://wibbi.com/pricing/"
          },
          {
            label: "VALD: MoveHealth (read 24/12/2026)",
            url: "https://valdperformance.com/products/movehealth"
          }
        ]
      }
    }
  },
  {
    slug: "cotisations-physiotherapeute-royaume-uni",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Cotisations d'un kiné au Royaume-Uni en 2027 : HCPC, CSP et impôt",
        seoTitle:
          "Cotisations kiné au Royaume-Uni en 2027 : HCPC et CSP",
        seoDescription:
          "Au Royaume-Uni, un kiné paie 604,18 £ de cotisations en 2027 : 123,34 £ au HCPC et 480,84 £ au CSP. Voici tous les tarifs et le calcul du retour d'impôt.",
        description: "Un physiothérapeute en exercice paie environ 604 £ par an pour le HCPC et la CSP en 2027, avant déduction fiscale.",
        summary:
          "Un kiné en exercice au Royaume-Uni paie 604,18 £ en 2027 : 123,34 £ par an au HCPC, obligatoire, et 480,84 £ au CSP, facultatif. S'il les paie lui-même, l'impôt lui en rend environ 121 £ au taux de 20 %.",
        sections: [
          {
            heading: "Combien coûtent les cotisations en 2027 ?",
            paragraphs: [
              "Les deux principales cotisations font 604,18 £ par an pour un membre en exercice. Seule celle du HCPC est exigée par la loi pour travailler comme physiotherapist.",
            ],
            table: {
              columns: ["Cotisation", "Coût par an", "Obligatoire ?"],
              rows: [
                ["Inscription au HCPC", "123,34 £", "Oui"],
                ["Adhésion au CSP, en exercice", "480,84 £", "Non"],
                ["Les deux", "604,18 £", "HCPC seul"],
              ],
            },
          },
          {
            heading: "HCPC : 246,68 £ pour deux ans",
            paragraphs: [
              "Le HCPC demande 246,68 £ pour un cycle de deux ans, soit 123,34 £ par an. Il faut figurer sur son registre pour porter le titre de physiotherapist au Royaume-Uni.",
              "Les jeunes diplômés du Royaume-Uni paient moitié prix les deux premières années : 123,34 £ au total, soit 61,67 £ par an.",
            ],
          },
          {
            heading: "Les tarifs du CSP en 2027",
            paragraphs: [
              "Le CSP est à la fois l'organisation professionnelle et le syndicat. L'adhésion comprend son assurance, des conseils et une aide au travail : comparez avec le prix d'une assurance seule avant d'y renoncer.",
              "Un jeune diplômé aux deux tarifs réduits paie 133,55 £ par an : 61,67 £ au HCPC et 71,88 £ au CSP.",
            ],
            table: {
              columns: ["Type de membre", "Tarif 2027 par an"],
              rows: [
                ["En exercice", "480,84 £ (40,07 £ par mois)"],
                ["À l'étranger", "300,48 £"],
                ["Sans exercice", "220,92 £"],
                ["Associé", "149,52 £"],
                ["Jeune diplômé", "71,88 £"],
                ["Étudiant", "49,92 £"],
              ],
            },
          },
          {
            heading: "Récupérer une partie sur l'impôt",
            paragraphs: [
              "Le fisc britannique (HMRC) accorde un allègement sur les cotisations nécessaires au métier et sur celles des organismes agréés. Sa liste 3 contient le HCPC et le CSP.",
              "L'allègement veut dire que la somme n'est pas imposée. Vous récupérez votre taux d'impôt, pas la cotisation entière.",
              "En Écosse, les taux ne sont pas les mêmes : prenez votre propre tranche.",
            ],
            bullets: [
              "La demande porte sur l'année fiscale en cours et les quatre précédentes.",
              "Elle est refusée si l'employeur a payé ou remboursé la cotisation.",
              "Une adhésion à vie n'ouvre pas ce droit.",
              "Si vous remplissez une déclaration Self Assessment, demandez l'allègement dans la déclaration.",
            ],
            table: {
              columns: ["Votre taux", "Calcul", "Retour par an"],
              rows: [
                ["20 %", "20 % de 604,18 £", "120,84 £"],
                ["40 %", "40 % de 604,18 £", "241,67 £"],
              ],
            },
          },
          {
            heading: "Les autres frais d'un kiné indépendant",
            paragraphs: [
              "L'autorité des données (ICO) demande une redevance dès que des dossiers de patients sont tenus sur ordinateur : 52 £ par an au premier palier, celui de la plupart des indépendants, et 78 £ au suivant.",
              "Les assureurs posent leurs conditions avant d'envoyer des patients. Notre guide liste [ce que Bupa, AXA et les autres demandent au kiné](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni).",
              "Pour comparer ces frais aux recettes, voyez [le prix d'une séance de kiné privée au Royaume-Uni](/guides/prix-seance-kine-prive-royaume-uni).",
            ],
          },
          {
            heading: "La place du logiciel dans ce budget",
            paragraphs: [
              "Le logiciel d'exercices est souvent la facture suivante, de zéro à environ 250 £ par an. Nous avons comparé les prix publiés dans [les logiciels d'exercices au Royaume-Uni, en livres](/guides/prix-logiciel-exercices-kine-royaume-uni).",
              "EasyPhysio est notre outil et ne coûte rien au kiné. Après {trial} jours d'essai, le patient paie entre {low} € et {high} € par mois pour l'application. Le détail est sur la page [EasyPhysio au Royaume-Uni](/en/home-exercise-software/uk) (en anglais).",
            ],
          },
        ],
        faq: [
          {
            q: "L'adhésion au CSP est-elle obligatoire ?",
            a: "Non. Seule l'inscription au HCPC est exigée par la loi. Une assurance professionnelle est nécessaire pour exercer, et l'adhésion au CSP est une façon de l'avoir.",
          },
          {
            q: "Combien coûte l'inscription au HCPC en 2027 ?",
            a: "246,68 £ pour deux ans, soit 123,34 £ par an. Un jeune diplômé du Royaume-Uni paie 123,34 £ pour ses deux premières années.",
          },
          {
            q: "Peut-on déduire ces cotisations de l'impôt britannique ?",
            a: "Oui, si vous les avez payées vous-même et si vous payez l'impôt sur le revenu. Au taux de 20 %, les deux cotisations rendent 120,84 £ par an.",
          },
          {
            q: "Jusqu'à quand peut-on demander ?",
            a: "L'année fiscale en cours et les quatre précédentes, si vous avez payé vous-même chaque année.",
          },
        ],
        sources: [
          {
            label: "HCPC : renouvellement et prélèvement (lu le 25/12/2026)",
            url: "https://www.hcpc-uk.org/registration/registration-renewals/paying-your-fees-by-direct-debit/"
          },
          {
            label: "CSP : cotisations 2027 (lu le 25/12/2026)",
            url: "https://www.csp.org.uk/join-csp/2027-membership-rates"
          },
          {
            label: "GOV.UK : allègement sur les cotisations (lu le 25/12/2026)",
            url: "https://www.gov.uk/tax-relief-for-employees/professional-fees-and-subscriptions"
          },
          {
            label: "GOV.UK : organismes agréés, liste 3 (lu le 25/12/2026)",
            url: "https://www.gov.uk/government/publications/professional-bodies-approved-for-tax-relief-list-3/approved-professional-organisations-and-learned-societies"
          },
          {
            label: "GOV.UK : cotisation de protection des données (lu le 25/12/2026)",
            url: "https://www.gov.uk/data-protection-register-notify-ico-personal-data"
          }
        ]
      },
      en: {
        title:
          "UK physiotherapist fees in 2027: HCPC, CSP and tax relief",
        seoTitle:
          "UK physio fees 2027: HCPC, CSP costs and tax relief",
        seoDescription:
          "UK physiotherapist fees in 2027 total £604.18 a year: £123.34 for the HCPC and £480.84 for the CSP. See every rate and how much tax relief you can claim back.",
        description: "A practising physiotherapist pays about £604 a year for HCPC and CSP in 2027, before tax relief.",
        summary:
          "A practising physio in the UK pays £604.18 in 2027: £123.34 a year to the HCPC, which is compulsory, and £480.84 to the CSP, which is optional. If you pay them yourself, tax relief brings back about £121 at the 20% rate.",
        sections: [
          {
            heading: "How much are UK physio fees in 2027?",
            paragraphs: [
              "The two main fees add up to £604.18 a year for a full practising member. Only the HCPC fee is a legal requirement to work as a physiotherapist.",
            ],
            table: {
              columns: ["Fee", "Yearly cost", "Compulsory?"],
              rows: [
                ["HCPC registration", "£123.34", "Yes"],
                ["CSP membership, practising", "£480.84", "No"],
                ["Both", "£604.18", "HCPC only"],
              ],
            },
          },
          {
            heading: "HCPC: £246.68 for two years",
            paragraphs: [
              "The HCPC charges £246.68 for a two-year cycle, so £123.34 a year. You must be on its register to call yourself a physiotherapist in the UK.",
              "New UK graduates pay half for the first two years: £123.34 in total, or £61.67 a year.",
            ],
          },
          {
            heading: "CSP membership rates for 2027",
            paragraphs: [
              "The CSP is the professional body and trade union. Membership brings its insurance, advice and workplace support, so compare it with buying cover alone before you leave it out.",
              "A new graduate on both reduced rates pays £133.55 a year: £61.67 to the HCPC and £71.88 to the CSP.",
            ],
            table: {
              columns: ["CSP member type", "2027 rate per year"],
              rows: [
                ["Practising", "£480.84 (£40.07 a month)"],
                ["Overseas", "£300.48"],
                ["Non-practising", "£220.92"],
                ["Associate", "£149.52"],
                ["Graduate", "£71.88"],
                ["Student", "£49.92"],
              ],
            },
          },
          {
            heading: "Claim tax relief on both fees",
            paragraphs: [
              "HMRC gives relief on professional fees you must pay to do your job and on subscriptions to approved bodies. Its List 3 includes the HCPC and the CSP.",
              "Relief means you pay no tax on the amount. You get back your tax rate, not the full fee.",
              "Rates in Scotland differ from the two shown, so use your own tax band.",
            ],
            bullets: [
              "You can claim for the current tax year and the four before it.",
              "You cannot claim if your employer paid the fee or refunded you.",
              "Life membership does not qualify.",
              "If you file a Self Assessment return, claim there instead of using the separate form.",
            ],
            table: {
              columns: ["Your tax rate", "Calculation", "Back per year"],
              rows: [
                ["20%", "20% of £604.18", "£120.84"],
                ["40%", "40% of £604.18", "£241.67"],
              ],
            },
          },
          {
            heading: "Other costs for a self-employed physio",
            paragraphs: [
              "The Information Commissioner's Office charges a data protection fee when you hold patient records on a computer: £52 a year in the lowest tier, which covers most sole traders, and £78 in the next one.",
              "Insurers have their own conditions before they send you patients. Our guide lists [what Bupa, AXA and the others ask of a physio](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni).",
              "To set these costs against income, look at [what a private physio session costs in the UK](/guides/prix-seance-kine-prive-royaume-uni).",
            ],
          },
          {
            heading: "Where software fits in the budget",
            paragraphs: [
              "Exercise software is often the next yearly bill, from nothing to about £250. We compared the published prices in [exercise software for UK physios, in pounds](/guides/prix-logiciel-exercices-kine-royaume-uni).",
              "EasyPhysio is ours and costs the physio nothing. After a {trial}-day trial, the patient pays between €{low} and €{high} a month for the app. Details are on the page about [EasyPhysio in the UK](/en/home-exercise-software/uk).",
            ],
          },
        ],
        faq: [
          {
            q: "Is CSP membership compulsory for physiotherapists?",
            a: "No. Only HCPC registration is required by law. You do need professional indemnity cover to practise, and CSP membership is one way to have it.",
          },
          {
            q: "How much does HCPC registration cost in 2027?",
            a: "£246.68 for two years, which is £123.34 a year. New UK graduates pay £123.34 for their first two years.",
          },
          {
            q: "Can I claim tax back on HCPC and CSP fees?",
            a: "Yes, if you paid them yourself and you pay income tax. At the 20% rate, both fees together give back £120.84 a year.",
          },
          {
            q: "How far back can I claim?",
            a: "The current tax year and the four previous ones, provided you paid the fees yourself in each year.",
          },
        ],
        sources: [
          {
            label: "HCPC: renewal fees (read 25/12/2026)",
            url: "https://www.hcpc-uk.org/registration/registration-renewals/paying-your-fees-by-direct-debit/"
          },
          {
            label: "CSP: 2027 membership rates (read 25/12/2026)",
            url: "https://www.csp.org.uk/join-csp/2027-membership-rates"
          },
          {
            label: "GOV.UK: tax relief on professional fees (read 25/12/2026)",
            url: "https://www.gov.uk/tax-relief-for-employees/professional-fees-and-subscriptions"
          },
          {
            label: "GOV.UK: approved bodies, List 3 (read 25/12/2026)",
            url: "https://www.gov.uk/government/publications/professional-bodies-approved-for-tax-relief-list-3/approved-professional-organisations-and-learned-societies"
          },
          {
            label: "GOV.UK: data protection fee (read 25/12/2026)",
            url: "https://www.gov.uk/data-protection-register-notify-ico-personal-data"
          }
        ]
      }
    }
  },
  {
    slug: "envoyer-videos-patient-royaume-uni",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Royaume-Uni : envoyer des vidéos d'exercices à un patient",
        seoTitle:
          "Envoyer des vidéos à un patient au Royaume-Uni : règles",
        seoDescription:
          "Envoyer des vidéos à un patient au Royaume-Uni : ce que demandent le HCPC et le UK GDPR, un tableau pour choisir le bon canal et un message à recopier.",
        description:
          "Aucune règle du HCPC que nous avons lue n'interdit une application précise. La confidentialité et le dossier restent à votre charge.",
        summary:
          "Vous pouvez envoyer des vidéos d'exercices à un patient au Royaume-Uni : les standards du HCPC que nous avons lus n'interdisent ni n'approuvent aucune application. Vous devez protéger la confidentialité, garder une trace de l'envoi et avoir une base légale pour traiter des données de santé. Un outil de suivi permet de le montrer plus facilement qu'une messagerie personnelle.",
        sections: [
          {
            heading: "Quel canal choisir ?",
            paragraphs: [
              "Regardez d'abord la règle de votre employeur ou de votre cabinet : elle peut être plus stricte et elle s'impose à vous. Choisissez ensuite selon le contenu du message. Ce tableau est notre lecture, pas un classement officiel. Les textes britanniques utilisent le mot « physiotherapist » : nous disons kiné.",
              "La Chartered Society of Physiotherapy (CSP), l'organisation professionnelle britannique, précise que ses principes sur les réseaux sociaux valent aussi pour WhatsApp et Facebook Messenger.",
            ],
            table: {
              columns: ["Canal", "Point à vérifier", "Quand il peut convenir"],
              rows: [
                ["WhatsApp personnel", "Les conditions de WhatsApp interdisent l'usage non personnel sans son autorisation", "À écarter pour les patients"],
                ["Application WhatsApp Business", "Conditions séparées : vérifiez ce que le contrat prévoit pour les données de santé et où elles vont", "Seulement après cette vérification, avec l'accord du patient"],
                ["SMS", "Numéro toujours au patient, aperçu visible sur écran verrouillé", "Un rappel ou un lien, sans détail de santé"],
                ["E-mail professionnel", "Adresse vérifiée, pièce jointe transférable", "Un lien vers une vidéo protégée par connexion"],
                ["Application ou portail patient", "Contrat de sous-traitance, lieu des données, suppression, connexion", "Programmes et vidéos sur plusieurs semaines"],
                ["Fiche imprimée", "Aucun envoi numérique, mais la feuille peut se perdre", "Patient sans smartphone"],
              ],
            },
          },
          {
            heading: "Que disent les standards du HCPC ?",
            paragraphs: [
              "Le HCPC tient le registre des kinés britanniques. Ses standards de conduite ne nomment aucune application. Six points concernent directement l'envoi d'une vidéo.",
            ],
            table: {
              columns: ["Standard", "En bref"],
              rows: [
                ["2.10", "utiliser les réseaux de partage de médias de façon responsable"],
                ["2.12", "garder des limites professionnelles et protéger la vie privée"],
                ["5.1", "traiter les informations sur le patient comme confidentielles"],
                ["5.2", "ne les divulguer qu'avec accord ou dans les autres cas prévus"],
                ["10.1", "tenir des dossiers complets et exacts"],
                ["10.3", "protéger les dossiers contre la perte et l'accès indu"],
              ],
            },
          },
          {
            heading: "Que demande le UK GDPR ?",
            paragraphs: [
              "L'article 9 range les données de santé parmi les catégories particulières, qui exigent une condition supplémentaire. Le consentement en est une. Les soins en sont une autre, quand les données sont traitées par un professionnel tenu au secret ou sous sa responsabilité. Choisissez celle que vous retenez et écrivez-la.",
              "L'article 28 impose un contrat écrit avec tout prestataire qui traite ces données pour vous, par exemple le logiciel où vous déposez les vidéos. Ceci est un résumé, pas un avis juridique : faites valider votre façon de faire.",
            ],
          },
          {
            heading: "Un message à recopier",
            paragraphs: [
              "Exemple de texte, à adapter à votre cabinet et à votre notice d'information. Le patient britannique le recevra en anglais : la version anglaise de cette page en donne une.",
              "Le message ne cite ni pathologie ni partie du corps : un aperçu sur un téléphone verrouillé révèle peu de chose.",
            ],
            bullets: [
              "« Bonjour [prénom], ici [votre nom], du cabinet [nom]. »",
              "« Votre programme d'exercices est prêt. Ouvrez-le ici : [lien]. Une connexion vous sera demandée. »",
              "« Merci de ne pas transférer le lien ni les vidéos. »",
              "« Pour vos questions sur les exercices, répondez [où] aux horaires [heures]. Ce canal n'est pas surveillé pour les urgences. »",
              "« Dites-moi si vous préférez un autre moyen. »",
            ],
          },
          {
            heading: "Avant d'envoyer",
            paragraphs: [
              "Si vous filmez ou envoyez depuis votre téléphone, vérifiez que la vidéo n'est pas aussi enregistrée dans votre galerie ou une sauvegarde personnelle. Supprimez les copies inutiles une fois la vidéo rangée au bon endroit.",
            ],
            bullets: [
              "Séparez les vidéos de démonstration des vidéos du patient. Filmer un patient crée des données de santé en plus.",
              "Retirez le nom du patient et sa pathologie des noms de fichiers.",
              "Demandez l'accord avant de filmer quelqu'un et dites qui verra la vidéo.",
              "Notez au dossier ce que vous avez envoyé, quand et par quel canal.",
              "Demandez au prestataire où sont les données, le contrat de sous-traitance et la procédure de suppression.",
            ],
          },
          {
            heading: "Avec EasyPhysio",
            paragraphs: [
              "EasyPhysio, que nous éditons, montre au patient ses séances et ses vidéos dans un espace à connexion. L'outil contient environ 100 exercices filmés et vous pouvez ajouter vos vidéos : filmez un collègue ou vous-même avec son accord, pas le patient. Le patient coche ses séances, indique sa douleur et vous échangez des messages. Il n'y a pas d'appel vidéo.",
              "Le logiciel est gratuit pour le kiné. Le patient paie son accès, de {low} € à {high} € par mois après {trial} jours d'essai, et le prix de votre programme ({kine} € par mois par défaut, modifiable jusqu'à 0 €) est facturé à part. Les données sont hébergées en France chez un hébergeur certifié pour la santé au sens français, et le service d'identité de connexion est aux États-Unis. Cela ne prouve pas à lui seul que vous respectez vos obligations britanniques. Vous pouvez [essayer la démo](/demo) ou comparer les [prix des logiciels d'exercices au Royaume-Uni](/guides/prix-logiciel-exercices-kine-royaume-uni).",
              "Si le papier convient mieux au patient, nous proposons des [fiches d'exercices à imprimer](/fiches-patients). Pour un patient en France, voyez comment [envoyer des exercices en vidéo](/guides/envoyer-exercices-video-patient).",
            ],
          },
        ],
        faq: [
          {
            q: "Faut-il un accord écrit avant d'envoyer une vidéo par message ?",
            a: "Les standards du HCPC que nous avons lus n'exigent pas de signature. Noter au dossier le canal choisi par le patient permet de le montrer. La base légale au titre du UK GDPR est une autre question.",
          },
          {
            q: "Puis-je envoyer un lien YouTube au lieu de ma propre vidéo ?",
            a: "Le lien d'une vidéo publique ne contient pas en lui-même de donnée du patient. Vous restez responsable du choix du contenu, et le message qui l'accompagne reste confidentiel.",
          },
          {
            q: "Que faire si une vidéo part au mauvais destinataire ?",
            a: "Demandez-lui de la supprimer, notez les faits et prévenez le jour même la personne chargée de la protection des données. Elle décide s'il faut signaler l'incident à l'autorité ou au patient.",
          },
          {
            q: "Le patient peut-il m'envoyer une vidéo de son exercice ?",
            a: "Seulement par une voie que vous avez fixée à l'avance. Cette vidéo est une donnée de santé : dites qui la regardera, où elle est gardée et quand elle sera supprimée.",
          },
        ],
        sources: [
          {
            label: "HCPC : standards de conduite, de performance et d'éthique, en anglais (lu le 26/12/2026)",
            url: "https://www.hcpc-uk.org/standards/standards-of-conduct-performance-and-ethics/",
          },
          {
            label: "CSP : professionnalisme sur les réseaux sociaux, en anglais (lu le 26/12/2026)",
            url: "https://www.csp.org.uk/professional-clinical/professional-guidance/our-social-media-guidance-members/professionalism",
          },
          {
            label: "WhatsApp : conditions d'utilisation, en anglais (lu le 26/12/2026)",
            url: "https://www.whatsapp.com/legal/terms-of-service",
          },
          {
            label: "UK GDPR, article 9 (lu le 26/12/2026)",
            url: "https://www.legislation.gov.uk/eur/2016/679/article/9",
          },
          {
            label: "UK GDPR, article 28 (lu le 26/12/2026)",
            url: "https://www.legislation.gov.uk/eur/2016/679/article/28",
          },
        ],
      },
      en: {
        title:
          "Sending exercise videos to patients in the UK",
        seoTitle:
          "Sending exercise videos to patients in the UK: the rules",
        seoDescription:
          "Sending exercise videos to patients in the UK: what HCPC standards and UK GDPR ask, a table to choose a channel, and a message you can copy and adapt.",
        description:
          "No HCPC standard we read bans a particular app. You still answer for confidentiality and your records.",
        summary:
          "You can send exercise videos to a patient: the HCPC standards we read neither ban nor approve any app. You must protect confidentiality, keep a record of what you sent and have a lawful basis for handling health data. A tool built for patient follow-up makes this easier to show than a personal chat.",
        sections: [
          {
            heading: "Which channel should you use?",
            paragraphs: [
              "Check your employer's or clinic's policy first: it can be stricter than the rules below, and you are bound by it. Then choose by what the message contains. The table is our own reading, not an official ranking.",
              "The Chartered Society of Physiotherapy (CSP) says its social media principles also apply to messaging apps such as WhatsApp and Facebook Messenger.",
            ],
            table: {
              columns: ["Channel", "Point to check", "When it can fit"],
              rows: [
                ["Personal WhatsApp", "WhatsApp's terms bar non-personal use unless WhatsApp authorises it", "Avoid for patient work"],
                ["WhatsApp Business app", "Separate terms: check the contract for health data and where it goes", "Only after that check, with patient agreement"],
                ["Text message", "Number still the patient's, lock-screen preview visible", "A reminder or a link, with no health detail"],
                ["Work email", "Address checked, attachment can be forwarded", "A link to a video behind a login"],
                ["Patient app or portal", "Processor contract, data location, deletion, login", "Programmes and videos over several weeks"],
                ["Printed sheet", "No digital copy sent, but the sheet can be lost", "Patient without a smartphone"],
              ],
            },
          },
          {
            heading: "What do the HCPC standards say?",
            paragraphs: [
              "The HCPC standards of conduct, performance and ethics name no app. Six points apply directly when you send a video.",
            ],
            table: {
              columns: ["Standard", "In short"],
              rows: [
                ["2.10", "use media-sharing and social networks responsibly"],
                ["2.12", "keep professional boundaries and protect patient privacy"],
                ["5.1", "treat information about patients as confidential"],
                ["5.2", "disclose it only with permission or in the other listed cases"],
                ["10.1", "keep full, clear and accurate records"],
                ["10.3", "protect records from loss and inappropriate access"],
              ],
            },
          },
          {
            heading: "What does UK GDPR require?",
            paragraphs: [
              "Article 9 puts data concerning health in a special category, which needs an extra condition. Consent is one. Providing health care is another, when the data is handled by or under a professional bound by secrecy. Decide which one you rely on and write it down.",
              "Article 28 requires a written contract with any provider that processes the data for you, such as the software you upload videos to. This is a summary, not legal advice: have your own process checked.",
            ],
          },
          {
            heading: "A message you can copy",
            paragraphs: [
              "The message names no condition and no body part, so a preview on a locked phone gives little away.",
              "Example wording, to adapt to your practice and your privacy notice:",
            ],
            bullets: [
              "\"Hello [first name], it's [your name] from [clinic].\"",
              "\"Your exercise programme is ready. Open it here: [link]. You will need to sign in.\"",
              "\"Please don't forward the link or the videos.\"",
              "\"For questions about your exercises, reply [where] during [hours]. This is not monitored for emergencies.\"",
              "\"Tell me if you would rather receive this another way.\"",
            ],
          },
          {
            heading: "Before you press send",
            paragraphs: [
              "If you film or send from your own phone, check whether the video is also saved to your photo library or a personal cloud backup. Delete copies you don't need once the video is stored where it belongs.",
            ],
            bullets: [
              "Keep generic demonstration videos apart from videos of the patient. Filming a patient creates more health data to protect.",
              "Leave the patient's name and condition out of file names.",
              "Ask before you film anyone, and say who will see the video.",
              "Note in the record what you sent, when and by which channel.",
              "Ask the provider where data is kept, for the processor contract and how deletion works.",
            ],
          },
          {
            heading: "With EasyPhysio",
            paragraphs: [
              "EasyPhysio, which we make, shows patients their sessions and videos behind their own login. It has about 100 filmed exercises, and you can add your own videos: film a colleague or yourself with consent, not the patient. The patient marks sessions done and reports pain, and you can exchange messages. It does not do video calls.",
              "The software is free for the physio. The patient pays for access, from €{low} to €{high} a month after a {trial}-day trial, and your programme fee, €{kine} a month by default (you can set it to zero), is billed separately. Data is hosted in France by a host certified for health data under French rules, and the sign-in identity service is in the US. That does not by itself show that you meet your UK duties. See [what EasyPhysio offers UK physios](/en/home-exercise-software/uk), [try the demo](/demo) or compare [exercise software prices in the UK](/guides/prix-logiciel-exercices-kine-royaume-uni).",
              "If paper suits the patient better, we publish [printable patient handouts](/fiches-patients).",
            ],
          },
        ],
        faq: [
          {
            q: "Do I need written consent before sending a video by message?",
            a: "The HCPC standards we read do not ask for a signature. Recording the patient's choice of channel in the notes is a simple way to show it. The legal basis under UK GDPR is a separate question.",
          },
          {
            q: "Can I send a YouTube link instead of my own video?",
            a: "A link to a public video contains no patient data in itself. You remain responsible for choosing content that suits that patient, and the message around the link is still confidential.",
          },
          {
            q: "What should I do if a video goes to the wrong person?",
            a: "Ask them to delete it, record what happened and tell your data protection lead the same day. They decide whether it must be reported to the regulator or the patient.",
          },
          {
            q: "Can the patient send me a video of their own exercise?",
            a: "Only through a route you have decided on in advance. That video is health data: say who will watch it, where it is kept and when it will be deleted.",
          },
        ],
        sources: [
          {
            label: "HCPC: standards of conduct, performance and ethics (read 26/12/2026)",
            url: "https://www.hcpc-uk.org/standards/standards-of-conduct-performance-and-ethics/",
          },
          {
            label: "CSP: professionalism on social media (read 26/12/2026)",
            url: "https://www.csp.org.uk/professional-clinical/professional-guidance/our-social-media-guidance-members/professionalism",
          },
          {
            label: "WhatsApp: terms of service (read 26/12/2026)",
            url: "https://www.whatsapp.com/legal/terms-of-service",
          },
          {
            label: "UK GDPR, article 9 (read 26/12/2026)",
            url: "https://www.legislation.gov.uk/eur/2016/679/article/9",
          },
          {
            label: "UK GDPR, article 28 (read 26/12/2026)",
            url: "https://www.legislation.gov.uk/eur/2016/679/article/28",
          },
        ],
      }
    }
  },
  {
    slug: "frais-coru-physiotherapeute-irlande",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Physiothérapeute en Irlande : frais CORU et forfait déductible",
        seoTitle:
          "Frais CORU d'un physiothérapeute en Irlande et déduction",
        seoDescription:
          "Frais CORU d'un physiothérapeute en Irlande : 100 € par an, 410 € pour faire reconnaître un diplôme étranger, le coût des premières années et la déduction.",
        description:
          "La cotisation CORU coûte 100 € par an, et Revenue l'inclut dans le forfait de frais des physiothérapeutes.",
        summary:
          "En Irlande, les frais CORU d'un physiothérapeute sont de 100 € par an, à payer au plus tard le 30 septembre. Les 100 € de la demande d'inscription ne couvrent que le reste de l'année d'inscription en cours. Avec un diplôme étranger, français compris, ajoutez 410 € pour le faire reconnaître d'abord.",
        sections: [
          {
            heading: "Combien coûtent les frais CORU ?",
            paragraphs: [
              "CORU est l'organisme irlandais qui tient les registres des professions de santé et du social, dont celui des physiothérapeutes.",
              "CORU indique que la reconnaissance peut prendre jusqu'à 4 mois à partir du dossier jugé complet. La reconnaissance ne vaut pas inscription : il faut ensuite s'inscrire. Exercer sous le titre protégé sans être inscrit expose à des amendes.",
            ],
            table: {
              columns: ["Frais", "Montant", "Quand"],
              rows: [
                ["Reconnaissance d'un diplôme étranger", "410 €", "Une fois, avant de demander l'inscription"],
                ["Demande d'inscription", "100 €", "À la demande, couvre la fin de l'année en cours"],
                ["Renouvellement annuel", "100 €", "Au plus tard le 30 septembre"],
              ],
            },
          },
          {
            heading: "Ce que vous payez les premières années",
            paragraphs: [
              "Le mois d'arrivée compte, car l'année d'inscription court jusqu'au 30 septembre. Inscrit en juillet, vous repayez moins de trois mois plus tard. Ces exemples supposent des frais toujours à 100 € et une inscription effective le mois indiqué. Chaque total couvre jusqu'au 30 septembre 2030.",
              "Si vous choisissez votre date de départ, début octobre donne la plus longue couverture pour les premiers 100 €. Mais n'exercez pas sous le titre protégé en attendant octobre pour économiser une cotisation.",
            ],
            table: {
              columns: ["Exemple", "Paiements", "Total"],
              rows: [
                ["Diplôme irlandais, inscrit en juillet 2027", "100 € en juillet, puis 100 € en septembre 2027, 2028 et 2029", "400 €"],
                ["Diplôme irlandais, inscrit en octobre 2027", "100 € en octobre, puis 100 € en septembre 2028 et 2029", "300 €"],
                ["Diplôme français, inscrit en juillet 2027", "410 € de reconnaissance, puis comme en juillet", "810 €"],
                ["Diplôme français, inscrit en octobre 2027", "410 € de reconnaissance, puis comme en octobre", "710 €"],
              ],
            },
          },
          {
            heading: "Peut-on déduire les frais CORU des impôts ?",
            paragraphs: [
              "Un salarié le peut, par le forfait de frais (flat rate expense) des physiothérapeutes. La cotisation CORU y est incluse depuis 2023. Le forfait réduit le revenu imposable : vous récupérez votre taux d'imposition sur ce montant, pas le montant entier. Nos calculs appliquent les taux 2026 de 20 % et 40 %.",
              "Demandez la ligne qui correspond à votre situation, sans ajouter la cotisation une seconde fois. La demande passe par myAccount, ou par le formulaire Form 11 sur ROS si vous en déposez un.",
            ],
            table: {
              columns: ["Votre situation (salarié)", "Forfait 2026", "Impôt économisé à 20 %", "Impôt économisé à 40 %"],
              rows: [
                ["Uniformes à votre charge, achat et lavage, et vous payez CORU", "410 €", "82 €", "164 €"],
                ["Vous achetez les uniformes sans les laver vous-même, et vous payez CORU", "352 €", "70,40 €", "140,80 €"],
                ["Uniformes fournis, lavés par vous, et vous payez CORU", "158 €", "31,60 €", "63,20 €"],
                ["Vous payez seulement CORU", "100 €", "20 €", "40 €"],
                ["Uniformes fournis et lavés par l'hôpital", "64 €", "12,80 €", "25,60 €"],
              ],
            },
          },
          {
            heading: "Si vous êtes indépendant",
            paragraphs: [
              "Le manuel de Revenue indique que les frais statutaires CORU peuvent être déduits du bénéfice s'ils sont engagés entièrement et exclusivement pour l'activité. Il cite l'inscription initiale, les frais annuels et les frais de réinscription. Il ne parle pas des 410 € de reconnaissance : posez la question à votre comptable.",
            ],
          },
          {
            heading: "Si votre employeur paie",
            paragraphs: [
              "Si l'employeur vous rembourse, vous ne pouvez demander ni la déduction ni un forfait pour cette cotisation. Revenue ne traite pas ce remboursement comme un avantage imposable.",
              "L'employeur ne peut pas renouveler à votre place : le renouvellement comprend une déclaration personnelle. Vous payez, puis vous lui transmettez le reçu.",
            ],
          },
          {
            heading: "Renouveler sans incident",
            paragraphs: [
              "Ceci résume des pages publiques, ce n'est pas un conseil fiscal. Vérifiez votre cas avec Revenue ou un comptable.",
            ],
            bullets: [
              "Renouvelez dans le portail des inscrits, rubrique renouvellement, et payez par carte.",
              "Notez le 30 septembre avec un rappel plus tôt dans le mois.",
              "Gardez le reçu pour les impôts et l'employeur.",
              "En cas de non-paiement, le Conseil peut faire retirer votre nom du registre.",
            ],
          },
          {
            heading: "Autour de l'inscription",
            paragraphs: [
              "Avant de recruter ou d'adresser un patient, vous pouvez [vérifier l'inscription d'un physiothérapeute](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande). Si vous visez aussi le Royaume-Uni, voyez les [cotisations HCPC et CSP](/guides/cotisations-physiotherapeute-royaume-uni). Vos patients peuvent vous demander [ce qu'ils récupèrent sur leurs séances](/guides/remboursement-kine-irlande-impots-assurance).",
              "Pour les programmes à domicile, EasyPhysio, que nous éditons, est gratuit pour le kiné et payé par le patient. Il ne gère ni votre inscription ni vos impôts. Vous pouvez [essayer la démo](/demo).",
            ],
          },
        ],
        faq: [
          {
            q: "Faut-il payer CORU une année où l'on ne travaille pas ?",
            a: "Le renouvellement maintient votre nom au registre. Si vous arrêtez, consultez la page de CORU sur le retrait volontaire et la réinscription au lieu de simplement ne pas payer.",
          },
          {
            q: "CORU fait-il un tarif différent aux diplômés de l'Union européenne ?",
            a: "La page de CORU donne un seul montant de 410 € pour la reconnaissance d'un diplôme étranger. Elle n'en indique pas d'autre pour l'Union européenne.",
          },
          {
            q: "Le forfait de frais est-il versé sur mon compte ?",
            a: "Non. Il diminue le revenu sur lequel vous êtes imposé. L'effet dépend de l'impôt que vous payez réellement.",
          },
          {
            q: "Puis-je m'inscrire avant la reconnaissance de mon diplôme ?",
            a: "Non. CORU demande que le diplôme étranger soit reconnu avant la demande d'inscription.",
          },
        ],
        sources: [
          {
            label: "CORU : FAQ sur le renouvellement, en anglais (lu le 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/registration-faqs/registration-renewals-faqs/",
          },
          {
            label: "CORU : dates de renouvellement, en anglais (lu le 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/registration-renewals/renewal-dates-per-profession/",
          },
          {
            label: "CORU : FAQ sur les diplômes étrangers, en anglais (lu le 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/international-applicants/international-qualifications-faqs/",
          },
          {
            label: "Revenue : forfaits de frais 2020 à 2026, en anglais (lu le 26/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/documents/flat-rate-expenses.pdf",
          },
          {
            label: "Revenue : manuel 05-02-17, frais CORU, en anglais (lu le 26/12/2026)",
            url: "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-05/05-02-17.pdf",
          },
          {
            label: "Revenue : taux et tranches d'impôt, en anglais (lu le 26/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx",
          },
        ],
      },
      en: {
        title:
          "CORU fees for physiotherapists in Ireland and what you can deduct",
        seoTitle:
          "CORU fees for physiotherapists: cost and tax relief 2026",
        seoDescription:
          "CORU fees for physiotherapists: €100 a year, €410 to recognise a foreign qualification, the cost over your first years and the tax relief you can claim.",
        description:
          "CORU costs €100 a year, and Revenue builds that fee into the flat rate expense for physiotherapists.",
        summary:
          "CORU registration costs a physiotherapist €100 a year, due by 30 September. Your €100 application fee covers only the rest of the registration year in which you join. If you qualified outside Ireland, add €410 to have the qualification recognised first.",
        sections: [
          {
            heading: "How much are CORU fees?",
            paragraphs: [
              "CORU says recognition can take up to 4 months from the day your file is judged complete. Recognition is not registration: you still apply afterwards. Practising under the protected title without being registered can lead to fines.",
            ],
            table: {
              columns: ["Fee", "Amount", "When"],
              rows: [
                ["Recognition of an international qualification", "€410", "Once, before you apply to register"],
                ["Application for registration", "€100", "When you apply, covers the rest of that year"],
                ["Annual renewal", "€100", "By 30 September each year"],
              ],
            },
          },
          {
            heading: "What you pay over your first years",
            paragraphs: [
              "The month you join matters, because the registration year runs to 30 September. Join in July and you pay again within three months. These are examples: they assume the fee stays at €100 and that you are registered in the month shown. Each total takes you to 30 September 2030.",
              "If you can choose your start date, early October gives the most cover for the first €100. Don't work under the title while waiting just to save a fee.",
            ],
            table: {
              columns: ["Example", "Payments", "Total"],
              rows: [
                ["Irish qualification, joins July 2027", "€100 in July, then €100 in September 2027, 2028 and 2029", "€400"],
                ["Irish qualification, joins October 2027", "€100 in October, then €100 in September 2028 and 2029", "€300"],
                ["Foreign qualification, joins July 2027", "€410 recognition, then the same as July", "€810"],
                ["Foreign qualification, joins October 2027", "€410 recognition, then the same as October", "€710"],
              ],
            },
          },
          {
            heading: "Can I claim CORU fees back on tax?",
            paragraphs: [
              "Employees can, through Revenue's flat rate expense allowance for physiotherapists. The CORU fee has been built into it since 2023. The allowance comes off your taxable income, so you get back your tax rate on it, not the whole amount. Our figures apply the 2026 rates of 20% and 40%.",
              "Claim the line that matches your situation, not the fee a second time on top. Claims go through myAccount, or on Form 11 through ROS if you file one.",
            ],
            table: {
              columns: ["Your situation (employee)", "2026 allowance", "Tax saved at 20%", "Tax saved at 40%"],
              rows: [
                ["You supply and launder uniforms and pay CORU", "€410", "€82", "€164"],
                ["You supply uniforms, don't launder them, and pay CORU", "€352", "€70.40", "€140.80"],
                ["You launder supplied uniforms and pay CORU", "€158", "€31.60", "€63.20"],
                ["You only pay CORU", "€100", "€20", "€40"],
                ["Uniforms supplied and laundered by the hospital", "€64", "€12.80", "€25.60"],
              ],
            },
          },
          {
            heading: "If you are self-employed",
            paragraphs: [
              "Revenue's manual says CORU statutory registration fees may be deducted from business profits where they are incurred wholly and exclusively for the practice. The manual names the initial registration fee, annual fees and restoration fees. It does not mention the €410 recognition fee, so ask your accountant about that one.",
            ],
          },
          {
            heading: "If your employer pays the fee",
            paragraphs: [
              "If your employer reimburses you, you can claim neither the fee nor an allowance for that fee. Revenue does not treat the reimbursement as a taxable benefit.",
              "An employer cannot renew for you: renewal includes a declaration that only you can make. You pay, then send your receipt for repayment.",
            ],
          },
          {
            heading: "Renewing without trouble",
            paragraphs: [
              "This is a summary of public pages, not tax advice. Check your own case with Revenue or an accountant.",
            ],
            bullets: [
              "Renew in the registrant portal, under renewal and restoration, and pay by debit or credit card.",
              "Put 30 September in your calendar with a reminder earlier in the month.",
              "Keep the receipt with your tax and employer records.",
              "If you don't pay, the Council may direct that your name be removed from the register.",
            ],
          },
          {
            heading: "Around your registration",
            paragraphs: [
              "Before hiring or referring, you can [check a physiotherapist's registration](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande). If you practise in the UK too, see [HCPC and CSP fees](/guides/cotisations-physiotherapeute-royaume-uni). Your patients may ask [what they can claim back on physiotherapy](/guides/remboursement-kine-irlande-impots-assurance).",
              "For home programmes, EasyPhysio, which we make, is free for the physio and paid by the patient. It does not handle your registration or your tax: [see what it does for physios in Ireland](/en/home-exercise-software/ireland).",
            ],
          },
        ],
        faq: [
          {
            q: "Do I pay CORU fees if I am not working this year?",
            a: "The renewal fee keeps your name on the register. If you stop, look at CORU's page on removal on request and restoration rather than simply not paying.",
          },
          {
            q: "Does CORU charge the same fee to EU-trained physiotherapists?",
            a: "CORU's page gives a single €410 fee for recognising an international qualification. It does not list a different amount for EU qualifications.",
          },
          {
            q: "Is the flat rate expense paid into my bank account?",
            a: "No. It reduces the income you are taxed on. The effect depends on the tax you actually pay.",
          },
          {
            q: "Can I register before my qualification is recognised?",
            a: "No. CORU says an international qualification must be recognised before you apply for registration.",
          },
        ],
        sources: [
          {
            label: "CORU: renewal FAQs (read 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/registration-faqs/registration-renewals-faqs/",
          },
          {
            label: "CORU: renewal dates per profession (read 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/registration-renewals/renewal-dates-per-profession/",
          },
          {
            label: "CORU: international qualifications FAQs (read 26/12/2026)",
            url: "https://www.coru.ie/health-and-social-care-professionals/registration/international-applicants/international-qualifications-faqs/",
          },
          {
            label: "Revenue: flat rate expense allowances 2020 to 2026 (read 26/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/documents/flat-rate-expenses.pdf",
          },
          {
            label: "Revenue: manual 05-02-17, CORU fees (read 26/12/2026)",
            url: "https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-05/05-02-17.pdf",
          },
          {
            label: "Revenue: tax rates, bands and reliefs (read 26/12/2026)",
            url: "https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx",
          },
        ],
      }
    }
  },
  {
    slug: "logiciel-exercices-kine-inde",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Logiciel d'exercices kiné en Inde : les prix en roupies",
        seoTitle:
          "Logiciel d'exercices kiné en Inde : les prix en roupies",
        summary:
          "Payés au mois, les logiciels de cabinet indiens que nous avons lus coûtent de 699 à 1 099 roupies ; un engagement de douze mois peut revenir moins cher. Les outils d'exercices étrangers se paient en dollars ou en livres. EasyPhysio, que nous éditons, est gratuit pour le kiné, mais n'a ni langue indienne ni facturation de cabinet.",
        description:
          "Les prix affichés par des éditeurs indiens et étrangers, un calcul sur un an pour un kiné seul et les questions à poser avant de payer.",
        seoDescription:
          "Logiciel d'exercices kiné en Inde : prix en roupies de quatre éditeurs, outils étrangers en dollars ou en livres, calcul sur un an et questions à poser.",
        faq: [
          {
            q: "Existe-t-il un logiciel de kinésithérapie gratuit en Inde ?",
            a: "PlusPhysio affiche une formule gratuite jusqu'à 10 dossiers, PhysioDesk pour 3 patients et Rehab Guru pour 6 clients. EasyPhysio est gratuit pour le kiné, et c'est le patient qui paie l'accès.",
          },
          {
            q: "Existe-t-il un logiciel d'exercices en hindi ?",
            a: "Nous n'avons trouvé aucune langue indienne sur les pages lues. EasyPhysio n'en a pas non plus.",
          },
          {
            q: "Ces prix comprennent-ils la GST ?",
            a: "PhysioCare PMS indique que son prix la comprend. Les autres pages indiennes lues ne le disent pas : demandez le montant final.",
          },
          {
            q: "Peut-on envoyer des vidéos d'exercices sans logiciel ?",
            a: "Oui, par messagerie, mais vous suivez alors les séances et la douleur à la main. Notre guide pour [envoyer des exercices en vidéo](/guides/envoyer-exercices-video-patient) compare les solutions.",
          },
        ],
        sections: [
          {
            heading: "Les prix des logiciels indiens en roupies",
            paragraphs: [
              "Ce sont les prix affichés sur la page de chaque éditeur le 26 décembre 2026. Plusieurs de ces produits sont surtout des logiciels de cabinet : dossiers, factures et rendez-vous. La GST est la taxe indienne sur les ventes.",
              "SmartPT affiche aussi 2 299 roupies pour 3 mois et 3 990 pour 6 mois, et dit que les programmes à domicile sont personnalisables. Les trois autres pages lues n'annoncent pas clairement de programme d'exercices à domicile : posez la question avant d'acheter.",
            ],
            table: {
              columns: ["Logiciel", "Prix affiché", "Limites et taxe indiquées"],
              rows: [
                ["PlusPhysio Basic", "Gratuit", "1 utilisateur, jusqu'à 10 dossiers patients"],
                ["PlusPhysio Standard", "9 948 roupies par an (829 par mois)", "4 utilisateurs, 4 000 patients ; GST non précisée"],
                ["PlusPhysio Premium", "24 900 roupies par an", "10 utilisateurs, 12 000 patients ; GST non précisée"],
                ["SmartPT", "1 099 roupies pour 1 mois, 5 999 pour 12 mois", "Aucune limite de patients affichée ; GST non précisée"],
                ["PhysioCare PMS", "699 roupies par mois", "Patients illimités, GST comprise, 10 jours d'essai"],
                ["Adrine Clinic", "999 roupies par mois", "Patients illimités ; GST non précisée"],
              ],
            },
          },
          {
            heading: "Les logiciels étrangers, en dollars ou en livres",
            paragraphs: [
              "Aucune de ces pages ne mentionne de langue indienne. Votre banque peut ajouter des frais de change aux prix en devise étrangère.",
            ],
            table: {
              columns: ["Logiciel", "Prix affiché", "Ce que dit la page"],
              rows: [
                ["PhysioDesk", "Gratuit pour 3 patients, puis 15, 25 ou 40 US$ par mois", "Bibliothèque et programmes à domicile dans chaque formule"],
                ["Rehab My Patient", "À partir de 11,42 £ par mois pour une personne", "Plus de 5 500 exercices, 14 jours d'essai"],
                ["Rehab Guru", "10 ou 20 £ par mois, taxes en plus", "Formule gratuite pour 6 clients"],
                ["SimpleSet", "14,24 US$ par utilisateur et par mois", "14 jours d'essai, carte exigée"],
                ["Physitrack", "23,99 US$ par mois pour un praticien", "2 semaines d'essai, plus de 18 000 exercices"],
              ],
            },
          },
          {
            heading: "Exemple : un an pour un kiné seul",
            paragraphs: [
              "Exemple : un kiné qui paie douze mois, aux prix ci-dessus. Les taxes non affichées par un éditeur ne sont pas ajoutées.",
              "Payer SmartPT à l'année coûte 7 189 roupies de moins que douze mois payés un par un.",
            ],
            table: {
              columns: ["Option", "Calcul", "Un an"],
              rows: [
                ["SmartPT, formule 12 mois", "un paiement", "5 999 roupies"],
                ["PhysioCare PMS", "12 × 699", "8 388 roupies"],
                ["PlusPhysio Standard", "un paiement annuel", "9 948 roupies"],
                ["Adrine Clinic", "12 × 999", "11 988 roupies"],
                ["SmartPT, au mois", "12 × 1 099", "13 188 roupies"],
              ],
            },
          },
          {
            heading: "Logiciel de cabinet ou application d'exercices ?",
            paragraphs: [
              "Si vous avez besoin de factures, d'agenda et de dossiers, prenez un logiciel de cabinet. EasyPhysio n'en fait pas. Il fait une seule chose : le programme d'exercices à domicile, avec environ 100 exercices filmés et vos propres vidéos, les séances cochées, le retour sur la douleur et la messagerie. Il marche dans le navigateur, en anglais, français, allemand, néerlandais et japonais.",
              "Il est gratuit pour vous, sans limite de patients. Le patient paie l'accès : {trial} jours d'essai gratuit, puis {low} € à {high} € par mois, en euros. En Inde, vous ne pouvez pas y facturer de forfait de programme, car notre prestataire de paiement ne peut pas y verser d'argent aux kinés. Les données de santé sont hébergées en France et la connexion est gérée par un service situé aux États-Unis. Voyez [la démo](/demo) et [comment fonctionne un programme à domicile](/guides/programme-exercices-domicile-patient).",
            ],
          },
          {
            heading: "Les questions à envoyer à un éditeur avant de payer",
            paragraphs: [
              "Pour les données, lisez [les règles sur les données des patients en Inde](/guides/donnees-patients-physiotherapie-inde). Pour l'inscription, voyez [l'enregistrement NCAHP](/guides/enregistrement-ncahp-physiotherapeutes). Pour commencer sans formule payante, comparez les [logiciels d'exercices gratuits](/guides/logiciel-exercices-kine-gratuit).",
              "Recopiez-les dans votre e-mail ou votre message. Envoyez-les en anglais à un éditeur indien.",
            ],
            bullets: [
              "La GST est-elle comprise et aurai-je une facture avec GST ?",
              "Mon patient voit-il les exercices sur téléphone, avec vidéo ?",
              "Puis-je ajouter mes propres vidéos ?",
              "Dans quelles langues le patient lit-il l'application ?",
              "Où sont stockées les données, et puis-je les exporter et les supprimer ?",
              "Que deviennent les données de mes patients si j'arrête de payer ?",
            ],
          },
        ],
        sources: [
          {
            label: "PlusPhysio : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.plusphysio.com/pricing",
          },
          {
            label: "SmartPT : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.smartpt.in/pricing",
          },
          {
            label: "PhysioCare PMS : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://physiocarepms.com/pricing",
          },
          {
            label: "Adrine : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://adrine.in/pricing",
          },
          {
            label: "PhysioDesk : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://physiodesk.org/pricing",
          },
          {
            label: "Rehab My Patient : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "Rehab Guru : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.rehabguru.com/pricing",
          },
          {
            label: "SimpleSet : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Physitrack : tarifs, en anglais (lu le 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
        ],
      },
      en: {
        title:
          "Physiotherapy exercise software in India: prices in rupees",
        seoTitle:
          "Physiotherapy exercise software in India: prices 2026",
        summary:
          "Paid month by month, the Indian practice software we read costs ₹699 to ₹1,099; a twelve-month plan can be cheaper. Foreign exercise tools are billed in dollars or pounds. EasyPhysio, which we make, is free for the physiotherapist, but it has no Indian language and no clinic billing.",
        description:
          "Prices shown by Indian and foreign vendors, a one-year cost calculation for a solo physiotherapist, and the questions to ask before paying.",
        seoDescription:
          "Physiotherapy exercise software in India: rupee prices from four vendors, foreign tools in dollars or pounds, a yearly cost example and what to ask first.",
        faq: [
          {
            q: "Is there free physiotherapy software in India?",
            a: "PlusPhysio shows a free plan for up to 10 patient records, PhysioDesk one for 3 patients and Rehab Guru one for 6 clients. EasyPhysio is free for the physiotherapist, and the patient pays for access.",
          },
          {
            q: "Is there physiotherapy exercise software in Hindi?",
            a: "We found no Indian language on the pages we read. EasyPhysio has none either.",
          },
          {
            q: "Do these prices include GST?",
            a: "PhysioCare PMS says its price includes GST. The other Indian pages we read do not say, so ask for the final amount.",
          },
          {
            q: "Can I send exercise videos without any software?",
            a: "Yes, by messaging app, but you then track sessions and pain by hand. Our guide on [sending exercise videos](/guides/envoyer-exercices-video-patient) compares the ways.",
          },
        ],
        sections: [
          {
            heading: "Indian physiotherapy software prices in rupees",
            paragraphs: [
              "These are the prices on each vendor's own page on 26 December 2026. Several of these products are mainly clinic software for records, billing and appointments.",
              "SmartPT also lists ₹2,299 for 3 months and ₹3,990 for 6 months, and says home exercise programmes can be customised. The other three pages we read do not clearly list a home exercise programme, so ask before buying.",
            ],
            table: {
              columns: ["Software", "Price shown", "Limits and tax as stated"],
              rows: [
                ["PlusPhysio Basic", "Free", "1 user, up to 10 patient records"],
                ["PlusPhysio Standard", "₹9,948 a year (₹829 a month)", "4 users, 4,000 patients; GST not stated"],
                ["PlusPhysio Premium", "₹24,900 a year", "10 users, 12,000 patients; GST not stated"],
                ["SmartPT", "₹1,099 for 1 month, ₹5,999 for 12 months", "No patient limit shown; GST not stated"],
                ["PhysioCare PMS", "₹699 a month", "Unlimited patients, GST included, 10-day free trial"],
                ["Adrine Clinic", "₹999 a month", "Unlimited patients; GST not stated"],
              ],
            },
          },
          {
            heading: "Foreign exercise software, priced in dollars or pounds",
            paragraphs: [
              "None of the pages above mentions an Indian language. Your bank may add exchange fees on foreign prices.",
            ],
            table: {
              columns: ["Software", "Price shown", "What the page says"],
              rows: [
                ["PhysioDesk", "Free for 3 patients, then US$15, 25 or 40 a month", "Exercise library and home programmes on every plan"],
                ["Rehab My Patient", "From £11.42 a month for one person", "5,500+ exercises, 14-day trial"],
                ["Rehab Guru", "£10 or £20 a month, taxes extra", "Free plan for 6 clients"],
                ["SimpleSet", "US$14.24 per seat a month", "14-day trial, card required"],
                ["Physitrack", "US$23.99 a month for one practitioner", "2-week trial, 18,000+ exercises"],
              ],
            },
          },
          {
            heading: "Example: one year for a solo physiotherapist",
            paragraphs: [
              "Example: one physiotherapist, paying for twelve months, using the prices above. Taxes not shown by a vendor are not added.",
              "Paying SmartPT for a year costs ₹7,189 less than paying month by month for twelve months.",
            ],
            table: {
              columns: ["Option", "Calculation", "One year"],
              rows: [
                ["SmartPT, 12-month plan", "one payment", "₹5,999"],
                ["PhysioCare PMS", "12 × 699", "₹8,388"],
                ["PlusPhysio Standard", "one annual payment", "₹9,948"],
                ["Adrine Clinic", "12 × 999", "₹11,988"],
                ["SmartPT, month by month", "12 × 1,099", "₹13,188"],
              ],
            },
          },
          {
            heading: "Clinic software or a home exercise app?",
            paragraphs: [
              "If you need bills, appointments and patient records, choose clinic software. EasyPhysio does not have them. It does one job: the exercise programme at home, with about 100 filmed exercises plus your own videos, sessions marked done, pain feedback and messages. It works in the browser, in English, French, German, Dutch and Japanese.",
              "It is free for you with unlimited patients. Your patient pays for access: a {trial}-day free trial, then €{low} to €{high} a month, in euros. You cannot charge a programme fee through it in India, because our payment provider cannot pay physiotherapists there. Health data is hosted in France and sign-in is handled by a service in the United States. See [the demo](/demo) and [the India page](/en/home-exercise-software/india).",
            ],
          },
          {
            heading: "Questions to send a vendor before paying",
            paragraphs: [
              "For the data questions, read [patient data rules for physiotherapists in India](/guides/donnees-patients-physiotherapie-inde). For registration, see [NCAHP registration](/guides/enregistrement-ncahp-physiotherapeutes). To start with no paid plan, compare [free exercise software](/guides/logiciel-exercices-kine-gratuit).",
              "Copy this into your email or WhatsApp message.",
            ],
            bullets: [
              "Is GST included in the price, and will I get a GST invoice?",
              "Can my patient see the exercises on a phone, with video?",
              "Can I upload my own videos?",
              "Which languages does the patient see?",
              "Where is patient data stored, and can I export and delete it?",
              "What happens to my patients' data if I stop paying?",
            ],
          },
        ],
        sources: [
          {
            label: "PlusPhysio: pricing (read 26/12/2026)",
            url: "https://www.plusphysio.com/pricing",
          },
          {
            label: "SmartPT: pricing (read 26/12/2026)",
            url: "https://www.smartpt.in/pricing",
          },
          {
            label: "PhysioCare PMS: pricing (read 26/12/2026)",
            url: "https://physiocarepms.com/pricing",
          },
          {
            label: "Adrine: pricing (read 26/12/2026)",
            url: "https://adrine.in/pricing",
          },
          {
            label: "PhysioDesk: pricing (read 26/12/2026)",
            url: "https://physiodesk.org/pricing",
          },
          {
            label: "Rehab My Patient: pricing (read 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "Rehab Guru: pricing (read 26/12/2026)",
            url: "https://www.rehabguru.com/pricing",
          },
          {
            label: "SimpleSet: pricing (read 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Physitrack: pricing (read 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
        ],
      },
    },
  },
  {
    slug: "donnees-patients-physiotherapie-inde",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Inde : données de santé des patients et logiciel hébergé à l'étranger",
        seoTitle:
          "Données de patients en Inde : un logiciel à l'étranger ?",
        summary:
          "Oui, un kinésithérapeute en Inde peut utiliser un logiciel qui stocke les données à l'étranger. Les règles de 2011 l'autorisent si la protection est la même et si le transfert est nécessaire à un contrat ou accepté par le patient. La loi de 2023 permet au gouvernement de bloquer certains pays. Nous n'avons trouvé aucune liste au 25 décembre 2026.",
        description: "Ce que disent les règles de 2011 et la loi DPDP de 2023 pour un physiothérapeute indien qui utilise un logiciel hébergé hors d'Inde.",
        seoDescription:
          "Les données de patients en Inde peuvent être stockées à l'étranger sous conditions : même protection, et contrat ou accord. Calendrier, modèle et questions.",
        faq: [
          {
            q: "Les données de patients doivent-elles rester en Inde ?",
            a: "Aucune règle générale que nous ayons lue ne l'impose. Les règles de 2011 autorisent le transfert avec une protection équivalente et un contrat ou un accord. La loi de 2023 permet au gouvernement de restreindre certains pays.",
          },
          {
            q: "Une vidéo envoyée par WhatsApp est-elle concernée ?",
            a: "Un message qui dit quelque chose de la santé d'un patient contient une information de santé. Notre guide sur [l'envoi de vidéos d'exercices](/guides/envoyer-exercices-video-patient) dit ce qu'il faut éviter d'écrire.",
          },
          {
            q: "La certification HDS française compte-t-elle en Inde ?",
            a: "Elle montre que l'hébergeur a été audité pour les données de santé en France. Ce n'est pas une certification indienne et elle ne remplace pas l'accord du patient.",
          },
          {
            q: "Quand la loi de 2023 s'applique-t-elle entièrement ?",
            a: "Ses règles entrent en vigueur par étapes. Les principales obligations sont attendues vers la mi-mai 2027 : vérifiez le texte officiel avant cette date.",
          },
        ],
        sections: [
          {
            heading: "Les données de patients peuvent-elles sortir de l'Inde ?",
            paragraphs: [
              "Oui, sous conditions. Les règles de 2011 classent les informations de santé parmi les données sensibles. Elles autorisent un transfert vers un autre pays si deux critères sont remplis.",
              "Dans un cabinet, l'accord écrit est le critère le plus simple à prouver. Gardez-le dans le dossier du patient.",
            ],
            bullets: [
              "Le destinataire protège les données au même niveau que ce qu'exigent les règles de 2011.",
              "Le transfert est nécessaire à un contrat légal avec la personne, ou la personne l'a accepté.",
            ],
          },
          {
            heading: "Quelle loi s'applique, et quand ?",
            paragraphs: [
              "Deux textes se superposent tant que le plus récent n'est pas entièrement en vigueur. Appliquez aujourd'hui les règles de 2011 et préparez la loi de 2023.",
              "Revérifiez cette liste avant de signer un contrat d'un an : un avis officiel peut changer la réponse.",
            ],
            table: {
              columns: ["Texte", "Ce qu'il dit des transferts à l'étranger", "Où il en est"],
              rows: [
                ["Règles de 2011 sur les données sensibles", "même protection, plus contrat ou accord", "s'appliquent aujourd'hui"],
                ["Loi de 2023 sur les données personnelles (DPDP Act)", "autorisés, sauf vers les pays restreints par le gouvernement", "principales obligations attendues vers la mi-mai 2027"],
                ["Liste des pays restreints", "nommerait les pays bloqués", "aucune trouvée au 25 décembre 2026"],
              ],
            },
          },
          {
            heading: "Que demander à l'éditeur du logiciel ?",
            paragraphs: [
              "Envoyez ces questions par e-mail, pour garder les réponses par écrit.",
              "Un éditeur incapable de nommer le pays d'hébergement a répondu à la question.",
            ],
            bullets: [
              "Dans quel pays et chez quel hébergeur sont stockées les données de santé ?",
              "La connexion est-elle gérée par une autre société, dans un autre pays ?",
              "Qui, dans l'entreprise, peut ouvrir un dossier, et cet accès est-il enregistré ?",
              "Pouvez-vous exporter et supprimer les données d'un seul patient, et en combien de temps ?",
              "Signez-vous un contrat écrit de protection des données ?",
              "Sous quel délai me prévenez-vous d'une fuite de données ?",
            ],
          },
          {
            heading: "Comment formuler l'accord du patient ?",
            paragraphs: [
              "Dites ce qui est stocké, où et pourquoi, en un court paragraphe et dans une langue que le patient lit. Voici un exemple rédigé par nous. Faites-le vérifier par votre conseil avant de l'utiliser.",
              "« J'accepte que mon nom, mon programme d'exercices et mes notes de douleur soient stockés par [logiciel] sur des serveurs en [pays], pour que mon kinésithérapeute suive mes exercices à la maison. Je peux retirer cet accord à tout moment en écrivant au cabinet. »",
            ],
          },
          {
            heading: "Et EasyPhysio ?",
            paragraphs: [
              "EasyPhysio est notre outil, et voici ses limites. Les données de santé sont stockées en France, chez un hébergeur certifié pour les données de santé selon le droit français (HDS). Ce certificat est français : ce n'est pas l'agrément d'une autorité indienne. La connexion est gérée par une société aux États-Unis, qui ne reçoit aucune donnée de santé.",
              "Nous n'avons pas encore publié de contrat de protection des données. Écrivez à contact@easyphysio.fr avant d'inviter un vrai patient. En attendant, la [démo](/demo) utilise des patients inventés.",
              "La [page Inde](/en/home-exercise-software/india) (en anglais) donne les prix locaux. Pour comparer les outils, voyez notre guide des [logiciels d'exercices en Inde](/guides/logiciel-exercices-kine-inde). S'il vous reste à vous inscrire, lisez celui sur le [portail NCAHP](/guides/enregistrement-ncahp-physiotherapeutes).",
              "Cette page informe et ne remplace pas un conseil juridique.",
            ],
          },
        ],
        sources: [
          { label: "Règles IT sur les données sensibles, 2011, copie de l'OMPI (lu le 25/12/2026)", url: IN_SPDI },
          { label: "Digital Personal Data Protection Act, 2023, India Code (lu le 25/12/2026)", url: IN_DPDP },
        ],
      },
      en: {
        title: "India: patient health data in software hosted abroad",
        seoTitle:
          "Patient data in India: can your software store it abroad?",
        summary:
          "Yes, an Indian physiotherapist can use software that stores patient data abroad. The 2011 rules allow it if the data gets the same level of protection and the transfer is needed for a contract or the patient has agreed. The 2023 Act lets the government block named countries. We found no such list on 25 December 2026.",
        description: "What India's 2011 rules and the DPDP Act, 2023 say for a physiotherapist using software hosted outside India.",
        seoDescription:
          "Patient data in India may be stored abroad if the 2011 rules are met: same protection and a contract or consent. Timeline, sample wording and vendor checklist.",
        faq: [
          {
            q: "Is patient data required to stay in India?",
            a: "No general rule we read requires it. The 2011 rules allow a transfer with the same level of protection and a contract or consent. The government may restrict named countries under the 2023 Act.",
          },
          {
            q: "Is a WhatsApp video covered by these rules?",
            a: "A message that says something about a patient's health contains health information. Our guide on [sending exercise videos](/guides/envoyer-exercices-video-patient) lists what to leave out.",
          },
          {
            q: "Does French HDS certification count in India?",
            a: "It shows that the host was audited for health data in France. It is not an Indian certification and does not replace the patient's consent.",
          },
          {
            q: "When does the 2023 Act fully apply?",
            a: "The rules start in stages. The main duties are expected around mid-May 2027, so check the official text before that date.",
          },
        ],
        sections: [
          {
            heading: "Can patient data leave India?",
            paragraphs: [
              "Yes, under conditions. The information technology rules of 2011 treat health information as sensitive personal data. They allow a transfer to another country when two tests are met.",
              "In a physiotherapy clinic, written consent is the simpler test to prove. Keep it with the patient's file.",
            ],
            bullets: [
              "The recipient gives the data the same level of protection as the 2011 rules require.",
              "The transfer is needed to carry out a lawful contract with the person, or the person has consented to it.",
            ],
          },
          {
            heading: "Which law applies, and when?",
            paragraphs: [
              "Two texts overlap until the newer one is fully in force. For now, plan for the 2011 rules and prepare for the 2023 Act.",
              "Check the list again before you sign a yearly contract, because a notification can change the answer.",
            ],
            table: {
              columns: ["Text", "What it says about transfers abroad", "Where it stands"],
              rows: [
                ["2011 rules on sensitive data", "same protection, plus contract or consent", "apply today"],
                ["Digital Personal Data Protection Act 2023", "allowed, except to countries the government restricts", "main duties expected around mid-May 2027"],
                ["List of restricted countries", "would name the blocked countries", "none found on 25 December 2026"],
              ],
            },
          },
          {
            heading: "What should you ask the vendor?",
            paragraphs: [
              "A vendor who cannot name the hosting country has answered the question.",
              "Send these questions by e-mail, so that you have the answers in writing.",
            ],
            bullets: [
              "In which country, and with which hosting company, is the health data stored?",
              "Is sign-in handled by another company, in another country?",
              "Who inside the company can open a patient file, and is that access logged?",
              "Can you export and delete one patient's data, and how long does it take?",
              "Will you sign a written data protection agreement?",
              "How soon will you tell me about a data breach?",
            ],
          },
          {
            heading: "How do you word the patient's consent?",
            paragraphs: [
              "Say what is stored, where and why, in one short paragraph in a language the patient reads. This is an example we wrote. Have it checked by your adviser before you use it.",
              "\"I agree that my name, my exercise programme and my pain scores are stored by [software] on servers in [country], so that my physiotherapist can follow my exercises at home. I can withdraw this agreement at any time by writing to the clinic.\"",
            ],
          },
          {
            heading: "What about EasyPhysio?",
            paragraphs: [
              "EasyPhysio is our tool, and these are its limits. Health data is stored in France, with a host certified for health data under French law. That certificate is French: it is not an approval by an Indian authority. Sign-in is handled by a company in the United States, which receives no health data.",
              "We have not published a data protection agreement yet. Write to contact@easyphysio.fr before you invite a real patient. Until then, the [demo](/demo) uses invented patients.",
              "The [India page](/en/home-exercise-software/india) gives local prices. To compare tools, see our guide to [exercise software in India](/guides/logiciel-exercices-kine-inde). If you still have to register, read our guide to the [NCAHP portal](/guides/enregistrement-ncahp-physiotherapeutes).",
              "This page is general information and not legal advice.",
            ],
          },
        ],
        sources: [
          { label: "IT rules on sensitive personal data, 2011, WIPO copy (read 25/12/2026)", url: IN_SPDI },
          { label: "Digital Personal Data Protection Act, 2023, India Code (read 25/12/2026)", url: IN_DPDP },
        ],
      },
    },
  },
  {
    slug: "enregistrement-ncahp-physiotherapeutes",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Inde : s'enregistrer comme physiothérapeute sur Swasthya Sangam (NCAHP)",
        seoTitle:
          "Inscription NCAHP des kinésithérapeutes en Inde (2026)",
        summary:
          "En Inde, les kinésithérapeutes s'inscrivent sur le portail Swasthya Sangam, ouvert le 7 décembre 2026 pour l'Himachal Pradesh, le Gujarat et le Karnataka. Trois États sont ouverts ; les Indiens diplômés en Inde remplissent le formulaire R-1. L'inscription dure cinq ans. Nous n'avons trouvé ni tarif ni date limite au 25 décembre 2026.",
        description: "Qui est concerné, dans quels États le portail fonctionne, quelles pièces préparer et ce que la loi de 2021 dit de l'exercice indépendant.",
        seoDescription:
          "L'inscription NCAHP des kinésithérapeutes a ouvert le 7 décembre 2026 dans trois États indiens. Formulaire, documents à préparer et points non publiés.",
        faq: [
          {
            q: "Combien de temps l'inscription NCAHP est-elle valable ?",
            a: "Cinq ans pour l'inscription ordinaire faite avec le formulaire R-1.",
          },
          {
            q: "L'inscription est-elle ouverte dans tous les États ?",
            a: "Non. Au 25 décembre 2026, le portail couvrait l'Himachal Pradesh, le Gujarat et le Karnataka. Là où aucun conseil d'État ne fonctionne, l'inscription directe au registre central est possible.",
          },
          {
            q: "Quelle est la date limite d'inscription ?",
            a: "Nous n'avons trouvé aucune date publiée au 25 décembre 2026. Fiez-vous au portail officiel, pas à un message transféré.",
          },
          {
            q: "Peut-on s'inscrire avec un diplôme inférieur à la licence ?",
            a: "La loi de 2021 demande au moins une licence pour les professionnels de santé. Si vous exercez avec une autre qualification, interrogez l'assistance sur l'article 38 avant de payer quoi que ce soit.",
          },
        ],
        sections: [
          {
            heading: "Où peut-on s'inscrire aujourd'hui ?",
            paragraphs: [
              "Dans trois États : Himachal Pradesh, Gujarat et Karnataka. Le portail y a ouvert le 7 décembre 2026, après la publication du règlement au journal officiel le 15 septembre 2026.",
              "Le numéro d'assistance du portail était le +91 7290009950, de 9 h à 17 h, lors de notre vérification du 26 décembre 2026.",
            ],
            table: {
              columns: ["Votre situation", "Que faire"],
              rows: [
                ["Vous habitez dans l'un des trois États", "déposer la demande sur le portail, par votre État de domicile"],
                ["Le conseil de votre État ne fonctionne pas encore", "s'inscrire directement au registre central est possible"],
                ["Vous êtes diplômé à l'étranger ou non indien", "le formulaire R-1 n'est pas pour vous ; demandez le bon à l'assistance du portail"],
              ],
            },
          },
          {
            heading: "Quels documents pour le formulaire R-1 ?",
            paragraphs: [
              "Le formulaire R-1 est l'inscription ordinaire des Indiens diplômés en Inde. Numérisez ces pièces avant de commencer.",
              "Selon votre cas, ajoutez un certificat d'aptitude médicale, un justificatif de domicile, l'attestation de stage, une preuve d'expérience ou de changement de nom.",
              "Vérifiez que votre nom est écrit de la même façon partout. Sinon, préparez d'abord la preuve du changement de nom.",
            ],
            bullets: [
              "Une photo sur fond blanc",
              "Une pièce d'identité : Aadhaar, passeport ou carte d'électeur",
              "Les certificats de fin de classe 10 et de classe 12",
              "Votre diplôme et votre relevé de notes",
            ],
          },
          {
            heading: "Combien cela coûte-t-il, et y a-t-il une date limite ?",
            paragraphs: [
              "Nous n'avons trouvé ni l'un ni l'autre au 25 décembre 2026. Les frais ne sont pas remboursables, mais les instructions lues ne donnent aucun montant ni aucune date de clôture.",
              "Méfiez-vous d'un site ou d'un intermédiaire qui annonce un tarif ou une dernière date sans lien vers le portail officiel. Le site ncahp.org appartient à un organisme américain sans rapport.",
            ],
          },
          {
            heading: "Que dit la loi de 2021 sur les kinésithérapeutes ?",
            paragraphs: [
              "La loi qui crée cette commission nationale (NCAHP Act) range les kinésithérapeutes parmi les professionnels de santé. Elle demande au moins une licence (bachelor) et précise qu'ils peuvent exercer de façon indépendante.",
              "Elle prévoit aussi, à son article 38, une inscription provisoire pour ceux qui exercent déjà. Au 11 novembre 2026, les règles d'application étaient encore un projet.",
            ],
          },
          {
            heading: "Que faire en attendant l'ouverture dans votre État ?",
            paragraphs: [
            ],
            bullets: [
              "Rassemblez et numérisez les documents ci-dessus dans un seul dossier.",
              "Demandez dès maintenant à votre école un relevé de notes manquant.",
              "Notez votre État de domicile : la demande passe par lui.",
              "Regardez le portail une fois par mois et gardez une capture des instructions, avec la date.",
            ],
          },
          {
            heading: "L'inscription change-t-elle les exercices à la maison ?",
            paragraphs: [
              "Rien de ce que nous avons lu dans ces textes ne traite des logiciels d'exercices. Si vous envoyez des programmes sur téléphone, les règles sur les [données de patients en Inde](/guides/donnees-patients-physiotherapie-inde) comptent davantage.",
              "EasyPhysio est notre outil pour cela : gratuit pour le kinésithérapeute, avec des exercices filmés et des séances cochées par le patient. Vous pouvez lire la [page Inde](/en/home-exercise-software/india) (en anglais), essayer la [démo](/demo) ou comparer avec [d'autres logiciels d'exercices en Inde](/guides/logiciel-exercices-kine-inde).",
            ],
          },
        ],
        sources: [
          { label: "Communiqué du gouvernement indien sur Swasthya Sangam, 7 décembre 2026 (lu le 25/12/2026)", url: IN_PIB },
          { label: "Portail NCAHP : consignes de candidature (lu le 25/12/2026)", url: IN_PORTAL },
          { label: "NCAHP Act, 2021, Journal officiel (lu le 25/12/2026)", url: IN_ACT },
          { label: "Communiqué du gouvernement indien sur le règlement d'enregistrement 2026, 7 octobre 2026 (lu le 25/12/2026)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2320314&reg=48&lang=2" },
        ],
      },
      en: {
        title: "NCAHP registration for physiotherapists: the Swasthya Sangam portal",
        seoTitle:
          "NCAHP registration for physiotherapists: 2026 guide",
        summary:
          "Physiotherapists in India register on the Swasthya Sangam portal, opened on 7 December 2026 for Himachal Pradesh, Gujarat and Karnataka. Indian nationals with an Indian qualification use Form R-1. Registration lasts five years. We found no published fee or deadline on 25 December 2026.",
        description: "Who it covers, which states the portal works in, which documents to prepare and what the 2021 Act says about independent practice.",
        seoDescription:
          "NCAHP registration opened on 7 December 2026 in three Indian states. Which form a physiotherapist needs, the documents to scan and what is still unpublished.",
        faq: [
          {
            q: "How long is NCAHP registration valid?",
            a: "Five years for the regular registration made with Form R-1.",
          },
          {
            q: "Is NCAHP registration open in every state?",
            a: "No. On 25 December 2026 the portal covered Himachal Pradesh, Gujarat and Karnataka. Where no State Council works yet, direct registration with the Central Register is possible.",
          },
          {
            q: "What is the last date for registration?",
            a: "We found no published deadline on 25 December 2026. Rely on the official portal and not on a forwarded message.",
          },
          {
            q: "Can a diploma holder register as a physiotherapist?",
            a: "The 2021 Act asks for at least a bachelor's degree for healthcare professionals. If you practise with another qualification, ask the helpdesk about section 38 before you pay anything.",
          },
        ],
        sections: [
          {
            heading: "Where can physiotherapists register today?",
            paragraphs: [
              "In three states: Himachal Pradesh, Gujarat and Karnataka. The portal opened there on 7 December 2026, after the regulations were published in the official gazette on 15 September 2026.",
              "The portal's helpdesk number was +91 7290009950, from 9 am to 5 pm, when we checked on 26 December 2026.",
            ],
            table: {
              columns: ["Your situation", "What to do"],
              rows: [
                ["You live in one of the three states", "apply on the portal through your state of domicile"],
                ["Your State Council does not work yet", "you may register directly with the Central Register"],
                ["You trained abroad or are not an Indian national", "Form R-1 is not for you; ask the portal helpdesk which form applies"],
              ],
            },
          },
          {
            heading: "Which documents do you need for Form R-1?",
            paragraphs: [
              "Form R-1 is the regular registration for Indian nationals with an Indian qualification. Scan these before you start.",
              "If they apply to you, add a medical fitness certificate, proof of residence, internship certificate, proof of experience and proof of a name change.",
              "Check that your name is spelled the same way on every document. If it is not, prepare the proof of name change first.",
            ],
            bullets: [
              "A photo on a white background",
              "Proof of identity: Aadhaar, passport or voter ID",
              "Class 10 and class 12 certificates",
              "Your qualification certificate and transcript",
            ],
          },
          {
            heading: "How much does it cost, and is there a deadline?",
            paragraphs: [
              "We found neither on 25 December 2026. The fee is not refundable, but the instructions we read give no amount. They give no closing date either.",
              "Be careful with any site or agent who quotes a fee or a last date without a link to the official portal. The site ncahp.org belongs to an unrelated body in the United States.",
            ],
          },
          {
            heading: "What does the 2021 Act say about physiotherapists?",
            paragraphs: [
              "The National Commission for Allied and Healthcare Professions Act places physiotherapists among healthcare professionals. The law asks for at least a bachelor's degree and says they may practise independently.",
              "It also provides for provisional registration of people already in practice, in section 38. On 11 November 2026 the rules for that were still a draft.",
            ],
          },
          {
            heading: "What can you do while you wait for your state?",
            paragraphs: [
            ],
            bullets: [
              "Gather and scan the documents above, in one folder.",
              "Ask your college for a missing transcript now.",
              "Note your state of domicile, since the application goes through it.",
              "Look at the portal once a month and keep a screenshot of the instructions, with the date.",
            ],
          },
          {
            heading: "Does registration change how you give home exercises?",
            paragraphs: [
              "Nothing we read in these texts deals with exercise software. If you share programmes on a phone, the rules on [patient data in India](/guides/donnees-patients-physiotherapie-inde) matter more.",
              "EasyPhysio is our tool for that: free for the physiotherapist, with filmed exercises and sessions ticked off by the patient. You can read the [India page](/en/home-exercise-software/india), try the [demo](/demo) or compare it with [other exercise software in India](/guides/logiciel-exercices-kine-inde).",
            ],
          },
        ],
        sources: [
          { label: "Government of India release on Swasthya Sangam, 7 December 2026 (read 25/12/2026)", url: IN_PIB },
          { label: "NCAHP portal: application instructions (read 25/12/2026)", url: IN_PORTAL },
          { label: "NCAHP Act, 2021, official gazette (read 25/12/2026)", url: IN_ACT },
          { label: "Government of India release on the 2026 registration regulations, 7 October 2026 (read 25/12/2026)", url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2320314&reg=48&lang=2" },
        ],
      },
    },
  },
];

// Confidentialité, comparaison, Hong Kong et HIPAA (publiés le 25/12/2026).
// Les guides qui touchent au droit restent à faire relire par un juriste.
const APP8 = "https://www.legislation.gov.au/C2004A03712/latest/text";
const OPC = "https://www.priv.gc.ca/en/privacy-topics/personal-information-transferred-across-borders/gl_dab_090127/";
const IPC_FAQ = "https://www.ipc.on.ca/sites/default/files/legacy/2015/11/phipa-faq.pdf";
const HK_ORD = "https://www.legco.gov.hk/yr2025/english/ord/2025ord033-e.pdf";
const HK_LEGCO = "https://www.legco.gov.hk/yr2026/english/panels/hs/papers/hs20260320cb3-199-3-e.pdf";
const HK_GUIDE = "https://www.healthbureau.gov.hk/phcc/rfs/assets/pdf/home/discipline-based_guidelines/clinical_guideline_on_first_contact_assessment_and_cross-disciplinary_management_approach_for_common_msk_problems.pdf";
const CFR_BA = "https://www.law.cornell.edu/cfr/text/45/160.103";
const CFR_DISCLOSE = "https://www.law.cornell.edu/cfr/text/45/164.502";

OVERSEAS_GUIDES.push(
  {
    slug: "donnees-patients-hors-australie",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Physiothérapeute en Australie : envoyer des données de patients hors du pays",
        seoTitle: "Kiné en Australie : données de santé à l'étranger (APP 8)",
        seoDescription:
          "Données de patients envoyées hors d'Australie : ce que l'Australian Privacy Principle 8 demande au kiné, et les questions à poser à l'éditeur d'un logiciel.",
        description: "La règle australienne sur la communication de données à l'étranger (APP 8), et ce qu'un physiothérapeute doit vérifier avant d'utiliser un logiciel hébergé hors d'Australie.",
        summary: "Ce n'est pas interdit. L'APP 8.1 demande, avant de communiquer des données à un destinataire étranger, des mesures raisonnables pour qu'il respecte les principes australiens, et le cabinet peut rester responsable de ses manquements (article 16C). Information générale, pas un avis juridique.",
        sections: [
          {
            heading: "Qui est concerné",
            paragraphs: ["La loi fédérale dispense une partie des petites entreprises, mais pas celles qui fournissent un service de santé et détiennent des informations de santé (Privacy Act 1988, article 6D). Un cabinet de physiothérapie entre dans ce cas, quelle que soit sa taille. Des lois propres aux États peuvent s'ajouter : cette page ne les traite pas."],
          },
          {
            heading: "Ce que demande l'APP 8",
            paragraphs: [
              "Avant de communiquer une donnée personnelle à un destinataire qui n'est pas en Australie, il faut prendre les mesures raisonnables pour qu'il ne manque pas aux principes australiens (APP 8.1).",
              "L'article 16C ajoute une responsabilité : dans les cas prévus, un manquement du destinataire étranger est traité comme le vôtre.",
              "Il existe des exceptions. Par exemple si vous avez des raisons de penser que le destinataire est soumis à une loi protégeant les données de façon au moins comparable, avec un recours pour la personne. Ou si la personne consent après avoir été informée que l'APP 8.1 ne s'appliquera plus.",
            ],
          },
          {
            heading: "Un exemple : un logiciel d'exercices hébergé en France",
            paragraphs: ["Prenons un cabinet de Brisbane qui veut envoyer des programmes avec un outil européen. Voici ce que chaque point de la loi devient dans son dossier."],
            table: {
              columns: ["Point de la loi", "Ce que le cabinet garde par écrit"],
              rows: [
                ["Mesures raisonnables (APP 8.1)", "Les réponses de l'éditeur aux quatre questions ci-dessous, datées"],
                ["Responsabilité (article 16C)", "Le nom de la personne qui suit ce fournisseur, et la marche à suivre en cas d'incident"],
                ["Loi comparable (APP 8.2(a))", "L'avis d'un conseil si le cabinet veut s'appuyer dessus, sinon rien : l'APP 8.1 s'applique"],
                ["Consentement (APP 8.2(b))", "La phrase exacte lue par le patient, et la trace de son accord"],
                ["Le moins de données possible", "Un prénom et un programme suffisent souvent : pas de compte rendu ni de numéro Medicare"],
              ],
            },
          },
          {
            heading: "Où les outils courants gardent les données",
            paragraphs: [
              "Lu sur le site de chaque éditeur le 26 décembre 2026. Si les données restent à Sydney, la question de l'envoi à l'étranger se pose surtout pour les sous-traitants.",
            ],
            table: {
              columns: ["Outil", "Lieu des données", "À noter"],
              rows: [
                ["Physitrack", "Sydney (espace australien)", "Vérifiez que votre compte est bien sur cet espace"],
                ["Cliniko", "Australie", "Aussi Canada, Royaume-Uni, Irlande"],
                ["Jane", "Sydney", "Selon le pays choisi à l'inscription"],
                ["SimpleSet", "Canada", "Toutes les données clients, sauvegardes comprises"],
                ["Rehab Guru", "Londres", "Un autre lieu est possible avec l'offre Enterprise"],
                ["MedBridge", "États-Unis", "Ses conditions interdisent d'écrire des données de santé dans les programmes"],
                ["EasyPhysio", "France", "Connexion par un service aux États-Unis"],
              ],
            },
          },
          {
            heading: "Les questions à poser à un logiciel",
            paragraphs: ["Posez-les par écrit et gardez les réponses :"],
            bullets: [
              "Dans quel pays sont les données de santé, et les sauvegardes ?",
              "Quels sous-traitants les voient, et depuis quels pays ?",
              "Proposez-vous un contrat de traitement des données ?",
              "Comment récupérer puis supprimer les données d'un patient ?",
            ],
          },
          {
            heading: "Et EasyPhysio ?",
            paragraphs: [
              "Les données de santé et de suivi sont hébergées en France, sous le RGPD, chez un [hébergeur certifié pour les données de santé](/guides/appli-kine-hebergement-hds). La connexion (nom et adresse e-mail) passe par Clerk, une société américaine, et les paiements par Stripe.",
              "Deux limites : nous ne proposons pas de contrat de traitement prêt à signer adapté au droit australien, et nous n'affirmons pas que le droit français remplit l'exception de l'APP 8.2. C'est à vous, ou à votre conseil, d'en juger. Si vous voulez des données à Sydney, regardez plutôt [Physitrack](/guides/alternative-physitrack). Le reste est présenté sur la page [logiciel d'exercices en Australie](/home-exercise-software/australia).",
            ],
          },
        ],
        faq: [
          { q: "Puis-je utiliser un logiciel dont les données sont en Europe ?", a: "La loi ne l'interdit pas en soi. Elle vous demande des mesures raisonnables avant de communiquer les données, et peut vous tenir responsable des manquements du destinataire." },
          { q: "Le consentement du patient suffit-il ?", a: "Seulement sous les conditions de l'APP 8.2(b) : l'informer expressément que l'APP 8.1 ne s'appliquera pas, puis obtenir son accord. Demandez conseil avant de vous y fier." },
          { q: "Un petit cabinet est-il dispensé ?", a: "Non, s'il fournit un service de santé et détient des informations de santé. L'exception des petites entreprises (article 6D) ne le couvre pas, même pour une personne seule." },
          { q: "Envoyer une vidéo par e-mail, est-ce concerné ?", a: "Oui, si le message permet d'identifier le patient et passe par un service à l'étranger. Le guide sur [l'envoi d'exercices en vidéo](/guides/envoyer-exercices-video-patient) compare les moyens courants." },
        ],
        sources: [
          { label: "Privacy Act 1988, APP 8 et articles 6D et 16C (lu le 25/12/2026)", url: APP8 },
          { label: "Physitrack : sécurité (lu le 26/12/2026)", url: V_PHYSITRACK },
          { label: "Cliniko : sécurité (lu le 26/12/2026)", url: V_CLINIKO },
          { label: "Jane : sécurité (lu le 26/12/2026)", url: V_JANE },
          { label: "SimpleSet : confidentialité (lu le 26/12/2026)", url: V_SIMPLESET },
          { label: "Rehab Guru : sécurité (lu le 26/12/2026)", url: V_REHABGURU },
          { label: "MedBridge : confidentialité (lu le 26/12/2026)", url: V_MEDBRIDGE },
        ],
      },
      en: {
        title: "Physiotherapists in Australia: sending patient data overseas",
        seoTitle:
          "Physio patient data overseas: what APP 8 asks in Australia",
        seoDescription:
          "Sending physio patient data overseas from Australia: what Australian Privacy Principle 8 asks first, and the questions to put to any physio software vendor.",
        description: "Australia's rule on disclosing personal information overseas (APP 8), and what a physiotherapist should check before using software hosted outside the country.",
        summary: "It is not banned. APP 8.1 asks you to take reasonable steps, before disclosing information to an overseas recipient, so that the recipient does not breach the Australian Privacy Principles, and your practice can be held accountable for what they do (section 16C). General information, not legal advice.",
        sections: [
          {
            heading: "Who it applies to",
            paragraphs: ["The Privacy Act exempts many small businesses, but not one that provides a health service and holds health information (Privacy Act 1988, section 6D). A physiotherapy practice falls in that group whatever its size. State and territory laws may also apply; this page does not cover them."],
          },
          {
            heading: "What APP 8 asks",
            paragraphs: [
              "Before disclosing personal information to a recipient who is not in Australia, you must take such steps as are reasonable in the circumstances to ensure the recipient does not breach the Australian Privacy Principles (APP 8.1).",
              "Section 16C adds accountability: in the cases it describes, a breach by the overseas recipient is treated as yours.",
              "There are exceptions. One is where you reasonably believe the recipient is bound by a law that protects the information in a way at least substantially similar, and the person can enforce it. Another is where the person consents after being told that APP 8.1 will then not apply.",
            ],
          },
          {
            heading: "An example: exercise software hosted in France",
            paragraphs: ["Take a Brisbane practice that wants to send programs with a European tool. This is what each point of the Act becomes in its file."],
            table: {
              columns: ["Point of the Act", "What the practice keeps in writing"],
              rows: [
                ["Reasonable steps (APP 8.1)", "The vendor's dated answers to the four questions below"],
                ["Accountability (section 16C)", "Who looks after this vendor, and what to do if there is a breach"],
                ["Similar law (APP 8.2(a))", "An adviser's opinion if the practice wants to rely on it. Otherwise APP 8.1 applies"],
                ["Consent (APP 8.2(b))", "The exact sentence the patient read, and a record that they agreed"],
                ["As little data as possible", "A first name and a program are often enough: no clinical letters, no Medicare number"],
              ],
            },
          },
          {
            heading: "Where the usual tools keep the data",
            paragraphs: [
              "Read on each company's own site on 26 December 2026. If the data stays in Sydney, the overseas question is mostly about the subcontractors.",
            ],
            table: {
              columns: ["Tool", "Where the data is", "Worth knowing"],
              rows: [
                ["Physitrack", "Sydney (Australian instance)", "Check that your account really is on that instance"],
                ["Cliniko", "Australia", "Also Canada, UK and Ireland"],
                ["Jane", "Sydney", "Follows the country chosen at sign-up"],
                ["SimpleSet", "Canada", "All customer data, backups included"],
                ["Rehab Guru", "London", "Another location is possible on the Enterprise plan"],
                ["MedBridge", "United States", "Its terms forbid health information in exercise programs"],
                ["EasyPhysio", "France", "Sign-in through a US service"],
              ],
            },
          },
          {
            heading: "Questions to put to a software vendor",
            paragraphs: ["Ask in writing and keep the answers:"],
            bullets: [
              "In which country are health data and backups held?",
              "Which subprocessors can see them, and from which countries?",
              "Do you offer a data processing agreement?",
              "How do we export, then delete, one patient's data?",
            ],
          },
          {
            heading: "What about EasyPhysio?",
            paragraphs: [
              "Health and follow-up data are held in France, under the GDPR, with a [host certified for health data](/guides/appli-kine-hebergement-hds). Sign-in (name and e-mail address) is handled by Clerk, a United States company, and payments by Stripe.",
              "Two limits: we have no ready-made processing agreement drafted for Australian law, and we do not claim that French law meets the APP 8.2 exception. That is for you or your adviser to judge. If you want the data in Sydney, look at [Physitrack](/guides/alternative-physitrack) instead. The rest is on our page about [exercise software in Australia](/home-exercise-software/australia).",
            ],
          },
        ],
        faq: [
          { q: "Can I use software that keeps data in Europe?", a: "The Act does not ban it as such. It asks for reasonable steps before you disclose the information, and can hold you accountable for the recipient's breaches." },
          { q: "Is patient consent enough?", a: "Only on the terms of APP 8.2(b): you tell the person expressly that APP 8.1 will not apply, and they then consent. Take advice before relying on it." },
          { q: "Is a small practice exempt?", a: "Not if it provides a health service and holds health information. The small business exemption (section 6D) does not cover it, even for a sole practitioner." },
          { q: "Does this cover e-mailing a video?", a: "Yes, if the message identifies the patient and goes through an overseas service. Our guide to [sending exercise videos](/guides/envoyer-exercices-video-patient) compares the usual ways." },
        ],
        sources: [
          { label: "Privacy Act 1988, APP 8 and sections 6D and 16C (read 25/12/2026)", url: APP8 },
          { label: "Physitrack: security (read 26/12/2026)", url: V_PHYSITRACK },
          { label: "Cliniko: security (read 26/12/2026)", url: V_CLINIKO },
          { label: "Jane: security (read 26/12/2026)", url: V_JANE },
          { label: "SimpleSet: privacy (read 26/12/2026)", url: V_SIMPLESET },
          { label: "Rehab Guru: security (read 26/12/2026)", url: V_REHABGURU },
          { label: "MedBridge: privacy (read 26/12/2026)", url: V_MEDBRIDGE },
        ],
      },
    },
  },
  {
    slug: "donnees-patients-hors-canada",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Physiothérapeute au Canada : héberger des données de patients hors du pays",
        seoTitle:
          "Physio au Canada : données de santé hébergées à l'étranger",
        seoDescription:
          "Données de santé traitées hors du Canada : ce que disent le Commissariat fédéral et celui de l'Ontario aux physiothérapeutes, et quoi vérifier dans un outil.",
        description: "La position du Commissariat à la protection de la vie privée du Canada et du commissaire de l'Ontario sur le traitement de données hors du pays.",
        summary: "Oui, c'est possible : ni la position fédérale ni celle de l'Ontario n'exigent que les données restent au Canada. Le Québec demande une évaluation écrite avant tout envoi hors de la province, l'Alberta une évaluation déposée auprès du commissaire pour les dépositaires de santé. Dans tous les cas, vous restez responsable. Information générale, pas un avis juridique.",
        sections: [
          {
            heading: "La règle fédérale",
            paragraphs: [
              "Selon le Commissariat à la protection de la vie privée du Canada, confier des données à un sous-traitant pour les traiter est une « utilisation » et non une communication : si l'usage reste le même, un nouveau consentement n'est pas exigé.",
              "L'organisation reste responsable des données transférées, le contrat est le principal moyen de les protéger, et les personnes doivent savoir clairement que leurs données peuvent être traitées à l'étranger et y être accessibles aux autorités. Ces lignes directrices datent de 2009.",
            ],
          },
          {
            heading: "En Ontario, pour les renseignements de santé",
            paragraphs: [
              "Le commissaire à l'information et à la protection de la vie privée de l'Ontario écrit que la loi (PHIPA) n'impose pas de conserver les renseignements de santé en Ontario ou au Canada. Le dépositaire reste responsable de son mandataire et doit s'assurer de garanties administratives, physiques et techniques, par exemple par contrat.",
              "La communication à une personne hors de l'Ontario est, elle, réservée à certains cas. Lisez la question correspondante du document avant de partager des données avec un tiers.",
            ],
          },
          {
            heading: "Québec, Alberta, Colombie-Britannique : ce qui change",
            paragraphs: [
              "Le Québec est la province où il y a le plus à écrire avant de commencer. L'évaluation doit conclure que les renseignements seront bien protégés là où ils vont ; sans cette conclusion, pas d'envoi.",
              "En Alberta, tout dépend de votre statut. Un dépositaire au sens de la Health Information Act dépose son évaluation avant de mettre l'outil en service. Une clinique privée soumise à la loi générale (PIPA) n'y est pas obligée, mais le commissaire la recommande.",
            ],
            table: {
              columns: ["Province", "Données hors du pays", "À faire avant de commencer"],
              rows: [
                ["Ontario", "Permis par la PHIPA", "Vérifier les garanties, signer un contrat"],
                ["Québec", "Permis après évaluation", "Évaluation des facteurs relatifs à la vie privée et entente écrite"],
                ["Alberta", "À évaluer", "Évaluation déposée auprès du commissaire si vous êtes dépositaire (art. 64 HIA)"],
                ["Colombie-Britannique", "Pas de règle claire trouvée", "Le commissaire signale des enjeux avec l'infonuagique : posez-lui la question"],
              ],
            },
          },
          {
            heading: "Où les outils courants gardent les données",
            paragraphs: [
              "Voici ce que chaque éditeur écrit sur son site, lu le 26 décembre 2026. Une réponse par courriel de l'éditeur vaut mieux qu'une page web : gardez-la avec votre contrat.",
              "Chez Physitrack et Jane, le lieu dépend de l'espace ou du pays choisi à l'inscription. Vérifiez le vôtre avant de saisir un premier patient.",
            ],
            table: {
              columns: ["Outil", "Lieu des données", "À noter"],
              rows: [
                ["Physitrack", "Montréal (espace canadien)", "D'autres espaces sont en Europe, en Asie ou aux États-Unis"],
                ["SimpleSet", "Montréal, sauvegardes à Calgary", "Entente prévue pour les dépositaires albertains"],
                ["Jane", "Montréal et Calgary", "Selon le pays choisi à l'inscription"],
                ["Cliniko", "Canada", "Aussi Australie, Royaume-Uni, Irlande"],
                ["Phydeo", "Québec et ailleurs", "Certains fournisseurs hors Québec, notamment aux États-Unis"],
                ["MedBridge", "États-Unis", "Ses conditions interdisent d'écrire des données de santé dans les programmes"],
                ["EasyPhysio", "France", "Connexion par un service aux États-Unis, pas d'entente canadienne"],
              ],
            },
          },
          {
            heading: "Les cinq questions à envoyer à l'éditeur",
            paragraphs: ["Copiez-les dans un courriel. Les réponses remplissent l'essentiel d'une évaluation."],
            bullets: [
              "Dans quel pays et dans quelle ville sont les données, et où sont les sauvegardes ?",
              "Quels sous-traitants y ont accès, et depuis quels pays ?",
              "Quel contrat signez-vous, et couvre-t-il la loi de ma province ?",
              "Sous quel délai me prévenez-vous en cas d'incident ?",
              "Que deviennent les dossiers si je ferme mon compte, et puis-je les exporter ?",
            ],
          },
          {
            heading: "Et EasyPhysio ?",
            paragraphs: [
              "Les données de santé et de suivi sont en France, chez un [hébergeur certifié pour les données de santé](/guides/appli-kine-hebergement-hds) (certification française, pas canadienne). La connexion (nom et e-mail) passe par Clerk, aux États-Unis, et les paiements par Stripe. Nous n'avons pas d'entente prête à signer pour une loi canadienne : si votre province ou votre ordre en exige une, prenez un outil hébergé au Canada, comme [SimpleSet](/guides/alternative-simpleset) ou [Physitrack](/guides/alternative-physitrack). Sinon, l'application est gratuite pour le physiothérapeute et présentée ici : [logiciel d'exercices au Canada](/home-exercise-software/canada).",
            ],
          },
        ],
        faq: [
          { q: "Dois-je demander le consentement pour un hébergement à l'étranger ?", a: "Selon les lignes directrices fédérales, pas de nouveau consentement si l'usage ne change pas, mais les personnes doivent être informées clairement. Des règles provinciales peuvent être plus strictes." },
          { q: "Que dire au patient ?", a: "Une phrase suffit souvent dans votre formulaire d'accueil : le nom de l'outil, le pays où sont les données, et le fait que les autorités de ce pays peuvent y avoir accès selon leurs lois. Le Commissariat fédéral demande que ce soit écrit en langage clair." },
          { q: "Un outil hébergé au Canada règle-t-il tout ?", a: "Non. Vous restez responsable du choix de l'outil, du contrat et des accès donnés à votre équipe. Un hébergement à Montréal reste aussi hors de l'Alberta ou de l'Ontario." },
        ],
        sources: [
          { label: "Commissariat à la protection de la vie privée du Canada : traitement transfrontalier (2009, lu le 25/12/2026)", url: OPC },
          { label: "IPC Ontario : questions fréquentes sur la PHIPA (lu le 25/12/2026)", url: IPC_FAQ },
          { label: "Commission d'accès à l'information du Québec : communication hors Québec (lu le 26/12/2026)", url: CAI },
          { label: "Commissaire de l'Alberta : évaluations des facteurs relatifs à la vie privée (lu le 26/12/2026)", url: AB_PIA },
          { label: "Commissaire de la Colombie-Britannique : organisations privées (lu le 26/12/2026)", url: BC_OIPC },
          { label: "Physitrack : sécurité", url: V_PHYSITRACK },
          { label: "SimpleSet : confidentialité", url: V_SIMPLESET },
          { label: "Jane : sécurité", url: V_JANE },
          { label: "Cliniko : sécurité", url: V_CLINIKO },
          { label: "Phydeo : confidentialité", url: V_PHYDEO },
          { label: "MedBridge : confidentialité", url: V_MEDBRIDGE },
        ],
      },
      en: {
        title: "Physiotherapists in Canada: keeping patient data outside the country",
        seoTitle:
          "Canadian physio: can patient data be stored abroad?",
        seoDescription:
          "Can a Canadian physio store patient data abroad? What the federal and Ontario privacy commissioners say about it, and what to check in any software first.",
        description: "The position of the Privacy Commissioner of Canada and Ontario's commissioner on processing personal and health information outside the country.",
        summary: "Yes, it can be done: neither the federal position nor Ontario's says the data must stay in Canada. Quebec asks for a written assessment before information leaves the province, and Alberta requires health custodians to file one with the commissioner. In every case you remain accountable. General information, not legal advice.",
        sections: [
          {
            heading: "The federal position",
            paragraphs: [
              "According to the Office of the Privacy Commissioner of Canada, a transfer to a company that processes information for you is a “use”, not a disclosure: if the purpose stays the same, no new consent is required.",
              "Your organisation remains accountable for the information, a contract is the primary means of protecting it, and people should be told in plain language that their information may be processed abroad and accessed by authorities there. The guidelines date from 2009.",
            ],
          },
          {
            heading: "Ontario health information",
            paragraphs: [
              "The Information and Privacy Commissioner of Ontario states that PHIPA does not require personal health information to be stored in Ontario or Canada. The custodian remains accountable for its agent and must be satisfied that administrative, physical and technical safeguards are in place, for example through contracts.",
              "Disclosing information to someone outside Ontario is different and allowed only in certain situations. Read that part of the FAQ before sharing data with a third party.",
            ],
          },
          {
            heading: "Quebec, Alberta and British Columbia: what changes",
            paragraphs: [
              "Quebec is where you have the most to write before you start. The assessment has to conclude that the information will be properly protected where it is going. Without that conclusion, it cannot be sent.",
              "In Alberta it depends on your status. A custodian under the Health Information Act submits a privacy impact assessment before the tool goes live. A private clinic under the general law (PIPA) does not have to, although the commissioner recommends it.",
            ],
            table: {
              columns: ["Province", "Data outside the country", "Before you start"],
              rows: [
                ["Ontario", "Allowed under PHIPA", "Check the safeguards and sign a contract"],
                ["Quebec", "Allowed after an assessment", "Privacy impact assessment and a written agreement"],
                ["Alberta", "To be assessed", "Assessment submitted to the commissioner if you are a custodian (HIA s. 64)"],
                ["British Columbia", "No clear rule found", "The commissioner says cloud services raise privacy issues: ask that office"],
              ],
            },
          },
          {
            heading: "Where the usual tools keep the data",
            paragraphs: [
              "This is what each company says on its own site, read on 26 December 2026. An e-mailed answer from the company is worth more than a web page: file it with your contract.",
              "With Physitrack and Jane, the location depends on the instance or country chosen at sign-up. Check yours before you enter a first patient.",
            ],
            table: {
              columns: ["Tool", "Where the data is", "Worth knowing"],
              rows: [
                ["Physitrack", "Montreal (Canadian instance)", "Other instances are in Europe, Asia or the US"],
                ["SimpleSet", "Montreal, backups in Calgary", "Has an agreement for Alberta custodians"],
                ["Jane", "Montreal and Calgary", "Follows the country chosen at sign-up"],
                ["Cliniko", "Canada", "Also Australia, UK and Ireland"],
                ["Phydeo", "Quebec and elsewhere", "Some providers are outside Quebec, notably in the US"],
                ["MedBridge", "United States", "Its terms forbid health information in exercise programs"],
                ["EasyPhysio", "France", "Sign-in through a US service, no Canadian agreement"],
              ],
            },
          },
          {
            heading: "Five questions to send the vendor",
            paragraphs: ["Paste them into an e-mail. The answers fill in most of an assessment."],
            bullets: [
              "Which country and city hold the data, and where are the backups?",
              "Which subcontractors can see it, and from which countries?",
              "What contract do you sign, and does it cover my province's law?",
              "How quickly do you tell me about a breach?",
              "What happens to the records if I close my account, and can I export them?",
            ],
          },
          {
            heading: "What about EasyPhysio?",
            paragraphs: [
              "Health and follow-up data are held in France with a [host certified for health data](/guides/appli-kine-hebergement-hds) (a French certification, not a Canadian one). Sign-in (name and e-mail) goes through Clerk in the United States, and payments through Stripe. We have no agreement drafted for a Canadian law: if your province or college requires one, choose a tool hosted in Canada such as [SimpleSet](/guides/alternative-simpleset) or [Physitrack](/guides/alternative-physitrack). Otherwise the app is free for the physio, and this page shows how it works: [exercise software in Canada](/home-exercise-software/canada).",
            ],
          },
        ],
        faq: [
          { q: "Do I need consent to host data abroad?", a: "Under the federal guidelines, no new consent if the purpose does not change, but people must be clearly informed. Provincial rules may be stricter." },
          { q: "What do I tell the patient?", a: "One sentence on your intake form is often enough: the name of the tool, the country where the data is held, and the fact that authorities there may access it under their own laws. The federal commissioner asks for plain language." },
          { q: "Does a tool hosted in Canada settle everything?", a: "No. You still answer for the choice of tool, the contract and the access you give your team. Data in Montreal is also outside Alberta and outside Ontario." },
        ],
        sources: [
          { label: "Office of the Privacy Commissioner of Canada: processing personal data across borders (2009, read 25/12/2026)", url: OPC },
          { label: "IPC Ontario: PHIPA frequently asked questions (read 25/12/2026)", url: IPC_FAQ },
          { label: "Quebec's Commission d'accès à l'information: sending information outside Quebec (read 26/12/2026, in French)", url: CAI },
          { label: "Alberta's commissioner: privacy impact assessments (read 26/12/2026)", url: AB_PIA },
          { label: "British Columbia's commissioner: private organizations (read 26/12/2026)", url: BC_OIPC },
          { label: "Physitrack: security", url: V_PHYSITRACK },
          { label: "SimpleSet: privacy", url: V_SIMPLESET },
          { label: "Jane: security", url: V_JANE },
          { label: "Cliniko: security", url: V_CLINIKO },
          { label: "Phydeo: privacy (in French)", url: V_PHYDEO },
          { label: "MedBridge: privacy", url: V_MEDBRIDGE },
        ],
      },
    },
  },
  {
    slug: "alternative-movehealth",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Alternative à MoveHealth (VALD) : deux outils gratuits pour le kiné, comparés",
        seoTitle:
          "Alternative à MoveHealth : la comparaison pour le kiné",
        seoDescription:
          "Alternative à MoveHealth : deux outils gratuits pour le kiné, mais qui paie, où vont les données, quelle bibliothèque, et comment déplacer vos patients.",
        description:
          "MoveHealth et EasyPhysio ne coûtent rien au kiné. Ce qui les sépare : patient, bibliothèque, données, questionnaires, et comment changer sans risque.",
        summary:
          "EasyPhysio, que nous éditons, est une alternative à MoveHealth gratuite pour le kiné, mais c'est le patient qui paie l'accès. MoveHealth, de VALD, est annoncé gratuit, avec plus de 7 000 exercices et des questionnaires validés : c'est souvent le meilleur choix. EasyPhysio convient si vous voulez des données de santé hébergées en France et un patient qui n'a besoin que d'un navigateur.",
        sections: [
          {
            heading: "MoveHealth ou EasyPhysio, point par point",
            paragraphs: [
              "Les informations sur MoveHealth viennent de la page de l'éditeur et de sa politique de confidentialité, lues le 26/12/2026. Nous n'avons pas testé le produit.",
              "MoveHealth montre aussi aux sportifs leurs résultats de tests faits avec le matériel VALD, comparés à des valeurs de référence. Si vous mesurez déjà avec ce matériel, c'est une vraie raison de le garder.",
            ],
            table: {
              columns: ["Critère", "MoveHealth (VALD)", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "Annoncé gratuit", "Gratuit, patients illimités"],
                ["Prix pour le patient", "Aucun prix annoncé par l'éditeur", "{low} € à {high} € par mois, après {trial} jours d'essai"],
                ["Bibliothèque", "Plus de 7 000 exercices annoncés", "Environ 100 filmés, plus vos vidéos"],
                ["Questionnaires de résultats", "Questionnaires validés inclus", "Non, douleur notée après la séance"],
                ["Côté patient", "Application MoveHealth", "Navigateur du téléphone ou de l'ordinateur"],
                ["Ce que vous envoyez", "Programmes, questionnaires, documents", "Programmes, messages"],
                ["Lieu des données", "Australie, Royaume-Uni, États-Unis et EEE", "Santé en France, connexion aux États-Unis"],
              ],
            },
          },
          {
            heading: "Quel outil choisir selon votre situation ?",
            paragraphs: [
              "Repérez la ligne qui ressemble à votre situation.",
              "Pour d'autres besoins, voyez le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine). Parmi les outils payants à grande bibliothèque : [Physitrack](/guides/alternative-physitrack) et [SimpleSet](/guides/alternative-simpleset).",
            ],
            table: {
              columns: ["Votre situation", "Le plus adapté"],
              rows: [
                ["Vous testez des sportifs avec du matériel VALD", "MoveHealth"],
                ["Vous suivez des scores de résultats sur plusieurs semaines", "MoveHealth"],
                ["Vos patients ne doivent rien payer", "MoveHealth"],
                ["Vous voulez garder les données de santé en France", "EasyPhysio"],
                ["Vos patients refusent d'installer une application de plus", "EasyPhysio"],
                ["Vous voulez être payé pour le suivi entre les séances", "EasyPhysio"],
                ["Vous avez besoin de consultation vidéo", "Aucun des deux"],
              ],
            },
          },
          {
            heading: "Que veut dire « gratuit » pour votre cabinet ?",
            paragraphs: [
              "Les deux outils coûtent 0 € au kiné, pour un praticien comme pour cinq, cette année et dans cinq ans aux conditions actuelles. Ce n'est pas le cas des outils payants : Exercise Pro Live demande 134 $ US par an pour un utilisateur et 445 $ US pour cinq, lus le même jour.",
              "La différence porte sur le patient. MoveHealth n'annonce aucun frais pour lui. Avec EasyPhysio, le patient qui choisit le suivi paie l'accès à l'application, et vous pouvez ajouter un prix pour votre programme, {kine} € par mois par défaut ou zéro. Cet argent arrive sur votre compte, sans commission de notre part. Annoncez le coût avant la première connexion.",
            ],
          },
          {
            heading: "Où vont les données des patients ?",
            paragraphs: [
              "La politique de confidentialité de VALD, datée d'octobre 2026, indique que les données peuvent être traitées en Australie, au Royaume-Uni, aux États-Unis et dans l'EEE, et que certains fournisseurs d'intelligence artificielle peuvent être ailleurs. Pour les patients de l'EEE et du Royaume-Uni, votre cabinet est responsable du traitement. À la fin de l'abonnement, VALD conserve, anonymise, supprime ou restitue les données selon les consignes du cabinet.",
              "EasyPhysio héberge les données de santé en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds). Son service de connexion est aux États-Unis. Ceci est un résumé, pas un avis juridique : vérifiez vos obligations avec votre délégué à la protection des données.",
            ],
          },
          {
            heading: "Comment sortir de MoveHealth sans perdre vos patients ?",
            paragraphs: [
              "Faites-le lors d'un rendez-vous, sans surprise.",
              "Pour essayer EasyPhysio, la [démo](/demo) utilise des patients fictifs et ne demande aucune inscription. Un exemple de message à adapter :",
              "Exemple : « Je déplace vos exercices vers un nouvel outil. Votre programme actuel reste valable jusqu'à vendredi. Si le nouveau vous coûte quelque chose, je vous le dirai avant de commencer. »",
              "Pour les outils payés par praticien, voyez les [alternatives à HEP2go](/guides/alternative-hep2go). En attendant, vous pouvez remettre nos [fiches d'exercices gratuites](/fiches-patients).",
            ],
            bullets: [
              "Notez les programmes que vous réutilisez, puis vérifiez que chaque exercice existe dans le nouvel outil.",
              "Gardez le compte MoveHealth ouvert jusqu'à la fin des programmes en cours.",
              "Demandez à VALD comment récupérer vos données avant de fermer quoi que ce soit.",
              "Décidez du sort des données des patients et notez-le.",
              "Montrez le nouvel outil au patient sur son téléphone, pendant la séance.",
            ],
          },
        ],
        faq: [
          {
            q: "MoveHealth est-il vraiment gratuit ?",
            a: "La page de l'éditeur le dit et n'affiche aucune formule payante (lue le 26/12/2026). Vérifiez les conditions à la création du compte VALD Hub.",
          },
          {
            q: "Que faut-il pour inviter un patient dans MoveHealth ?",
            a: "La page cite le nom, la date de naissance, le sexe et l'adresse e-mail, saisis dans votre compte VALD Hub.",
          },
          {
            q: "Peut-on créer des supersets et des modèles dans MoveHealth ?",
            a: "Oui. L'éditeur cite le glisser-déposer, les séries, répétitions, durées, matériel, supersets, modèles et l'attribution groupée.",
          },
          {
            q: "MoveHealth contient-il de l'éducation du patient ?",
            a: "Il annonce plus de 130 sujets rédigés par des praticiens.",
          },
          {
            q: "Peut-on supprimer ses données MoveHealth ?",
            a: "La politique indique que les données sont conservées jusqu'à leur suppression par le client ou la fin du contrat. Les demandes de suppression de compte vont à support@vald.com.",
          },
        ],
        sources: [
          {
            label: "VALD : page MoveHealth (lue le 26/12/2026)",
            url: "https://valdperformance.com/products/movehealth",
          },
          {
            label: "VALD : politique de confidentialité, mise à jour d'octobre 2026 (lue le 26/12/2026)",
            url: "https://www.vald.com/privacy-policy",
          },
          {
            label: "Exercise Pro Live : tarifs (lu le 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
        ],
      },
      en: {
        title:
          "MoveHealth alternative: two free tools for physios compared",
        seoTitle:
          "MoveHealth alternative for physios: an honest comparison",
        seoDescription:
          "MoveHealth alternative compared: free for the physio, but who pays, where the data goes, which library is bigger, and how to move your patients across.",
        description:
          "MoveHealth and EasyPhysio cost the physio nothing. Where they differ on patients, library, data and questionnaires, and how to switch safely.",
        summary:
          "If you want a MoveHealth alternative that also costs the physio nothing, EasyPhysio, which we make, is one, but your patient pays for access. MoveHealth from VALD is advertised as free, with over 7,000 exercises and validated questionnaires, so it is the better choice for many clinics. EasyPhysio suits you if you want health data hosted in France and patients who only need a browser.",
        sections: [
          {
            heading: "MoveHealth or EasyPhysio, side by side",
            paragraphs: [
              "MoveHealth facts come from the vendor's product page and privacy policy, read on 26 December 2026. We have not tested it.",
              "MoveHealth also shows athletes test results from VALD equipment, compared with reference data. If you already measure with that equipment, this is a real reason to stay.",
            ],
            table: {
              columns: ["Criterion", "MoveHealth (VALD)", "EasyPhysio"],
              rows: [
                ["Price for the physio", "Advertised as free", "Free, unlimited patients"],
                ["Price for the patient", "None shown by the vendor", "€{low} to €{high} a month, after a {trial}-day trial"],
                ["Exercise library", "Over 7,000 advertised", "About 100 filmed, plus your own videos"],
                ["Outcome questionnaires", "Validated ones included", "No, pain feedback after sessions"],
                ["Patient side", "MoveHealth phone app", "Phone or computer browser"],
                ["Sending content", "Programs, questionnaires, education", "Programs, messages"],
                ["Data location", "Australia, UK, US and EEA", "Health data in France, sign-in in the US"],
              ],
            },
          },
          {
            heading: "Who should pick which tool?",
            paragraphs: [
              "Read the rows and take the one that sounds like your week.",
              "For the last row, or for other needs, see the [full comparison of exercise software](/guides/comparatif-logiciel-exercices-kine). Paid options with larger libraries include [Physitrack](/guides/alternative-physitrack) and [SimpleSet](/guides/alternative-simpleset).",
            ],
            table: {
              columns: ["Your situation", "Better fit"],
              rows: [
                ["You test athletes with VALD equipment", "MoveHealth"],
                ["You track outcome scores over weeks", "MoveHealth"],
                ["Your patients should pay nothing", "MoveHealth"],
                ["You want health data kept in France", "EasyPhysio"],
                ["Patients refuse to install another app", "EasyPhysio"],
                ["You want to be paid for follow-up between sessions", "EasyPhysio"],
                ["You need video visits or US remote monitoring billing", "Neither of these two"],
              ],
            },
          },
          {
            heading: "What does \"free\" mean for your clinic?",
            paragraphs: [
              "Both tools cost the physio €0 for one clinician or five, this year and in five years at today's terms. Paid tools do not: Exercise Pro Live asks US$134 a year for one user and US$445 for five, read on the same day.",
              "The difference lies with the patient. MoveHealth shows no charge for them. With EasyPhysio, a patient who chooses follow-up pays for app access, and you may add a price for your program, €{kine} a month by default or zero. It goes to your own account with no commission from us. Say the cost out loud before the first login.",
            ],
          },
          {
            heading: "Where does patient data go?",
            paragraphs: [
              "VALD's privacy policy, dated October 2026, says it may process data in Australia, the UK, the US and EEA countries, with some AI providers possibly elsewhere. It names your clinic as the controller for patients in the EEA and UK. When the subscription ends, VALD keeps, anonymises, deletes or returns data as the clinic instructs.",
              "EasyPhysio hosts health data in France with certified health hosting. Its sign-in identity service is in the US. This is a summary, not legal advice: check your own duties with your data officer.",
            ],
          },
          {
            heading: "How to move patients off MoveHealth",
            paragraphs: [
              "Do it at a visit, not by surprise.",
              "If you want to try our side first, the [demo](/demo) uses fictional patients and needs no sign-up. An example of a message to adapt:",
              "Example: \"I am moving your exercises to a new tool. Your current program stays valid until Friday. If the new one costs you anything, I will say so before you start.\"",
              "To compare tools priced per clinician, see [HEP2go alternatives](/guides/alternative-hep2go). For a sheet to hand out meanwhile, use our [free exercise sheets](/fiches-patients). For UK rules, see [exercise software for UK physios](/en/home-exercise-software/uk).",
            ],
            bullets: [
              "Write down the programs you reuse, then check each exercise exists in the new tool.",
              "Keep the MoveHealth account open until current programs finish.",
              "Ask VALD how to get your records out before you close anything.",
              "Decide what happens to patient data and write it down.",
              "Show the patient the new tool on their phone while they are with you.",
            ],
          },
        ],
        faq: [
          {
            q: "Is MoveHealth really free?",
            a: "The product page says so and shows no paid plan (read 26/12/2026). Check the terms when you create the VALD Hub account.",
          },
          {
            q: "What do you need to invite a patient to MoveHealth?",
            a: "The page lists name, date of birth, sex and email address, entered in your VALD Hub account.",
          },
          {
            q: "Can MoveHealth build supersets and templates?",
            a: "Yes. The vendor lists drag and drop, sets, reps, time, equipment, supersets, templates and bulk assignment.",
          },
          {
            q: "Does MoveHealth include patient education?",
            a: "It advertises more than 130 education topics written by practitioners.",
          },
          {
            q: "Can a clinic delete its MoveHealth data?",
            a: "The policy says client data is kept until the client deletes it or the agreement ends. Account deletion requests go to support@vald.com.",
          },
        ],
        sources: [
          {
            label: "VALD: MoveHealth product page (read 26/12/2026)",
            url: "https://valdperformance.com/products/movehealth",
          },
          {
            label: "VALD: privacy policy, updated October 2026 (read 26/12/2026)",
            url: "https://www.vald.com/privacy-policy",
          },
          {
            label: "Exercise Pro Live: pricing (read 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
        ],
      },
    },
  },
  {
    slug: "acces-direct-kine-hong-kong",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Kiné à Hong Kong : faut-il encore une ordonnance ?",
        seoTitle:
          "Accès direct au physiothérapeute à Hong Kong : les règles",
        seoDescription:
          "Accès direct au physiothérapeute à Hong Kong : depuis le 25 juillet 2025, une séance sans lettre d'adressage est possible, mais seulement dans certains cas.",
        description: "Ce que l'ordonnance de 2025 a changé à Hong Kong, et les circonstances où un patient peut consulter un physiothérapeute sans adressage.",
        summary: "Pas toujours. Depuis le 25 juillet 2025, la loi permet de consulter un physiothérapeute sans adressage, mais seulement dans des circonstances précises.",
        sections: [
          {
            heading: "Qu'est-ce qui a changé ?",
            paragraphs: [
              "Jusqu'en juillet 2025, le code de conduite des physiothérapeutes de Hong Kong leur interdisait de traiter un patient sans l'ordonnance d'un médecin inscrit, sauf urgence et quelques cas précis. Un kiné qui passait outre risquait une sanction disciplinaire.",
              "L'ordonnance n° 33 de 2025, en vigueur depuis le 25 juillet 2025, a ouvert d'autres portes. Elle a aussi rebaptisé la loi du métier : le chapitre 359 s'appelle maintenant Allied Health Professions Ordinance.",
            ],
            table: {
              columns: ["Situation", "Avant", "Depuis le 25 juillet 2025"],
              rows: [
                ["Ordonnance d'un médecin", "Obligatoire, sauf exceptions", "Toujours valable"],
                ["Ordonnance d'un praticien de médecine chinoise inscrit", "Non acceptée", "Acceptée"],
                ["Venir sans ordonnance", "Urgences et cas précis", "Quatre cas prévus par la loi"],
              ],
            },
          },
          {
            heading: "Dans quels cas peut-on venir sans ordonnance ?",
            paragraphs: [
              "La loi prévoit quatre cas. Le premier est le plus simple pour un patient déjà diagnostiqué : un papier de moins de 12 mois suffit, et les soins portent alors sur ce diagnostic seulement.",
            ],
            table: {
              columns: ["Cas prévu", "Ce qu'il faut", "À apporter"],
              rows: [
                ["Diagnostic déjà posé", "Un écrit d'un médecin ou d'un praticien de médecine chinoise inscrit, daté de moins de 12 mois", "Le certificat ou le courrier"],
                ["Problème couvert par un guide officiel", "Le kiné suit un guide reconnu, par exemple celui de décembre 2025 sur les troubles musculosquelettiques courants", "Vos anciens comptes rendus, si vous en avez"],
                ["Programme de soins primaires", "Être inscrit à un parcours de la Primary Healthcare Commission", "Votre preuve d'inscription"],
                ["Urgence ou service de proximité", "Un cas listé par le code de conduite des physiothérapeutes", "Rien de particulier"],
              ],
            },
          },
          {
            heading: "Tous les kinés peuvent-ils vous recevoir directement ?",
            paragraphs: [
              "Non. Pour les trois premiers cas, le code de conduite de décembre 2025 exige une formation avant de commencer.",
              "Le guide officiel fixe le profil du kiné de premier contact :",
            ],
            bullets: [
              "être inscrit à Hong Kong, avec un certificat d'exercice en cours de validité ;",
              "avoir au moins 2 000 heures de pratique clinique ;",
              "avoir suivi une formation reconnue par le gouvernement et réussi l'examen ;",
              "figurer avec son lieu d'exercice sur le site du Primary Care Directory, s'il participe au dispositif.",
            ],
          },
          {
            heading: "Sans ordonnance veut-il dire sans médecin ?",
            paragraphs: [
              "Pas toujours. Le guide officiel l'écrit noir sur blanc : se passer d'ordonnance n'est pas se passer d'un diagnostic médical. Le kiné doit vous adresser à un médecin s'il repère un signe d'alerte.",
              "Le secteur public teste aussi l'accès direct. Selon un document remis au Conseil législatif en mars 2026, trois District Health Centres le proposent en phase pilote. Il faut s'inscrire à eHealth pour utiliser ces centres.",
            ],
          },
          {
            heading: "Quelles questions poser au cabinet avant de réserver ?",
            paragraphs: [
              "Un appel de deux minutes évite un déplacement pour rien. Demandez :",
            ],
            bullets: [
              "« Recevez-vous sans ordonnance, et pour lequel des quatre cas ? »",
              "« Le kiné que je verrai a-t-il suivi la formation au premier contact ? »",
              "« Mon courrier date de mars : est-il encore valable ? »",
              "À votre assureur : « Demandez-vous une lettre de médecin pour rembourser ? » La loi a changé, votre contrat peut-être pas.",
            ],
          },
          {
            heading: "Et pour les kinés de Hong Kong ?",
            paragraphs: [
              "Un patient venu sans ordonnance n'a parfois qu'une seule consultation derrière lui. Les exercices à la maison comptent d'autant plus. Notre page [logiciel d'exercices à Hong Kong](/home-exercise-software/hong-kong) montre comment les envoyer et suivre ce qui est fait.",
              "Pour comparer avec l'Europe, lisez [l'accès direct en France](/guides/kine-sans-ordonnance-acces-direct) et [en Belgique](/guides/kine-sans-prescription-belgique).",
              "Ce guide résume des textes officiels lus le 26 décembre 2026. Ce n'est pas un avis juridique.",
            ],
          },
        ],
        faq: [
          {
            q: "Mon diagnostic date de deux ans, est-il valable ?",
            a: "Pas pour ce cas-là : l'écrit doit dater de moins de 12 mois. Demandez un nouveau courrier, ou voyez si votre problème est couvert par un guide officiel.",
          },
          {
            q: "Un praticien de médecine chinoise peut-il m'envoyer chez un kiné ?",
            a: "Oui, s'il est inscrit à Hong Kong. Les physiothérapeutes peuvent accepter son ordonnance depuis le 25 juillet 2025.",
          },
          {
            q: "Où trouver un kiné formé au premier contact ?",
            a: "Les kinés inscrits au dispositif figurent sur le site du Primary Care Directory, avec leur lieu d'exercice.",
          },
          {
            q: "Mon assurance remboursera-t-elle sans lettre de médecin ?",
            a: "Cela dépend de votre contrat. Posez la question par écrit avant la première séance.",
          },
          {
            q: "Quels problèmes le guide officiel couvre-t-il ?",
            a: "Des troubles musculosquelettiques courants. Il cite par exemple la douleur mécanique du cou, le tennis elbow et l'entorse d'un ligament du genou.",
          },
        ],
        sources: [
          { label: "Conseil législatif : document du Panel on Health Services, mars 2026 (lu le 26/12/2026)", url: HK_LEGCO },
          { label: "Ordonnance 33 de 2025 (lue le 26/12/2026)", url: HK_ORD },
          { label: "Primary Healthcare Commission : recommandation pour les physiothérapeutes de premier contact, décembre 2025 (lue le 26/12/2026)", url: HK_GUIDE },
        ],
      },
      en: {
        title: "Physiotherapy in Hong Kong: do you still need a referral?",
        seoTitle:
          "Direct access to physiotherapy in Hong Kong: the rules",
        seoDescription:
          "Direct access to physiotherapy in Hong Kong: since 25 July 2025 you can see a physiotherapist without a referral, but only in set circumstances. The list.",
        description: "What the 2025 ordinance changed in Hong Kong, and when a patient can see a physiotherapist without a referral.",
        summary: "Not always. Since 25 July 2025 the law lets you see a physiotherapist without a referral, but only in specified circumstances.",
        sections: [
          {
            heading: "What changed?",
            paragraphs: [
              "Until July 2025, the code of practice for Hong Kong physiotherapists stopped them from treating anyone without a referral from a registered doctor, apart from emergencies and a few set cases. A physio who ignored it risked disciplinary action.",
              "Ordinance No. 33 of 2025, in force since 25 July 2025, opened other doors. It also renamed the law behind the profession: Chapter 359 is now the Allied Health Professions Ordinance.",
            ],
            table: {
              columns: ["Situation", "Before", "Since 25 July 2025"],
              rows: [
                ["Referral from a doctor", "Required, with exceptions", "Still valid"],
                ["Referral from a registered Chinese medicine practitioner", "Not accepted", "Accepted"],
                ["Coming without a referral", "Emergencies and set cases", "Four routes set by law"],
              ],
            },
          },
          {
            heading: "When can you go without a referral?",
            paragraphs: [
              "The law sets out four routes. The first is the simplest if you already have a diagnosis: a document less than 12 months old is enough, and treatment then covers that diagnosis only.",
            ],
            table: {
              columns: ["Route", "What it takes", "What to bring"],
              rows: [
                ["You already have a diagnosis", "A document from a registered doctor or Chinese medicine practitioner, dated within the past 12 months", "The certificate or letter"],
                ["Your problem is covered by an official guideline", "The physio follows a recognised guideline, such as the December 2025 one on common musculoskeletal problems", "Any earlier reports you have"],
                ["A primary care programme", "Being enrolled in a Primary Healthcare Commission arrangement", "Proof that you are enrolled"],
                ["Emergency or community service", "A case listed in the physiotherapists' code of practice", "Nothing in particular"],
              ],
            },
          },
          {
            heading: "Can every physio see you directly?",
            paragraphs: [
              "No. For the first three routes, the December 2025 code of practice requires training before a physio starts.",
              "The official guideline describes who can be a first-contact physiotherapist:",
            ],
            bullets: [
              "registered in Hong Kong, with a valid practising certificate;",
              "at least 2,000 hours of clinical practice;",
              "a training programme recognised by the Government, with the exam passed;",
              "listed with their practice address on the Primary Care Directory website, if they are enrolled in the scheme.",
            ],
          },
          {
            heading: "Does no referral mean no doctor?",
            paragraphs: [
              "Not always. The official guideline says it plainly: doing without a referral is not doing without a medical diagnosis. The physio must send you to a doctor if they find a warning sign.",
              "The public sector is testing direct access too. According to a paper given to the Legislative Council in March 2026, three District Health Centres offer it as a pilot. You need to register with eHealth to use these centres.",
            ],
          },
          {
            heading: "What should you ask the clinic before booking?",
            paragraphs: [
              "A two-minute call can save you a wasted trip. Ask:",
            ],
            bullets: [
              "“Do you see people without a referral, and under which of the four routes?”",
              "“Has the physio I will see done the first-contact training?”",
              "“My letter is dated March: is it still valid?”",
              "And your insurer: “Do you need a doctor's letter to pay the claim?” The law has changed. Your policy may not have.",
            ],
          },
          {
            heading: "What about physios in Hong Kong?",
            paragraphs: [
              "Someone who comes without a referral may have had only one appointment so far. What they do at home matters all the more. Our page on [exercise software in Hong Kong](/home-exercise-software/hong-kong) shows how to send exercises and see what gets done.",
              "To compare with Europe, read about [direct access in France](/guides/kine-sans-ordonnance-acces-direct) and [in Belgium](/guides/kine-sans-prescription-belgique).",
              "This guide sums up official texts read on 26 December 2026. It is not legal advice.",
            ],
          },
        ],
        faq: [
          {
            q: "My diagnosis is two years old. Is it valid?",
            a: "Not for that route: the document must be less than 12 months old. Ask for a new letter, or check whether your problem is covered by an official guideline.",
          },
          {
            q: "Can a Chinese medicine practitioner refer me to a physio?",
            a: "Yes, if they are registered in Hong Kong. Physiotherapists have been able to accept their referrals since 25 July 2025.",
          },
          {
            q: "Where can I find a physio trained for first contact?",
            a: "Physios enrolled in the scheme are listed on the Primary Care Directory website, with their practice address.",
          },
          {
            q: "Will my insurance pay without a doctor's letter?",
            a: "It depends on your policy. Ask in writing before the first session.",
          },
          {
            q: "Which problems does the official guideline cover?",
            a: "Common musculoskeletal problems. Its examples include mechanical neck pain, tennis elbow and a sprained knee ligament.",
          },
        ],
        sources: [
          { label: "Legislative Council: Panel on Health Services paper, March 2026 (read 26/12/2026)", url: HK_LEGCO },
          { label: "Ordinance 33 of 2025 (read 26/12/2026)", url: HK_ORD },
          { label: "Primary Healthcare Commission: guideline for first-contact physiotherapists, December 2025 (read 26/12/2026)", url: HK_GUIDE },
        ],
      },
    },
  },
  {
    slug: "logiciel-exercices-hipaa-baa",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "États-Unis : faut-il un BAA pour un logiciel d'exercices à domicile ?",
        seoTitle:
          "Logiciel d'exercices et HIPAA : faut-il un contrat BAA ?",
        seoDescription:
          "Logiciel d'exercices et HIPAA : quand l'éditeur devient business associate, que lui demander avant de signer, et pourquoi EasyPhysio n'est pas fait pour ce cas.",
        description: "La définition du business associate dans la réglementation HIPAA, et ce qu'elle implique pour un logiciel qui envoie des programmes à vos patients.",
        summary: "Si vous êtes une « covered entity » et qu'un éditeur reçoit ou conserve pour vous des informations de santé protégées, il est en principe votre business associate et il vous faut un accord écrit (BAA). EasyPhysio n'en signe pas. Information générale, pas un avis juridique.",
        sections: [
          {
            heading: "La définition",
            paragraphs: [
              "La réglementation (45 CFR 160.103) appelle business associate la personne qui, pour le compte d'une covered entity et sans faire partie de son personnel, crée, reçoit, conserve ou transmet des informations de santé protégées. Les sous-traitants de cette personne en sont aussi.",
              "La covered entity ne peut lui confier ces informations que si elle obtient des garanties suffisantes (45 CFR 164.502(e)), consignées dans un contrat ou un accord écrit : c'est le Business Associate Agreement.",
            ],
          },
          {
            heading: "Êtes-vous une covered entity ?",
            paragraphs: [
              "Un soignant l'est s'il transmet des informations de santé par voie électronique pour une transaction couverte par la réglementation. Le cas le plus courant : envoyer une demande de paiement à un assureur.",
              "Un cabinet payé directement par ses patients, qui n'envoie rien aux assureurs, peut donc se trouver hors de cette définition. Des lois d'État sur les données de santé peuvent s'appliquer quand même : faites confirmer votre cas.",
            ],
          },
          {
            heading: "Qui signe un BAA parmi les logiciels d'exercices",
            paragraphs: [
              "Ce que chaque éditeur écrit sur son site, lu le 26 décembre 2026. « Non précisé » veut dire que la page lue n'en parle pas, pas que l'éditeur refuse : posez la question par écrit.",
              "Le cas de MedBridge surprend. Ses conditions (article 4.5) demandent aux utilisateurs de ne mettre aucune information de santé protégée dans les programmes d'exercices à domicile. Un nom à côté d'un diagnostic n'a donc rien à y faire.",
            ],
            table: {
              columns: ["Outil", "BAA", "Lieu des données"],
              rows: [
                ["Physitrack", "Oui, formulaire à signer et à renvoyer", "Selon l'espace, dont les États-Unis"],
                ["SimpleSet", "Oui, pour les clients soumis à la HIPAA", "Canada"],
                ["Cliniko", "Oui, sur demande", "Selon le compte : Australie, Royaume-Uni, Canada, Irlande"],
                ["Jane", "Non précisé sur la page sécurité", "États-Unis (Portland)"],
                ["MedBridge", "Non précisé sur les pages lues", "États-Unis"],
                ["Rehab Guru", "Non précisé (badge « HIPAA Compliant »)", "Londres, sauf offre Enterprise"],
                ["EasyPhysio", "Non", "France"],
              ],
            },
          },
          {
            heading: "Un badge « HIPAA compliant » ne remplace pas l'accord",
            paragraphs: ["Ce que la réglementation demande, c'est un contrat ou un accord écrit entre vous et l'éditeur. Un logo sur une page d'accueil n'en est pas un. Demandez le document, lisez la partie sur les incidents et la fin du contrat, puis classez la version signée."],
          },
          {
            heading: "Ce qu'il faut demander à un éditeur",
            paragraphs: ["Quatre questions suffisent pour un premier tri :"],
            bullets: [
              "Signez-vous un BAA, et avec quelle formule ?",
              "Vos sous-traitants en ont-ils signé un avec vous ?",
              "Que contient chaque e-mail ou notification envoyé au patient ?",
              "Comment récupérer les données et les faire détruire à la fin ?",
            ],
          },
          {
            heading: "Et EasyPhysio ?",
            paragraphs: ["EasyPhysio ne signe pas de BAA aux États-Unis et ne convient pas à la facturation du suivi à distance (RTM). Si la HIPAA s'applique à votre activité, n'y mettez pas d'informations de santé protégées : choisissez un éditeur qui signe cet accord, comme [Physitrack](/guides/alternative-physitrack) ou [SimpleSet](/guides/alternative-simpleset). Les prix sont sur notre [page États-Unis](/home-exercise-software/us)."],
          },
        ],
        faq: [
          { q: "Un logiciel gratuit doit-il signer un BAA ?", a: "Le prix ne change pas la définition : ce qui compte, c'est qu'il reçoive ou conserve pour vous des informations de santé protégées." },
          { q: "Et si je n'écris que le prénom du patient ?", a: "Cela réduit ce que l'éditeur reçoit, mais une adresse e-mail ou un numéro de téléphone relié à un programme de soins peut encore identifier la personne. Ne comptez pas sur le prénom seul pour vous passer d'accord." },
          { q: "Une feuille imprimée pose-t-elle la même question ?", a: "Un programme imprimé au cabinet et remis en main propre ne passe par aucun éditeur. Si vous l'avez préparé dans un outil en ligne qui garde le nom du patient, la question revient." },
        ],
        sources: [
          { label: "45 CFR 160.103, définitions, sur Cornell LII (lu le 25/12/2026)", url: CFR_BA },
          { label: "45 CFR 164.502, usages et communications, sur Cornell LII (lu le 25/12/2026)", url: CFR_DISCLOSE },
          { label: "Physitrack : signer un BAA (lu le 26/12/2026)", url: V_PHYSITRACK_BAA },
          { label: "SimpleSet : conditions (lu le 26/12/2026)", url: V_SIMPLESET_TOS },
          { label: "Cliniko : sécurité (lu le 26/12/2026)", url: V_CLINIKO },
          { label: "Jane : sécurité (lu le 26/12/2026)", url: V_JANE },
          { label: "MedBridge : conditions, article 4.5 (lu le 26/12/2026)", url: V_MEDBRIDGE_TOS },
          { label: "Rehab Guru : sécurité (lu le 26/12/2026)", url: V_REHABGURU },
        ],
      },
      en: {
        title: "Do you need a BAA for home exercise program software?",
        seoTitle:
          "HIPAA and home exercise software: do you need a BAA?",
        seoDescription:
          "HIPAA and home exercise software: when the vendor is a business associate, what to ask before you sign, and why EasyPhysio is not built for that case.",
        description: "How the HIPAA rules define a business associate, and what that means for software that sends exercise programmes to your patients.",
        summary: "If you are a covered entity and a vendor receives or keeps protected health information for you, it is generally your business associate and you need a written agreement (a BAA). EasyPhysio does not sign one. General information, not legal advice.",
        sections: [
          {
            heading: "The definition",
            paragraphs: [
              "The rules (45 CFR 160.103) call a business associate a person who, on behalf of a covered entity and not as a member of its workforce, creates, receives, maintains or transmits protected health information. That person's subcontractors are business associates too.",
              "A covered entity may only let it do so if it obtains satisfactory assurance that the information will be safeguarded (45 CFR 164.502(e)), documented in a written contract or agreement: the Business Associate Agreement.",
            ],
          },
          {
            heading: "Are you a covered entity?",
            paragraphs: [
              "A health care provider is one if it transmits health information electronically in connection with a transaction the rules cover. The usual case is sending a claim to an insurer.",
              "A cash practice that sends nothing to insurers may therefore fall outside the definition. State health privacy laws can still apply, so have your own case confirmed.",
            ],
          },
          {
            heading: "Which exercise tools sign a BAA",
            paragraphs: [
              "This is what each company says on its own site, read on 26 December 2026. “Not stated” means the page we read is silent, not that the company refuses: ask in writing.",
              "MedBridge is the surprise. Its terms (section 4.5) ask users not to put any protected health information in home exercise programs. A name next to a diagnosis has no place there.",
            ],
            table: {
              columns: ["Tool", "BAA", "Where the data is"],
              rows: [
                ["Physitrack", "Yes, a form to sign and return", "Depends on the instance, US included"],
                ["SimpleSet", "Yes, for customers subject to HIPAA", "Canada"],
                ["Cliniko", "Yes, on request", "By account: Australia, UK, Canada or Ireland"],
                ["Jane", "Not stated on its security page", "United States (Portland)"],
                ["MedBridge", "Not stated on the pages read", "United States"],
                ["Rehab Guru", "Not stated (shows a “HIPAA Compliant” badge)", "London, unless on the Enterprise plan"],
                ["EasyPhysio", "No", "France"],
              ],
            },
          },
          {
            heading: "A “HIPAA compliant” badge is not the agreement",
            paragraphs: ["What the rules ask for is a written contract or agreement between you and the vendor. A logo on a home page is not one. Ask for the document, read the parts on breaches and on what happens at the end, then file the signed copy."],
          },
          {
            heading: "What to ask a vendor",
            paragraphs: ["Four questions are enough for a first cut:"],
            bullets: [
              "Do you sign a BAA, and on which plan?",
              "Have your subcontractors signed one with you?",
              "What does each e-mail or notification to the patient contain?",
              "How do we get the data back and have it destroyed at the end?",
            ],
          },
          {
            heading: "What about EasyPhysio?",
            paragraphs: ["EasyPhysio does not sign BAAs in the United States and is not for billing remote therapeutic monitoring (RTM). If HIPAA applies to your practice, do not put protected health information in it: choose a vendor that signs one, such as [Physitrack](/guides/alternative-physitrack) or [SimpleSet](/guides/alternative-simpleset). Prices of other tools are on our [US page](/home-exercise-software/us)."],
          },
        ],
        faq: [
          { q: "Does free software need a BAA?", a: "Price does not change the definition: what matters is whether it receives or keeps protected health information for you." },
          { q: "What if I only type the patient's first name?", a: "It reduces what the vendor receives, but an e-mail address or phone number tied to a treatment program can still identify the person. Do not rely on first names to go without an agreement." },
          { q: "Does a printed sheet raise the same question?", a: "A program printed at the clinic and handed over goes through no vendor. If you built it in an online tool that stores the patient's name, the question is back." },
        ],
        sources: [
          { label: "45 CFR 160.103, definitions, on Cornell LII (read 25/12/2026)", url: CFR_BA },
          { label: "45 CFR 164.502, uses and disclosures, on Cornell LII (read 25/12/2026)", url: CFR_DISCLOSE },
          { label: "Physitrack: sign a BAA (read 26/12/2026)", url: V_PHYSITRACK_BAA },
          { label: "SimpleSet: terms (read 26/12/2026)", url: V_SIMPLESET_TOS },
          { label: "Cliniko: security (read 26/12/2026)", url: V_CLINIKO },
          { label: "Jane: security (read 26/12/2026)", url: V_JANE },
          { label: "MedBridge: terms, section 4.5 (read 26/12/2026)", url: V_MEDBRIDGE_TOS },
          { label: "Rehab Guru: security (read 26/12/2026)", url: V_REHABGURU },
        ],
      },
    },
  },
);

OVERSEAS_GUIDES.push(
  {
    slug: "prix-seance-kine-prive-royaume-uni",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Prix d'une séance de kiné privée au Royaume-Uni",
        seoTitle:
          "Prix d'un kiné privé au Royaume-Uni (2026) : les tarifs",
        seoDescription:
          "Prix d'un kiné privé au Royaume-Uni : les tarifs publiés par neuf structures, le coût d'une série ou d'une année de rendez-vous et la voie gratuite du NHS.",
        description:
          "Les tarifs publiés par neuf structures en Angleterre, en Écosse, au pays de Galles et en Irlande du Nord, et ce que coûtent plusieurs rendez-vous.",
        summary:
          "Hors Londres, le prix d'un kiné privé au Royaume-Uni dans les tarifs lus est de 65 à 82,50 £ pour un premier rendez-vous de 45 minutes et de 49 à 60 £ pour un suivi de 30 minutes. Un premier rendez-vous et cinq suivis font environ 310 à 383 £. La physiothérapie du NHS est gratuite, avec parfois une longue attente.",
        sections: [
          {
            heading: "Combien prend un kiné privé ?",
            paragraphs: [
              "Voici neuf structures qui publient leurs prix, lus le 26/12/2026. C'est un échantillon, pas une moyenne nationale. Au Royaume-Uni, le métier s'appelle « physiotherapist ».",
              "Un praticien confirmé ou spécialiste coûte souvent plus : chez The Independent Physiotherapy Service, un premier rendez-vous spécialisé est à 105 £. Un suivi plus long coûte aussi davantage.",
            ],
            table: {
              columns: ["Structure", "Premier rendez-vous", "Suivi"],
              rows: [
                ["Complete Physio, Londres", "125 £ (45 min)", "95 £ (30 min)"],
                ["Clinique de l'université de Loughborough, tarif tout public", "66 £ (environ 45 min)", "54 £ (30 min)"],
                ["Edinburgh Sports + Spinal", "80 £ (45 min)", "60 £ (30 min)"],
                ["Prime Sports Physio, région d'Édimbourg", "75 £ (jusqu'à 45 min)", "55 £ (jusqu'à 30 min)"],
                ["Nuffield Health Cardiff Bay, non-adhérent", "72 £ (45 min)", "49 £ (30 min)"],
                ["The Independent Physiotherapy Service, sud du pays de Galles", "82,50 £ (45 min)", "55 £ (30 min)"],
                ["Belfast Back Care", "65 £ (45 min)", "49 £ (30 min)"],
                ["Lower Limb Clinic, Belfast", "70 £ (45 min)", "55 £ (30 min)"],
                ["Kingsbridge au Queen's PEC, Belfast", "59 £ (durée non indiquée)", "54 £"],
              ],
            },
          },
          {
            heading: "Combien coûte une série ou une année ?",
            paragraphs: [
              "Nous avons multiplié les prix ci-dessus. Le nombre de rendez-vous est un exemple, pas un conseil sur ce qu'il vous faut. Les deux colonnes hors Londres prennent le bas et le haut de la fourchette, qui ne viennent pas toujours du même cabinet. Kingsbridge est écarté faute de durée.",
              "Pour situer, l'assureur AXA Health écrit que ses adhérents reçoivent en moyenne 5,5 séances par problème de santé. C'est l'historique d'un assureur, pas un objectif pour vous. La dernière ligne représente à peu près un rendez-vous par mois pendant un an.",
            ],
            table: {
              columns: ["Rendez-vous", "Hors Londres, bas", "Hors Londres, haut", "Le cabinet londonien"],
              rows: [
                ["1 premier seul", "65 £", "82,50 £", "125 £"],
                ["1 premier et 3 suivis", "212 £", "262,50 £", "410 £"],
                ["1 premier et 5 suivis", "310 £", "382,50 £", "600 £"],
                ["1 premier et 11 suivis", "604 £", "742,50 £", "1 170 £"],
              ],
            },
          },
          {
            heading: "Les forfaits de séances font-ils économiser ?",
            paragraphs: [
              "Un peu. Edinburgh Sports + Spinal affiche six suivis de 30 minutes à 324 £, contre 360 £ à l'unité. Prime Sports Physio en affiche six à 297 £, contre 330 £. Avant de payer d'avance, demandez ce que deviennent les séances non utilisées et si elles expirent.",
              "Lisez aussi la règle d'annulation. Complete Physio et Prime Sports Physio facturent la totalité d'un rendez-vous annulé moins de 24 heures avant.",
            ],
          },
          {
            heading: "La physiothérapie est-elle gratuite au NHS ?",
            paragraphs: [
              "Oui. Le NHS l'indique, tout en prévenant que la liste d'attente peut être longue. Dans de nombreuses zones, on s'adresse directement au service musculo-squelettique de proximité sans passer par un médecin généraliste.",
              "Le NHS conseille de choisir en privé un praticien « chartered » (MCSP après son nom) et inscrit au Health and Care Professions Council. Vous pouvez [vérifier l'inscription au registre](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande) avant de réserver.",
            ],
          },
          {
            heading: "L'assurance santé rembourse-t-elle ?",
            paragraphs: [
              "Les kinés peuvent lire [ce que les assureurs britanniques demandent pour les reconnaître](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni).",
              "Cela dépend du contrat. Appelez l'assureur avant le premier rendez-vous et demandez :",
            ],
            bullets: [
              "s'il faut l'avis d'un médecin ou un numéro d'autorisation ;",
              "si ce praticien est reconnu ;",
              "combien de séances ou quel montant sont couverts ;",
              "ce qui reste à votre charge, comme une franchise.",
            ],
          },
          {
            heading: "Si vous êtes kiné et fixez votre tarif",
            paragraphs: [
              "Prenez le tableau comme repère, puis regardez les cabinets proches : un échantillon de neuf ne fixe pas votre prix. Indiquez la durée de chaque rendez-vous, car les listes diffèrent.",
              "Le travail entre les rendez-vous figure rarement dans ces tarifs. EasyPhysio, que nous éditons, permet d'envoyer un programme à domicile en vidéo ; il est gratuit pour le kiné et le patient le paie à part. Il ne gère ni les rendez-vous ni la facturation aux assureurs. Vous pouvez [essayer la démo](/demo) ou lire comment [construire un programme d'exercices à domicile](/guides/programme-exercices-domicile-patient).",
            ],
          },
        ],
        faq: [
          {
            q: "Pourquoi les tarifs londoniens sont-ils plus hauts ?",
            a: "Nous n'avons lu qu'un cabinet à Londres : impossible de mesurer l'écart pour la ville. Sa liste affiche un tarif plus élevé et plusieurs tarifs de spécialistes au-dessus du tarif courant.",
          },
          {
            q: "Faut-il une ordonnance pour voir un kiné en privé ?",
            a: "Lower Limb Clinic indique qu'aucune lettre d'un médecin n'est nécessaire chez elle. Un assureur peut tout de même en demander une avant de payer.",
          },
          {
            q: "Existe-t-il des consultations en vidéo ?",
            a: "Le NHS indique que certains praticiens proposent des rendez-vous par téléphone ou en vidéo. Demandez le tarif de ce format au cabinet.",
          },
          {
            q: "Un kiné peut-il venir à domicile ?",
            a: "Le NHS indique que c'est parfois possible si votre état vous empêche de vous déplacer. Les visites privées ont leurs propres tarifs, absents de notre tableau.",
          },
        ],
        sources: [
          {
            label: "Complete Physio, Londres : page des tarifs (lue le 26/12/2026)",
            url: "https://complete-physio.co.uk/pricing/",
          },
          {
            label: "Clinique de l'université de Loughborough : page des tarifs (lue le 26/12/2026)",
            url: "https://www.lboro.ac.uk/sport/physiotherapy-clinic/prices/",
          },
          {
            label: "Edinburgh Sports + Spinal : page des tarifs (lue le 26/12/2026)",
            url: "https://physiotherapistsedinburgh.co.uk/prices-2026/",
          },
          {
            label: "Prime Sports Physio : page des tarifs (lue le 26/12/2026)",
            url: "https://primesportsphysio.co.uk/pricing/",
          },
          {
            label: "Nuffield Health Cardiff Bay : page des tarifs (lue le 26/12/2026)",
            url: "https://www.nuffieldhealth.com/physiotherapy/cardiff-bay",
          },
          {
            label: "The Independent Physiotherapy Service : page des tarifs (lue le 26/12/2026)",
            url: "https://www.theips.co.uk/fees.html",
          },
          {
            label: "Belfast Back Care : page des tarifs (lue le 26/12/2026)",
            url: "http://www.belfastbackcare.com/pricing/",
          },
          {
            label: "Lower Limb Clinic, Belfast : page des tarifs (lue le 26/12/2026)",
            url: "https://www.lower-limb.com/services/physiotherapy",
          },
          {
            label: "Kingsbridge au Queen's PEC, Belfast : page des tarifs (lue le 26/12/2026)",
            url: "https://kingsbridgeprivatehospital.com/services/sports-injury-clinic/",
          },
          {
            label: "NHS : physiothérapie, en anglais (page revue le 3 avril 2025, lue le 26/12/2026)",
            url: "https://www.nhs.uk/tests-and-treatments/physiotherapy/",
          },
          {
            label: "AXA Health : conditions de reconnaissance des physiothérapeutes, en anglais (lu le 26/12/2026)",
            url: "https://provider.axahealth.co.uk/newasset/provider/pdfs/tor-physio-osteo-chiro-dec-26.pdf",
          },
        ],
      },
      en: {
        title:
          "How much does private physiotherapy cost in the UK?",
        seoTitle:
          "Private physio cost in the UK (2026): published prices",
        seoDescription:
          "Private physio cost in the UK: published prices from nine providers, what a course or a year of visits adds up to, and how to get physio free on the NHS.",
        description:
          "Prices published by nine providers in England, Scotland, Wales and Northern Ireland, and what several visits add up to.",
        summary:
          "Outside London, the price lists we read show £65 to £82.50 for a first 45-minute appointment and £49 to £60 for a 30-minute follow-up. A first visit and five follow-ups therefore come to about £310 to £383. NHS physiotherapy is free, sometimes with a long wait.",
        sections: [
          {
            heading: "What do private physios charge?",
            paragraphs: [
              "These are nine providers that publish prices, read on 26/12/2026. It is a sample, not a national average.",
              "Senior or specialist appointments often cost more: at The Independent Physiotherapy Service a specialist first visit is £105. Longer follow-ups also cost more.",
            ],
            table: {
              columns: ["Provider", "First appointment", "Follow-up"],
              rows: [
                ["Complete Physio, London", "£125 (45 min)", "£95 (30 min)"],
                ["Loughborough University clinic, community rate", "£66 (about 45 min)", "£54 (30 min)"],
                ["Edinburgh Sports + Spinal", "£80 (45 min)", "£60 (30 min)"],
                ["Prime Sports Physio, Edinburgh area", "£75 (up to 45 min)", "£55 (up to 30 min)"],
                ["Nuffield Health Cardiff Bay, non-member", "£72 (45 min)", "£49 (30 min)"],
                ["The Independent Physiotherapy Service, South Wales", "£82.50 (45 min)", "£55 (30 min)"],
                ["Belfast Back Care", "£65 (45 min)", "£49 (30 min)"],
                ["Lower Limb Clinic, Belfast", "£70 (45 min)", "£55 (30 min)"],
                ["Kingsbridge at Queen's PEC, Belfast", "£59 (length not shown)", "£54"],
              ],
            },
          },
          {
            heading: "What does a course or a year add up to?",
            paragraphs: [
              "We multiplied the prices above. The number of visits is an example, not advice on how many you need. The two \"outside London\" columns take the lowest and highest prices in the range, which do not all come from the same clinic. Kingsbridge is left out because it shows no length.",
              "For scale, AXA Health writes that its members generally receive an average of 5.5 sessions for each condition. That is one insurer's claims history, not a target for you. The last row is roughly one visit a month for a year.",
            ],
            table: {
              columns: ["Visits", "Outside London, low", "Outside London, high", "The London clinic"],
              rows: [
                ["1 first only", "£65", "£82.50", "£125"],
                ["1 first and 3 follow-ups", "£212", "£262.50", "£410"],
                ["1 first and 5 follow-ups", "£310", "£382.50", "£600"],
                ["1 first and 11 follow-ups", "£604", "£742.50", "£1,170"],
              ],
            },
          },
          {
            heading: "Do blocks of sessions save money?",
            paragraphs: [
              "A little. Edinburgh Sports + Spinal lists six 30-minute follow-ups at £324, against £360 bought one at a time. Prime Sports Physio lists six at £297, against £330. Ask what happens to unused sessions and whether they expire before paying in advance.",
              "Read the cancellation rule too. Complete Physio and Prime Sports Physio both charge the full fee for a cancellation with less than 24 hours' notice.",
            ],
          },
          {
            heading: "Can you get physiotherapy free on the NHS?",
            paragraphs: [
              "Yes. The NHS says physiotherapy is free but the waiting list may be long. In many areas you can refer yourself to community musculoskeletal services without seeing a GP first.",
              "The NHS advises that a private physiotherapist should be chartered (MCSP after the name) and registered with the Health and Care Professions Council. You can [check a physiotherapist's registration](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande) before booking.",
            ],
          },
          {
            heading: "Will health insurance pay?",
            paragraphs: [
              "Physios can see [what insurers ask before recognising them](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni).",
              "It depends on your policy. Call the insurer before the first visit and ask:",
            ],
            bullets: [
              "whether you need a GP referral or an authorisation number;",
              "whether this physiotherapist is recognised;",
              "how many sessions or what amount is covered;",
              "what you would pay yourself, such as an excess.",
            ],
          },
          {
            heading: "If you are a physio setting your price",
            paragraphs: [
              "Use the table as a reference point, then check clinics near you: a sample of nine cannot set your fee. State the length of each appointment, since the lists differ.",
              "Work between visits is rarely on these price lists. EasyPhysio, which we make, lets you send a home programme with videos; it is free for the physio, and the patient pays it separately. It does not handle appointments or bill insurers. You can [try the demo](/demo) or read [how to set up a home exercise programme](/guides/programme-exercices-domicile-patient).",
            ],
          },
        ],
        faq: [
          {
            q: "Why are London physio prices higher?",
            a: "We read only one London clinic, so we can't measure the gap for the city. Its price list shows a higher fee, and it offers several specialist rates above the standard one.",
          },
          {
            q: "Do I need a GP referral for a private physio?",
            a: "Lower Limb Clinic says no referral is needed for any physiotherapy appointment there. An insurer may still ask for one before it pays.",
          },
          {
            q: "Are video physiotherapy appointments available?",
            a: "The NHS says some physiotherapists offer telephone or video appointments. Ask the clinic for its price for that format.",
          },
          {
            q: "Can a physiotherapist visit me at home?",
            a: "The NHS says a home visit may be possible if your condition stops you reaching the surgery or hospital. Private home visits have their own prices, which are not in our table.",
          },
        ],
        sources: [
          {
            label: "Complete Physio, London: price page (read 26/12/2026)",
            url: "https://complete-physio.co.uk/pricing/",
          },
          {
            label: "Loughborough University clinic: price page (read 26/12/2026)",
            url: "https://www.lboro.ac.uk/sport/physiotherapy-clinic/prices/",
          },
          {
            label: "Edinburgh Sports + Spinal: price page (read 26/12/2026)",
            url: "https://physiotherapistsedinburgh.co.uk/prices-2026/",
          },
          {
            label: "Prime Sports Physio, Edinburgh area: price page (read 26/12/2026)",
            url: "https://primesportsphysio.co.uk/pricing/",
          },
          {
            label: "Nuffield Health Cardiff Bay: price page (read 26/12/2026)",
            url: "https://www.nuffieldhealth.com/physiotherapy/cardiff-bay",
          },
          {
            label: "The Independent Physiotherapy Service, Wales: price page (read 26/12/2026)",
            url: "https://www.theips.co.uk/fees.html",
          },
          {
            label: "Belfast Back Care: price page (read 26/12/2026)",
            url: "http://www.belfastbackcare.com/pricing/",
          },
          {
            label: "Lower Limb Clinic, Belfast: price page (read 26/12/2026)",
            url: "https://www.lower-limb.com/services/physiotherapy",
          },
          {
            label: "Kingsbridge at Queen's PEC, Belfast: price page (read 26/12/2026)",
            url: "https://kingsbridgeprivatehospital.com/services/sports-injury-clinic/",
          },
          {
            label: "NHS: physiotherapy (page reviewed 3 April 2025, read 26/12/2026)",
            url: "https://www.nhs.uk/tests-and-treatments/physiotherapy/",
          },
          {
            label: "AXA Health: terms of recognition for physiotherapists (read 26/12/2026)",
            url: "https://provider.axahealth.co.uk/newasset/provider/pdfs/tor-physio-osteo-chiro-dec-26.pdf",
          },
        ],
      }
    }
  },
  {
    slug: "reconnaissance-assureurs-physiotherapeute-royaume-uni",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Se faire reconnaître par les assureurs santé au Royaume-Uni (physiothérapeutes)",
        seoTitle:
          "Reconnaissance assureurs au Royaume-Uni pour un physio",
        seoDescription:
          "Reconnaissance assureurs au Royaume-Uni : ce que Bupa, AXA Health, Aviva, Vitality et WPA demandent à un physio, comment postuler et le reste à charge.",
        description:
          "Ce que les pages officielles de cinq assureurs santé demandent à un physiothérapeute qui veut être reconnu.",
        summary:
          "Pour la reconnaissance par les assureurs au Royaume-Uni, il faut l'inscription au HCPC et une assurance professionnelle, puis chaque assureur ajoute ses règles. AXA Health demande au moins un an d'inscription complète ; Bupa reconnaît des cabinets et demande cinq ans d'exercice au responsable. Aviva et Vitality passent par Healthcode.",
        sections: [
          {
            heading: "Que demande chaque assureur ?",
            paragraphs: [
              "Le HCPC tient le registre obligatoire, la CSP est l'organisation professionnelle, et Healthcode gère le registre des praticiens privés utilisé par les assureurs.",
              "Les lignes Bupa et Vitality viennent de pages lues le 25/12/2026 ; leurs sites ont refusé notre vérification du 26/12/2026. Les autres ont été lues le 26/12/2026.",
            ],
            table: {
              columns: ["Assureur", "Qui est reconnu", "Ce qu'il demande", "Comment postuler"],
              rows: [
                ["Bupa", "Le cabinet", "Responsable inscrit à la CSP et au HCPC avec 5 ans à temps plein après le diplôme ; chaque physio avec CSP, HCPC, assurance et vérification d'antécédents", "Page réseau physiothérapie de Bupa"],
                ["AXA Health", "La personne, ou certains cabinets à sa discrétion", "1 an ou plus d'inscription complète au HCPC, dossier sans restriction, assurance, factures électroniques", "Accepter les conditions sur le Private Practice Register"],
                ["Aviva", "Le praticien", "Nouvelles inscriptions seulement pour les personnes enregistrées chez Healthcode", "Private Practice Register de Healthcode"],
                ["Vitality", "Chaque praticien, aussi en cabinet", "Accepter ses honoraires et conditions", "Via Healthcode"],
                ["WPA", "Le prestataire", "Inscription HCPC, assurance, honoraires écrits au patient avant les soins", "Site de WPA ou Private Practice Register"],
              ],
            },
          },
          {
            heading: "Les pièces à réunir avant de postuler",
            paragraphs: [
              "Indiquez une adresse professionnelle : AXA Health prévient que l'adresse de facturation peut être communiquée aux adhérents.",
            ],
            bullets: [
              "Votre numéro HCPC et la date de votre inscription complète.",
              "Une attestation d'assurance professionnelle en cours, couvrant les patients privés.",
              "Votre adhésion à la CSP si vous visez Bupa.",
              "Un profil sur le Private Practice Register de Healthcode, avec des adresses que les assureurs peuvent voir.",
              "Un moyen d'envoyer des factures électroniques.",
              "Votre liste de tarifs, comparée aux plafonds publiés par chaque assureur.",
            ],
          },
          {
            heading: "Peut-on facturer la différence au patient ?",
            paragraphs: [
              "C'est là que les contrats diffèrent le plus. Lisez ce point avant de fixer votre tarif.",
              "Exemple : votre suivi coûte 60 £ et le plafond d'un assureur est de 45 £ (chiffres inventés). Avec un contrat qui interdit le supplément, vous touchez 45 £. Quand le reste est permis, vous annoncez les 15 £ au patient par écrit avant les soins.",
            ],
            table: {
              columns: ["Assureur", "Ce que nous avons lu"],
              rows: [
                ["AXA Health", "Aucun supplément à l'adhérent, hors franchise ou participation prévue, dans la limite du barème AXA"],
                ["WPA", "Le reste peut être demandé au patient, sauf si vous avez choisi le statut Fee Agreed, qui vous limite aux tarifs WPA"],
                ["Aviva", "Les patients traités dans ses réseaux hospitaliers ne peuvent se voir facturer aucun reste à charge ; la facture va à Aviva"],
                ["Bupa", "Non vérifié"],
                ["Vitality", "Ses honoraires sont à accepter ; règle du reste à charge non vérifiée"],
              ],
            },
          },
          {
            heading: "Et après la reconnaissance ?",
            paragraphs: [
              "Remplir les critères ne garantit rien. AXA Health écrit que la reconnaissance n'est pas un droit, contrôle les praticiens et peut la retirer. Si le praticien n'est pas reconnu, AXA ne couvre pas la demande de remboursement.",
            ],
            bullets: [
              "WPA veut les factures sous 6 mois après les soins, par My WPA ou Healthcode, ni par courrier ni à la main.",
              "Aviva n'accepte plus les factures papier. Le patient doit appeler Aviva avant les soins et vous donner son numéro d'autorisation.",
              "Pour recevoir plus de patients d'Aviva, l'assureur suggère de respecter son barème et indique que les physios peuvent s'inscrire chez IPRS Health, HCML ou Vita Health Group.",
              "AXA Health attend des factures électroniques, de préférence par Healthcode.",
            ],
          },
          {
            heading: "Ce que nous n'avons pas vérifié",
            paragraphs: [
              "Ces pages ne disent pas toutes si les réseaux prennent de nouveaux physios aujourd'hui. Nous n'avons pas non plus comparé les barèmes. Interrogez chaque assureur avant de compter sur ce revenu et lisez les conditions complètes : ceci est un résumé.",
            ],
          },
          {
            heading: "Suivi d'exercices et assureurs",
            paragraphs: [
              "EasyPhysio, que nous éditons, envoie des programmes d'exercices en vidéo et recueille le ressenti de douleur. Il ne facture pas les assureurs, ne produit pas leurs codes et ne vous fait pas reconnaître. Il est gratuit pour le kiné et le patient paie son accès.",
              "Avant de postuler, prévoyez les [cotisations HCPC et CSP](/guides/cotisations-physiotherapeute-royaume-uni), regardez les [tarifs publiés des kinés privés](/guides/prix-seance-kine-prive-royaume-uni) et [vérifiez votre fiche au registre HCPC](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande).",
            ],
          },
        ],
        faq: [
          {
            q: "Un jeune diplômé peut-il être reconnu ?",
            a: "Pas à titre individuel chez AXA Health avant un an d'inscription complète au HCPC. Chez Bupa, la règle des cinq ans vise le responsable du cabinet. Les autres assureurs ont leurs conditions.",
          },
          {
            q: "Être chez Healthcode vaut-il reconnaissance ?",
            a: "Non. Healthcode garde vos informations et transmet votre demande ou vos factures. Chaque assureur décide ensuite.",
          },
          {
            q: "Peut-on soigner un assuré sans être reconnu ?",
            a: "Oui, comme patient qui paie lui-même. Prévenez-le avant que son contrat peut ne rien rembourser.",
          },
          {
            q: "La reconnaissance me suit-elle si je change de cabinet ?",
            a: "Pas forcément. Bupa reconnaît le cabinet, AXA Health la personne. Mettez vos informations à jour et interrogez chaque assureur avant de facturer depuis une nouvelle adresse.",
          },
        ],
        sources: [
          {
            label: "Bupa : réseau physiothérapie, en anglais (lu le 25/12/2026)",
            url: "https://www.bupa.co.uk/healthcare-professionals/for-your-role/therapists/physio-network",
          },
          {
            label: "AXA Health : reconnaissance individuelle, en anglais (lu le 26/12/2026)",
            url: "https://provider.axahealth.co.uk/individual-provider-recognition",
          },
          {
            label: "AXA Health : conditions de reconnaissance des physiothérapeutes, en anglais (lu le 26/12/2026)",
            url: "https://provider.axahealth.co.uk/newasset/provider/pdfs/tor-physio-osteo-chiro-dec-26.pdf",
          },
          {
            label: "Aviva : praticiens, en anglais (lu le 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/",
          },
          {
            label: "Aviva : questions fréquentes, en anglais (lu le 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/frequently-asked-questions/",
          },
          {
            label: "Aviva : questions sur les réseaux, en anglais (lu le 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/network-frequently-asked-questions/",
          },
          {
            label: "Vitality : thérapeutes, en anglais (lu le 25/12/2026)",
            url: "https://www.vitality.co.uk/healthcare-providers/i-am-a-therapist/",
          },
          {
            label: "WPA : conditions de reconnaissance, version de septembre 2024, en anglais (lu le 26/12/2026)",
            url: "https://www.wpa.org.uk/healthcare-providers/terms-of-recognition",
          },
        ],
      },
      en: {
        title:
          "Insurer recognition for physiotherapists in the UK",
        seoTitle:
          "Insurer recognition for UK physiotherapists: who asks what",
        seoDescription:
          "Insurer recognition for physiotherapists in the UK: what Bupa, AXA Health, Aviva, Vitality and WPA ask, how you apply and when you can bill a shortfall.",
        description:
          "What the official pages of five health insurers ask of a physiotherapist who wants to be recognised.",
        summary:
          "To be recognised you need HCPC registration and indemnity insurance, then each insurer adds its own rules. AXA Health asks for at least one year of full registration; Bupa recognises practices and asks for five years from the lead clinician. Aviva and Vitality take applications through Healthcode.",
        sections: [
          {
            heading: "What does each insurer ask?",
            paragraphs: [
              "The Bupa and Vitality rows come from pages read on 25/12/2026; their sites refused our check on 26/12/2026. The others were read on 26/12/2026.",
            ],
            table: {
              columns: ["Insurer", "Who is recognised", "What it asks", "How you apply"],
              rows: [
                ["Bupa", "The practice", "Lead clinician with CSP and HCPC registration and 5 years full time after qualifying; every physio with CSP, HCPC, indemnity and a criminal record check", "Bupa physiotherapy network page"],
                ["AXA Health", "Individuals, or some group practices at its discretion", "1 year or more of full HCPC registration, clean record, indemnity, electronic invoices", "Accept its terms on the Private Practice Register"],
                ["Aviva", "Practitioners", "New registrations only from providers registered with Healthcode", "Healthcode Private Practice Register"],
                ["Vitality", "Each therapist, also within a clinic", "Accept its fees and terms", "Through Healthcode"],
                ["WPA", "Providers", "HCPC registration, indemnity, fees given to patients in writing before treatment", "WPA website or Private Practice Register"],
              ],
            },
          },
          {
            heading: "What to gather before you apply",
            paragraphs: [
              "Use a business address: AXA Health warns that the invoice address you give can be shown to members.",
            ],
            bullets: [
              "Your HCPC registration number and the date of your full registration.",
              "A current professional indemnity certificate that covers private patients.",
              "Your CSP membership, if you want Bupa.",
              "A Healthcode Private Practice Register profile, with practice addresses that you are happy for insurers to see.",
              "A way to send electronic invoices.",
              "Your fee list, checked against each insurer's published maximums.",
            ],
          },
          {
            heading: "Can you charge the patient the difference?",
            paragraphs: [
              "This is where the contracts differ most. Read it before you set your fee.",
              "Example: your follow-up fee is £60 and an insurer's maximum is £45 (invented figures). With a contract that bars top-ups you receive £45. Where a shortfall is allowed, you tell the patient about the £15 in writing before treatment.",
            ],
            table: {
              columns: ["Insurer", "What we read"],
              rows: [
                ["AXA Health", "No extra charge to members, apart from an excess or co-payment, within AXA's fee schedule"],
                ["WPA", "A shortfall may be collected from the patient, unless you signed up as Fee Agreed, which caps you at WPA's rates"],
                ["Aviva", "Patients treated in its hospital networks can't be billed for shortfalls; invoices go to Aviva"],
                ["Bupa", "Not checked"],
                ["Vitality", "You accept its fees; shortfall rule not checked"],
              ],
            },
          },
          {
            heading: "What happens after you are recognised?",
            paragraphs: [
              "Recognition is not guaranteed by meeting the criteria. AXA Health says it is not a right, audits practitioners and may withdraw it. If a practitioner is not recognised, AXA does not cover that claim.",
            ],
            bullets: [
              "WPA wants invoices within 6 months of treatment, through My WPA or Healthcode, not by post or handwritten.",
              "Aviva no longer accepts paper invoices. Ask patients to contact Aviva before treatment and bring their authorisation number.",
              "To get more Aviva referrals, Aviva suggests working within its fee structure and says physiotherapists may wish to register with IPRS Health, HCML or Vita Health Group.",
              "AXA Health expects electronic invoices, preferably through Healthcode.",
            ],
          },
          {
            heading: "What we did not check",
            paragraphs: [
              "These pages do not all say whether networks are taking new physiotherapists now. We did not compare fee levels either. Ask each insurer before you count on income from it, and read the full terms: this is a summary.",
            ],
          },
          {
            heading: "Exercise follow-up and insurers",
            paragraphs: [
              "EasyPhysio, which we make, sends video exercise programmes and collects pain feedback. It does not bill insurers, produce insurer codes or give you recognition. It is free for the physio and the patient pays for access. See [EasyPhysio for UK physios](/en/home-exercise-software/uk).",
              "Before applying, budget your [HCPC and CSP fees](/guides/cotisations-physiotherapeute-royaume-uni), look at [published private physio prices](/guides/prix-seance-kine-prive-royaume-uni) and make sure your [HCPC register entry is correct](/guides/verifier-inscription-physiotherapeute-royaume-uni-irlande).",
            ],
          },
        ],
        faq: [
          {
            q: "Can a new graduate get insurer recognition?",
            a: "Not with AXA Health as an individual until one year of full HCPC registration. At a Bupa practice, the five-year rule applies to the lead clinician. Other insurers set their own terms.",
          },
          {
            q: "Is Healthcode the same as being recognised?",
            a: "No. It holds your details and carries your application or invoices. Each insurer still makes its own decision.",
          },
          {
            q: "Do I have to be recognised to treat an insured patient?",
            a: "You can treat them as a self-paying patient. Tell them beforehand that their policy may pay nothing.",
          },
          {
            q: "Does recognition follow me if I change clinic?",
            a: "Not necessarily. Bupa recognises the practice, while AXA Health recognises individuals. Update your details and ask each insurer before billing from a new address.",
          },
        ],
        sources: [
          {
            label: "Bupa: physiotherapy network (read 25/12/2026)",
            url: "https://www.bupa.co.uk/healthcare-professionals/for-your-role/therapists/physio-network",
          },
          {
            label: "AXA Health: individual provider recognition (read 26/12/2026)",
            url: "https://provider.axahealth.co.uk/individual-provider-recognition",
          },
          {
            label: "AXA Health: terms of recognition for physiotherapists (read 26/12/2026)",
            url: "https://provider.axahealth.co.uk/newasset/provider/pdfs/tor-physio-osteo-chiro-dec-26.pdf",
          },
          {
            label: "Aviva: health practitioners (read 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/",
          },
          {
            label: "Aviva: frequently asked questions (read 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/frequently-asked-questions/",
          },
          {
            label: "Aviva: network questions (read 26/12/2026)",
            url: "https://www.aviva.co.uk/health-insurance/providers/practitioners/network-frequently-asked-questions/",
          },
          {
            label: "Vitality: therapists (read 25/12/2026)",
            url: "https://www.vitality.co.uk/healthcare-providers/i-am-a-therapist/",
          },
          {
            label: "WPA: terms of recognition, revised September 2024 (read 26/12/2026)",
            url: "https://www.wpa.org.uk/healthcare-providers/terms-of-recognition",
          },
        ],
      }
    }
  },
  {
    slug: "verifier-inscription-physiotherapeute-royaume-uni-irlande",
    audience: "patient",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Vérifier qu'un physiothérapeute est bien inscrit, au Royaume-Uni et en Irlande",
        seoTitle:
          "Vérifier un physiothérapeute au Royaume-Uni et en Irlande",
        seoDescription:
          "Vérifier l'inscription d'un physiothérapeute : registre HCPC au Royaume-Uni, registre CORU en Irlande, ce que « Chartered » veut dire et où signaler un doute.",
        description: "Où vérifier l'inscription d'un physiothérapeute, ce que montre le registre et où faire un signalement.",
        summary: "Au Royaume-Uni, cherchez la personne au registre du HCPC ; en Irlande, au registre de CORU. « Chartered » désigne l'adhésion à l'association professionnelle, en plus de l'inscription obligatoire.",
        sections: [
          {
            heading: "Royaume-Uni et Irlande côte à côte",
            paragraphs: ["Chaque pays a son registre officiel. Les deux se consultent gratuitement et sans créer de compte."],
            table: {
              columns: ["Ce que vous cherchez", "Royaume-Uni", "Irlande"],
              rows: [
                ["Registre officiel", "HCPC", "CORU"],
                ["Rechercher avec", "La profession et le nom, ou le numéro", "Le nom ou le numéro"],
                ["Ce que montre la fiche", "Nom, statut, numéro, zone de travail approximative", "Au moins le nom et le numéro"],
                ["Titre protégé", "Physiotherapist, physical therapist", "Physiotherapist"],
                ["Organisme des membres « chartered »", "CSP", "ISCP"],
                ["Où signaler un fait grave", "HCPC", "CORU, un formulaire par professionnel"],
              ],
            },
          },
          {
            heading: "Royaume-Uni : consulter le registre HCPC",
            paragraphs: [
              "Choisissez la profession dans la liste, puis tapez le nom de famille. Si vous avez le numéro d'inscription, utilisez-le : il ouvre directement la bonne fiche. Celui d'un kiné commence par PH, suivi de six chiffres au plus.",
              "Regardez d'abord le statut. « Registered » veut dire qu'aucune restriction, aucun avertissement ni aucune condition ne pèse sur son exercice. S'il y en a, la fiche l'indique et donne un lien vers le détail.",
              "Cliquez sur le nom pour voir les dates de l'inscription en cours. Le registre ne donne ni téléphone ni adresse : il sert à vérifier un kiné que vous avez déjà trouvé.",
            ],
          },
          {
            heading: "Irlande : consulter le registre CORU",
            paragraphs: [
              "CORU inscrit les kinés en Irlande. Depuis la fin de la période de transition, le 30 septembre 2018, seules les personnes inscrites peuvent porter le titre de physiotherapist.",
              "Un nom introuvable, un doute entre deux personnes ? CORU répond à registration@coru.ie ou au 01 293 3160.",
            ],
          },
          {
            heading: "Le nom n'apparaît pas : que faut-il comprendre ?",
            paragraphs: ["Pas forcément le pire. Vérifiez dans cet ordre :"],
            bullets: [
              "L'orthographe. Essayez le nom seul, puis le nom de naissance ou d'usage.",
              "Le pays. Un kiné de Belfast figure au registre HCPC, un kiné de Dublin à celui de CORU.",
              "Le numéro. Demandez-le au cabinet. La question est normale et la réponse tient en une ligne.",
              "Toujours rien ? La personne n'est peut-être pas inscrite, ou a été radiée après une audience. Interrogez le registre avant de prendre rendez-vous.",
            ],
          },
          {
            heading: "Que veut dire « chartered » en plus ?",
            paragraphs: [
              "L'inscription est le minimum légal. « Chartered » veut dire que la personne adhère aussi à l'organisme professionnel : la Chartered Society of Physiotherapy au Royaume-Uni, ou l'Irish Society of Chartered Physiotherapists en Irlande, où seuls les membres de l'ISCP peuvent se dire Chartered Physiotherapist.",
              "L'annuaire de l'ISCP sert aussi à trouver quelqu'un : il se filtre par problème, comté, ville ou code postal. Au Royaume-Uni, les assureurs privés ont [leurs propres listes de kinés reconnus](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni) : vérifiez-les aussi si votre assurance paie.",
            ],
          },
          {
            heading: "Si quelque chose ne va pas",
            paragraphs: [
              "Au Royaume-Uni, porter un titre protégé pour tromper le public est une infraction pénale, passible d'une forte amende et d'un casier judiciaire. Écrivez à ftp@hcpc-uk.org avec ce que vous avez : une capture du site, un dépliant, une facture.",
              "En Irlande, CORU propose un formulaire de plainte à télécharger. Donnez le nom, la profession, le lieu de travail, les dates et les faits, et joignez vos documents. CORU traite les faits graves, ceux qui font douter de l'aptitude à exercer. Pour un retard ou une facture contestée, parlez-en d'abord au cabinet.",
            ],
          },
        ],
        faq: [
          { q: "Comment vérifier qu'un kiné est inscrit au Royaume-Uni ?", a: "Cherchez-le au registre HCPC par profession et nom, ou par numéro d'inscription. Le statut doit indiquer Registered." },
          { q: "À quoi ressemble le numéro HCPC d'un kiné ?", a: "Il commence par PH, suivi de six chiffres au plus, par exemple PH123456." },
          { q: "Comment vérifier un kiné en Irlande ?", a: "Cherchez-le au registre CORU par nom ou par numéro. CORU répond aussi à registration@coru.ie." },
          { q: "Le registre montre-t-il les sanctions ?", a: "Au Royaume-Uni, la fiche indique les avertissements et les conditions d'exercice en cours, avec un lien vers le détail. La mention Registered seule veut dire qu'il n'y en a pas." },
          { q: "Un kiné inscrit est-il remboursé ?", a: "L'inscription ne dit rien du prix. Voyez [le prix d'une séance privée au Royaume-Uni](/guides/prix-seance-kine-prive-royaume-uni) et [ce qui se récupère en Irlande](/guides/remboursement-kine-irlande-impots-assurance)." },
        ],
        sources: [
          {
            label: "HCPC : comment consulter le registre (lu le 26/12/2026)",
            url: "https://www.hcpc-uk.org/check-the-register/how-to-check/"
          },
          {
            label: "HCPC : signaler un problème (lu le 26/12/2026)",
            url: "https://www.hcpc-uk.org/concerns/raising-concerns/"
          },
          {
            label: "HCPC : usage abusif d'un titre (lu le 26/12/2026)",
            url: "https://www.hcpc-uk.org/concerns/what-we-investigate/misuse-of-title/"
          },
          {
            label: "CSP : pourquoi un chartered physiotherapist (lu le 25/12/2026)",
            url: "https://www.csp.org.uk/public-patient/find-physiotherapist/why-chartered-physiotherapist"
          },
          {
            label: "CORU : questions fréquentes (lu le 26/12/2026)",
            url: "https://www.coru.ie/public-protection/frequently-asked-questions/"
          },
          {
            label: "CORU : faire une plainte (lu le 26/12/2026)",
            url: "https://www.coru.ie/public-protection/fitness-to-practise/how-to-make-a-complaint-service-user-member-of-the-public/"
          },
          {
            label: "ISCP : devenir membre (lu le 25/12/2026)",
            url: "https://www.iscp.ie/become-a-member/"
          },
          {
            label: "ISCP : trouver un physiothérapeute (lu le 26/12/2026)",
            url: "https://www.iscp.ie/find-a-physio/"
          }
        ]
      },
      en: {
        title: "How to check a physiotherapist is registered in the UK and Ireland",
        seoTitle:
          "Check a physiotherapist is registered: UK and Ireland",
        seoDescription:
          "Check a physiotherapist is registered: the HCPC register in the UK, the CORU register in Ireland, what chartered means, and where to report a concern.",
        description: "Where to check a physiotherapist's registration, what the register shows and where to raise a concern.",
        summary: "In the UK, look the person up on the HCPC register; in Ireland, on the CORU register. Chartered means membership of the professional body on top of the compulsory registration.",
        sections: [
          {
            heading: "UK and Ireland side by side",
            paragraphs: ["Each country has its own official register. Both are free to search and neither asks you to create an account."],
            table: {
              columns: ["What you want to know", "United Kingdom", "Ireland"],
              rows: [
                ["Official register", "HCPC", "CORU"],
                ["What to search with", "Profession and surname, or registration number", "Name or registration number"],
                ["What the entry shows", "Name, status, number, approximate work area", "At least the name and registration number"],
                ["Protected title", "Physiotherapist, physical therapist", "Physiotherapist"],
                ["Body for chartered members", "CSP", "ISCP"],
                ["Where to report a serious concern", "HCPC", "CORU, with one form per physiotherapist"],
              ],
            },
          },
          {
            heading: "UK: check the HCPC register",
            paragraphs: [
              "Choose the profession in the list, then type the surname. If you have the registration number, use that instead: it opens the right record directly. A physiotherapist's number starts with PH, followed by up to six digits.",
              "Look at the status first. \"Registered\" means there are no restrictions, cautions or conditions on the person's practice. If there is a caution or a condition, the entry says so and links to the details.",
              "Click the name to see the dates of the current registration period. The register doesn't give a phone number or an address, so use it to check someone you have already found.",
            ],
          },
          {
            heading: "Ireland: check the CORU register",
            paragraphs: [
              "CORU registers physiotherapists in Ireland. Since 30 September 2018, when the transition period ended, only people on its register can use the title physiotherapist.",
              "Can't find someone, or not sure you have the right person? CORU answers questions at registration@coru.ie or on 01 293 3160.",
            ],
          },
          {
            heading: "The name isn't there: what does it mean?",
            paragraphs: ["Don't assume the worst. Check these points in order:"],
            bullets: [
              "Spelling. Try the surname alone, then a maiden or married name.",
              "The country. A physio working in Belfast is on the HCPC register, one in Dublin is on CORU's.",
              "The number. Ask the clinic for it. It is a normal question and takes one line to answer.",
              "Still nothing? The person may not be registered, or may have been removed after a hearing. Ask the regulator before you book.",
            ],
          },
          {
            heading: "What does chartered add?",
            paragraphs: [
              "Registration is the legal minimum. Chartered means the person also belongs to the professional body: the Chartered Society of Physiotherapy in the UK, or the Irish Society of Chartered Physiotherapists in Ireland, where only ISCP members may use the title Chartered Physiotherapist.",
              "The ISCP directory is also a way to find someone: you can filter by condition, county, city or postcode. In the UK, private insurers have [their own recognition lists](/guides/reconnaissance-assureurs-physiotherapeute-royaume-uni), so check that as well if your insurer is paying.",
            ],
          },
          {
            heading: "If something is wrong",
            paragraphs: [
              "In the UK, using a protected title to deceive people is a criminal offence. It can lead to a large fine and a criminal record. Write to ftp@hcpc-uk.org with what you have: a screenshot of the website, a leaflet, an invoice.",
              "In Ireland, CORU has a complaint form to download. Give the name, profession and workplace, the dates and what happened, and attach your documents. CORU deals with serious matters that raise a doubt about someone's ability to practise. For a late appointment or a disputed bill, talk to the clinic first.",
            ],
          },
        ],
        faq: [
          { q: "How do I check if a physiotherapist is registered in the UK?", a: "Search the HCPC register by profession and surname, or by registration number. The status should say Registered." },
          { q: "What does an HCPC physiotherapist number look like?", a: "It starts with PH, followed by up to six digits, for example PH123456." },
          { q: "How do I check a physiotherapist in Ireland?", a: "Search the CORU register by name or registration number. CORU also answers at registration@coru.ie." },
          { q: "Does the register show complaints?", a: "In the UK, the entry shows cautions and conditions of practice that are in force, with a link to the details. Registered on its own means there are none." },
          { q: "Does being registered mean the first visit is free or refunded?", a: "No. Registration says nothing about price. See [what a private session costs in the UK](/guides/prix-seance-kine-prive-royaume-uni) and [what you can claim back in Ireland](/guides/remboursement-kine-irlande-impots-assurance)." },
        ],
        sources: [
          {
            label: "HCPC: how to check the register (read 26/12/2026)",
            url: "https://www.hcpc-uk.org/check-the-register/how-to-check/"
          },
          {
            label: "HCPC: raising concerns (read 26/12/2026)",
            url: "https://www.hcpc-uk.org/concerns/raising-concerns/"
          },
          {
            label: "HCPC: misuse of title (read 26/12/2026)",
            url: "https://www.hcpc-uk.org/concerns/what-we-investigate/misuse-of-title/"
          },
          {
            label: "CSP: why see a chartered physiotherapist (read 25/12/2026)",
            url: "https://www.csp.org.uk/public-patient/find-physiotherapist/why-chartered-physiotherapist"
          },
          {
            label: "CORU: frequently asked questions (read 26/12/2026)",
            url: "https://www.coru.ie/public-protection/frequently-asked-questions/"
          },
          {
            label: "CORU: how to make a complaint (read 26/12/2026)",
            url: "https://www.coru.ie/public-protection/fitness-to-practise/how-to-make-a-complaint-service-user-member-of-the-public/"
          },
          {
            label: "ISCP: become a member (read 25/12/2026)",
            url: "https://www.iscp.ie/become-a-member/"
          },
          {
            label: "ISCP: find a physio (read 26/12/2026)",
            url: "https://www.iscp.ie/find-a-physio/"
          }
        ]
      }
    }
  },
);
