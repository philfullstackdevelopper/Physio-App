// Guides publics (pages /guides et /guides/<slug>) : des articles utiles aux
// kinés et aux patients, écrits pour être trouvés sur Google et repris par les
// assistants IA (« logiciel exercices kiné », « exercices de kiné à la maison »…).
//
// Règles :
// - Rien de clinique ici (pas de protocole, pas de consigne d'exercice) : ce
//   contenu n'est pas relu par le kiné partenaire. On décrit l'outil et
//   l'organisation du suivi, et on renvoie toujours au kiné du patient.
// - Les montants viennent de lib/billing/patientPlans.ts via des repères
//   {kine}, {low}, {high}, {trial} remplacés à l'affichage.
// - Français = texte de référence ; l'anglais est une traduction de Claude.

import { OVERSEAS_GUIDES } from "./guidesOverseas.ts";

export type GuideLocale = "fr" | "en";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Tableau comparatif : 1re colonne = le critère. Liens « [texte](/adresse) » acceptés. */
  table?: { columns: string[]; rows: string[][] };
}

export interface GuideText {
  title: string;
  /** Versions courtes pour Google (≤ 60 et ≤ 160 caractères), si les textes affichés sont plus longs. */
  seoTitle?: string;
  seoDescription?: string;
  /** Phrase sous le titre, reprise dans la description Google. */
  description: string;
  sections: GuideSection[];
  /** Sources citées (pages officielles, avec la date de relevé dans le texte). */
  sources?: { label: string; url: string }[];
  /** « En bref » : la réponse directe en 1 à 2 phrases, affichée sous le titre
   *  (extrait mis en avant par Google, phrase reprise par les assistants IA). */
  summary?: string;
  /** Questions fréquentes (formulées comme les recherches), avec données FAQPage. */
  faq?: { q: string; a: string }[];
}

export interface Guide {
  slug: string;
  audience: "kine" | "patient";
  published: string;
  updated: string;
  /** Calculateur affiché sous l'en-tête du guide (components/GuideTools.tsx). */
  tool?: "fami" | "refund" | "cotation" | "carpimko";
  text: Record<GuideLocale, GuideText>;
}

export const GUIDES: Guide[] = [
  {
    slug: "logiciel-exercices-kine-gratuit",
    audience: "kine",
    published: "2026-11-16",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Logiciel et application kiné gratuits : ce qui l'est vraiment",
        seoTitle: "Logiciel et application kiné gratuits : 5 offres (2026)",
        summary: "Oui : EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients. Le kiné compose des programmes à partir d'exercices filmés, le patient les suit sur son téléphone, et le kiné voit les séances faites et la douleur notée.",
        sources: [
          { label: "Agence du Numérique en Santé : liste des hébergeurs certifiés HDS (consultée le 21/12/2026)", url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies" },
          { label: "Weasyo Pro : offre et tarifs (page lue le 23/12/2026)", url: "https://weasyo.com/pro/" },
          { label: "KineHub : offre et tarifs (page lue le 23/12/2026)", url: "https://kinehub.fr" },
          { label: "FullPhysio : offre et tarifs (page lue le 23/12/2026)", url: "https://fullphysio.com" },
          { label: "Kinedo : offre et tarifs (page lue le 22/12/2026)", url: "https://kinedo.app" }
        ],
        faq: [
          { q: "Existe-t-il un logiciel kiné vraiment gratuit ?", a: "Oui. EasyPhysio est gratuit pour le kiné : pas d'abonnement, pas de limite de patients ni de programmes. C'est le patient qui choisit de souscrire au suivi entre les séances." },
          { q: "Comment un logiciel peut-il être gratuit pour le kiné ?", a: "Le patient qui souscrit paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement) et, à son kiné, le prix du programme fixé par celui-ci, versé sans commission. Le kiné ne paie rien." },
          { q: "Faut-il installer quelque chose au cabinet ?", a: "Non. Le kiné utilise EasyPhysio depuis un navigateur ; le patient ouvre le lien ou le QR code de son kiné sur son téléphone, sans rien installer (l'appli iPhone et Android arrive bientôt). La [démo](/demo) s'essaie sans inscription." },
        ],
        description:
          "Logiciel et application d'exercices gratuits pour le kiné, sans abonnement ni limite de patients : exercices filmés, suivi de la douleur et des séances.",
        sections: [
          {
            heading: "Ce que vous avez sans rien payer",
            paragraphs: [],
            bullets: [
              "une bibliothèque d'exercices [montrés en vidéo](/guides/envoyer-exercices-video-patient), avec leurs consignes ;",
              "des programmes à composer, puis à ajuster pour un patient précis ;",
              "la séance guidée pas à pas sur le téléphone du patient, sans rien installer ;",
              "les séances faites et la douleur notée, avant le rendez-vous suivant ;",
              "une messagerie avec le patient ;",
              "des données de santé chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds), en France.",
            ],
          },
          {
            heading: "Qui paie, alors ?",
            paragraphs: [
              "Le patient, s'il choisit de souscrire au suivi entre les séances. Il paie deux choses :",
            ],
            bullets: [
              "l'accès à l'application, {low} € à {high} € par mois selon l'engagement ;",
              "le programme de son kiné, au prix que vous fixez ({kine} € par mois par défaut, de 0 à 500 €), les mois où vous le mettez à jour. L'argent arrive sur votre compte, sans commission.",
            ],
          },
          {
            heading: "Quelles applications kiné sont gratuites ?",
            paragraphs: [
              "Cinq offres gratuites pour le kiné, relevées sur les sites des éditeurs les 22 et 23 décembre 2026. « Gratuit » n'y veut pas dire la même chose partout. Pour la cotation, l'anatomie ou les remplacements, voir [les applications kiné utiles, tâche par tâche](/guides/application-kine)."
            ],
            table: {
              columns: [
                "Application",
                "Ce qui est gratuit",
                "La limite"
              ],
              rows: [
                [
                  "EasyPhysio",
                  "Programmes en vidéo, suivi des séances et de la douleur, messagerie, patients illimités",
                  "Le patient paie son accès après la phase pilote"
                ],
                [
                  "Weasyo Pro",
                  "Envoi de programmes d'exercices, sans limite de nombre",
                  "Hébergeur des données non indiqué sur la page lue"
                ],
                [
                  "KineHub (HubFree)",
                  "Agenda, dossier patient, questionnaires, patients illimités",
                  "Exercices, appli patient et messagerie à partir de 19 € par mois"
                ],
                [
                  "FullPhysio",
                  "Version gratuite avec une partie des contenus",
                  "3 patients au maximum, puis 25 € par mois"
                ],
                [
                  "Kinedo",
                  "Version gratuite",
                  "3 patients au maximum"
                ]
              ]
            }
          },
          {
            heading: "Ce que coûtent les autres",
            paragraphs: [
              "La plupart des logiciels d'exercices demandent un abonnement mensuel au kiné, souvent entre 19 et 50 €, qu'il suive deux patients ou quarante. Les prix de douze logiciels, relevés sur leurs sites : [comparatif 2026](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
          {
            heading: "Ce qu'EasyPhysio ne fait pas",
            paragraphs: [
              "Ni la facturation SESAM-Vitale, ni l'agenda, ni la téléconsultation. Gardez votre logiciel de cabinet : EasyPhysio s'occupe seulement de ce que le patient fait chez lui.",
            ],
          },
          {
            heading: "Votre premier patient en trois étapes",
            paragraphs: [],
            bullets: [
              "ouvrez la [démo](/demo) : elle s'essaie sans inscription, avec des patients fictifs ;",
              "créez votre compte et composez un programme avec les exercices filmés ;",
              "envoyez au patient votre lien ou votre QR code : il l'ouvre sur son téléphone et trouve son programme.",
            ],
          },
          {
            heading: "Vous suivez des sportifs ?",
            paragraphs: [
              "Le guide [suivre le retour au sport à distance](/guides/kine-du-sport-suivi-retour-au-sport) montre comment s'en servir entre la rééducation et la reprise.",
            ],
          },
        ],
      },
      en: {
        title: "Free exercise software for physios: what is really free",
        seoTitle: "Free exercise software for physios: 5 plans (2026)",
        summary: "Yes: EasyPhysio is free for physios, with no subscription and no patient limit. The physio builds programs from filmed exercises, the patient follows them on their phone, and the physio sees sessions done and pain rated.",
        sources: [
          { label: "Agence du Numérique en Santé: list of HDS-certified hosts (read on 21/12/2026)", url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies" },
          { label: "Weasyo Pro: plans and prices (page read on 23/12/2026)", url: "https://weasyo.com/pro/" },
          { label: "KineHub: plans and prices (page read on 23/12/2026)", url: "https://kinehub.fr" },
          { label: "FullPhysio: plans and prices (page read on 23/12/2026)", url: "https://fullphysio.com" },
          { label: "Kinedo: plans and prices (page read on 22/12/2026)", url: "https://kinedo.app" }
        ],
        faq: [
          { q: "Is there truly free physio exercise software?", a: "Yes. EasyPhysio is free for the physio: no subscription, no limit on patients or programs. The patient chooses whether to subscribe to follow-up between sessions." },
          { q: "How can software be free for the physio?", a: "A patient who subscribes pays for app access (€{low} to €{high} a month depending on commitment) and, to their physio, the program price the physio sets, paid with no commission. The physio pays nothing." },
          { q: "Do I need to install anything at the practice?", a: "No. The physio uses EasyPhysio in a web browser; the patient opens their physio's link or QR code on their phone, with nothing to install (the iPhone and Android app is coming soon). The [demo](/demo) works without signing up." },
        ],
        description:
          "EasyPhysio is free exercise software for physiotherapists, with no subscription and no patient limit: filmed exercises, pain and adherence tracking.",
        seoDescription:
          "Free exercise software for physiotherapists: 5 real free plans compared, their limits, and what EasyPhysio gives with no subscription and no patient limit.",
        sections: [
          {
            heading: "What you get without paying",
            paragraphs: [],
            bullets: [
              "a library of exercises [shown on video](/guides/envoyer-exercices-video-patient), with instructions;",
              "programmes you build, then adjust for one patient;",
              "sessions guided step by step on the patient's phone, with nothing to install;",
              "sessions done and pain rated, before the next appointment;",
              "messaging with the patient;",
              "health data kept with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds) in France.",
            ],
          },
          {
            heading: "So who pays?",
            paragraphs: [
              "The patient, if they choose to subscribe to follow-up between sessions. They pay for two things:",
            ],
            bullets: [
              "app access, €{low} to €{high} a month depending on commitment;",
              "their physio's programme, at the price you set (€{kine} a month by default, from €0 to €500), in months when you update it. The money goes to your account, with no commission.",
            ],
          },
          {
            heading: "Which physio apps are free?",
            paragraphs: [
              "Five plans that cost the physio nothing, taken from the vendors' sites on 22 and 23 December 2026. All but EasyPhysio are mainly aimed at physios in France. \"Free\" doesn't mean the same thing everywhere. For billing codes, anatomy or locum work, see [useful physio apps in France, job by job](/guides/application-kine)."
            ],
            table: {
              columns: [
                "App",
                "What is free",
                "The limit"
              ],
              rows: [
                [
                  "EasyPhysio",
                  "Video programmes, session and pain tracking, messaging, unlimited patients",
                  "The patient pays for access after the pilot phase"
                ],
                [
                  "Weasyo Pro",
                  "Sending exercise programmes, with no cap on the number",
                  "Data host not stated on the page we read"
                ],
                [
                  "KineHub (HubFree)",
                  "Diary, patient records, questionnaires, unlimited patients",
                  "Exercises, patient app and messaging from €19 a month"
                ],
                [
                  "FullPhysio",
                  "Free version with part of the content",
                  "3 patients at most, then €25 a month"
                ],
                [
                  "Kinedo",
                  "Free version",
                  "3 patients at most"
                ]
              ]
            }
          },
          {
            heading: "What the others cost",
            paragraphs: [
              "Most exercise software charges the physio a monthly subscription, often between €19 and €50, whether they follow two patients or forty. Prices of twelve tools, taken from their own sites: [2026 comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
          {
            heading: "What EasyPhysio does not do",
            paragraphs: [
              "No SESAM-Vitale billing, no diary, no telehealth. Keep your practice software: EasyPhysio only covers what the patient does at home.",
            ],
          },
          {
            heading: "Your first patient in three steps",
            paragraphs: [],
            bullets: [
              "open the [demo](/demo): it works without signing up, with fictional patients;",
              "create your account and build a programme from the filmed exercises;",
              "send the patient your link or QR code: they open it on their phone and find their programme.",
            ],
          },
          {
            heading: "Working with athletes?",
            paragraphs: [
              "The guide to [following return to sport remotely](/guides/kine-du-sport-suivi-retour-au-sport) shows how to use it between rehab and competition.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "programme-exercices-domicile-patient",
    audience: "kine",
    published: "2026-11-16",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Programme d'exercices à domicile du kiné : 5 principes pour qu'il soit suivi",
        seoTitle: "Exercices à domicile du kiné : 5 principes pour les suivre",
        summary: "Un programme à domicile est mieux suivi s'il est court, montré, guidé, et relu par le kiné. La non-observance peut atteindre 70 % selon une revue de 30 études (Essery, 2017). Dans un petit essai, des personnes âgées réalisaient mieux 2 exercices que 8.",
        faq: [
          {
            q: "Quel pourcentage de patients ne fait pas ses exercices ?",
            a: "La non-observance peut atteindre 70 % pour les programmes à domicile, selon une revue de 30 études publiée en 2017. C'est un maximum relevé, pas une moyenne."
          },
          {
            q: "Combien d'exercices mettre dans un programme à domicile ?",
            a: "Aucune étude ne fixe de nombre idéal. Dans un essai de 15 personnes âgées, celles qui avaient 2 exercices les réalisaient mieux que celles qui en avaient 8. Le kiné décide selon son patient."
          },
          {
            q: "Les rappels et les objectifs sont-ils utiles ?",
            a: "Un peu. Une synthèse de 2024 mesure un effet faible des relances, des objectifs et des techniques de motivation, et un meilleur résultat quand on en combine plusieurs."
          }
        ],
        description: "Combien d'exercices donner, et pourquoi jusqu'à 70 % des patients décrochent : 5 principes pour un programme à domicile, avec ce que disent les études.",
        sections: [
          {
            heading: "Combien de patients ne suivent pas leur programme ?",
            paragraphs: [
              "Une revue de 30 études publiée en 2017 (Essery et ses collègues) rappelle que la non-observance des exercices à domicile peut atteindre 70 %. C'est un maximum relevé dans la littérature, pas une moyenne : personne ne peut vous dire le chiffre de votre cabinet.",
              "La même revue cherche ce qui annonce un bon suivi. Cinq facteurs ressortent : l'intention de faire le programme, la motivation, la confiance du patient dans sa capacité à le faire, ses habitudes d'exercice passées et le soutien de son entourage."
            ]
          },
          {
            heading: "Combien d'exercices donner ?",
            paragraphs: [
              "En 1999, une équipe a réparti 15 personnes de 67 à 82 ans en trois groupes : 2, 5 ou 8 exercices à faire chez elles. Le groupe à 2 exercices les réalisait mieux que le groupe à 8 ; celui à 5 ne se distinguait d'aucun des deux. En revanche, l'assiduité déclarée était la même partout.",
              "Quinze personnes, c'est très peu. L'essai ne donne pas de nombre idéal, et ses auteurs le disent. Il rappelle seulement qu'ajouter des exercices a un prix : la qualité d'exécution. Le nombre reste votre décision, selon le patient."
            ]
          },
          {
            heading: "Les 5 principes, et comment les appliquer",
            paragraphs: [
              "Ce tableau traduit ces constats en gestes concrets. La colonne de droite vient de la pratique, pas d'un essai."
            ],
            table: {
              columns: ["Principe", "Pourquoi", "En pratique"],
              rows: [
                ["1. Court", "Moins d'exercices, mieux faits (essai de 1999, 15 personnes)", "Demandez-vous lequel vous retireriez en premier, puis retirez-le"],
                ["2. Montré", "Un mouvement oublié n'est pas fait, ou mal fait", "Une vidéo ou un dessin sous les yeux [au moment de le faire](/guides/envoyer-exercices-video-patient)"],
                ["3. Guidé", "La confiance du patient compte (revue de 2017)", "L'ordre, les répétitions et le repos écrits, rien à deviner"],
                ["4. Fixé avec lui", "L'intention compte aussi", "Le patient choisit ses jours et son heure avant de partir"],
                ["5. Relu", "Se fixer des objectifs et être relancé a un effet, petit mais mesuré (synthèse de 2024)", "Ouvrez le rendez-vous suivant par : « Qu'est-ce qui a coincé ? »"]
              ]
            }
          },
          {
            heading: "Faut-il s'attendre à un grand effet ?",
            paragraphs: [
              "Non. Une synthèse de 19 revues parue en 2024 (Ley et Putz) conclut à un effet faible des techniques de motivation sur l'observance, avec un niveau de preuve bas. Combiner plusieurs techniques marche mieux qu'en utiliser une seule. Méfiez-vous donc d'un logiciel qui promet de doubler l'assiduité."
            ]
          },
          {
            heading: "Ce qu'EasyPhysio prend en charge",
            paragraphs: [
              "La vidéo ou le dessin, l'ordre des exercices, les séries, les répétitions et le minuteur des maintiens sont dans la séance guidée, sur le téléphone du patient. À la fin, il note sa douleur. Vous voyez [les séances faites](/guides/savoir-si-patient-fait-ses-exercices) et vous ajustez le programme de ce patient seulement.",
              "Choisir les exercices, les doser et décider du passage à l'étape suivante reste votre travail. Pour un patient sans téléphone, la séance s'imprime : voir [la fiche d'exercices à imprimer](/guides/fiche-exercices-kine-imprimer-pdf)."
            ]
          }
        ],
        sources: [
          {
            label: "Henry et al., Physical Therapy, 1999 : 2, 5 ou 8 exercices (résumé lu le 20/12/2026)",
            url: "https://search.pedro.org.au/search-results/record-detail/1880"
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017 : revue de 30 études (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          },
          {
            label: "Ley et Putz, Systematic Reviews, 2024 : synthèse de 19 revues (résumé lu le 20/12/2026)",
            url: "https://link.springer.com/article/10.1186/s13643-024-02538-9"
          }
        ]
      },
      en: {
        title: "Home exercise programmes from your physio: 5 principles that make them stick",
        seoTitle: "Home exercise programmes: 5 principles that make them stick",
        summary: "A home programme is followed better when it is short, shown, guided and reviewed by the physio. Non-adherence can reach 70% according to a review of 30 studies (Essery, 2017). In a small trial, older adults performed 2 exercises better than 8.",
        faq: [
          {
            q: "What percentage of patients don't do their home exercises?",
            a: "Non-adherence can reach 70% for home programmes, according to a review of 30 studies published in 2017. That is an upper figure, not an average."
          },
          {
            q: "How many exercises should a home programme have?",
            a: "No study sets an ideal number. In a trial of 15 older adults, those given 2 exercises performed them better than those given 8. The physio decides for each patient."
          },
          {
            q: "Do reminders and goals help?",
            a: "A little. A 2024 overview measured a small effect of follow-up, goal setting and motivation techniques, and a better result when several are combined."
          }
        ],
        description: "How many exercises to give, and why up to 70% of patients may drop off: 5 principles for a home programme that gets done, with what the studies say.",
        seoDescription:
          "How many exercises should a home programme have, and why may up to 70% of patients drop off? Five principles for a plan that gets done, from the studies.",
        sections: [
          {
            heading: "How many patients don't follow their programme?",
            paragraphs: [
              "A review of 30 studies published in 2017 (Essery and colleagues) notes that non-adherence to home exercise can reach 70%. That is an upper figure found in the literature, not an average: nobody can tell you the number for your own practice.",
              "The same review looks at what predicts good adherence. Five factors stand out: intending to do the programme, motivation, the patient's confidence that they can do it, past exercise habits, and support from people around them."
            ]
          },
          {
            heading: "How many exercises should you give?",
            paragraphs: [
              "In 1999, a team split 15 people aged 67 to 82 into three groups: 2, 5 or 8 exercises to do at home. The 2-exercise group performed them better than the 8-exercise group; the 5-exercise group did not differ from either. Reported adherence, however, was the same in all three.",
              "Fifteen people is very few. The trial gives no ideal number, and its authors say so. It only shows that adding exercises has a price: how well they are done. The number is your call, patient by patient."
            ]
          },
          {
            heading: "The 5 principles, and how to apply them",
            paragraphs: [
              "This table turns those findings into things you can do. The right-hand column comes from practice, not from a trial."
            ],
            table: {
              columns: ["Principle", "Why", "In practice"],
              rows: [
                ["1. Short", "Fewer exercises, done better (1999 trial, 15 people)", "Ask which one you would drop first, then drop it"],
                ["2. Shown", "A forgotten movement is skipped, or done badly", "A video or drawing in view [while doing it](/guides/envoyer-exercices-video-patient)"],
                ["3. Guided", "The patient's confidence matters (2017 review)", "Order, repetitions and rest written down, nothing to guess"],
                ["4. Agreed together", "Intention matters too", "The patient picks their days and time before leaving"],
                ["5. Reviewed", "Goals and follow-up have an effect, small but measured (2024 overview)", "Open the next appointment with: \"What got in the way?\""]
              ]
            }
          },
          {
            heading: "Should you expect a big effect?",
            paragraphs: [
              "No. An overview of 19 reviews published in 2024 (Ley and Putz) finds a small effect of motivation techniques on adherence, with low certainty of evidence. Combining several techniques works better than using one. So be wary of software that promises to double adherence."
            ]
          },
          {
            heading: "What EasyPhysio takes care of",
            paragraphs: [
              "The video or drawing, the order of exercises, the sets, the repetitions and the hold timer are in the guided session on the patient's phone. At the end, they rate their pain. You see [the sessions done](/guides/savoir-si-patient-fait-ses-exercices) and adjust the programme for that patient only.",
              "Choosing the exercises, setting the dose and deciding when to move on remain your job. For a patient without a phone, the session can be printed: see [printable exercise sheets](/guides/fiche-exercices-kine-imprimer-pdf)."
            ]
          }
        ],
        sources: [
          {
            label: "Henry et al., Physical Therapy, 1999: 2, 5 or 8 exercises (abstract read 20/12/2026)",
            url: "https://search.pedro.org.au/search-results/record-detail/1880"
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017: review of 30 studies (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          },
          {
            label: "Ley and Putz, Systematic Reviews, 2024: overview of 19 reviews (abstract read 20/12/2026)",
            url: "https://link.springer.com/article/10.1186/s13643-024-02538-9"
          }
        ]
      }
    },
  },
  {
    slug: "suivi-entre-seances-kine-remuneration",
    audience: "kine",
    published: "2026-11-16",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Suivi entre les séances : comment le kiné peut être payé",
        summary:
          "L'Assurance maladie ne paie pas le temps passé entre les séances à adapter les exercices. Vous pouvez le facturer comme un acte hors nomenclature, à un prix accepté d'avance. À {kine} par mois, 20 patients représentent 120 €.",
        sources: [
          { label: "Ordre des masseurs-kinésithérapeutes : article R.4321-98 commenté (consulté le 21/12/2026)", url: "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/" },
          { label: "ameli.fr : guide pratique de la NGAP en masso-kinésithérapie (consulté le 21/12/2026)", url: "https://www.ameli.fr/content/kine-guide-ngap" }
        ],
        faq: [
          {
            q: "Le suivi entre les séances est-il remboursé ?",
            a: "Non. L'Assurance maladie rembourse les séances inscrites à la nomenclature. Le travail sur le programme entre deux séances est un acte à part, payé par le patient.",
          },
          {
            q: "Peut-on facturer tous les mois automatiquement ?",
            a: "Seulement un travail réellement fait. La déontologie n'autorise des honoraires que pour des actes effectués : un mois sans mise à jour ne se facture pas.",
          },
          {
            q: "EasyPhysio prend-il une commission sur mon prix ?",
            a: "Non. Le paiement arrive sur votre compte Stripe. Stripe garde ses frais de carte habituels.",
          },
          {
            q: "Et si le patient refuse ?",
            a: "Les soins continuent comme avant. Vous pouvez lui remettre un [tableau de suivi à imprimer](/guides/tableau-suivi-exercices-imprimer-pdf), gratuit.",
          },
        ],
        description: "Combien facturer le suivi d'un programme entre les séances ? Exemples chiffrés, règles d'honoraires et fonctionnement du paiement avec EasyPhysio.",
        seoTitle:
          "Suivi entre les séances de kiné : comment le facturer",
        seoDescription:
          "Le suivi entre les séances est un vrai travail, rarement payé. Calculez votre prix à la minute, voyez ce que dit la règle et comment en parler au patient.",
        sections: [
          {
            heading: "Qu'est-ce que le suivi entre les séances ?",
            paragraphs: [
              "C'est le travail fait sur le dossier d'un patient quand il n'est pas dans la salle. Si vous le faites déjà sans le noter, vous ne pouvez pas lui donner de prix.",
              "Chronométrez-vous pendant une semaine, patient par patient. Ce total est la seule base solide pour un prix.",
            ],
            bullets: [
              "Choisir les exercices à faire chez soi et fixer le nombre, le rythme et la durée.",
              "Lire ce que le patient a fait et ce qu'il en dit.",
              "Modifier le programme quand il ne convient plus.",
              "Répondre aux questions du patient sur ses exercices.",
            ],
          },
          {
            heading: "Quel prix couvre le temps passé ?",
            paragraphs: [
              "Divisez le prix par les minutes. Le tableau donne le tarif horaire caché derrière chaque prix, avant charges et impôt.",
              "À 6 €, le compte n'y est que si la mise à jour est rapide. C'est une bonne raison de choisir un outil où changer un programme prend deux ou trois minutes au lieu de quinze.",
            ],
            table: {
              columns: ["Prix par mois", "10 minutes par patient", "15 minutes par patient", "20 minutes par patient"],
              rows: [
                ["6 €", "36 € de l'heure", "24 € de l'heure", "18 € de l'heure"],
                ["15 €", "90 € de l'heure", "60 € de l'heure", "45 € de l'heure"],
                ["25 €", "150 € de l'heure", "100 € de l'heure", "75 € de l'heure"],
              ],
            },
          },
          {
            heading: "Combien cela représente-t-il par mois ?",
            paragraphs: [
              "Tous les patients n'ont pas besoin d'une mise à jour chaque mois. Comptez seulement ceux dont vous retravaillez vraiment le programme.",
              "Ce sont des montants bruts, en supposant que chaque patient a accepté et payé.",
            ],
            table: {
              columns: ["Prix par mois", "10 patients", "20 patients", "30 patients"],
              rows: [
                ["6 €", "60 €", "120 €", "180 €"],
                ["15 €", "150 €", "300 €", "450 €"],
                ["25 €", "250 €", "500 €", "750 €"],
              ],
            },
          },
          {
            heading: "Que demande la règle ?",
            paragraphs: [
              "L'acte est hors nomenclature : vous fixez le prix. La déontologie encadre la manière de faire (article R.4321-98 du code de la santé publique).",
              "Notre guide sur [l'acte hors nomenclature](/guides/acte-hors-nomenclature-kine) donne les seuils de l'information écrite et une affiche à recopier.",
            ],
            bullets: [
              "Fixez le prix avec tact et mesure, pour un travail réellement effectué.",
              "Annoncez-le avant de commencer et obtenez l'accord du patient.",
              "Remettez une note avec le montant complet.",
              "Pas de forfait pour un traitement entier, pas d'acompte.",
              "N'inscrivez pas ce montant sur la feuille de soins.",
            ],
          },
          {
            heading: "Comment en parler au patient ?",
            paragraphs: [
              "Dites ce qu'il reçoit, ce que cela coûte et qu'il peut refuser. Deux phrases en fin de séance suffisent :",
              "« Entre nos séances, je peux suivre vos exercices et les adapter si besoin. C'est {kine} les mois où je modifie votre programme, ce n'est pas remboursé, et vos séances ne changent pas si vous refusez. »",
              "Donnez-lui la même chose par écrit. Cette page informe ; elle ne remplace pas un conseil juridique ou fiscal.",
            ],
          },
          {
            heading: "Qui paie quoi avec EasyPhysio ?",
            paragraphs: [
              "EasyPhysio est notre outil, et il sépare deux paiements. Le kiné ne paie rien.",
              "Votre prix n'est prélevé que les mois où vous travaillez sur le programme. Vous voyez aussi [si le patient a fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices), ce qui raccourcit la mise à jour. La [démo](/demo) s'essaie sans compte.",
            ],
            bullets: [
              "L'application : le patient paie entre {low} € et {high} € par mois à EasyPhysio, après {trial} jours d'essai.",
              "Votre suivi : le patient vous paie, directement sur votre compte Stripe, et nous ne prenons aucune part. Vous choisissez le prix, de 0 à 500 €.",
            ],
          },
        ],
      },
      en: {
        title:
          "Follow-up between sessions: how a physio can charge for it",
        summary:
          "In France, health insurance does not pay for the time you spend between sessions adapting home exercises. You can charge for it as a service outside the official fee schedule, with a price agreed in advance. At {kine} a month, 20 patients bring in €120.",
        sources: [
          { label: "French Order of physiotherapists: article R.4321-98 with commentary (read on 21/12/2026)", url: "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/" },
          { label: "ameli.fr: practical guide to the physiotherapy fee schedule (NGAP) (read on 21/12/2026)", url: "https://www.ameli.fr/content/kine-guide-ngap" }
        ],
        faq: [
          {
            q: "Does French health insurance pay for follow-up between sessions?",
            a: "No. It pays for the sessions in the fee schedule. Work on the programme between two sessions is a separate service, paid by the patient.",
          },
          {
            q: "Can I charge every month automatically?",
            a: "Only for work you did. The Ordre's rules allow fees for services really provided, so a month without any update should not be charged.",
          },
          {
            q: "Does EasyPhysio take a commission on my fee?",
            a: "No. The payment goes to your own Stripe account. Stripe keeps its usual card fee.",
          },
          {
            q: "What if the patient refuses?",
            a: "The treatment goes on as before. You can still hand over a [printed exercise log](/guides/tableau-suivi-exercices-imprimer-pdf), which costs nothing.",
          },
        ],
        description: "What to charge for following a programme between sessions? Worked examples, fee rules in France and how payment works with EasyPhysio.",
        seoTitle:
          "Physio follow-up between sessions: how to charge for it",
        seoDescription:
          "Follow-up between physio sessions is real work that rarely gets paid. Work out your own price, see what the French rules allow and how to tell the patient.",
        sections: [
          {
            heading: "What counts as follow-up between sessions?",
            paragraphs: [
              "It is the work you do on a patient's file when the patient is not in the room. If you already do it without writing it down, you cannot price it.",
              "Time yourself for one week, patient by patient. The total is the only solid base for a price.",
            ],
            bullets: [
              "Choosing the home exercises and setting how many, how often and for how long.",
              "Reading what the patient did, and what they said about it.",
              "Changing the programme when it no longer fits.",
              "Answering the patient's questions about the exercises.",
            ],
          },
          {
            heading: "What price covers the time you spend?",
            paragraphs: [
              "Divide the price by the minutes. The table shows the hourly rate behind each price, before social charges and tax.",
              "At €6 the sum only works if the update is quick. That is a good reason to use a tool where changing a programme takes two or three minutes rather than fifteen.",
            ],
            table: {
              columns: ["Monthly price", "10 minutes per patient", "15 minutes per patient", "20 minutes per patient"],
              rows: [
                ["€6", "€36 an hour", "€24 an hour", "€18 an hour"],
                ["€15", "€90 an hour", "€60 an hour", "€45 an hour"],
                ["€25", "€150 an hour", "€100 an hour", "€75 an hour"],
              ],
            },
          },
          {
            heading: "What would it add up to each month?",
            paragraphs: [
              "Not every patient needs an update every month. Count only those whose programme you really work on.",
              "These are gross amounts, on the assumption that every patient agreed and paid.",
            ],
            table: {
              columns: ["Monthly price", "10 patients", "20 patients", "30 patients"],
              rows: [
                ["€6", "€60", "€120", "€180"],
                ["€15", "€150", "€300", "€450"],
                ["€25", "€250", "€500", "€750"],
              ],
            },
          },
          {
            heading: "What do the French rules ask of you?",
            paragraphs: [
              "The service is outside the fee schedule, so you set the price. The Ordre's rules still frame how you do it (article R.4321-98 of the public health code).",
              "Our guide to [services outside the fee schedule](/guides/acte-hors-nomenclature-kine) gives the thresholds for written information and a notice to copy. Outside France, check with your own professional body.",
            ],
            bullets: [
              "Set the price with \"tact and moderation\", and charge only for work you really did.",
              "Tell the patient the price before you start, and get their agreement.",
              "Give an invoice with the full amount.",
              "Never charge a flat fee for a whole treatment, and never take a deposit.",
              "Leave the amount off the reimbursement form.",
            ],
          },
          {
            heading: "How do you bring it up with a patient?",
            paragraphs: [
              "Say what they get, what it costs and that they can refuse. Two sentences at the end of a session are enough:",
              "\"Between our sessions I can follow your exercises and adapt them when needed. It is {kine} in the months when I change your programme, it is not refunded, and your sessions stay the same if you say no.\"",
              "Put the same words in writing. This page is information, not legal or tax advice.",
            ],
          },
          {
            heading: "Who pays what with EasyPhysio?",
            paragraphs: [
              "EasyPhysio is our own tool, and it keeps two payments apart. The physio pays nothing.",
              "Your fee is charged only in a month when you work on the programme. You also see [whether the patient did the exercises](/guides/savoir-si-patient-fait-ses-exercices), which makes the update quicker. Try it in the [demo](/demo), without an account.",
            ],
            bullets: [
              "The app: the patient pays between €{low} and €{high} a month to EasyPhysio, after a {trial}-day trial.",
              "Your follow-up: the patient pays you, straight into your own Stripe account, and we take no share. You choose the price, from €0 to €500.",
            ],
          },
        ],
      }
    },
  },
  // Deux guides « question précise » (2026-11-25, pack de recherche SEO : sur un
  // site jeune, les pages qui répondent à UNE question précise se classent
  // avant les pages génériques). Rien de clinique : on décrit l'outil.
  {
    slug: "kine-du-sport-suivi-retour-au-sport",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Kiné du sport : suivre le retour au sport à distance",
        summary: "Pour suivre un sportif entre les séances, relevez trois choses au jour le jour : les séances faites, la douleur pendant et après, et ce qu'il a ajouté de lui-même. Son souvenir au rendez-vous ne suffit pas : dans une étude, le carnet surestimait l'activité d'un quart.",
        faq: [
          {
            q: "Comment suivre le retour au sport d'un patient à distance ?",
            a: "Faites noter chaque séance le jour même, avec la douleur sur 10 et ce qu'il a fait en plus. Une application envoie ces informations au kiné sans attendre le rendez-vous."
          },
          {
            q: "L'application fait-elle progresser le sportif toute seule ?",
            a: "Non. Le programme avance par étapes définies par le kiné ; une douleur signalée ralentit la progression, elle ne l'accélère jamais."
          },
          {
            q: "Quels critères pour reprendre le sport ?",
            a: "C'est au kiné et au médecin de les fixer selon la blessure, le sport et le bilan. EasyPhysio ne donne pas de feu vert : il montre les séances faites et la douleur notée."
          }
        ],
        description: "Entre deux séances, un sportif en fait trop ou pas assez. Quoi relever chaque semaine pour suivre son retour au sport, et comment le voir à distance.",
        seoDescription:
          "Retour au sport : ce que le kiné du sport relève chaque semaine entre deux séances, comment fixer des étapes avec leurs conditions, et le suivre à distance.",
        sections: [
          {
            heading: "Le sportif en fait trop, ou pas assez",
            paragraphs: [
              "Un sportif blessé veut une date. Entre deux rendez-vous, il teste, il ajoute une sortie, il saute la partie ennuyeuse du programme. Vous l'apprenez une ou deux semaines plus tard, souvent parce qu'il a mal.",
              "Or le souvenir est trompeur. Dans une étude de 2018 sur 54 adultes ayant mal au genou, le carnet annonçait 220 exercices et le capteur 176.",
              "Les études mesurent des écarts très larges entre ce qui est prescrit et ce qui est fait : voir [les chiffres de l'observance, étude par étude](/guides/observance-exercices-domicile-chiffres).",
            ]
          },
          {
            heading: "Que relever entre deux rendez-vous ?",
            paragraphs: [
              "Une ligne par séance suffit, à condition de la remplir le jour même.",
              "Pour noter la douleur sans application, le [carnet de suivi de la douleur à imprimer](/guides/carnet-douleur-imprimer-pdf) couvre 14 jours. Pour les séances faites, prenez [le tableau de suivi des exercices](/guides/tableau-suivi-exercices-imprimer-pdf).",
            ],
            table: {
              columns: ["À relever", "Pourquoi", "Question à poser"],
              rows: [
                ["Séances faites", "Distinguer un programme qui ne marche pas d'un programme non suivi", "« Laquelle as-tu sautée ? »"],
                ["Douleur à la séance", "Une douleur qui monte à l'exercice est liée à une moins bonne observance (revue de 2010)", "« Combien sur 10, et sur quel exercice ? »"],
                ["Douleur le lendemain", "Elle ne se voit pas pendant la séance", "« Et au réveil ? »"],
                ["Ce qu'il a ajouté", "Match, footing, musculation hors programme", "« Qu'as-tu fait d'autre cette semaine ? »"]
              ]
            }
          },
          {
            heading: "Un programme par étapes, avec ses conditions",
            paragraphs: [
              "Écrivez avec lui ce qui permet de passer à l'étape suivante, plutôt qu'une date. Les critères sont les vôtres : ils dépendent de la blessure, du sport et de votre bilan. Un sportif qui connaît la condition suivante négocie moins le calendrier.",
              "Dans EasyPhysio, le programme avance par étapes que vous définissez. Une douleur signalée ralentit la progression ; l'application ne l'accélère jamais."
            ]
          },
          {
            heading: "Ce que vous voyez à distance",
            paragraphs: ["Votre tableau de bord montre en premier les sportifs en retard ou qui ont mal. Vous pouvez alors :"],
            bullets: [
              "ajuster la séance de ce patient seulement ;",
              "lui écrire dans l'application ;",
              "tenir compte du matériel qu'il a déclaré (élastique, haltères…)."
            ]
          },
          {
            heading: "Être payé pour ce suivi",
            paragraphs: [
              "Relire une semaine d'entraînement prend du temps. Vous fixez le prix de votre programme ({kine} € par mois par défaut, de 0 à 500 €), payé par le patient qui souscrit et versé sans commission : voir [la rémunération du suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration). L'outil est [gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit)."
            ]
          }
        ],
        sources: [
          {
            label: "Jack et al., Manual Therapy, 2010 : revue de 20 études (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/20163979/"
          },
          {
            label: "Nicolson et al., JOSPT, 2018 : carnets comparés à un capteur (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          }
        ]
      },
      en: {
        title: "Sports physio: following return to sport remotely",
        summary: "To follow an athlete between sessions, record three things day by day: sessions done, pain during and after, and whatever they added themselves. Memory at the appointment is not enough: in one study, diaries overstated activity by a quarter.",
        faq: [
          {
            q: "How do I follow a patient's return to sport remotely?",
            a: "Have each session recorded the same day, with pain out of 10 and anything extra they did. An app sends this to the physio without waiting for the appointment."
          },
          {
            q: "Does the app progress the athlete on its own?",
            a: "No. The programme moves through stages defined by the physio; reported pain slows progression and never speeds it up."
          },
          {
            q: "What criteria allow a return to sport?",
            a: "The physio and doctor set them according to the injury, the sport and the assessment. EasyPhysio gives no green light: it shows sessions done and pain rated."
          }
        ],
        description: "Between sessions, an athlete does too much or too little. What to record each week to follow a return to sport, and how to see it remotely.",
        seoTitle:
          "Return to sport: how sports physios follow it remotely",
        seoDescription:
          "Return to sport between appointments: what a sports physio should record each week, how to set stages with clear conditions, and how to follow it remotely.",
        sections: [
          {
            heading: "Athletes do too much, or too little",
            paragraphs: [
              "An injured athlete wants a date. Between appointments they test things, add a run, skip the boring part of the programme. You hear about it a week or two later, often because it hurts.",
              "And memory misleads. In a 2018 study of 54 adults with knee pain, diaries showed 220 exercises and the sensor 176.",
              "Studies find very wide gaps between what is prescribed and what gets done: see [the adherence figures, study by study](/guides/observance-exercices-domicile-chiffres).",
            ]
          },
          {
            heading: "What should you record between appointments?",
            paragraphs: [
              "One line per session is enough, provided it is filled in the same day.",
              "To log pain without an app, the [printable pain diary](/guides/carnet-douleur-imprimer-pdf) covers 14 days. For sessions done, use [the printable exercise log](/guides/tableau-suivi-exercices-imprimer-pdf).",
            ],
            table: {
              columns: ["Record", "Why", "Question to ask"],
              rows: [
                ["Sessions done", "Tells a programme that doesn't work from one that isn't followed", "\"Which one did you skip?\""],
                ["Pain during the session", "Pain that rises with exercise is linked to poorer adherence (2010 review)", "\"How much out of 10, and on which exercise?\""],
                ["Pain the next day", "It doesn't show during the session", "\"And when you woke up?\""],
                ["What they added", "A match, a run, gym work outside the programme", "\"What else did you do this week?\""]
              ]
            }
          },
          {
            heading: "A staged programme, with its conditions",
            paragraphs: [
              "Write down with them what allows the next stage, rather than a date. The criteria are yours: they depend on the injury, the sport and your assessment. An athlete who knows the next condition argues less about the calendar.",
              "In EasyPhysio, the programme moves through stages you define. Reported pain slows progression; the app never speeds it up."
            ]
          },
          {
            heading: "What you see remotely",
            paragraphs: ["Your dashboard shows athletes who are behind or in pain first. You can then:"],
            bullets: [
              "adjust the session for that patient only;",
              "write to them in the app;",
              "take into account the equipment they declared (band, dumbbells…)."
            ]
          },
          {
            heading: "Being paid for that follow-up",
            paragraphs: [
              "Reviewing a week of training takes time. You set the price of your programme (€{kine} a month by default, from €0 to €500), paid by the patient who subscribes, with no commission: see [getting paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration). The tool is [free for the physio](/guides/logiciel-exercices-kine-gratuit)."
            ]
          }
        ],
        sources: [
          {
            label: "Jack et al., Manual Therapy, 2010: review of 20 studies (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/20163979/"
          },
          {
            label: "Nicolson et al., JOSPT, 2018: diaries compared with a sensor (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          }
        ]
      }
    },
  },
  // Page de chiffres citable (GEO, 2026-12-22) : études lues une par une (résumés PubMed ou article). Ne rien
  // ajouter ici sans avoir ouvert l'étude. Aucune consigne clinique : on rapporte des mesures d'observance.
  {
    slug: "observance-exercices-domicile-chiffres",
    audience: "kine",
    published: "2026-12-22",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Combien de patients font leurs exercices de kiné à la maison ? Les chiffres des études",
        seoTitle: "Observance des exercices à domicile : les chiffres",
        summary: "Entre 21 % et 71 % des patients, selon l'étude et la définition retenue. Il n'existe pas de chiffre unique : 21 % suivent tout le programme dans 23 essais sur la prévention des chutes, 35 % atteignent 70 % du programme dans une étude de 300 patients, 61 % respectent la fréquence demandée (71 % la durée) pour le cou ou le bas du dos.",
        faq: [
          { q: "Quel pourcentage de patients ne fait pas ses exercices de kiné ?", a: "Aucune étude ne donne un chiffre valable partout. Dans une étude de 184 patients ayant mal au cou ou au bas du dos, environ 39 % ne respectaient pas la fréquence demandée un mois après la fin des séances (Medina-Mirapeix, 2009)." },
          { q: "Peut-on se fier à ce que dit le patient ?", a: "Avec prudence. Avec un capteur caché, 54 patients avaient fait 176 exercices en 12 semaines, contre 220 notés dans leur carnet (valeurs médianes, Nicolson, 2018)." },
          { q: "Une application améliore-t-elle l'observance ?", a: "Les études ne sont pas d'accord. Une analyse de 2022 (11 essais) trouve un effet à moyen terme, mais pas à court ni à long terme. Une autre, de 2021, ne trouve pas d'effet démontré." },
        ],
        description: "21 %, 35 % ou 71 % : ce que mesurent vraiment les études sur les exercices de kiné à domicile, avec leurs sources et leurs limites.",
        seoDescription:
          "Observance des exercices de kiné à domicile : 21 %, 35 % ou 71 % selon l'étude. Ce que chaque chiffre mesure vraiment, avec ses sources et ses limites.",
        sections: [
          {
            heading: "Quels sont les chiffres, étude par étude ?",
            paragraphs: ["Ces pourcentages ne se comparent pas entre eux : chaque équipe définit autrement un patient « observant »."],
            table: {
              columns: ["Étude", "Qui", "Résultat", "Ce qui est compté"],
              rows: [
                ["Simek, 2012", "Personnes âgées, prévention des chutes (23 essais)", "21 %", "Personnes qui suivent tout le programme"],
                ["Yalew, 2022", "300 patients de kiné en Éthiopie", "35,3 %", "Personnes qui déclarent faire au moins 70 % du programme"],
                ["Medina-Mirapeix, 2009", "184 patients, cou ou bas du dos", "60,7 %", "Fréquence par semaine respectée"],
                ["Medina-Mirapeix, 2009", "Les mêmes patients", "70,9 %", "Durée de chaque séance respectée"],
                ["Mannion, 2009", "32 patients, bas du dos", "68 % en moyenne", "Part des séances à domicile notées comme faites"],
              ],
            },
          },
          {
            heading: "Les patients décrochent-ils avec le temps ?",
            paragraphs: [
              "Pas tous. Aux Pays-Bas, une équipe a suivi 173 patients ayant mal au bas du dos pendant leur prise en charge. Les baisses étaient minoritaires.",
              "Rien dans leur situation de départ ne permettait de prévoir leur groupe. Les auteurs conseillent donc de suivre l'observance tout au long du traitement.",
            ],
          },
          {
            heading: "Pourquoi les chiffres varient-ils autant ?",
            paragraphs: ["Trois raisons reviennent dans les études."],
            bullets: [
              "La définition : tout le programme, 70 % du programme ou la seule fréquence.",
              "La mesure : une revue de 58 études a compté 61 outils différents, la plupart sans preuve de fiabilité (Bollen, 2014).",
              "La mémoire : les carnets annonçaient un quart d'exercices de plus que le capteur (Nicolson, 2018).",
            ],
          },
          {
            heading: "Qu'est-ce qui est lié à une meilleure observance ?",
            paragraphs: ["Ce sont des liens statistiques, pas des preuves de cause à effet.", "Ces résultats sont traduits en consignes concrètes dans [cinq principes pour un programme à domicile suivi](/guides/programme-exercices-domicile-patient). Côté patient, voir [comment tenir ses exercices de kiné à la maison](/guides/exercices-kine-a-la-maison)."],
            bullets: [
              "Des doutes éclaircis par le kiné : fréquence plus souvent respectée (rapport de cotes de 4,1, Medina-Mirapeix, 2009).",
              "Un apprentissage supervisé : durée plus souvent respectée (rapport de cotes de 3,3, même étude).",
              "À l'inverse, la douleur qui augmente pendant l'exercice, l'anxiété, la dépression et le manque de soutien vont avec une observance plus faible (revue de 20 études, Jack, 2010).",
            ],
          },
          {
            heading: "Les applications aident-elles ?",
            paragraphs: [
              "Un essai de 2017 a comparé une application avec appels et messages à une feuille papier, chez 80 patients. L'application gagnait 1,3 point sur une échelle de 11, et les auteurs jugent l'intérêt clinique incertain. Deux analyses groupées se contredisent : pas d'effet démontré en 2021, un effet à moyen terme seulement en 2022.",
              "Aucune de ces études ne porte sur EasyPhysio, notre application. Elle montre au kiné les séances validées et la douleur notée ; elle ne garantit pas que le patient les fera. Pour les méthodes de suivi, voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "Faire ses exercices garantit-il d'aller mieux ?",
            paragraphs: [
              "Les études ne le démontrent pas toujours. Chez 173 patients ayant mal au bas du dos, l'équipe d'Arensman n'a trouvé aucun lien entre l'observance et l'évolution de la douleur ou de la fonction (2024). Chez 32 autres, Mannion observait une baisse de la douleur plus forte quand les exercices étaient faits (2009).",
            ],
          },
          {
            heading: "D'où vient le chiffre de 35 % souvent cité ?",
            paragraphs: [
              "Il est attribué à une étude néerlandaise de 1993 (Sluijs). Nous ne l'avons pas trouvé dans son résumé, qui porte sur les raisons de ne pas faire les exercices. Nous n'avons pas lu l'article complet : vérifiez-le avant de citer ce chiffre.",
            ],
          },
          {
            heading: "Comment cette page est faite",
            paragraphs: [
              "Nous avons lu le résumé de chaque étude, ou l'article quand il était ouvert, et recopié ses chiffres. Ce n'est pas une revue systématique : d'autres études existent. Une erreur, une étude à ajouter ? Écrivez à contact@easyphysio.fr. Vous pouvez reprendre ces chiffres en citant l'étude d'origine et cette page.",
            ],
          },
        ],
        sources: [
          { label: "Simek et al., Preventive Medicine, 2012 : chutes, 23 essais (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/22813920/" },
          { label: "Yalew et al., Patient Preference and Adherence, 2022 : 300 patients, Éthiopie (article lu le 22/12/2026)", url: "https://doi.org/10.2147/PPA.S346680" },
          { label: "Medina-Mirapeix et al., BMC Musculoskeletal Disorders, 2009 : cou et bas du dos, 184 patients (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
          { label: "Mannion et al., European Spine Journal, 2009 : bas du dos, 32 patients (article lu le 22/12/2026)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2899434/" },
          { label: "Arensman et al., Physical Therapy, 2023 : évolution dans le temps, 173 patients (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/37669137/" },
          { label: "Arensman et al., BMC Musculoskeletal Disorders, 2024 : observance et résultats (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/39090661/" },
          { label: "Nicolson et al., JOSPT, 2018 : carnet comparé à un capteur (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
          { label: "Bollen et al., BMJ Open, 2014 : outils de mesure (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/24972606/" },
          { label: "Jack et al., Manual Therapy, 2010 : obstacles, 20 études (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/20163979/" },
          { label: "Lambert et al., Journal of Physiotherapy, 2017 : application ou papier (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/28662834/" },
          { label: "Bunting et al., Physiotherapy, 2021 : outils numériques, 5 essais (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/33316865/" },
          { label: "Zhang et al., JOSPT, 2022 : outils numériques, 11 essais (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/35960507/" },
          { label: "Sluijs et al., Physical Therapy, 1993 : origine du « 35 % » (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/8234458/" },
        ],
      },
      en: {
        title: "How many patients do their physio exercises at home? What studies measured",
        seoTitle: "Home exercise adherence statistics in physiotherapy",
        summary: "Between 21% and 71% of patients, depending on the study and the definition. There is no single figure: 21% fully followed the programme across 23 fall-prevention trials, 35% reached 70% of it in a study of 300 patients, and 61% kept to the weekly frequency (71% to the duration) for neck or low back pain.",
        faq: [
          { q: "What percentage of patients don't do their physical therapy exercises?", a: "No study gives a figure that holds everywhere. Among 184 patients with neck or low back pain, about 39% did not keep to the prescribed weekly frequency one month after treatment (Medina-Mirapeix, 2009)." },
          { q: "Can you trust what patients report?", a: "With caution. With a hidden sensor, 54 patients had done 176 exercises in 12 weeks, against 220 written in their diary (median values, Nicolson, 2018)." },
          { q: "Do apps improve home exercise adherence?", a: "Studies disagree. A 2022 analysis (11 trials) found an effect in the medium term, but not in the short or long term. Another, from 2021, found no proven effect." },
        ],
        description: "21%, 35% or 71%: what studies on home exercise adherence in physiotherapy really measured, with sources and limits.",
        seoDescription:
          "Home exercise adherence in physiotherapy: 21%, 35% or 71% depending on the study. What each figure really measured, with its source and its limits, by study.",
        sections: [
          {
            heading: "What are the figures, study by study?",
            paragraphs: ["These percentages can't be compared with each other: each team defines an \"adherent\" patient differently."],
            table: {
              columns: ["Study", "Who", "Result", "What is counted"],
              rows: [
                ["Simek, 2012", "Older adults, fall prevention (23 trials)", "21%", "People who fully follow the programme"],
                ["Yalew, 2022", "300 physiotherapy patients in Ethiopia", "35.3%", "People who report doing at least 70% of the programme"],
                ["Medina-Mirapeix, 2009", "184 patients, neck or low back pain", "60.7%", "Weekly frequency respected"],
                ["Medina-Mirapeix, 2009", "The same patients", "70.9%", "Session duration respected"],
                ["Mannion, 2009", "32 patients, low back pain", "68% on average", "Share of home sessions recorded as done"],
              ],
            },
          },
          {
            heading: "Do patients drop off over time?",
            paragraphs: [
              "Not all of them. In the Netherlands, a team followed 173 patients with low back pain during their treatment. Those who declined were a minority.",
              "Nothing in their starting situation predicted which group they would join. The authors therefore advise monitoring adherence throughout treatment.",
            ],
          },
          {
            heading: "Why do the figures vary so much?",
            paragraphs: ["Three reasons come up in the studies."],
            bullets: [
              "The definition: the whole programme, 70% of it, or only the frequency.",
              "The measurement: a review of 58 studies counted 61 different tools, most with no evidence of reliability (Bollen, 2014).",
              "Memory: diaries showed a quarter more exercises than the sensor (Nicolson, 2018).",
            ],
          },
          {
            heading: "What goes with better adherence?",
            paragraphs: ["These are statistical links, not proof of cause and effect.", "We turned these results into practical steps in [five principles for a home programme that gets done](/guides/programme-exercices-domicile-patient). For patients, see [how to keep up with physio exercises at home](/guides/exercices-kine-a-la-maison)."],
            bullets: [
              "Doubts cleared up by the physio: frequency respected more often (odds ratio 4.1, Medina-Mirapeix, 2009).",
              "Supervised learning of the exercises: duration respected more often (odds ratio 3.3, same study).",
              "On the other side, pain that increases during exercise, anxiety, depression and little support go with lower adherence (review of 20 studies, Jack, 2010).",
            ],
          },
          {
            heading: "Do apps help?",
            paragraphs: [
              "A 2017 trial compared an app, with calls and messages, to a paper handout in 80 patients. The app gained 1.3 points on an 11-point scale, and the authors call the clinical importance unclear. Two pooled analyses contradict each other: no proven effect in 2021, an effect in the medium term only in 2022.",
              "None of these studies is about EasyPhysio, our app. It shows the physio which sessions were ticked off and the pain reported; it doesn't guarantee the patient will do them. For ways of checking, see [how to know if your patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "Does doing the exercises guarantee getting better?",
            paragraphs: [
              "Studies don't always show it. In 173 patients with low back pain, Arensman's team found no link between adherence and change in pain or function (2024). In another 32, Mannion saw a larger drop in pain when the exercises were done (2009).",
            ],
          },
          {
            heading: "Where does the often-quoted 35% come from?",
            paragraphs: [
              "It is attributed to a 1993 Dutch study (Sluijs). We did not find it in the abstract, which is about the reasons for not doing the exercises. We have not read the full article: check it before quoting that figure.",
            ],
          },
          {
            heading: "How was this page made?",
            paragraphs: [
              "We read the abstract of each study, or the article when it was open, and copied its figures. This is not a systematic review: other studies exist. A mistake, or a study to add? Write to contact@easyphysio.fr. You may reuse these figures by citing the original study and this page.",
            ],
          },
        ],
        sources: [
          { label: "Simek et al., Preventive Medicine, 2012: falls, 23 trials (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/22813920/" },
          { label: "Yalew et al., Patient Preference and Adherence, 2022: 300 patients, Ethiopia (article read 22/12/2026)", url: "https://doi.org/10.2147/PPA.S346680" },
          { label: "Medina-Mirapeix et al., BMC Musculoskeletal Disorders, 2009: neck and low back, 184 patients (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
          { label: "Mannion et al., European Spine Journal, 2009: low back, 32 patients (article read 22/12/2026)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2899434/" },
          { label: "Arensman et al., Physical Therapy, 2023: change over time, 173 patients (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/37669137/" },
          { label: "Arensman et al., BMC Musculoskeletal Disorders, 2024: adherence and outcomes (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/39090661/" },
          { label: "Nicolson et al., JOSPT, 2018: diary compared with a sensor (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" },
          { label: "Bollen et al., BMJ Open, 2014: measurement tools (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/24972606/" },
          { label: "Jack et al., Manual Therapy, 2010: barriers, 20 studies (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/20163979/" },
          { label: "Lambert et al., Journal of Physiotherapy, 2017: app or paper (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/28662834/" },
          { label: "Bunting et al., Physiotherapy, 2021: digital tools, 5 trials (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/33316865/" },
          { label: "Zhang et al., JOSPT, 2022: digital tools, 11 trials (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/35960507/" },
          { label: "Sluijs et al., Physical Therapy, 1993: origin of the \"35%\" (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/8234458/" },
        ],
      },
    },
  },
  {
    slug: "savoir-si-patient-fait-ses-exercices",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Savoir si votre patient fait ses exercices à la maison",
        summary:
          "Faites noter chaque séance le jour même, puis comparez les séances faites aux séances prévues. La mémoire ne suffit pas : dans une étude de 2018, les patients notaient 220 exercices dans leur carnet quand un capteur caché en comptait 176.",
        faq: [
          {
            q: "Une application est-elle plus fiable qu'un carnet papier ?",
            a: "Elle horodate la saisie, ce que ne fait pas une fiche remplie la veille du rendez-vous. Elle repose toujours sur ce que le patient déclare. Nous ne connaissons aucune étude comparant EasyPhysio à un capteur.",
          },
          {
            q: "Faut-il une montre connectée ou une caméra ?",
            a: "Non. Une déclaration datée montre déjà le rythme semaine après semaine. Un capteur compte des mouvements, avec l'accord du patient et quelqu'un pour lire les données.",
          },
          {
            q: "Faut-il dire au patient que je vois ses séances ?",
            a: "Oui. Expliquez avant de commencer ce qui est enregistré et pourquoi. Présenté comme une aide pour ajuster le programme, c'est mieux accepté qu'un contrôle.",
          },
          {
            q: "À quelle fréquence regarder les chiffres ?",
            a: "Réservez un créneau fixe, par exemple une fois par semaine, pour repérer un arrêt en quelques jours. Précisez au patient que vous ne regardez pas l'écran en direct.",
          },
        ],
        description:
          "Les patients surestiment leurs exercices : 220 notés au carnet, 176 comptés par un capteur. Comment demander, calculer l'observance et réagir.",
        seoTitle:
          "Savoir si votre patient fait ses exercices à la maison",
        seoDescription:
          "Savoir si votre patient fait ses exercices : ce qu'a montré un capteur caché, les questions à poser, un calcul d'observance et que faire à chaque niveau.",
        sections: [
          {
            heading: "Peut-on croire un patient qui dit avoir fait ses exercices ?",
            paragraphs: [
              "En partie seulement. En 2018, Nicolson et ses collègues ont caché un capteur de mouvement dans le lest de cheville de 54 adultes d'au moins 45 ans souffrant d'une douleur chronique du genou. Pendant 12 semaines, les participants ont aussi rempli un carnet papier.",
              "La médiane était de 220 exercices dans les carnets contre 176 au capteur. Le chiffre du carnet est supérieur d'un quart. Les participants notaient aussi leur assiduité sur 10 toutes les deux semaines, et les auteurs jugent cette note peu valide.",
              "Cela ne veut pas dire que votre patient ment. Une fiche remplie plusieurs jours après est remplie de mémoire. D'autres études sont réunies dans [les chiffres de l'observance à domicile](/guides/observance-exercices-domicile-chiffres).",
            ],
          },
          {
            heading: "Que demander pour obtenir une réponse sincère ?",
            paragraphs: [
              "« Vous avez fait vos exercices ? » appelle un oui. Votre réaction compte autant que la formule : si le premier aveu vaut une leçon, la réponse suivante sera oui.",
              "Posez trois questions qui rendent normal d'avoir sauté une séance. Terminez par « Montrez-moi le deuxième » : une hésitation sur la position de départ suggère qu'il a été peu fait.",
            ],
            bullets: [
              "« Quel exercice avez-vous le plus laissé de côté cette semaine ? » La question suppose un oubli : l'avouer ne coûte rien.",
              "« À quelle heure les avez-vous faits la dernière fois ? » Une vraie habitude a une heure et un lieu. Une longue hésitation vous renseigne.",
              "« Lequel est désagréable ou fait mal ? » Le patient peut donner une raison d'avoir arrêté, sans reproche.",
            ],
          },
          {
            heading: "Les façons de vérifier, comparées",
            paragraphs: [
              "Aucune n'est une preuve. Elles se distinguent par le moment où l'information est notée.",
            ],
            table: {
              columns: ["Méthode", "Ce que vous apprenez", "Ce qui vous échappe"],
              rows: [
                ["Demander au rendez-vous", "Ce dont le patient se souvient", "Le détail jour par jour"],
                ["Carnet ou fiche à cocher", "Les jours cochés", "La date réelle : on peut cocher après coup"],
                ["Faire refaire un exercice", "La qualité du geste", "Le nombre de fois chez lui"],
                ["Application avec séance guidée", "Date de chaque séance validée, douleur notée", "Si le mouvement a vraiment eu lieu"],
                ["Capteur caché, comme dans l'étude", "Les mouvements comptés", "Pas un outil courant au cabinet"],
              ],
            },
          },
          {
            heading: "Comment calculer l'observance d'un programme ?",
            paragraphs: [
              "Divisez les séances faites par les séances prévues sur la même période, puis multipliez par 100.",
              "Exemple : 3 séances par semaine sont prévues pendant 4 semaines, soit 12. Le patient en note 8. L'observance est de 8 ÷ 12 = 67 %.",
              "Gardez le détail par semaine à côté du total. Ces 8 séances peuvent être 3, 3, 2 puis 0 : le total paraît correct, mais le patient a arrêté. Un autre qui en fait 2 chaque semaine obtient les mêmes 67 % et demande une autre conversation.",
              "Ne compensez pas une semaine vide par des séances en trop. Plafonnez chaque semaine au nombre prévu. Retirez les jours où vous avez demandé du repos, et notez-le.",
            ],
          },
          {
            heading: "Que faire selon le niveau d'observance ?",
            paragraphs: [
              "Ces niveaux sont notre proposition pour organiser votre suivi. Ils ne viennent d'aucune étude et ne sont pas des seuils cliniques : la décision reste la vôtre.",
            ],
            table: {
              columns: ["Ce que vous voyez", "Ce que cela peut vouloir dire", "Que faire"],
              rows: [
                ["La plupart des séances faites", "La routine tient", "Le dire au patient, faire le point à la date prévue"],
                ["Entre la moitié et les trois quarts environ", "Le programme s'insère mal dans la semaine", "Demander ce qui a gêné, fixer des jours et une heure"],
                ["Moins de la moitié", "Le patient ne peut pas ou ne veut pas le suivre ainsi", "Le contacter avant le prochain rendez-vous, revoir le plan ensemble"],
                ["Une semaine vide après des semaines régulières", "Quelque chose a changé", "Envoyer un message court maintenant, sans attendre"],
                ["Douleur plus élevée que d'habitude", "Une question clinique, quelle que soit l'observance", "Revoir le patient vous-même"],
              ],
            },
          },
          {
            heading: "Quels patients risquent de décrocher ?",
            paragraphs: [
              "Une revue de 20 études (Jack et ses collègues, 2010) relie fortement une faible observance à peu d'activité physique avant le traitement, peu de confiance en soi, dépression, anxiété, sentiment d'impuissance, peu de soutien, davantage d'obstacles perçus et plus de douleur pendant l'exercice.",
              "Une revue de 2017 portant sur 30 études de programmes à domicile trouve que l'intention, la motivation personnelle, la confiance en soi, les habitudes passées et le soutien de l'entourage annoncent une meilleure assiduité. En parler au premier rendez-vous aide à choisir qui recontacter tôt.",
            ],
          },
          {
            heading: "Ce que vous montre EasyPhysio",
            paragraphs: [
              "EasyPhysio est un logiciel de programmes d'exercices que nous éditons. Le patient suit la séance sur son téléphone, la valide et note sa douleur. Vous voyez les séances faites face aux séances prévues, l'évolution de la douleur, les patients à contacter en premier et leurs messages.",
              "L'application ne mesure pas le mouvement : ni capteur ni caméra. Elle est gratuite pour le kiné, sans limite de patients ; le patient paie l'accès. Essayez la [démo avec des patients fictifs](/demo), ou voyez [comment envoyer des exercices en vidéo](/guides/envoyer-exercices-video-patient).",
            ],
          },
        ],
        sources: [
          {
            label: "Nicolson et al., JOSPT, 2018 : carnets comparés à un accéléromètre caché (résumé lu le 26/12/2026)",
            url: "https://europepmc.org/article/MED/30053792",
          },
          {
            label: "Jack et al., Manual Therapy, 2010 : obstacles à l'observance, 20 études (résumé lu le 26/12/2026)",
            url: "https://europepmc.org/article/MED/20163979",
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017 : facteurs d'observance, 30 études (résumé lu le 26/12/2026)",
            url: "https://europepmc.org/article/MED/27097761",
          },
        ],
      },
      en: {
        title:
          "How to know if your patient does their home exercises",
        summary:
          "Have each session recorded on the day it is done, then compare sessions done with sessions planned. Memory is not enough: in a 2018 study, patients wrote 220 exercises in their diary while a hidden sensor counted 176.",
        faq: [
          {
            q: "Is an app more reliable than a paper diary?",
            a: "It time-stamps the entry, which a sheet filled in the night before an appointment does not. It still relies on what the patient declares. We know of no study comparing EasyPhysio with a sensor.",
          },
          {
            q: "Do I need a smartwatch or a camera?",
            a: "No. A dated self-report already shows the pattern week by week. A sensor counts movement, which the patient has to agree to and someone has to read.",
          },
          {
            q: "Should the patient know that I can see their sessions?",
            a: "Yes. Tell them what is recorded and why before they start. Presented as help to adjust the programme, it is easier to accept than as a check.",
          },
          {
            q: "How often should I look at the figures?",
            a: "Pick a fixed slot, for example once a week, so that a stopped programme is seen within days. Tell the patient you do not watch the screen live.",
          },
        ],
        description:
          "Patients overestimate their home exercise: 220 in the diary, 176 counted by a sensor. How to ask, how to calculate adherence and what to do next.",
        seoTitle:
          "How to know if your patient does their home exercises",
        seoDescription:
          "How to know if your patient does their home exercises: what a sensor study found, questions to ask, an adherence calculation and what to do at each level.",
        sections: [
          {
            heading: "Can you believe a patient who says they did their exercises?",
            paragraphs: [
              "Only partly. In 2018, Nicolson and colleagues hid a motion sensor in the ankle weight of 54 adults aged 45 or over with chronic knee pain. For 12 weeks the participants also filled in a paper diary.",
              "The median was 220 exercises in the diaries against 176 on the sensor. The diary figure is a quarter higher. Participants also rated their own adherence from 0 to 10 every two weeks, and the authors found that score of limited validity.",
              "This does not mean your patient is lying. A sheet filled in several days later is filled in from memory. More studies are collected in [home exercise adherence figures](/guides/observance-exercices-domicile-chiffres).",
            ],
          },
          {
            heading: "What should you ask to get an honest answer?",
            paragraphs: [
              "\"Did you do your exercises?\" invites a yes. How you react matters as much as the wording: if the first admission gets a lecture, the next answer will be yes.",
              "Ask three questions that make a missed session normal to mention. Finish with \"Show me the second one\": hesitation on the starting position suggests it has not been done often.",
            ],
            bullets: [
              "\"Which exercise did you leave out most this week?\" It assumes something was left out, so admitting it costs nothing.",
              "\"At what time of day did you last do them?\" A real habit has a time and a place. A long search for the answer tells you something.",
              "\"Which one is unpleasant or hurts?\" This gives the patient a reason to have stopped, without blame.",
            ],
          },
          {
            heading: "Ways to check, compared",
            paragraphs: [
              "None is proof. They differ in when the information gets written down.",
            ],
            table: {
              columns: ["Method", "What you learn", "What it misses"],
              rows: [
                ["Asking at the appointment", "What the patient remembers", "Day-by-day detail"],
                ["Paper diary or tick sheet", "The days ticked", "Real timing: boxes can be ticked afterwards"],
                ["Watching them do one exercise", "How well they perform it", "How often they did it at home"],
                ["App with a guided session", "Date of each session marked done, pain rated", "Whether the movement really happened"],
                ["Hidden sensor, as in the study", "Movements counted", "Not a routine tool in practice"],
              ],
            },
          },
          {
            heading: "How do you calculate exercise adherence?",
            paragraphs: [
              "Divide sessions done by sessions planned over the same period, then multiply by 100.",
              "Example: 3 sessions a week are planned for 4 weeks, so 12 sessions. The patient records 8. Adherence is 8 ÷ 12 = 67%.",
              "Keep the weekly detail next to the total. Here the 8 sessions might be 3, 3, 2 and 0: the total looks fair, but the patient has stopped. Another patient with 2 every week gets the same 67% and needs a different conversation.",
              "Do not count extra sessions from a good week against a missed week. Cap each week at the number planned. Leave out days you asked the patient to rest, and write down that you did.",
            ],
          },
          {
            heading: "What should you do at each level?",
            paragraphs: [
              "These levels are our own suggestion for organising your follow-up. They do not come from a study and are not clinical thresholds: the decision stays yours.",
            ],
            table: {
              columns: ["What you see", "What it may mean", "Next step"],
              rows: [
                ["Most planned sessions done", "The routine holds", "Say so to the patient, review at the planned date"],
                ["About half to three quarters", "The programme does not quite fit the week", "Ask what got in the way, agree fixed days and a time"],
                ["Less than half", "The patient cannot or will not follow it as it is", "Contact them before the next appointment, review the plan together"],
                ["A week with nothing after regular weeks", "Something changed", "Send a short message now, do not wait"],
                ["Pain reported higher than usual", "A clinical question, whatever the adherence", "Review the patient yourself"],
              ],
            },
          },
          {
            heading: "Who is likely to drop off?",
            paragraphs: [
              "A 2010 review of 20 studies by Jack and colleagues found strong evidence linking poor adherence to low physical activity before treatment, low confidence, depression, anxiety, helplessness, little social support, more perceived barriers and more pain during exercise.",
              "A 2017 review of 30 studies on home programmes found that intention, self-motivation, confidence, past exercise habits and support from others predicted better adherence. Asking about these at the first visit helps you decide whom to contact early.",
            ],
          },
          {
            heading: "What EasyPhysio shows you",
            paragraphs: [
              "EasyPhysio is exercise programme software which we make. The patient follows the session on their phone, marks it done and rates their pain. You see sessions done against sessions planned, how pain changes, the patients to contact first and their messages.",
              "It does not measure movement and has no sensor or camera. It is free for the physio with unlimited patients; the patient pays for app access. Try the [demo with fictional patients](/demo), or see [how to send exercise videos to a patient](/guides/envoyer-exercices-video-patient).",
            ],
          },
        ],
        sources: [
          {
            label: "Nicolson et al., JOSPT, 2018: diaries compared with a hidden accelerometer (abstract read 26/12/2026)",
            url: "https://europepmc.org/article/MED/30053792",
          },
          {
            label: "Jack et al., Manual Therapy, 2010: barriers to adherence, 20 studies (abstract read 26/12/2026)",
            url: "https://europepmc.org/article/MED/20163979",
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017: predictors of adherence, 30 studies (abstract read 26/12/2026)",
            url: "https://europepmc.org/article/MED/27097761",
          },
        ],
      }
    },
  },
  {
    slug: "envoyer-exercices-video-patient",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Envoyer des exercices en vidéo à vos patients",
        summary:
          "Pour un programme complet, passez par une application d'exercices : les vidéos restent dans l'ordre avec leurs consignes et vous voyez ce qui a été fait. Pour un document isolé, utilisez la messagerie de Mon espace santé, car la CNIL juge que l'e-mail ordinaire n'est pas a priori sûr pour des données de santé.",
        faq: [
          {
            q: "Puis-je envoyer une vidéo d'exercice par WhatsApp ?",
            a: "Un clip général sans nom ni pathologie ne révèle rien sur la santé d'un patient. Dès que la conversation parle de son problème, elle contient des données de santé sur un service que vous n'avez pas choisi pour cela. Passez par un canal sécurisé pour tout ce qui est personnel.",
          },
          {
            q: "Le patient peut-il m'écrire le premier sur Mon espace santé ?",
            a: "Non. Vous devez écrire d'abord. Votre message permet ensuite au patient de répondre.",
          },
          {
            q: "Puis-je filmer un exercice une fois et le réutiliser ?",
            a: "Oui, si le clip montre vous-même ou une personne qui a donné son accord, sans nom ni dossier de patient. La vidéo d'un patient reconnaissable doit rester dans sa prise en charge.",
          },
          {
            q: "Vaut-il mieux envoyer un lien que le fichier ?",
            a: "Un lien évite la limite de taille, mais demandez où la vidéo est stockée, qui d'autre peut ouvrir le lien et comment la retirer à la fin du traitement.",
          },
        ],
        description:
          "E-mail, WhatsApp, Mon espace santé ou application : comment envoyer des exercices en vidéo à un patient, avec les limites de taille et un message à copier.",
        seoTitle:
          "Envoyer des exercices en vidéo à un patient : quel canal ?",
        seoDescription:
          "Envoyer des exercices en vidéo à un patient : e-mail, WhatsApp, Mon espace santé ou application, limite de 25 Mo, conseils pour filmer et message à copier.",
        sections: [
          {
            heading: "Envoyer une séance filmée en trois étapes",
            paragraphs: [
              "Dans EasyPhysio, que nous éditons, vous choisissez parmi une centaine d'exercices filmés ou ajoutez vos vidéos (MP4 ou MOV). Le patient ouvre la séance dans son navigateur, la valide et signale sa douleur. Il n'y a pas d'appel vidéo.",
            ],
          },
          {
            heading: "Comment filmer un exercice avec son téléphone ?",
            paragraphs: [
            ],
            bullets: [
              "Posez le téléphone à hauteur du mouvement. Ne le tenez pas.",
              "Gardez le corps entier dans l'image, de profil ou de face selon ce qui montre le geste.",
              "Placez la lumière devant la personne, pas une fenêtre derrière elle.",
              "Filmez deux ou trois répétitions à vitesse réelle.",
              "Vérifiez le fond : aucun autre patient, dossier ou écran visible.",
              "Si vous filmez le patient, demandez son accord et proposez-lui d'utiliser son propre téléphone.",
            ],
          },
          {
            heading: "Que faut-il écrire sous chaque vidéo ?",
            paragraphs: [
              "Une vidéo montre le geste, pas la dose. Hors application, copiez les cinq lignes présentées ici et remplissez-en une série par exercice. Le patient doit pouvoir commencer sans vous rappeler.",
            ],
          },
          {
            heading: "Comment envoyer des vidéos d'exercices à un patient ?",
            paragraphs: [
              "Une vidéo générique d'un mouvement ne dit rien de personne. Envoyée avec un nom et un problème (« voici pour votre épaule »), elle fait du message une donnée de santé.",
              "Au-delà de 25 Mo, Gmail remplace la pièce jointe par un lien Google Drive. La vidéo destinée au patient se retrouve alors dans un espace de fichiers grand public, avec des droits de partage à gérer.",
            ],
            table: {
              columns: ["Canal", "Pour des données de santé", "Côté pratique"],
              rows: [
                ["E-mail ordinaire", "Pas a priori un moyen sûr, selon la CNIL", "Un compte Gmail personnel s'arrête à 25 Mo de pièces jointes"],
                ["SMS ou WhatsApp", "Messagerie grand public, pas un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)", "La vidéo se perd dans la conversation"],
                ["Mon espace santé (MSSanté)", "Messagerie sécurisée entre professionnels et patients", "25 Mo par message ; vous écrivez en premier"],
                ["Application d'exercices", "Vérifiez le nom de l'hébergeur HDS", "Séance dans l'ordre, dose sous chaque vidéo"],
              ],
            },
          },
          {
            heading: "Un message à copier avec les vidéos",
            paragraphs: [
              "N'écrivez pas le diagnostic si le message n'en a pas besoin. Exemple à adapter :",
              "« Bonjour [prénom], voici votre programme à la maison : [nombre] vidéos, à faire [jours]. Les consignes sont sous chaque vidéo. Si quelque chose vous paraît anormal ou vous inquiète, arrêtez et appelez-moi au [numéro]. Nous reprendrons tout au rendez-vous du [date]. [Votre nom] »",
              "Envoyez-le depuis votre messagerie ou votre compte professionnel, pas depuis votre téléphone personnel. Indiquez quand vous lisez les réponses : un message du samedi soir n'attend pas de retour avant lundi.",
            ],
          },
          {
            heading: "Quelle est la taille d'une vidéo d'exercice ?",
            paragraphs: [
              "Regardez la taille réelle du fichier dans les détails du téléphone avant l'envoi. Des clips courts et séparés passent mieux qu'un long enregistrement.",
              "La limite porte sur le total du message, pièces jointes comprises. Baisser la résolution d'enregistrement et couper le début et la fin réduisent le fichier.",
              "Exemple, avec une vidéo supposée peser 1 Mo par seconde (votre téléphone et ses réglages donneront un autre chiffre) :",
            ],
            table: {
              columns: ["Clip", "Taille à ce rythme", "Sous une limite de 25 Mo ?"],
              rows: [
                ["Un exercice de 15 secondes", "15 Mo", "Oui, un par message"],
                ["Un exercice de 30 secondes", "30 Mo", "Non"],
                ["Cinq exercices de 30 secondes", "150 Mo", "Non, même en plusieurs envois"],
              ],
            },
          },
          {
            heading: "Écrire à un patient par Mon espace santé",
            paragraphs: [
              "Il vous faut une boîte professionnelle MSSanté. Selon l'Agence du Numérique en Santé, seul le professionnel peut ouvrir la conversation. Un patient qui s'est opposé à la création de Mon espace santé, ou qui l'a fermé, reste injoignable : vous recevez un message de non-distribution.",
              "La note technique destinée aux éditeurs (avril 2022) indique que le patient peut afficher à l'écran les fichiers PDF, JPG et PNG ; les autres fichiers reçus peuvent être téléchargés sur son appareil. La vidéo n'est pas dans la liste affichable : faites un test avant de compter dessus.",
              "Le patient voit le nom d'expéditeur réglé sur votre boîte, sinon la partie de votre adresse avant le @. Pour fermer les réponses, envoyez un message dont l'objet est exactement [FIN], en majuscules et sans rien d'autre. Lui réécrire les rouvre.",
              "Ce canal ne dira pas si l'exercice a été fait. Pour cela, voyez [comment savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices). Si le papier suffit, prenez nos [fiches d'exercices à imprimer](/fiches-patients).",
            ],
          },
        ],
        sources: [
          {
            label: "CNIL : sécurité des données de santé (consulté le 26/12/2026)",
            url: "https://cnil.fr/fr/securite-des-donnees-de-sante",
          },
          {
            label: "MSSanté : messagerie de Mon espace santé, note aux éditeurs V1.1 d'avril 2022 (consultée le 26/12/2026)",
            url: "https://mssante.fr/documents/16106/0/ENS-Mon+espace+sante+-+Messagerie+-+V1.1.pdf/c49d4f70-e4af-41f2-8e49-ba0980caad23",
          },
          {
            label: "Agence du Numérique en Santé : écrire à ses patients par Mon espace santé (consulté le 20/12/2026)",
            url: "https://esante.gouv.fr/faq/en-tant-que-professionnel-habilite-et-avec-mon-espace-sante-ai-je-la-main-sur-la-communication-avec-les-patients-mssante",
          },
          {
            label: "Aide Gmail : taille maximale des pièces jointes (consultée le 26/12/2026)",
            url: "https://support.google.com/mail/answer/6584?hl=fr",
          },
          {
            label: "Agence du Numérique en Santé : liste des hébergeurs certifiés HDS (consultée le 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies",
          },
        ],
      },
      en: {
        title:
          "Sending exercise videos to your patients",
        summary:
          "For a full programme, send it through an exercise app, which keeps the videos in order with the instructions and shows what was done. For a single document, use the Mon espace santé secure mailbox; France's data protection authority (CNIL) says ordinary email is not a safe way to send health data by default.",
        faq: [
          {
            q: "Can I send an exercise video on WhatsApp?",
            a: "A general clip with no name or condition reveals nothing about a patient's health. Once the chat mentions their problem, it holds health data on a service you did not choose for that. Use a secure channel for anything personal.",
          },
          {
            q: "Can the patient write to me first on Mon espace santé?",
            a: "No. You have to write first. Your message then lets the patient reply.",
          },
          {
            q: "Can I film an exercise once and reuse it for other patients?",
            a: "Yes, if the clip shows you or a model who agreed, and contains no patient name or file. A film of an identifiable patient should stay in that patient's care.",
          },
          {
            q: "Should I send a link instead of the file?",
            a: "A link avoids size limits, but ask where the video is stored, who else can open the link and how you remove it when treatment ends.",
          },
        ],
        description:
          "Email, WhatsApp, Mon espace santé or an exercise app: how to send exercise videos to a patient in France, with file limits and a message to copy.",
        seoTitle:
          "Sending exercise videos to patients: which channel to use",
        seoDescription:
          "Sending exercise videos to patients in France: email, WhatsApp, Mon espace santé or an app, the 25 MB limits, filming tips and a patient message to copy.",
        sections: [
          {
            heading: "Sending a filmed session in three steps",
            paragraphs: [
              "In EasyPhysio, which we make, you choose from about 100 filmed exercises or add your own videos (MP4 or MOV). The patient opens the session in their browser, marks it done and reports pain. There are no video calls.",
            ],
          },
          {
            heading: "How to film an exercise with your phone",
            paragraphs: [
            ],
            bullets: [
              "Rest the phone on something, level with the movement. Do not hold it.",
              "Keep the whole body in frame, from the side or the front, whichever shows the movement.",
              "Put the light in front of the person, not a window behind them.",
              "Film two or three repetitions at real speed.",
              "Check the background: no other patient, file or screen in view.",
              "If you film the patient, get their consent first and ask whether they would rather use their own phone.",
            ],
          },
          {
            heading: "What to write under each video",
            paragraphs: [
              "A video shows the movement, not the dose. Outside an app, copy the five lines shown here and fill one set in for each exercise. Your patient should be able to start without calling you.",
            ],
          },
          {
            heading: "How can you send exercise videos to a patient?",
            paragraphs: [
              "A generic video of a movement says nothing about anyone. Once it travels with a name and a problem (\"this is for your shoulder\"), the message is health data.",
              "Above 25 MB, Gmail replaces the attachment with a Google Drive link. Your patient's video then sits in a consumer file store, with sharing settings you have to manage.",
            ],
            table: {
              columns: ["Channel", "For health data", "In practice"],
              rows: [
                ["Ordinary email", "Not a safe means by default, says the CNIL", "Gmail personal accounts stop attachments at 25 MB"],
                ["SMS or WhatsApp", "Consumer messaging, not a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds)", "The video gets buried in the chat"],
                ["Mon espace santé (MSSanté)", "Secure mailbox built for care professionals and patients", "25 MB per message; you write first"],
                ["Exercise app", "Check the name of the HDS host", "Session in order, dose next to each video"],
              ],
            },
          },
          {
            heading: "A message to copy with the videos",
            paragraphs: [
              "Keep the diagnosis out of the message when the channel does not need it. Example to adapt:",
              "\"Hello [first name], here is your home programme: [number] videos, to do [days]. The instructions are under each video. If something feels wrong or worries you, stop and call me on [number]. We will go through it at your appointment on [date]. [Your name]\"",
              "Send it from your professional mailbox or account, not your personal phone. State when you read replies, so that a message sent on Saturday night is not expected to be answered before Monday.",
            ],
          },
          {
            heading: "How big is an exercise video file?",
            paragraphs: [
              "Check the real size of your file in the phone's details before sending. Short, separate clips travel better than one long recording.",
              "The limit applies to the total of the message, attachments included. Lowering the recording resolution and trimming the start and end both shrink the file.",
              "Example, with an assumed video weighing 1 MB per second (your phone and settings will give another figure):",
            ],
            table: {
              columns: ["Clip", "Size at that rate", "Under a 25 MB limit?"],
              rows: [
                ["One exercise, 15 seconds", "15 MB", "Yes, one per message"],
                ["One exercise, 30 seconds", "30 MB", "No"],
                ["Five exercises of 30 seconds", "150 MB", "No, not even split in two"],
              ],
            },
          },
          {
            heading: "Writing to a patient through Mon espace santé",
            paragraphs: [
              "You need an MSSanté professional mailbox. According to the Agence du Numérique en Santé, only the professional can open the conversation. A patient who objected to having a Mon espace santé, or who closed it, cannot be reached: you get a non-delivery message.",
              "The technical note for software publishers (April 2022) says patients can view PDF, JPG and PNG files on screen; other received files can be downloaded to their device. Video is not in the on-screen list, so send yourself a test before relying on it.",
              "The patient sees the sender name set on your mailbox, otherwise the part of your address before the @. To stop replies, send a message whose subject is exactly [FIN], in capitals and with nothing else. Writing to the patient again reopens them.",
              "This channel will not tell you whether the exercise was done. For that, see [how to know if your patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices). If paper is enough, use our [printable exercise sheets](/fiches-patients).",
            ],
          },
        ],
        sources: [
          {
            label: "CNIL, French data protection authority: security of health data, in French (read 26/12/2026)",
            url: "https://cnil.fr/fr/securite-des-donnees-de-sante",
          },
          {
            label: "MSSanté: Mon espace santé messaging, note for software publishers V1.1 of April 2022, in French (read 26/12/2026)",
            url: "https://mssante.fr/documents/16106/0/ENS-Mon+espace+sante+-+Messagerie+-+V1.1.pdf/c49d4f70-e4af-41f2-8e49-ba0980caad23",
          },
          {
            label: "Agence du Numérique en Santé: writing to patients through Mon espace santé, in French (read 20/12/2026)",
            url: "https://esante.gouv.fr/faq/en-tant-que-professionnel-habilite-et-avec-mon-espace-sante-ai-je-la-main-sur-la-communication-avec-les-patients-mssante",
          },
          {
            label: "Gmail Help: attachment size limit (read 26/12/2026)",
            url: "https://support.google.com/mail/answer/6584",
          },
          {
            label: "Agence du Numérique en Santé: list of HDS-certified hosts, in French (read 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies",
          },
        ],
      }
    },
  },
  {
    slug: "fiche-exercices-kine-imprimer-pdf",
    audience: "kine",
    published: "2026-12-06",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Fiche d'exercices kiné à imprimer : quoi écrire, papier ou PDF",
        seoTitle: "Fiche d'exercices kiné à imprimer : quoi écrire, PDF",
        summary: "Une bonne fiche d'exercices tient sur une page : un dessin, la dose, les jours et le signal d'arrêt pour chaque exercice. Dans un essai de 2017 sur 80 patients, une application avec relances a fait un peu mieux que le papier, 1,3 point sur 11.",
        faq: [
          {
            q: "Comment faire une fiche d'exercices pour un patient ?",
            a: "Une page, en gros caractères : pour chaque exercice un nom simple, deux dessins, la dose en toutes lettres, les jours et le signal d'arrêt. Ajoutez une case par jour et votre téléphone."
          },
          {
            q: "Une application est-elle meilleure qu'une fiche papier ?",
            a: "Un peu, dans un essai de 2017 sur 80 patients : 1,3 point de mieux sur 11 pour l'assiduité déclarée. Les auteurs jugent l'intérêt clinique incertain."
          },
          {
            q: "Peut-on imprimer un programme EasyPhysio ?",
            a: "Oui, ou l'enregistrer en PDF : chaque exercice avec son dessin, sa dose et ses étapes."
          }
        ],
        description: "Ce qu'une fiche d'exercices de kiné doit contenir, un modèle à recopier, et ce que donne l'essai qui a comparé le papier à une application.",
        seoDescription:
          "Fiche d'exercices de kiné à imprimer : les rubriques à remplir, un modèle PDF gratuit à recopier, et ce que dit l'essai qui a comparé papier et application.",
        sections: [
          {
            heading: "Que doit contenir une fiche d'exercices ?",
            paragraphs: [
              "Le patient la lira seul, trois jours plus tard, sans vous. Chaque ligne manquante devient une question qu'il ne posera pas."
            ],
            table: {
              columns: ["À écrire", "Exemple de formulation", "Ce qu'on évite"],
              rows: [
                ["Un nom simple", "« Pont au sol »", "Un terme technique qu'il ne pourra pas chercher"],
                ["Un dessin", "Position de départ et d'arrivée", "Une seule image : le sens du mouvement se perd"],
                [
                  "La dose",
                  "« 3 fois 10, 1 minute de repos »",
                  "« 3 × 10 » seul : séries ou jours ?"
                ],
                ["Les jours", "« Lundi, mercredi, vendredi »", "« Régulièrement »"],
                ["Le signal d'arrêt", "La phrase que vous lui avez dite au cabinet", "Un patient qui force, ou qui arrête tout"],
                ["Quoi faire en cas de doute", "Votre numéro et vos heures", "Une question gardée jusqu'au prochain rendez-vous"]
              ]
            }
          },
          {
            heading: "Un modèle à imprimer (PDF gratuit)",
            paragraphs: ["Imprimez cette fiche, dessinez ou collez les images, et remplissez-la avec le patient avant qu'il parte. Écrivez gros.", "Pour plus de trois exercices ou plus d'une semaine, prenez le [tableau de suivi sur 4 semaines](/guides/tableau-suivi-exercices-imprimer-pdf). Pour la douleur seule, le [carnet de 14 jours](/guides/carnet-douleur-imprimer-pdf)."]
          },
          {
            heading: "Papier ou application : que dit l'essai ?",
            paragraphs: [
              "En 2017, une équipe australienne a suivi 80 patients d'un hôpital pendant 4 semaines. La moitié avait une fiche papier, l'autre une application, avec des appels et des SMS d'encouragement. Le groupe application déclarait une meilleure assiduité, de 1,3 point sur une échelle de 11.",
              "Les auteurs précisent que l'intérêt clinique de ce gain n'est pas clair, et que les autres résultats ne différaient pas. Les patients avaient aussi reçu des appels : on ne peut pas tout attribuer à l'application."
            ]
          },
          {
            heading: "Quand le papier reste le bon choix",
            paragraphs: ["Une fiche bat une application quand :"],
            bullets: [
              "le patient n'a pas de smartphone, ou ne veut pas s'en servir ;",
              "il n'y a qu'un ou deux exercices, pour peu de temps ;",
              "c'est un proche ou une aide à domicile qui accompagne la séance."
            ]
          },
          {
            heading: "Imprimer une séance depuis EasyPhysio",
            paragraphs: [
              "Le même programme sert aux deux. Vous composez la séance, puis vous l'imprimez ou l'enregistrez en PDF : chaque exercice avec son dessin, sa dose et ses étapes. Le patient qui a un téléphone suit la même séance pas à pas, et vous voyez [s'il l'a faite](/guides/savoir-si-patient-fait-ses-exercices).",
              "C'est [gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit). Pour choisir le nombre d'exercices, voir [les 5 principes d'un programme à domicile](/guides/programme-exercices-domicile-patient)."
            ]
          }
        ],
        sources: [
          {
            label: "Lambert et al., Journal of Physiotherapy, 2017 : application contre fiche papier (résumé lu le 20/12/2026)",
            url: "https://search.pedro.org.au/search-results/record-detail/50274"
          }
        ]
      },
      en: {
        title: "Printable physio exercise sheets: what to write, paper or PDF",
        seoTitle: "Printable physio exercise sheet: what to write, paper or PDF",
        summary: "A good exercise sheet fits on one page: a drawing, the dose, the days and the stop signal for each exercise. In a 2017 trial of 80 patients, an app with follow-up did slightly better than paper, by 1.3 points out of 11.",
        faq: [
          {
            q: "How do I make an exercise sheet for a patient?",
            a: "One page, large type: for each exercise a simple name, two drawings, the dose spelled out, the days and the stop signal. Add a tick box per day and your phone number."
          },
          {
            q: "Is an app better than a paper sheet?",
            a: "Slightly, in a 2017 trial of 80 patients: 1.3 points better out of 11 for reported adherence. The authors call the clinical importance unclear."
          },
          {
            q: "Can I print an EasyPhysio programme?",
            a: "Yes, or save it as a PDF: each exercise with its drawing, dose and steps."
          }
        ],
        description: "What a physio exercise sheet should contain, a template to copy, and what the trial comparing paper with an app actually found.",
        seoDescription:
          "Printable physio exercise sheet: what to write on it first, a free PDF template to copy, and what the trial that compared paper with an app actually found.",
        sections: [
          {
            heading: "What should an exercise sheet contain?",
            paragraphs: [
              "The patient will read it alone, three days later, without you. Each missing line becomes a question they won't ask."
            ],
            table: {
              columns: ["Write down", "Example wording", "What it avoids"],
              rows: [
                ["A simple name", "\"Floor bridge\"", "A technical term they can't look up"],
                ["A drawing", "Start and end position", "A single picture: the direction gets lost"],
                [
                  "The dose",
                  "\"3 sets of 10, 1 minute rest\"",
                  "\"3 × 10\" alone: sets or days?"
                ],
                ["The days", "\"Monday, Wednesday, Friday\"", "\"Regularly\""],
                ["The stop signal", "The sentence you told them in the clinic", "A patient who pushes through, or stops everything"],
                ["What to do if unsure", "Your number and hours", "A question kept until the next appointment"]
              ]
            }
          },
          {
            heading: "A template to print (free PDF)",
            paragraphs: ["Print this sheet, draw or stick in the pictures, and fill it in with the patient before they leave. Write large.", "For more than three exercises or more than a week, use the [4-week exercise log](/guides/tableau-suivi-exercices-imprimer-pdf). For pain alone, the [14-day diary](/guides/carnet-douleur-imprimer-pdf)."]
          },
          {
            heading: "Paper or app: what did the trial find?",
            paragraphs: [
              "In 2017, an Australian team followed 80 hospital patients for 4 weeks. Half had a paper handout, half an app, plus phone calls and encouraging texts. The app group reported better adherence, by 1.3 points on an 11-point scale.",
              "The authors say the clinical importance of that gain is unclear, and other results did not differ. Patients also received calls, so the app can't take all the credit."
            ]
          },
          {
            heading: "When paper is still the right choice",
            paragraphs: ["A sheet beats an app when:"],
            bullets: [
              "the patient has no smartphone, or doesn't want to use one;",
              "there are only one or two exercises, for a short time;",
              "a relative or home carer helps with the session."
            ]
          },
          {
            heading: "Printing a session from EasyPhysio",
            paragraphs: [
              "The same programme serves both. You build the session, then print it or save it as a PDF: each exercise with its drawing, dose and steps. A patient with a phone follows the same session step by step, and you see [whether they did it](/guides/savoir-si-patient-fait-ses-exercices).",
              "It is [free for the physio](/guides/logiciel-exercices-kine-gratuit). To choose how many exercises to give, see [the 5 principles of a home programme](/guides/programme-exercices-domicile-patient)."
            ]
          }
        ],
        sources: [
          {
            label: "Lambert et al., Journal of Physiotherapy, 2017: app versus paper handout (abstract read 20/12/2026)",
            url: "https://search.pedro.org.au/search-results/record-detail/50274"
          }
        ]
      }
    },
  },
  // Fiches vierges à imprimer (2026-12-22) : PDF fabriqués par
  // scripts/fiches-imprimables.mjs. Aucun conseil de soin dans ces trois pages.
  {
    slug: "tableau-suivi-exercices-imprimer-pdf",
    audience: "kine",
    published: "2026-12-22",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Tableau de suivi d'exercices à imprimer : PDF et Excel gratuits, 4 semaines",
        seoTitle: "Tableau de suivi d'exercices kiné : PDF et Excel gratuits",
        seoDescription:
          "Tableau de suivi d'exercices gratuit en PDF et Excel : quatre semaines sur une page A4. Comment le remplir, un exemple commenté et ce que valent les croix.",
        description: "Un tableau d'exercices à cocher sur 4 semaines, gratuit en PDF et en Excel, et ce qu'une étude dit des carnets remplis à la maison.",
        summary: "Le PDF tient sur une page : 7 exercices, 28 jours à cocher et une ligne pour la douleur. La version Excel compte les jours faits et la douleur moyenne. Lisez-le comme un début de conversation : dans une étude de 2018, les carnets indiquaient 220 exercices quand un capteur en comptait 176.",
        sections: [
          {
            heading: "Comment remplir le tableau de suivi ?",
            paragraphs: [
              "Écrivez un exercice par ligne et laissez le patient cocher chaque jour où il l'a fait. La feuille contient 7 exercices sur 28 jours, avec une ligne pour noter la douleur de 0 à 10 chaque jour. Elle se télécharge sans inscription.",
            ],
            bullets: [
              "Avant le départ du patient, notez le nom des exercices et l'objectif, par exemple « 3 × 10, un jour sur deux ».",
              "Demandez-lui de cocher juste après l'exercice, pas le dimanche soir pour toute la semaine.",
              "Marquez les jours de repos d'un tiret : on distingue ainsi un oubli d'un repos prévu.",
              "Demandez la feuille au début de chaque séance et lisez-la ensemble une minute.",
            ],
          },
          {
            heading: "À quoi ressemble une ligne remplie ?",
            paragraphs: [
              "Cet exemple est inventé. L'objectif est de trois jours par semaine.",
              "Le patient a coché 12 cases pour un objectif de 12. Le total semble parfait, et il cache une semaine manquée et une semaine trop chargée. Lisez semaine par semaine.",
            ],
            table: {
              columns: ["Semaine", "Objectif", "Cases cochées", "Question à poser"],
              rows: [
                ["1", "3", "3", "Comment ça s'est passé ?"],
                ["2", "3", "1", "Qu'est-ce qui a gêné ?"],
                ["3", "3", "5", "L'objectif était-il clair ?"],
                ["4", "3", "3", "On garde ce rythme ?"],
              ],
            },
          },
          {
            heading: "Peut-on se fier aux cases cochées ?",
            paragraphs: [
              "En partie seulement : les patients cochent plus qu'ils ne font. Une équipe australienne l'a vérifié en 2018 avec 54 adultes de 45 ans et plus, gênés par un genou, qui faisaient leurs exercices chez eux pendant 12 semaines.",
              "Un capteur caché dans le poids de cheville comptait les vrais exercices. L'écart ne juge pas les patients : la mémoire est mauvaise pour ce genre de compte.",
              "Le carnet fait mieux que la note sur 10. Une feuille reste donc utile, à condition de s'en servir pour lancer la discussion et non comme preuve.",
            ],
            table: {
              columns: ["Méthode", "Résultat"],
              rows: [
                ["Carnet papier (médiane)", "220 exercices"],
                ["Capteur caché (médiane)", "176 exercices"],
                ["Écart", "25 % de plus sur le papier"],
                ["Note du patient sur 10, toutes les deux semaines", "Accord faible à moyen avec le capteur"],
              ],
            },
          },
          {
            heading: "Quand le téléphone vaut-il mieux que le papier ?",
            paragraphs: [
              "Le papier gagne pour un programme court et pour les patients qui n'aiment pas le téléphone. Le téléphone aide quand le programme change souvent, ou quand vous voulez savoir avant la visite suivante.",
              "EasyPhysio, notre outil, coche pendant la séance : le patient suit la vidéo et l'exercice est noté comme fait. Vous voyez la semaine sur votre écran. C'est gratuit pour le kiné, et notre guide présente [d'autres façons de savoir si un patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
        ],
        faq: [
          {
            q: "Combien d'exercices tiennent sur la feuille ?",
            a: "Sept. Moins, c'est souvent plus facile à tenir. Notre guide aide à [construire un programme à domicile](/guides/programme-exercices-domicile-patient).",
          },
          {
            q: "Existe-t-il une version avec des dessins ?",
            a: "Oui. Vous pouvez [imprimer des fiches d'exercices avec dessins](/guides/fiche-exercices-kine-imprimer-pdf) ou en composer une avec [l'outil de fiches patients](/fiches-patients).",
          },
          {
            q: "Peut-on remplir la version Excel sur un téléphone ?",
            a: "Oui. Le patient tape « x » pour fait ou « - » pour un jour de repos.",
          },
          {
            q: "Puis-je le photocopier pour mon cabinet ?",
            a: "Oui, autant que vous voulez, gratuitement.",
          },
        ],
        sources: [{ label: "Nicolson et al., JOSPT, 2018 : carnet comparé à un capteur (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" }],
      },
      en: {
        title: "Physical therapy exercise log: free printable PDF and Excel, 4 weeks",
        seoTitle: "Physical therapy exercise log: free printable PDF, Excel",
        seoDescription:
          "Free printable exercise log for physio patients: four weeks on one A4 page, in PDF and Excel. How to fill it in, with an example, and how far to trust it.",
        description: "A home exercise log to tick over 4 weeks, free in PDF and Excel, and what one study found about diaries filled in at home.",
        summary: "The PDF fits on one page: 7 exercises, 28 days to tick and a row for pain. The Excel version counts the days done and the average pain. Read it as the start of a conversation: in a 2018 study, diaries showed 220 exercises where a sensor counted 176.",
        sections: [
          {
            heading: "How do you fill in the exercise log?",
            paragraphs: [
              "Write one exercise per line and let the patient tick a box on each day it is done. The sheet holds 7 exercises over 28 days, with a line for a pain score from 0 to 10 each day. It needs no sign-up.",
            ],
            bullets: [
              "Before the patient leaves, write the exercise names and the target, for example \"3 × 10, every other day\".",
              "Ask them to tick right after the exercise, not on Sunday evening for the whole week.",
              "Put a dash on days off, so that a missed day and a rest day can be told apart at the next visit.",
              "Ask for the sheet at the start of each session and read it together for one minute.",
            ],
          },
          {
            heading: "What does a filled-in line look like?",
            paragraphs: [
              "This example is invented. It shows a target of three days a week and how to read the result.",
              "The patient ticked 12 boxes for a target of 12. The total looks perfect, and it hides one week that was missed and one that was overdone. Read week by week.",
            ],
            table: {
              columns: ["Week", "Target", "Boxes ticked", "What to ask"],
              rows: [
                ["1", "3", "3", "How did it go?"],
                ["2", "3", "1", "What got in the way?"],
                ["3", "3", "5", "Was the target clear?"],
                ["4", "3", "3", "Do we keep this rhythm?"],
              ],
            },
          },
          {
            heading: "Can you trust the ticked boxes?",
            paragraphs: [
              "Only up to a point: patients tick more than they do. An Australian team checked this in 2018 with 54 adults aged 45 and over who had knee pain and exercised at home for 12 weeks.",
              "A sensor hidden in the ankle weight counted the real sessions. Neither figure is a judgment on the patients: memory is simply poor at this.",
              "The diary did better than the score out of 10. A paper log is still worth having, as long as you use it to start a conversation and not as proof.",
            ],
            table: {
              columns: ["How it was measured", "Result"],
              rows: [
                ["Paper diary (median)", "220 exercises"],
                ["Hidden sensor (median)", "176 exercises"],
                ["Gap", "25% more on paper"],
                ["Patient's own score out of 10, every two weeks", "Poor to fair match with the sensor"],
              ],
            },
          },
          {
            heading: "When is a phone better than paper?",
            paragraphs: [
              "Paper wins for a short programme and for patients who dislike phones. A phone helps when the programme changes often, or when you want to know before the next visit.",
              "EasyPhysio, our tool, does the ticking during the session: the patient follows the video and the exercise is marked as done. You see the week on your screen. It is free for the physio, and our guide explains [other ways to know if a patient does the exercises](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
        ],
        faq: [
          {
            q: "How many exercises fit on the sheet?",
            a: "Seven. Fewer is often easier to keep up. Our guide helps you [build a home programme](/guides/programme-exercices-domicile-patient).",
          },
          {
            q: "Is there a version with drawings?",
            a: "Yes. You can [print exercise sheets with drawings](/guides/fiche-exercices-kine-imprimer-pdf) or make one with your own choice in the [patient sheet tool](/fiches-patients).",
          },
          {
            q: "Can I use the Excel file on a phone?",
            a: "Yes. The patient types \"x\" for done or \"-\" for a day off, and the totals can be read at a glance.",
          },
          {
            q: "May I photocopy it for my practice?",
            a: "Yes, as many copies as you like, for free.",
          },
        ],
        sources: [{ label: "Nicolson et al., JOSPT, 2018: diary compared with a sensor (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/30053792/" }],
      },
    },
  },
  {
    slug: "carnet-douleur-imprimer-pdf",
    audience: "patient",
    published: "2026-12-22",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Carnet de douleur à imprimer : PDF gratuit sur 14 jours",
        seoTitle: "Carnet de suivi de la douleur à imprimer (PDF gratuit)",
        seoDescription:
          "Carnet de suivi de la douleur à imprimer, PDF gratuit : une note de 0 à 10 matin et soir pendant 14 jours, quoi montrer à votre kiné et l'erreur à éviter.",
        description: "Un carnet de douleur à imprimer, gratuit, pour noter 14 jours et les montrer à votre kiné ou à votre médecin.",
        summary: "Imprimez la page, notez votre douleur de 0 à 10 matin et soir, et apportez-la à votre rendez-vous. Écrivez sur le moment : dans une étude de 2003, seules 11 % des notes sur papier avaient été écrites à l'heure.",
        sections: [
          {
            heading: "Que noter dans un carnet de douleur ?",
            paragraphs: [
              "Peu de choses, mais tous les jours. Une ligne prend moins d'une minute.",
            ],
            bullets: [
              "Une note de 0 (aucune douleur) à 10 (la pire que vous puissiez imaginer), matin et soir.",
              "Ce que vous faisiez quand vous avez eu mal : « monter l'escalier », « une heure en voiture ».",
              "Ce qui vous a soulagé : du repos, une position, un médicament.",
              "Si vous avez fait vos exercices ce jour-là.",
            ],
          },
          {
            heading: "À quoi ressemble une page bien remplie ?",
            paragraphs: [
              "Voici quatre jours inventés, pour vous montrer le niveau de détail utile. Des mots courts suffisent. La ligne du jeudi est restée vide, et c'est la bonne façon de faire quand on a oublié.",
            ],
            table: {
              columns: ["Exemple", "Matin et soir", "Ce qui s'est passé", "Exercices"],
              rows: [
                ["Lundi", "3 et 5", "Une heure de voiture, mal en sortant", "Oui"],
                ["Mardi", "4 et 3", "Courses faites à pied, rien de spécial", "Oui"],
                ["Mercredi", "3 et 6", "Porté des cartons, soulagé allongé", "Non"],
                ["Jeudi", "", "", ""],
              ],
            },
          },
          {
            heading: "Pourquoi écrire sur le moment ?",
            paragraphs: [
              "Des chercheurs américains ont équipé des carnets papier d'un détecteur qui enregistrait chaque ouverture. Les patients rendaient des fiches qui semblaient remplies à l'heure 9 fois sur 10. Le détecteur, lui, donnait 11 %. Un jour sur trois, le carnet n'avait même pas été ouvert.",
              "Remplir une semaine d'un coup sur le parking, c'est humain. Mais votre kiné verra alors un souvenir, pas votre semaine. Un jour oublié ? Laissez la ligne vide.",
            ],
          },
          {
            heading: "Que montrer au rendez-vous ?",
            paragraphs: [
              "Votre kiné n'a pas le temps de lire 28 notes une par une. Relisez la feuille la veille et entourez trois choses.",
              "Si vous faites vos exercices à partir d'un papier, [la fiche d'exercices à imprimer](/guides/fiche-exercices-kine-imprimer-pdf) laisse aussi de la place pour la consigne de votre kiné sur la douleur.",
            ],
            bullets: [
              "Le jour où vous avez eu le plus mal, et ce que vous aviez fait ce jour-là.",
              "Une activité qui revient plusieurs fois à côté des notes hautes.",
              "Les jours sans exercices, avec la vraie raison : pas le temps, trop mal, consigne oubliée.",
            ],
          },
          {
            heading: "Où laisser le carnet pour ne pas l'oublier ?",
            paragraphs: [
              "Là où vous passez déjà matin et soir : à côté de la brosse à dents, sur la table de nuit, avec un stylo attaché. Prenez-le en photo la veille du rendez-vous, au cas où la feuille resterait à la maison.",
            ],
          },
          {
            heading: "Papier ou téléphone ?",
            paragraphs: [
              "Le papier marche sans compte et sans batterie. Pour cocher surtout vos exercices, prenez plutôt [le tableau de suivi des exercices à imprimer](/guides/tableau-suivi-exercices-imprimer-pdf).",
              "Si votre kiné utilise EasyPhysio, l'application vous demande votre douleur à la fin de chaque séance d'exercices. Il voit la courbe avant de vous revoir. Votre accès passe par lui : [voir comment suivre ses exercices à la maison](/guides/exercices-kine-a-la-maison).",
              "Un carnet ne remplace pas un avis. Si une douleur est nouvelle, très forte ou vous inquiète, n'attendez pas le prochain rendez-vous : appelez.",
            ],
          },
        ],
        faq: [
          {
            q: "Combien de temps tenir un carnet de douleur ?",
            a: "Celui-ci couvre 14 jours. Votre kiné ou votre médecin vous dira s'il faut continuer : réimprimez la page.",
          },
          {
            q: "Faut-il noter les jours sans douleur ?",
            a: "Oui, écrivez 0. Une ligne vide veut dire que vous avez oublié, pas que tout allait bien.",
          },
          {
            q: "Comment choisir entre 4 et 5 ?",
            a: "Ne cherchez pas la note exacte. Gardez la même façon de noter du premier au dernier jour : c'est l'évolution qui se lit, pas un chiffre isolé.",
          },
          {
            q: "Puis-je remplir le carnet pour un proche ?",
            a: "Oui, si vous lui demandez sa note au lieu de la deviner. Écrivez en haut de la page que c'est vous qui tenez le stylo.",
          },
          {
            q: "Le carnet est-il vraiment gratuit ?",
            a: "Oui, sans inscription. Vous pouvez l'imprimer et le photocopier. Il existe en format A4 et en format américain Letter.",
          },
        ],
        sources: [{ label: "Stone et al., Controlled Clinical Trials, 2003 : carnets papier et électroniques (résumé lu le 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/12689739/" }],
      },
      en: {
        title: "Printable pain diary: free PDF template for 14 days",
        seoTitle:
          "Printable pain diary: free 14-day PDF template to fill in",
        seoDescription:
          "Printable pain diary (free PDF): a 0 to 10 score morning and evening for 14 days, what to show your physio or doctor, and the mistake that ruins a diary.",
        description: "A free pain diary to print, for writing down 14 days and showing them to your physio or doctor.",
        summary: "Print the page, score your pain from 0 to 10 morning and evening, and take it to your appointment. Write at the time: in a 2003 study, only 11% of paper scores had been written when they were meant to be.",
        sections: [
          {
            heading: "What should you write in a pain diary?",
            paragraphs: [
              "Not much, but every day. One line takes less than a minute.",
            ],
            bullets: [
              "A score from 0 (no pain) to 10 (the worst you can imagine), morning and evening.",
              "What you were doing when it hurt: “climbing the stairs”, “an hour in the car”.",
              "What eased it: rest, a position, a medicine.",
              "Whether you did your exercises that day.",
            ],
          },
          {
            heading: "What does a well-filled page look like?",
            paragraphs: [
              "Here are four invented days, to show how much detail is useful. Short words are enough. Thursday is blank, which is the right thing to do when you forgot.",
            ],
            table: {
              columns: ["Example", "Morning and evening", "What happened", "Exercises"],
              rows: [
                ["Monday", "3 and 5", "An hour in the car, sore getting out", "Yes"],
                ["Tuesday", "4 and 3", "Walked to the shops, nothing special", "Yes"],
                ["Wednesday", "3 and 6", "Carried boxes, better lying down", "No"],
                ["Thursday", "", "", ""],
              ],
            },
          },
          {
            heading: "Why write it down at the time?",
            paragraphs: [
              "American researchers fitted paper diaries with a sensor that recorded every opening. Patients handed in cards that looked filled in on time 9 times out of 10. The sensor said 11%. On one day in three, the diary had not been opened at all.",
              "Filling in a whole week in the car park is human. But your physio then sees a memory, not your week. Missed a day? Leave the line blank.",
            ],
          },
          {
            heading: "What should you show at your appointment?",
            paragraphs: [
              "Your physio does not have time to read 28 scores one by one. Go over the page the day before and circle three things.",
              "If you work from paper, [the printable exercise sheet](/guides/fiche-exercices-kine-imprimer-pdf) shows what your physio should write next to each exercise.",
            ],
            bullets: [
              "The day it hurt most, and what you had done that day.",
              "An activity that keeps turning up next to the high scores.",
              "The days without exercises, with the real reason: no time, too sore, forgot how to do it.",
            ],
          },
          {
            heading: "Where should you keep it so you don't forget?",
            paragraphs: [
              "Somewhere you already go morning and evening: next to your toothbrush, on the bedside table, with a pen attached. Take a photo of it the day before your appointment, in case the sheet stays at home.",
            ],
          },
          {
            heading: "Paper or phone?",
            paragraphs: [
              "Paper works with no account and no battery. If you mostly want to tick off exercises, use [the printable exercise log](/guides/tableau-suivi-exercices-imprimer-pdf) instead.",
              "If your physio uses EasyPhysio, the app asks for your pain score at the end of each exercise session. They see the curve before they see you. You get access through them: [how to keep up with your home exercises](/guides/exercices-kine-a-la-maison).",
              "A diary does not replace advice. If a pain is new, very strong or worries you, don't wait for the next appointment: call.",
            ],
          },
        ],
        faq: [
          {
            q: "How long should you keep a pain diary?",
            a: "This one covers 14 days. Your physio or doctor will tell you whether to carry on: just print the page again.",
          },
          {
            q: "Should you write down days without pain?",
            a: "Yes, write 0. A blank line means you forgot, not that everything was fine.",
          },
          {
            q: "How do you choose between a 4 and a 5?",
            a: "Don't look for the exact score. Keep the same way of scoring from the first day to the last: the trend is what gets read, not a single number.",
          },
          {
            q: "Can I fill it in for a relative?",
            a: "Yes, if you ask them for their score instead of guessing it. Write at the top of the page that you are the one holding the pen.",
          },
          {
            q: "Is the diary really free?",
            a: "Yes, with no sign-up. You can print it and photocopy it. It comes in A4 and US Letter.",
          },
        ],
        sources: [{ label: "Stone et al., Controlled Clinical Trials, 2003: paper and electronic diaries (abstract read 22/12/2026)", url: "https://pubmed.ncbi.nlm.nih.gov/12689739/" }],
      },
    },
  },
  {
    slug: "fiche-bilan-kine-pdf",
    audience: "kine",
    published: "2026-12-22",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Fiche de bilan kiné vierge : PDF et Word gratuits, rubriques de la NGAP",
        seoTitle: "Fiche bilan kiné vierge : PDF et Word gratuits (BDK)",
        seoDescription: "Fiche de bilan-diagnostic kinésithérapique (BDK) vierge, en PDF et Word gratuits, avec les rubriques de la NGAP de novembre 2026. Quand l'envoyer au médecin.",
        description: "Une fiche de bilan-diagnostic kinésithérapique vierge en PDF, construite sur la liste de la NGAP, et les règles d'envoi au médecin.",
        summary: "Cette fiche de bilan kiné vierge est un PDF gratuit de deux pages, à télécharger sans inscription. La même existe en version Word, que vous pouvez modifier. Elle reprend les rubriques demandées par la NGAP (version du 16 novembre 2026) : le bilan initial, puis le suivi et la fin du traitement. À partir de 10 séances, une fiche synthétique part au médecin prescripteur.",
        sections: [
          {
            heading: "Que doit contenir un bilan kiné ?",
            paragraphs: ["La NGAP fixe la liste, au titre XIV. Le bilan initial comporte deux évaluations, dont vous tirez le diagnostic kinésithérapique. Le reste s'ajoute au fil du traitement."],
            table: {
              columns: ["Rubrique", "Ce que la NGAP cite", "Page de la fiche"],
              rows: [
                ["Déficiences", "Déformations, amplitudes, force musculaire, sensibilité, douleur", "1"],
                ["Incapacités fonctionnelles", "Gestes de la vie courante et de la vie professionnelle", "1"],
                ["Protocole", "Actes et techniques, nombre et rythme des séances, lieu, individuel ou en groupe", "1"],
                ["Événements", "Ce qui a fait modifier ou interrompre le traitement", "2"],
                ["Résultats", "Anatomiques et fonctionnels, par rapport à l'objectif initial", "2"],
                ["Conseils et suite", "Conseils au patient, poursuite, exercices d'entretien et de prévention", "2"],
              ],
            },
          },
          {
            heading: "Quand envoyer le bilan au médecin ?",
            paragraphs: ["Pour un patient venu avec une ordonnance :"],
            bullets: [
              "au début du traitement : une fiche synthétique avec l'évaluation, le diagnostic et le protocole, dont le nombre de séances ;",
              "moins de 10 séances prévues : une copie de la demande d'accord préalable peut suffire ;",
              "à la fin d'un traitement de 10 séances ou plus : une nouvelle fiche, avec les motifs et le nombre de séances si vous proposez de prolonger.",
            ],
          },
          {
            heading: "Quand peut-on facturer un bilan ?",
            paragraphs: [
              "Une fois entre la 1re et la 10e séance, puis à la 30e, puis toutes les 20 séances (AMK 10,7). Pour les affections neurologiques et musculaires, hors atteintes périphériques radiculaires ou tronculaires : une fois entre la 1re et la 10e, puis à la 60e, puis toutes les 50 (AMK 10,8).",
              "Les montants en euros sont dans [les cotations NGAP 2026](/guides/cotation-kine-ngap-2026).",
            ],
          },
          {
            heading: "Ce que la fiche ne vous dira pas",
            paragraphs: [
              "Un bilan est une photo à un instant donné. Entre deux, la question est de savoir si le patient a fait ses exercices et s'il a eu mal. EasyPhysio répond à ces deux questions, [gratuitement pour le kiné](/guides/logiciel-exercices-kine-gratuit). Il ne remplace pas votre dossier : il n'y a pas de module de bilan dans l'application.",
              "Une fiche remplie est une donnée de santé. Rangez-la comme le reste du dossier, et n'envoyez pas sa photo par messagerie ordinaire.",
            ],
          },
        ],
        faq: [
          { q: "Cette fiche de bilan est-elle obligatoire ?", a: "Non. La NGAP impose un contenu, pas un modèle. Vous pouvez utiliser votre logiciel, une feuille libre ou cette fiche. Si votre logiciel est Kobus, il [s'arrête le 31 janvier 2027](/guides/application-kine)." },
          { q: "La fiche convient-elle à un bilan de genou, d'épaule ou neurologique ?", a: "Elle donne la trame commune. Les tests propres à chaque région ou à chaque pathologie sont à ajouter dans « Déficiences » : elle n'en propose aucun. La version Word permet de les écrire une fois pour toutes." },
          { q: "Le patient peut-il demander sa fiche ?", a: "Oui. La fiche synthétique est tenue à la disposition du patient, et du service médical à sa demande." },
        ],
        sources: [
          { label: "NGAP, version en vigueur du 16/11/2026, titre XIV, chapitre I, section 2 (PDF ameli.fr, lu le 22/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2016.11.2026%20VF.pdf" },
        ],
      },
      en: {
        title: "Physiotherapy assessment form: free blank PDF and Word template",
        seoTitle:
          "Physiotherapy assessment form: free blank PDF and Word",
        seoDescription: "Free blank physiotherapy assessment form (PDF or Word, 2 pages): history, findings, function, goals, plan, discharge. And what UK bodies expect in a record.",
        description: "A blank two-page physiotherapy assessment form as a free PDF, and what the UK professional bodies expect a record to contain.",
        summary: "This blank physiotherapy assessment form is a free two-page PDF, with no sign-up: the first assessment, then progress and discharge. There is also a Word version you can edit. In the UK, neither the CSP nor the HCPC sets a compulsory layout. The CSP asks that assessment, treatment and judgement are all recorded, and that written notes are signed with the name printed.",
        sections: [
          {
            heading: "What does the form cover?",
            paragraphs: ["The headings are general on purpose. Add your own tests for the knee, shoulder or neuro patient in front of you.", "The form is for you. For what goes home with the patient, use [the printable exercise sheet](/guides/fiche-exercices-kine-imprimer-pdf) and [the printable pain diary](/guides/carnet-douleur-imprimer-pdf)."],
            table: {
              columns: ["Heading", "What goes there", "Page"],
              rows: [
                ["Reason and history", "Why they came, since when, what they have tried", "1"],
                ["Findings", "Range, strength, sensation, pain, tests done", "1"],
                ["Function", "What they can and can't do at home, at work, in sport", "1"],
                ["Impression, goals, plan", "Your reasoning, what you agreed, sessions and frequency", "1"],
                ["Changes and results", "What made you adjust, and results against the goals", "2"],
                ["Advice and next steps", "What you told them, home exercises, referral, discharge", "2"],
              ],
            },
          },
          {
            heading: "What do UK bodies expect in a physio record?",
            paragraphs: ["We read the public guidance of the Chartered Society of Physiotherapy (CSP) and the Health and Care Professions Council (HCPC) on 22 December 2026."],
            bullets: [
              "No fixed layout. SOAP notes are a common choice, not a requirement.",
              "The CSP wants another reader to be able to follow what was discussed, examined, done and why.",
              "On paper: legible, permanent ink, numbered pages, the consultation date, and a signature with the name printed at the end.",
              "Timing: the HCPC says promptly. The CSP's standard is straight after the contact or before the end of that working day.",
            ],
          },
          {
            heading: "What if you work outside the UK?",
            paragraphs: ["Check your own regulator first. In France, the official fee schedule lists what an assessment must contain, and the French version of this page has a form built on that list. In the US, your state board and the patient's insurer set the requirements, and this form was not made for insurance claims."],
          },
          {
            heading: "What the form won't tell you",
            paragraphs: [
              "An assessment is a snapshot. Between two of them, you want to know whether the patient did their exercises, and whether it hurt. EasyPhysio answers those two questions, [free for the physio](/guides/logiciel-exercices-kine-gratuit). It does not replace your records: the app has no assessment module.",
              "A completed form is health data. Store it like the rest of the record, and don't send a photo of it through an ordinary messaging app.",
            ],
          },
        ],
        faq: [
          { q: "Is this a SOAP note template?", a: "The content is close: history is the subjective part, findings and function the objective part, then your impression and plan. The headings are just written out in plain words." },
          { q: "Can I use the form for a knee, shoulder or neuro assessment?", a: "Yes, as a common frame. It does not suggest any tests: add the ones you use under \"Findings\". In the Word version you can type them in once and reuse the form." },
          { q: "Can I print it on US Letter paper?", a: "Yes, there is a separate US Letter PDF under the main download button. The Word version is A4: change the paper size under Layout." },
        ],
        sources: [
          { label: "Chartered Society of Physiotherapy: record-keeping guidance (read 22/12/2026)", url: "https://www.csp.org.uk/professional-clinical/professional-guidance/record-keeping-guidance" },
          { label: "HCPC: our expectations for your record keeping (read 22/12/2026)", url: "https://www.hcpc-uk.org/standards/meeting-our-standards/record-keeping/our-expectations-for-your-record-keeping/" },
        ],
      },
    },
  },
  // Comparatif (2026-11-25) : les pages « comparatif / alternative » sont celles
  // qui amènent le plus d'inscriptions pour un logiciel. Règles : prix relevés
  // sur les pages officielles des éditeurs, avec la date ; on dit que la page
  // est publiée par EasyPhysio ; aucun jugement sur les concurrents. À revoir
  // quand un prix change (relever de nouveau, changer la date partout).
  {
    slug: "comparatif-logiciel-exercices-kine",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Meilleur logiciel d'exercices kiné ? 12 logiciels comparés en 2026",
        seoTitle: "Meilleur logiciel d'exercices kiné : 12 prix en 2026",
        summary: "Comptez souvent entre 19 et 50 € par mois, payés par le kiné. Weasyo et EasyPhysio sont gratuits pour lui ; FullPhysio et Kinedo ont une version gratuite limitée à 3 patients. Pour une très grande bibliothèque, regardez Physitrack (plus de 18 000 exercices) ; pour le télésoin, KineHub ou Axomove.",
        faq: [
          { q: "Ce comparatif est-il neutre ?", a: "Il est publié par EasyPhysio, qui figure dans le tableau : nous le disons clairement. Pour rester vérifiable, chaque prix vient de la page officielle de l'éditeur, avec la date de lecture, et nous ne classons pas les logiciels entre eux." },
          { q: "Quel est le meilleur logiciel d'exercices pour kiné ?", a: "Il n'y en a pas un pour tous. Pour ne rien payer : Weasyo ou EasyPhysio. Pour une très grande bibliothèque : Physitrack, qui annonce plus de 18 000 exercices. Pour le télésoin : KineHub (35 € par mois), Axomove (60 €) ou Andrew Coach (59,90 €). EasyPhysio est notre logiciel : vérifiez par vous-même avec la démo." },
          { q: "Quelle différence avec un logiciel de cabinet comme Vega ?", a: "Le logiciel de cabinet sert à facturer et télétransmettre ; le logiciel d'exercices sert à envoyer le programme à domicile et suivre le patient. Les deux se complètent. Voir [les applications utiles, tâche par tâche](/guides/application-kine)." },
          { q: "Le FAMI rembourse-t-il un logiciel d'exercices ?", a: "Pas directement : c'est une aide forfaitaire versée si le kiné remplit des indicateurs. Voir [le forfait FAMI](/guides/forfait-fami-kine)." },
        ],
        description:
          "Meilleur logiciel d'exercices pour kiné en 2026 ? Prix de 12 logiciels (Andrew, Axomove, FullPhysio, Weasyo, KineHub, Physitrack…) relevés sur leurs sites, sources datées. Qui paie, et combien.",
        seoDescription:
          "Prix 2026 de 12 logiciels d'exercices pour kiné, relevés sur le site de chaque éditeur et datés. Lequel choisir selon votre budget, vos patients et vos vidéos.",
        sections: [
          {
            heading: "Lequel choisir selon votre besoin ?",
            paragraphs: [
              "Partez de votre besoin principal, puis essayez deux logiciels avec un vrai programme. Ces réponses viennent de ce que chaque éditeur écrit sur son site.",
              "Hors de France, les prix et les règles changent : voir nos pages pour la [Belgique](/logiciel-exercices-kine/belgique) et la [Suisse](/logiciel-exercices-kine/suisse)."
            ],
            table: {
              columns: [
                "Votre besoin",
                "À regarder",
                "Pourquoi"
              ],
              rows: [
                [
                  "Ne rien payer",
                  "Weasyo, EasyPhysio",
                  "Gratuits pour le kiné, le patient peut payer"
                ],
                [
                  "Essayer avec 2 ou 3 patients",
                  "FullPhysio, Kinedo",
                  "Version gratuite jusqu'à 3 patients"
                ],
                [
                  "Un abonnement sous 25 € par mois",
                  "KineHub, MonAssistantKiné, Physiom",
                  "19 € ou 24,90 € par mois"
                ],
                [
                  "Une très grande bibliothèque",
                  "Physitrack",
                  "Plus de 18 000 exercices annoncés"
                ],
                [
                  "Le télésoin en plus",
                  "KineHub, Axomove, Andrew Coach",
                  "35 €, 60 € et 59,90 € par mois, télésoin compris"
                ],
                [
                  "Suivre séances et douleur sans abonnement",
                  "EasyPhysio (nous)",
                  "Gratuit pour le kiné. Bibliothèque plus courte, pas de télésoin : voir [ce que l'appli fait et ne fait pas](/fonctionnalites)"
                ]
              ]
            }
          },
          {
            heading: "Combien coûte chaque logiciel en décembre 2026 ?",
            paragraphs: [
              "Par ordre alphabétique, EasyPhysio en dernier parce que c'est nous. Chaque prix a été relu le 24 décembre 2026 sur la page officielle de l'éditeur, en lien plus bas. C'est le prix sans engagement annuel, sauf mention.",
            ],
            table: {
              columns: ["Logiciel", "Prix pour le kiné", "Essai et conditions"],
              rows: [
                ["Andrew", "Andrew Lite 39,90 € par mois (34,90 € en paiement annuel) ; Andrew Coach 59,90 € (49,90 € en paiement annuel)", "15 jours d'essai, carte bancaire requise. Andrew Lite : patients illimités"],
                ["Axomove", "Pack Exercices 30 € TTC par mois (300 € par an) ; pack Télésoin 60 € par mois", "15 jours d'essai. Patients illimités"],
                ["FullPhysio", "25 € TTC par mois, ou 249 € par an", "Version gratuite limitée à 3 patients. Abonnement : patients illimités"],
                ["Hexfit", "Offre Solo pour thérapeutes, 50 € par mois", "14 jours d'essai sans carte bancaire. Jusqu'à 50 patients actifs"],
                ["KineHub", "Hub Free gratuit ; Hub Essentiel, avec la prescription d'exercices, 19 € par mois (199 € par an)", "14 jours d'essai. Hub Distance, avec le télésoin : 35 € par mois"],
                ["Kinedo", "Pro 49 € par mois", "Version gratuite jusqu'à 3 patients. 14 jours d'essai de la version Pro, sans carte bancaire"],
                ["MonAssistantKiné", "19 € par mois ou 199 € par an, offre réservée aux 100 premiers inscrits", "14 jours d'essai, carte bancaire requise"],
                ["Physiom", "24,90 € par mois, soit 298,80 € par an", "15 jours d'essai sans carte bancaire. Patients illimités, application patient comprise"],
                ["Physitrack", "22,95 € HT par praticien et par mois (moins de 20 praticiens), 10 % de moins en paiement annuel", "2 semaines d'essai. Application patient gratuite"],
                ["SimpleSet", "14,24 $ US par praticien et par mois (1 à 15 praticiens), 10 % de moins en paiement annuel", "14 jours d'essai, carte bancaire requise. Éditeur canadien, site en français"],
                ["Weasyo", "Gratuit pour les professionnels de santé, selon sa page pro", "Abonnements Premium proposés aux patients, prix non affiché sur la page lue"],
                ["EasyPhysio", "0 €, sans abonnement", "Patients illimités, [démo](/demo) sans inscription. Ce que paie le patient est détaillé sous le tableau"],
              ],
            },
          },
          {
            heading: "Quelle taille de bibliothèque ?",
            paragraphs: [
              "Les éditeurs ne comptent pas tous de la même façon : une grande banque n'aide que si vous retrouvez vite l'exercice voulu. Cherchez vos dix exercices les plus prescrits pendant l'essai. Le tableau ne reprend que les chiffres trouvés sur les sites des éditeurs."
            ],
            table: {
              columns: [
                "Logiciel",
                "Exercices annoncés"
              ],
              rows: [
                [
                  "Physitrack",
                  "Plus de 18 000"
                ],
                [
                  "Hexfit",
                  "Plus de 4 000 en vidéo dans l'offre thérapeute. Sa page d'accueil parle de 13 000 pour l'ensemble de sa banque"
                ],
                [
                  "Axomove",
                  "Plus de 1 800 en vidéo"
                ],
                [
                  "KineHub",
                  "Plus de 1 000, et vous ajoutez les vôtres en vidéo"
                ],
                [
                  "Physiom",
                  "500 vidéos dans l'application patient"
                ],
                [
                  "Kinedo",
                  "13 exercices fournis, vous créez les autres"
                ],
                [
                  "EasyPhysio (nous)",
                  "Une bibliothèque plus courte, et vous ajoutez vos propres exercices"
                ]
              ]
            }
          },
          {
            heading: "Qui paie : le kiné ou le patient ?",
            paragraphs: [
              "Le kiné, dans la plupart des cas : souvent entre 19 et 50 € par mois. Weasyo et EasyPhysio sont gratuits pour lui.",
              "Avec EasyPhysio, le patient qui souscrit paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et le programme de son kiné, au prix fixé par celui-ci ({kine} € par mois par défaut). Ce second montant va au kiné, sans commission.",
            ],
          },
          {
            heading: "Cinq questions à poser avant de choisir",
            paragraphs: [],
            bullets: [
              "Combien vais-je payer par mois avec mon nombre de patients ?",
              "Les données sont-elles chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds) ? En France, c'est obligatoire.",
              "Les exercices sont-ils montrés en vidéo, avec des consignes en français ?",
              "Est-ce que je vois les séances faites et la douleur entre deux rendez-vous ?",
              "Puis-je modifier le programme d'un patient à distance ?",
            ],
          },
          {
            heading: "Comment ce comparatif est fait",
            paragraphs: [
              "Nous avons retenu les logiciels qui servent à envoyer des exercices au patient et dont le prix est public. Nous avons lu leurs pages officielles, au tarif d'un kiné seul. Nous n'avons pas testé chaque logiciel avec des patients : profitez des essais gratuits pour cela.",
              "Wibbi (ex-Physiotec) n'est pas dans le tableau, car son prix n'est pas affiché. Une erreur ou un prix qui a changé ? Écrivez à contact@easyphysio.fr, nous corrigeons."
            ]
          },
          {
            heading: "« Remboursé par le FAMI » : à lire de près",
            paragraphs: [
              "Le FAMI est une aide annuelle de l'Assurance Maladie, versée si le kiné remplit des indicateurs. Elle peut compenser une partie du coût ; elle ne rembourse pas une facture de logiciel. Montants et conditions : [le forfait FAMI du kiné](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Et Vega, Topaze, Kinépratik ou Doctolib Kiné ?",
            paragraphs: [
              "Ils font un autre travail : facturation SESAM-Vitale, agenda, dossier du patient. Un logiciel d'exercices s'ajoute à eux. Leurs prix sont ici : [logiciels de facturation kiné, prix 2026](/guides/logiciel-facturation-kine-prix).",
              "EasyPhysio ne télétransmet pas. Il édite seulement la note d'honoraires du suivi « hors nomenclature » que le patient paie au kiné.",
            ],
          },
          {
            heading: "Vous utilisez déjà un autre logiciel ?",
            paragraphs: [
              "Voir ce qui change avec [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (ex-Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset), [HEP2go](/guides/alternative-hep2go) ou [Rehab My Patient](/guides/alternative-rehab-my-patient). Les prix peuvent changer : vérifiez-les chez l'éditeur.",
            ],
          },
        ],
        sources: [
          { label: "Andrew : tarifs (page officielle, consultée le 24/12/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "Axomove : offre kinésithérapeute (page officielle, consultée le 24/12/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "FullPhysio : tarifs (page officielle, consultée le 24/12/2026)", url: "https://fullphysio.com/fr/tarification" },
          { label: "Kinedo : tarifs (page officielle, consultée le 24/12/2026)", url: "https://kinedo.app/pricing" },
          { label: "MonAssistantKiné : tarifs (page officielle, consultée le 24/12/2026)", url: "https://www.monassistantkine.fr/tarifs" },
          { label: "SimpleSet : tarifs (page officielle, consultée le 24/12/2026)", url: "https://www.simpleset.net/fr/pricing" },
          { label: "Hexfit : bibliothèque d'exercices (page officielle, consultée le 24/12/2026)", url: "https://hexfit.com/fr/" },
          { label: "Hexfit : tarifs (page officielle, consultée le 24/12/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
          { label: "KineHub : tarifs (page officielle, consultée le 24/12/2026)", url: "https://www.kinehub.fr/pricing" },
          { label: "Physiom : tarifs (page officielle, consultée le 24/12/2026)", url: "https://physiom.tech/#tarifs" },
          { label: "Physitrack : tarifs (page officielle, consultée le 24/12/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
          { label: "Physitrack : sécurité et hébergement (page officielle, mise à jour en février 2026, consultée le 15/12/2026)", url: "https://www.physitrack.com/security" },
          { label: "Weasyo : espace professionnel (page officielle, consultée le 24/12/2026)", url: "https://weasyo.com/pro/" },
        ],
      },
      en: {
        title: "Best HEP software for physical therapists in 2026: 10 tools compared",
        seoTitle: "Best HEP software for physios in 2026: 10 tools and prices",
        summary: "Most home exercise programme (HEP) software costs the therapist roughly £10 to £20 a month. Rehab My Patient (£11.42) and Rehab Guru (£12) are among the cheapest paid tools for one practitioner. HEP2go is free for printed handouts ($7 a month to send them). EasyPhysio, ours, is free for the therapist. MedBridge suits US practices that also want continuing education.",
        faq: [
          {
            q: "Is this comparison neutral?",
            a: "It is published by EasyPhysio, which is in the table: we say so plainly. Every price comes from the vendor's own page, with the date it was read, and the tools are listed alphabetically, ours last."
          },
          {
            q: "What is the best HEP software for physical therapists?",
            a: "There isn't one for everyone. To pay nothing: HEP2go for printed handouts, EasyPhysio to follow patients on their phone. For one practitioner in the UK: Rehab My Patient or Rehab Guru. For a US practice that needs continuing education or remote monitoring billing: MedBridge. For a very large library: Wibbi (more than 20,000 exercise videos listed) or Physitrack (more than 18,000)."
          },
          {
            q: "Is there free home exercise software for physiotherapists?",
            a: "Yes. EasyPhysio is free for the therapist, with unlimited patients; the patient pays for access after a free period. [HEP2go](/guides/alternative-hep2go) is free to build and print programs. SimpleSet is free for students. See [what the free version includes](/guides/logiciel-exercices-kine-gratuit)."
          },
          {
            q: "Is EasyPhysio HIPAA compliant?",
            a: "We make no HIPAA compliance claim. Data is stored in France under the GDPR, with a host certified for health data. We don't offer a business associate agreement (BAA), so it isn't suitable for US clinics that HIPAA covers: see [HEP software in the US](/home-exercise-software/us)."
          }
        ],
        description: "Ten home exercise programme (HEP) tools for physiotherapists and physical therapists compared: HEP2go, MedBridge, Physitrack, Rehab My Patient, Rehab Guru, SimpleSet and more. Prices read on each vendor's site, with dates.",
        seoDescription: "HEP2go, MedBridge, Physitrack, Rehab My Patient, Rehab Guru and more: 2026 prices from each vendor's site, free trials, and which tool suits which practice.",
        sections: [
          {
            heading: "Which one fits your practice?",
            paragraphs: [
              "Start from your main need, then try two tools with a real programme. These answers come from what each vendor states on its own site.",
              "Prices and rules differ by country: see our pages for the [UK](/home-exercise-software/uk), [Ireland](/home-exercise-software/ireland), [Malta](/home-exercise-software/malta) and [Cyprus](/home-exercise-software/cyprus)."
            ],
            table: {
              columns: [
                "What you need",
                "Look at",
                "Why"
              ],
              rows: [
                [
                  "Printed handouts, at no cost",
                  "HEP2go",
                  "Free to build and print"
                ],
                [
                  "To follow patients without a subscription",
                  "EasyPhysio (ours)",
                  "Free for the therapist, the patient pays. Shorter library and no video calls: see [what it does and doesn't do](/fonctionnalites)"
                ],
                [
                  "A low price for one practitioner",
                  "Rehab My Patient, Rehab Guru, SimpleSet",
                  "£11.42, £12 and US$14.24 a month"
                ],
                [
                  "A US practice, with continuing education",
                  "MedBridge",
                  "Courses and remote therapeutic monitoring in the same platform"
                ],
                [
                  "To film your own exercises",
                  "Phydeo",
                  "Built around the videos you record"
                ],
                [
                  "A very large library",
                  "Wibbi, Physitrack",
                  "More than 20,000 and 18,000 exercises listed"
                ],
                [
                  "Video consultations as well",
                  "Physitrack",
                  "Telehealth Pro, a paid add-on"
                ]
              ]
            }
          },
          {
            heading: "What does each tool cost in 2026?",
            paragraphs: [
              "For one practitioner, in alphabetical order, with EasyPhysio last because it is ours. Prices were read on the vendors' own pages between 22 and 24 December 2026 and are shown in each vendor's currency. For local rules and prices: [UK](/home-exercise-software/uk), [Ireland](/home-exercise-software/ireland), [US](/home-exercise-software/us), [Australia](/home-exercise-software/australia), [Canada](/home-exercise-software/canada), [New Zealand](/home-exercise-software/new-zealand), [Singapore](/home-exercise-software/singapore)."
            ],
            table: {
              columns: [
                "Software",
                "Price for the therapist",
                "Trial and conditions"
              ],
              rows: [
                [
                  "HEP2go",
                  "Free, or Pro at $7 a month ($70 a year)",
                  "Free version: print only, 2 saved routines. Email, text and QR code need Pro"
                ],
                [
                  "Hexfit",
                  "€50 a month (Solo plan for therapists, European price)",
                  "14-day trial, no card. Up to 50 active patients"
                ],
                [
                  "MedBridge",
                  "From $169 per seat a year (Care Essentials, 2+ seats); one seat: Premium, listed at $455 a year and shown at $389",
                  "100 programmes per seat a year on Care Essentials, then $1.50 each; unlimited on Care Elite ($209)"
                ],
                [
                  "Phydeo",
                  "CA$19 a month, or CA$190 a year",
                  "30-day trial, no card. Unlimited patients. You film the exercises yourself"
                ],
                [
                  "Physitrack",
                  "$23.99 a month in the US, £19.49 in the UK, €22.95 in the euro area, before tax. 10% less when paid yearly",
                  "2-week trial. Free patient app"
                ],
                [
                  "Rehab Guru",
                  "£12 a month excl. VAT for exercise prescription",
                  "Free trial, no card. Unlimited clients. Notes and bookings cost extra"
                ],
                [
                  "Rehab My Patient",
                  "£11.42 a month, or £123.34 a year",
                  "14-day trial, no card. 5,500+ exercises and advice sheets"
                ],
                [
                  "SimpleSet",
                  "US$14.24 a month (1 to 15 clinicians), 10% less when paid yearly",
                  "14-day trial, card required. Free for students"
                ],
                [
                  "Wibbi (formerly Physiotec)",
                  "Not shown: demo or quote",
                  "30-day trial"
                ],
                [
                  "EasyPhysio",
                  "€0, no subscription",
                  "Unlimited patients, [demo](/demo) with no sign-up. The patient pays for access: see [pricing](/tarifs)"
                ]
              ]
            }
          },
          {
            heading: "How big is each exercise library?",
            paragraphs: [
              "Vendors don't all count the same way, and a big library only helps if you can find the exercise you want. Search for your ten most prescribed exercises during the trial. The table only lists figures found on the vendors' own sites."
            ],
            table: {
              columns: [
                "Software",
                "Exercises listed"
              ],
              rows: [
                [
                  "Wibbi",
                  "More than 20,000 videos"
                ],
                [
                  "Physitrack",
                  "More than 18,000"
                ],
                [
                  "MedBridge",
                  "More than 8,000"
                ],
                [
                  "Rehab My Patient",
                  "More than 5,500, with advice sheets"
                ],
                [
                  "Hexfit",
                  "More than 4,000 on video in the therapist plan. Its home page gives 13,000 for the whole library"
                ],
                [
                  "EasyPhysio (ours)",
                  "A shorter library, and you add your own exercises"
                ]
              ]
            }
          },
          {
            heading: "Who pays: the therapist or the patient?",
            paragraphs: [
              "With most tools, the therapist pays a subscription whether two patients use it or forty.",
              "EasyPhysio works the other way round. The therapist pays nothing. A patient who subscribes pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and their physio's programme, at the price the physio sets (€{kine} a month by default). That second amount goes to the physio, with no commission."
            ]
          },
          {
            heading: "What should you check before choosing?",
            paragraphs: [],
            bullets: [
              "What will I pay each month with my real number of patients?",
              "Does the data hosting meet the rules where I practise: HIPAA in the US, UK GDPR, [HDS in France](/guides/appli-kine-hebergement-hds)?",
              "Are the exercises on video, with instructions my patients can read?",
              "Can I see sessions done and pain between two appointments?",
              "Can I change a patient's programme remotely?"
            ]
          },
          {
            heading: "How was this comparison made?",
            paragraphs: [
              "We kept tools whose main job is sending home exercises to patients. We read their official pages, at the price for one practitioner where there is one. We have not tested every tool with patients: use the free trials for that.",
              "Spotted a mistake or a price that has changed? Write to contact@easyphysio.fr and we will correct it."
            ]
          },
          {
            heading: "Practising in France?",
            paragraphs: [
              "These tools are made for the French market. The French health insurance allowance called FAMI can offset part of a software cost, but it does not refund an invoice: see [the FAMI allowance](/guides/forfait-fami-kine)."
            ],
            table: {
              columns: [
                "Software",
                "Price for the physio",
                "Trial and conditions"
              ],
              rows: [
                [
                  "Andrew",
                  "Andrew Lite €39.90 a month (€34.90 paid yearly); Andrew Coach €59.90 (€49.90 paid yearly)",
                  "15-day trial, card required"
                ],
                [
                  "Axomove",
                  "Exercises pack €30 a month incl. VAT",
                  "15-day trial. Unlimited patients"
                ],
                [
                  "FullPhysio",
                  "€25 a month incl. VAT, or €249 a year",
                  "Free version limited to 3 patients"
                ],
                [
                  "Kinedo",
                  "Pro €49 a month",
                  "Free version up to 3 patients. 14-day Pro trial, no card"
                ],
                [
                  "KineHub",
                  "Hub Essentiel €19 a month; Hub Distance, with video consultations, €35",
                  "14-day trial"
                ],
                [
                  "MonAssistantKiné",
                  "€19 a month, for the first 100 sign-ups",
                  "14-day trial, card required"
                ],
                [
                  "Physiom",
                  "€24.90 a month",
                  "15-day trial, no card. Unlimited patients"
                ],
                [
                  "Weasyo",
                  "Free for health professionals",
                  "Premium subscriptions offered to patients"
                ]
              ]
            }
          },
          {
            heading: "Already using another tool?",
            paragraphs: [
              "See what changes with [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (formerly Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset), [HEP2go](/guides/alternative-hep2go) or [Rehab My Patient](/guides/alternative-rehab-my-patient)."
            ]
          }
        ],
        sources: [
          {
            label: "HEP2go: plans and prices (official page, checked 22/12/2026)",
            url: "https://www.hep2go.com/register_options.php"
          },
          {
            label: "Hexfit: pricing (official page, checked 24/12/2026)",
            url: "https://hexfit.com/fr-fr/tarifs/"
          },
          {
            label: "Hexfit: exercise library (official page, checked 24/12/2026)",
            url: "https://hexfit.com/fr/"
          },
          {
            label: "MedBridge: pricing for practices (official page, checked 22/12/2026)",
            url: "https://www.medbridge.com/pricing/business"
          },
          {
            label: "MedBridge: pricing for one clinician (official page, checked 22/12/2026)",
            url: "https://www.medbridge.com/pricing"
          },
          {
            label: "Phydeo (official page, checked 22/12/2026)",
            url: "https://www.phydeo.com/"
          },
          {
            label: "Physitrack: pricing (official page, checked 24/12/2026)",
            url: "https://www.physitrack.com/pricing"
          },
          {
            label: "Rehab Guru: pricing (official page, checked 22/12/2026)",
            url: "https://www.rehabguru.com/pricing"
          },
          {
            label: "Rehab My Patient: pricing (official page, checked 22/12/2026)",
            url: "https://www.rehabmypatient.com/pricing"
          },
          {
            label: "SimpleSet: pricing (official page, checked 24/12/2026)",
            url: "https://www.simpleset.net/pricing"
          },
          {
            label: "Wibbi: pricing (official page, checked 22/12/2026)",
            url: "https://wibbi.com/fr/tarification/"
          },
          {
            label: "Andrew: pricing (official page, checked 24/12/2026)",
            url: "https://www.andrewapp.com/#tarifs"
          },
          {
            label: "Axomove: physiotherapist offer (official page, checked 24/12/2026)",
            url: "https://www.axomove.com/kinesitherapeute"
          },
          {
            label: "FullPhysio: pricing (official page, checked 24/12/2026)",
            url: "https://fullphysio.com/fr/tarification"
          },
          {
            label: "Kinedo: pricing (official page, checked 24/12/2026)",
            url: "https://kinedo.app/pricing"
          },
          {
            label: "KineHub: pricing (official page, checked 24/12/2026)",
            url: "https://www.kinehub.fr/pricing"
          },
          {
            label: "MonAssistantKiné: pricing (official page, checked 24/12/2026)",
            url: "https://www.monassistantkine.fr/tarifs"
          },
          {
            label: "Physiom: pricing (official page, checked 24/12/2026)",
            url: "https://physiom.tech/#tarifs"
          },
          {
            label: "Weasyo: professional page (official page, checked 24/12/2026)",
            url: "https://weasyo.com/pro/"
          }
        ]
      },
    },
  },
  {
    // Recherche « alternative à Physitrack » / « free Physitrack alternative »
    // (SEO, 2026-12-09) : les pages « alternative à… » sont celles que Google
    // et les assistants IA citent le plus pour un logiciel. Rester factuel et
    // honnête sur ce que Physitrack fait mieux ; prix relevés sur sa page.
    slug: "alternative-physitrack",
    audience: "kine",
    published: "2026-12-09",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Physitrack : prix 2026 et alternative gratuite pour les kinés",
        seoTitle:
          "Physitrack : prix 2026 et alternative gratuite pour kinés",
        summary:
          "Physitrack coûte 22,95 € HT par praticien et par mois pour ses programmes d'exercices, avec 10 % de moins en paiement annuel. EasyPhysio, que nous éditons, est gratuit pour le kiné car le patient paie l'accès, mais Physitrack reste préférable pour une grande bibliothèque ou la vidéoconsultation.",
        faq: [
          {
            q: "Physitrack est-il gratuit ?",
            a: "Non. L'outil de programmes d'exercices s'essaie 2 semaines, puis chaque praticien prend un abonnement.",
          },
          {
            q: "Physitrack coûte-t-il moins cher à plusieurs ?",
            a: "Pas sous 20 praticiens pour l'outil d'exercices : dix coûtent dix fois le prix d'un. Au-delà, le prix est sur demande.",
          },
          {
            q: "Le secrétariat doit-il avoir un accès payant ?",
            a: "Non. Physitrack indique que seuls les praticiens sont facturés ; accueil, administratif et responsables de cabinet sont gratuits.",
          },
          {
            q: "Existe-t-il une alternative gratuite à Physitrack ?",
            a: "HEP2go a une version gratuite pour les fiches à imprimer. EasyPhysio est gratuit pour le kiné ; ses patients paient après l'essai.",
          },
        ],
        description:
          "Ce que coûte Physitrack en France pour 1, 4 ou 10 praticiens, les alternatives moins chères, EasyPhysio gratuit pour le kiné, et quand garder Physitrack.",
        seoDescription:
          "Physitrack prix 2026 : 22,95 € HT par praticien et par mois, le calcul pour 1, 4 ou 10 kinés, les alternatives, dont une gratuite, et quand le garder.",
        sections: [
          {
            heading: "Combien coûte Physitrack en 2026 ?",
            paragraphs: [
              "Voici les prix mensuels pour un praticien, relevés le 26 décembre 2026 sur la page de prix de Physitrack et dans son calculateur. L'essai gratuit dure 2 semaines.",
              "La vidéoconsultation est une option à 11,99 € par praticien et par mois.",
            ],
            table: {
              columns: ["Pays", "Par praticien et par mois", "Taxes"],
              rows: [
                ["Zone euro", "22,95 €", "HT"],
                ["Royaume-Uni", "19,49 £", "TVA en plus"],
                ["États-Unis", "23,99 $ US", "Taxe dans l'État de New York seulement"],
                ["Canada", "29,99 $ CA", "Taxes en plus"],
                ["Australie", "30,99 $ AU", "Pas de GST facturée"],
                ["Nouvelle-Zélande", "32,99 $ NZ", "Taxes en plus"],
              ],
            },
          },
          {
            heading: "Le prix pour 1, 4 ou 10 kinés",
            paragraphs: [
              "En paiement annuel, le tarif passe de 22,95 € à 20,66 € par praticien et par mois. Le calculateur n'affiche aucune remise d'équipe sous 20 praticiens : la facture augmente en ligne droite.",
              "La dernière colonne vaut douze fois le montant mensuel avec remise, hors taxes. L'accueil et l'administratif ne sont pas facturés. À partir de 20 praticiens, Physitrack demande de le contacter.",
            ],
            table: {
              columns: ["Équipe", "Paiement mensuel, par mois", "Paiement annuel, par mois", "Paiement annuel, par an"],
              rows: [
                ["1 praticien", "22,95 €", "20,66 €", "247,92 €"],
                ["4 praticiens", "91,80 €", "82,64 €", "991,68 €"],
                ["10 praticiens", "229,50 €", "206,60 €", "2 479,20 €"],
              ],
            },
          },
          {
            heading: "Et les alternatives, en dollars américains ?",
            paragraphs: [
              "Prix annuels hors taxes, relevés sur la page de chaque éditeur le 26 décembre 2026, sans les remises de première année.",
              "Au Royaume-Uni, [Rehab My Patient](/guides/alternative-rehab-my-patient) affiche 123,34 £ par an pour un praticien, contre environ 210 £ pour Physitrack.",
            ],
            table: {
              columns: ["Outil", "1 praticien", "4 praticiens", "10 praticiens"],
              rows: [
                ["Physitrack", "259 $ US", "1 036 $ US", "2 591 $ US"],
                ["SimpleSet", "154 $ US", "615 $ US", "1 538 $ US"],
                ["Exercise Pro Live", "134 $ US", "356 $ US", "790 $ US"],
                ["EasyPhysio (le nôtre)", "0 €", "0 €", "0 €"],
              ],
            },
          },
          {
            heading: "Physitrack ou EasyPhysio : qui paie ?",
            paragraphs: [
              "Avec Physitrack, le praticien paie et l'application patient, PhysiApp, est comprise. Avec EasyPhysio, c'est l'inverse : le patient qui choisit le suivi paie l'accès, {low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai.",
              "Vous pouvez aussi facturer votre programme, {kine} € par mois par défaut, ou le mettre à zéro. L'argent arrive sur votre compte, sans commission pour nous. Si vos patients ne doivent rien payer, prenez un autre outil.",
              "Le patient suit la séance sur son téléphone, la valide et note sa douleur : vous pouvez [voir s'il fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices). Les données sont hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds). La page sécurité de Physitrack indique Francfort pour sa plateforme française et ne mentionne pas HDS.",
            ],
          },
          {
            heading: "Quelle alternative à Physitrack choisir ?",
            paragraphs: [
            ],
            bullets: [
              "Une facture d'équipe plus basse : Exercise Pro Live, 79 $ US par utilisateur et par an de 6 à 10 utilisateurs.",
              "Le logiciel de cabinet Jane : SimpleSet dit se synchroniser avec lui. Voir [les alternatives à SimpleSet](/guides/alternative-simpleset).",
              "Des prix en livres avec la télé-rééducation incluse : Rehab My Patient.",
              "Des fiches imprimées : HEP2go est gratuit à l'impression, 7 $ US par mois pour les envoyer par e-mail ou SMS. Voir [les alternatives à HEP2go](/guides/alternative-hep2go).",
              "Aucune facture de logiciel pour le kiné : EasyPhysio, si vos patients peuvent payer.",
            ],
          },
          {
            heading: "Quand garder Physitrack ?",
            paragraphs: [
            ],
            bullets: [
              "Vous utilisez une grande variété d'exercices. Physitrack annonce plus de 18 000 vidéos ; nous en avons une centaine de filmées, plus les vôtres.",
              "Vous faites des vidéoconsultations dans le même outil.",
              "Vos patients ont besoin d'une autre langue que le français, l'anglais, l'allemand, le néerlandais ou le japonais.",
              "Vous voulez l'agenda et le dossier patient chez le même éditeur, avec sa formule DPI.",
              "Vous facturez le télésuivi thérapeutique aux États-Unis (RTM), ce qu'EasyPhysio ne fait pas.",
            ],
          },
          {
            heading: "Combien coûte le DPI Physitrack ?",
            paragraphs: [
              "Le dossier patient (EMR) est une formule distincte et récente. En France, un praticien seul se voit proposer 20,99 € par mois au tarif fondateur, pour les cabinets inscrits avant le 1er janvier 2027 ; ce tarif vaut jusqu'au 31 décembre 2027, au lieu de 29,99 € en tarif normal. Après la date d'inscription limite, comptez sur le tarif normal et vérifiez la page de l'éditeur.",
            ],
          },
          {
            heading: "Changer de logiciel sans perdre un patient",
            paragraphs: [
              "Laissez les patients en cours où ils sont et commencez un nouveau patient sur l'autre outil. Après deux semaines, vérifiez qu'il l'a ouvert et que la préparation ne vous a pas pris plus de temps. Avant de résilier, demandez comment exporter vos exercices et vos dossiers.",
              "Notre [démo](/demo) montre les deux côtés avec des patients fictifs. Pour d'autres outils, voyez le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          {
            label: "Physitrack : page de prix et calculateur (consultés le 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
          {
            label: "Physitrack : sécurité, mise à jour de février 2026 (consultée le 26/12/2026)",
            url: "https://www.physitrack.com/security",
          },
          {
            label: "SimpleSet : tarifs (consultés le 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Exercise Pro Live : tarifs (consultés le 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "Rehab My Patient : tarifs (consultés le 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "HEP2go : formules et prix (consultés le 26/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
        ],
      },
      en: {
        title:
          "Physitrack pricing in 2026, and what the alternatives cost",
        seoTitle:
          "Physitrack pricing 2026 and what alternatives cost",
        seoDescription:
          "Physitrack pricing 2026: €22.95, £19.49 or $23.99 per practitioner a month, yearly totals for 1, 4 and 10, cheaper alternatives and when you should keep it.",
        summary:
          "Physitrack's exercise programme tool costs €22.95 a month per practitioner in the euro area, £19.49 in the UK and $23.99 in the US, before tax, with 10% off if you pay yearly. SimpleSet and Exercise Pro Live cost less per person, and EasyPhysio, which we make, is free for the physio because the patient pays for access.",
        description:
          "What Physitrack costs by country, what 1, 4 and 10 practitioners pay in a year, which alternatives cost less, and when to keep Physitrack.",
        faq: [
          {
            q: "Is Physitrack free?",
            a: "No. There is a 2-week trial of the exercise programme tool, then a subscription for each practitioner.",
          },
          {
            q: "Does Physitrack get cheaper with more practitioners?",
            a: "Not below 20 for the exercise tool: ten cost ten times one. Above that, the price is on request.",
          },
          {
            q: "Do receptionists need a paid seat?",
            a: "No. Physitrack says only practitioners are charged; reception, admin and practice managers are free.",
          },
          {
            q: "Is there a free alternative to Physitrack?",
            a: "HEP2go has a free version for printed handouts. EasyPhysio is free for the physio; its patients pay after the trial. It does not offer the business associate agreement that US practices covered by HIPAA need.",
          },
        ],
        sections: [
          {
            heading: "How much does Physitrack cost in your country?",
            paragraphs: [
              "These are monthly prices for one practitioner, taken from Physitrack's pricing page and its price calculator on 26 December 2026. The free trial lasts 2 weeks.",
              "Video consultations are an add-on at €11.99, £11.99 or $11.99 per practitioner per month.",
            ],
            table: {
              columns: ["Country", "Per practitioner, per month", "Tax note"],
              rows: [
                ["Euro area", "€22.95", "Tax extra"],
                ["United Kingdom", "£19.49", "VAT extra"],
                ["United States", "$23.99", "Sales tax in New York State only"],
                ["Canada", "CA$29.99", "Tax extra"],
                ["Australia", "A$30.99", "No GST charged"],
                ["New Zealand", "NZ$32.99", "Tax extra"],
              ],
            },
          },
          {
            heading: "What 1, 4 or 10 practitioners pay in the euro area",
            paragraphs: [
              "Paying yearly, the price per practitioner drops from €22.95 to €20.66 a month. The calculator shows no team discount below 20 practitioners, so the bill grows in a straight line.",
              "The yearly column is €20.66 times twelve, before tax. Reception and admin staff are not charged. From 20 practitioners, Physitrack asks you to get in touch.",
            ],
            table: {
              columns: ["Team", "Monthly billing, per month", "Yearly billing, per month", "Yearly billing, per year"],
              rows: [
                ["1 practitioner", "€22.95", "€20.66", "€247.92"],
                ["4 practitioners", "€91.80", "€82.64", "€991.68"],
                ["10 practitioners", "€229.50", "€206.60", "€2,479.20"],
              ],
            },
          },
          {
            heading: "What do the alternatives cost in US dollars?",
            paragraphs: [
              "Yearly price before tax, from each vendor's page on 26 December 2026. Introductory discounts are left out.",
              "In the UK, [Rehab My Patient](/guides/alternative-rehab-my-patient) lists £123.34 a year for one practitioner, against about £210 for Physitrack.",
            ],
            table: {
              columns: ["Tool", "1 practitioner", "4 practitioners", "10 practitioners"],
              rows: [
                ["Physitrack", "US$259", "US$1,036", "US$2,591"],
                ["SimpleSet", "US$154", "US$615", "US$1,538"],
                ["Exercise Pro Live", "US$134", "US$356", "US$790"],
                ["EasyPhysio (ours)", "€0", "€0", "€0"],
              ],
            },
          },
          {
            heading: "Physitrack or EasyPhysio: who pays?",
            paragraphs: [
              "With Physitrack the practitioner pays and the patient app, PhysiApp, comes with it. With EasyPhysio it is the other way round: a patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial.",
              "You can also charge for your programme, €{kine} a month by default, or set it to zero. It goes to your own account and we take no commission. If your patients must not pay anything, choose another tool.",
              "The patient follows the session on their phone, marks it done and rates their pain, so you can [see whether they do their exercises](/guides/savoir-si-patient-fait-ses-exercices). Data is hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds); Physitrack's security page lists Frankfurt for its French platform and does not mention HDS.",
            ],
          },
          {
            heading: "Which alternative fits you?",
            paragraphs: [
            ],
            bullets: [
              "A lower bill for a team: Exercise Pro Live, US$79 per user a year for 6 to 10 users.",
              "Practice software from Jane: SimpleSet says it syncs with it. See [SimpleSet alternatives](/guides/alternative-simpleset).",
              "Prices in pounds with telerehab included: Rehab My Patient.",
              "Printed handouts: HEP2go is free to print, US$7 a month to email or text them. See [HEP2go alternatives](/guides/alternative-hep2go).",
              "No software bill for the physio: EasyPhysio, if your patients can pay.",
            ],
          },
          {
            heading: "When should you keep Physitrack?",
            paragraphs: [
            ],
            bullets: [
              "You use a wide range of exercises. Physitrack announces 18,000+ videos; we have about 100 filmed ones, plus your own.",
              "You run video consultations from the same tool.",
              "Your patients need a language other than English, French, German, Dutch or Japanese.",
              "You want scheduling and charting from the same vendor, through its EMR plan.",
              "You bill remote therapeutic monitoring in the US, which EasyPhysio does not do.",
            ],
          },
          {
            heading: "What is the Physitrack EMR price?",
            paragraphs: [
              "The EMR is a separate, newer plan. In France and most of the euro area, a single practitioner is shown €20.99 a month as a founder rate for practices joining before 1 January 2027, held until 31 December 2027, against a standard €29.99. After the joining deadline, expect the standard price. Some euro countries have other EMR prices, so check yours.",
            ],
          },
          {
            heading: "How to switch without losing a patient",
            paragraphs: [
              "Leave current patients where they are and start one new patient on the other tool. After two weeks, check that they opened it and that building it took you no longer. Before cancelling, ask how to export your own exercises and patient records.",
              "Our [demo](/demo) shows both sides with fictional patients. For more tools, see the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          {
            label: "Physitrack: pricing page and price calculator (read 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
          {
            label: "Physitrack: trust and security, updated February 2026 (read 26/12/2026)",
            url: "https://www.physitrack.com/security",
          },
          {
            label: "SimpleSet: pricing (read 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Exercise Pro Live: pricing (read 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "Rehab My Patient: pricing (read 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "HEP2go: plans and prices (read 26/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
        ],
      },
    },
  },
  {
    // « MedBridge alternative » (SEO anglais, 2026-12-09) : MedBridge est le
    // logiciel d'exercices le plus connu des kinés américains. Prix relevés sur
    // sa page officielle le 21/12/2026 ; rester factuel et honnête.
    slug: "alternative-medbridge",
    audience: "kine",
    published: "2026-12-09",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Alternative gratuite à MedBridge pour les kinés",
        summary:
          "EasyPhysio, que nous éditons, est une alternative gratuite à MedBridge pour le kiné : le patient paie l'accès, pas vous. MedBridge coûte 169 $ par praticien et par an en première formule pour les cabinets. Il reste le meilleur choix si vous utilisez ses formations ou facturez le suivi à distance aux États-Unis.",
        faq: [
          {
            q: "MedBridge propose-t-il un essai gratuit ?",
            a: "Pas de la création de programmes. Sa page indique qu'on peut parcourir la bibliothèque et suivre le premier chapitre des cours, mais pas essayer le reste avant l'achat. Une offre Elite ajoute 15 épisodes de suivi à distance par poste, jusqu'au 31 décembre.",
          },
          {
            q: "Un kiné en France peut-il acheter MedBridge ?",
            a: "MedBridge dit pouvoir être utilisé partout. Sa page des tarifs de groupe n'accepte que les paiements d'organisations situées aux États-Unis, au Canada ou en Australie, et ses formations ne sont pas accréditées hors des États-Unis.",
          },
          {
            q: "Peut-on résilier MedBridge en cours d'année ?",
            a: "L'abonnement dure 12 mois et se paie en une fois. Les abonnements de groupe ne sont pas remboursés. Un poste peut être réattribué et retiré au renouvellement.",
          },
          {
            q: "Deux kinés peuvent-ils partager un même identifiant MedBridge ?",
            a: "Non. Chaque compte correspond à une seule personne : prévoyez un poste par praticien.",
          },
        ],
        description:
          "Alternative à MedBridge : coût annuel pour 1 et 5 kinés, quel outil choisir selon votre besoin et comment transférer vos patients sans perdre de programmes.",
        seoTitle:
          "Alternative à MedBridge : gratuite ou payante, les prix",
        seoDescription:
          "Alternative à MedBridge en 2026 : coût annuel pour 1 et 5 kinés, outil à choisir selon votre besoin et méthode pour transférer vos patients sans perte.",
        sections: [
          {
            heading: "Quelle alternative à MedBridge choisir ?",
            paragraphs: [
              "Partez de la raison qui vous fait chercher. Le prix, le papier, la vidéo et la facturation mènent à des outils différents.",
            ],
            table: {
              columns: ["Vous voulez", "Regardez", "La limite"],
              rows: [
                ["Des fiches papier presque sans frais", "HEP2go", "En anglais ; envoi par e-mail en version Pro"],
                ["Le suivi à distance (RTM) à petit prix", "Exercise Pro Live", "Tarifs en dollars"],
                ["Un outil affiché en livres sterling", "Rehab My Patient", "Formule cabinet à partir de deux praticiens"],
                ["La synchronisation avec Jane ou Cliniko", "[SimpleSet](/guides/alternative-simpleset)", "Carte bancaire demandée pour l'essai"],
                ["Une très grande bibliothèque", "[Physitrack](/guides/alternative-physitrack) ou [Wibbi](/guides/alternative-wibbi-physiotec)", "Wibbi n'affiche aucun prix"],
                ["Filmer vos exercices au téléphone", "Phydeo", "Repose sur vos propres vidéos"],
                ["Aucun abonnement pour le cabinet", "EasyPhysio (le nôtre)", "Le patient paie, bibliothèque courte"],
              ],
            },
          },
          {
            heading: "Combien coûtent MedBridge et les autres par an ?",
            paragraphs: [
              "Prix annuels hors taxes, lus sur la page de chaque éditeur le 26/12/2026. Les devises diffèrent : comparez avec prudence.",
              "Sur cinq ans, aux prix d'aujourd'hui, cinq postes Care Essentials coûtent 4 225 $ et cinq postes Care Elite 5 225 $. Exercise Pro Live revient à 2 225 $ pour la même équipe. Les tarifs changent : retenez l'ordre de grandeur.",
            ],
            table: {
              columns: ["Outil", "1 praticien", "5 praticiens"],
              rows: [
                ["MedBridge Care Essentials", "Non vendu à l'unité", "845 $"],
                ["MedBridge Care Elite", "Non vendu à l'unité", "1 045 $"],
                ["MedBridge Premium individuel", "389 $ (prix barré 455 $)", "Les cabinets achètent des postes"],
                ["Exercise Pro Live", "134 $", "445 $"],
                ["SimpleSet", "environ 154 $ US", "environ 769 $ US"],
                ["Phydeo", "190 $ CA", "950 $ CA"],
                ["Rehab My Patient", "123,34 £", "Formule cabinet dès 155,74 £"],
                ["HEP2go Pro", "70 $ US", "Tarif de groupe non publié"],
                ["EasyPhysio (le nôtre)", "0 €", "0 €"],
              ],
            },
          },
          {
            heading: "À partir de quand Care Elite devient-il moins cher ?",
            paragraphs: [
              "La formule Care Essentials à 169 $ inclut 100 programmes par praticien et par an, mis en commun dans le cabinet. Chaque programme supplémentaire coûte 1,50 $, facturé chaque mois. Care Elite coûte 209 $, sans limite de programmes.",
              "L'écart de 40 $ équivaut à environ 27 programmes en plus. Elite devient donc plus avantageux au-delà d'environ 127 programmes par praticien et par an.",
              "Comptez les nouveaux programmes, pas les patients. MedBridge en compte un quand vous ajoutez le premier exercice, document ou questionnaire. Les modifications suivantes sont gratuites et les programmes non utilisés ne sont pas reportés.",
              "Exemple : un cabinet de cinq praticiens.",
            ],
            table: {
              columns: ["Programmes par an", "Care Essentials", "Care Elite"],
              rows: [
                ["500 ou moins", "845 $", "1 045 $"],
                ["600", "995 $", "1 045 $"],
                ["800", "1 295 $", "1 045 $"],
              ],
            },
          },
          {
            heading: "MedBridge ou EasyPhysio ?",
            paragraphs: [
              "Le mode de paiement change tout. Avec MedBridge, le cabinet paie par poste. Avec EasyPhysio, le kiné ne paie rien. Le patient qui choisit le suivi paie l'accès à l'application, de {low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai. Le kiné peut aussi fixer le prix de son programme, {kine} € par mois par défaut ou rien, et nous ne prenons aucune commission.",
              "L'interface existe en français, anglais, allemand, néerlandais et japonais. Le service de connexion est aux États-Unis. Il n'y a pas de consultation vidéo. Voir ce qu'est un [hébergement HDS pour une application de kiné](/guides/appli-kine-hebergement-hds).",
            ],
            table: {
              columns: ["Critère", "MedBridge", "EasyPhysio"],
              rows: [
                ["Programmes", "100 par poste, illimités avec Elite", "Patients illimités"],
                ["Exercices", "Plus de 8 000 selon l'éditeur", "Environ 100 filmés, plus vos vidéos"],
                ["Côté patient", "Application iOS et Android, portail web", "Dans le navigateur du téléphone"],
                ["Formation continue", "Dans les formules groupées", "Non"],
                ["Facturation du suivi à distance aux États-Unis", "Avec Elite", "Non"],
                ["Données de santé", "Certification HITRUST, accord HIPAA", "Hébergement HDS en France"],
              ],
            },
          },
          {
            heading: "Comment quitter MedBridge sans perdre vos patients ?",
            paragraphs: [
              "Ne basculez pas tout le monde un lundi. Gardez les deux outils jusqu'à la fin des suivis en cours.",
              "Vous pouvez essayer la création d'une séance dans notre [démo](/demo), avec des patients fictifs et sans inscription. Un message à copier, donné à titre d'exemple :",
              "Exemple : « À partir de la semaine prochaine, vos exercices arriveront par un nouvel outil. Votre programme actuel reste le même jusqu'à notre prochaine séance. Je vous dirai d'abord s'il y a un coût pour vous. »",
            ],
            bullets: [
              "Téléchargez vos programmes et vos modèles avant la fin de l'abonnement. MedBridge indique qu'il ne transfère pas les comptes individuels vers des comptes de groupe : n'attendez pas un transfert automatique vers un autre éditeur.",
              "Notez la date de renouvellement. Les postes sont facturés pour 12 mois et ne se retirent qu'à ce moment.",
              "Recréez d'abord vos dix programmes les plus utilisés.",
              "Envoyez-en un au téléphone d'un collègue et chronométrez le tout.",
              "Ouvrez les nouveaux suivis dans le nouvel outil et terminez les autres dans l'ancien.",
            ],
          },
          {
            heading: "Quand garder MedBridge ?",
            paragraphs: [
              "Les autres prix figurent dans le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
              "Changer d'outil prend des heures. Restez si l'un de ces cas vous concerne :",
            ],
            bullets: [
              "vous utilisez ses formations ;",
              "votre équipe facture déjà le suivi à distance aux États-Unis ;",
              "votre responsable conformité exige sa certification et son accord signé ;",
              "vous comptez sur ses parcours de soins guidés ou ses liens avec un logiciel de dossiers.",
            ],
          },
        ],
        sources: [
          {
            label: "MedBridge : tarifs cabinets et questions fréquentes (lu le 26/12/2026)",
            url: "https://www.medbridge.com/pricing/business",
          },
          {
            label: "MedBridge : tarifs individuels (lu le 26/12/2026)",
            url: "https://www.medbridge.com/pricing",
          },
          {
            label: "Exercise Pro Live : tarifs (lu le 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "SimpleSet : tarifs (lu le 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Phydeo : présentation et prix (lu le 26/12/2026)",
            url: "https://phydeo.com/",
          },
          {
            label: "Rehab My Patient : tarifs (lu le 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "HEP2go : offres et prix (lu le 25/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
        ],
      },
      en: {
        title:
          "MedBridge alternatives in 2026: prices and who each one suits",
        seoTitle:
          "MedBridge alternatives in 2026: real prices compared",
        seoDescription:
          "MedBridge alternative prices for 2026: yearly cost for 1 and 5 clinicians, who should pick which tool, and how to move patients without losing programs.",
        summary:
          "The cheapest MedBridge alternatives are HEP2go (free to print, $70 a year for Pro) and Exercise Pro Live ($134 a year for one clinician). MedBridge is still the better buy if you use its courses or its care pathways. EasyPhysio, which we make, costs the physio nothing because patients pay for access, but it is not for US clinics that need a HIPAA business associate agreement.",
        faq: [
          {
            q: "Does MedBridge have a free trial?",
            a: "Not of the program builder. Its page says you can browse the library and take the first chapter of courses, but the other features cannot be tried before buying. Elite buyers get 15 free remote monitoring episodes per seat in an offer ending 31 December.",
          },
          {
            q: "Can I buy MedBridge outside the United States?",
            a: "It says it can be used anywhere. Its group pricing page only accepts payment from organizations in the US, Canada or Australia, and its courses are not accredited outside the US.",
          },
          {
            q: "Can I cancel MedBridge mid-year?",
            a: "Subscriptions run 12 months and are paid in full at sign-up. Group subscriptions are not refunded. Seats can be reassigned to another person, and removed at renewal.",
          },
          {
            q: "Which MedBridge alternative supports RTM?",
            a: "Exercise Pro Live says remote therapeutic monitoring is on every plan, and Physitrack says it supports it for US clinics. EasyPhysio cannot be used for RTM billing.",
          },
          {
            q: "Can two physios share one MedBridge login?",
            a: "No. Each account is for one user, so plan one seat per clinician.",
          },
        ],
        description:
          "MedBridge alternatives with the yearly cost for 1 and 5 clinicians, who should pick which, and how to move your patients without losing programs.",
        sections: [
          {
            heading: "Which MedBridge alternative fits your practice?",
            paragraphs: [
              "Start from the reason you want to leave. Price, printing, video and billing lead to different tools.",
            ],
            table: {
              columns: ["You want", "Look at", "The catch"],
              rows: [
                ["Paper handouts at almost no cost", "HEP2go", "Email, text and QR codes need Pro"],
                ["Remote monitoring (RTM) at a low price", "Exercise Pro Live", "No courses on its pricing page"],
                ["A UK tool priced in pounds", "Rehab My Patient", "Clinic plan needs two practitioners or more"],
                ["Sync with Jane or Cliniko", "[SimpleSet](/guides/alternative-simpleset)", "Credit card needed for the trial"],
                ["A very large library", "[Physitrack](/guides/alternative-physitrack) or [Wibbi](/guides/alternative-wibbi-physiotec)", "Wibbi shows no price"],
                ["To film exercises on your phone", "Phydeo", "Built around your own videos"],
                ["No software bill for the clinic", "EasyPhysio (ours)", "The patient pays, and the library is short"],
              ],
            },
          },
          {
            heading: "What do MedBridge and the alternatives cost a year?",
            paragraphs: [
              "We read these prices on each vendor's own page on 26 December 2026. They are yearly prices before tax. Currencies differ, so compare with care.",
              "Over five years at today's prices, five seats of Care Essentials cost $4,225 and Care Elite $5,225. Exercise Pro Live comes to $2,225 for the same five people. Vendors change prices, so treat this as an order of size.",
            ],
            table: {
              columns: ["Tool", "1 clinician", "5 clinicians"],
              rows: [
                ["MedBridge Care Essentials", "Not sold for one seat", "$845"],
                ["MedBridge Care Elite", "Not sold for one seat", "$1,045"],
                ["MedBridge individual Premium", "$389 (list $455)", "Practices buy seats"],
                ["Exercise Pro Live", "$134", "$445"],
                ["SimpleSet", "about US$154", "about US$769"],
                ["Phydeo", "CA$190", "CA$950"],
                ["Rehab My Patient", "£123.34", "Clinic plan from £155.74"],
                ["HEP2go Pro", "US$70", "Group rates not published"],
                ["EasyPhysio (ours)", "€0", "€0"],
              ],
            },
          },
          {
            heading: "When is Care Elite cheaper than Care Essentials?",
            paragraphs: [
              "The $169 Care Essentials plan includes 100 programs per seat a year, pooled across the practice. Each extra one costs $1.50, billed monthly. Care Elite costs $209 and has no program limit.",
              "The $40 gap buys about 27 extra programs. So Elite wins once you pass roughly 127 programs per clinician a year.",
              "Count new programs, not patients. MedBridge counts one when you add the first exercise, education sheet or outcome questionnaire. Later changes to it are free, and unused ones do not carry over.",
              "Example: a practice with five clinicians.",
            ],
            table: {
              columns: ["Programs a year", "Care Essentials", "Care Elite"],
              rows: [
                ["500 or fewer", "$845", "$1,045"],
                ["600", "$995", "$1,045"],
                ["800", "$1,295", "$1,045"],
              ],
            },
          },
          {
            heading: "MedBridge or EasyPhysio?",
            paragraphs: [
              "They are paid for differently. With MedBridge, the practice pays per seat. With EasyPhysio, the physio pays nothing. A patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial. The physio can also set a price for the program, €{kine} a month by default or nothing, and we take no commission.",
              "Our interface is in English, French, German, Dutch and Japanese. Health data is hosted in France on certified health hosting, and the sign-in service is in the US. There are no video visits. For US limits, see [exercise software for US therapists](/en/home-exercise-software/us).",
            ],
            table: {
              columns: ["Criterion", "MedBridge", "EasyPhysio"],
              rows: [
                ["Programs", "100 per seat, or unlimited on Elite", "Unlimited patients"],
                ["Exercises", "8,000+ according to the vendor", "About 100 filmed, plus your own videos"],
                ["Patient side", "iOS and Android app, web portal", "Works in the phone's browser"],
                ["Courses", "On bundled plans", "No"],
                ["RTM billing", "On Elite", "No"],
                ["US health data rules", "HITRUST, agreement included", "No business associate agreement"],
              ],
            },
          },
          {
            heading: "How to move your patients from MedBridge",
            paragraphs: [
              "Do not switch everyone on a Monday. Run both tools until current episodes end.",
              "You can try the building step in our [demo](/demo), with fictional patients and no sign-up. A message you could copy, shown as an example:",
              "Example: \"From next week your exercises will arrive through a new tool. Your current program stays the same until our next session. I will tell you first if the new one costs you anything.\"",
            ],
            bullets: [
              "Download your programs and templates before the subscription ends. MedBridge says individual accounts cannot be transferred into group accounts, so do not expect a move to another vendor to be automatic.",
              "Note your renewal date. Seats are billed for 12 months and can only be removed at renewal.",
              "Rebuild your ten most used programs first.",
              "Send one to a colleague's phone and time the whole job.",
              "Start new patients on the new tool and finish the others on the old one.",
            ],
          },
          {
            heading: "When should you stay with MedBridge?",
            paragraphs: [
              "For more prices, see the [full comparison of exercise software](/guides/comparatif-logiciel-exercices-kine).",
              "Moving costs hours, so stay if one of these is true:",
            ],
            bullets: [
              "you renew your licence with its courses;",
              "your team already bills RTM with its episodes;",
              "your compliance officer asks for its certification and signed agreement;",
              "you rely on its guided care pathways or its record system links.",
            ],
          },
        ],
        sources: [
          {
            label: "MedBridge: practice pricing and FAQ (read 26/12/2026)",
            url: "https://www.medbridge.com/pricing/business",
          },
          {
            label: "MedBridge: individual pricing (read 26/12/2026)",
            url: "https://www.medbridge.com/pricing",
          },
          {
            label: "Exercise Pro Live: pricing (read 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "SimpleSet: pricing (read 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Phydeo: home page and price (read 26/12/2026)",
            url: "https://phydeo.com/",
          },
          {
            label: "Rehab My Patient: pricing (read 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "HEP2go: plans and prices (read 25/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
        ],
      },
    },
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    "slug": "alternative-rehab-my-patient",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-26",
    "text": {
      "fr": {
        title:
          "Alternative gratuite à Rehab My Patient pour les kinés",
        summary:
          "EasyPhysio, que nous éditons, est une alternative à Rehab My Patient qui ne coûte rien au kiné, car le patient paie l'accès à l'application. Rehab My Patient affiche 11,42 £ par mois ou 123,34 £ par an pour un praticien, et reste le meilleur choix s'il vous faut une grande bibliothèque, la télé-rééducation ou des liens avec un logiciel de cabinet.",
        faq: [
          {
            q: "Rehab My Patient a-t-il une version gratuite ?",
            a: "Pas de façon durable. Il propose 14 jours avec le service complet, sans carte bancaire.",
          },
          {
            q: "EasyPhysio est-il gratuit pour un cabinet de plusieurs kinés ?",
            a: "Oui, chaque kiné ne paie rien et n'a pas de limite de patients. Les patients paient leur propre accès.",
          },
          {
            q: "Puis-je utiliser mes vidéos d'exercices dans EasyPhysio ?",
            a: "Oui, en MP4 ou MOV, à côté des exercices filmés de la bibliothèque.",
          },
          {
            q: "Des données hébergées à Londres sont-elles acceptables pour mes patients ?",
            a: "C'est une question de protection des données pour votre cabinet, et cette page n'est pas un conseil juridique. Demandez à l'éditeur son contrat de traitement et vérifiez les règles d'hébergement des données de santé.",
          },
        ],
        description:
          "Rehab My Patient coûte 11,42 £ par mois pour un praticien (123,34 £ par an). EasyPhysio est gratuit pour le kiné. Les différences, et quand rester.",
        seoTitle:
          "Alternative à Rehab My Patient, gratuite pour le kiné",
        seoDescription:
          "Alternative à Rehab My Patient : son prix de 11,42 £ par mois, ses fonctions et son hébergement, face à EasyPhysio, gratuit pour le kiné. Qui doit rester ?",
        sections: [
          {
            heading: "Combien coûte Rehab My Patient ?",
            paragraphs: [
              "Sa page de prix, lue le 26 décembre 2026, présente trois formules en livres sterling. Il y a un essai de 14 jours sans carte, mais pas de formule gratuite durable.",
              "Pour un praticien, douze mensualités font 137,04 £ : payer à l'année économise 13,70 £. Sur trois ans, cela donne 411,12 £ au mois ou 370,02 £ à l'année, aux prix actuels. « À partir de » signifie qu'une équipe plus grande paie davantage : demandez le prix pour votre nombre d'accès.",
            ],
            table: {
              columns: ["Formule", "Pour qui", "Par mois", "Par an"],
              rows: [
                ["Individual", "1 praticien, 1 cabinet", "11,42 £", "123,34 £"],
                ["Clinic", "2 praticiens ou plus, 1 cabinet", "À partir de 14,42 £", "À partir de 155,74 £"],
                ["Multi-Clinic", "4 praticiens ou plus, plusieurs cabinets", "À partir de 20,42 £", "À partir de 220,54 £"],
              ],
            },
          },
          {
            heading: "Rehab My Patient et EasyPhysio comparés",
            paragraphs: [
            ],
            table: {
              columns: ["Critère", "Rehab My Patient", "EasyPhysio (le nôtre)"],
              rows: [
                ["Le kiné paie", "11,42 £ par mois ou 123,34 £ par an, un praticien", "0 €, patients illimités"],
                ["Le patient paie le logiciel", "Rien d'indiqué sur la page de prix", "L'accès, plus le prix de votre programme si vous en fixez un"],
                ["Exercices", "Plus de 5 500 exercices et fiches, selon l'éditeur", "Une centaine d'exercices filmés, plus vos vidéos"],
                ["Envoi du programme", "E-mail, SMS, WhatsApp, PDF ou portail patient", "Le compte du patient, dans le navigateur"],
                ["Langues des patients", "Programmes traduits en 45 langues, selon l'éditeur", "Interface en français, anglais, allemand, néerlandais et japonais"],
                ["Télé-rééducation", "Incluse", "Pas d'appel vidéo"],
                ["Données", "À Londres, chez DigitalOcean", "En France, chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)"],
                ["Essai", "14 jours, sans carte", "[Démo](/demo) sans inscription, puis compte gratuit"],
              ],
            },
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec Rehab My Patient, le cabinet porte le coût, quel que soit le nombre de patients suivis ce mois-là.",
              "Avec EasyPhysio, vous ne payez rien. Le patient qui choisit le suivi paie l'accès à l'application, {low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai. Il paie aussi votre programme si vous le facturez ({kine} € par mois par défaut, modifiable) ; cet argent vous revient sans commission.",
              "Le coût passe donc au patient. Si vous préférez le prendre à votre charge pour que le suivi lui soit gratuit, un abonnement comme Rehab My Patient convient mieux.",
            ],
          },
          {
            heading: "Quand EasyPhysio convient mieux",
            paragraphs: [
            ],
            bullets: [
              "Vous ne voulez pas de facture de logiciel pendant un mois creux.",
              "Vous voulez voir d'un coup d'œil quels patients décrochent ou ont mal.",
              "Vos patients sont en France et vous voulez leurs données hébergées ici. L'identité de connexion est gérée par un service aux États-Unis.",
              "Vous voulez être [rémunéré pour le suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "Quand Rehab My Patient est le meilleur choix",
            paragraphs: [
            ],
            bullets: [
              "Vous prescrivez des mouvements peu courants et voulez une très grande bibliothèque. La nôtre est bien plus courte.",
              "Vous voulez la télé-rééducation dans le même outil.",
              "Vous travaillez avec Cliniko, Nookal, SIF.health, PhysioDiary ou MyOsteopath, auxquels il dit se connecter.",
              "Vous voulez des questionnaires de résultats, des notes cliniques avec schémas du corps, des modèles tout faits ou un générateur de programmes par IA.",
              "Vous remettez surtout des programmes imprimés.",
            ],
          },
          {
            heading: "Comment passer de Rehab My Patient à EasyPhysio",
            paragraphs: [
              "Gardez votre abonnement pendant le test. Choisissez un nouveau patient, composez son programme dans EasyPhysio et notez le temps que cela prend. Après deux semaines, regardez s'il l'a ouvert et si vous avez appris quelque chose d'utile sur son assiduité.",
              "Avant de résilier, listez ce qui n'existe que dans l'ancien compte : vos exercices, vos modèles et les dossiers que vous devez conserver. Demandez à l'éditeur comment les exporter. Sa FAQ indique qu'on résilie par e-mail à son équipe.",
              "Pour d'autres options, voyez [le prix de Physitrack et ses alternatives](/guides/alternative-physitrack) et le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          {
            label: "Rehab My Patient : tarifs (page officielle, consultée le 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "Rehab My Patient : fonctions (page d'accueil officielle, consultée le 26/12/2026)",
            url: "https://www.rehabmypatient.com/",
          },
          {
            label: "Rehab My Patient : RGPD et stockage des données (page officielle, consultée le 26/12/2026)",
            url: "https://www.rehabmypatient.com/gdpr",
          },
        ],
      },
      "en": {
        title:
          "A free Rehab My Patient alternative for physios",
        summary:
          "EasyPhysio, which we make, is an alternative to Rehab My Patient that costs the physio nothing, because the patient pays for app access. Rehab My Patient lists £11.42 a month or £123.34 a year for one practitioner, and is the better choice if you need a large library, telerehab or practice software links.",
        faq: [
          {
            q: "Does Rehab My Patient have a free version?",
            a: "Not a permanent one. It offers 14 days with the full service and no credit card.",
          },
          {
            q: "Is EasyPhysio really free for a clinic with several physios?",
            a: "Yes, each physio pays nothing and has no patient limit. Patients pay for their own access.",
          },
          {
            q: "Can I use my own exercise videos in EasyPhysio?",
            a: "Yes, in MP4 or MOV, next to the filmed exercises in the library.",
          },
          {
            q: "Is data stored in London acceptable for EU patients?",
            a: "That is a data protection question for your practice, and this page is not legal advice. Ask the vendor for its processing agreement, and in France check the health-data hosting rules.",
          },
        ],
        description:
          "Rehab My Patient costs £11.42 a month for one practitioner (£123.34 a year). EasyPhysio is free for the physio. What differs, and when to stay.",
        seoTitle:
          "Rehab My Patient alternative, free for physios: compared",
        seoDescription:
          "A Rehab My Patient alternative compared: its £11.42 monthly price, features and data hosting, against EasyPhysio, free for physios. See who should stay.",
        sections: [
          {
            heading: "How much does Rehab My Patient cost?",
            paragraphs: [
              "Its pricing page, read on 26 December 2026, shows three plans in pounds. There is a 14-day free trial with no card and no permanent free plan.",
              "For one practitioner, twelve monthly payments make £137.04, so paying the year saves £13.70. Over three years that is £411.12 monthly or £370.02 yearly, at today's prices. \"From\" means a larger team pays more: ask for your exact number of logins.",
            ],
            table: {
              columns: ["Plan", "Who it is for", "Per month", "Per year"],
              rows: [
                ["Individual", "1 practitioner, 1 clinic", "£11.42", "£123.34"],
                ["Clinic", "2 or more practitioners, 1 clinic", "From £14.42", "From £155.74"],
                ["Multi-Clinic", "4 or more practitioners, several clinics", "From £20.42", "From £220.54"],
              ],
            },
          },
          {
            heading: "Rehab My Patient and EasyPhysio compared",
            paragraphs: [
            ],
            table: {
              columns: ["Criterion", "Rehab My Patient", "EasyPhysio (ours)"],
              rows: [
                ["Physio pays", "£11.42 a month or £123.34 a year, one practitioner", "€0, unlimited patients"],
                ["Patient pays for the software", "Nothing shown on the pricing page", "App access, plus your programme fee if you set one"],
                ["Exercises", "5,500+ exercises and advice sheets, says the vendor", "About 100 filmed, plus your own videos"],
                ["Sending a plan", "Email, SMS, WhatsApp, PDF or patient portal", "The patient's account in the browser"],
                ["Patient languages", "Plans translated into 45, says the vendor", "Interface in English, French, German, Dutch and Japanese"],
                ["Telerehab", "Included", "No video calls"],
                ["Data", "London, on DigitalOcean", "France, with a [certified health-data host](/guides/appli-kine-hebergement-hds)"],
                ["Trying it", "14 days, no card", "[Demo](/demo) without sign-up, then a free account"],
              ],
            },
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With Rehab My Patient the practice carries the cost, however many patients you follow that month.",
              "With EasyPhysio you pay nothing. A patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial. They also pay your programme fee, €{kine} a month by default, which you set and which goes to you with no commission to us.",
              "That moves the cost to your patient. If you would rather absorb it yourself and keep follow-up free for them, a subscription such as Rehab My Patient fits better.",
            ],
          },
          {
            heading: "When EasyPhysio fits better",
            paragraphs: [
              "If you practise in the UK, read our page on [home exercise software for UK physios](/en/home-exercise-software/uk) and check that euro pricing suits your patients.",
            ],
            bullets: [
              "You do not want a software bill in a quiet month.",
              "You want to see at a glance which patients are behind or in pain.",
              "Your patients are in France and you want their data hosted there. Sign-in identity is handled by a service in the US.",
              "You want to be paid for follow-up between sessions.",
            ],
          },
          {
            heading: "When Rehab My Patient is the better choice",
            paragraphs: [
            ],
            bullets: [
              "You prescribe unusual movements and want a very large library. Ours is much shorter.",
              "You want telerehab in the same tool.",
              "You work with Cliniko, Nookal, SIF.health, PhysioDiary or MyOsteopath, which it says it connects to.",
              "You want outcome surveys, clinical notes with body charts, ready-made templates or an AI plan generator.",
              "You hand out printed plans as your main format.",
            ],
          },
          {
            heading: "How to switch from Rehab My Patient",
            paragraphs: [
              "Keep your subscription while you test. Pick one new patient, build their programme in EasyPhysio and note how long it takes you. After two weeks, check whether they opened it and whether you learned something useful about their adherence.",
              "Before cancelling, list what lives only in the old account: your own exercises, templates and patient records you are required to keep. Ask the vendor how to export them. Its FAQ says you cancel by emailing the team.",
              "For other options, see [Physitrack pricing and alternatives](/guides/alternative-physitrack) and the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          {
            label: "Rehab My Patient: pricing (official page, read 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
          {
            label: "Rehab My Patient: features (official home page, read 26/12/2026)",
            url: "https://www.rehabmypatient.com/",
          },
          {
            label: "Rehab My Patient: GDPR and data storage (official page, read 26/12/2026)",
            url: "https://www.rehabmypatient.com/gdpr",
          },
        ],
      }
    }
  },
  // Recherche « HEP2go alternative » (2026-12-22) : l'outil gratuit le plus cité par les assistants IA.
  // Offres lues sur la page officielle le 22/12/2026.
  {
    slug: "alternative-hep2go",
    audience: "kine",
    published: "2026-12-22",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Alternative à HEP2go en français : prix, version gratuite, différences",
        seoTitle:
          "Alternative à HEP2go en français : gratuit ou payant ?",
        summary:
          "EasyPhysio, que nous éditons, est une alternative à HEP2go en français, gratuite pour le kiné : la séance arrive en vidéo sur le téléphone du patient, qui paie l'accès après {trial} jours d'essai. HEP2go est en anglais. Sa version gratuite sert à imprimer, et l'envoi par e-mail ou SMS demande la version Pro, à 7 $ par mois ou 70 $ par an.",
        faq: [
          {
            q: "C'est quoi, HEP2go ?",
            a: "Un site américain qui sert à composer une fiche d'exercices à domicile. Le kiné choisit les exercices, puis imprime la fiche ou l'enregistre en PDF.",
          },
          {
            q: "HEP2go est-il gratuit ?",
            a: "En partie. La version gratuite donne accès aux exercices, à l'impression et à 2 modèles enregistrés. L'envoi par e-mail, SMS ou QR code est réservé à la version Pro.",
          },
          {
            q: "HEP2go existe-t-il en français ?",
            a: "Le site est en anglais. La version Pro peut traduire un programme dans 95 langues selon l'éditeur. Relisez les consignes avant de les donner.",
          },
          {
            q: "HEP2go montre-t-il si le patient a fait ses exercices ?",
            a: "Sa page d'offres, lue le 25 décembre 2026, n'en parle pas.",
          },
          {
            q: "HEP2go a-t-il une offre pour les cabinets ?",
            a: "Oui. Une offre de groupe permet à un administrateur de payer pour l'équipe et d'ajouter ou retirer des membres. La page n'indique pas les remises.",
          },
        ],
        description:
          "Ce que contient HEP2go gratuit, ce qu'ajoute la version Pro à 7 $ par mois, le coût des autres outils pour 1 et 5 kinés, et comment changer.",
        seoDescription:
          "Alternative à HEP2go en français : version gratuite et Pro, coût annuel pour 1 et 5 kinés, quel outil choisir selon le besoin et comment déplacer vos patients.",
        sections: [
          {
            heading: "Que contient la version gratuite de HEP2go ?",
            paragraphs: [
              "HEP2go est un site américain pour composer des fiches d'exercices. Voici ses deux offres individuelles, lues sur la page de l'éditeur le 25 décembre 2026. Il existe aussi des tarifs de groupe.",
            ],
            table: {
              columns: ["Fonction", "Gratuit", "Pro (7 $ par mois ou 70 $ par an)"],
              rows: [
                ["Accès aux exercices (« des milliers »)", "Oui", "Oui"],
                ["Créer ses propres exercices", "Oui", "Oui"],
                ["Imprimer ou enregistrer en PDF", "Oui", "Oui, avec un QR code"],
                ["Modèles enregistrés", "2", "Illimités"],
                ["Envoi par e-mail ou SMS", "Non", "Oui"],
                ["Affichage adapté au téléphone du patient", "Non", "Oui"],
                ["Logo du cabinet", "Non", "Oui"],
                ["Traduction automatique du programme", "Non", "Oui, 95 langues"],
              ],
            },
          },
          {
            heading: "Combien coûtent les alternatives pour 1 et 5 kinés ?",
            paragraphs: [
              "Prix annuels hors taxes, au tarif annuel quand il existe. HEP2go vient de sa page lue le 25/12/2026, les autres de leurs pages lues le 26/12/2026.",
              "Pour Physitrack, nous avons pris les 20,66 € par mois affichés en paiement annuel à un visiteur en France. Les prix changent : vérifiez avant de prévoir votre budget.",
            ],
            table: {
              columns: ["Outil", "1 kiné", "5 kinés", "5 kinés, 5 ans"],
              rows: [
                ["HEP2go Pro", "70 $ US", "Tarif de groupe non publié", "À demander"],
                ["MoveHealth (VALD)", "Annoncé gratuit", "Annoncé gratuit", "Gratuit aux conditions actuelles"],
                ["Exercise Pro Live", "134 $ US", "445 $ US", "2 225 $ US"],
                ["SimpleSet", "154 $ US", "769 $ US", "3 846 $ US"],
                ["Physitrack (prix en euros)", "environ 248 €", "environ 1 240 €", "environ 6 198 €"],
                ["EasyPhysio (le nôtre)", "0 €", "0 €", "0 €"],
              ],
            },
          },
          {
            heading: "Quelle alternative choisir ?",
            paragraphs: [
              "Nous éditons EasyPhysio : tenez-en compte en lisant sa ligne.",
            ],
            table: {
              columns: ["Votre besoin", "Choisir", "Pourquoi"],
              rows: [
                ["Du papier seulement", "Garder HEP2go", "La version gratuite imprime"],
                ["Gratuit avec application patient", "[MoveHealth](/guides/alternative-movehealth)", "Plus de 7 000 exercices annoncés"],
                ["Vidéo et suivi à distance aux États-Unis", "Exercise Pro Live", "RTM dans toutes les formules"],
                ["Mesures de résultats et logiciel de cabinet", "[SimpleSet](/guides/alternative-simpleset)", "Se connecte à Jane"],
                ["Une grande bibliothèque", "[Physitrack](/guides/alternative-physitrack)", "Vérifiez les langues"],
                ["Aucun abonnement, suivi payé au kiné", "EasyPhysio (le nôtre)", "Le patient paie l'accès"],
              ],
            },
          },
          {
            heading: "Quand une fiche ne suffit-elle plus ?",
            paragraphs: [
              "Souvent quand vous voyez le patient moins souvent. Une feuille ne vous dit pas qu'il s'est arrêté au troisième jour à cause de la douleur : vous l'apprenez deux semaines plus tard. Dans ce cas, cherchez un outil qui enregistre les séances.",
              "Avec EasyPhysio, le patient suit une séance filmée sur son téléphone, la coche comme faite et note sa douleur. Vous voyez les deux et pouvez changer le programme avant le prochain rendez-vous. Vous pouvez aussi échanger des messages. Il n'y a ni appel vidéo, ni facturation du suivi à distance aux États-Unis.",
            ],
          },
          {
            heading: "Combien coûte EasyPhysio, et qui paie ?",
            paragraphs: [
              "Vous ne payez rien. Le patient qui choisit le suivi paie l'accès à l'application, de {low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai. Vous pouvez aussi faire payer votre programme, {kine} € par mois par défaut, ou le mettre à zéro. Nous ne prenons aucune commission.",
              "La bibliothèque compte environ 100 exercices filmés, plus vos vidéos : vérifiez que les vôtres y sont dans la [démo](/demo), sans inscription. L'interface existe en français, anglais, allemand, néerlandais et japonais. En France, les données de santé doivent être chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds), ce qui est le cas d'EasyPhysio.",
            ],
          },
          {
            heading: "Comment transférer vos patients depuis HEP2go ?",
            paragraphs: [
              "HEP2go tourne autour des fiches : changer d'outil consiste surtout à recréer, pas à transférer des données.",
              "Un exemple de message à adapter :",
              "Exemple : « À notre prochain rendez-vous, je mettrai vos exercices sur votre téléphone. Gardez votre feuille d'ici là. Vous n'avez rien à préparer. »",
            ],
            bullets: [
              "Imprimez ou enregistrez vos modèles en PDF avant d'arrêter la version Pro, car la version gratuite n'en garde que 2.",
              "Listez vos exercices les plus utilisés et cherchez-les dans le nouvel outil.",
              "Recréez d'abord vos cinq programmes principaux.",
              "Laissez la fiche papier au patient jusqu'au prochain rendez-vous.",
              "Ouvrez ensuite le nouveau programme sur son téléphone avec lui.",
            ],
          },
          {
            heading: "Et pour rester au papier ?",
            paragraphs: [
              "Notre [fiche vierge à imprimer](/guides/fiche-exercices-kine-imprimer-pdf) est gratuite, sans inscription, et vous trouverez aussi des [fiches pour les patients](/fiches-patients). Le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) donne d'autres prix.",
            ],
          },
        ],
        sources: [
          {
            label: "HEP2go : offres et prix (lu le 25/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
          {
            label: "Exercise Pro Live : tarifs (lu le 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "SimpleSet : tarifs (lu le 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Physitrack : tarifs (lu le 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
          {
            label: "VALD : page MoveHealth (lue le 26/12/2026)",
            url: "https://valdperformance.com/products/movehealth",
          },
        ],
      },
      en: {
        title:
          "HEP2go alternatives in 2026: free and paid options compared",
        seoTitle:
          "HEP2go alternatives in 2026: free and paid for physios",
        seoDescription:
          "HEP2go alternative options for 2026: what free and Pro include, yearly cost for 1 and 5 therapists, who should pick which, and how to move your patients.",
        summary:
          "The best HEP2go alternative depends on what you miss. MoveHealth is advertised as free with patient apps, Exercise Pro Live ($134 a year) adds video and monitoring, and EasyPhysio, which we make, is free for the therapist while the patient pays. HEP2go is hard to beat on price: free for printed handouts, $7 a month or $70 a year to send by email or text.",
        description:
          "What HEP2go gives you for free, what Pro adds for $7 a month, what the alternatives cost in a year, and how to move your patients.",
        faq: [
          {
            q: "What is HEP2go?",
            a: "A US website for building home exercise programs (HEP stands for home exercise program). The therapist picks exercises, then prints the handout or saves it as a PDF.",
          },
          {
            q: "Is HEP2go free?",
            a: "Partly. The free version gives access to the exercises, printing and 2 saved routines. Sending by email, text or QR code is a Pro feature.",
          },
          {
            q: "Does HEP2go show whether patients did their exercises?",
            a: "Its plans page, read on 25 December 2026, does not mention it.",
          },
          {
            q: "Does HEP2go have a plan for clinics?",
            a: "Yes. Group plans let one administrator pay for staff and add or remove them. Discounts apply when several members upgrade, but the page does not give the rates.",
          },
          {
            q: "Is there a free HEP2go alternative with patient apps?",
            a: "MoveHealth, from VALD, is advertised as free for practitioners and has a patient app. Check its data terms before you invite patients.",
          },
        ],
        sections: [
          {
            heading: "What do you get with HEP2go for free?",
            paragraphs: [
              "Enough for paper. These are the two individual plans on the vendor's page, read on 25 December 2026.",
            ],
            table: {
              columns: ["Feature", "Free", "Pro ($7 a month or $70 a year)"],
              rows: [
                ["Access to exercises (\"1,000s\")", "Yes", "Yes"],
                ["Create your own exercises", "Yes", "Yes"],
                ["Print or save as PDF", "Yes", "Yes, with a QR code"],
                ["Saved routines", "2", "Unlimited"],
                ["Send by email or text", "No", "Yes"],
                ["Phone-friendly view for the patient", "No", "Yes"],
                ["Clinic logo", "No", "Yes"],
                ["Automatic translation of the program", "No", "Yes, 95 languages"],
              ],
            },
          },
          {
            heading: "What do the alternatives cost for 1 and 5 therapists?",
            paragraphs: [
              "Yearly prices before tax, at the annual rate where there is one. HEP2go comes from its page read on 25 December 2026, the others from their own pages on 26 December 2026.",
              "The Physitrack figures take the US$23.99 monthly price with its 10% annual discount. Prices can change, so check before you budget.",
            ],
            table: {
              columns: ["Tool", "1 therapist", "5 therapists", "5 therapists, 5 years"],
              rows: [
                ["HEP2go Pro", "US$70", "Group rates not published", "Ask HEP2go"],
                ["MoveHealth (VALD)", "Free, as advertised", "Free, as advertised", "Free at today's terms"],
                ["Exercise Pro Live", "US$134", "US$445", "US$2,225"],
                ["SimpleSet", "US$154", "US$769", "US$3,846"],
                ["Physitrack (US price)", "about US$259", "about US$1,295", "about US$6,477"],
                ["EasyPhysio (ours)", "€0", "€0", "€0"],
              ],
            },
          },
          {
            heading: "Who should pick which HEP2go alternative?",
            paragraphs: [
              "We make EasyPhysio, so weigh our row with that in mind.",
            ],
            table: {
              columns: ["Your need", "Pick", "Why"],
              rows: [
                ["Paper only", "Stay with HEP2go", "The free plan prints"],
                ["Free with a patient app", "[MoveHealth](/guides/alternative-movehealth)", "Over 7,000 exercises advertised"],
                ["Video plus monitoring", "Exercise Pro Live", "RTM on every plan"],
                ["Outcome measures and clinic software", "[SimpleSet](/guides/alternative-simpleset)", "Connects to Jane"],
                ["Many languages for patients", "[Physitrack](/guides/alternative-physitrack)", "Large library, check the languages"],
                ["No software cost, paid follow-up", "EasyPhysio (ours)", "Patients pay for access"],
              ],
            },
          },
          {
            heading: "When does a handout stop being enough?",
            paragraphs: [
              "Usually when you see patients less often. A sheet cannot tell you that someone stopped on day three because it hurt, and you find out two weeks later. If that sounds familiar, look for a tool that records sessions.",
              "In EasyPhysio, the patient follows a filmed session on their phone, marks it done and rates their pain. You see both and can change the program before the next visit. You can exchange messages too. There is no video call and no US billing for remote monitoring.",
            ],
          },
          {
            heading: "What does EasyPhysio cost, and who pays?",
            paragraphs: [
              "You pay nothing. A patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial. You can also charge for your program, €{kine} a month by default, or set it to zero. We take no commission.",
              "The library is about 100 filmed exercises plus your own videos, so check that yours are there in the [demo](/demo), which needs no sign-up. The interface is in English, French, German, Dutch and Japanese. We offer no HIPAA business associate agreement, so it is not for US clinics covered by that law. Prices and rules differ by country; for example, see [our New Zealand page](/en/home-exercise-software/new-zealand).",
            ],
          },
          {
            heading: "How to move patients off HEP2go",
            paragraphs: [
              "Because HEP2go centres on handouts, moving is mostly rebuilding, not transferring data.",
              "Example of a message to adapt:",
              "Example: \"Next time we meet, I will put your exercises on your phone. Keep your paper sheet until then. There is nothing to do before the visit.\"",
            ],
            bullets: [
              "Print or save your routines as PDFs before cancelling Pro, since the free plan keeps only 2 saved routines.",
              "List the exercises you use most and look for them in the new tool.",
              "Rebuild your top five programs first.",
              "Keep patients on their paper sheet until their next visit.",
              "Then open the new program on their phone together.",
            ],
          },
          {
            heading: "Staying on paper?",
            paragraphs: [
              "You can print our [blank exercise sheet](/guides/fiche-exercices-kine-imprimer-pdf) for free, with no sign-up, or pick one of the [patient handouts](/fiches-patients). For more tools, see the [full price comparison](/guides/comparatif-logiciel-exercices-kine). Local pages: [UK](/en/home-exercise-software/uk), [Ireland](/en/home-exercise-software/ireland), [US](/en/home-exercise-software/us), [Australia](/en/home-exercise-software/australia) and [Canada](/en/home-exercise-software/canada).",
            ],
          },
        ],
        sources: [
          {
            label: "HEP2go: plans and prices (read 25/12/2026)",
            url: "https://www.hep2go.com/register_options.php",
          },
          {
            label: "Exercise Pro Live: pricing (read 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "SimpleSet: pricing (read 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "Physitrack: pricing (read 26/12/2026)",
            url: "https://www.physitrack.com/pricing",
          },
          {
            label: "VALD: MoveHealth product page (read 26/12/2026)",
            url: "https://valdperformance.com/products/movehealth",
          },
        ],
      },
    },
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    slug: "alternative-simpleset",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-26",
    "text": {
      "fr": {
        title:
          "Alternative gratuite à SimpleSet pour les kinés",
        summary:
          "EasyPhysio, que nous éditons, est une alternative gratuite à SimpleSet pour le kiné, car c'est le patient qui paie. SimpleSet coûte 14,24 $ US par praticien et par mois, ou 12,82 $ US en paiement annuel (10 % de remise), soit environ 154 $ US par an. Il reste un bon choix si votre cabinet tourne sur Jane ou veut une très grande bibliothèque.",
        faq: [
          {
            q: "SimpleSet est-il gratuit ?",
            a: "Sa page de prix le propose gratuitement aux étudiants. Les kinés en exercice ont un essai de 14 jours qui demande une carte bancaire.",
          },
          {
            q: "Combien de praticiens la formule Standard accepte-t-elle ?",
            a: "De un à quinze. Au-delà, une offre Enterprise sur devis prévoit un tarif dégressif et un accompagnement.",
          },
          {
            q: "SimpleSet a-t-il une application patient ?",
            a: "Oui, sur iOS et Android. Il propose aussi un portail patient et l'envoi par e-mail ou en PDF imprimé.",
          },
          {
            q: "SimpleSet est-il en français ?",
            a: "Oui. Il affiche aussi l'anglais, l'allemand, le japonais et d'autres langues. EasyPhysio existe en français, anglais, allemand, néerlandais et japonais.",
          },
          {
            q: "SimpleSet respecte-t-il les règles de confidentialité ?",
            a: "Sa page de questions dit qu'il est conçu pour HIPAA, PIPEDA et le RGPD, avec un rapport SOC 2 Type II. Demandez les documents utiles à votre cabinet.",
          },
        ],
        description:
          "Alternative à SimpleSet : coût pour 1 et 5 kinés sur un an et cinq ans, quel outil choisir selon votre besoin, et comment transférer vos patients.",
        seoTitle:
          "Alternative à SimpleSet : prix et version gratuite kiné",
        seoDescription:
          "Alternative à SimpleSet en 2026 : coût pour 1 et 5 kinés, outil à choisir selon votre cabinet, et méthode pour transférer vos patients sans les perdre.",
        sections: [
          {
            heading: "Combien paient 1 et 5 kinés sur un an et cinq ans ?",
            paragraphs: [
              "Totaux calculés à partir des prix lus sur les pages des éditeurs le 26/12/2026, hors taxes, au tarif annuel quand il existe. Les devises diffèrent. Le total sur cinq ans suppose des prix inchangés.",
              "Au mois, SimpleSet revient à environ 171 $ US par an pour un praticien et 854 $ US pour cinq. MedBridge ajoute un quota de programmes : voyez nos [alternatives à MedBridge](/guides/alternative-medbridge).",
            ],
            table: {
              columns: ["Outil", "1 praticien, 1 an", "5 praticiens, 1 an", "5 praticiens, 5 ans"],
              rows: [
                ["SimpleSet", "154 $ US", "769 $ US", "3 846 $ US"],
                ["Exercise Pro Live", "134 $ US", "445 $ US", "2 225 $ US"],
                ["Phydeo", "190 $ CA", "950 $ CA", "4 750 $ CA"],
                ["MedBridge Care Essentials", "Non vendu", "845 $ US", "4 225 $ US"],
                ["EasyPhysio (le nôtre)", "0 €", "0 €", "0 €"],
              ],
            },
          },
          {
            heading: "Quelle alternative à SimpleSet pour quel cabinet ?",
            paragraphs: [
              "Le prix est rarement la seule raison de changer. Partez de ce qui vous gêne aujourd'hui.",
              "Le détail est dans nos pages sur les [alternatives à HEP2go](/guides/alternative-hep2go), [Physitrack](/guides/alternative-physitrack) et [Wibbi](/guides/alternative-wibbi-physiotec).",
            ],
            table: {
              columns: ["Votre besoin", "À regarder", "Bon à savoir"],
              rows: [
                ["Imprimer une fiche de temps en temps", "HEP2go", "La version gratuite imprime seulement, 2 modèles"],
                ["Payer moins pour une équipe", "Exercise Pro Live", "79 $ US par utilisateur et par an de 6 à 10"],
                ["Filmer vos propres exercices", "Phydeo", "Essai de 30 jours sans carte"],
                ["Une bibliothèque plus grande", "Physitrack ou Wibbi", "Vérifiez les langues et le prix"],
                ["Un essai sans carte bancaire", "Rehab My Patient", "Dès 123,34 £ par an pour un praticien"],
                ["Des formations pour kinés aux États-Unis", "MedBridge", "Formules cabinet à partir de deux postes"],
                ["Aucun coût logiciel pour le cabinet", "EasyPhysio (le nôtre)", "Le patient paie l'accès"],
              ],
            },
          },
          {
            heading: "Qui paie quand le kiné ne paie rien ?",
            paragraphs: [
              "Avec EasyPhysio, ce sont vos patients. Il faut le savoir avant de vous inscrire. Le patient qui choisit le suivi paie l'accès à l'application : {low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai. Vous pouvez aussi faire payer votre programme, {kine} € par mois par défaut, ou le mettre à zéro. Cet argent arrive sur votre compte, sans commission.",
              "L'outil ne fait pas de consultation vidéo, ne sert pas à facturer le suivi à distance aux États-Unis et ne propose pas d'accord HIPAA. Si vous préférez que le patient ne paie rien, un outil facturé au praticien comme SimpleSet vous conviendra mieux.",
            ],
          },
          {
            heading: "Quand garder SimpleSet ?",
            paragraphs: [
              "Nous ne changerions pas dans ces cas :",
            ],
            bullets: [
              "vous prenez vos rendez-vous et vos notes dans Jane, Cliniko, coreplus, Nookal, PracSuite, Juvonno ou Epic, que SimpleSet relie et pas nous ;",
              "vous voulez une très grande bibliothèque : SimpleSet annonce près de 10 000 exercices en 4K, nous en avons environ 100 filmés, plus vos vidéos ;",
              "vous voulez des questionnaires de résultats dans le même outil ;",
              "vos patients ont besoin d'une langue que nous n'avons pas, comme l'espagnol, l'italien, le chinois ou le coréen.",
            ],
          },
          {
            heading: "Comment transférer vos patients depuis SimpleSet ?",
            paragraphs: [
              "Changez à un moment naturel, au prochain rendez-vous, et gardez l'ancien compte jusque-là.",
              "Notre [démo](/demo) montre les côtés kiné et patient avec des patients fictifs, sans inscription. Un message à copier :",
              "Exemple : « Je change l'outil qui envoie vos exercices. Continuez votre programme actuel jusqu'à notre rendez-vous. Nous installerons le nouveau ensemble. »",
              "Pour un patient qui préfère le papier en attendant, utilisez nos [fiches d'exercices vierges](/fiches-patients). Les autres options sont dans le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
            bullets: [
              "Listez les programmes que vous réutilisez et leurs exercices.",
              "Vérifiez qu'ils existent dans le nouvel outil. Dix manquants sur trente, c'est une raison de renoncer.",
              "Demandez à SimpleSet comment exporter vos vidéos et vos dossiers avant de résilier. Nous n'avons trouvé aucune méthode d'export sur ses pages publiques.",
              "Enregistrez en PDF les programmes en cours, par précaution.",
              "Ouvrez un programme test sur votre téléphone, comme le ferait un patient.",
            ],
          },
        ],
        sources: [
          {
            label: "SimpleSet : tarifs (lu le 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "SimpleSet : questions fréquentes (lu le 26/12/2026)",
            url: "https://simpleset.net/faqs",
          },
          {
            label: "Exercise Pro Live : tarifs (lu le 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "MedBridge : tarifs cabinets (lu le 26/12/2026)",
            url: "https://www.medbridge.com/pricing/business",
          },
          {
            label: "Phydeo : présentation et prix (lu le 26/12/2026)",
            url: "https://phydeo.com/",
          },
          {
            label: "Rehab My Patient : tarifs (lu le 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
        ],
      },
      en: {
        title:
          "SimpleSet alternatives in 2026 for small physio clinics",
        seoTitle:
          "SimpleSet alternatives in 2026: prices for small clinics",
        seoDescription:
          "SimpleSet alternative prices for 2026: yearly cost for 1 and 5 clinicians, who should pick which tool, and how to move your patients without losing them.",
        summary:
          "A SimpleSet alternative is worth a look if you want to pay less for a team or nothing at all. SimpleSet costs US$14.24 per clinician a month, or US$12.82 when billed yearly (10% off), about US$154 a year. Exercise Pro Live is cheaper for five users, and EasyPhysio, which we make, is free for the physio because the patient pays.",
        faq: [
          {
            q: "Is SimpleSet free?",
            a: "Its pricing page offers it free to students. Working clinicians get a 14-day trial that asks for a credit card.",
          },
          {
            q: "How many clinicians can the Standard plan hold?",
            a: "One to fifteen. Larger organizations are quoted an Enterprise plan with volume pricing and onboarding.",
          },
          {
            q: "Does SimpleSet have a patient app?",
            a: "Yes, for iOS and Android. It also offers a client portal and lets you share programs by email or printed PDF.",
          },
          {
            q: "Which languages does SimpleSet list?",
            a: "English, French, Icelandic, Spanish, Portuguese, German, Italian, Greek, Japanese, Chinese and Korean. EasyPhysio is in English, French, German, Dutch and Japanese.",
          },
          {
            q: "Does SimpleSet meet privacy rules?",
            a: "Its FAQ says it is built to meet HIPAA, PIPEDA and GDPR, with a SOC 2 Type II report. Ask for the documents your clinic needs.",
          },
        ],
        description:
          "SimpleSet alternative prices for 1 and 5 clinicians over one and five years, who should pick which, and how to move your patients to another tool.",
        sections: [
          {
            heading: "What do 1 and 5 clinicians pay over one and five years?",
            paragraphs: [
              "Totals come from prices read on each vendor's page on 26 December 2026, before tax, at the yearly rate where there is one. Currencies differ. Five years assumes prices do not change.",
              "Billed monthly, SimpleSet comes to about US$171 a year for one clinician and US$854 for five. MedBridge Care Essentials also includes a program quota: see [MedBridge alternatives](/guides/alternative-medbridge).",
            ],
            table: {
              columns: ["Tool", "1 clinician, 1 year", "5 clinicians, 1 year", "5 clinicians, 5 years"],
              rows: [
                ["SimpleSet", "US$154", "US$769", "US$3,846"],
                ["Exercise Pro Live", "US$134", "US$445", "US$2,225"],
                ["Phydeo", "CA$190", "CA$950", "CA$4,750"],
                ["MedBridge Care Essentials", "Not sold", "US$845", "US$4,225"],
                ["EasyPhysio (ours)", "€0", "€0", "€0"],
              ],
            },
          },
          {
            heading: "Which SimpleSet alternative suits which clinic?",
            paragraphs: [
              "Price is rarely the only reason to switch. Start from what bothers you today.",
              "Details are in our pages on [HEP2go alternatives](/guides/alternative-hep2go), [Physitrack pricing](/guides/alternative-physitrack) and [Wibbi](/guides/alternative-wibbi-physiotec).",
            ],
            table: {
              columns: ["What you want", "Look at", "Good to know"],
              rows: [
                ["To print handouts now and then", "HEP2go", "Free version prints only, with 2 saved routines"],
                ["A lower price for a team", "Exercise Pro Live", "US$79 per user a year for 6 to 10 users"],
                ["To film your own exercises", "Phydeo", "30-day trial with no card"],
                ["A larger or specialist library", "Physitrack or Wibbi", "Check languages and price before moving"],
                ["A UK tool with a no-card trial", "Rehab My Patient", "From £123.34 a year for one practitioner"],
                ["Courses for US clinicians", "MedBridge", "Practice plans start at two seats"],
                ["No software cost for the clinic", "EasyPhysio (ours)", "Patients pay for access"],
              ],
            },
          },
          {
            heading: "Who pays when the physio pays nothing?",
            paragraphs: [
              "With EasyPhysio, your patients do. Know that before you sign up. A patient who chooses follow-up pays for app access: €{low} to €{high} a month depending on commitment, after a {trial}-day trial. You can also charge for your program, €{kine} a month by default, or set it to zero. That money goes to your own account and we take no commission.",
              "You cannot use it to bill US remote monitoring, it offers no video visits, and we do not offer a HIPAA business associate agreement. If you would rather not ask patients to pay, a per-clinician tool like SimpleSet suits you better.",
            ],
          },
          {
            heading: "When should you keep SimpleSet?",
            paragraphs: [
              "We would not switch in these cases:",
            ],
            bullets: [
              "you book and chart in Jane, Cliniko, coreplus, Nookal, PracSuite, Juvonno or Epic, because SimpleSet connects to them and we do not;",
              "you need a very large library: SimpleSet advertises nearly 10,000 exercises in 4K, we have about 100 filmed ones plus your own videos;",
              "you want outcome questionnaires in the same tool;",
              "your patients need a language we do not have, such as Spanish, Italian, Chinese or Korean.",
            ],
          },
          {
            heading: "How to move your patients from SimpleSet",
            paragraphs: [
              "Move people at a natural point, such as their next appointment, and keep the old account until then.",
              "Our [demo](/demo) shows the physio and patient sides with fictional patients and no sign-up. A message you could copy:",
              "Example: \"I am changing the tool that sends your exercises. Keep doing your current program until our appointment. We will set up the new one together.\"",
              "If a patient prefers paper meanwhile, use our [blank exercise sheets](/fiches-patients). For local questions, see [exercise software for Canadian physios](/en/home-exercise-software/canada), and for other options the [full price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
            bullets: [
              "List the programs you reuse and the exercises inside them.",
              "Check each one exists in the new tool. Ten missing out of thirty is a reason to stop.",
              "Ask SimpleSet how to export your own videos and patient records before you cancel. We found no export method on its public pages.",
              "Save printed PDFs of the active programs as a backup.",
              "Open a test program on your own phone, the way a patient would.",
            ],
          },
        ],
        sources: [
          {
            label: "SimpleSet: pricing (read 26/12/2026)",
            url: "https://www.simpleset.net/pricing",
          },
          {
            label: "SimpleSet: frequently asked questions (read 26/12/2026)",
            url: "https://simpleset.net/faqs",
          },
          {
            label: "Exercise Pro Live: pricing (read 26/12/2026)",
            url: "https://www.exerciseprolive.com/hep-software-pricing/",
          },
          {
            label: "MedBridge: practice pricing (read 26/12/2026)",
            url: "https://www.medbridge.com/pricing/business",
          },
          {
            label: "Phydeo: home page and price (read 26/12/2026)",
            url: "https://phydeo.com/",
          },
          {
            label: "Rehab My Patient: pricing (read 26/12/2026)",
            url: "https://www.rehabmypatient.com/pricing",
          },
        ],
      }
    }
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  // Guide de recherche fréquente (2026-12-09), faits officiels relevés le jour même (sources citées).
  {
    "slug": "kine-sans-ordonnance-acces-direct",
    "audience": "patient",
    "published": "2026-12-09",
    "updated": "2026-12-26",
    text: {
      fr: {
        title:
          "Kiné sans ordonnance : l'accès direct en 2026",
        description:
          "Depuis 2023, on peut consulter un kiné sans ordonnance dans certaines structures : jusqu'à 8 séances sans diagnostic médical. Où, pour qui et à quel coût.",
        summary:
          "Oui, vous pouvez consulter un kiné sans ordonnance, mais seulement dans certains lieux d'exercice. Sans diagnostic médical préalable, c'est 8 séances au plus. En cabinet libéral hors de ces cadres, il faut toujours une prescription médicale.",
        faq: [
          {
            q: "Un kiné en cabinet libéral isolé peut-il me recevoir sans ordonnance ?",
            a: "Seulement s'il entre dans un des cadres ci-dessus, comme une CPTS d'un département pilote.",
          },
          {
            q: "Et si j'ai déjà un diagnostic ?",
            a: "Le nombre de séances n'est alors pas plafonné, dans le respect des recommandations de la Haute Autorité de santé (HAS).",
          },
          {
            q: "Mon médecin traitant est-il prévenu ?",
            a: "Oui, le kiné adresse le bilan et le compte-rendu à vous et à votre médecin traitant s'il est connu.",
          },
          {
            q: "Le kiné peut-il m'envoyer chez un médecin avant la fin ?",
            a: "Oui, à tout moment s'il le juge nécessaire, y compris aux urgences.",
          },
          {
            q: "La mutuelle paie-t-elle la franchise ?",
            a: "Ameli indique que la franchise de 1 € reste à votre charge. Le reste peut être pris en charge par votre complémentaire.",
          },
        ],
        seoTitle:
          "Kiné sans ordonnance : l'accès direct en France en 2026",
        seoDescription:
          "Kiné sans ordonnance : possible dans certaines structures, 8 séances sans diagnostic médical. Tableau de décision, les 20 départements pilotes et les coûts.",
        sections: [
          {
            heading: "Faut-il une ordonnance dans votre cas ?",
            paragraphs: [
              "Ceci est un résumé des sources officielles citées en bas de page, pas un conseil juridique. Une CPTS est une communauté professionnelle territoriale de santé, un réseau local de soignants.",
              "Un « diagnostic médical préalable » peut être par exemple un certificat d'affection de longue durée, un compte-rendu d'urgence ou de chirurgie, ou une ordonnance antérieure liée à la même prise en charge.",
            ],
            table: {
              columns: ["Où exerce le kiné", "Sans ordonnance ?", "Séances"],
              rows: [
                ["Établissement de santé public ou privé, établissement social ou médico-social", "Oui", "8 sans diagnostic ; pas de plafond avec un diagnostic"],
                ["Maison de santé, centre de santé, équipe de soins primaires ou spécialisés", "Oui", "8 sans diagnostic ; pas de plafond avec un diagnostic"],
                ["Membre d'une CPTS dans un des 20 départements pilotes", "Oui", "8 sans diagnostic ; pas de plafond avec un diagnostic"],
                ["Cabinet libéral hors de ces cadres", "Non, ordonnance nécessaire", "Selon la prescription"],
                ["Remplaçant dans l'expérimentation CPTS", "Non, pas d'inscription possible", "Selon la prescription"],
              ],
            },
          },
          {
            heading: "Quels départements pour l'accès direct en CPTS ?",
            paragraphs: [
              "L'arrêté du 6 juin 2025 en liste 20 : Aude, Côtes-d'Armor, Deux-Sèvres, Gers, Haute-Corse, Haut-Rhin, Isère, Loiret, Martinique, Mayotte, Meurthe-et-Moselle, Nord, La Réunion, Rhône, Seine-Maritime, Tarn, Var, Vendée, Yonne et Yvelines. Le kiné doit adhérer à une CPTS couvrant l'un d'eux, y exercer et s'inscrire auprès de l'agence régionale de santé (ARS). L'expérimentation dure cinq ans, jusqu'au 31 décembre 2029 selon l'ARS PACA.",
            ],
          },
          {
            heading: "Que se passe-t-il au bout de 8 séances ?",
            paragraphs: [
              "Sans diagnostic préalable, le kiné réalise au plus 8 séances par épisode de soins. Sans amélioration, vous êtes orienté vers votre médecin traitant ou un autre médecin, au plus tard à la fin de ces séances. Le kiné établit un bilan initial et un compte-rendu, adressés à vous et à votre médecin traitant et reportés dans le dossier médical partagé (DMP).",
            ],
          },
          {
            heading: "Est-ce remboursé ?",
            paragraphs: [
              "Pour les CPTS, l'ARS PACA indique que les séances sans ordonnance sont prises en charge dans les mêmes conditions que les séances prescrites. Ameli.fr donne le taux général : 60 % pour la kinésithérapie, avec une franchise de 1 € par séance que la mutuelle ne rembourse pas. Son exemple est une séance pour une entorse à 16,58 €.",
              "Exemple : notre calcul à partir des chiffres d'ameli, avec huit séances identiques et sans bilan. Les taux diffèrent en affection de longue durée, en accident du travail et pour certains régimes, et certaines personnes sont exonérées de franchise, comme les moins de 18 ans.",
            ],
            table: {
              columns: ["Pour 8 séances de ce type", "Montant"],
              rows: [
                ["Total facturé", "132,64 €"],
                ["60 % pris en charge par l'Assurance Maladie", "79,60 €"],
                ["Franchise retenue, 8 x 1 €", "8,00 €"],
                ["Versé à vous", "71,60 €"],
                ["Reste avant mutuelle", "61,04 €"],
              ],
            },
          },
          {
            heading: "Comment l'accès direct s'est mis en place",
            paragraphs: [
              "La règle figure à l'article L.4321-1 du Code de la santé publique.",
            ],
            table: {
              columns: ["Date", "Étape"],
              rows: [
                ["19 mai 2023", "Loi Rist (n° 2023-379), base de l'accès direct"],
                ["13 juillet 2023", "Signature de l'avenant 7 à la convention des kinés"],
                ["22 août 2023", "Entrée en vigueur de l'avenant 7"],
                ["27 juin 2024", "Décret 2024-618 créant l'expérimentation en CPTS"],
                ["6 juin 2025", "Arrêté listant les 20 départements"],
                ["15 juillet 2025", "Le ministère de la Santé annonce le lancement"],
              ],
            },
          },
          {
            heading: "Que demander à la prise de rendez-vous ?",
            paragraphs: [
              "Entre les séances, votre kiné peut vous confier des [exercices à faire à la maison](/guides/exercices-kine-a-la-maison). Voyez aussi [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine) et [la durée de validité d'une ordonnance](/guides/ordonnance-kine-validite-nombre-seances). En Belgique, les règles diffèrent : lisez [notre page sur la Belgique](/guides/kine-sans-prescription-belgique).",
              "Message à copier :",
            ],
            bullets: [
              "« Recevez-vous les patients sans ordonnance ? Dans quel cadre exercez-vous ? Combien vais-je payer et serai-je remboursé ? »",
            ],
          },
        ],
        sources: [
          {
            label: "Légifrance : article L.4321-1 du Code de la santé publique (consulté le 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102",
          },
          {
            label: "ameli.fr : avenants à la convention des kinés (lu le 26/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants",
          },
          {
            label: "ARS PACA : l'accès direct aux masseurs-kinésithérapeutes (lu le 26/12/2026)",
            url: "https://www.paca.ars.sante.fr/lacces-direct-aux-masseurs-kinesitherapeutes-1",
          },
          {
            label: "Ministère de la Santé : lancement de l'expérimentation en CPTS, 15 juillet 2025 (lu le 26/12/2026)",
            url: "https://www.sante.gouv.fr/lancement-de-lexperimentation-permettant-lacces-direct-aux-masseurs-kinesitherapeutes-adherant-une-communaute-professionnelle-territoriale-de-sante",
          },
          {
            label: "ameli.fr : tableau des taux de remboursement (lu le 26/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement",
          },
          {
            label: "ameli.fr : la franchise médicale (lu le 26/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale",
          },
          {
            label: "Légifrance : décret n° 2024-618 du 27 juin 2024 (expérimentation en CPTS)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957",
          },
          {
            label: "Légifrance : arrêté du 6 juin 2025 (départements de l'expérimentation)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427",
          },
        ],
      },
      en: {
        title:
          "Seeing a physio without a prescription in France (2026)",
        description:
          "In France you can see a physio without a prescription in some settings: up to 8 sessions without a medical diagnosis. Where, who is eligible and what it costs.",
        seoDescription:
          "See a physio without a prescription in France: allowed in some settings, 8 sessions without a diagnosis. Decision table, 20 pilot départements and costs.",
        summary:
          "Yes, in France you can see a physio without a prescription in some settings, not everywhere. Without a prior medical diagnosis the limit is 8 sessions. In a private practice outside these settings you still need a doctor's prescription.",
        faq: [
          {
            q: "Can a physio in private practice alone see me without a prescription?",
            a: "Not unless they fall in one of the settings above, such as a CPTS in a pilot département.",
          },
          {
            q: "What if I already have a diagnosis?",
            a: "The number of sessions is then not capped, within good-practice guidelines from the French health authority (HAS).",
          },
          {
            q: "Is my GP informed?",
            a: "Yes, the physio sends the assessment and report to you and your GP if known.",
          },
          {
            q: "Can the physio send me to a doctor before the end?",
            a: "Yes, at any time if they judge it necessary, including to emergency care.",
          },
          {
            q: "Does a private health insurer pay the franchise?",
            a: "Ameli says the €1 franchise stays with you. The rest may be covered by your complementary insurance.",
          },
        ],
        seoTitle:
          "Physio without a prescription in France: the 2026 rules",
        sections: [
          {
            heading: "Do you need a prescription in your case?",
            paragraphs: [
              "This is a summary of the official sources listed below, not legal advice. CPTS means a local network of health professionals (communauté professionnelle territoriale de santé).",
              "A \"prior medical diagnosis\" can be, for instance, a long-term illness certificate, an emergency or surgery report, or an earlier prescription linked to the same care.",
            ],
            table: {
              columns: ["Where the physio works", "Without a prescription?", "Sessions"],
              rows: [
                ["Public or private health establishment, social or medico-social facility", "Yes", "8 without a diagnosis, no set limit with one"],
                ["Multi-professional practice, health centre, primary or specialised care team", "Yes", "8 without a diagnosis, no set limit with one"],
                ["CPTS member in one of the 20 pilot départements", "Yes", "8 without a diagnosis, no set limit with one"],
                ["Private practice outside these settings", "No, prescription needed", "As prescribed"],
                ["Locum in the CPTS pilot", "No, locums cannot register", "As prescribed"],
              ],
            },
          },
          {
            heading: "Which départements are in the CPTS pilot?",
            paragraphs: [
              "The order of 6 June 2025 lists 20: Aude, Côtes-d'Armor, Deux-Sèvres, Gers, Haute-Corse, Haut-Rhin, Isère, Loiret, Martinique, Mayotte, Meurthe-et-Moselle, Nord, Réunion, Rhône, Seine-Maritime, Tarn, Var, Vendée, Yonne and Yvelines. The physio must belong to a CPTS covering one of them, practise there and register with the regional health agency (ARS). The pilot runs for five years, until 31 December 2029 according to ARS PACA.",
            ],
          },
          {
            heading: "What happens after 8 sessions?",
            paragraphs: [
              "Without a prior diagnosis, the physio gives at most 8 sessions per episode of care. If there is no improvement, you are referred to your GP or another doctor, at the latest at the end of the 8 sessions. The physio writes an initial assessment and a care report, sent to you and your GP and recorded in your shared medical record (DMP).",
            ],
          },
          {
            heading: "Is it reimbursed?",
            paragraphs: [
              "For the CPTS pilot, ARS PACA states that sessions without a prescription are paid on the same terms as prescribed ones. Ameli.fr gives the general rate: 60% for physiotherapy, with a €1 franchise per session that complementary insurance does not repay. Its example is a sprain session at €16.58.",
              "Example: our calculation from the ameli figures, assuming eight identical sessions and no assessment fee. Rates differ for long-term illness, work accidents and some other schemes, and some people are exempt from the franchise, such as under-18s.",
            ],
            table: {
              columns: ["For 8 such sessions", "Amount"],
              rows: [
                ["Total billed", "€132.64"],
                ["60% covered by the health insurance", "€79.60"],
                ["Franchise kept back, 8 x €1", "€8.00"],
                ["Paid to you", "€71.60"],
                ["Left before complementary insurance", "€61.04"],
              ],
            },
          },
          {
            heading: "How did direct access arrive?",
            paragraphs: [
              "The rule is in article L.4321-1 of the Public Health Code.",
            ],
            table: {
              columns: ["Date", "Step"],
              rows: [
                ["19 May 2023", "\"Rist law\" (no. 2023-379), basis for direct access"],
                ["13 July 2023", "Amendment 7 to the physios' national agreement concluded"],
                ["22 August 2023", "Amendment 7 in force"],
                ["27 June 2024", "Decree 2024-618 sets up the CPTS pilot"],
                ["6 June 2025", "Order listing the 20 départements"],
                ["15 July 2025", "Health ministry announces the pilot launch"],
              ],
            },
          },
          {
            heading: "What can you ask when booking?",
            paragraphs: [
              "Between sessions, your physio can give you [exercises to do at home](/guides/exercices-kine-a-la-maison). Also see [physio session reimbursement](/guides/remboursement-seance-kine) and [how long a physio prescription lasts](/guides/ordonnance-kine-validite-nombre-seances). Across the border, the rules differ: see [Belgium](/guides/kine-sans-prescription-belgique).",
              "Copy this message:",
            ],
            bullets: [
              "\"Do you see patients without a prescription? Which setting are you in? What will I pay, and will it be reimbursed?\"",
            ],
          },
        ],
        sources: [
          {
            label: "Légifrance: article L.4321-1, Public Health Code (checked 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102",
          },
          {
            label: "ameli.fr: amendments to the physios' agreement (in French; read 26/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants",
          },
          {
            label: "ARS PACA: direct access to physiotherapists (in French; read 26/12/2026)",
            url: "https://www.paca.ars.sante.fr/lacces-direct-aux-masseurs-kinesitherapeutes-1",
          },
          {
            label: "French health ministry: launch of the CPTS pilot, 15 July 2025 (in French; read 26/12/2026)",
            url: "https://www.sante.gouv.fr/lancement-de-lexperimentation-permettant-lacces-direct-aux-masseurs-kinesitherapeutes-adherant-une-communaute-professionnelle-territoriale-de-sante",
          },
          {
            label: "ameli.fr: reimbursement rates (in French; read 26/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement",
          },
          {
            label: "ameli.fr: the medical franchise (in French; read 26/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale",
          },
          {
            label: "Légifrance: decree no. 2024-618 of 27 June 2024 (CPTS pilot)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957",
          },
          {
            label: "Légifrance: order of 6 June 2025 (pilot départements)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427",
          },
        ],
      }
    }
  },
  // Guide de recherche fréquente (2026-12-09), faits officiels relevés le jour même (sources citées).
  {
    "slug": "ordonnance-kine-validite-nombre-seances",
    "audience": "patient",
    "published": "2026-12-09",
    "updated": "2026-12-20",
    "text": {
      "fr": {
        "title": "Ordonnance de kiné : validité, séances, changer de kiné",
        "description": "Une ordonnance de kiné n'a pas de durée de validité réglementaire ; c'est le kiné qui fixe le nombre de séances après son bilan, et vous pouvez changer de kiné avec la même ordonnance.",
        "seoDescription": "Une ordonnance de kiné n’a pas de durée de validité réglementaire ; le kiné fixe le nombre de séances, et vous pouvez changer de kiné en la gardant.",
        "summary": "Une ordonnance de kiné n'a pas de durée de validité fixée par la réglementation, mais il est conseillé de ne pas commencer les soins sur une ordonnance de plus d'un an. Le nombre de séances remboursables est fixé par le kiné après son bilan, et il peut renouveler une ordonnance de moins d'un an. Vous pouvez aussi changer de kiné en cours de traitement avec la même ordonnance.",
        "faq": [
          {
            "q": "Combien de temps une ordonnance de kiné est-elle valable ?",
            "a": "Il n'y a pas de limite réglementaire. Le guide de l'Assurance Maladie conseille seulement de ne pas débuter des soins sur une ordonnance de plus d'un an."
          },
          {
            "q": "Qui décide du nombre de séances de kiné ?",
            "a": "Le kiné, à partir de son bilan-diagnostic kinésithérapique, sauf si le médecin a précisé sa prescription : elle s'impose alors au kiné."
          },
          {
            "q": "Le kiné peut-il renouveler mon ordonnance ?",
            "a": "Oui : il peut adapter et renouveler une prescription initiale de moins d'un an, sauf si le médecin s'y est opposé, et il en informe le prescripteur."
          },
          {
            "q": "Peut-on changer de kiné avec la même ordonnance ?",
            "a": "Oui, même en cours de traitement. L'ancien kiné doit vous rendre l'ordonnance initiale en indiquant le nombre de séances déjà faites ; le nouveau reprend à partir de là."
          }
        ],
        "sections": [
          {
            "heading": "Une ordonnance sans date limite… mais pas trop ancienne",
            "paragraphs": [
              "La réglementation ne fixe pas de durée de validité à une ordonnance de kinésithérapie. Le guide pratique de l'Assurance Maladie sur la nomenclature des kinés (commission paritaire Auvergne-Rhône-Alpes) conseille toutefois de ne pas commencer un traitement sur une ordonnance de plus d'un an."
            ]
          },
          {
            "heading": "C'est le kiné qui fixe le nombre de séances",
            "paragraphs": [
              "Au début de chaque traitement, le kiné réalise un bilan-diagnostic kinésithérapique. Sauf si le médecin a précisé sa prescription, c'est le kiné qui fixe le nombre de séances remboursables. Pour un traitement de 10 séances ou plus, une fiche de synthèse du bilan est envoyée au médecin prescripteur au début et à la fin."
            ]
          },
          {
            "heading": "Quand faut-il un accord préalable ?",
            "paragraphs": [
              "Pour certaines situations, au-delà d'un nombre de séances, la poursuite des soins demande un accord préalable de l'Assurance Maladie. Exemples donnés par le guide de l'Assurance Maladie :"
            ],
            "bullets": [
              "lombalgie commune : à partir de la 16e séance ;",
              "entorse récente de la cheville : à partir de la 11e séance ;",
              "après une prothèse totale de genou : à partir de la 26e séance ;",
              "après une ligamentoplastie du croisé antérieur (LCA) : à partir de la 41e séance."
            ]
          },
          {
            "heading": "Changer de kiné avec la même ordonnance",
            "paragraphs": [
              "C'est possible à tout moment, y compris au milieu des séances. Un expert d'ameli.fr l'a confirmé à un patient qui avait fait 4 séances sur 10 : l'ancien kiné doit lui remettre l'ordonnance initiale et indiquer le nombre de séances réalisées.",
              "En pratique :"
            ],
            "bullets": [
              "demandez l'ordonnance à votre kiné actuel, avec le nombre de séances faites écrit dessus ;",
              "donnez ce nombre au nouveau kiné dès l'appel : avec 10 séances prescrites et 4 déjà faites, il en reste 6 ;",
              "si vous suivez un programme d'exercices à la maison, gardez-en une copie pour le montrer au nouveau kiné."
            ]
          },
          {
            "heading": "Le renouvellement par le kiné",
            "paragraphs": [
              "Le kiné peut adapter et renouveler une prescription initiale de moins d'un an, sauf si le médecin s'y est opposé (article L.4321-1 du Code de la santé publique). Il peut modifier le nombre ou le type de séances, pour la même pathologie, et en informe le prescripteur.",
              "Pour savoir ce qui est remboursé, voir [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine) ; sans ordonnance, voir [l'accès direct au kiné](/guides/kine-sans-ordonnance-acces-direct). Ces informations sont générales : votre kiné et votre caisse restent les références."
            ]
          }
        ],
        "sources": [
          {
            "label": "ameli.fr : guide pratique de la NGAP en masso-kinésithérapie, V8 du 28/05/2026 (consulté le 09/12/2026)",
            "url": "https://www.ameli.fr/content/kine-guide-ngap"
          },
          {
            "label": "Forum ameli.fr : « Changement de kiné en cours de soins », réponse certifiée du 11/04/2022 (consultée le 20/12/2026)",
            "url": "https://forum-assures.ameli.fr/questions/2920152-changement-kine-cours-soins"
          },
          {
            "label": "Légifrance : article L.4321-1 du Code de la santé publique (consulté le 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          }
        ]
      },
      "en": {
        "title": "Physio prescription in France: validity, sessions, switching",
        "description": "In France, a physio prescription has no regulatory expiry date; the physio sets the number of sessions after their assessment, and you can switch physio on the same one.",
        "seoDescription": "In France a physio prescription has no legal expiry date; the physio sets the number of sessions, and you can switch physio on the same prescription.",
        "summary": "In France, a physio prescription has no regulatory expiry date, but it's advised not to start care on a prescription over a year old. The number of reimbursable sessions is set by the physio after their assessment, and they can renew a prescription less than a year old. You can also switch physio mid-treatment on the same prescription.",
        "faq": [
          {
            "q": "How long is a physio prescription valid in France?",
            "a": "There is no regulatory limit. Health insurance guidance only advises not to start care on a prescription over a year old."
          },
          {
            "q": "Who decides the number of physio sessions?",
            "a": "The physio, based on their physiotherapy assessment, unless the doctor specified the prescription, in which case it binds the physio."
          },
          {
            "q": "Can the physio renew my prescription?",
            "a": "Yes: they can adapt and renew an initial prescription less than a year old, unless the doctor objected, and they inform the prescriber."
          },
          {
            "q": "Can I change physio with the same prescription in France?",
            "a": "Yes, even mid-treatment. Your former physio must give you back the original prescription with the number of sessions already done; the new one carries on from there."
          }
        ],
        "sections": [
          {
            "heading": "No expiry date, but not too old",
            "paragraphs": [
              "French regulations set no validity period for a physiotherapy prescription. The health insurance's practical guide to the physio fee schedule (Auvergne-Rhône-Alpes joint committee) still advises not to start treatment on a prescription over a year old."
            ]
          },
          {
            "heading": "The physio sets the number of sessions",
            "paragraphs": [
              "At the start of each treatment, the physio carries out a physiotherapy diagnostic assessment. Unless the doctor specified the prescription, the physio sets the number of reimbursable sessions. For 10 sessions or more, a summary is sent to the prescribing doctor at the start and at the end."
            ]
          },
          {
            "heading": "When is prior approval needed?",
            "paragraphs": [
              "In some situations, beyond a number of sessions, continuing care needs prior approval from health insurance. Examples from the health insurance guide:"
            ],
            "bullets": [
              "common low back pain: from the 16th session;",
              "recent ankle sprain: from the 11th session;",
              "after total knee replacement: from the 26th session;",
              "after ACL reconstruction: from the 41st session."
            ]
          },
          {
            "heading": "Switching physio on the same prescription",
            "paragraphs": [
              "You can do it at any time, including halfway through. An ameli.fr expert confirmed it to a patient who had done 4 sessions out of 10: the former physio must hand over the original prescription and state how many sessions were done.",
              "In practice:"
            ],
            "bullets": [
              "ask your current physio for the prescription, with the number of sessions done written on it;",
              "give that number to the new physio when you call: with 10 sessions prescribed and 4 done, 6 are left;",
              "if you follow a home exercise programme, keep a copy to show the new physio."
            ]
          },
          {
            "heading": "Renewal by the physio",
            "paragraphs": [
              "The physio can adapt and renew an initial prescription less than a year old, unless the doctor objected (article L.4321-1 of the Public Health Code). They may change the number or type of sessions, for the same condition, and inform the prescriber.",
              "For reimbursement, see [physio session reimbursement](/guides/remboursement-seance-kine); without a prescription, see [direct access to a physio](/guides/kine-sans-ordonnance-acces-direct). This is general information: for your own case, ask your physio or your CPAM."
            ]
          }
        ],
        "sources": [
          {
            "label": "ameli.fr: practical guide to the physio fee schedule (NGAP), V8 of 28/05/2026 (checked 09/12/2026)",
            "url": "https://www.ameli.fr/content/kine-guide-ngap"
          },
          {
            "label": "ameli.fr forum: “Changement de kiné en cours de soins”, certified answer of 11/04/2022, in French (checked 20/12/2026)",
            "url": "https://forum-assures.ameli.fr/questions/2920152-changement-kine-cours-soins"
          },
          {
            "label": "Légifrance: article L.4321-1, Public Health Code (checked 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          }
        ]
      }
    }
  },
  // Guide de recherche fréquente (2026-12-09), faits officiels relevés le jour même (sources citées).
  {
    "slug": "acte-hors-nomenclature-kine",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-26",
    text: {
      fr: {
        title: "Acte hors nomenclature kiné : ce que dit la règle",
        description: "Un acte hors nomenclature n'est pas remboursé et ne figure pas sur la feuille de soins. Information préalable, tact et mesure, note d'honoraires : les règles.",
        summary:
          "Un kiné peut proposer un acte hors nomenclature s'il relève de sa compétence et s'appuie sur les données actuelles de la science. Le patient est prévenu avant, paie la totalité et n'est pas remboursé par l'Assurance Maladie. Ni forfait pour un traitement, ni acompte.",
        faq: [
          {
            q: "Un kiné peut-il facturer un acte hors nomenclature ?",
            a: "Oui, si l'acte relève de sa compétence et s'appuie sur les données actuelles de la science. Le patient doit être prévenu avant. Le montant ne figure pas sur la feuille de soins.",
          },
          {
            q: "La mutuelle rembourse-t-elle un acte hors nomenclature ?",
            a: "Cela dépend du contrat. L'Assurance Maladie ne verse rien ; certaines complémentaires ont leur propre forfait. Le patient pose la question à sa mutuelle avant la séance, puis lui envoie la note d'honoraires.",
          },
          {
            q: "Faut-il un écrit signé par le patient ?",
            a: "L'information écrite est obligatoire à partir de 70 € de dépassement (arrêté du 30 mai 2018). En dessous, elle reste une bonne habitude : elle prouve que le patient connaissait le prix.",
          },
          {
            q: "Peut-on vendre un forfait de séances ou demander un acompte ?",
            a: "Non. L'article R.4321-98 interdit le forfait pour un traitement et la demande d'acompte.",
          },
          {
            q: "Peut-on facturer une séance manquée ?",
            a: "Le guide NGAP de l'Assurance Maladie, qui cite une circulaire de l'Ordre, exclut l'indemnité pour rendez-vous manqué. Seuls les actes réellement effectués donnent lieu à des honoraires.",
          },
        ],
        seoTitle:
          "Acte hors nomenclature kiné : règles, prix et modèle",
        seoDescription:
          "Un acte hors nomenclature kiné n'est pas remboursé. Prix, information écrite dès 70 €, note dès 25 €, acompte interdit : les règles et un modèle à recopier.",
        sections: [
          {
            heading: "Acte hors nomenclature : la définition",
            paragraphs: [
              "Un acte hors nomenclature est un acte absent de la nomenclature générale des actes professionnels (NGAP), la liste des actes que l'Assurance Maladie rembourse. Pour le réaliser, le guide NGAP de l'Assurance Maladie (version du 28 mai 2026) pose deux conditions : l'acte relève de la compétence du kiné, et il est fondé sur les données actuelles de la science.",
              "Un prix libre n'ouvre donc pas de nouvelles compétences. Une pratique étrangère au métier le reste, même si le patient accepte de payer. Pour les actes qui figurent dans la liste, voyez [la cotation NGAP des kinés](/guides/cotation-kine-ngap-2026).",
            ],
          },
          {
            heading: "Hors nomenclature ou dépassement : la différence",
            paragraphs: [
              "On confond souvent les deux. Un dépassement s'ajoute à une séance qui figure dans la NGAP ; un acte hors nomenclature n'y figure pas du tout.",
              "Pour le montant de la séance ordinaire et ce que le patient récupère, voyez [le prix d'une séance de kiné](/guides/prix-seance-kine).",
            ],
            table: {
              columns: ["Question", "Séance de la NGAP", "Séance avec dépassement", "Acte hors nomenclature"],
              rows: [
                ["Figure dans la NGAP ?", "Oui", "Oui", "Non"],
                ["Qui fixe le prix ?", "La convention", "Tarif de la convention plus un supplément", "Le kiné, avec tact et mesure"],
                ["Remboursé par l'Assurance Maladie ?", "Oui, selon les droits du patient", "Le tarif de base, pas le supplément", "Non"],
                ["Sur la feuille de soins ?", "Oui", "Oui", "Non"],
              ],
            },
          },
          {
            heading: "Fixer et encaisser ses honoraires",
            paragraphs: [
              "L'article R.4321-98 du Code de la santé publique demande des honoraires fixés avec tact et mesure. Aucun plafond en euros n'est écrit : le kiné doit pouvoir expliquer son prix. Le commentaire publié par l'Ordre précise ce que cela change au quotidien.",
            ],
            bullets: [
              "Seuls les actes réellement effectués se facturent.",
              "Le kiné répond à toute demande d'information sur ses honoraires, et les indique sur son site professionnel s'il en a un.",
              "Il ne peut pas refuser une note d'honoraires.",
              "Il n'impose pas un mode de paiement unique : les espèces, plus au moins le chèque ou la carte.",
              "Le forfait pour un traitement et l'acompte sont interdits. Un lot de dix séances payé d'avance pose donc problème.",
            ],
          },
          {
            heading: "Information écrite et note : les deux seuils",
            paragraphs: [
              "L'arrêté du 30 mai 2018 (article 7) impose de prévenir le patient, avant, qu'une prestation n'est pas remboursée. Deux montants sont à retenir.",
              "Exemple inventé : une prestation à 40 €. Le patient est prévenu avant et reçoit une note. L'écrit n'est pas imposé par le seuil de 70 €, mais il évite le « on ne me l'avait pas dit ».",
            ],
            table: {
              columns: ["Montant", "Ce que doit faire le kiné"],
              rows: [
                ["Quel que soit le prix", "Prévenir avant que la prestation n'est pas remboursée"],
                ["À partir de 25 €", "Remettre une note pour la prestation non remboursable"],
                ["À partir de 70 € de dépassement", "Donner l'information par écrit"],
              ],
            },
          },
          {
            heading: "Un modèle d'information à recopier",
            paragraphs: [
              "À remettre avant la première séance et avant tout paiement. Faites-le relire par votre conseil départemental de l'Ordre avant de l'utiliser.",
            ],
            bullets: [
              "« Je vous propose : [la prestation, en mots simples]. »",
              "« Cette prestation ne figure pas dans la nomenclature. Elle n'est pas remboursée par l'Assurance Maladie. »",
              "« Son prix est de [montant] €, à régler [quand]. Elle est facultative : la refuser ne change rien à vos séances prescrites. »",
              "« Une note d'honoraires vous sera remise. »",
              "« Date, nom du patient, signature. »",
            ],
          },
          {
            heading: "Au cabinet : séparer les deux activités",
            paragraphs: [
              "Le guide de l'Assurance Maladie rappelle que proposer des actes hors nomenclature oblige à s'organiser : le cabinet, la publicité et l'information du patient sont concernés. En pratique, trois habitudes aident.",
            ],
            bullets: [
              "Un créneau à part dans l'agenda, pour qu'une séance prescrite ne se transforme pas en prestation payante.",
              "Une note séparée, sans aucun montant hors nomenclature sur la feuille de soins.",
              "Un prix affiché dans la salle d'attente et sur le site, identique à celui annoncé au patient.",
            ],
          },
          {
            heading: "Le cas du suivi entre les séances",
            paragraphs: [
              "Le suivi à distance d'un programme d'exercices n'est pas un acte de la nomenclature. Dans EasyPhysio, notre application, le programme mensuel du kiné est à {kine}. Le patient en accepte le prix par écrit avant tout paiement, la note d'honoraires est au nom du kiné et nous ne prenons aucune commission dessus.",
              "Le calcul complet, avec ses limites, est dans [être rémunéré pour le suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration). Cet article résume des textes publics à une date donnée ; ce n'est pas un conseil juridique. En cas de doute, demandez à votre conseil départemental de l'Ordre.",
            ],
          },
        ],
        sources: [
          {
            label: "ameli.fr : guide pratique de la NGAP en masso-kinésithérapie, V8 du 28/05/2026 (consulté le 26/12/2026)",
            url: "https://www.ameli.fr/content/kine-guide-ngap",
          },
          {
            label: "Ordre des masseurs-kinésithérapeutes : article R.4321-98 commenté (consulté le 26/12/2026)",
            url: "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/",
          },
          {
            label: "Légifrance : arrêté du 30 mai 2018, article 7 (consulté le 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037033183",
          },
        ],
      },
      en: {
        title: "Non-reimbursed physio services in France: the rules",
        description: "In France, an act outside the physio fee schedule isn't reimbursed and isn't on the care form. Prior information, fair fees, receipts: the rules.",
        summary:
          "A physio in France may offer a service outside the fee schedule (hors nomenclature) if it falls within their competence and rests on current scientific evidence. The patient is told first, pays the full price and gets nothing back from health insurance. No package price for a treatment, and no deposit.",
        faq: [
          {
            q: "Can a French physio bill a service outside the fee schedule?",
            a: "Yes, if it falls within their competence and rests on current scientific evidence. The patient must be told first. The amount does not go on the care form.",
          },
          {
            q: "Does top-up insurance (mutuelle) pay for it?",
            a: "It depends on the policy. Health insurance pays nothing; some top-up insurers have an allowance of their own. The patient should ask before the session, then send in the bill.",
          },
          {
            q: "Does the patient have to sign something?",
            a: "Written information is mandatory from €70 of extra fees (order of 30 May 2018). Below that it is still a good habit: it shows the patient knew the price.",
          },
          {
            q: "Can a physio sell a package of sessions or ask for a deposit?",
            a: "No. Article R.4321-98 forbids package prices for a treatment, and deposits.",
          },
          {
            q: "Can a missed appointment be billed?",
            a: "The health insurance guide, citing a circular from the Ordre, rules out compensation for a missed appointment. Only services actually provided can be charged.",
          },
        ],
        seoTitle:
          "Non-reimbursed physio services in France: the rules",
        seoDescription:
          "Non-reimbursed physio services in France: written notice from €70 of extra fees, a bill from €25, no deposit allowed. The rules, plus a notice you can copy.",
        sections: [
          {
            heading: "What \"hors nomenclature\" means",
            paragraphs: [
              "A hors nomenclature service is one missing from the NGAP, the list of procedures French health insurance pays for. The insurer's own guide for physios (28 May 2026 version) sets two conditions: the service falls within a physio's competence, and it rests on current scientific evidence.",
              "Setting your own price therefore does not widen what you may do. A practice outside the profession stays outside it, even when the patient is happy to pay. For the services that are on the list, see [physio billing codes in France](/guides/cotation-kine-ngap-2026).",
            ],
          },
          {
            heading: "Outside the schedule, or an extra fee?",
            paragraphs: [
              "The two are often confused. An extra fee (dépassement) is added to a session that is on the schedule. A hors nomenclature service is not on it at all.",
              "For the price of an ordinary session and what the patient gets back, see [what a physio session costs in France](/guides/prix-seance-kine).",
            ],
            table: {
              columns: ["Question", "Scheduled session", "Session with an extra fee", "Outside the schedule"],
              rows: [
                ["Listed in the NGAP?", "Yes", "Yes", "No"],
                ["Who sets the price?", "The national agreement", "Agreed price plus a supplement", "The physio, with moderation"],
                ["Paid back by health insurance?", "Yes, depending on the patient's cover", "The base price, not the supplement", "No"],
                ["On the care form?", "Yes", "Yes", "No"],
              ],
            },
          },
          {
            heading: "Setting and collecting the fee",
            paragraphs: [
              "Article R.4321-98 of the Public Health Code asks for fees set \"with tact and moderation\". No ceiling in euros is written down: the physio has to be able to explain the price. The commentary published by the professional body (the Ordre) spells out what that means day to day.",
            ],
            bullets: [
              "Only services actually provided can be billed.",
              "The physio answers any question about fees, and shows them on the practice website if there is one.",
              "The physio cannot refuse to give a bill.",
              "No single payment method can be imposed: cash, plus at least cheque or card.",
              "Package prices for a treatment and deposits are banned. Ten sessions paid up front is therefore a problem.",
            ],
          },
          {
            heading: "Written notice and bill: the two thresholds",
            paragraphs: [
              "Article 7 of the order of 30 May 2018 requires the physio to tell the patient beforehand that a service is not reimbursed. Two amounts matter.",
              "Invented example: a service priced at €40. The patient is told first and receives a bill. The €70 threshold does not force a written notice, but one avoids \"nobody told me\".",
            ],
            table: {
              columns: ["Amount", "What the physio must do"],
              rows: [
                ["Any price", "Say beforehand that the service is not reimbursed"],
                ["From €25", "Give a bill for the non-reimbursed service"],
                ["From €70 of extra fees", "Give the information in writing"],
              ],
            },
          },
          {
            heading: "A patient notice you can copy",
            paragraphs: [
              "Hand it over before the first session and before any payment. Have your departmental council of the Ordre read it before you use it. Patients in France need it in French; this is a translation of the French version.",
            ],
            bullets: [
              "\"I am offering you: [the service, in plain words].\"",
              "\"This service is not on the official fee schedule. Health insurance does not reimburse it.\"",
              "\"It costs €[amount], payable [when]. It is optional: refusing it changes nothing about your prescribed sessions.\"",
              "\"You will receive a bill.\"",
              "\"Date, patient's name, signature.\"",
            ],
          },
          {
            heading: "Keeping the two activities apart",
            paragraphs: [
              "The insurer's guide points out that offering services outside the schedule takes organisation: it affects the practice itself, its advertising and what patients are told. Three habits help.",
            ],
            bullets: [
              "A separate slot in the diary, so that a prescribed session never turns into a paid extra.",
              "A separate bill, with no hors nomenclature amount on the care form.",
              "One price, shown in the waiting room and on the website, and the same one the patient is told.",
            ],
          },
          {
            heading: "Follow-up between sessions",
            paragraphs: [
              "Following an exercise programme remotely is not on the fee schedule. In EasyPhysio, our own app, the physio's monthly programme costs {kine}. The patient accepts that price in writing before paying anything, the bill is in the physio's name and we take no commission on it.",
              "The full calculation, limits included, is in [getting paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration). This article sums up public texts as they stood on a given date; it is not legal advice. If in doubt, ask your departmental council of the Ordre.",
            ],
          },
        ],
        sources: [
          {
            label: "ameli.fr: practical guide to the physio NGAP, V8 of 28/05/2026, in French (read 26/12/2026)",
            url: "https://www.ameli.fr/content/kine-guide-ngap",
          },
          {
            label: "Ordre des masseurs-kinésithérapeutes: article R.4321-98 with commentary, in French (read 26/12/2026)",
            url: "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/",
          },
          {
            label: "Légifrance: order of 30 May 2018, article 7, in French (read 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037033183",
          },
        ],
      }
    }
  },
  {
    // Recherche « FAMI kiné » (SEO, 2026-12-09) : des concurrents affichent un
    // prix « après FAMI ». Chiffres relevés sur la page officielle ameli.fr
    // le 09/12/2026 ; ne rien ajouter qui n'y figure pas.
    slug: "forfait-fami-kine",
    audience: "kine",
    tool: "fami",
    published: "2026-12-09",
    updated: "2026-12-16",
    text: {
      fr: {
        title: "FAMI kiné 2026 : montants, indicateurs et dates de déclaration",
        seoTitle: "FAMI kiné 2026 : montants, indicateurs, déclaration",
        summary: "Le FAMI du kiné verse 490 € par an si les 5 indicateurs obligatoires sont remplis, plus 100 € pour l'exercice coordonné, 175 € pour des appareils connectés et 350 € pour la vidéotransmission, soit jusqu'à 1 115 €. Pour l'année 2026, la déclaration sur amelipro est ouverte du 11 janvier au 1er mars 2027, et le paiement arrive au deuxième trimestre 2027.",
        faq: [
          { q: "L'aide à la télétransmission existe-t-elle encore pour les kinés ?", a: "Non, pas séparément : depuis l'avenant 5 à la convention des masseurs-kinésithérapeutes (signé le 6 novembre 2017), le FAMI regroupe et remplace les anciennes aides à la télétransmission, à la maintenance et à SCOR, selon ameli.fr. La télétransmission compte désormais dans ses indicateurs obligatoires : au moins 70 % de l'activité en feuilles de soins électroniques, et des envois SCOR." },
          { q: "Quel est le montant du FAMI pour un kiné ?", a: "490 € pour les 5 indicateurs obligatoires, et jusqu'à 1 115 € par an avec les indicateurs facultatifs (100 €, 175 € et 350 €), selon ameli.fr." },
          { q: "Quand le FAMI est-il versé ?", a: "L'année suivant l'année de référence. Pour le FAMI 2026, la saisie sur amelipro est ouverte du 11/01/2027 au 01/03/2027 et le paiement est prévu au deuxième trimestre 2027, selon le guide méthodologique de l'Assurance Maladie (mis à jour en septembre 2026)." },
          { q: "Quand déclarer le FAMI 2026 sur amelipro ?", a: "Du 11 janvier au 1er mars 2027, dans « Ma convention » (lien « Convention » de la rubrique « Activités » d'amelipro). Seuls le logiciel compatible DMP, la messagerie sécurisée, l'exercice coordonné et la télésanté se déclarent ; le reste est mesuré automatiquement." },
          { q: "Quelle version SESAM-Vitale pour le FAMI 2026 ?", a: "La version 1.40 addendum 8 du cahier des charges, installée au 31/12/2026, avec au moins une facture conforme émise avant cette date." },
          { q: "Le FAMI finance-t-il un logiciel d'exercices ?", a: "Pas directement : le seul indicateur lié à un logiciel concerne le logiciel métier compatible DMP. Un logiciel d'exercices gratuit comme EasyPhysio n'en a pas besoin." },
        ],
        description:
          "FAMI kiné 2026 : 490 € pour les 5 indicateurs, jusqu'à 1 115 € au total. Déclaration amelipro du 11/01 au 01/03/2027, paiement au 2e trimestre 2027. Les pièges.",
        sections: [
          {
            heading: "Le FAMI en deux phrases",
            paragraphs: [
              "Le forfait d'aide à la modernisation et à l'informatisation du cabinet (FAMI) est une aide annuelle de l'Assurance Maladie aux masseurs-kinésithérapeutes libéraux conventionnés. Elle est calculée sur des indicateurs à déclarer chaque année sur amelipro, et versée l'année suivante.",
            ],
          },
          {
            heading: "Les 5 indicateurs obligatoires : 490 €",
            paragraphs: ["Pour toucher l'aide de base de 490 €, il faut remplir les cinq indicateurs « prérequis » :"],
            bullets: [
              "disposer d'un logiciel métier compatible DMP (justificatif : facture ou attestation de l'éditeur, la première année ou après un changement) ;",
              "disposer d'une version à jour du cahier des charges SESAM-Vitale au 31 décembre de l'année précédente ;",
              "utiliser la solution SCOR (pièces justificatives numérisées) ;",
              "atteindre au moins 70 % de feuilles de soins électroniques SESAM-Vitale ;",
              "disposer d'une messagerie sécurisée de santé.",
            ],
          },
          {
            heading: "Les indicateurs facultatifs",
            bullets: [
              "exercice coordonné (participation à une ESP, une CPTS, une MSP…) : 100 € ;",
              "équipement en appareils médicaux connectés (par exemple podomètre, dynamomètre, plateforme de stabilométrie, oxymètre de pouls, tensiomètre) : 175 € ;",
              "équipement en vidéotransmission (télésoin) : 350 €.",
            ],
            paragraphs: [
              "En additionnant les montants affichés par l'Assurance Maladie, l'aide peut donc atteindre 1 115 € par an.",
            ],
          },
          {
            heading: "Le FAMI rembourse-t-il un logiciel d'exercices ?",
            paragraphs: [
              "Pas directement. Le FAMI n'est pas le remboursement d'un logiciel précis : c'est une aide forfaitaire versée si le kiné remplit les indicateurs. Le seul indicateur lié à un logiciel concerne le logiciel métier compatible DMP (facturation, dossier), pas les logiciels de programmes d'exercices. Quand un éditeur affiche un prix « après FAMI », il compte sur cette aide pour réduire le coût de son abonnement.",
              "Avec un logiciel d'exercices gratuit comme EasyPhysio, il n'y a rien à compenser : l'aide reste disponible pour le reste du cabinet. Voir le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
          {
            heading: "FAMI 2026 : le calendrier",
            bullets: [
              "jusqu'au 31/12/2026 : être équipé de la version 1.40 addendum 8 du cahier des charges SESAM-Vitale et avoir émis au moins une facture conforme ; avoir envoyé au moins un flux SCOR dans l'année ;",
              "du 11/01/2027 au 01/03/2027 : déclarer sur amelipro, dans « Ma convention » (lien « Convention » de la rubrique « Activités ») ;",
              "deuxième trimestre 2027 : paiement, en une fois. Le détail (indicateur atteint ou non) s'affiche ensuite sur amelipro.",
            ],
            paragraphs: [
              "Les indicateurs sont appréciés au 31 décembre, sans proratisation : un logiciel compatible DMP acheté en décembre 2026 valide l'indicateur pour toute l'année.",
            ],
          },
          {
            heading: "Ce qui fait perdre l'indicateur",
            bullets: [
              "utiliser seulement le « Web DMP » : il ne valide pas l'indicateur, il faut un logiciel métier compatible DMP (ou un connecteur) et au moins une action sur un DMP dans l'année, ou déclarer l'équipement avec justificatif ;",
              "changer d'éditeur de logiciel sans renvoyer de justificatif (facture ou attestation de l'éditeur) à sa caisse ;",
              "Apicrypt en version 1 : seule la version 2 interopérable, avec la case « Interopérabilité avec l'Espace de Confiance » cochée, compte pour la messagerie sécurisée ;",
              "pour la vidéotransmission (350 €) : Skype, FaceTime, WhatsApp ou Zoom seuls ne suffisent pas, il faut une solution sécurisée dédiée ;",
              "pour l'exercice coordonné (100 €) : un groupe qualité, PAERPA, PRADO ou une sollicitation d'un DAC ne comptent pas ; une MSP, une ESP, une CPTS, au moins quatre réunions de concertation pluridisciplinaire par an ou un réseau de soins comptent.",
            ],
            paragraphs: [
              "Les deux aides télésanté (175 € et 350 €) sont versées même si les indicateurs obligatoires ne sont pas tous remplis ; les 100 € de l'exercice coordonné, non. Pour 2026, la liste des appareils connectés est : spiromètre, impédancemètre, podomètre, dynamomètre, plateforme de stabilométrie, oxymètre, stéthoscope, dermatoscope et appareil de mesure de la pression artérielle, tous connectés.",
            ],
          },
          {
            heading: "Comment le déclarer",
            paragraphs: [
              "La déclaration se fait chaque année sur amelipro, pendant la période de saisie indiquée par l'Assurance Maladie. Le guide méthodologique et le formulaire des indicateurs déclaratifs sont en lien ci-dessous. Ces informations sont générales : la page ameli.fr et votre caisse restent les références.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr : forfait d'aide à la modernisation et à l'informatisation du cabinet (masseur-kinésithérapeute), consulté le 09/12/2026", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet" },
          { label: "Assurance Maladie : guide méthodologique FAMI exercice 2026, masseurs-kinésithérapeutes (PDF, mis à jour en septembre 2026, lu le 16/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/Guide_Methodologique_FAMI_2026%20MK.pdf" },
        ],
      },
      en: {
        title: "FAMI 2026 for French physios: amounts, indicators, deadlines",
        summary: "France's FAMI pays physios €490 a year if the 5 mandatory indicators are met, plus €100 for coordinated care, €175 for connected devices and €350 for video equipment: up to €1,115. For 2026, the amelipro declaration is open from 11 January to 1 March 2027, and payment comes in the second quarter of 2027.",
        faq: [
          { q: "Does the remote-transmission aid (aide à la télétransmission) still exist for physios?", a: "Not separately: since amendment 5 to the physiotherapists' agreement (signed on 6 November 2017), the FAMI groups and replaces the former aids for remote transmission, maintenance and SCOR, according to ameli.fr. Remote transmission now counts in its mandatory indicators: at least 70% of activity billed with electronic claims, and SCOR submissions." },
          { q: "How much is the FAMI for a physio?", a: "€490 for the 5 mandatory indicators, and up to €1,115 a year with the optional ones (€100, €175 and €350), according to ameli.fr." },
          { q: "When is the FAMI paid?", a: "The year after the reference year. For FAMI 2026, the amelipro entry is open from 11/01/2027 to 01/03/2027 and payment is planned for the second quarter of 2027, according to the Assurance Maladie methodological guide (updated September 2026)." },
          { q: "When do I declare FAMI 2026 on amelipro?", a: "From 11 January to 1 March 2027, under « Ma convention » (the « Convention » link in amelipro's « Activités » section). Only DMP-compatible software, secure messaging, coordinated care and telehealth are declared; the rest is measured automatically." },
          { q: "Which SESAM-Vitale version for FAMI 2026?", a: "Version 1.40 addendum 8 of the specification, installed by 31/12/2026, with at least one compliant claim sent before that date." },
          { q: "Does FAMI pay for exercise software?", a: "Not directly: the only software indicator concerns DMP-compatible practice software. Free exercise software like EasyPhysio doesn't need it." },
        ],
        description:
          "FAMI 2026 for French physios: €490 for the 5 indicators, up to €1,115 in total. Declare on amelipro 11/01–01/03/2027, paid in Q2 2027. Common pitfalls.",
        sections: [
          {
            heading: "What is FAMI?",
            paragraphs: [
              "The FAMI (forfait d'aide à la modernisation et à l'informatisation du cabinet) is a yearly allowance from French health insurance (Assurance Maladie) to self-employed, contracted physiotherapists. It is based on indicators declared every year on amelipro, and paid the following year.",
            ],
          },
          {
            heading: "The 5 mandatory indicators: €490",
            paragraphs: ["To receive the €490 base amount, all five prerequisite indicators must be met:"],
            bullets: [
              "practice software compatible with the DMP (shared medical record), with an invoice or vendor certificate the first year or after a change;",
              "an up-to-date SESAM-Vitale specification version at 31 December of the previous year;",
              "using SCOR (digitised supporting documents);",
              "at least 70% electronic SESAM-Vitale claims;",
              "a secure health messaging service.",
            ],
          },
          {
            heading: "Optional indicators",
            bullets: [
              "coordinated care (taking part in an ESP, CPTS, MSP…): €100;",
              "connected medical devices (e.g. pedometer, dynamometer, stabilometry platform, pulse oximeter, blood-pressure monitor): €175;",
              "video-transmission equipment (telehealth): €350.",
            ],
            paragraphs: ["Adding up the amounts published by Assurance Maladie, the allowance can reach €1,115 a year."],
          },
          {
            heading: "Does FAMI pay for exercise software?",
            paragraphs: [
              "Not directly. FAMI does not reimburse a specific piece of software: it is a flat allowance paid when the physio meets the indicators. The only software indicator concerns DMP-compatible practice software (billing, records), not home exercise programme software. When a French vendor shows a price \"after FAMI\", it counts on this allowance to offset its subscription.",
              "With free exercise software such as EasyPhysio there is nothing to offset: the allowance stays available for the rest of the practice. See the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
          {
            heading: "FAMI 2026: the timeline",
            bullets: [
              "by 31/12/2026: have version 1.40 addendum 8 of the SESAM-Vitale specification and have sent at least one compliant claim; have sent at least one SCOR batch during the year;",
              "from 11/01/2027 to 01/03/2027: declare on amelipro, under « Ma convention » (the « Convention » link in the « Activités » section);",
              "second quarter of 2027: payment, in one go. The detail (each indicator met or not) then shows on amelipro.",
            ],
            paragraphs: [
              "Indicators are assessed at 31 December, with no pro-rating: DMP-compatible software bought in December 2026 counts for the whole year.",
            ],
          },
          {
            heading: "What makes you lose an indicator",
            bullets: [
              "using only the « Web DMP »: it doesn't count; you need DMP-compatible practice software (or a connector) and at least one DMP action in the year, or a declared setup with proof;",
              "changing software vendor without sending new proof (invoice or vendor certificate) to your fund;",
              "Apicrypt version 1: only the interoperable version 2, with « Interopérabilité avec l'Espace de Confiance » ticked, counts as secure messaging;",
              "for video transmission (€350): Skype, FaceTime, WhatsApp or Zoom alone are not enough; a dedicated secure solution is required;",
              "for coordinated care (€100): a quality group, PAERPA, PRADO or a DAC request don't count; an MSP, ESP, CPTS, at least four multidisciplinary meetings a year or a care network do.",
            ],
            paragraphs: [
              "The two telehealth amounts (€175 and €350) are paid even if not all mandatory indicators are met; the €100 for coordinated care is not. For 2026, the connected-device list is: spirometer, impedance meter, pedometer, dynamometer, stabilometry platform, oximeter, stethoscope, dermatoscope and blood-pressure monitor, all connected.",
            ],
          },
          {
            heading: "How to declare it",
            paragraphs: [
              "The declaration is made every year on amelipro, during the entry period set by Assurance Maladie. The methodological guide is linked below. This is general information: for your own amount, check the ameli.fr page or ask your CPAM.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr: FAMI for physiotherapists (official page, checked 09/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet" },
          { label: "Assurance Maladie: FAMI 2026 methodological guide for physiotherapists (PDF, updated September 2026, read 16/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/Guide_Methodologique_FAMI_2026%20MK.pdf" },
        ],
      },
    },
  },
  {
    slug: "application-kine",
    audience: "kine",
    published: "2026-12-24",
    updated: "2026-12-24",
    text: {
      fr: {
        title: "Quelle application pour un kiné ? 9 applications utiles, tâche par tâche",
        seoTitle: "Application kiné : 9 applis utiles, tâche par tâche (2026)",
        seoDescription: "Cotation, bilans, exercices à domicile, remplacement, anatomie : 9 applications kiné avec leur note et leur dernière mise à jour. Et ce qui remplace Kobus.",
        summary: "Aucune application ne fait tout. Pour la cotation : Ma Cotation Kiné. Pour se connecter aux services de santé : e-CPS. Pour les remplacements : Rempleo ou App'Ines. Pour les exercices à domicile : FullPhysio, ou EasyPhysio, la nôtre. Pour les bilans, Kobus s'arrête le 31 janvier 2027.",
        description: "Neuf applications utiles à un kiné libéral en France, classées par tâche, avec éditeur, note et date de mise à jour relevés le 24 décembre 2026.",
        faq: [
          {
            q: "Quelle est la meilleure application pour kiné ?",
            a: "Cela dépend de la tâche. Ma Cotation Kiné sert à trouver un code, Rempleo à trouver un remplacement, FullPhysio ou EasyPhysio à envoyer des exercices. Aucune des neuf ne remplace un logiciel de facturation."
          },
          {
            q: "Quelles applications kiné sont gratuites ?",
            a: "Les huit applications de l'App Store citées ici se téléchargent gratuitement, mais certaines vendent un abonnement ensuite. Pour les exercices à domicile, voir [les offres gratuites et leurs limites](/guides/logiciel-exercices-kine-gratuit)."
          },
          {
            q: "Kobus existe-t-il encore ?",
            a: "Oui, jusqu'au 31 janvier 2027. Cegedim Santé, son éditeur, oriente ses utilisateurs vers Maiia Bilan et conseille d'exporter bilans et factures avant cette date."
          },
          {
            q: "Je suis patient : quelle application utiliser ?",
            a: "Celle que votre kiné utilise, car c'est lui qui choisit les exercices. En attendant, voir [comment faire ses exercices de kiné à la maison](/guides/exercices-kine-a-la-maison)."
          }
        ],
        sections: [
          {
            heading: "Les neuf applications, par tâche",
            paragraphs: [
              "Notes et dates lues sur l'App Store français le 24 décembre 2026. EasyPhysio est notre application, placée en dernier. Elle s'ouvre dans le navigateur : elle n'a donc pas de note App Store."
            ],
            table: {
              columns: [
                "Pour quoi faire",
                "Application",
                "Éditeur",
                "Note (avis)",
                "Mise à jour"
              ],
              rows: [
                [
                  "Suivre l'Ordre, joindre son conseil départemental",
                  "[Mon appli Kiné](https://apps.apple.com/fr/app/mon-appli-kin%C3%A9/id6470662141)",
                  "Conseil national de l'Ordre",
                  "3,6 (12)",
                  "08/12/2026"
                ],
                [
                  "Se connecter aux services de santé",
                  "[e-CPS](https://apps.apple.com/fr/app/e-cps/id1469033607)",
                  "Agence du Numérique en Santé",
                  "2,6 (641)",
                  "30/07/2026"
                ],
                [
                  "Trouver un code de facturation",
                  "[Ma Cotation Kiné](https://apps.apple.com/fr/app/ma-cotation-kin%C3%A9/id6478313137)",
                  "FFMKR",
                  "3,6 (31)",
                  "05/11/2026"
                ],
                [
                  "Remplacement, collaboration, cession",
                  "[Rempleo](https://apps.apple.com/fr/app/rempleo-recrutement-kin%C3%A9/id1400554101)",
                  "MyRempla",
                  "4,8 (751)",
                  "16/12/2026"
                ],
                [
                  "Remplacement et emploi, tous soignants",
                  "[App'Ines](https://apps.apple.com/fr/app/appines-recrutement-sant%C3%A9/id1439768840)",
                  "App'Ines",
                  "4,8 (372)",
                  "21/12/2026"
                ],
                [
                  "Montrer l'anatomie en 3D",
                  "[Complete Anatomy](https://apps.apple.com/fr/app/complete-anatomy-pour-iphone/id1309253074)",
                  "3D4Medical",
                  "4,4 (163)",
                  "09/12/2026"
                ],
                [
                  "Montrer l'anatomie en 3D",
                  "[Anatomie - Atlas 3D](https://apps.apple.com/fr/app/anatomie-atlas-3d/id1034069206)",
                  "Catfish Animation Studio",
                  "4,5 (995)",
                  "23/11/2026"
                ],
                [
                  "Exercices à domicile et formation",
                  "[FullPhysio](https://apps.apple.com/fr/app/fullphysio-kin%C3%A9-r%C3%A9%C3%A9ducation/id6504520443)",
                  "Fullphysio",
                  "4,8 (29)",
                  "16/12/2026"
                ],
                [
                  "Exercices à domicile, séances faites et douleur",
                  "[EasyPhysio](/fonctionnalites) (nous)",
                  "EasyPhysio",
                  "Site web",
                  "En continu"
                ]
              ]
            }
          },
          {
            heading: "Kobus s'arrête le 31 janvier 2027 : que faire de vos bilans",
            paragraphs: [
              "Cegedim Santé l'écrit sur [sa page de transition](https://www.cegedim-sante.com/lp-maiia-bilan-kobus/) : l'accès reste ouvert jusqu'au 31 janvier 2027. L'éditeur propose de passer à Maiia Bilan, qui fonctionne dans le navigateur, et annonce que les trames personnalisées y seront transférées."
            ],
            bullets: [
              "exportez vos bilans et vos factures depuis votre espace client, même si vous passez à Maiia Bilan ;",
              "ouvrez deux ou trois fichiers exportés pour vérifier qu'ils sont lisibles ;",
              "demandez à l'éditeur ce que deviennent les anciens bilans : la page parle des trames, pas des dossiers ;",
              "demandez le prix par écrit : il n'est pas affiché sur cette page."
            ]
          },
          {
            heading: "En attendant de choisir un outil de bilan",
            paragraphs: [
              "Une [fiche de bilan à imprimer ou à remplir dans Word](/guides/fiche-bilan-kine-pdf) dépanne sans compte ni abonnement. EasyPhysio ne rédige pas de bilan kiné : il ne remplace pas Kobus."
            ]
          },
          {
            heading: "Exercices à domicile : ce qui change d'une application à l'autre",
            paragraphs: [
              "Presque toutes envoient des vidéos. La différence se voit après l'envoi : savez-vous si le patient a fait sa séance, et si elle a fait mal ?",
              "Côté prix, FullPhysio affiche 25 € par mois, avec une version gratuite limitée à 3 patients. EasyPhysio ne coûte rien au kiné ; le patient qui souscrit paie son accès. Les autres sont dans [le comparatif des 12 logiciels](/guides/comparatif-logiciel-exercices-kine)."
            ]
          },
          {
            heading: "Trois vérifications avant d'installer",
            paragraphs: [],
            bullets: [
              "la date de mise à jour : nous avons écarté deux applications pour kinés encore téléchargeables, sans mise à jour depuis 2019 et 2022 ;",
              "le vrai prix : « gratuit » décrit le téléchargement. Cherchez la ligne « Achats intégrés » et la page de prix de l'éditeur ;",
              "les données de vos patients : dès que vous saisissez un nom et un motif, demandez [qui héberge et avec quel certificat HDS](/guides/appli-kine-hebergement-hds). Une application d'anatomie n'en a pas besoin."
            ]
          },
          {
            heading: "Comment cette liste a été faite",
            paragraphs: [
              "Nous avons gardé des applications en français ou très utilisées, mises à jour en 2026, chacune pour une tâche précise d'un cabinet libéral. Nous ne les avons pas toutes testées au cabinet, et personne n'a payé pour y figurer. Les notes viennent de l'App Store ; celles d'Android peuvent différer. Une note sur 12 avis dit peu de chose."
            ]
          }
        ],
        sources: [
          {
            label: "App Store France : pages des huit applications, lues le 24/12/2026",
            url: "https://apps.apple.com/fr/app/mon-appli-kin%C3%A9/id6470662141"
          },
          {
            label: "Cegedim Santé : de Kobus vers Maiia Bilan, lu le 24/12/2026",
            url: "https://www.cegedim-sante.com/lp-maiia-bilan-kobus/"
          },
          {
            label: "Agence du Numérique en Santé : e-CPS",
            url: "https://esante.gouv.fr/produits-services/e-cps"
          }
        ]
      },
      en: {
        title: "Which apps do physios in France use? 9 useful ones, job by job",
        seoTitle: "Physio apps in France: 9 useful ones, job by job (2026)",
        seoDescription: "Billing codes, assessments, home exercises, locum work, anatomy: 9 apps for physios working in France, with ratings and last update. Plus the end of Kobus.",
        summary: "No single app does everything. For billing codes: Ma Cotation Kiné. To log in to French health services: e-CPS. For locum work: Rempleo or App'Ines. For home exercises: FullPhysio, or EasyPhysio, which is ours. For assessments, Kobus stops on 31 January 2027.",
        description: "Nine apps useful to a self-employed physio in France, sorted by job, with publisher, rating and last update read on 24 December 2026.",
        faq: [
          {
            q: "What is the best app for a physio in France?",
            a: "It depends on the job. Ma Cotation Kiné finds a billing code, Rempleo finds locum work, FullPhysio or EasyPhysio sends exercises. None of the nine replaces billing software."
          },
          {
            q: "Which of these apps are free?",
            a: "The eight App Store apps listed here are free to download, but some then sell a subscription. For home exercises, see [the free offers and their limits](/guides/logiciel-exercices-kine-gratuit)."
          },
          {
            q: "Is Kobus still available?",
            a: "Yes, until 31 January 2027. Its publisher, Cegedim Santé, points users to Maiia Bilan and advises exporting assessments and invoices before that date."
          },
          {
            q: "I am a patient: which app should I use?",
            a: "The one your physio uses, because they choose the exercises. Meanwhile, see [how to do your physio exercises at home](/guides/exercices-kine-a-la-maison)."
          }
        ],
        sections: [
          {
            heading: "The nine apps, by job",
            paragraphs: [
              "Ratings and dates read on the French App Store on 24 December 2026. EasyPhysio is our app, listed last. It opens in the browser, so it has no App Store rating."
            ],
            table: {
              columns: [
                "Job",
                "App",
                "Publisher",
                "Rating (reviews)",
                "Last update"
              ],
              rows: [
                [
                  "News from the French regulator, finding your local council",
                  "[Mon appli Kiné](https://apps.apple.com/fr/app/mon-appli-kin%C3%A9/id6470662141)",
                  "Conseil national de l'Ordre",
                  "3.6 (12)",
                  "8 Dec 2026"
                ],
                [
                  "Logging in to French health services",
                  "[e-CPS](https://apps.apple.com/fr/app/e-cps/id1469033607)",
                  "Agence du Numérique en Santé",
                  "2.6 (641)",
                  "30 Jul 2026"
                ],
                [
                  "Finding a billing code",
                  "[Ma Cotation Kiné](https://apps.apple.com/fr/app/ma-cotation-kin%C3%A9/id6478313137)",
                  "FFMKR",
                  "3.6 (31)",
                  "5 Nov 2026"
                ],
                [
                  "Locum, associate and practice-sale listings",
                  "[Rempleo](https://apps.apple.com/fr/app/rempleo-recrutement-kin%C3%A9/id1400554101)",
                  "MyRempla",
                  "4.8 (751)",
                  "16 Dec 2026"
                ],
                [
                  "Locum work and jobs, all health professions",
                  "[App'Ines](https://apps.apple.com/fr/app/appines-recrutement-sant%C3%A9/id1439768840)",
                  "App'Ines",
                  "4.8 (372)",
                  "21 Dec 2026"
                ],
                [
                  "Showing anatomy in 3D",
                  "[Complete Anatomy](https://apps.apple.com/fr/app/complete-anatomy-pour-iphone/id1309253074)",
                  "3D4Medical",
                  "4.4 (163)",
                  "9 Dec 2026"
                ],
                [
                  "Showing anatomy in 3D",
                  "[Anatomie - Atlas 3D](https://apps.apple.com/fr/app/anatomie-atlas-3d/id1034069206)",
                  "Catfish Animation Studio",
                  "4.5 (995)",
                  "23 Nov 2026"
                ],
                [
                  "Home exercises and training",
                  "[FullPhysio](https://apps.apple.com/fr/app/fullphysio-kin%C3%A9-r%C3%A9%C3%A9ducation/id6504520443)",
                  "Fullphysio",
                  "4.8 (29)",
                  "16 Dec 2026"
                ],
                [
                  "Home exercises, sessions done and pain",
                  "[EasyPhysio](/fonctionnalites) (us)",
                  "EasyPhysio",
                  "Website",
                  "Continuous"
                ]
              ]
            }
          },
          {
            heading: "Kobus stops on 31 January 2027: what to do with your assessments",
            paragraphs: [
              "Cegedim Santé says so on [its transition page](https://www.cegedim-sante.com/lp-maiia-bilan-kobus/): access stays open until 31 January 2027. It offers a move to Maiia Bilan, which runs in the browser, and says custom assessment templates will be transferred."
            ],
            bullets: [
              "export your assessments and invoices from your account, even if you move to Maiia Bilan;",
              "open two or three exported files to check they are readable;",
              "ask the publisher what happens to past assessments: the page mentions templates, not records;",
              "ask for the price in writing: it is not shown on that page."
            ]
          },
          {
            heading: "While you choose an assessment tool",
            paragraphs: [
              "An [assessment form to print or fill in with Word](/guides/fiche-bilan-kine-pdf) will do for now, with no account or subscription. EasyPhysio does not write physio assessments, so it does not replace Kobus."
            ]
          },
          {
            heading: "Home exercises: how the apps differ",
            paragraphs: [
              "Nearly all of them send videos. The difference shows afterwards: do you know whether the patient did the session, and whether it hurt?",
              "On price, FullPhysio shows €25 a month, with a free version limited to 3 patients. EasyPhysio costs the physio nothing; the patient who subscribes pays for access. The others are in [the comparison of 12 programs](/guides/comparatif-logiciel-exercices-kine)."
            ]
          },
          {
            heading: "Three checks before you install",
            paragraphs: [],
            bullets: [
              "the last update: we left out two physio apps that can still be downloaded but have not been updated since 2019 and 2022;",
              "the real price: \"free\" describes the download. Look for the \"In-App Purchases\" line and the publisher's price page;",
              "your patients' data: as soon as you type a name and a reason for care, ask [who hosts it and under which HDS certificate](/guides/appli-kine-hebergement-hds). An anatomy app does not need one."
            ]
          },
          {
            heading: "How this list was made",
            paragraphs: [
              "We kept apps that are in French or widely used, updated in 2026, each with a precise job in a self-employed practice. We have not tested them all in a clinic, and nobody paid to be listed. Ratings come from the App Store; Android ratings may differ. A rating based on 12 reviews says little."
            ]
          }
        ],
        sources: [
          {
            label: "App Store France: pages of the eight apps, read on 24/12/2026",
            url: "https://apps.apple.com/fr/app/mon-appli-kin%C3%A9/id6470662141"
          },
          {
            label: "Cegedim Santé: from Kobus to Maiia Bilan (in French), read on 24/12/2026",
            url: "https://www.cegedim-sante.com/lp-maiia-bilan-kobus/"
          },
          {
            label: "Agence du Numérique en Santé: e-CPS (in French)",
            url: "https://esante.gouv.fr/produits-services/e-cps"
          }
        ]
      },
    },
  },
  {
    slug: "appli-kine-hebergement-hds",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Quelle application kiné est hébergée HDS ? Comment le vérifier",
        seoTitle: "Application kiné hébergée HDS : comment vérifier (2026)",
        summary: "Pour suivre ses patients entre les séances (exercices faits, douleur, messages), EasyPhysio, notre application, est hébergée en France chez Scalingo, certifié HDS 2.0. Pour une autre application, demandez le nom de l'hébergeur et cherchez-le dans la liste officielle de l'Agence du Numérique en Santé. Depuis le 16 mai 2026, seule la version 2.0 compte.",
        faq: [
          {
            q: "Quelle application hébergée HDS pour suivre ses patients entre les séances ?",
            a: "Neuf applications annoncent un hébergement HDS dans le tableau de cette page, dont Andrew, Axomove, KineHub et la nôtre, EasyPhysio, gratuite pour le kiné. Vérifiez le nom de l'hébergeur avant de choisir."
          },
          {
            q: "Comment vérifier qu'un logiciel est hébergé HDS ?",
            a: "Demandez le nom de l'hébergeur à l'éditeur, puis cherchez-le dans la liste publiée par l'Agence du Numérique en Santé. Elle indique les activités couvertes et la version du certificat."
          },
          {
            q: "Un certificat HDS version 1.1 est-il encore valable ?",
            a: "Non, pas depuis le 16 mai 2026 : seuls les hébergeurs certifiés en version 2.0 peuvent continuer à héberger des données de santé pour des tiers."
          },
          {
            q: "Où sont hébergées les données d'EasyPhysio ?",
            a: "En France, chez Scalingo, certifié HDS 2.0 (certificat LNE n° 38436-2, valable jusqu'au 11 septembre 2028)."
          }
        ],
        description: "Depuis le 16 mai 2026, seule la certification HDS 2.0 est valable. Comment vérifier en 3 minutes l'hébergeur d'un logiciel kiné, et les questions à poser.",
        sections: [
          {
            heading: "Vérifier un logiciel en trois étapes",
            paragraphs: [
              "Le mot « HDS » sur un site ne prouve rien : c'est l'hébergeur qui est certifié, rarement l'éditeur."
            ],
            bullets: [
              "demandez à l'éditeur le nom exact de la société qui héberge les données ;",
              "cherchez ce nom dans la [liste des hébergeurs certifiés](https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies) : elle indique les activités couvertes et la version du certificat ;",
              "si la version affichée n'est pas la 2.0, demandez le certificat en cours et sa date de fin."
            ]
          },
          {
            heading: "Ce qui a changé en 2026",
            paragraphs: [
              "Le 16 mai 2026, la période de transition s'est terminée. L'Agence du Numérique en Santé l'avait annoncé sans dérogation possible : au-delà, seuls les hébergeurs certifiés en version 2.0 peuvent continuer à héberger des données de santé pour le compte de tiers.",
              "Une version 2.1 a été annoncée pour l'automne 2026. Elle renforce la transparence : le contrat doit dire si l'hébergeur est soumis à une loi d'un pays hors de l'Union européenne, et un simple accès à distance depuis l'étranger compte comme un transfert."
            ]
          },
          {
            heading: "Les six activités du certificat",
            paragraphs: [
              "Un hébergeur peut n'être certifié que pour une partie. Un logiciel s'appuie en général sur plusieurs de ces activités."
            ],
            table: {
              columns: ["N°", "Activité (liste officielle)", "En clair"],
              rows: [
                ["1", "Sites physiques", "Le bâtiment et les salles"],
                ["2", "Infrastructure matérielle", "Les machines"],
                ["3", "Infrastructure virtuelle", "Les serveurs virtuels loués"],
                ["4", "Plateforme d'hébergement", "L'environnement où tourne le logiciel"],
                ["5", "Administration et exploitation", "Les personnes qui le font fonctionner"],
                ["6", "Sauvegarde", "Les copies de secours et l'archivage"]
              ]
            }
          },
          {
            heading: "Cinq questions à poser à un éditeur",
            paragraphs: [
              "Les réponses tiennent en un e-mail. Une réponse vague est une réponse."
            ]
          },
          {
            heading: "Nos réponses, pour EasyPhysio",
            paragraphs: ["Les mêmes questions, posées à nous-mêmes :"],
            bullets: [
              "hébergeur : Scalingo, en France, dans son offre HDS ;",
              "certificat : HDS version 2.0, n° 38436-2, délivré par le LNE, valable du 12 septembre 2025 au 11 septembre 2028 ;",
              "cloisonnement : la base de données empêche un kiné de voir les patients d'un autre ;",
              "le patient donne son accord explicite, peut exporter ses données ou supprimer son compte ;",
              "les données ne sont ni revendues ni utilisées pour de la publicité."
            ]
          },
          {
            heading: "Applications de suivi entre les séances : ce que disent leurs sites",
            paragraphs: [
              "Huit applications utilisées par des kinés en France et la nôtre, d'après leurs pages publiques lues le 23 décembre 2026. Nous n'avons pas contrôlé leurs certificats : demandez le nom de l'hébergeur, puis cherchez-le dans la liste officielle."
            ],
            table: {
              columns: [
                "Application",
                "Ce que dit l'éditeur",
                "Lieu annoncé"
              ],
              rows: [
                [
                  "EasyPhysio",
                  "Scalingo, certifié HDS 2.0 (certificat n° 38436-2)",
                  "France"
                ],
                [
                  "Andrew",
                  "Hébergement et exploitation certifiés HDS",
                  "France"
                ],
                [
                  "Axomove",
                  "Hébergeur certifié HDS et ISO 27001",
                  "France"
                ],
                [
                  "KineHub",
                  "Serveurs certifiés HDS",
                  "France"
                ],
                [
                  "MonAssistantKiné",
                  "Hébergeur certifié HDS",
                  "France"
                ],
                [
                  "Physiom",
                  "Hébergeurs certifiés HDS",
                  "France et Europe"
                ],
                [
                  "FullPhysio",
                  "Certification HDS",
                  "Union européenne"
                ],
                [
                  "Hexfit",
                  "Conforme HDS, sur AWS",
                  "Europe pour les comptes européens"
                ],
                [
                  "Kinevolu",
                  "Hébergement certifié HDS",
                  "Non précisé sur la page lue"
                ]
              ]
            }
          },
          {
            heading: "Et les logiciels étrangers ?",
            paragraphs: [
              "Nous avons relevé les réponses publiques de quelques-uns : [Physitrack](/guides/alternative-physitrack) (Francfort), [Wibbi](/guides/alternative-wibbi-physiotec) (Allemagne), [Rehab My Patient](/guides/alternative-rehab-my-patient) (Londres). Le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) ajoute les prix.",
              "Ce texte résume des pages publiques à une date donnée ; ce n'est pas un conseil juridique. La règle figure à l'article L.1111-8 du Code de la santé publique."
            ]
          }
        ],
        sources: [
          {
            label: "KineHub : hébergement des données (page lue le 23/12/2026)",
            url: "https://kinehub.fr"
          },
          {
            label: "Kinevolu : hébergement des données (page lue le 23/12/2026)",
            url: "https://kinevolu.fr"
          },
          {
            label: "Physiom : hébergement des données (page lue le 23/12/2026)",
            url: "https://physiom.tech"
          },
          {
            label: "Andrew : hébergement des données (page lue le 23/12/2026)",
            url: "https://andrewapp.com"
          },
          {
            label: "FullPhysio : hébergement des données (page lue le 23/12/2026)",
            url: "https://fullphysio.com"
          },
          {
            label: "Axomove : hébergement des données (page lue le 23/12/2026)",
            url: "https://axomove.com"
          },
          {
            label: "MonAssistantKiné : hébergement des données (page lue le 23/12/2026)",
            url: "https://monassistantkine.fr"
          },
          {
            label: "Hexfit : hébergement des données (page lue le 23/12/2026)",
            url: "https://hexfit.com"
          },
          {
            label: "Agence du Numérique en Santé : liste des hébergeurs certifiés HDS (consultée le 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies"
          },
          {
            label: "Agence du Numérique en Santé : fin de la transition vers HDS 2.0 (20/11/2025)",
            url: "https://esante.gouv.fr/actualites/certification-hds-six-mois-pour-etre-pret"
          },
          {
            label: "Agence du Numérique en Santé : ce que change HDS 2.1 (15/07/2026)",
            url: "https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant"
          },
          {
            label: "LNE : certificat HDS 2.0 de Scalingo, n° 38436-2",
            url: "https://cdn.scalingo.com/documents/20250912-scalingo-hds-lne-certificate-38436-rev2.pdf"
          }
        ]
      },
      en: {
        title: "Which physio apps are HDS-hosted in France? How to check",
        seoTitle: "HDS-hosted physio apps in France: how to check (2026)",
        summary: "For following patients between sessions (exercises done, pain, messages), EasyPhysio, our app, is hosted in France by Scalingo, which is HDS 2.0 certified. For any other app, ask for the host's name and look it up in the official list of the Agence du Numérique en Santé. Since 16 May 2026, only version 2.0 counts.",
        faq: [
          {
            q: "Which HDS-hosted app can I use to follow patients between sessions?",
            a: "Nine apps state HDS hosting in the table on this page, including Andrew, Axomove, KineHub and ours, EasyPhysio, which is free for the physio. Check the host's name before you choose."
          },
          {
            q: "How do I check that software is HDS-hosted?",
            a: "Ask the vendor for the host's name, then look it up in the list published by the Agence du Numérique en Santé. It shows the activities covered and the certificate version."
          },
          {
            q: "Is an HDS version 1.1 certificate still valid?",
            a: "No, not since 16 May 2026: only hosts certified to version 2.0 may continue hosting health data for others."
          },
          {
            q: "Where is EasyPhysio's data hosted?",
            a: "In France, with Scalingo, certified HDS 2.0 (LNE certificate no. 38436-2, valid until 11 September 2028)."
          }
        ],
        description: "Since 16 May 2026 only HDS 2.0 certificates are valid in France. How to check a physio app's host in 3 minutes, and the questions to ask.",
        seoDescription:
          "HDS hosting for physio apps in France: since 16 May 2026 only HDS 2.0 certificates are valid. How to check a host in 3 minutes, and what to ask the vendor.",
        sections: [
          {
            heading: "Check a vendor in three steps",
            paragraphs: [
              "The word \"HDS\" on a website proves nothing: it is the host that is certified, rarely the software company."
            ],
            bullets: [
              "ask the vendor for the exact name of the company hosting the data;",
              "look that name up in the [list of certified hosts](https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies): it shows the activities covered and the certificate version;",
              "if the version shown is not 2.0, ask for the current certificate and its end date."
            ]
          },
          {
            heading: "What changed in 2026",
            paragraphs: [
              "The transition period ended on 16 May 2026. The Agence du Numérique en Santé had announced it with no exemption: after that date, only hosts certified to version 2.0 may continue hosting health data for others.",
              "A version 2.1 was announced for autumn 2026. It adds transparency: the contract must say whether the host is subject to a law from outside the European Union, and mere remote access from abroad counts as a transfer."
            ]
          },
          {
            heading: "The six activities on the certificate",
            paragraphs: [
              "A host may be certified for only some of them. Software usually relies on several."
            ],
            table: {
              columns: [
                "No.",
                "Activity (official list)",
                "In plain words"
              ],
              rows: [
                ["1", "Physical sites", "The building and rooms"],
                ["2", "Hardware infrastructure", "The machines"],
                ["3", "Virtual infrastructure", "Rented virtual servers"],
                ["4", "Hosting platform", "The environment the software runs in"],
                ["5", "Administration and operation", "The people who keep it running"],
                ["6", "Backup", "Safety copies and archiving"]
              ]
            }
          },
          {
            heading: "Five questions to ask a vendor",
            paragraphs: [
              "The answers fit in one email. A vague answer is an answer."
            ]
          },
          {
            heading: "Our answers, for EasyPhysio",
            paragraphs: ["The same questions, put to ourselves:"],
            bullets: [
              "host: Scalingo, in France, on its HDS offer;",
              "certificate: HDS version 2.0, no. 38436-2, issued by LNE, valid from 12 September 2025 to 11 September 2028;",
              "separation: the database itself stops one physio from seeing another's patients;",
              "the patient gives explicit consent and can export their data or delete their account;",
              "data is neither resold nor used for advertising."
            ]
          },
          {
            heading: "Apps for follow-up between sessions: what their sites say",
            paragraphs: [
              "Eight apps used by physios in France, and ours, based on their public pages read on 23 December 2026. We have not checked their certificates: ask for the host's name, then look it up in the official list."
            ],
            table: {
              columns: [
                "App",
                "What the vendor says",
                "Stated location"
              ],
              rows: [
                [
                  "EasyPhysio",
                  "Scalingo, HDS 2.0 certified (certificate no. 38436-2)",
                  "France"
                ],
                [
                  "Andrew",
                  "HDS-certified hosting and operation",
                  "France"
                ],
                [
                  "Axomove",
                  "Host certified HDS and ISO 27001",
                  "France"
                ],
                [
                  "KineHub",
                  "HDS-certified servers",
                  "France"
                ],
                [
                  "MonAssistantKiné",
                  "HDS-certified host",
                  "France"
                ],
                [
                  "Physiom",
                  "HDS-certified hosts",
                  "France and Europe"
                ],
                [
                  "FullPhysio",
                  "HDS certification",
                  "European Union"
                ],
                [
                  "Hexfit",
                  "HDS compliant, on AWS",
                  "Europe for European accounts"
                ],
                [
                  "Kinevolu",
                  "HDS-certified hosting",
                  "Not stated on the page we read"
                ]
              ]
            }
          },
          {
            heading: "What about foreign software?",
            paragraphs: [
              "We noted the public answers of a few vendors: [Physitrack](/guides/alternative-physitrack) (Frankfurt), [Wibbi](/guides/alternative-wibbi-physiotec) (Germany), [Rehab My Patient](/guides/alternative-rehab-my-patient) (London). The [exercise software comparison](/guides/comparatif-logiciel-exercices-kine) adds prices.",
              "This summarises public pages at a given date; it is not legal advice. The rule is in article L.1111-8 of the French Public Health Code."
            ]
          }
        ],
        sources: [
          {
            label: "KineHub: data hosting (page read on 23/12/2026)",
            url: "https://kinehub.fr"
          },
          {
            label: "Kinevolu: data hosting (page read on 23/12/2026)",
            url: "https://kinevolu.fr"
          },
          {
            label: "Physiom: data hosting (page read on 23/12/2026)",
            url: "https://physiom.tech"
          },
          {
            label: "Andrew: data hosting (page read on 23/12/2026)",
            url: "https://andrewapp.com"
          },
          {
            label: "FullPhysio: data hosting (page read on 23/12/2026)",
            url: "https://fullphysio.com"
          },
          {
            label: "Axomove: data hosting (page read on 23/12/2026)",
            url: "https://axomove.com"
          },
          {
            label: "MonAssistantKiné: data hosting (page read on 23/12/2026)",
            url: "https://monassistantkine.fr"
          },
          {
            label: "Hexfit: data hosting (page read on 23/12/2026)",
            url: "https://hexfit.com"
          },
          {
            label: "Agence du Numérique en Santé: list of HDS-certified hosts (checked 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies"
          },
          {
            label: "Agence du Numérique en Santé: end of the move to HDS 2.0 (20/11/2025)",
            url: "https://esante.gouv.fr/actualites/certification-hds-six-mois-pour-etre-pret"
          },
          {
            label: "Agence du Numérique en Santé: what HDS 2.1 changes (15/07/2026)",
            url: "https://esante.gouv.fr/actualites/referentiel-hds-v21-les-evolutions-anticiper-des-maintenant"
          },
          {
            label: "LNE: Scalingo's HDS 2.0 certificate, no. 38436-2",
            url: "https://cdn.scalingo.com/documents/20250912-scalingo-hds-lne-certificate-38436-rev2.pdf"
          }
        ]
      }
    },
  },
  // Guide patient « question précise » (2026-12-06) : Search Console montrait
  // déjà easyphysio.fr en position 5 sur « remboursement seance kine » et 9 sur
  // « kiné tiers payant ». Chiffres d'ameli.fr / service-public.gouv.fr, avec
  // leur date ; à relire si les tarifs changent.
  {
    slug: "remboursement-seance-kine",
    audience: "patient",
    tool: "refund",
    published: "2026-12-06",
    updated: "2026-12-26",
    text: {
      fr: {
        title: "Remboursement kiné (physiothérapie) : 60 %, mutuelle, tiers payant",
        seoTitle:
          "Remboursement kiné 2026 : 60 %, mutuelle, tiers payant",
        summary: "Une séance de kiné est remboursée à 60 % sur le tarif conventionnel (10,74 € sur 17,90 € en 2026), moins 1 € de franchise ; le taux passe à 80 % avec l'Aspa et à 100 % en ALD. Le calculateur ci-dessous estime votre reste à charge.",
        faq: [
          {
            q: "Combien rembourse la Sécu pour une séance de kiné ?",
            a: "60 % du tarif conventionnel : par exemple 10,74 € pour une séance à 17,90 € (entorse de la cheville, NGAP en vigueur au 06/11/2026). Une franchise de 1 € par séance est retenue."
          },
          {
            q: "Quel est le prix d'une séance de kiné ?",
            a: "La plupart des séances valent entre 17,66 € et 17,97 € au tarif conventionnel en 2026. Le détail : [prix d'une séance de kiné en 2026](/guides/prix-seance-kine)."
          },
          {
            q: "La mutuelle rembourse-t-elle le reste ?",
            a: "Elle peut prendre en charge les 40 % restants (ticket modérateur), selon votre contrat. Elle ne rembourse pas la franchise médicale."
          },
          {
            q: "Peut-on ne rien avancer chez le kiné ?",
            a: "Avec le tiers payant, l'Assurance Maladie paie directement le kiné. Il s'applique d'office notamment en ALD, en accident du travail ou pendant l'assurance maternité."
          }
        ],
        description: "Remboursement d'une séance de kiné en 2026 : 60 % en général, 80 % avec l'Aspa, 100 % en ALD. Ce qui reste à payer sur 10 séances, cas par cas.",
        seoDescription:
          "Remboursement d'une séance de kiné en 2026 : 60 % en général, 80 % avec l'Aspa, 100 % en ALD. Ce qui reste à votre charge sur 10 séances, cas par cas.",
        sections: [
          {
            heading: "Combien reste-t-il à payer sur 10 séances ?",
            paragraphs: [
              "Exemple : 10 séances de rééducation d'une entorse de la cheville à 17,90 €, soit 179 €, sans dépassement d'honoraires. La dernière colonne suppose une mutuelle qui couvre tout le ticket modérateur."
            ],
            table: {
              columns: ["Votre situation", "Remboursé par l'Assurance Maladie", "Reste pour vous"],
              rows: [
                ["Cas général (60 %)", "97,40 € (107,40 € moins 10 € de franchise)", "81,60 € sans mutuelle, 10 € avec"],
                ["Aspa ou FSV (80 %)", "133,20 € (143,20 € moins 10 €)", "45,80 € sans mutuelle, 10 € avec"],
                ["Séances liées à une ALD (100 %)", "169 € (179 € moins 10 €)", "10 €"],
                ["Grossesse, dès le 1er jour du 6e mois (100 %)", "179 €, pas de franchise", "0 €"],
                ["Enfant ou adolescent mineur (60 %)", "107,40 €, pas de franchise", "71,60 € sans mutuelle, 0 € avec"]
              ]
            }
          },
          {
            heading: "Pourquoi 1 € vous reste, même à 100 %",
            paragraphs: [
              "La franchise médicale est de 1 € par acte paramédical, dans la limite de 4 € par jour et de 70 € par an. Elle est retirée de vos remboursements, et la mutuelle ne la rembourse presque jamais. L'ALD n'en dispense pas.",
              "En sont dispensés notamment les mineurs, les femmes enceintes à partir du 6e mois et jusqu'au 12e jour après l'accouchement, et les bénéficiaires de la complémentaire santé solidaire ou de l'aide médicale de l'État."
            ]
          },
          {
            heading: "Lire son relevé de remboursement",
            paragraphs: ["Sur votre compte ameli, une séance à 17,90 € se lit ainsi :"],
            bullets: [
              "montant payé : 17,90 € ;",
              "base de remboursement : 17,90 €, le tarif conventionnel ;",
              "taux : 60 %, soit 10,74 € ;",
              "franchise : moins 1 €, donc 9,74 € versés ;",
              "part de la mutuelle : jusqu'à 7,16 €, versés à part selon votre contrat."
            ]
          },
          {
            heading: "Si le remboursement est plus bas que prévu",
            paragraphs: ["Trois causes fréquentes :"],
            bullets: [
              "un dépassement d'honoraires : il n'est pas remboursé par l'Assurance Maladie, parfois par la mutuelle ;",
              "des franchises en retard, retirées en une fois après un mois de médicaments ou de tiers payant ;",
              "une ordonnance qui manque : voir [combien de temps une ordonnance de kiné est valable](/guides/ordonnance-kine-validite-nombre-seances)."
            ]
          },
          {
            heading: "Payer ou ne pas avancer",
            paragraphs: [
              "Avec le tiers payant, vous n'avancez pas la part de l'Assurance Maladie. Il est automatique dans certains cas, et proposé dans d'autres : tout est dans [kiné et tiers payant](/guides/kine-tiers-payant). Pour le prix de départ selon votre motif (dos, genou, périnée…), voir [le prix d'une séance de kiné](/guides/prix-seance-kine).",
              "Le régime local d'Alsace-Moselle a ses propres taux, à lire sur ameli.fr. Une application d'[exercices à la maison](/guides/exercices-kine-a-la-maison) comme EasyPhysio n'est pas remboursée. Montants relevés le 20 décembre 2026 : votre caisse reste la référence."
            ]
          }
        ],
        sources: [
          {
            label: "ameli.fr : tableaux des taux de remboursement (page du 30/09/2026, consultée le 20/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement"
          },
          {
            label: "service-public.gouv.fr : ticket modérateur et franchises (vérifié le 01/10/2026)",
            url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165"
          },
          {
            label: "service-public.gouv.fr : tiers payant (vérifié le 30/10/2026)",
            url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167"
          }
        ]
      },
      en: {
        title: "Is physiotherapy reimbursed in France? 60%, mutuelle and tiers payant",
        seoTitle: "Is physiotherapy reimbursed in France? 60% and mutuelle",
        summary: "In France, a physio session is reimbursed at 60% of the agreed rate (€10.74 of €17.90 in 2026), minus a €1 deductible; the rate rises to 80% with Aspa and 100% for a long-term condition (ALD). The calculator below estimates what you pay.",
        faq: [
          {
            q: "How much does French health insurance reimburse for a physio session?",
            a: "60% of the contracted rate: e.g. €10.74 for a €17.90 session (ankle sprain, NGAP in force on 06/11/2026). A €1 deductible per session is withheld."
          },
          {
            q: "How much is a physio session in France?",
            a: "Most sessions cost €17.66 to €17.97 at the agreed rate in 2026. Details: [cost of a physio session in 2026](/guides/prix-seance-kine)."
          },
          {
            q: "Does the mutuelle cover the rest?",
            a: "It may cover the remaining 40% (ticket modérateur), depending on your contract. It can't cover the medical deductible."
          },
          {
            q: "Can I avoid paying upfront?",
            a: "With tiers payant, health insurance pays the physio directly. It applies automatically for long-term conditions (ALD), work accidents or maternity insurance."
          }
        ],
        description: "Physio reimbursement in France in 2026: 60% in general, 80% with Aspa, 100% for long-term illness. What you pay on 10 sessions, case by case.",
        seoDescription:
          "Physiotherapy reimbursement in France in 2026: 60% in general, 80% with Aspa, 100% for a long-term illness. What you pay yourself on 10 sessions, by case.",
        sections: [
          {
            heading: "What do you pay on 10 sessions?",
            paragraphs: [
              "Example: 10 rehab sessions for an ankle sprain at €17.90, so €179, with no extra fee. The last column assumes a top-up insurer that covers the whole ticket modérateur."
            ],
            table: {
              columns: ["Your situation", "Paid by the health insurance", "Left for you"],
              rows: [
                ["General case (60%)", "€97.40 (€107.40 minus €10 deductible)", "€81.60 without top-up cover, €10 with"],
                ["Aspa or FSV pension support (80%)", "€133.20 (€143.20 minus €10)", "€45.80 without top-up cover, €10 with"],
                ["Sessions linked to an ALD (100%)", "€169 (€179 minus €10)", "€10"],
                ["Pregnancy, from day 1 of month 6 (100%)", "€179, no deductible", "€0"],
                ["Under 18 (60%)", "€107.40, no deductible", "€71.60 without top-up cover, €0 with"]
              ]
            }
          },
          {
            heading: "Why €1 is left, even at 100%",
            paragraphs: [
              "The medical deductible (franchise) is €1 per paramedical act, up to €4 a day and €70 a year. It is taken off your reimbursements, and top-up insurers almost never refund it. Having an ALD does not exempt you.",
              "Those exempt include under-18s, pregnant women from month 6 until day 12 after birth, and people covered by the complémentaire santé solidaire or the aide médicale de l'État."
            ]
          },
          {
            heading: "Reading your reimbursement statement",
            paragraphs: ["On your ameli account, a €17.90 session reads like this:"],
            bullets: [
              "amount paid: €17.90;",
              "reimbursement base: €17.90, the agreed rate;",
              "rate: 60%, so €10.74;",
              "deductible: minus €1, so €9.74 paid to you;",
              "top-up insurer's share: up to €7.16, paid separately depending on your contract."
            ]
          },
          {
            heading: "If you get less than expected",
            paragraphs: ["Three common causes:"],
            bullets: [
              "an extra fee above the agreed rate: not reimbursed by the health insurance, sometimes by your top-up insurer;",
              "deductibles that built up, taken off at once after a month of medicines or tiers payant;",
              "a missing prescription: see [how long a physio prescription is valid](/guides/ordonnance-kine-validite-nombre-seances)."
            ]
          },
          {
            heading: "Paying upfront or not",
            paragraphs: [
              "With tiers payant you don't advance the health insurance's share. It is automatic in some cases and offered in others: all explained in [physio and tiers payant](/guides/kine-tiers-payant). For the starting price by reason (back, knee, pelvic floor…), see [the cost of a physio session](/guides/prix-seance-kine).",
              "The Alsace-Moselle local scheme has its own rates, shown on ameli.fr. A [home exercise](/guides/exercices-kine-a-la-maison) app such as EasyPhysio is not reimbursed. Amounts checked on 20 December 2026: your insurance fund remains the reference."
            ]
          }
        ],
        sources: [
          {
            label: "ameli.fr: reimbursement rate tables (page of 30/09/2026, checked 20/12/2026)",
            url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement"
          },
          {
            label: "service-public.gouv.fr: ticket modérateur and deductibles (verified 01/10/2026)",
            url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165"
          },
          {
            label: "service-public.gouv.fr: tiers payant (verified 30/10/2026)",
            url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167"
          }
        ]
      }
    },
  },
  {
    // Ajouté le 2026-12-11 : « kiné tiers payant » vu dans la Search Console
    // sans page dédiée. Faits : service-public.gouv.fr F167 (vérifié le 30/10/2026).
    slug: "kine-tiers-payant",
    audience: "patient",
    published: "2026-12-11",
    updated: "2026-12-11",
    text: {
      fr: {
        title: "Kiné et tiers payant : quand ne rien avancer ?",
        summary: "Avec le tiers payant, l'Assurance Maladie paie directement le kiné : vous n'avancez pas sa part (60 % du tarif conventionnel). Il est automatique en ALD, accident du travail, maladie professionnelle, grossesse, CSS ou AME ; sinon le kiné peut vous le proposer.",
        faq: [
          { q: "Le kiné fait-il le tiers payant ?", a: "Il l'applique d'office dans certaines situations (ALD, accident du travail ou maladie professionnelle, assurance maternité, complémentaire santé solidaire, AME). Dans les autres cas, il peut vous le proposer sur la part de l'Assurance Maladie, quelle que soit votre situation." },
          { q: "Que reste-t-il à payer avec le tiers payant ?", a: "En tiers payant partiel, la part non remboursée par l'Assurance Maladie (le ticket modérateur, souvent repris par la mutuelle). Les franchises médicales restent dues, sauf exonération (mineurs, femmes enceintes, CSS, AME…)." },
          { q: "Faut-il sa carte Vitale ?", a: "Oui : présentez une carte Vitale à jour. Mettez-la à jour au moins une fois par an et à chaque changement de situation (ALD, grossesse…)." },
        ],
        description:
          "Tiers payant chez le kiné : quand il est automatique (ALD, accident du travail, grossesse, CSS, AME), ce qui reste à payer, et la carte Vitale.",
        sections: [
          {
            heading: "Le tiers payant, c'est quoi ?",
            paragraphs: [
              "Le tiers payant, c'est l'Assurance Maladie qui paie directement le professionnel de santé. Chez le kiné, vous n'avancez donc pas la part de la séance remboursée par l'Assurance Maladie, soit 60 % du tarif conventionnel dans le cas général (voir [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine)).",
              "Il existe deux formes : le tiers payant total, où vous n'avez rien à régler sur le moment, et le tiers payant partiel, où vous payez seulement la part que l'Assurance Maladie ne prend pas en charge.",
            ],
          },
          {
            heading: "Quand il s'applique d'office",
            paragraphs: ["Selon service-public.gouv.fr, le tiers payant s'applique automatiquement notamment si :"],
            bullets: [
              "vous êtes en affection de longue durée (ALD) ;",
              "vos séances font suite à un accident du travail ou à une maladie professionnelle ;",
              "vous êtes enceinte et relevez de l'assurance maternité ;",
              "vous avez la complémentaire santé solidaire (CSS) : le tiers payant porte alors aussi sur la part complémentaire ;",
              "vous bénéficiez de l'aide médicale de l'État (AME).",
            ],
          },
          {
            heading: "Dans les autres cas : demandez à votre kiné",
            paragraphs: [
              "En dehors de ces situations, un professionnel de santé de ville peut vous proposer le tiers payant sur la part obligatoire, quelle que soit votre situation. Posez la question en prenant rendez-vous.",
              "Pour la part de la mutuelle, cela dépend du cabinet et de votre contrat : renseignez-vous auprès des deux.",
            ],
          },
          {
            heading: "Ce qui reste à votre charge",
            bullets: [
              "la part non remboursée par l'Assurance Maladie en tiers payant partiel, que votre mutuelle peut prendre en charge selon votre contrat ;",
              "les franchises médicales (1 € par acte paramédical, plafonnées), sauf si vous en êtes exonéré : mineurs, femmes enceintes, bénéficiaires de la CSS ou de l'AME notamment ;",
              "un éventuel dépassement d'honoraires, que l'Assurance Maladie ne rembourse pas.",
            ],
            paragraphs: [],
          },
          {
            heading: "Pensez à votre carte Vitale",
            paragraphs: [
              "Pour bénéficier du tiers payant, présentez votre carte Vitale. Mettez-la à jour au moins une fois par an, et à chaque changement de situation (reconnaissance d'une ALD, déclaration de grossesse…), en pharmacie ou sur une borne de l'Assurance Maladie.",
              "Le suivi de vos exercices à la maison avec une application comme EasyPhysio n'entre pas dans le tiers payant : c'est un service hors nomenclature, facultatif (voir [faire ses exercices de kiné à la maison](/guides/exercices-kine-a-la-maison)).",
              "Ces informations sont générales et peuvent évoluer : votre caisse d'Assurance Maladie reste la référence pour votre situation.",
            ],
          },
        ],
        sources: [
          { label: "service-public.gouv.fr : tiers payant (vérifié le 30/10/2026, consulté le 11/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167" },
          { label: "service-public.gouv.fr : ticket modérateur, forfait, franchises (vérifié le 01/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165" },
        ],
      },
      en: {
        title: "Physio and tiers payant in France: when you pay nothing",
        summary: "With tiers payant, French health insurance pays the physio directly: you don't advance its share (60% of the contracted rate). It's automatic for long-term conditions (ALD), work accidents, occupational disease, pregnancy, CSS or AME; otherwise your physio may offer it.",
        faq: [
          { q: "Do physios in France offer tiers payant?", a: "They apply it automatically in some situations (ALD, work accident or occupational disease, maternity insurance, CSS, AME). Otherwise they may offer it on the health-insurance share, whatever your situation." },
          { q: "What do I still pay with tiers payant?", a: "With partial tiers payant, the share health insurance doesn't cover (the ticket modérateur, often covered by your mutuelle). Medical deductibles still apply unless you're exempt (minors, pregnant women, CSS, AME…)." },
          { q: "Do I need my carte Vitale?", a: "Yes: show an up-to-date carte Vitale. Update it at least once a year and whenever your situation changes (ALD, pregnancy…)." },
        ],
        description:
          "Tiers payant at a French physio: when it's automatic (ALD, work accident, pregnancy, CSS, AME), what you still pay, and the carte Vitale.",
        sections: [
          {
            heading: "What is tiers payant?",
            paragraphs: [
              "Tiers payant means the French health insurance pays the health professional directly. At the physio, you don't advance the share of the session it reimburses, 60% of the contracted rate in the general case (see [physio session reimbursement](/guides/remboursement-seance-kine)).",
              "There are two forms: full tiers payant, where you pay nothing at the time, and partial tiers payant, where you only pay the share the health insurance doesn't cover.",
            ],
          },
          {
            heading: "When it applies automatically",
            paragraphs: ["According to service-public.gouv.fr, tiers payant applies automatically in particular if:"],
            bullets: [
              "you have a long-term condition (ALD);",
              "your sessions follow a work accident or an occupational disease;",
              "you are pregnant and covered by maternity insurance;",
              "you have the complémentaire santé solidaire (CSS): tiers payant then also covers the top-up share;",
              "you receive state medical aid (AME).",
            ],
          },
          {
            heading: "Otherwise: ask your physio",
            paragraphs: [
              "Outside these situations, a community health professional may offer tiers payant on the mandatory share, whatever your situation. Ask when you book.",
              "For the mutuelle share, it depends on the practice and your contract: check with both.",
            ],
          },
          {
            heading: "What you still pay",
            bullets: [
              "with partial tiers payant, the share not reimbursed by the health insurance, which your mutuelle may cover depending on your contract;",
              "medical deductibles (€1 per paramedical act, capped), unless you're exempt: minors, pregnant women, CSS or AME beneficiaries in particular;",
              "any extra fee above the agreed rate, which the health insurance doesn't reimburse.",
            ],
            paragraphs: [],
          },
          {
            heading: "Bring your carte Vitale",
            paragraphs: [
              "To get tiers payant, show your carte Vitale. Update it at least once a year and whenever your situation changes (ALD recognised, pregnancy declared…), at a pharmacy or a health-insurance terminal.",
              "Following your home exercises with an app such as EasyPhysio is not covered by tiers payant: it's an optional out-of-schedule service (see [doing your physio exercises at home](/guides/exercices-kine-a-la-maison)).",
              "This is general information and may change: for your own situation, ask your CPAM.",
            ],
          },
        ],
        sources: [
          { label: "service-public.gouv.fr: tiers payant (checked 30/10/2026, read 11/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167" },
          { label: "service-public.gouv.fr: ticket modérateur, flat fees, deductibles (checked 01/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165" },
        ],
      },
    },
  },
  {
    slug: "exercices-kine-a-la-maison",
    audience: "patient",
    published: "2026-11-16",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Exercices de kiné à la maison : comment s'y tenir",
        summary:
          "Pour tenir vos exercices de kiné à la maison, fixez des jours, une heure et un lieu, gardez la consigne sous les yeux et notez chaque séance aussitôt. Si un exercice fait mal ou si vous avez arrêté, dites-le à votre kiné : il peut adapter le programme.",
        faq: [
          {
            q: "Vaut-il mieux faire ses exercices le matin ou le soir ?",
            a: "Pour garder l'habitude, l'heure que vous pouvez répéter compte le plus. Si votre kiné a une raison d'en préférer une, suivez-la.",
          },
          {
            q: "Faut-il rattraper une séance manquée ?",
            a: "Demandez à votre kiné, car cela dépend de votre programme. N'en faites pas le double de vous-même.",
          },
          {
            q: "Un proche peut-il aider ?",
            a: "Oui. Il peut vous le rappeler, vous tenir compagnie ou noter la séance, sans corriger des mouvements que votre kiné ne lui a pas montrés.",
          },
          {
            q: "Le suivi par application est-il remboursé ?",
            a: "Non, c'est un service hors nomenclature que vous choisissez. Voir [ce qui est remboursé chez le kiné](/guides/remboursement-seance-kine).",
          },
        ],
        description:
          "Oublier ses exercices de kiné est fréquent. Quoi demander avant de quitter le cabinet, quand et où les faire, et quand contacter son kiné.",
        seoTitle:
          "Exercices de kiné à la maison : comment vraiment s'y tenir",
        seoDescription:
          "Exercices de kiné à la maison : quoi demander au cabinet, quand et où les faire, que faire quand ça coince et à quel moment il faut contacter votre kiné.",
        sections: [
          {
            heading: "Vous n'êtes pas le seul à les oublier",
            paragraphs: [
              "Des chercheurs qui ont passé en revue 30 études en 2017 partent d'un problème connu : jusqu'à 70 % des patients peuvent ne pas suivre complètement leurs exercices à domicile. L'oubli est fréquent, et votre kiné le sait.",
              "Leur revue associe un meilleur suivi à quelques éléments : avoir l'intention de faire les exercices, se sentir motivé et capable, l'avoir déjà fait, et avoir des proches qui vous soutiennent.",
              "Dites donc à quelqu'un de la maison ce que vous faites, et décidez du programme avec votre kiné au lieu de simplement le recevoir.",
            ],
          },
          {
            heading: "6 questions à poser avant de quitter le cabinet",
            paragraphs: [
              "Recopiez les six lignes ci-dessous dans votre téléphone et remplissez-les avec votre kiné. Demandez-lui de vous regarder refaire chaque mouvement une fois. Le service de santé britannique (NHS) rappelle qu'un kiné peut donner des exercices à faire avant le rendez-vous suivant, et qu'il est important de les faire régulièrement.",
            ],
          },
          {
            heading: "Quand ça coince à la maison",
            paragraphs: [
              "Les situations les plus courantes, et quoi faire :",
            ],
            table: {
              columns: ["Ce qui se passe", "Ce que vous pouvez faire", "À dire à votre kiné"],
              rows: [
                ["J'oublie", "Accrochez la séance à une habitude, comme le café du matin", "L'heure qui marche pour vous"],
                ["Je ne sais plus faire le mouvement", "Ne l'inventez pas : laissez-le de côté tant que vous n'avez pas vérifié", "« Pouvez-vous me le remontrer ? »"],
                ["Je n'ai pas le temps", "Faites ce que votre kiné a désigné comme prioritaire", "Le temps dont vous disposez vraiment"],
                ["Ça fait mal", "En cas de douleur vive ou inhabituelle, arrêtez l'exercice", "Lequel, à quel moment, et combien sur 10"],
                ["Je pars ou mon rythme change", "Demandez quoi faire avant de partir", "Vos dates et l'endroit où vous serez"],
                ["J'ai arrêté depuis deux semaines", "Appelez avant de reprendre", "Que vous avez arrêté, pour qu'il adapte la reprise"],
              ],
            },
          },
          {
            heading: "Choisir un moment et un lieu, puis noter le jour même",
            paragraphs: [
              "Prenez un moment qui existe déjà chaque jour : après le petit-déjeuner, en rentrant, avant la douche. Choisissez un coin où vos affaires peuvent rester sorties. Mettez un rappel dans votre téléphone les jours choisis avec votre kiné.",
              "Cochez ensuite la séance juste après, même si vous n'en avez fait que la moitié. Dans une étude de 2018 sur 54 adultes ayant mal au genou, sur 12 semaines, le carnet médian indiquait 220 exercices et un capteur en comptait 176. La mémoire peut être généreuse : notez tout de suite. Vous pouvez imprimer un [tableau de suivi des exercices](/guides/tableau-suivi-exercices-imprimer-pdf) ou un [carnet de douleur](/guides/carnet-douleur-imprimer-pdf).",
              "Exemple : « Jours : lundi, mercredi, samedi. Heure : après le petit-déjeuner. Lieu : le salon. Si j'en rate une : je le note et je le dis à mon kiné. »",
            ],
          },
          {
            heading: "Faire ses exercices avec EasyPhysio",
            paragraphs: [
              "Si votre kiné utilise EasyPhysio, que nous éditons, il prépare votre programme et vous invite. L'application marche dans le navigateur. Les exercices sont montrés en vidéo ou en dessin, vous cochez la séance, vous notez votre douleur et vous pouvez écrire à votre kiné. Elle ne remplace pas vos rendez-vous et ne propose pas d'appel vidéo.",
              "Après {trial} jours offerts, l'accès coûte de {low} € à {high} € par mois selon l'engagement, plus le prix du programme fixé par votre kiné ({kine} € par défaut, parfois offert), versé à votre kiné les mois où il met à jour votre programme. Ce n'est pas remboursé et vous pouvez arrêter à tout moment.",
            ],
          },
          {
            heading: "Quand contacter votre kiné",
            paragraphs: [
              "N'attendez pas le prochain rendez-vous si un exercice provoque une douleur vive ou inhabituelle, si votre état a changé ou si vous avez arrêté. Si quelque chose vous paraît urgent, appelez un médecin ou le 15.",
              "Pour des fiches d'exercices sur papier, voyez les [fiches patients](/fiches-patients).",
              "Un message à recopier :",
            ],
            bullets: [
              "« Bonjour, j'ai une question sur mes exercices à la maison. »",
              "« Exercice : ___. Ce qui s'est passé : ___. Depuis quand : ___. Douleur sur 10 : ___. »",
              "« Séances que j'ai vraiment faites depuis notre dernier rendez-vous : ___. »",
            ],
          },
        ],
        sources: [
          {
            label: "Essery et al., Disability and Rehabilitation, 2017 : revue de 30 études, en anglais (résumé lu le 26/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/",
          },
          {
            label: "Nicolson et al., JOSPT, 2018 : carnets comparés à un capteur, en anglais (résumé lu le 26/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/",
          },
          {
            label: "NHS : physiotherapy, page revue le 3 avril 2025, en anglais (lu le 26/12/2026)",
            url: "https://www.nhs.uk/conditions/physiotherapy/",
          },
        ],
      },
      en: {
        title:
          "Physio exercises at home: how to keep them up",
        summary:
          "To keep up your physio exercises at home, choose set days, a time and a place, keep the instructions in view and note each session straight away. If an exercise hurts or you have stopped, tell your physio so they can adapt the programme.",
        faq: [
          {
            q: "Is it better to exercise in the morning or the evening?",
            a: "For keeping the habit, the time you can repeat matters most. If your physio has a reason to prefer one, follow that.",
          },
          {
            q: "Should I make up a missed session?",
            a: "Ask your physio, because it depends on your programme. Do not double up on your own.",
          },
          {
            q: "Can a family member help?",
            a: "Yes. They can remind you, keep you company or note the session, without correcting movements your physio has not shown them.",
          },
          {
            q: "Is app-based follow-up reimbursed in France?",
            a: "No, it is an out-of-schedule service that you choose. See [what is reimbursed at the physio](/guides/remboursement-seance-kine).",
          },
        ],
        description:
          "Forgetting your physio exercises is common. What to ask before leaving the clinic, when and where to do them, and when to contact your physio.",
        seoTitle:
          "Physiotherapy exercises at home: how to keep them up",
        seoDescription:
          "Physio exercises at home: how to keep them up. What to ask at the clinic, when and where to do them, what to do if stuck and when to contact your physio.",
        sections: [
          {
            heading: "You're not the only one who forgets",
            paragraphs: [
              "Researchers who reviewed 30 studies in 2017 start from a known problem: up to 70% of patients may not fully follow their home exercises. Forgetting is common, and your physio knows it.",
              "Their review links better follow-through with a few things: intending to do the exercises, feeling motivated and able, having done it before, and having people around who support you.",
              "So tell someone at home what you are doing, and agree the plan with your physio instead of simply receiving it.",
            ],
          },
          {
            heading: "6 questions to ask before you leave the clinic",
            paragraphs: [
              "Copy the six lines below to your phone and fill them in with your physio. Ask them to show each movement once more while you do it. The NHS notes that a physio may give you exercises to do before the next appointment, and that doing them regularly matters.",
            ],
          },
          {
            heading: "When you get stuck at home",
            paragraphs: [
              "The most common situations, and what to do:",
            ],
            table: {
              columns: ["What happens", "What you can do", "Tell your physio"],
              rows: [
                ["I forget", "Tie the session to a habit, such as your morning coffee", "The time of day that works for you"],
                ["I can't remember the movement", "Don't invent it: leave it out until you have checked", "\"Can you show me again?\""],
                ["I have no time", "Do what your physio named as the priority", "The time you really have"],
                ["It hurts", "If the pain is sharp or unusual, stop the exercise", "Which one, when, and how much out of 10"],
                ["I'm away or my routine changed", "Ask what to do before you leave", "Your dates and where you will be"],
                ["I stopped two weeks ago", "Call before starting again", "That you stopped, so they can adapt the restart"],
              ],
            },
          },
          {
            heading: "Choose a time and place, then note it the same day",
            paragraphs: [
              "Pick a moment that already happens every day: after breakfast, when you get home, before your shower. Choose a spot where the things you need can stay out. Put a reminder in your phone for the days your physio chose.",
              "Then tick the session off right after it, even if you did only half. In a 2018 study of 54 adults with knee pain, over 12 weeks, the median diary showed 220 exercises and a sensor counted 176. Memory and paper can be generous, so write it down at once. You can print an [exercise tracking sheet](/guides/tableau-suivi-exercices-imprimer-pdf) or a [pain diary](/guides/carnet-douleur-imprimer-pdf).",
              "Example: \"Days: Monday, Wednesday, Saturday. Time: after breakfast. Place: living room. If I miss one: I write it down and tell my physio.\"",
            ],
          },
          {
            heading: "Doing your exercises with EasyPhysio",
            paragraphs: [
              "If your physio uses EasyPhysio, which we make, they prepare your programme and invite you. It works in your browser. Exercises are shown on video or as drawings, you mark the session done and rate your pain, and you can write to your physio. It does not replace your appointments and has no video calls.",
              "After a {trial}-day free trial, access costs €{low} to €{high} a month depending on commitment, plus your physio's programme price (€{kine} by default, sometimes free), paid to your physio in months when they update your programme. It is not reimbursed, and you can stop at any time.",
            ],
          },
          {
            heading: "When to contact your physio",
            paragraphs: [
              "Do not wait for the next appointment if an exercise brings sharp or unusual pain, if something has changed in your condition, or if you have stopped. For anything that feels urgent, call a doctor or the emergency number.",
              "For paper versions of exercise sheets, see [patient handouts](/fiches-patients).",
              "A message you can copy:",
            ],
            bullets: [
              "\"Hello, I have a question about my home exercises.\"",
              "\"Exercise: ___. What happened: ___. Since when: ___. Pain out of 10: ___.\"",
              "\"Sessions I really did since our last appointment: ___.\"",
            ],
          },
        ],
        sources: [
          {
            label: "Essery et al., Disability and Rehabilitation, 2017: review of 30 studies (abstract read 26/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/",
          },
          {
            label: "Nicolson et al., JOSPT, 2018: diaries compared with a sensor (abstract read 26/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/",
          },
          {
            label: "NHS: physiotherapy, page reviewed 3 April 2025 (read 26/12/2026)",
            url: "https://www.nhs.uk/conditions/physiotherapy/",
          },
        ],
      }
    },
  },
  {
    // « wibbi gratuit » / « wibbi prix » (SEO, 2026-12-15) : la Search Console
    // montre des recherches « wibbi » (position ~7). Faits relevés le 15/12/2026
    // sur les pages officielles de Wibbi ; rester factuel et honnête.
    slug: "alternative-wibbi-physiotec",
    audience: "kine",
    published: "2026-12-09",
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Wibbi (ex-Physiotec) : prix 2026, avis et alternative gratuite pour kinés",
        seoTitle: "Wibbi (ex-Physiotec) : prix 2026 et alternative gratuite",
        summary: "Wibbi (anciennement Physiotec) n'a pas de formule gratuite pour le kiné : 30 jours d'essai, puis un abonnement dont le prix est donné sur devis. EasyPhysio est gratuit pour le kiné, sans limite de patients, avec des données de santé hébergées en France (HDS).",
        faq: [
          { q: "Wibbi est-il gratuit ?", a: "Pas pour le praticien : Wibbi propose un essai gratuit de 30 jours, puis un abonnement dont le prix est communiqué sur devis (pages officielles consultées le 15/12/2026). L'application patient, Wibbi Vive, se télécharge gratuitement." },
          { q: "Combien coûte Wibbi ?", a: "Wibbi n'affiche pas ses prix : chaque formule renvoie à une démonstration ou à un devis. Les montants qui circulent sur des sites d'avis ne viennent pas de l'éditeur." },
          { q: "Où Wibbi héberge-t-il les données des patients européens ?", a: "Selon sa politique de confidentialité, chez AWS en Allemagne pour les clients de l'Espace économique européen, avec un accès possible des équipes de Wibbi au Canada. La certification HDS n'y est pas mentionnée (consulté le 15/12/2026)." },
          { q: "Existe-t-il une alternative gratuite à Wibbi ?", a: "Oui : EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients. KineHub propose aussi une formule gratuite (Hub Free)." },
        ],
        description:
          "Wibbi (ex-Physiotec, 20 000 vidéos d'exercices) : 30 jours d'essai puis prix sur devis, données chez AWS en Allemagne. Points forts, limites et alternative gratuite.",
        seoDescription: "Wibbi (ex-Physiotec, 20 000 vidéos d'exercices) : essai 30 jours puis prix sur devis, données chez AWS en Allemagne. Atouts, limites, alternative gratuite.",
        sections: [
          {
            heading: "Wibbi en bref",
            paragraphs: [
              "Wibbi, anciennement Physiotec (créé en 1993, basé au Canada), est un logiciel de programmes d'exercices à domicile pour les professionnels de la rééducation. Il annonce plus de 20 000 vidéos d'exercices dans plus de 18 spécialités, une application patient (Wibbi Vive) et, pour les États-Unis, la télésurveillance thérapeutique. Son site existe en anglais, en français et en allemand.",
            ],
          },
          {
            heading: "Wibbi est-il gratuit ?",
            paragraphs: ["Non pour le kiné. Voici ce qui est gratuit chez Wibbi, d'après ses pages officielles (15 décembre 2026) :"],
            bullets: [
              "un essai gratuit de 30 jours ;",
              "la formation de l'équipe et l'assistance, incluses dans l'abonnement ;",
              "un remboursement complet si vous n'êtes pas satisfait après six mois (garantie annoncée par l'éditeur) ;",
              "l'application patient, à télécharger gratuitement.",
            ],
          },
          {
            heading: "Combien coûte Wibbi ?",
            paragraphs: [
              "Wibbi ne publie pas ses prix. Ses formules (Professionnelle pour les praticiens et cabinets, Professionnelle Plus pour les établissements) renvoient à une démonstration ou à une demande de devis. Des sites d'avis citent des montants, mais ils ne viennent pas de l'éditeur : demandez un devis écrit avant de vous engager.",
            ],
          },
          {
            heading: "Où sont hébergées les données ?",
            paragraphs: [
              "La politique de confidentialité de Wibbi indique que les données des patients de ses clients de l'Espace économique européen sont hébergées chez AWS en Allemagne, et que ses équipes au Canada peuvent y accéder. La certification HDS n'y est pas mentionnée.",
              "En France, l'hébergement de données de santé pour le compte d'un professionnel doit être confié à un hébergeur certifié HDS (article L.1111-8 du Code de la santé publique) : posez la question à tout éditeur avant de choisir. Voir [appli kiné et hébergement HDS](/guides/appli-kine-hebergement-hds).",
            ],
          },
          {
            heading: "Wibbi et EasyPhysio, point par point",
            paragraphs: ["Wibbi donne son prix sur devis ; celui d'EasyPhysio est affiché, et il est nul pour le kiné."],
            table: {
              columns: ["Critère", "Wibbi", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "Sur devis, non publié", "0 €, affiché"],
                ["Essayer", "30 jours", "[Démo](/demo) sans inscription, puis compte gratuit sans limite de durée"],
                ["Vidéos d'exercices", "Plus de 20 000 selon l'éditeur", "Exercices filmés, bibliothèque plus courte"],
                ["Métiers couverts", "Rééducation, orthophonie, vétérinaire", "Kinésithérapie"],
                ["Application à vos couleurs", "En option", "Non"],
                ["Données des patients européens", "Chez AWS en Allemagne, accès possible depuis le Canada ; certification HDS non mentionnée", "En France, hébergeur certifié HDS"],
              ],
            },
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec Wibbi, c'est le praticien ou l'établissement qui paie son abonnement.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme ({kine} € par mois par défaut), versé sur le compte du kiné sans commission. Voir [être rémunéré pour le suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "Ce que Wibbi fait mieux aujourd'hui",
            paragraphs: [
              "Wibbi existe depuis 1993 (sous le nom Physiotec) et a une bibliothèque d'exercices bien plus vaste que celle d'EasyPhysio, des contenus pour d'autres métiers (orthophonie, vétérinaire) et une application à vos couleurs en option. Si vous avez besoin de ces fonctions, Wibbi reste un choix sérieux.",
            ],
          },
          {
            heading: "Autres options",
            paragraphs: [
              "KineHub propose une formule gratuite sans limite de durée (Hub Free) ; Physitrack coûte 22,95 € HT par praticien et par mois (voir [Physitrack : prix et alternative](/guides/alternative-physitrack)). Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les autres. Pour EasyPhysio, la [démo](/demo) tourne avec des patients fictifs.",
            ],
          },
        ],
        sources: [
          { label: "Wibbi : tarification (page officielle, consultée le 15/12/2026)", url: "https://wibbi.com/fr/tarification/" },
          { label: "Wibbi : essai gratuit (page officielle, consultée le 15/12/2026)", url: "https://wibbi.com/fr/essai-gratuit/" },
          { label: "Wibbi : politique de confidentialité (consultée le 15/12/2026)", url: "https://wibbi.com/privacy-policy/" },
          { label: "KineHub : tarifs (page officielle, consultée le 15/12/2026)", url: "https://www.kinehub.fr/pricing" },
        ],
      },
      en: {
        title: "Wibbi (formerly Physiotec): 2026 pricing, review and a free alternative",
        seoTitle: "Wibbi (ex-Physiotec): 2026 pricing and free alternative",
        summary: "Wibbi (formerly Physiotec) has no free plan for physios: a 30-day trial, then a subscription priced on request. EasyPhysio is free for the physio, with no patient limit and health data hosted in France (HDS).",
        faq: [
          { q: "Is Wibbi free?", a: "Not for the practitioner: Wibbi offers a 30-day free trial, then a subscription priced on request (official pages checked 15/12/2026). The patient app, Wibbi Vive, is free to download." },
          { q: "How much does Wibbi cost?", a: "Wibbi does not publish its prices: every plan points to a demo or a quote. Figures seen on review sites do not come from the vendor." },
          { q: "Where does Wibbi host European patients' data?", a: "According to its privacy policy, on AWS in Germany for clients in the European Economic Area, with possible access by Wibbi staff in Canada. HDS certification is not mentioned (checked 15/12/2026)." },
          { q: "Is there a free alternative to Wibbi?", a: "Yes: EasyPhysio is free for the physio, with no subscription and no patient limit. KineHub also has a free plan (Hub Free)." },
        ],
        description:
          "Wibbi (formerly Physiotec, 20,000 exercise videos): 30-day trial, then pricing on request; EU data on AWS in Germany. Strengths, limits and a free alternative.",
        sections: [
          {
            heading: "Wibbi at a glance",
            paragraphs: [
              "Wibbi, formerly Physiotec (founded in 1993, based in Canada), is home exercise programme software for rehabilitation professionals. It advertises more than 20,000 exercise videos across 18+ specialties, a patient app (Wibbi Vive) and, in the US, remote therapeutic monitoring. Its website is in English, French and German.",
            ],
          },
          {
            heading: "Is Wibbi free?",
            paragraphs: ["Not for the physio. Here is what is free with Wibbi, according to its official pages (15 December 2026):"],
            bullets: [
              "a 30-day free trial;",
              "team training and support, included in the subscription;",
              "a full refund if you are not satisfied after six months (guarantee stated by the vendor);",
              "the patient app, free to download.",
            ],
          },
          {
            heading: "How much does Wibbi cost?",
            paragraphs: [
              "Wibbi does not publish its prices. Its plans (Professional for practitioners and clinics, Professional Plus for institutions) point to a demo or a quote request. Review sites quote figures, but they do not come from the vendor: ask for a written quote before committing.",
            ],
          },
          {
            heading: "Where is the data hosted?",
            paragraphs: [
              "Wibbi's privacy policy says that patient data of its clients in the European Economic Area is hosted on AWS in Germany, and that its staff in Canada can access it. HDS certification is not mentioned.",
              "In France, health data hosted on behalf of a professional must be entrusted to a certified health-data host (HDS, article L.1111-8 of the Public Health Code): ask any vendor before choosing. See [physio apps and HDS hosting](/guides/appli-kine-hebergement-hds).",
            ],
          },
          {
            heading: "Wibbi and EasyPhysio, point by point",
            paragraphs: ["Wibbi prices on request; EasyPhysio's price is public, and it is zero for the physio."],
            table: {
              columns: ["Criterion", "Wibbi", "EasyPhysio"],
              rows: [
                ["Price for the physio", "On quote, not published", "€0, published"],
                ["Trying it", "30 days", "[Demo](/demo) with no sign-up, then a free account with no time limit"],
                ["Exercise videos", "20,000+ according to the vendor", "Filmed exercises, shorter library"],
                ["Professions covered", "Rehabilitation, speech therapy, veterinary", "Physiotherapy"],
                ["App in your own colours", "Optional", "No"],
                ["European patients' data", "On AWS in Germany, possible access from Canada; HDS certification not mentioned", "In France, certified health-data host (HDS)"],
              ],
            },
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With Wibbi, the practitioner or the institution pays the subscription.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the programme price (€{kine} a month by default), paid into the physio's own account with no commission. See [being paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "What Wibbi does better today",
            paragraphs: [
              "Wibbi has existed since 1993 (as Physiotec) and has a far larger exercise library than EasyPhysio, content for other professions (speech therapy, veterinary) and an optional branded app. If you need those features, Wibbi remains a serious choice.",
            ],
          },
          {
            heading: "Other options",
            paragraphs: [
              "KineHub has a free plan with no time limit (Hub Free); Physitrack costs $23.99 per practitioner per month before tax in the US and £19.49 in the UK (see [Physitrack pricing and alternative](/guides/alternative-physitrack)). The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) covers the rest. For EasyPhysio, the [demo](/demo) runs with fictional patients.",
            ],
          },
        ],
        sources: [
          { label: "Wibbi: pricing (official page, checked 15/12/2026)", url: "https://www.wibbi.com/pricing" },
          { label: "Wibbi: free trial (official page, checked 15/12/2026)", url: "https://wibbi.com/fr/essai-gratuit/" },
          { label: "Wibbi: privacy policy (checked 15/12/2026)", url: "https://wibbi.com/privacy-policy/" },
          { label: "KineHub: pricing (official page, checked 15/12/2026)", url: "https://www.kinehub.fr/pricing" },
        ],
      },
    },
  },
  {
    // « cotation kiné 2026 » / « tarif AMK 2026 » (SEO, 2026-12-15) : avec le
    // calculateur components/GuideTools.tsx (tool: "cotation", données dans
    // lib/content/cotation.ts). Chiffres : NGAP ameli.fr en vigueur au
    // 06/11/2026, tarifs conventionnels ameli.fr, guide NGAP Assurance Maladie
    // AURA du 28/05/2026. Facturation seulement, rien de clinique. À revoir à
    // chaque avenant (prochaine étape prévue le 01/07/2027).
    slug: "cotation-kine-ngap-2026",
    audience: "kine",
    published: "2026-12-15",
    updated: "2026-12-20",
    tool: "cotation",
    text: {
      fr: {
        title: "Cotation kiné 2026 : tableau NGAP complet et calculateur",
        seoTitle: "Cotation kiné 2026 : tableau NGAP et calculateur",
        summary: "En 2026, la lettre clé des kinés vaut 2,21 € en métropole et 2,43 € dans les DOM, et une séance vaut coefficient × lettre clé : une lombalgie (RAM 8,09) est à 17,88 €, une rééducation après ligamentoplastie du LCA (RIC 8,08) à 17,86 €. Le [tableau complet](#tableau) donne les 95 cotations ; le calculateur ajoute déplacements, majorations et remboursement.",
        faq: [
          { q: "Combien vaut l'AMK en 2026 ?", a: "2,21 € en métropole et 2,43 € dans les DOM, comme toutes les lettres clés des kinés (RAM, RIC, NMI, ARL…), une valeur inchangée depuis le 22 février 2024. Les revalorisations passent depuis par les coefficients." },
          { q: "Quelle est la cotation d'une lombalgie chez le kiné ?", a: "RAM 8,09 pour une lombalgie commune prise en charge selon le référentiel, soit 17,88 € en métropole (NGAP en vigueur au 06/11/2026). L'accord préalable est demandé à partir de la 16e séance." },
          { q: "Combien est payée une séance de kiné en 2026 ?", a: "La plupart des séances valent entre 17,66 € et 17,97 € en métropole (coefficients 7,99 à 8,13). Les rééducations plus lourdes vont plus haut : TER 9,79 (21,64 €), NMI 12,01 pour une paraplégie (26,54 €)." },
          { q: "Quand aura lieu la prochaine revalorisation des kinés ?", a: "L'avenant 7 prévoit +0,3 point sur les actes ex-AMS 7,5 au 1er juillet 2027, sous réserve d'un nouveau report par le comité d'alerte de l'Assurance Maladie." },
        ],
        description:
          "Les 95 cotations kiné de la NGAP 2026 en un tableau : code, coefficient, tarif métropole et DOM, accord préalable. Avec calculateur gratuit. Source ameli.fr.",
        sections: [
          {
            heading: "Comment se calcule une séance de kiné",
            paragraphs: [
              "Le montant d'un acte de kinésithérapie est égal à son coefficient multiplié par la valeur de la lettre clé. Depuis le 22 février 2024, toutes les lettres clés valent 2,21 € en métropole et 2,43 € dans les DOM : l'AMK (bilans, balnéothérapie) et les vingt lettres clés par région du corps ou type de rééducation, comme RAM (rachis), RSM et RSC (membre supérieur), RIM et RIC (membre inférieur), NMI (neurologie, rhumatologie inflammatoire), ARL (respiratoire, vestibulaire), RAB (abdomen, périnée) ou TER (plusieurs territoires). Le résultat est arrondi au centime.",
              "L'avenant 7 à la convention ne touche plus la lettre clé : il relève les coefficients par étapes.",
            ],
          },
          {
            heading: "Les revalorisations récentes",
            paragraphs: ["D'après la NGAP publiée par ameli.fr (version en vigueur au 6 novembre 2026) :"],
            bullets: [
              "1er janvier 2026 : +0,6 point sur les actes anciennement cotés AMS 7,5 (reportée du 1er juillet 2025 par le comité d'alerte) ; une lombalgie passe de 16,58 € à 17,88 € ;",
              "28 mai 2026 (avenant 8) : TER passe à 9,79 et 9,81, APM pour plusieurs membres à 9,80 ;",
              "automne 2026 : +1 point sur plusieurs actes NMI (par exemple paraplégie 12,01) et création d'un bilan de repérage de la fragilité à 70 ans et plus (AMK 10) ;",
              "1er juillet 2027 (prévu) : +0,3 point sur les actes ex-AMS 7,5, sous réserve d'un nouveau report.",
            ],
          },
          {
            heading: "Les cotations les plus courantes",
            paragraphs: ["Montants en métropole (DOM entre parenthèses) :"],
            bullets: [
              "bilan-diagnostic kinésithérapique (BDK) : AMK 10,7, soit 23,65 € (26,00 €) ;",
              "lombalgie commune, référentiel : RAM 8,09, soit 17,88 € (19,66 €) ;",
              "cervicalgie non spécifique, référentiel : RAM 8,07, soit 17,83 € (19,61 €) ;",
              "tendinopathie de la coiffe non opérée : RSM 8,09, soit 17,88 € (19,66 €) ;",
              "entorse récente de la cheville : RIM 8,10, soit 17,90 € (19,68 €) ;",
              "après ligamentoplastie du LCA : RIC 8,08, soit 17,86 € (19,63 €) ;",
              "après prothèse totale de genou : RIC 8,12, soit 17,95 € (19,73 €) ;",
              "plusieurs territoires : TER 9,79 sans chirurgie, soit 21,64 € (23,79 €) ;",
              "hémiplégie : NMI 9, soit 19,89 € (21,87 €) ;",
              "désencombrement urgent du nourrisson (bronchiolite) : ARL 8,49, soit 18,76 € (20,63 €) ;",
              "rééducation vestibulaire : ARL 8, soit 17,68 € (19,44 €) ;",
              "rééducation périnéale : RAB 8,5, soit 18,79 € (20,66 €).",
            ],
          },
          {
            heading: "Déplacements et majorations",
            paragraphs: ["À domicile, la séance garde sa cotation ; s'ajoutent :"],
            bullets: [
              "l'indemnité forfaitaire de déplacement IFD (2,50 €), ou l'IFS (4 €) pour TER, NMI, RPE, ARL 8,5 et ARL 10, jamais les deux ;",
              "hors agglomération, des indemnités kilométriques par kilomètre aller-retour, après un abattement de 4 km en plaine ou 2 km en montagne : 0,38 € en plaine et 0,61 € en montagne (0,43 € et 0,66 € dans les DOM) ;",
              "la majoration de nuit (9,15 €) ou de dimanche et jour férié (7,62 €), pour un acte médicalement justifié à ces horaires ; elles ne se cumulent pas entre elles.",
            ],
          },
          {
            heading: "Remboursement et franchise",
            paragraphs: [
              "L'Assurance Maladie rembourse 60 % du tarif conventionnel, et 100 % pour la rééducation liée à une ALD, un accident du travail ou une maladie professionnelle, ou prise en charge par l'assurance maternité. Une franchise de 1 € par acte est retenue sur le remboursement, dans la limite de 4 € par jour et de 70 € par an depuis le 1er octobre 2026 (décret n° 2026-858) ; les mineurs, les bénéficiaires de la CSS ou de l'AME et les femmes enceintes à partir du 6e mois en sont exonérés. Voir aussi [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine) et [le tiers payant](/guides/kine-tiers-payant).",
            ],
          },
          {
            heading: "Dépassements d'honoraires",
            paragraphs: [
              "Le kiné conventionné applique les tarifs opposables : il n'existe pas de secteur 2. Seul le dépassement exceptionnel (DE) est permis, pour une exigence particulière du patient sur l'heure ou le lieu ; il n'est pas remboursé. Les soins hors nomenclature, eux, ne figurent pas sur la feuille de soins et sont fixés avec tact et mesure (article R.4321-98 du Code de la santé publique) : c'est le cas du [suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
        ],
        sources: [
          { label: "Ameli : NGAP, version en vigueur au 06/11/2026 (Titre XIV, consultée le 15/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2006.11.2026%20VF.pdf" },
          { label: "Ameli : tarifs conventionnels des masseurs-kinésithérapeutes (consultée le 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "Assurance Maladie Auvergne-Rhône-Alpes : guide pratique de la NGAP en masso-kinésithérapie (28/05/2026)", url: "https://local.pastel.cpam-isere.fr/wp-content/uploads/2026/08/GUIDE-PRATIQUE-DE-LA-NGAP-MASSO-KINESITHERAPIE_Assurance-Maladie-AURA_28-mai_2-2026.pdf" },
          { label: "Ameli : avenants à la convention des masseurs-kinésithérapeutes (consultée le 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants" },
          { label: "Ameli : franchise médicale (consultée le 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale" },
        ],
      },
      en: {
        title: "Physio billing codes in France 2026: full NGAP table and calculator",
        seoTitle: "Physio billing codes France 2026: full NGAP table",
        summary: "In 2026 the key letter for French physiotherapists is worth €2.21 in mainland France and €2.43 in the overseas departments, and a session is worth coefficient × key letter: low back pain (RAM 8.09) is €17.88, rehabilitation after ACL reconstruction (RIC 8.08) €17.86. The [full table](#tableau) lists all 95 codes; the calculator adds travel, surcharges and reimbursement.",
        faq: [
          { q: "What is the AMK worth in 2026?", a: "€2.21 in mainland France and €2.43 in the overseas departments, like every physio key letter (RAM, RIC, NMI, ARL…), unchanged since 22 February 2024. Increases now go through the coefficients." },
          { q: "What is the billing code for low back pain?", a: "RAM 8.09 for common low back pain treated under the official protocol, i.e. €17.88 in mainland France (NGAP in force on 06/11/2026). Prior approval is required from the 16th session." },
          { q: "How much is a physio session paid in France in 2026?", a: "Most sessions are worth €17.66 to €17.97 in mainland France (coefficients 7.99 to 8.13). Heavier rehabilitation pays more: TER 9.79 (€21.64), NMI 12.01 for paraplegia (€26.54)." },
          { q: "When is the next increase for physios?", a: "Amendment 7 plans +0.3 point on the former AMS 7.5 acts on 1 July 2027, unless the health-insurance alert committee postpones it again." },
        ],
        description:
          "All 95 French physio billing codes (NGAP 2026) in one table: code, coefficient, mainland and overseas rates, prior approval. With a free calculator.",
        sections: [
          {
            heading: "How a physio session is priced",
            paragraphs: [
              "The amount of a physiotherapy act equals its coefficient multiplied by the value of the key letter. Since 22 February 2024 every key letter is worth €2.21 in mainland France and €2.43 in the overseas departments: the AMK (assessments, balneotherapy) and the twenty key letters by body region or type of rehabilitation, such as RAM (spine), RSM and RSC (upper limb), RIM and RIC (lower limb), NMI (neurology, inflammatory rheumatism), ARL (respiratory, vestibular), RAB (abdomen, pelvic floor) or TER (several areas). The result is rounded to the cent.",
              "Amendment 7 to the national agreement no longer changes the key letter: it raises the coefficients in steps.",
            ],
          },
          {
            heading: "Recent increases",
            paragraphs: ["According to the NGAP published by ameli.fr (version in force on 6 November 2026):"],
            bullets: [
              "1 January 2026: +0.6 point on the acts formerly coded AMS 7.5 (postponed from 1 July 2025 by the alert committee); low back pain went from €16.58 to €17.88;",
              "28 May 2026 (amendment 8): TER rose to 9.79 and 9.81, APM for several limbs to 9.80;",
              "autumn 2026: +1 point on several NMI acts (e.g. paraplegia 12.01) and a new frailty screening assessment for people aged 70 and over (AMK 10);",
              "1 July 2027 (planned): +0.3 point on the former AMS 7.5 acts, unless postponed again.",
            ],
          },
          {
            heading: "The most common codes",
            paragraphs: ["Amounts in mainland France (overseas departments in brackets). Labels are translated from the official French NGAP:"],
            bullets: [
              "physiotherapy diagnostic assessment (BDK): AMK 10.7, i.e. €23.65 (€26.00);",
              "common low back pain, protocol: RAM 8.09, i.e. €17.88 (€19.66);",
              "non-specific neck pain, protocol: RAM 8.07, i.e. €17.83 (€19.61);",
              "non-operated rotator cuff tendinopathy: RSM 8.09, i.e. €17.88 (€19.66);",
              "recent ankle sprain: RIM 8.10, i.e. €17.90 (€19.68);",
              "after ACL reconstruction: RIC 8.08, i.e. €17.86 (€19.63);",
              "after total knee replacement: RIC 8.12, i.e. €17.95 (€19.73);",
              "several areas: TER 9.79 without surgery, i.e. €21.64 (€23.79);",
              "hemiplegia: NMI 9, i.e. €19.89 (€21.87);",
              "urgent airway clearance in infants (bronchiolitis): ARL 8.49, i.e. €18.76 (€20.63);",
              "vestibular rehabilitation: ARL 8, i.e. €17.68 (€19.44);",
              "pelvic floor rehabilitation: RAB 8.5, i.e. €18.79 (€20.66).",
            ],
          },
          {
            heading: "Travel and surcharges",
            paragraphs: ["At home, the session keeps its code; on top of it come:"],
            bullets: [
              "the flat travel allowance IFD (€2.50), or IFS (€4) for TER, NMI, RPE, ARL 8.5 and ARL 10, never both;",
              "outside the town, mileage per round-trip kilometre after deducting 4 km on flat land or 2 km in mountains: €0.38 flat and €0.61 mountain (€0.43 and €0.66 overseas);",
              "the night surcharge (€9.15) or Sunday and public holiday surcharge (€7.62), for an act medically justified at those hours; they cannot be combined.",
            ],
          },
          {
            heading: "Reimbursement and deductible",
            paragraphs: [
              "French health insurance reimburses 60% of the agreed rate, and 100% for rehabilitation linked to a long-term condition (ALD), a work accident or occupational disease, or covered by maternity insurance. A €1 deductible per act is withheld from the reimbursement, capped at €4 a day and €70 a year since 1 October 2026 (decree 2026-858); minors, CSS or AME beneficiaries and women from the 6th month of pregnancy are exempt. See also [reimbursement of a physio session](/guides/remboursement-seance-kine) and [third-party payment](/guides/kine-tiers-payant).",
            ],
          },
          {
            heading: "Extra fees",
            paragraphs: [
              "A physio under the national agreement must apply the agreed rates: there is no \"sector 2\". Only the exceptional extra fee (DE) is allowed, for a specific patient demand about time or place; it is not reimbursed. Care outside the nomenclature does not appear on the claim form and is priced with moderation (article R.4321-98 of the Public Health Code): this is the case for [follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
        ],
        sources: [
          { label: "Ameli: NGAP, version in force on 06/11/2026 (Title XIV, checked 15/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2006.11.2026%20VF.pdf" },
          { label: "Ameli: agreed rates for physiotherapists (checked 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "Assurance Maladie Auvergne-Rhône-Alpes: practical NGAP guide for physiotherapy (28/05/2026)", url: "https://local.pastel.cpam-isere.fr/wp-content/uploads/2026/08/GUIDE-PRATIQUE-DE-LA-NGAP-MASSO-KINESITHERAPIE_Assurance-Maladie-AURA_28-mai_2-2026.pdf" },
          { label: "Ameli: amendments to the physiotherapists' agreement (checked 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants" },
          { label: "Ameli: medical deductible (checked 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale" },
        ],
      },
    },
  },
  {
    // « prix séance kiné » / « tarif kiné » / « physio prix » (SEO, 2026-12-15) :
    // une quinzaine de recherches de ce type en Search Console, positions 40-70.
    // Chiffres : NGAP ameli.fr en vigueur au 06/11/2026, tarifs conventionnels
    // ameli.fr, taux de remboursement et franchise ameli.fr. Rien de clinique.
    slug: "prix-seance-kine",
    audience: "patient",
    published: "2026-12-15",
    updated: "2026-12-20",
    tool: "refund",
    text: {
      fr: {
        title: "Prix d'une séance de kiné en 2026 : tarifs, domicile, bilan",
        summary: "En 2026, une séance de kiné coûte le plus souvent entre 17,66 € et 17,97 € au tarif conventionnel (17,88 € pour une lombalgie, par exemple). L'Assurance Maladie en rembourse 60 %, moins 1 € de franchise, et la mutuelle peut prendre le reste : il vous reste en général 1 € par séance.",
        faq: [
          { q: "Quel est le prix d'une séance de kiné en 2026 ?", a: "Au tarif conventionnel, la plupart des séances valent entre 17,66 € et 17,97 € en métropole (par exemple 17,88 € pour une lombalgie, 17,90 € pour une entorse de la cheville), selon la NGAP publiée par ameli.fr. Un bilan-diagnostic vaut 23,65 €." },
          { q: "Combien coûtent 10 séances de kiné ?", a: "Pour une lombalgie, 10 séances à 17,88 € font 178,80 €. L'Assurance Maladie rembourse 97,28 € (60 % moins 10 € de franchise) et la mutuelle 71,52 € : il vous reste 10 €, ou 81,52 € sans mutuelle." },
          { q: "Combien coûte une séance de kiné à domicile ?", a: "Le même tarif que la séance, plus une indemnité de déplacement de 2,50 € (4 € pour certaines rééducations), et des indemnités kilométriques hors agglomération. La visite à domicile doit être justifiée médicalement." },
          { q: "Combien me reste-t-il à payer pour une séance de kiné ?", a: "Pour une séance à 17,88 €, l'Assurance Maladie verse 9,73 € (60 % moins 1 € de franchise) et une mutuelle qui rembourse le ticket modérateur verse 7,15 € : il vous reste 1 €, la franchise, que la mutuelle ne peut pas rembourser." },
          { q: "Combien vaut la lettre clé AMK en 2026 ?", a: "2,21 € en métropole et 2,43 € dans les DOM, depuis le 22 février 2024 (avenant 7 à la convention des kinés), selon ameli.fr. Toutes les lettres clés des kinés (AMK, RAM, RIM, RIC…) ont la même valeur : le prix d'une séance est son coefficient multiplié par 2,21 €." },
          { q: "Le kiné peut-il demander plus que le tarif ?", a: "Un kiné conventionné doit appliquer les tarifs de l'Assurance Maladie. Seul un dépassement exceptionnel est permis, à votre demande particulière (horaire ou lieu) ; il n'est pas remboursé et doit vous être annoncé." },
          { q: "Mon kiné me demande un supplément à chaque séance : est-ce normal ?", a: "Un supplément sur une séance remboursée suppose une demande particulière de votre part (horaire, lieu, jour). Un acte « hors nomenclature » (HN) peut être facturé à part, mais le kiné doit vous en informer avant et vous dire ce qui reste à votre charge. Sans explication claire, un expert ameli conseille de déposer une réclamation auprès de votre CPAM (réponses certifiées de 2024 et 2026)." },
          { q: "Pourquoi trouve-t-on encore le prix de 16,13 € ?", a: "C'est un ancien tarif : 7,5 × 2,15 €, la valeur de la lettre clé avant le 22 février 2024. En 2026, la lettre clé vaut 2,21 € et la plupart des séances entre 17,66 € et 17,97 €." },
          { q: "Ces prix valent-ils en Belgique, en Suisse ou au Québec ?", a: "Non : cette page concerne la France. En Belgique, en Suisse et au Québec, les tarifs de physiothérapie et leur remboursement suivent d'autres règles ; renseignez-vous auprès de votre mutualité, de votre assurance ou de votre physiothérapeute." },
        ],
        description:
          "Prix d'une séance de kiné (kinésithérapie ou physiothérapie) en 2026 : 17,66 € à 17,97 € au tarif conventionnel, 23,65 € le bilan, majorations à domicile.",
        sections: [
          {
            heading: "Le tarif d'une séance de kiné en 2026",
            paragraphs: [
              "En France, le prix d'une séance de kinésithérapie (on dit aussi physiothérapie) chez un kiné conventionné est fixé par l'Assurance Maladie, que ce soit la première consultation ou une séance de suivi : c'est un coefficient, propre à chaque type de rééducation, multiplié par la valeur de la lettre clé, 2,21 € en métropole et 2,43 € dans les DOM. D'après la NGAP publiée par ameli.fr (version en vigueur au 6 novembre 2026) :",
            ],
            bullets: [
              "la plupart des séances valent entre 17,66 € et 17,97 € : 17,88 € pour une lombalgie ou une tendinopathie de l'épaule, 17,90 € pour une entorse de la cheville, 17,86 € après une ligamentoplastie du genou (LCA) ;",
              "le bilan-diagnostic du kiné, en début de traitement puis à intervalles réguliers, vaut 23,65 € ;",
              "les rééducations plus lourdes valent davantage : 21,64 € quand plusieurs régions du corps sont touchées, 19,89 € après un AVC (hémiplégie), jusqu'à 26,54 € pour une paraplégie ;",
              "dans les DOM, comptez environ 10 % de plus (19,66 € pour une lombalgie).",
            ],
          },
          {
            heading: "Ce que vous payez vraiment",
            paragraphs: [
              "L'Assurance Maladie rembourse 60 % du tarif, moins une franchise de 1 € par séance (au plus 4 € par jour et 70 € par an). La mutuelle rembourse en général le reste du tarif, appelé ticket modérateur (le détail, mutuelle par mutuelle, est dans [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine)). Exemple pour une séance à 17,88 € :",
            ],
            bullets: [
              "Assurance Maladie : 10,73 €, moins 1 € de franchise, soit 9,73 € ;",
              "mutuelle : 7,15 € (le ticket modérateur) ;",
              "reste pour vous : 1 €, la franchise, qu'aucune mutuelle ne peut rembourser.",
            ],
          },
          {
            heading: "Quand c'est remboursé à 100 %",
            paragraphs: [
              "L'Assurance Maladie prend en charge 100 % du tarif pour la rééducation liée à une affection de longue durée (ALD), à un accident du travail ou à une maladie professionnelle, et pendant la grossesse à partir du 6e mois (assurance maternité). Dans ces cas, le kiné applique le tiers payant : vous n'avancez pas les frais. Les mineurs, les bénéficiaires de la complémentaire santé solidaire ou de l'AME et les femmes enceintes à partir du 6e mois ne paient pas de franchise. Voir [le tiers payant chez le kiné](/guides/kine-tiers-payant).",
            ],
          },
          {
            heading: "À domicile, la nuit ou le dimanche",
            paragraphs: ["Le prix de la séance ne change pas, mais s'y ajoutent, quand c'est médicalement justifié :"],
            bullets: [
              "une indemnité de déplacement de 2,50 € (4 € pour certaines rééducations, neurologiques ou respiratoires notamment) ;",
              "hors agglomération, des indemnités kilométriques (0,38 € par kilomètre en plaine, 0,61 € en montagne, après un abattement) ;",
              "une majoration de 9,15 € la nuit ou de 7,62 € le dimanche et les jours fériés.",
            ],
          },
          {
            heading: "16,13 € ou 17,88 € : quel est le bon prix ?",
            paragraphs: [
              "Beaucoup de sites affichent encore 16,13 € la séance. Ce montant correspond à un coefficient de 7,5 multiplié par 2,15 €, la lettre clé d'avant le 22 février 2024. Depuis, la lettre clé est passée à 2,21 € et les coefficients ont augmenté : une séance pour une lombalgie est à 17,88 €. Pour vérifier le vôtre, regardez la cotation écrite sur votre facture (par exemple RAM 8,09) et cherchez-la dans le [tableau complet des cotations](/guides/cotation-kine-ngap-2026#tableau).",
            ],
          },
          {
            heading: "Dépassements et soins non remboursés",
            paragraphs: [
              "Un kiné conventionné ne peut pas fixer librement le prix d'une séance remboursable. Seul un dépassement exceptionnel est permis, si vous demandez un horaire ou un lieu particulier pour votre confort ; il n'est pas remboursé. Certains services ne figurent pas dans la nomenclature (programme d'exercices suivi entre les séances, par exemple) : ils ne sont pas remboursés et leur prix doit vous être annoncé avant.",
              "Si un supplément revient à chaque séance sans que vous ayez rien demandé, commencez par demander à votre kiné à quoi il correspond et une facture détaillée. Si la réponse ne vous convient pas, vous pouvez déposer une réclamation auprès de votre CPAM : c'est ce que conseille un expert ameli dans une réponse du 17 novembre 2026. L'Ordre des masseurs-kinésithérapeutes peut aussi être saisi.",
              "Kinés : le détail des cotations est dans notre [calculateur de cotation kiné](/guides/cotation-kine-ngap-2026).",
            ],
          },
          {
            heading: "Entre les séances",
            paragraphs: [
              "Demandez à votre kiné quels exercices faire chez vous et à quel rythme. Voir [les exercices de kiné à la maison](/guides/exercices-kine-a-la-maison).",
            ],
          },
        ],
        sources: [
          { label: "Ameli : NGAP, version en vigueur au 06/11/2026 (Titre XIV, consultée le 15/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2006.11.2026%20VF.pdf" },
          { label: "Ameli : tarifs conventionnels des masseurs-kinésithérapeutes (consultée le 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "Ameli : tableaux des taux de remboursement (consultée le 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement" },
          { label: "Ameli : franchise médicale (consultée le 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale" },
          { label: "Forum ameli, réponse certifiée du 07/03/2024 : quand un kiné peut dépasser le tarif (consultée le 20/12/2026)", url: "https://forum-assures.ameli.fr/questions/3311557-kinesitherapeutes-peuvent-facturer-secteur-2" },
          { label: "Forum ameli, réponses certifiées des 10 et 17/11/2026 : supplément « HN » à chaque séance (consultées le 20/12/2026)", url: "https://forum-assures.ameli.fr/questions/3775075-depassement-systematique-7-hn-seance-kine-autorise" },
          { label: "Assemblée nationale, question n° 9719 : lettre clé à 2,15 € depuis 2012 (consultée le 20/12/2026)", url: "https://questions.assemblee-nationale.fr/q16/16-9719QE.htm" },
        ],
      },
      en: {
        title: "Cost of a physio session in France in 2026: rates, home visits, assessment",
        seoTitle: "Cost of a physio session in France: 2026 rates",
        summary: "In 2026, a physio session in France usually costs €17.66 to €17.97 at the agreed rate (€17.88 for low back pain, for example). French health insurance reimburses 60%, minus a €1 deductible, and a top-up insurer can cover the rest: you usually pay €1 per session.",
        faq: [
          { q: "How much is a physio session in France in 2026?", a: "At the agreed rate, most sessions cost €17.66 to €17.97 in mainland France (e.g. €17.88 for low back pain, €17.90 for an ankle sprain), according to the NGAP published by ameli.fr. A diagnostic assessment costs €23.65." },
          { q: "How much do 10 physio sessions cost?", a: "For low back pain, 10 sessions at €17.88 come to €178.80. Health insurance reimburses €97.28 (60% minus €10 of deductibles) and top-up insurance €71.52: you pay €10, or €81.52 without top-up insurance." },
          { q: "How much does a home physio visit cost?", a: "The same rate as the session, plus a travel allowance of €2.50 (€4 for some types of rehabilitation) and mileage outside the town. The home visit must be medically justified." },
          { q: "How much do I pay out of pocket?", a: "For a €17.88 session, health insurance pays €9.73 (60% minus the €1 deductible) and a top-up insurer covering the remainder pays €7.15: you pay €1, the deductible, which top-up insurers cannot reimburse." },
          { q: "What is the AMK key letter worth in 2026?", a: "€2.21 in mainland France and €2.43 in the overseas departments, since 22 February 2024 (amendment 7 of the physios' agreement), according to ameli.fr. All physio key letters (AMK, RAM, RIM, RIC…) have the same value: a session's price is its coefficient multiplied by €2.21." },
          { q: "Can a physio charge more than the agreed rate?", a: "A physio under the national agreement must apply the health-insurance rates. Only an exceptional extra fee is allowed, at your specific request (time or place); it is not reimbursed and must be announced to you." },
          { q: "My physio charges a supplement at every session: is that normal?", a: "An extra fee on a reimbursed session requires a particular request from you (time, place, day). Care outside the official fee list (marked HN) can be charged separately, but the physio must tell you beforehand and say what you will pay. Without a clear explanation, an ameli expert advises filing a complaint with your local health-insurance office, the CPAM (certified answers from 2024 and 2026)." },
          { q: "Why do some sites still quote €16.13?", a: "It is an old rate: 7.5 × €2.15, the key-letter value before 22 February 2024. In 2026 the key letter is worth €2.21 and most sessions cost €17.66 to €17.97." },
          { q: "Do these prices apply in Belgium, Switzerland or Canada?", a: "No: this page is about France. In Belgium, Switzerland and Quebec, physiotherapy fees and reimbursement follow other rules; ask your health fund, your insurer or your physiotherapist." },
        ],
        description:
          "Cost of a physio session in France in 2026: €17.66 to €17.97 at the agreed rate, 60% reimbursed, home visits, assessments, extra fees. What you actually pay.",
        sections: [
          {
            heading: "The price of a physio session in 2026",
            paragraphs: [
              "In France, the price of a session with a physio under the national agreement is set by the health insurance: a coefficient specific to each type of rehabilitation, multiplied by the key-letter value, €2.21 in mainland France and €2.43 in the overseas departments. According to the NGAP published by ameli.fr (version in force on 6 November 2026):",
            ],
            bullets: [
              "most sessions cost €17.66 to €17.97: €17.88 for low back pain or shoulder tendinopathy, €17.90 for an ankle sprain, €17.86 after knee ligament (ACL) reconstruction;",
              "the physio's diagnostic assessment, at the start of treatment and at regular intervals, costs €23.65;",
              "heavier rehabilitation costs more: €21.64 when several body areas are affected, €19.89 after a stroke (hemiplegia), up to €26.54 for paraplegia;",
              "in the overseas departments, count about 10% more (€19.66 for low back pain).",
            ],
          },
          {
            heading: "What you actually pay",
            paragraphs: [
              "French health insurance reimburses 60% of the rate, minus a €1 deductible per session (at most €4 a day and €70 a year). Top-up insurance usually covers the rest of the rate, called the ticket modérateur (details in [physio session reimbursement](/guides/remboursement-seance-kine)). Example for a €17.88 session:",
            ],
            bullets: [
              "health insurance: €10.73, minus the €1 deductible, i.e. €9.73;",
              "top-up insurance: €7.15 (the ticket modérateur);",
              "left for you: €1, the deductible, which no top-up insurer can reimburse.",
            ],
          },
          {
            heading: "When it is covered at 100%",
            paragraphs: [
              "Health insurance covers 100% of the rate for rehabilitation linked to a long-term condition (ALD), a work accident or occupational disease, and during pregnancy from the 6th month (maternity insurance). In those cases the physio applies third-party payment: you pay nothing upfront. Minors, beneficiaries of the CSS or AME schemes and women from the 6th month of pregnancy pay no deductible. See [third-party payment at the physio](/guides/kine-tiers-payant).",
            ],
          },
          {
            heading: "At home, at night or on Sundays",
            paragraphs: ["The session price does not change, but these are added when medically justified:"],
            bullets: [
              "a travel allowance of €2.50 (€4 for some types of rehabilitation, notably neurological or respiratory);",
              "outside the town, mileage (€0.38 per km on flat land, €0.61 in mountains, after a deduction);",
              "a surcharge of €9.15 at night or €7.62 on Sundays and public holidays.",
            ],
          },
          {
            heading: "€16.13 or €17.88: which price is right?",
            paragraphs: [
              "Many sites still quote €16.13 a session. That is a coefficient of 7.5 multiplied by €2.15, the key letter before 22 February 2024. Since then the key letter has risen to €2.21 and the coefficients have gone up: a session for low back pain costs €17.88. To check yours, find the code on your invoice (RAM 8.09, for example) and look it up in the [full table of physio codes](/guides/cotation-kine-ngap-2026#tableau).",
            ],
          },
          {
            heading: "Extra fees and non-reimbursed care",
            paragraphs: [
              "A physio under the national agreement cannot freely set the price of a reimbursable session. Only an exceptional extra fee is allowed, if you ask for a particular time or place for your convenience; it is not reimbursed. Some services are outside the nomenclature (a home exercise programme followed between sessions, for example): they are not reimbursed and their price must be announced beforehand.",
              "If a supplement comes back at every session and you asked for nothing special, first ask your physio what it is for and request an itemised invoice. If the answer does not satisfy you, you can file a complaint with your CPAM: that is what an ameli expert advises in an answer of 17 November 2026. You can also contact the physiotherapists' professional body, the Ordre.",
              "Physios will find the code details in our [physio billing code calculator](/guides/cotation-kine-ngap-2026).",
            ],
          },
          {
            heading: "Between sessions",
            paragraphs: [
              "Ask your physio which exercises to do at home and how often. See [physio exercises at home](/guides/exercices-kine-a-la-maison).",
            ],
          },
        ],
        sources: [
          { label: "Ameli: NGAP, version in force on 06/11/2026 (Title XIV, checked 15/12/2026)", url: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2006.11.2026%20VF.pdf" },
          { label: "Ameli: agreed rates for physiotherapists (checked 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "Ameli: reimbursement rate tables (checked 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement" },
          { label: "Ameli: medical deductible (checked 15/12/2026)", url: "https://www.ameli.fr/assure/remboursements/reste-charge/franchise-medicale" },
          { label: "Ameli forum, certified answer of 07/03/2024: when a physio may exceed the rate (in French, checked 20/12/2026)", url: "https://forum-assures.ameli.fr/questions/3311557-kinesitherapeutes-peuvent-facturer-secteur-2" },
          { label: "Ameli forum, certified answers of 10 and 17/11/2026: « HN » supplement at every session (in French, checked 20/12/2026)", url: "https://forum-assures.ameli.fr/questions/3775075-depassement-systematique-7-hn-seance-kine-autorise" },
          { label: "French National Assembly, question no. 9719: key letter at €2.15 since 2012 (in French, checked 20/12/2026)", url: "https://questions.assemblee-nationale.fr/q16/16-9719QE.htm" },
        ],
      },
    },
  },
  {
    // « logiciel vega kiné tarif » / « logiciel kiné prix » (SEO, 2026-12-15).
    // Prix et caractéristiques relevés le 15/12/2026 sur les pages des éditeurs.
    // Ne publier que ce que l'éditeur affiche ; « sur devis » sinon. À revoir
    // chaque trimestre (offres de fin d'année jusqu'au 31/12/2026).
    slug: "logiciel-facturation-kine-prix",
    audience: "kine",
    published: "2026-12-15",
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Logiciel de facturation kiné : prix 2026 (Vega, Topaze, Milo, Maiia…)",
        seoTitle: "Logiciel de facturation kiné : prix 2026",
        summary: "En décembre 2026, seuls deux logiciels de facturation pour kiné affichent un prix : Vega, à partir de 45 € par mois, et Topaze Air Kiné, à 35 € TTC par mois (64 € avec la facturation mobile). Milo Kiné, Maiia Kiné et Kiné+4000 sont sur devis. Une partie du coût est compensée par le forfait FAMI de l'Assurance Maladie.",
        faq: [
          {
            q: "Combien coûte le logiciel Vega pour un kiné ?",
            a: "Vega affiche « à partir de 45 € par mois » sur sa page kinésithérapeute, sans préciser HT ou TTC, sans engagement, avec un tarif dégressif à partir du 2e praticien ; le lecteur de cartes et l'agenda sont en plus (page consultée le 15/12/2026)."
          },
          {
            q: "Quel est le logiciel de facturation kiné le moins cher ?",
            a: "Parmi les prix publiés, Topaze Air Kiné à 35 € TTC par mois. Les autres éditeurs donnent leurs prix sur devis : comparez des devis écrits, matériel et maintenance compris."
          },
          {
            q: "Le FAMI rembourse-t-il le logiciel du kiné ?",
            a: "Le FAMI n'est pas un remboursement de facture : c'est un forfait annuel de 490 € (jusqu'à 1 115 € avec les options) versé si le cabinet remplit des indicateurs, dont un logiciel compatible DMP et à jour du cahier des charges SESAM-Vitale. Voir notre [guide du FAMI](/guides/forfait-fami-kine)."
          },
          {
            q: "EasyPhysio fait-il la facturation ?",
            a: "Non. EasyPhysio sert aux programmes d'exercices à domicile et au suivi des patients entre les séances ; il s'utilise à côté de votre logiciel de facturation, et il est gratuit pour le kiné."
          }
        ],
        description: "Prix 2026 des logiciels de facturation et télétransmission pour kiné : Vega dès 45 €/mois, Topaze 35 € TTC/mois, Milo, Maiia, Kiné+4000 sur devis. FAMI et critères de choix.",
        seoDescription: "Prix 2026 des logiciels de facturation kiné : Vega dès 45 €/mois, Topaze 35 € TTC/mois, Milo, Maiia, Kiné+4000 sur devis. FAMI et critères de choix.",
        sections: [
          {
            heading: "Les prix affichés par les éditeurs",
            paragraphs: [
              "Relevés le 15 décembre 2026 sur les sites des éditeurs : Les sigles (FSE, SCOR, LGC…) sont expliqués dans [le lexique du kiné](/guides/lexique-kine-abreviations)."
            ],
            bullets: [
              "Vega (Epsilog, groupe CompuGroup Medical, Castries) : « à partir de 45 € par mois », HT ou TTC non précisé, sans engagement, dégressif à partir du 2e praticien ; lecteur de cartes et agenda en plus. Logiciel installé sur Windows, avec une tablette pour les visites à domicile ; ADRi, SCOR et DMP cités ;",
              "Topaze Air Kiné (Sofia Dev, Antibes) : 35 € TTC par mois, 64 € TTC avec l'option de facturation mobile ; en ligne sur Mac ou PC, avec une application iOS et Android. Offre jusqu'au 31 décembre 2026 pour les nouveaux clients : un an offert avec un engagement de 12 mois ;",
              "Milo Kiné (CBA Informatique Libérale) : trois formules sur devis, lecteur inclus ; agréé SESAM-Vitale addendum 8 ; Mac, PC et mobile. Offre jusqu'au 31 décembre 2026 : six mois offerts ;",
              "Maiia Kiné (Cegedim Santé) : en ligne, deux niveaux, prix sur demande de démonstration ; SCOR et DMP cités ;",
              "Kiné+4000 (Cegedim Santé) : logiciel installé, prix non publié."
            ]
          },
          {
            heading: "Ce qu'il faut vérifier avant de signer",
            paragraphs: ["Au-delà du prix mensuel, demandez par écrit :"],
            bullets: [
              "le prix HT ou TTC, la durée d'engagement et le prix après une offre promotionnelle ;",
              "ce qui est compris : lecteur de cartes Vitale, maintenance, mises à jour, assistance, agenda en ligne ;",
              "la version du cahier des charges SESAM-Vitale (addendum 8 exigé pour le FAMI 2025), ADRi, SCOR et la compatibilité DMP (ADRi évite la plupart des rejets en tiers payant : voir [la gestion du tiers payant](/guides/gestion-tiers-payant-kine)) ;",
              "la facturation à domicile (lecteur mobile, application) si vous faites des visites ;",
              "l'hébergement des données de santé chez un hébergeur certifié HDS, et la récupération de vos données si vous changez de logiciel."
            ]
          },
          {
            heading: "Le FAMI compense une partie du coût",
            paragraphs: [
              "Le forfait d'aide à la modernisation et à l'informatisation du cabinet (FAMI) verse 490 € par an au kiné qui remplit cinq indicateurs : logiciel compatible DMP, cahier des charges SESAM-Vitale à jour, utilisation de SCOR, au moins 70 % de feuilles de soins électroniques et une messagerie sécurisée de santé. Il a remplacé l'ancienne aide à la télétransmission. Détail et calculateur : [forfait FAMI kiné](/guides/forfait-fami-kine)."
            ]
          },
          {
            heading: "Facturation et suivi des patients : deux outils différents",
            paragraphs: [
              "Un logiciel de facturation gère les feuilles de soins, la télétransmission et l'agenda. Il ne suit pas ce que fait le patient entre les séances. C'est ce que fait EasyPhysio, gratuit pour le kiné : programmes d'exercices filmés sur le téléphone du patient, séances faites et douleur notée, messagerie. Les deux s'utilisent côte à côte. Voir le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) et notre [calculateur de cotation kiné](/guides/cotation-kine-ngap-2026)."
            ]
          }
        ],
        sources: [
          {
            label: "Vega : logiciel kinésithérapeute (page officielle, consultée le 15/12/2026)",
            url: "https://www.vega-logiciel.fr/kinesitherapeute/"
          },
          {
            label: "Topaze : conditions des offres (page officielle, consultée le 15/12/2026)",
            url: "https://www.topaze.com/conditions-des-offres/"
          },
          {
            label: "Milo Kiné : offres (page officielle, consultée le 15/12/2026)",
            url: "https://www.milo-kine.fr/nos-offres/"
          },
          {
            label: "Cegedim Santé : Maiia Kiné (page officielle, consultée le 15/12/2026)",
            url: "https://www.cegedim-sante.com/solutions-sante-cegedim/solutions-web/maiia-kine/"
          },
          {
            label: "Ameli : forfait d'aide à la modernisation et à l'informatisation du cabinet (consultée le 15/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet"
          },
          {
            label: "GIE SESAM-Vitale : catalogue des produits homologués",
            url: "https://www.sesam-vitale.fr/web/sesam-vitale/catalogue-produits"
          }
        ]
      },
      en: {
        title: "Physio billing software in France: 2026 prices (Vega, Topaze, Milo, Maiia…)",
        seoTitle: "Physio billing software in France: 2026 prices",
        summary: "In December 2026, only two French physio billing programs publish a price: Vega, from €45 a month, and Topaze Air Kiné, €35 a month including VAT (€64 with mobile billing). Milo Kiné, Maiia Kiné and Kiné+4000 are priced on request. Part of the cost is offset by the health insurance's FAMI allowance.",
        faq: [
          {
            q: "How much does Vega cost for a physio?",
            a: "Vega states \"from €45 a month\" on its physiotherapist page, without saying whether VAT is included, with no commitment and a lower rate from the 2nd practitioner; the card reader and calendar cost extra (page checked 15/12/2026)."
          },
          {
            q: "What is the cheapest physio billing software in France?",
            a: "Among published prices, Topaze Air Kiné at €35 a month including VAT. Other vendors quote on request: compare written quotes, including hardware and maintenance."
          },
          {
            q: "Does the FAMI pay for the physio's software?",
            a: "The FAMI is not an invoice refund: it is a yearly allowance of €490 (up to €1,115 with options) paid if the practice meets indicators, including DMP-compatible software up to date with the SESAM-Vitale specifications. See our [FAMI guide](/guides/forfait-fami-kine)."
          },
          {
            q: "Does EasyPhysio handle billing?",
            a: "No. EasyPhysio is for home exercise programmes and patient follow-up between sessions; it is used alongside your billing software, and it is free for the physio."
          }
        ],
        description: "2026 prices of French physio billing and remote-transmission software: Vega from €45/month, Topaze €35/month, Milo, Maiia, Kiné+4000 on request. FAMI and how to choose.",
        seoDescription: "2026 prices of French physio billing software: Vega from €45/month, Topaze €35/month, Milo, Maiia, Kiné+4000 on request. FAMI and how to choose.",
        sections: [
          {
            heading: "Prices published by the vendors",
            paragraphs: [
              "Checked on 15 December 2026 on the vendors' websites: The acronyms (FSE, SCOR, LGC…) are explained in [the French physio glossary](/guides/lexique-kine-abreviations)."
            ],
            bullets: [
              "Vega (Epsilog, CompuGroup Medical group, Castries): \"from €45 a month\", VAT not stated, no commitment, lower rate from the 2nd practitioner; card reader and calendar extra. Installed on Windows, with a tablet for home visits; ADRi, SCOR and DMP mentioned;",
              "Topaze Air Kiné (Sofia Dev, Antibes): €35 a month including VAT, €64 with the mobile billing option; online on Mac or PC, with an iOS and Android app. Offer until 31 December 2026 for new customers: one year free with a 12-month commitment;",
              "Milo Kiné (CBA Informatique Libérale): three plans on request, card reader included; SESAM-Vitale addendum 8 approved; Mac, PC and mobile. Offer until 31 December 2026: six months free;",
              "Maiia Kiné (Cegedim Santé): online, two tiers, price on demo request; SCOR and DMP mentioned;",
              "Kiné+4000 (Cegedim Santé): installed software, price not published."
            ]
          },
          {
            heading: "What to check before signing",
            paragraphs: ["Beyond the monthly price, ask in writing for:"],
            bullets: [
              "the price with or without VAT, the commitment period and the price after any promotional offer;",
              "what is included: Vitale card reader, maintenance, updates, support, online calendar;",
              "the SESAM-Vitale specification version (addendum 8 required for the 2025 FAMI), ADRi, SCOR and DMP compatibility (ADRi prevents most tiers payant rejections: see [managing tiers payant](/guides/gestion-tiers-payant-kine));",
              "home-visit billing (mobile reader, app) if you do home visits;",
              "health data hosting with a certified health-data host (HDS), and how to get your data back if you switch."
            ]
          },
          {
            heading: "The FAMI offsets part of the cost",
            paragraphs: [
              "The practice modernisation and computerisation allowance (FAMI) pays €490 a year to a physio who meets five indicators: DMP-compatible software, up-to-date SESAM-Vitale specifications, use of SCOR, at least 70% electronic claims and a secure health messaging service. It replaced the former remote-transmission aid. Details and calculator: [FAMI for physios](/guides/forfait-fami-kine)."
            ]
          },
          {
            heading: "Billing and patient follow-up: two different tools",
            paragraphs: [
              "Billing software handles claims, remote transmission and the calendar. It does not follow what the patient does between sessions. That is what EasyPhysio does, free for the physio: filmed exercise programmes on the patient's phone, sessions done and pain rated, messaging. The two are used side by side. See the [exercise software comparison](/guides/comparatif-logiciel-exercices-kine) and our [physio billing code calculator](/guides/cotation-kine-ngap-2026)."
            ]
          }
        ],
        sources: [
          {
            label: "Vega: physiotherapist software (official page, checked 15/12/2026)",
            url: "https://www.vega-logiciel.fr/kinesitherapeute/"
          },
          {
            label: "Topaze: offer conditions (official page, checked 15/12/2026)",
            url: "https://www.topaze.com/conditions-des-offres/"
          },
          {
            label: "Milo Kiné: plans (official page, checked 15/12/2026)",
            url: "https://www.milo-kine.fr/nos-offres/"
          },
          {
            label: "Cegedim Santé: Maiia Kiné (official page, checked 15/12/2026)",
            url: "https://www.cegedim-sante.com/solutions-sante-cegedim/solutions-web/maiia-kine/"
          },
          {
            label: "Ameli: practice modernisation allowance (FAMI) (checked 15/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet"
          },
          {
            label: "GIE SESAM-Vitale: catalogue of approved products",
            url: "https://www.sesam-vitale.fr/web/sesam-vitale/catalogue-produits"
          }
        ]
      }
    },
  },
  {
    // « ordremk fr payer ma cotisation » (Search Console, déc. 2026) : la cotisation ordinale
    // est appelée en début d'année. Chiffres : page officielle « Cotisations 2026 » de l'Ordre
    // (ordremk.fr) et page du conseil départemental de l'Yonne, lues le 16/12/2026.
    slug: "cotisation-ordre-kine",
    audience: "kine",
    published: "2026-12-16",
    updated: "2026-12-16",
    text: {
      fr: {
        title: "Cotisation à l'Ordre des kinés 2026 : montant et paiement",
        summary: "En 2026, la cotisation à l'Ordre des masseurs-kinésithérapeutes est de 280 € pour un kiné libéral ou mixte, 75 € pour un salarié et 50 € pour un retraité. Elle se paie au plus tard à la fin du premier trimestre, par carte, chèque, prélèvement ou TIP. Les diplômés de l'année et les kinés ayant accouché dans l'année ne paient rien.",
        faq: [
          { q: "Combien coûte la cotisation à l'Ordre des kinés en 2026 ?", a: "280 € pour un kiné libéral ou à exercice mixte, 75 € pour un salarié, 50 € pour un retraité, 90 € pour une société d'exercice (SEL, SCP, SISA) et 450 € pour une SPFPL, selon la page « Cotisations 2026 » de l'Ordre." },
          { q: "Comment payer sa cotisation ordinale ?", a: "Par carte bancaire sur la page de paiement en ligne de l'Ordre, par chèque, par prélèvement automatique ou par TIP. L'attestation de paiement se télécharge ensuite dans Mon portail Kiné." },
          { q: "Quand faut-il payer la cotisation de l'Ordre ?", a: "Au plus tard au cours du premier trimestre de l'année, soit avant le 31 mars. Un kiné inscrit en cours d'année paie dans le mois qui suit l'appel à cotisation." },
          { q: "Un jeune diplômé paie-t-il la cotisation ?", a: "Non l'année du diplôme : un diplômé 2026 ne paie rien en 2026. L'année suivante, il paie la moitié : 140 € en libéral, 37,50 € en salarié." },
        ],
        description:
          "Cotisation à l'Ordre des kinés 2026 : 280 € en libéral, 75 € salarié, 50 € retraité. Date limite, moyens de paiement, exonérations et demande de minoration.",
        sections: [
          {
            heading: "Les montants 2026",
            paragraphs: [
              "Tout kiné inscrit au tableau de l'Ordre au 1er janvier doit la cotisation de l'année, de même que les sociétés inscrites. Le Conseil national l'a fixée pour 2026 (article L. 4321-16 du code de la santé publique) :",
            ],
            bullets: [
              "kiné libéral : 280 € ;",
              "exercice mixte (libéral et salarié) : 280 € ;",
              "kiné salarié : 75 € ;",
              "kiné retraité : 50 € ;",
              "société d'exercice (SEL, SCP, SISA) : 90 € ;",
              "SPFPL (holding de kinés) : 450 €.",
            ],
          },
          {
            heading: "Exonérations et réductions",
            paragraphs: ["Trois cas sont prévus par l'Ordre :"],
            bullets: [
              "diplômé de l'année : rien à payer (un diplômé 2026 ne paie pas la cotisation 2026) ;",
              "l'année suivant le diplôme : 50 % de réduction, soit 140 € en libéral et 37,50 € en salarié ;",
              "kiné ayant accouché dans l'année : rien à payer, sur envoi des justificatifs.",
            ],
          },
          {
            heading: "Payer avant la fin mars",
            paragraphs: [
              "La cotisation se règle au plus tard au cours du premier trimestre de l'année. Quatre moyens sont acceptés : la carte bancaire sur la page de paiement en ligne de l'Ordre (lien sur sa page « Cotisations 2026 »), le chèque, le prélèvement automatique et le TIP. Un chèque ou un prélèvement rejeté peut vous être refacturé.",
              "Une fois le paiement fait, l'attestation est dans Mon portail Kiné, rubrique « Consulter mes attestations de paiement de cotisations ». Le caducée n'est délivré qu'aux kinés à jour de toutes leurs cotisations.",
            ],
          },
          {
            heading: "Demander une minoration",
            paragraphs: [
              "Si la cotisation pèse trop lourd au regard de vos revenus, vous pouvez demander une minoration à votre conseil départemental, qui l'examine en commission. Le conseil de l'Yonne, par exemple, demande un courrier argumenté, la copie de l'avis d'imposition de l'année précédente et un chèque de 50 € ; les délais figurent sur l'appel à cotisation. Les conditions peuvent varier d'un département à l'autre : vérifiez auprès du vôtre.",
            ],
          },
          {
            heading: "Où va l'argent",
            paragraphs: [
              "D'après le conseil départemental de l'Yonne, la cotisation est répartie ainsi : 74 % pour le Conseil national, 6 % pour le conseil régional et 20 % pour le conseil départemental.",
              "Les autres montants qui reviennent chaque année au cabinet : le [forfait FAMI](/guides/forfait-fami-kine), versé par l'Assurance Maladie, et le prix du [logiciel de facturation](/guides/logiciel-facturation-kine-prix).",
            ],
          },
        ],
        sources: [
          { label: "Ordre des masseurs-kinésithérapeutes : Cotisations 2026 (page officielle, consultée le 16/12/2026)", url: "https://www.ordremk.fr/actualites/ordre/cotisations-2026/" },
          { label: "Ordre des masseurs-kinésithérapeutes, conseil départemental de l'Yonne : la cotisation ordinale (consultée le 16/12/2026)", url: "https://yonne.ordremk.fr/la-cotisation-ordinale/" },
          { label: "Ordre des masseurs-kinésithérapeutes : faire une demande de minoration", url: "https://www.ordremk.fr/je-suis-kinesitherapeute/exercice/cotiser-a-lordre/faire-une-demande-de-minoration/" },
        ],
      },
      en: {
        title: "French physio council fee 2026: amount and payment",
        summary: "In 2026, the annual fee of the French Order of physiotherapists (Ordre des masseurs-kinésithérapeutes) is €280 for a self-employed or mixed-practice physio, €75 for an employee and €50 for a retiree. It is due by the end of the first quarter, by card, cheque, direct debit or TIP. New graduates and physios who gave birth during the year pay nothing.",
        faq: [
          { q: "How much is the French physio council fee in 2026?", a: "€280 for a self-employed or mixed-practice physio, €75 for an employee, €50 for a retiree, €90 for a practice company (SEL, SCP, SISA) and €450 for an SPFPL holding, according to the Order's « Cotisations 2026 » page." },
          { q: "How do I pay the fee?", a: "By card on the Order's online payment page, by cheque, by direct debit or by TIP. The payment certificate can then be downloaded from Mon portail Kiné." },
          { q: "When is the fee due?", a: "By the end of the first quarter of the year, i.e. before 31 March. A physio registered during the year pays within the month after the fee notice." },
          { q: "Do new graduates pay?", a: "Not in the year they graduate: a 2026 graduate pays nothing in 2026. The following year they pay half: €140 self-employed, €37.50 employed." },
        ],
        description:
          "French physio council fee 2026: €280 self-employed, €75 employed, €50 retired. Deadline, how to pay, exemptions and how to ask for a reduction.",
        sections: [
          {
            heading: "The 2026 amounts",
            paragraphs: [
              "Every physio on the Order's register on 1 January owes that year's fee, and so do registered companies. The national council set it for 2026 (article L. 4321-16 of the French Public Health Code):",
            ],
            bullets: [
              "self-employed physio: €280;",
              "mixed practice (self-employed and employed): €280;",
              "employed physio: €75;",
              "retired physio: €50;",
              "practice company (SEL, SCP, SISA): €90;",
              "SPFPL (physios' holding company): €450.",
            ],
          },
          {
            heading: "Exemptions and reductions",
            paragraphs: ["The Order provides for three cases:"],
            bullets: [
              "graduate of the year: nothing to pay (a 2026 graduate does not pay the 2026 fee);",
              "the year after graduating: 50% off, i.e. €140 self-employed and €37.50 employed;",
              "physio who gave birth during the year: nothing to pay, on sending the supporting documents.",
            ],
          },
          {
            heading: "Pay before the end of March",
            paragraphs: [
              "The fee is due by the end of the first quarter of the year. Four methods are accepted: card on the Order's online payment page (linked from its « Cotisations 2026 » page), cheque, direct debit and TIP. A rejected cheque or direct debit may be charged back to you.",
              "Once paid, the certificate is in Mon portail Kiné, under « Consulter mes attestations de paiement de cotisations ». The caduceus is only issued to physios who are up to date with all their fees.",
            ],
          },
          {
            heading: "Asking for a reduction",
            paragraphs: [
              "If the fee is too heavy for your income, you can ask your departmental council for a reduction (minoration), which a committee reviews. The Yonne council, for example, asks for a reasoned letter, a copy of the previous year's tax notice and a €50 cheque; deadlines are on the fee notice. Conditions may differ between departments: check with yours.",
            ],
          },
          {
            heading: "Where the money goes",
            paragraphs: [
              "According to the Yonne departmental council, the fee is split as follows: 74% to the national council, 6% to the regional council and 20% to the departmental council.",
              "Other yearly amounts for the practice: the [FAMI allowance](/guides/forfait-fami-kine), paid by health insurance, and the price of [billing software](/guides/logiciel-facturation-kine-prix).",
            ],
          },
        ],
        sources: [
          { label: "Ordre des masseurs-kinésithérapeutes: Cotisations 2026 (official page, checked 16/12/2026)", url: "https://www.ordremk.fr/actualites/ordre/cotisations-2026/" },
          { label: "Ordre des masseurs-kinésithérapeutes, Yonne departmental council: the annual fee (checked 16/12/2026)", url: "https://yonne.ordremk.fr/la-cotisation-ordinale/" },
          { label: "Ordre des masseurs-kinésithérapeutes: asking for a reduction (minoration)", url: "https://www.ordremk.fr/je-suis-kinesitherapeute/exercice/cotiser-a-lordre/faire-une-demande-de-minoration/" },
        ],
      },
    },
  },
  {
    // « gestion tiers payant kiné » (Search Console, position ~7,5, déc. 2026) : le guide
    // kine-tiers-payant répond au patient ; celui-ci répond au kiné (être payé, suivre, rejets).
    // Sources lues le 16/12/2026 : pages ameli.fr kiné (mode d'emploi 09/04/2025, FAQ 10/06/2025,
    // retour NOEMIE 22/08/2025, suivi des factures 29/12/2020), mémo rejets CPAM Gironde (MAJ 22/11/2019),
    // décrets 2016-1069 et 2023-1423 (Légifrance).
    slug: "gestion-tiers-payant-kine",
    audience: "kine",
    published: "2026-12-16",
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Gestion du tiers payant au cabinet de kiné : paiement, suivi, rejets",
        seoTitle: "Gestion tiers payant kiné : paiement, suivi, rejets",
        summary: "En tiers payant, l'Assurance Maladie doit payer une feuille de soins électronique dans les 7 jours ouvrés, sinon elle vous doit une pénalité. Avec une FSE sécurisée faite avec la carte Vitale, sans forçage, le paiement est garanti. Les rejets les plus fréquents viennent de droits mal transmis (ALD, maternité, C2S) : vérifiez-les avec ADRi avant de facturer.",
        faq: [
          {
            q: "Quel est le délai de paiement du tiers payant pour un kiné ?",
            a: "7 jours ouvrés au plus pour une feuille de soins électronique (décret n° 2016-1069 du 3 août 2016). Payée le 8e ou le 9e jour ouvré, chaque facture vous rapporte une pénalité de 1 € ; à partir du 10e, 10 % de la part de l'Assurance Maladie. Les pénalités sont versées le semestre suivant."
          },
          {
            q: "Quand le paiement en tiers payant est-il garanti ?",
            a: "Quand la FSE est sécurisée, faite avec la carte Vitale du patient et sans forçage. Vous êtes alors payé sur la base des droits inscrits dans la carte, qu'elle soit à jour ou non, et même si le patient n'a pas déclaré de médecin traitant."
          },
          {
            q: "Pourquoi mes factures de tiers payant sont-elles rejetées ?",
            a: "Le plus souvent pour une question de droits : exonération (ALD, maternité) non transmise ou plus valable, contrat C2S différent de celui de la caisse, régime incompatible avec un accident du travail, carte Vitale inconnue. ADRi, intégré au logiciel SESAM-Vitale, vérifie ces droits avant la facturation."
          },
          {
            q: "Un kiné doit-il faire le tiers payant ?",
            a: "Oui dans certains cas : accident du travail ou maladie professionnelle, complémentaire santé solidaire (C2S), AME, ALD, maternité, soins liés à un acte de terrorisme. Dans les autres cas, il peut le proposer, sur la part obligatoire au moins."
          }
        ],
        description: "Tiers payant chez le kiné, côté cabinet : délai de paiement de 7 jours ouvrés, garantie de paiement, retour NOEMIE, rejets les plus courants et feuille papier.",
        sections: [
          {
            heading: "Les cas où vous devez le faire",
            paragraphs: [
              "Selon ameli.fr, le kiné pratique le tiers payant pour : Un sigle vous échappe (FSE, SCOR, ADRi) ? Voir [le lexique du kiné](/guides/lexique-kine-abreviations)."
            ],
            bullets: [
              "les accidents du travail et maladies professionnelles ;",
              "les bénéficiaires de la complémentaire santé solidaire (C2S) et de l'AME ;",
              "les soins en rapport avec une ALD, et l'assurance maternité (depuis le 1er janvier 2017) ;",
              "les soins liés à un acte de terrorisme."
            ]
          },
          {
            heading: "Ailleurs, c'est votre choix",
            paragraphs: [
              "Pour les autres patients, le tiers payant est facultatif. Vous pouvez le proposer sur la part de l'Assurance Maladie seule, ou sur la part obligatoire et la part complémentaire, à condition d'avoir signé des conventions avec les complémentaires concernées. Le patient paie alors ce qui n'est pas pris en charge (voir [le remboursement d'une séance](/guides/remboursement-seance-kine)).",
              "Le refus du tiers payant obligatoire n'est aujourd'hui pas sanctionné, indique ameli.fr. Mais c'est un droit du patient, et un patient en ALD qui doit avancer ses séances risque de changer de cabinet."
            ]
          },
          {
            heading: "Être payé : la garantie et le délai",
            paragraphs: [
              "La garantie de paiement joue quand la FSE est sécurisée, faite avec la carte Vitale du patient et sans forçage. Vous êtes payé sur la base de ce que contient la carte, même si elle n'est pas à jour. Les rejets liés au parcours de soins ont été supprimés : un patient sans médecin traitant déclaré ne vous fait pas perdre la séance. Si une FSE faite sans forçage est quand même rejetée, ameli.fr rappelle que la cause est ailleurs : appelez votre caisse au 36 08 (du lundi au vendredi, 8 h 30 – 17 h 30).",
              "Le délai est fixé par le code de la sécurité sociale (article L. 161-36-3) et le décret n° 2016-1069 du 3 août 2016 : 7 jours ouvrés au plus pour une FSE. Une facture payée le 8e ou le 9e jour ouvré vous donne droit à 1 € de pénalité ; à partir du 10e jour ouvré, à 10 % de la part de l'Assurance Maladie. Ces pénalités sont versées au semestre suivant.",
              "Exception : depuis le décret n° 2023-1423 du 29 décembre 2023, la caisse peut porter ce délai à 30 jours ouvrés, pour trois mois au plus, quand le professionnel fait l'objet d'une plainte pénale ou d'une sanction antérieure."
            ]
          },
          {
            heading: "Suivre ses paiements : retour NOEMIE et amelipro",
            paragraphs: [
              "Après chaque envoi de lot, votre logiciel reçoit d'abord l'ARL (accusé de réception logique). Un ARL positif dit seulement que le lot est arrivé : la facture peut encore être rejetée au moment du paiement.",
              "Le retour NOEMIE, appelé « RSP » (rejet, signalement, paiement) dans beaucoup de logiciels, arrive dans les 48 heures. Il dit, facture par facture, ce qui est payé et ce qui est rejeté, avec le motif. Le motif « Traitement Caisse » signifie que la caisse étudie la facture : un second retour donnera le résultat."
            ],
            bullets: [
              "sur le relevé bancaire, le virement s'appelle « Virement CPAM » suivi du nom de la caisse ; les 6 derniers chiffres de la référence sont la date comptable (AAMMJJ) ;",
              "la somme des lots d'un même retour NOEMIE égale le montant du virement ;",
              "quand une complémentaire passe par l'Assurance Maladie, le retour donne le total des deux parts, mais la banque affiche deux crédits à la même date ;",
              "le module « suivi des factures tiers payant » du logiciel SESAM-Vitale rapproche rejets, régularisations et virements ;",
              "sur amelipro, « Mes Paiements » donne les relevés mensuels en PDF sur 18 mois."
            ]
          },
          {
            heading: "Les rejets les plus courants",
            paragraphs: ["La CPAM de la Gironde a publié pour les kinés un mémo des rejets de télétransmission les plus fréquents (mis à jour le 22/11/2019, d'où les anciens noms CMU-C et ACS, aujourd'hui C2S) :"],
            bullets: [
              "0450 056 « ETM connue en BDO mais non transmise » : le patient a une exonération (ALD, maternité…) que la facture n'indique pas ; télétransmettez avec le code d'exonération ;",
              "0450 054 « ETM non trouvée en BDO » : le patient n'est pas ou plus pris en charge à 100 %, ou le code d'exonération est faux ;",
              "0480 054 « Fact TPC incom. type contrat » : le contrat de complémentaire santé solidaire transmis ne correspond pas à celui de la caisse ;",
              "0317 051 « Incompatibilité ASU-NAT régime » : le régime du patient et la nature d'assurance (par exemple un accident du travail) ne vont pas ensemble ;",
              "9080 036 « Carte Vitale inexistante » : le numéro de carte utilisé est inconnu."
            ]
          },
          {
            heading: "Les éviter avant de facturer",
            paragraphs: [
              "Presque tous ces rejets viennent de droits mal connus au moment de la facture. Le mémo donne trois moyens de les vérifier : ADRi, le service intégré au logiciel SESAM-Vitale qui interroge les droits à jour du patient (ALD, maternité, C2S, AME) ; la consultation des droits sur amelipro ; l'attestation de droits du patient, qu'il peut aussi vous montrer sur l'application ameli de son téléphone. Avec ADRi, il n'y a plus de rejet lié aux droits du patient, précise ameli.fr.",
              "Demandez aussi au patient de mettre à jour sa carte Vitale après une reconnaissance d'ALD ou une déclaration de grossesse, et tenez votre logiciel à jour. ADRi et SCOR comptent d'ailleurs dans le [forfait FAMI](/guides/forfait-fami-kine) ; pour comparer les logiciels qui les proposent, voir [le prix des logiciels de facturation kiné](/guides/logiciel-facturation-kine-prix)."
            ]
          },
          {
            heading: "Sans carte Vitale : la feuille papier",
            paragraphs: [
              "Sans carte Vitale, le tiers payant reste possible en mode dégradé, avec une feuille de soins papier envoyée à la caisse du patient, qui vous paie directement. Pour être payé, cochez les deux cases « l'assuré n'a pas payé la part obligatoire » et « l'assuré n'a pas payé la part complémentaire ». Ajoutez « C2S » ou « AME » près de la signature pour ces patients, avec leur attestation. Pour un accident du travail, cochez aussi la case AT/MP et indiquez le numéro ou la date de l'accident.",
              "Le suivi des exercices à la maison (par exemple avec EasyPhysio, gratuit pour le kiné) est un service hors nomenclature : il ne passe ni par la FSE ni par le tiers payant (voir [l'acte hors nomenclature](/guides/acte-hors-nomenclature-kine)). Côté patient, ses questions sur le tiers payant sont dans [kiné et tiers payant](/guides/kine-tiers-payant)."
            ]
          }
        ],
        sources: [
          {
            label: "ameli.fr, masseurs-kinésithérapeutes : tiers payant, mode d'emploi (publié le 09/04/2025, consulté le 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi"
          },
          {
            label: "ameli.fr, masseurs-kinésithérapeutes : tiers payant, réponses à vos questions (10/06/2025, consulté le 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-faq"
          },
          {
            label: "ameli.fr, masseurs-kinésithérapeutes : le retour NOEMIE (22/08/2025, consulté le 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/la-teletransmission-des-feuilles-de-soins/retour-noemie"
          },
          {
            label: "ameli.fr, masseurs-kinésithérapeutes : suivi des factures en tiers payant",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/suivi-factures-tiers-payant"
          },
          {
            label: "CPAM de la Gironde : rejets de télétransmission les plus courants, mémo kinés (PDF, MAJ 22/11/2019)",
            url: "https://www.ameli.fr/sites/default/files/memo_mk_rejets_ok_0.pdf"
          },
          {
            label: "Légifrance : décret n° 2016-1069 du 3 août 2016, garanties et délais de paiement du tiers payant",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032967626"
          },
          {
            label: "Légifrance : décret n° 2023-1423 du 29 décembre 2023, allongement dérogatoire des délais",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048737315"
          }
        ]
      },
      en: {
        title: "Managing tiers payant in a French physio practice: payment, tracking, rejections",
        seoTitle: "Tiers payant for French physios: payment and rejections",
        summary: "Under tiers payant, French health insurance must pay an electronic claim (FSE) within 7 working days, or it owes you a penalty. A secure FSE made with the patient's carte Vitale, without forcing, is guaranteed to be paid. Most rejections come from patient rights sent wrongly (ALD, maternity, C2S): check them with ADRi before billing.",
        faq: [
          {
            q: "How fast does French health insurance pay a physio under tiers payant?",
            a: "Within 7 working days for an electronic claim (decree no. 2016-1069 of 3 August 2016). Paid on the 8th or 9th working day, each claim earns you a €1 penalty; from the 10th, 10% of the health-insurance share. Penalties are paid the following half-year."
          },
          {
            q: "When is a tiers payant payment guaranteed?",
            a: "When the FSE is secure, made with the patient's carte Vitale and without forcing. You are then paid on the rights recorded in the card, up to date or not, even if the patient has no declared GP."
          },
          {
            q: "Why are my tiers payant claims rejected?",
            a: "Mostly because of patient rights: an exemption (ALD, maternity) not sent or no longer valid, a C2S contract that differs from the fund's, a scheme incompatible with a work accident, an unknown carte Vitale. ADRi, built into SESAM-Vitale software, checks these rights before billing."
          },
          {
            q: "Must a physio in France offer tiers payant?",
            a: "Yes in some cases: work accident or occupational disease, complémentaire santé solidaire (C2S), AME, ALD, maternity, care linked to a terrorist act. Otherwise it is optional, at least on the mandatory share."
          }
        ],
        description: "Tiers payant for French physios, practice side: 7-working-day payment deadline, payment guarantee, NOEMIE returns, most common rejections and paper claims.",
        sections: [
          {
            heading: "When you must apply it",
            paragraphs: [
              "According to ameli.fr, the physio applies tiers payant for: Lost in the acronyms (FSE, SCOR, ADRi)? See [the French physio glossary](/guides/lexique-kine-abreviations)."
            ],
            bullets: [
              "work accidents and occupational diseases;",
              "patients with the complémentaire santé solidaire (C2S) or AME;",
              "care related to a long-term condition (ALD), and maternity insurance (since 1 January 2017);",
              "care linked to a terrorist act."
            ]
          },
          {
            heading: "Elsewhere, it's your choice",
            paragraphs: [
              "For other patients, tiers payant is optional. You can offer it on the health-insurance share only, or on both the mandatory and top-up shares, provided you have signed agreements with the top-up insurers concerned. The patient then pays what isn't covered (see [physio session reimbursement](/guides/remboursement-seance-kine)).",
              "Refusing mandatory tiers payant is currently not penalised, ameli.fr says. But it is the patient's right, and a patient with an ALD who has to pay upfront may well change practice."
            ]
          },
          {
            heading: "Getting paid: the guarantee and the deadline",
            paragraphs: [
              "The payment guarantee applies when the FSE is secure, made with the patient's carte Vitale and without forcing. You are paid on what the card contains, even if it isn't up to date. Rejections linked to the care pathway were removed: a patient with no declared GP doesn't cost you the session. If an FSE made without forcing is still rejected, ameli.fr notes the cause lies elsewhere: call your fund on 36 08 (Monday to Friday, 8:30am–5:30pm).",
              "The deadline is set by the Social Security Code (article L. 161-36-3) and decree no. 2016-1069 of 3 August 2016: at most 7 working days for an FSE. A claim paid on the 8th or 9th working day entitles you to a €1 penalty; from the 10th working day, to 10% of the health-insurance share. These penalties are paid in the following half-year.",
              "Exception: since decree no. 2023-1423 of 29 December 2023, the fund may extend this deadline to 30 working days, for three months at most, when the professional is subject to a criminal complaint or a previous sanction."
            ]
          },
          {
            heading: "Tracking payments: NOEMIE returns and amelipro",
            paragraphs: [
              "After each batch is sent, your software first receives the ARL (logical acknowledgement). A positive ARL only says the batch arrived: the claim can still be rejected at payment.",
              "The NOEMIE return, called « RSP » (rejection, notice, payment) in many programs, arrives within 48 hours. It says, claim by claim, what is paid and what is rejected, with the reason. The reason « Traitement Caisse » means the fund is reviewing the claim: a second return will give the outcome."
            ],
            bullets: [
              "on your bank statement, the transfer reads « Virement CPAM » followed by the fund's name; the last 6 digits of the reference are the accounting date (YYMMDD);",
              "the sum of the batches in one NOEMIE return equals the transfer amount;",
              "when a top-up insurer goes through health insurance, the return shows the total of both shares, but the bank shows two credits on the same date;",
              "the « suivi des factures tiers payant » module of SESAM-Vitale software matches rejections, adjustments and transfers;",
              "on amelipro, « Mes Paiements » gives monthly statements as PDFs over 18 months."
            ]
          },
          {
            heading: "The most common rejections",
            paragraphs: ["The Gironde health-insurance fund (CPAM) published for physios a memo of the most frequent transmission rejections (updated 22/11/2019, hence the old names CMU-C and ACS, now C2S):"],
            bullets: [
              "0450 056 « ETM connue en BDO mais non transmise »: the patient has an exemption (ALD, maternity…) the claim doesn't show; send it with the exemption code;",
              "0450 054 « ETM non trouvée en BDO »: the patient is not, or no longer, covered at 100%, or the exemption code is wrong;",
              "0480 054 « Fact TPC incom. type contrat »: the C2S contract sent doesn't match the fund's;",
              "0317 051 « Incompatibilité ASU-NAT régime »: the patient's scheme and the insurance type (a work accident, for instance) don't match;",
              "9080 036 « Carte Vitale inexistante »: the card number used is unknown."
            ]
          },
          {
            heading: "Avoiding them before billing",
            paragraphs: [
              "Nearly all these rejections come from rights not known at billing time. The memo gives three ways to check them: ADRi, the service built into SESAM-Vitale software that queries the patient's current rights (ALD, maternity, C2S, AME); checking rights on amelipro; the patient's rights certificate, which they can also show you in the ameli app on their phone. With ADRi, there are no more rejections linked to patient rights, ameli.fr says.",
              "Also ask the patient to update their carte Vitale after an ALD is recognised or a pregnancy declared, and keep your software up to date. ADRi and SCOR also count toward the [FAMI allowance](/guides/forfait-fami-kine); to compare programs that offer them, see [physio billing software prices](/guides/logiciel-facturation-kine-prix)."
            ]
          },
          {
            heading: "No carte Vitale: the paper claim",
            paragraphs: [
              "Without a carte Vitale, tiers payant is still possible in degraded mode, with a paper claim (feuille de soins) sent to the patient's fund, which pays you directly. To get paid, tick both boxes « l'assuré n'a pas payé la part obligatoire » and « l'assuré n'a pas payé la part complémentaire ». Write « C2S » or « AME » near the signature for those patients, with their certificate. For a work accident, also tick the AT/MP box and give the accident number or date.",
              "Home-exercise follow-up (for instance with EasyPhysio, free for the physio) is an off-schedule service (hors nomenclature): it goes through neither the FSE nor tiers payant (see [off-schedule services](/guides/acte-hors-nomenclature-kine)). For the patient's side of tiers payant, see [physio and tiers payant](/guides/kine-tiers-payant)."
            ]
          }
        ],
        sources: [
          {
            label: "ameli.fr, physiotherapists: tiers payant, how it works (published 09/04/2025, checked 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi"
          },
          {
            label: "ameli.fr, physiotherapists: tiers payant FAQ (10/06/2025, checked 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-faq"
          },
          {
            label: "ameli.fr, physiotherapists: the NOEMIE return (22/08/2025, checked 16/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/la-teletransmission-des-feuilles-de-soins/retour-noemie"
          },
          {
            label: "ameli.fr, physiotherapists: tracking tiers payant claims",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/suivi-factures-tiers-payant"
          },
          {
            label: "CPAM Gironde: most common transmission rejections, physio memo (PDF, updated 22/11/2019)",
            url: "https://www.ameli.fr/sites/default/files/memo_mk_rejets_ok_0.pdf"
          },
          {
            label: "Légifrance: decree no. 2016-1069 of 3 August 2016, tiers payant payment guarantees and deadlines",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032967626"
          },
          {
            label: "Légifrance: decree no. 2023-1423 of 29 December 2023, exceptional deadline extension",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048737315"
          }
        ]
      }
    },
  },
  {
    // « cotisation carpimko » : l'appel de l'année arrive en début d'année, recherche
    // récurrente des kinés libéraux. Taux 2026 lus sur carpimko.com (« selon mes revenus »,
    // « régler mes cotisations », actualité du 12/11/2026) le 16/12/2026. PASS 2026 = 48 060 €.
    // Calculateur : components/GuideTools.tsx (CarpimkoCalculator).
    slug: "cotisation-carpimko-kine",
    audience: "kine",
    tool: "carpimko",
    published: "2026-12-16",
    updated: "2026-12-16",
    text: {
      fr: {
        title: "Cotisation CARPIMKO 2026 du kiné : taux, montants et calculateur",
        seoTitle: "Cotisation CARPIMKO 2026 kiné : taux et calculateur",
        summary: "En 2026, un kiné libéral conventionné qui gagne 40 000 € paie environ 9 126 € à la CARPIMKO : 4 240 € de régime de base, 3 480 € de complémentaire, 384 € d'ASV (sa part) et 1 022 € d'invalidité-décès. Les taux : 8,73 % jusqu'à 48 060 € et 1,87 % jusqu'à 240 300 € pour la base, 8,70 % pour la complémentaire.",
        faq: [
          { q: "Combien paie un kiné à la CARPIMKO ?", a: "Pour 40 000 € de revenu en 2026 : environ 9 126 € par an, soit 760 € par mois (base 4 240 €, complémentaire 3 480 €, ASV 384 €, invalidité-décès 1 022 €). Pour 30 000 € : environ 7 156 €. Pour 60 000 € : environ 12 024 €." },
          { q: "Quels sont les taux CARPIMKO 2026 ?", a: "Régime de base : 8,73 % du revenu jusqu'à 48 060 € (1 PASS) et 1,87 % jusqu'à 240 300 € (5 PASS). Complémentaire : 8,70 % d'une assiette comprise entre 24 030 € et 144 180 €. ASV : forfait de 671 € dont 224 € pour le kiné, plus 0,40 %. Invalidité-décès : 1 022 €." },
          { q: "La CARPIMKO, c'est tout ce que paie un kiné libéral ?", a: "Non. La CARPIMKO couvre la retraite et la prévoyance. L'Urssaf appelle à part la maladie, la CSG-CRDS, les allocations familiales et la contribution aux URPS." },
          { q: "Comment baisser ses prélèvements CARPIMKO si ses revenus chutent ?", a: "En déclarant un revenu estimé dans l'espace personnel, avant le 10 du mois pour changer l'échéance du mois suivant. Attention : si le revenu réel dépasse de plus d'un tiers l'estimation, la CARPIMKO applique des majorations." },
        ],
        description:
          "Cotisation CARPIMKO 2026 : base 8,73 % et 1,87 %, complémentaire 8,70 %, ASV 224 €, invalidité-décès 1 022 €. Exemples à 30 000, 40 000 et 60 000 €, et calculateur.",
        seoDescription: "CARPIMKO 2026 : base 8,73 % et 1,87 %, complémentaire 8,70 %, ASV 224 €, invalidité-décès 1 022 €. Exemples à 30 000, 40 000 et 60 000 €, calculateur.",
        sections: [
          {
            heading: "Les quatre cotisations de 2026",
            paragraphs: ["Un kiné libéral cotise à quatre régimes obligatoires de la CARPIMKO. Les montants 2026 publiés par la caisse :"],
            bullets: [
              "régime de base (retraite) : 8,73 % du revenu jusqu'à 48 060 €, plus 1,87 % du revenu jusqu'à 240 300 € ;",
              "régime complémentaire (retraite) : 8,70 % du revenu, avec une assiette bornée entre 24 030 € et 144 180 € ; la cotisation va donc de 2 091 € à 12 544 € ;",
              "ASV, l'avantage social vieillesse des conventionnés : forfait de 671 €, dont 447 € payés par l'Assurance Maladie et 224 € par le kiné, plus 0,40 % de l'assiette conventionnée de 2025 ;",
              "invalidité-décès (prévoyance) : 1 022 €, quel que soit le revenu.",
            ],
          },
          {
            heading: "Trois exemples",
            paragraphs: [
              "Pour un kiné conventionné, en comptant la part de 0,40 % de l'ASV en entier (la page de la CARPIMKO ne dit pas si l'Assurance Maladie en paie une partie) :",
            ],
            bullets: [
              "30 000 € de revenu : base 3 180 €, complémentaire 2 610 €, ASV 344 €, invalidité-décès 1 022 €, soit 7 156 € par an (596 € par mois) ;",
              "40 000 € : base 4 240 €, complémentaire 3 480 €, ASV 384 €, invalidité-décès 1 022 €, soit 9 126 € (760 € par mois) ;",
              "60 000 € : base 5 318 €, complémentaire 5 220 €, ASV 464 €, invalidité-décès 1 022 €, soit 12 024 € (1 002 € par mois).",
            ],
          },
          {
            heading: "Provisionnel, régularisation, revenu estimé",
            paragraphs: [
              "L'appel de cotisations de l'année se calcule sur des revenus passés, puis la caisse régularise quand le revenu de l'année est connu par les impôts. Pour la base, le calcul du provisionnel 2026 et la régularisation de 2025 se font à partir de mai 2026, selon la date de votre déclaration de revenus sur impots.gouv.fr, qui est transmise automatiquement à la CARPIMKO.",
              "Si la caisse n'a pas votre revenu de l'année précédente, elle calcule sur un revenu plafonné à 5 PASS, soit 240 300 € en 2026 : l'appel est alors très élevé, jusqu'à ce que le revenu réel arrive.",
              "Si votre revenu change beaucoup en cours d'année, déclarez un revenu estimé dans votre espace personnel (onglet « Cotisations et paiements »). Pour que l'échéance du mois suivant change, faites-le avant le 10 du mois. Ne le sous-estimez pas : au-delà d'un tiers d'écart avec le revenu réel, des majorations s'appliquent.",
            ],
          },
          {
            heading: "Payer, et en cas de retard",
            paragraphs: [
              "Le paiement se fait par prélèvement mensuel ou semestriel, ou en ligne depuis l'espace personnel. Un retard entraîne une majoration de 5 %, puis 0,2 % par mois ou fraction de mois.",
              "Depuis le 1er janvier 2025, la cotisation invalidité-décès est due par tous les affiliés, y compris ceux qui touchent des prestations de ce régime, comme l'ASV pour les conventionnés.",
            ],
          },
          {
            heading: "Ce que la CARPIMKO ne couvre pas",
            paragraphs: [
              "L'Urssaf appelle à part les cotisations maladie, la CSG-CRDS, les allocations familiales et la contribution aux URPS. Pour avoir le coût complet de votre activité, ajoutez aussi la [cotisation à l'Ordre](/guides/cotisation-ordre-kine) (280 € en libéral en 2026) et votre [logiciel de facturation](/guides/logiciel-facturation-kine-prix). Côté recettes, le [forfait FAMI](/guides/forfait-fami-kine) rapporte jusqu'à 1 115 € par an.",
              "Le calculateur ci-dessus donne une estimation pour un revenu stable. Votre appel de cotisations, dans votre espace personnel CARPIMKO, reste la référence ; la caisse propose aussi son propre simulateur.",
            ],
          },
        ],
        sources: [
          { label: "CARPIMKO : mes cotisations s'adaptent à mes revenus (taux 2026, lue le 16/12/2026)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/selon-mes-revenus" },
          { label: "CARPIMKO : ma cotisation invalidité-décès (1 022 € en 2026)", url: "https://www.carpimko.com/je-suis-en-activite/ma-prevoyance/cotisation-invalidite-deces" },
          { label: "CARPIMKO : régler mes cotisations (modes de paiement, majorations)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/regler-mes-cotisations" },
          { label: "CARPIMKO : appel 2026 calculé sur des revenus plafonnés (actualité du 12/11/2026)", url: "https://www.carpimko.com/actualites/votre-appel-de-cotisations-2026-a-ete-calcule-sur-des-revenus-plafonnes" },
        ],
      },
      en: {
        title: "CARPIMKO contribution 2026 for French physios: rates, amounts and calculator",
        seoTitle: "CARPIMKO 2026 for physios: rates and calculator",
        summary: "In 2026, a contracted self-employed physio in France earning €40,000 pays about €9,126 to CARPIMKO: €4,240 basic pension, €3,480 supplementary pension, €384 ASV (their share) and €1,022 disability and death cover. Rates: 8.73% up to €48,060 and 1.87% up to €240,300 for the basic scheme, 8.70% for the supplementary scheme.",
        faq: [
          { q: "How much does a physio pay CARPIMKO?", a: "For €40,000 of income in 2026: about €9,126 a year, or €760 a month (basic €4,240, supplementary €3,480, ASV €384, disability and death €1,022). For €30,000: about €7,156. For €60,000: about €12,024." },
          { q: "What are the 2026 CARPIMKO rates?", a: "Basic scheme: 8.73% of income up to €48,060 (1 PASS) and 1.87% up to €240,300 (5 PASS). Supplementary: 8.70% of a base kept between €24,030 and €144,180. ASV: a €671 flat fee of which €224 is paid by the physio, plus 0.40%. Disability and death: €1,022." },
          { q: "Is CARPIMKO all a self-employed physio pays?", a: "No. CARPIMKO covers pensions and disability. Urssaf separately collects health contributions, CSG-CRDS, family allowances and the URPS contribution." },
          { q: "How do I lower CARPIMKO payments if my income drops?", a: "Declare an estimated income in your personal space, before the 10th of the month to change the following month's payment. If your real income ends up more than a third above the estimate, CARPIMKO applies surcharges." },
        ],
        description:
          "CARPIMKO 2026 contribution: basic 8.73% and 1.87%, supplementary 8.70%, ASV €224, disability €1,022. Examples at €30k, €40k and €60k, plus a calculator.",
        sections: [
          {
            heading: "The four contributions in 2026",
            paragraphs: ["A self-employed physio in France pays into four mandatory CARPIMKO schemes. The 2026 amounts published by the fund:"],
            bullets: [
              "basic scheme (pension): 8.73% of income up to €48,060, plus 1.87% of income up to €240,300;",
              "supplementary scheme (pension): 8.70% of income, on a base kept between €24,030 and €144,180, so the contribution ranges from €2,091 to €12,544;",
              "ASV, the pension top-up for contracted physios: a €671 flat fee, of which €447 is paid by health insurance and €224 by the physio, plus 0.40% of the 2025 contracted income base;",
              "disability and death cover: €1,022, whatever the income.",
            ],
          },
          {
            heading: "Three examples",
            paragraphs: [
              "For a contracted physio, counting the 0.40% ASV part in full (CARPIMKO's page doesn't say whether health insurance pays part of it):",
            ],
            bullets: [
              "€30,000 income: basic €3,180, supplementary €2,610, ASV €344, disability €1,022, total €7,156 a year (€596 a month);",
              "€40,000: basic €4,240, supplementary €3,480, ASV €384, disability €1,022, total €9,126 (€760 a month);",
              "€60,000: basic €5,318, supplementary €5,220, ASV €464, disability €1,022, total €12,024 (€1,002 a month).",
            ],
          },
          {
            heading: "Provisional, adjustment, estimated income",
            paragraphs: [
              "The year's contribution notice is based on past income, then the fund adjusts once the year's income is known from the tax return. For the basic scheme, the 2026 provisional amount and the 2025 adjustment are calculated from May 2026, depending on when you file your income return on impots.gouv.fr, which is passed to CARPIMKO automatically.",
              "If the fund doesn't have your previous year's income, it calculates on income capped at 5 PASS, €240,300 in 2026: the notice is then very high until your real income comes in.",
              "If your income changes a lot during the year, declare an estimated income in your personal space (« Cotisations et paiements » tab). To change the next month's payment, do it before the 10th. Don't underestimate it: beyond a one-third gap with real income, surcharges apply.",
            ],
          },
          {
            heading: "Paying, and late payment",
            paragraphs: [
              "Payment is by monthly or half-yearly direct debit, or online from your personal space. Late payment adds a 5% surcharge, then 0.2% per month or part of a month.",
              "Since 1 January 2025, the disability and death contribution is due from all members, including those receiving benefits from that scheme, like the ASV for contracted physios.",
            ],
          },
          {
            heading: "What CARPIMKO doesn't cover",
            paragraphs: [
              "Urssaf separately collects health contributions, CSG-CRDS, family allowances and the URPS contribution. For the full cost of your practice, also add the [physio council fee](/guides/cotisation-ordre-kine) (€280 for self-employed physios in 2026) and your [billing software](/guides/logiciel-facturation-kine-prix). On the income side, the [FAMI allowance](/guides/forfait-fami-kine) brings up to €1,115 a year.",
              "The calculator above gives an estimate for a stable income. Your contribution notice, in your CARPIMKO personal space, has the final word; the fund also offers its own simulator.",
            ],
          },
        ],
        sources: [
          { label: "CARPIMKO: contributions by income (2026 rates, read 16/12/2026)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/selon-mes-revenus" },
          { label: "CARPIMKO: disability and death contribution (€1,022 in 2026)", url: "https://www.carpimko.com/je-suis-en-activite/ma-prevoyance/cotisation-invalidite-deces" },
          { label: "CARPIMKO: paying contributions (methods, surcharges)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/regler-mes-cotisations" },
          { label: "CARPIMKO: 2026 notice calculated on capped income (news, 12/11/2026)", url: "https://www.carpimko.com/actualites/votre-appel-de-cotisations-2026-a-ete-calcule-sur-des-revenus-plafonnes" },
        ],
      },
    },
  },
  {
    // Lexique (SEO, 2026-12-16) : chaque sigle est une petite recherche à lui seul
    // (« AMK kiné », « IFD kiné », « ADRi c'est quoi »…), et les assistants IA citent
    // volontiers des définitions courtes. Chaque définition reprend un fait déjà vérifié
    // dans le guide vers lequel elle pointe ; ne rien ajouter qui n'y figure pas.
    slug: "lexique-kine-abreviations",
    audience: "kine",
    published: "2026-12-16",
    updated: "2026-12-16",
    text: {
      fr: {
        title: "Lexique kiné : AMK, NGAP, IFD, FSE, SCOR, ADRi… les sigles expliqués",
        seoTitle: "Lexique kiné : AMK, NGAP, IFD, FSE… sigles expliqués",
        summary: "Les sigles que croise un kiné libéral, avec leur sens et le chiffre utile : AMK (lettre clé, 2,21 € en métropole), IFD (2,50 € par déplacement), FSE (feuille de soins électronique, payée en 7 jours ouvrés en tiers payant), FAMI (jusqu'à 1 115 € par an), CARPIMKO (la caisse de retraite des kinés), et une trentaine d'autres.",
        faq: [
          { q: "Que veut dire AMK en kiné ?", a: "AMK est la lettre clé des actes de masso-kinésithérapie : la séance se cote « AMK » suivi d'un coefficient. Depuis le 22 février 2024, une lettre clé vaut 2,21 € en métropole et 2,43 € dans les DOM." },
          { q: "Que veut dire IFD pour un kiné ?", a: "L'indemnité forfaitaire de déplacement, facturée pour une séance à domicile : 2,50 €. Certaines rééducations (TER, NMI, RPE, ARL 8,5 et ARL 10) prennent l'IFS à 4 € à la place, jamais les deux." },
          { q: "C'est quoi ADRi ?", a: "Un service intégré au logiciel SESAM-Vitale qui vérifie les droits à jour du patient (ALD, maternité, C2S, AME) avant la facture. Il évite la plupart des rejets en tiers payant." },
          { q: "Que signifie hors nomenclature ?", a: "Un acte qui n'est pas dans la NGAP : il n'est pas remboursé, ne figure pas sur la feuille de soins, et le patient doit en être informé avant." },
        ],
        description:
          "Lexique des sigles du kiné : AMK, NGAP, IFD, IFS, IK, FSE, SCOR, ADRi, NOEMIE, FAMI, ASV, CARPIMKO, RPPS, hors nomenclature… Définitions courtes et chiffres 2026.",
        seoDescription: "Lexique des sigles du kiné : AMK, NGAP, IFD, IFS, IK, FSE, SCOR, ADRi, NOEMIE, FAMI, ASV, CARPIMKO, RPPS… Définitions courtes et chiffres 2026.",
        sections: [
          {
            heading: "Cotation et tarifs",
            paragraphs: [],
            bullets: [
              "NGAP : la nomenclature générale des actes professionnels, la liste des actes remboursables et de leur coefficient (voir [la cotation kiné NGAP 2026](/guides/cotation-kine-ngap-2026)) ;",
              "AMK : la lettre clé des actes de masso-kinésithérapie ; une séance se cote AMK suivi d'un coefficient. Toutes les lettres clés du kiné valent 2,21 € en métropole et 2,43 € dans les DOM depuis le 22/02/2024 ;",
              "RAM, RIC, NMI, TER, RPE, ARL : d'autres lettres clés ou libellés d'actes de la NGAP (rééducation, neurologie, respiratoire…), à la même valeur que l'AMK ;",
              "IFD : l'indemnité forfaitaire de déplacement à domicile, 2,50 € ;",
              "IFS : l'indemnité de déplacement spécifique, 4 €, pour TER, NMI, RPE, ARL 8,5 et ARL 10, à la place de l'IFD ;",
              "IK : les indemnités kilométriques, hors agglomération, après un abattement de 4 km en plaine ou 2 km en montagne : 0,38 € et 0,61 € par km en métropole ;",
              "majorations : 9,15 € la nuit, 7,62 € le dimanche et les jours fériés, pour un acte médicalement justifié, non cumulables ;",
              "hors nomenclature : un acte absent de la NGAP, non remboursé, absent de la feuille de soins, annoncé au patient avant (voir [l'acte hors nomenclature](/guides/acte-hors-nomenclature-kine)).",
            ],
          },
          {
            heading: "Facturation et télétransmission",
            paragraphs: [],
            bullets: [
              "SESAM-Vitale : le système de facturation électronique avec la carte Vitale ; pour le FAMI 2026, il faut la version 1.40 addendum 8 du cahier des charges ;",
              "FSE : la feuille de soins électronique. En tiers payant, l'Assurance Maladie doit la payer en 7 jours ouvrés, sinon elle doit une pénalité (voir [la gestion du tiers payant](/guides/gestion-tiers-payant-kine)) ;",
              "SCOR : l'envoi numérisé des pièces justificatives, comme l'ordonnance ;",
              "ADRi : le service du logiciel SESAM-Vitale qui vérifie les droits à jour du patient avant la facture ;",
              "ARL : l'accusé de réception logique, qui confirme qu'un lot est arrivé, sans garantir le paiement ;",
              "NOEMIE (ou RSP) : le retour de l'Assurance Maladie, sous 48 heures, qui dit facture par facture ce qui est payé ou rejeté ;",
              "forçage : une saisie qui passe outre les droits lus dans la carte Vitale ; une FSE faite avec forçage perd la garantie de paiement.",
            ],
          },
          {
            heading: "Remboursement côté patient",
            paragraphs: [],
            bullets: [
              "tiers payant : l'Assurance Maladie paie directement le kiné, le patient n'avance pas sa part (voir [kiné et tiers payant](/guides/kine-tiers-payant)) ;",
              "ticket modérateur : la part du tarif que l'Assurance Maladie ne rembourse pas, souvent prise par la mutuelle ; chez le kiné, l'Assurance Maladie rembourse 60 % ;",
              "franchise médicale : 1 € par acte retenu sur le remboursement, au plus 4 € par jour et 70 € par an depuis le 01/10/2026 ;",
              "ALD : affection de longue durée ; les soins qui y sont liés sont remboursés à 100 % et ouvrent le tiers payant ;",
              "AT/MP : accident du travail et maladie professionnelle, pris en charge à 100 % avec tiers payant ;",
              "C2S : la complémentaire santé solidaire (ex-CMU-C et ACS), avec tiers payant intégral ;",
              "AME : l'aide médicale de l'État, avec tiers payant (voir [le remboursement d'une séance](/guides/remboursement-seance-kine)).",
            ],
          },
          {
            heading: "Le cabinet",
            paragraphs: [],
            bullets: [
              "FAMI : le forfait d'aide à la modernisation et à l'informatisation du cabinet : 490 € pour 5 indicateurs, jusqu'à 1 115 € par an (voir [le FAMI kiné](/guides/forfait-fami-kine)) ;",
              "DMP : le dossier médical partagé ; un logiciel métier compatible DMP est l'un des indicateurs du FAMI ;",
              "MSSanté : la messagerie sécurisée de santé, autre indicateur du FAMI ;",
              "amelipro : l'espace en ligne de l'Assurance Maladie pour les professionnels (droits des patients, paiements, déclaration du FAMI) ;",
              "MSP, ESP, CPTS : maison de santé pluriprofessionnelle, équipe de soins primaires, communauté professionnelle territoriale de santé ; y participer compte pour l'exercice coordonné du FAMI et ouvre, dans certains cas, l'accès direct ;",
              "accès direct : consulter un kiné sans ordonnance, dans certaines structures, jusqu'à 8 séances sans diagnostic médical (voir [kiné sans ordonnance](/guides/kine-sans-ordonnance-acces-direct)) ;",
              "HDS : hébergeur de données de santé certifié, obligatoire pour une application qui stocke les données de santé des patients en France (voir [appli kiné et HDS](/guides/appli-kine-hebergement-hds)) ;",
              "RPPS : le répertoire partagé des professionnels de santé, d'où viennent les [chiffres des kinés par département](/chiffres-kinesitherapeutes).",
            ],
          },
          {
            heading: "Cotisations",
            paragraphs: [],
            bullets: [
              "CARPIMKO : la caisse de retraite et de prévoyance des kinés libéraux (voir [la cotisation CARPIMKO 2026](/guides/cotisation-carpimko-kine)) ;",
              "PASS : le plafond annuel de la sécurité sociale, 48 060 € en 2026, qui sert de borne aux taux de cotisation ;",
              "ASV : l'avantage social vieillesse des kinés conventionnés ; forfait de 671 € en 2026, dont 447 € payés par l'Assurance Maladie ;",
              "RID : le régime invalidité-décès de la CARPIMKO, 1 022 € en 2026 ;",
              "Ordre (CNOMK) : l'Ordre des masseurs-kinésithérapeutes ; cotisation de 280 € en libéral en 2026 (voir [la cotisation à l'Ordre](/guides/cotisation-ordre-kine)) ;",
              "URPS : l'union régionale des professionnels de santé ; sa contribution est appelée par l'Urssaf, à part de la CARPIMKO.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr : NGAP et tarifs conventionnels des masseurs-kinésithérapeutes", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "ameli.fr : tiers payant, mode d'emploi (masseurs-kinésithérapeutes)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi" },
          { label: "CARPIMKO : cotisations selon les revenus (2026)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/selon-mes-revenus" },
        ],
      },
      en: {
        title: "French physio glossary: AMK, NGAP, IFD, FSE, SCOR, ADRi… acronyms explained",
        seoTitle: "French physio glossary: AMK, NGAP, IFD, FSE explained",
        summary: "The acronyms a self-employed physio meets in France, with their meaning and the useful figure: AMK (the key letter, €2.21 in mainland France), IFD (€2.50 per home visit), FSE (electronic claim, paid within 7 working days under tiers payant), FAMI (up to €1,115 a year), CARPIMKO (the physios' pension fund), and about thirty more.",
        faq: [
          { q: "What does AMK mean for a French physio?", a: "AMK is the key letter for physiotherapy acts: a session is coded « AMK » followed by a coefficient. Since 22 February 2024, a key letter is worth €2.21 in mainland France and €2.43 in the overseas departments." },
          { q: "What is the IFD for a physio?", a: "The flat travel allowance billed for a home session: €2.50. Some rehabilitation acts (TER, NMI, RPE, ARL 8.5 and ARL 10) take the €4 IFS instead, never both." },
          { q: "What is ADRi?", a: "A service built into SESAM-Vitale software that checks the patient's current rights (ALD, maternity, C2S, AME) before billing. It prevents most tiers payant rejections." },
          { q: "What does hors nomenclature mean?", a: "An act that isn't in the NGAP: it isn't reimbursed, doesn't appear on the claim form, and the patient must be told beforehand." },
        ],
        description:
          "Glossary of French physio acronyms: AMK, NGAP, IFD, IFS, IK, FSE, SCOR, ADRi, NOEMIE, FAMI, ASV, CARPIMKO, RPPS, hors nomenclature… Short definitions, 2026 figures.",
        seoDescription: "Glossary of French physio acronyms: AMK, NGAP, IFD, IFS, IK, FSE, SCOR, ADRi, NOEMIE, FAMI, ASV, CARPIMKO, RPPS… Short definitions, 2026 figures.",
        sections: [
          {
            heading: "Coding and rates",
            paragraphs: [],
            bullets: [
              "NGAP: the general nomenclature of professional acts, the list of reimbursable acts and their coefficients (see [physio billing codes 2026](/guides/cotation-kine-ngap-2026));",
              "AMK: the key letter for physiotherapy acts; a session is coded AMK followed by a coefficient. All physio key letters are worth €2.21 in mainland France and €2.43 overseas since 22/02/2024;",
              "RAM, RIC, NMI, TER, RPE, ARL: other key letters or act labels in the NGAP (rehabilitation, neurology, respiratory…), at the same value as AMK;",
              "IFD: the flat home-visit travel allowance, €2.50;",
              "IFS: the specific travel allowance, €4, for TER, NMI, RPE, ARL 8.5 and ARL 10, instead of the IFD;",
              "IK: mileage allowances outside town, after deducting 4 km on flat land or 2 km in mountains: €0.38 and €0.61 per km in mainland France;",
              "surcharges: €9.15 at night, €7.62 on Sundays and public holidays, for a medically justified act, not combinable;",
              "hors nomenclature: an act outside the NGAP, not reimbursed, not on the claim form, announced to the patient beforehand (see [off-schedule services](/guides/acte-hors-nomenclature-kine)).",
            ],
          },
          {
            heading: "Billing and electronic claims",
            paragraphs: [],
            bullets: [
              "SESAM-Vitale: the electronic billing system using the carte Vitale; FAMI 2026 requires version 1.40 addendum 8 of its specification;",
              "FSE: the electronic claim form. Under tiers payant, health insurance must pay it within 7 working days or owe a penalty (see [managing tiers payant](/guides/gestion-tiers-payant-kine));",
              "SCOR: digitised sending of supporting documents, such as the prescription;",
              "ADRi: the SESAM-Vitale software service that checks the patient's current rights before billing;",
              "ARL: the logical acknowledgement confirming a batch arrived, without guaranteeing payment;",
              "NOEMIE (or RSP): health insurance's return, within 48 hours, saying claim by claim what is paid or rejected;",
              "forcing (forçage): entering data that overrides the rights read from the carte Vitale; a forced FSE loses the payment guarantee.",
            ],
          },
          {
            heading: "Reimbursement for patients",
            paragraphs: [],
            bullets: [
              "tiers payant: health insurance pays the physio directly, the patient doesn't advance its share (see [physio and tiers payant](/guides/kine-tiers-payant));",
              "ticket modérateur: the share of the rate health insurance doesn't reimburse, often covered by the mutuelle; for physio, health insurance reimburses 60%;",
              "medical deductible (franchise): €1 per act deducted from the reimbursement, at most €4 a day and €70 a year since 01/10/2026;",
              "ALD: long-term condition; related care is reimbursed at 100% with tiers payant;",
              "AT/MP: work accident and occupational disease, covered at 100% with tiers payant;",
              "C2S: the complémentaire santé solidaire (formerly CMU-C and ACS), with full tiers payant;",
              "AME: state medical aid, with tiers payant (see [physio session reimbursement](/guides/remboursement-seance-kine)).",
            ],
          },
          {
            heading: "The practice",
            paragraphs: [],
            bullets: [
              "FAMI: the practice modernisation and computerisation allowance: €490 for 5 indicators, up to €1,115 a year (see [the FAMI allowance](/guides/forfait-fami-kine));",
              "DMP: the shared medical record; DMP-compatible practice software is one FAMI indicator;",
              "MSSanté: secure health messaging, another FAMI indicator;",
              "amelipro: health insurance's online space for professionals (patient rights, payments, FAMI declaration);",
              "MSP, ESP, CPTS: multi-professional health centre, primary care team, territorial health community; taking part counts as coordinated care for FAMI and, in some cases, allows direct access;",
              "direct access (accès direct): seeing a physio without a prescription, in some settings, up to 8 sessions without a medical diagnosis (see [physio without a prescription](/guides/kine-sans-ordonnance-acces-direct));",
              "HDS: certified health-data host, required for an app storing patients' health data in France (see [physio apps and HDS](/guides/appli-kine-hebergement-hds));",
              "RPPS: the shared register of health professionals, source of the [physio figures by département](/chiffres-kinesitherapeutes).",
            ],
          },
          {
            heading: "Contributions",
            paragraphs: [],
            bullets: [
              "CARPIMKO: the pension and disability fund of self-employed physios (see [the 2026 CARPIMKO contribution](/guides/cotisation-carpimko-kine));",
              "PASS: the annual social security ceiling, €48,060 in 2026, used as a band limit for contribution rates;",
              "ASV: the pension top-up for contracted physios; €671 flat fee in 2026, of which €447 paid by health insurance;",
              "RID: CARPIMKO's disability and death scheme, €1,022 in 2026;",
              "Ordre (CNOMK): the physiotherapists' council; €280 fee for self-employed physios in 2026 (see [the council fee](/guides/cotisation-ordre-kine));",
              "URPS: the regional union of health professionals; its contribution is collected by Urssaf, separately from CARPIMKO.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr: NGAP and contracted rates for physiotherapists", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/tarifs-conventionnels/tarifs" },
          { label: "ameli.fr: tiers payant, how it works (physiotherapists)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi" },
          { label: "CARPIMKO: contributions by income (2026)", url: "https://www.carpimko.com/je-suis-en-activite/cotisations/selon-mes-revenus" },
        ],
      },
    },
  },
  {
    // Statut du nouveau tarif suisse (2026-12-25) : question sans bonne page en
    // français. À revoir dès la décision du Conseil fédéral (1er trimestre 2027).
    slug: "nouveau-tarif-physiotherapie-2027-suisse",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Nouveau tarif de la physiothérapie en Suisse en 2027 : où en est-on ?",
        seoTitle:
          "Nouveau tarif physiothérapie 2027 en Suisse : le point",
        summary:
          "Non, le nouveau tarif ne s'applique pas au 1er janvier 2027. Le 10 décembre 2026, Physioswiss indiquait attendre la décision du Conseil fédéral au 1er trimestre 2027, puis une entrée en vigueur repoussée de plusieurs mois. Aucune nouvelle date n'est fixée : la structure actuelle continue de s'appliquer.",
        faq: [
          {
            q: "Dois-je changer ma facturation en janvier 2027 ?",
            a: "Pas pour la nouvelle structure, qui n'est pas approuvée.",
          },
          {
            q: "Le nouveau tarif est-il certain ?",
            a: "Non. Le Conseil fédéral doit encore l'approuver, puis les partenaires négocient la valeur du point.",
          },
          {
            q: "Faut-il une prescription médicale ?",
            a: "Selon le projet, la physiothérapie se fait sur prescription d'un médecin, comme le prévoit l'ordonnance sur les prestations (OPAS).",
          },
          {
            q: "Peut-on faire deux traitements individuels le même jour ?",
            a: "Pour un même diagnostic, le projet l'admet seulement sur prescription médicale, et jamais d'affilée.",
          },
          {
            q: "La caisse-maladie rembourse-t-elle une application d'exercices ?",
            a: "Pour la nôtre, ne comptez pas dessus : l'accès à l'application est un achat du patient, pas une séance.",
          },
        ],
        description:
          "Le nouveau tarif LAMal des physiothérapeutes ne s'applique pas au 1er janvier 2027. Calendrier, temps facturable selon le projet et exercices à domicile.",
        seoDescription:
          "Nouveau tarif de la physiothérapie 2027 : pas au 1er janvier. Calendrier de la décision, ce qui compterait comme temps de traitement et téléconsultation.",
        sections: [
          {
            heading: "Quand le nouveau tarif entrera-t-il en vigueur ?",
            paragraphs: [
              "Personne ne peut encore donner de date. L'Office fédéral de la santé publique (OFSP) examine la demande et ne communique pas avant la fin de la procédure.",
              "Les propositions de la consultation de 2023 ne sont pas le texte aujourd'hui soumis au Conseil fédéral.",
            ],
            table: {
              columns: ["Date", "Étape"],
              rows: [
                ["1er septembre 1997", "Convention entre Physioswiss et santésuisse, approuvée le 1er juillet 1998"],
                ["1er octobre 2016 et 1er janvier 2018", "Le Conseil fédéral modifie lui-même la structure"],
                ["16 août au 17 novembre 2023", "Consultation sur un projet du Département fédéral de l'intérieur"],
                ["Printemps 2024", "Projet suspendu, délai donné aux partenaires jusqu'en avril 2026"],
                ["2 avril 2026", "Physioswiss, H+ et prio.swiss déposent la nouvelle structure"],
                ["10 décembre 2026", "Communiqué : la procédure d'approbation se poursuit"],
                ["1er trimestre 2027", "Décision du Conseil fédéral attendue par les partenaires"],
                ["Non fixée", "Entrée en vigueur, si la structure est approuvée"],
              ],
            },
          },
          {
            heading: "Qu'est-ce qui changerait ?",
            paragraphs: [
              "La facturation passerait à des unités de 5 minutes. Selon les trois partenaires tarifaires (6 juillet 2026), le volume total des prestations reste inchangé, mais sa répartition entre les types de traitement change. Ils n'annoncent aucune tâche administrative nouvelle. L'effet sur le revenu ne sera connu qu'après les négociations sur la valeur du point.",
              "La profession est divisée. Une nouvelle association, PROphysio, s'oppose au projet. Elle cite un sondage de l'institut Sotomo auprès de 2800 physiothérapeutes, rapporté par la RTS le 8 juillet 2026 : plus de 70 % jugeaient le nouveau tarif plutôt ou très négatif.",
            ],
          },
          {
            heading: "Qu'est-ce qui compterait comme temps de traitement ?",
            paragraphs: [
              "Ce tableau résume le document explicatif joint au projet de convention. Rien n'est en vigueur et ce n'est pas un conseil de facturation.",
              "Le même document prévoit une seule position de traitement par séance et au maximum neuf séances par prescription, sauf pour la thérapie médicale d'entraînement (trois mois, 36 séances au plus).",
              "Exemple : un patient arrive, fait dix minutes d'exercices seul puis travaille trente minutes avec vous. Selon le projet, les dix minutes seules ne compteraient pas.",
            ],
            table: {
              columns: ["Activité", "Selon le projet"],
              rows: [
                ["Temps passé avec le patient, sur place ou au téléphone", "Compté"],
                ["Tenue du dossier", "Fait partie du traitement, si possible en présence du patient"],
                ["Préparation et remise en ordre de la salle", "Fait partie du traitement, sans double facturation"],
                ["Exercices faits seul par le patient avant ou après la séance", "Non comptés, non facturables"],
                ["Usage des appareils avant ou après un accompagnement d'entraînement", "Non facturable comme accompagnement"],
                ["Temps de changement à domicile", "5 minutes au plus"],
              ],
            },
          },
          {
            heading: "Vérifier les exercices d'un patient, est-ce une téléconsultation ?",
            paragraphs: [
              "Non, pas dans le projet. La position de téléconsultation en vidéo sert à établir le tableau clinique et à conseiller. Elle exclut les examens, les soins, l'enseignement ou le contrôle des séquences d'exercice, et la vidéo par une application mobile de type WhatsApp. Elle demande aussi un écran assez grand et un lieu calme et fixe.",
            ],
          },
          {
            heading: "Que faire maintenant ?",
            paragraphs: [
              "Continuez à facturer avec la structure actuelle et la valeur du point de votre canton. Message possible à votre association cantonale :",
            ],
            bullets: [
              "« Tant que la nouvelle structure n'est pas approuvée, dois-je changer quelque chose dans ma facturation ? Comment présenter le suivi des exercices à domicile à un patient qui paie un outil en ligne, au regard de la protection tarifaire ? »",
            ],
          },
          {
            heading: "Comment suivre les exercices à domicile en attendant ?",
            paragraphs: [
              "Une feuille imprimée suffit à certains patients : voyez notre [fiche d'exercices à imprimer](/guides/fiche-exercices-kine-imprimer-pdf). Un outil en ligne ajoute les vidéos et le retour sur les séances faites, comme l'explique [comment savoir si un patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices).",
              "EasyPhysio, que nous éditons, est gratuit pour le physiothérapeute ; le patient paie son accès de {low} à {high} € par mois, plus le prix que vous fixez si vous en fixez un. Ce n'est ni une position tarifaire, ni un outil de téléconsultation, ni un logiciel de facturation. L'application existe en français, en anglais, en allemand, en néerlandais et en japonais, les données de santé sont hébergées en France, et vous pouvez [voir la démo](/demo). Avant de faire payer quoi que ce soit en plus à un patient, demandez comment la protection tarifaire de la LAMal s'applique à votre cas. Les détails pour la Suisse sont sur [notre page Suisse](/logiciel-exercices-kine/suisse).",
            ],
          },
        ],
        sources: [
          {
            label: "Physioswiss, 10 décembre 2026 (en allemand ; lu le 26/12/2026)",
            url: "https://physioswiss.ch/beitraege/neue-tarifstruktur-fuer-physiotherapie-auf-kurs/",
          },
          {
            label: "OFSP : modification de l'ordonnance sur les structures tarifaires, physiothérapie (lu le 26/12/2026)",
            url: "https://www.bag.admin.ch/fr/modification-de-lordonnance-sur-la-fixation-et-ladaptation-de-structures-tarifaires-dans-lassurance-maladie-prestations-de-physiotherapie",
          },
          {
            label: "Communiqué des partenaires tarifaires, 6 juillet 2026 (PDF ; lu le 26/12/2026)",
            url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260706_mm_tarifstruktur_physio_fakten_fr_final.pdf",
          },
          {
            label: "Document explicatif de la structure tarifaire (PDF ; lu le 26/12/2026)",
            url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260225_fr_a01b_erlaeuterungsdokument_zur_tarifstruktur_v1.pdf",
          },
          {
            label: "RTS, 8 juillet 2026 (lu le 26/12/2026)",
            url: "https://www.rts.ch/info/sante/2026/article/physiotherapie-la-future-tarification-divise-profondement-la-branche-29297730.html",
          },
        ],
      },
      en: {
        title:
          "New Swiss physiotherapy tariff in 2027: where does it stand?",
        seoTitle:
          "New Swiss physiotherapy tariff 2027: current status",
        summary:
          "No, the new tariff does not start on 1 January 2027. On 10 December 2026, Physioswiss said it expects the Federal Council to decide in the first quarter of 2027, with the start pushed back by several months. No new date is set, so the current structure still applies.",
        faq: [
          {
            q: "Do I need to change my billing in January 2027?",
            a: "Not for the new structure, which has not been approved.",
          },
          {
            q: "Is the new tariff certain?",
            a: "No. The Federal Council still has to approve it, and the partners then negotiate the point value.",
          },
          {
            q: "Does a session need a doctor's prescription?",
            a: "Under the draft, physiotherapy is carried out on a doctor's prescription, as the health benefits ordinance (OPAS) provides.",
          },
          {
            q: "Can two individual treatments happen on the same day?",
            a: "The draft allows it for the same diagnosis only on medical prescription, and not back to back.",
          },
          {
            q: "Does Swiss health insurance pay for an exercise app?",
            a: "For ours, do not count on it: app access is bought by the patient and is not a session.",
          },
        ],
        description:
          "The new Swiss physiotherapy tariff does not start on 1 January 2027. Timeline, what the draft would let you count, and how home exercises fit in.",
        seoDescription:
          "New Swiss physiotherapy tariff 2027: it does not start on 1 January. See the decision timeline, what counts as treatment time and the video consultation rule.",
        sections: [
          {
            heading: "When will the new tariff start?",
            paragraphs: [
              "Nobody can give a date yet. The Federal Office of Public Health (FOPH) is examining the request and does not comment before the procedure is over.",
              "The 2023 proposals in the consultation are not the text now before the Federal Council.",
            ],
            table: {
              columns: ["Date", "Step"],
              rows: [
                ["1 September 1997", "Agreement between Physioswiss and santésuisse, approved on 1 July 1998"],
                ["1 October 2016 and 1 January 2018", "Federal Council changes the structure itself"],
                ["16 August to 17 November 2023", "Consultation on a Federal Department of Home Affairs proposal"],
                ["Spring 2024", "Project put on hold, partners given until April 2026"],
                ["2 April 2026", "Physioswiss, H+ and prio.swiss file the new structure"],
                ["10 December 2026", "Release: approval procedure still running"],
                ["First quarter of 2027", "Federal Council decision expected by the partners"],
                ["Not set", "Start date, if the structure is approved"],
              ],
            },
          },
          {
            heading: "What would change?",
            paragraphs: [
              "Billing would move to five-minute units. The three tariff partners said on 6 July 2026 that total volume of services stays the same, but its split between treatment types changes. They say there are no new administrative tasks. The effect on income will only be known once the point value negotiations are over.",
              "The profession is divided. A new association, PROphysio, opposes the plan. It cites a Sotomo survey of 2,800 physiotherapists, reported by RTS on 8 July 2026: more than 70% rated the new tariff fairly or very negatively.",
            ],
          },
          {
            heading: "What would count as treatment time?",
            paragraphs: [
              "This table summarises the explanatory document attached to the draft agreement. It is not yet in force and this is not billing advice.",
              "The same document keeps one treatment position per session and at most nine sessions per prescription, except medical training therapy (three months, 36 sessions at most).",
              "Example: a patient comes in, does ten minutes of exercises alone, then works with you for thirty minutes. Under the draft, the ten minutes alone would not count.",
            ],
            table: {
              columns: ["Activity", "Under the draft"],
              rows: [
                ["Time with the patient, in person or by phone", "Counted"],
                ["Record keeping", "Part of treatment time, if possible with the patient present"],
                ["Preparing and tidying the room", "Part of treatment time, never billed twice"],
                ["Exercises the patient does alone before or after the session", "Not counted, cannot be billed"],
                ["Using training equipment before or after supervised training", "Not billable as supervision"],
                ["Home visit changeover", "5 minutes at most"],
              ],
            },
          },
          {
            heading: "Does checking a patient's exercises count as a video consultation?",
            paragraphs: [
              "Not in the draft. The video consultation item is for building the clinical picture and giving advice. It excludes examinations, care, teaching or checking exercise sequences, and video through a WhatsApp-type mobile app. It also requires a large enough screen and a calm, fixed place.",
            ],
          },
          {
            heading: "What should you do now?",
            paragraphs: [
              "Keep billing with the current structure and your canton's point value. A message you can send your cantonal association:",
            ],
            bullets: [
              "\"Until the new structure is approved, is there anything I should change in my billing? How should I describe home exercise follow-up to a patient who pays for an online tool, given tariff protection?\"",
            ],
          },
          {
            heading: "How can you follow home exercises in the meantime?",
            paragraphs: [
              "A printed sheet is enough for some patients; a [printable exercise sheet](/guides/fiche-exercices-kine-imprimer-pdf) costs nothing. An online tool adds videos and shows which sessions were done, as explained in [how to check whether patients do their exercises](/guides/savoir-si-patient-fait-ses-exercices).",
              "EasyPhysio, which we make, is free for the physiotherapist; the patient pays €{low} to €{high} a month for access, plus your own price if you set one. It is not a tariff item, a video consultation tool or billing software. The app is in English, French, German, Dutch and Japanese, health data is hosted in France, and you can [try the demo](/demo). Before charging a patient anything extra, ask how tariff protection under the health insurance act applies to you. Details for Switzerland are on [our Switzerland page, in French](/logiciel-exercices-kine/suisse).",
            ],
          },
        ],
        sources: [
          {
            label: "Physioswiss, 10 December 2026 (in German; read 26/12/2026)",
            url: "https://physioswiss.ch/beitraege/neue-tarifstruktur-fuer-physiotherapie-auf-kurs/",
          },
          {
            label: "Federal Office of Public Health: tariff structure ordinance, physiotherapy (in French; read 26/12/2026)",
            url: "https://www.bag.admin.ch/fr/modification-de-lordonnance-sur-la-fixation-et-ladaptation-de-structures-tarifaires-dans-lassurance-maladie-prestations-de-physiotherapie",
          },
          {
            label: "Tariff partners' release, 6 July 2026 (PDF, in French; read 26/12/2026)",
            url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260706_mm_tarifstruktur_physio_fakten_fr_final.pdf",
          },
          {
            label: "Explanatory document of the tariff structure (PDF, in French; read 26/12/2026)",
            url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260225_fr_a01b_erlaeuterungsdokument_zur_tarifstruktur_v1.pdf",
          },
          {
            label: "RTS, 8 July 2026 (in French; read 26/12/2026)",
            url: "https://www.rts.ch/info/sante/2026/article/physiotherapie-la-future-tarification-divise-profondement-la-branche-29297730.html",
          },
        ],
      },
    },
  },
  {
    // Accès direct en Belgique (2026-12-25) : statut du projet d'arrêté royal.
    // À revoir dès la publication au Moniteur belge.
    slug: "kine-sans-prescription-belgique",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Kiné sans prescription en Belgique : où en est-on en 2027 ?",
        seoTitle:
          "Kiné sans prescription en Belgique : le point pour 2027",
        summary:
          "Non, vous ne pouvez pas encore vous faire rembourser de la kinésithérapie sans prescription en Belgique. Un projet d'arrêté royal sur l'accès direct a été approuvé par le Conseil des ministres et envoyé au Conseil d'État, mais nous n'avons trouvé ni publication ni date d'application au 26 décembre 2026. D'ici là, l'assurance obligatoire exige une prescription médicale.",
        faq: [
          {
            q: "Peut-on déjà se préparer à l'accès direct ?",
            a: "Vous pouvez comparer votre parcours aux conditions rapportées plus haut, mais attendez l'arrêté publié avant de vous y fier.",
          },
          {
            q: "La règle des deux mois vaut-elle pour toute prescription ?",
            a: "La nomenclature la prévoit quand la date de début indiquée diffère de la date de la prescription.",
          },
          {
            q: "Que se passe-t-il après les 18 séances ?",
            a: "Un code moins bien payé, le 560055, existe pour les séances suivantes : 11,65 € en 2027, dont 5,40 € remboursés sans BIM.",
          },
          {
            q: "Les séances en vidéo sont-elles possibles ?",
            a: "Depuis le 1er juillet 2026, certaines séances individuelles peuvent se faire en vidéo, après au moins une séance en présence et jamais plus de deux à distance de suite.",
          },
          {
            q: "L'accès direct arrive-t-il en janvier 2027 ?",
            a: "Nous n'avons trouvé aucune date. Le projet doit encore être finalisé et publié.",
          },
        ],
        description:
          "En Belgique, l'accès direct au kiné n'est pas en vigueur. Ce que prévoit le projet d'arrêté royal, ce qui est remboursé aujourd'hui et un calcul pour 2027.",
        seoDescription:
          "Kiné sans prescription en Belgique en 2027 : pas encore en vigueur. Projet d'arrêté, limite de 7 séances, règles actuelles et ticket modérateur calculé.",
        sections: [
          {
            heading: "Faut-il une prescription dans votre cas ?",
            paragraphs: [
              "Ceci est un résumé des sources citées en bas de page, pas un conseil juridique. L'INAMI est l'Institut national d'assurance maladie-invalidité.",
            ],
            table: {
              columns: ["Situation", "Prescription ?", "Remboursé ?"],
              rows: [
                ["Kinésithérapie attestée à l'assurance obligatoire aujourd'hui", "Oui", "Oui, selon les règles de la nomenclature"],
                ["Intake à la première séance d'un traitement prescrit", "Ne doit pas être prescrit à part", "Oui, une fois par année civile"],
                ["Accès direct prévu par le projet", "Non, pour certaines affections", "Non vérifié, pas en vigueur"],
              ],
            },
          },
          {
            heading: "Que doit contenir la prescription du kiné ?",
            paragraphs: [
              "La nomenclature (article 7, la liste officielle des prestations de kinésithérapie) demande au moins ces mentions. Le patient peut les vérifier avant le premier rendez-vous.",
            ],
            bullets: [
              "Nom et prénom du patient.",
              "Nom, prénom et numéro INAMI du prescripteur.",
              "Date et signature.",
              "Nombre maximum de séances.",
              "Diagnostic, ou éléments de diagnostic de l'affection à traiter.",
              "Localisation anatomique, si le diagnostic ne la précise pas.",
              "Date de début du traitement, si elle diffère de la date de prescription. Le traitement doit alors commencer dans les deux mois suivant la prescription pour être remboursé.",
            ],
          },
          {
            heading: "Combien de séances sont remboursées pour une pathologie courante ?",
            paragraphs: [
              "Pour les pathologies courantes, les séances de 30 minutes au cabinet sont limitées à 18 par année civile et par situation pathologique. Les 9 premières se portent en compte sous le code 567011, les 9 suivantes sous le code 560011, au même honoraire. Le kiné peut demander au médecin-conseil 18 séances de plus pour une nouvelle situation pathologique, au maximum deux fois dans l'année. Les pathologies lourdes et les listes Fa et Fb suivent d'autres règles.",
            ],
          },
          {
            heading: "Quel ticket modérateur en 2027 ?",
            paragraphs: [
              "La circulaire de l'INAMI du 24 décembre 2026 fixe l'honoraire d'une séance de 30 minutes au cabinet d'un kiné conventionné à partir du 1er janvier 2027 : 32,27 €. « BIM » désigne le bénéficiaire de l'intervention majorée.",
              "Exemple : une patiente sans BIM fait 18 séances pour une entorse en 2027 chez un kiné conventionné. La mutualité paie 468,36 € et la patiente 112,50 €. C'est notre multiplication des montants officiels. Un kiné non conventionné peut demander davantage.",
            ],
            table: {
              columns: ["Poste", "Honoraire", "Part du patient, sans BIM", "Part du patient, BIM"],
              rows: [
                ["Une séance", "32,27 €", "6,25 €", "2,50 €"],
                ["18 séances", "580,86 €", "112,50 €", "45,00 €"],
                ["Intake, une fois par an", "8,17 €", "rien", "rien"],
              ],
            },
          },
          {
            heading: "Que dit le projet sur l'accès direct ?",
            paragraphs: [
              "Voici ce que la presse médicale belge en a rapporté les 11 et 20 septembre 2026. Le texte peut encore changer.",
              "Le Cartel, un syndicat de médecins, demande un lien formel entre le kiné et une pratique de médecine générale, ou une place dans une équipe pluridisciplinaire. Nous n'avons trouvé aucune règle d'honoraire ou de remboursement pour les séances en accès direct.",
            ],
            table: {
              columns: ["Sujet", "Projet"],
              rows: [
                ["Domaine", "Certaines affections musculosquelettiques, par exemple une entorse de la cheville ou un tennis elbow"],
                ["Limite", "7 séances par an pour une même pathologie"],
                ["Kinés", "Formation spécifique, rapportée comme un master en deux ans et deux ans d'expérience"],
                ["Liste", "Tenue par le SPF Santé publique"],
                ["Médecin généraliste", "S'il est connu, informé au début, pendant et à la fin"],
              ],
            },
          },
          {
            heading: "Que faire en tant que kiné aujourd'hui ?",
            paragraphs: [
              "Pour les exercices entre les séances, voyez [comment envoyer des vidéos d'exercices au patient](/guides/envoyer-exercices-video-patient) et les [obligations MyCareNet de janvier 2027](/guides/kine-mycarenet-2027-belgique). Vous pouvez aussi comparer avec [l'accès direct en France](/guides/kine-sans-ordonnance-acces-direct).",
              "Un programme à la maison n'est pas une séance et ne s'atteste pas comme telle. EasyPhysio, que nous éditons, montre les exercices cochés et la douleur notée. Il est gratuit pour le kiné ; le patient paie {low} à {high} € par mois, plus le prix que vous fixez si vous en fixez un. Il ne facture rien aux mutualités. Si vous êtes conventionné, renseignez-vous auprès de votre union professionnelle avant de fixer un prix, ou laissez-le à 0 €. Le détail est sur [notre page Belgique](/logiciel-exercices-kine/belgique).",
              "Continuez à demander une prescription et surveillez le Moniteur belge. Message à envoyer à un patient qui pose la question :",
            ],
            bullets: [
              "« L'accès direct est annoncé mais pas en vigueur. Pour que vos séances soient remboursées, apportez une prescription de votre médecin, avec le nombre de séances et le diagnostic. »",
            ],
          },
        ],
        sources: [
          {
            label: "INAMI : nomenclature, article 7, version au 1er janvier 2027 (PDF ; lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/SiteCollectionDocuments/nomenclatureart07_20270101_01.pdf",
          },
          {
            label: "INAMI : circulaire des tarifs des kinésithérapeutes au 1er janvier 2027 (PDF ; lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20270701.pdf",
          },
          {
            label: "INAMI : prestations à distance (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/kinesitherapeutes-prestations-a-distance",
          },
          {
            label: "Le Spécialiste, 11 septembre 2026 : projet approuvé et transmis au Conseil d'État (lu le 26/12/2026)",
            url: "https://www.lespecialiste.be/fr/actualites/bij-milde-klachten-kan-je-binnenkort-zonder-voorschrift-naar-kinesist.html",
          },
          {
            label: "Le Spécialiste, 20 septembre 2026 : position du Cartel (lu le 26/12/2026)",
            url: "https://www.lespecialiste.be/fr/actualites/socio-professionnel/acces-direct-a-la-kinesitherapie-le-cartel-veut-preserver-le-role-central-du-generaliste.html",
          },
        ],
      },
      en: {
        title:
          "Physiotherapy without a prescription in Belgium: where does it stand in 2027?",
        seoTitle:
          "Physio without a prescription in Belgium: 2027 status",
        summary:
          "No, you cannot yet have physiotherapy reimbursed without a prescription in Belgium. A draft royal decree for direct access was approved by the Council of Ministers and sent to the Council of State, but we found no publication and no start date on 26 December 2026. Until it is in force, compulsory insurance requires a medical prescription.",
        faq: [
          {
            q: "Can a physiotherapist start preparing for direct access now?",
            a: "You can check the training and experience conditions reported above, but wait for the published decree before relying on them.",
          },
          {
            q: "Does the two-month rule apply to every prescription?",
            a: "The nomenclature states it for prescriptions whose start date differs from the date they were written.",
          },
          {
            q: "What happens after the 18 sessions?",
            a: "A lower-fee code, 560055, exists for further sessions: €11.65 in 2027, of which the insurer pays €5.40 at the ordinary rate.",
          },
          {
            q: "Can video sessions replace visits?",
            a: "Since 1 July 2026, some individual sessions can be given by video, after at least one in-person session and never more than two remote ones in a row.",
          },
          {
            q: "Is direct access coming in January 2027?",
            a: "We found no date. The draft still has to be finalised and published.",
          },
        ],
        description:
          "Direct access to physiotherapy is not yet in force in Belgium. What the draft royal decree says, what is reimbursed today and a worked 2027 patient share.",
        seoDescription:
          "Physio without a prescription in Belgium in 2027: not in force yet. The draft decree, the 7-session limit, today's reimbursement rules and a worked example.",
        sections: [
          {
            heading: "Do you need a prescription in your case?",
            paragraphs: [
              "This is a summary of the sources at the end, not legal advice. INAMI (RIZIV in Dutch) is the national health and disability insurance institute.",
            ],
            table: {
              columns: ["Situation", "Prescription needed?", "Reimbursed?"],
              rows: [
                ["Physiotherapy billed to compulsory insurance today", "Yes", "Yes, within the nomenclature rules"],
                ["Intake fee at the first session of a prescribed treatment", "It must not be prescribed separately", "Yes, once per calendar year"],
                ["Direct access under the draft decree", "No, for listed conditions only", "Not verified, and not in force"],
              ],
            },
          },
          {
            heading: "What must the prescription contain?",
            paragraphs: [
              "The nomenclature (article 7, the official list of physiotherapy services) asks for at least these points. Patients can check them before the first appointment.",
            ],
            bullets: [
              "Patient's first name and surname.",
              "Prescriber's name and INAMI number.",
              "Date and signature.",
              "Maximum number of sessions.",
              "Diagnosis, or the diagnostic elements of the condition to treat.",
              "Where on the body the problem is, if the diagnosis does not say.",
              "Start date of treatment, if it differs from the prescription date. Treatment must then begin within two months of the prescription date to be reimbursed.",
            ],
          },
          {
            heading: "How many sessions are reimbursed for a common condition?",
            paragraphs: [
              "For common conditions, sessions of 30 minutes at the practice are limited to 18 per calendar year and per condition. The first 9 are billed under code 567011, the next 9 under code 560011, at the same fee. The physiotherapist can ask the insurer's advising doctor for 18 more for a new condition, at most twice in the year. Heavy pathologies and the Fa and Fb lists follow other rules.",
            ],
          },
          {
            heading: "How much does a patient pay in 2027?",
            paragraphs: [
              "INAMI's circular of 24 December 2026 gives the fee for a 30-minute session at a contracted practice from 1 January 2027: €32.27. \"Preferential regime\" means the increased reimbursement for people with low incomes.",
              "Example: an ordinary insured patient has 18 sessions for one sprain in 2027 with a contracted physiotherapist. The insurer pays €468.36 and the patient €112.50. This is our multiplication of the official figures. A physiotherapist who is not under contract may charge more.",
            ],
            table: {
              columns: ["Item", "Fee", "Patient share, ordinary", "Patient share, preferential"],
              rows: [
                ["One session", "€32.27", "€6.25", "€2.50"],
                ["18 sessions", "€580.86", "€112.50", "€45.00"],
                ["Intake, once a year", "€8.17", "nothing", "nothing"],
              ],
            },
          },
          {
            heading: "What does the draft say about direct access?",
            paragraphs: [
              "This is what the Belgian medical press reported on 11 and 20 September 2026. The text may still change.",
              "The doctors' union Le Cartel wants a formal link between the physiotherapist and a general practice, or a place in a multidisciplinary team. We found no fee or reimbursement rule for direct access sessions.",
            ],
            table: {
              columns: ["Topic", "Draft"],
              rows: [
                ["Scope", "Certain musculoskeletal conditions, such as an ankle sprain or tennis elbow"],
                ["Limit", "7 sessions a year for the same condition"],
                ["Physiotherapists", "Specific training, reported as a two-year master's degree and two years' experience"],
                ["List", "Kept by the federal public health department"],
                ["GP", "If known, informed at the start, during and at the end"],
              ],
            },
          },
          {
            heading: "What should physiotherapists do now?",
            paragraphs: [
              "For exercises between sessions, see [how to send exercise videos to patients](/guides/envoyer-exercices-video-patient) and the [MyCareNet obligations from January 2027](/guides/kine-mycarenet-2027-belgique). You can also compare with [direct access in France](/guides/kine-sans-ordonnance-acces-direct).",
              "A home programme is not a session and is not billed as one. EasyPhysio, which we make, shows which exercises were marked done and the pain noted. It is free for the physiotherapist; the patient pays €{low} to €{high} a month, plus any price you set. It does not bill insurers. If you are under contract, check with your professional body before setting a price, or leave it at €0. Details are on [our Belgium page, in French](/logiciel-exercices-kine/belgique).",
              "Keep asking for a prescription and watch the Belgian official gazette. A message you can send a patient who asks:",
            ],
            bullets: [
              "\"Direct access is announced but not in force. For your sessions to be reimbursed, please bring a prescription from your doctor, with the number of sessions and the diagnosis.\"",
            ],
          },
        ],
        sources: [
          {
            label: "INAMI: nomenclature article 7, version from 1 January 2027 (PDF, in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/SiteCollectionDocuments/nomenclatureart07_20270101_01.pdf",
          },
          {
            label: "INAMI: circular with physiotherapy rates from 1 January 2027 (PDF, in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20270701.pdf",
          },
          {
            label: "INAMI: remote sessions (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/kinesitherapeutes-prestations-a-distance",
          },
          {
            label: "Le Spécialiste, 11 September 2026: draft approved and sent to the Council of State (in French; read 26/12/2026)",
            url: "https://www.lespecialiste.be/fr/actualites/bij-milde-klachten-kan-je-binnenkort-zonder-voorschrift-naar-kinesist.html",
          },
          {
            label: "Le Spécialiste, 20 September 2026: Le Cartel's position (in French; read 26/12/2026)",
            url: "https://www.lespecialiste.be/fr/actualites/socio-professionnel/acces-direct-a-la-kinesitherapie-le-cartel-veut-preserver-le-role-central-du-generaliste.html",
          },
        ],
      },
    },
  },
  {
    // Obligation MyCareNet du 1er janvier 2027 (pages INAMI relues le 25/12/2026).
    // À revoir en janvier 2027 : le titre et le futur deviennent caducs.
    slug: "kine-mycarenet-2027-belgique",
    audience: "kine",
    published: "2026-12-25",
    updated: "2026-12-26",
    text: {
      fr: {
        title:
          "Kinés en Belgique : ce qui devient obligatoire au 1er janvier 2027",
        seoTitle:
          "eAttest, eFact, eAgreement : kinés au 1er janvier 2027",
        summary:
          "À partir du 1er janvier 2027, les kinés belges doivent utiliser quatre services MyCareNet pour les patients dont les soins sont remboursés par l'assurance obligatoire : eFact, eAttest, eAgreement et Member Data. Les kinés de 67 ans ou plus à cette date sont dispensés, et aucune dérogation individuelle n'est prévue.",
        description:
          "eFact, eAttest, eAgreement et Member Data deviennent obligatoires pour les kinés belges : délais, dispenses, quoi vérifier et la prime télématique.",
        seoDescription:
          "MyCareNet obligatoire pour les kinés belges au 1er janvier 2027 : à quoi servent eFact, eAttest, eAgreement et Member Data, délais et qui est dispensé.",
        faq: [
          {
            q: "eAttest est-il obligatoire en tiers payant ?",
            a: "Non. L'INAMI indique qu'eAttest est obligatoire quand vous n'appliquez pas le tiers payant. Le tiers payant passe par eFact.",
          },
          {
            q: "Puis-je envoyer une eAttest et remettre aussi une attestation papier ?",
            a: "Pas pour la même prestation.",
          },
          {
            q: "La date a-t-elle été reportée ?",
            a: "Nous n'avons trouvé aucun report sur les pages de l'INAMI le 26 décembre 2026.",
          },
          {
            q: "Que faire si le réseau tombe en panne ?",
            a: "Cela ne vous dispense que si la panne répond à la définition de la force majeure. Demandez à l'assistance de votre logiciel et gardez une trace.",
          },
          {
            q: "Ces obligations valent-elles pour les prestations non remboursées ?",
            a: "La formulation de l'INAMI vise les patients dont les soins sont remboursés par l'assurance obligatoire.",
          },
        ],
        sections: [
          {
            heading: "Quels services, et quand les utiliser ?",
            paragraphs: [
              "MyCareNet est l'échange électronique sécurisé avec les mutualités. Quatre services sont concernés. Ceci est un résumé des pages de l'INAMI, pas un conseil juridique.",
            ],
            table: {
              columns: ["Service", "À quoi il sert", "Quand il vous concerne", "Délai ou précision"],
              rows: [
                ["eFact", "Facturation électronique en tiers payant", "La mutualité vous paie directement", "Envoi dans les deux mois"],
                ["eAttest", "Attestation de soins électronique", "Le patient vous paie, sans tiers payant", "Créée le jour de la séance, patient présent"],
                ["eAgreement", "Notifications et demandes d'accord aux médecins-conseils", "Les traitements qui en demandent", "Maisons médicales à l'acte : pas obligatoire tant qu'aucun outil n'existe"],
                ["Member Data", "Données d'assurabilité du patient", "Avant de facturer", "Obligatoire à la même date"],
              ],
            },
          },
          {
            heading: "Qui est dispensé ?",
            paragraphs: [
              "Selon l'INAMI, ce sont les seuls cas.",
            ],
            bullets: [
              "Les kinés âgés de 67 ans ou plus au 1er janvier 2027.",
              "Au cas par cas, la facturation hors du cabinet quand l'électronique est techniquement impossible.",
              "La force majeure. Une panne de logiciel ou de réseau ne compte que si elle répond à cette définition.",
              "La facturation centrale des hôpitaux.",
            ],
          },
          {
            heading: "Que faire en cas d'erreur avec eAttest ?",
            paragraphs: [
              "Une fois le numéro de reçu attribué, l'attestation ne peut plus être modifiée. Vous pouvez l'annuler le jour même. Ensuite, la correction passe par une nouvelle eFact ou une attestation papier. Pour eFact, l'INAMI évoque une amende administrative possible en cas d'envoi tardif, sans en donner le montant.",
            ],
          },
          {
            heading: "Que remettre au patient ?",
            paragraphs: [
              "Le patient reçoit un document justificatif qui montre l'honoraire total, la part couverte par la mutualité et le numéro de reçu, sur papier ou via l'eBox avec son accord. Il est gratuit. L'INAMI demande d'en garder une copie 10 ans, à partir de l'exercice 2023. En cas de justificatif manquant, la page mentionne une amende de 50 € par assuré, plafonnée à 5 000 €.",
            ],
          },
          {
            heading: "La prime télématique : combien et pour qui ?",
            paragraphs: [
              "L'INAMI verse une prime télématique de 800 € par an. Il faut être conventionné toute l'année, réaliser au moins 500 prestations dans l'année (condition levée l'année de la première inscription et la suivante) et utiliser un logiciel agréé. Pour 2025, la demande était ouverte du 28 août au 30 novembre 2026 via ProSanté.",
              "Ces trois profils sont des exemples inventés.",
            ],
            table: {
              columns: ["Exemple", "Prestations de l'année", "Prime"],
              rows: [
                ["Cabinet à temps plein, conventionné toute l'année, logiciel agréé", "1 400", "800 €"],
                ["Temps partiel, troisième année d'inscription", "420", "aucune, sous 500"],
                ["Première année d'inscription", "120", "800 € si les autres conditions sont remplies"],
              ],
            },
          },
          {
            heading: "Que vérifier avant le 1er janvier ?",
            paragraphs: [
              "L'INAMI n'a pas de service d'assistance jour et nuit et renvoie d'abord vers l'assistance de votre logiciel. Testez ensuite un cas de chaque type le premier jour ouvrable, et décidez à l'avance quoi faire si ça échoue.",
              "Pour les tarifs et les prescriptions à la même date, voyez [la kiné sans prescription en Belgique](/guides/kine-sans-prescription-belgique).",
              "Envoyez à l'éditeur de votre logiciel un message comme celui-ci :",
            ],
            bullets: [
              "« Gérez-vous eFact, eAttest, eAgreement et Member Data pour les kinés ? Depuis quelle version ? Comment annuler une eAttest le jour même ? Qui appeler en cas de panne ? »",
            ],
          },
          {
            heading: "Et les programmes d'exercices ?",
            paragraphs: [
              "Ces obligations concernent la facturation. EasyPhysio, que nous éditons, ne facture rien aux mutualités et ne remplace pas votre logiciel de cabinet. Il sert à [envoyer des exercices en vidéo](/guides/envoyer-exercices-video-patient) et à [voir si le patient les fait](/guides/savoir-si-patient-fait-ses-exercices). Il est gratuit pour le kiné ; le patient paie son accès de {low} à {high} € par mois, plus le prix que vous fixez, que vous pouvez laisser à 0 €. L'application existe en français, en anglais, en allemand, en néerlandais et en japonais ; [voir la démo](/demo). Le détail est sur [notre page Belgique](/logiciel-exercices-kine/belgique).",
            ],
          },
        ],
        sources: [
          {
            label: "INAMI : MyCareNet pour les kinésithérapeutes (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes",
          },
          {
            label: "INAMI : questions fréquentes sur les services obligatoires (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes/kinesitherapeutes-utilisation-obligatoire-des-services-electroniques-securises-eagreement-efact-eattest-et-member-data-de-mycarenet-questions-frequemment-posees",
          },
          {
            label: "INAMI : attester les soins avec eAttest (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/attester-les-soins-de-maniere-electronique-avec-eattest",
          },
          {
            label: "INAMI : remettre un document justificatif au patient (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/remettre-un-document-justificatif-au-patient",
          },
          {
            label: "INAMI : prime télématique (lu le 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/prime-telematique",
          },
        ],
      },
      en: {
        title:
          "Physiotherapists in Belgium: what becomes compulsory on 1 January 2027",
        seoTitle:
          "MyCareNet: compulsory for Belgian physios from 2027",
        summary:
          "From 1 January 2027, physiotherapists in Belgium must use four MyCareNet services for patients covered by compulsory health insurance: eFact, eAttest, eAgreement and Member Data. Physiotherapists aged 67 or over on that date are exempt, and there is no individual exemption.",
        description:
          "eFact, eAttest, eAgreement and Member Data become compulsory for Belgian physiotherapists: deadlines, exemptions, what to check and the telematics bonus.",
        seoDescription:
          "MyCareNet becomes compulsory for Belgian physios on 1 January 2027: what eFact, eAttest, eAgreement and Member Data do, deadlines and who is exempted.",
        faq: [
          {
            q: "Is eAttest compulsory under third-party payment?",
            a: "No. INAMI says eAttest is compulsory when you do not apply third-party payment. Third-party billing goes through eFact.",
          },
          {
            q: "Can I send an eAttest and also hand over a paper certificate?",
            a: "Not for the same treatment.",
          },
          {
            q: "Has the date been postponed?",
            a: "We found no postponement on the INAMI pages on 26 December 2026.",
          },
          {
            q: "What if my network is down on the day?",
            a: "It only exempts you if it meets the definition of force majeure. Ask your software helpdesk how to proceed and keep a trace.",
          },
          {
            q: "Do these obligations apply to non-reimbursed services?",
            a: "INAMI's wording concerns patients whose care is reimbursed by compulsory insurance.",
          },
        ],
        sections: [
          {
            heading: "Which four services, and when do you need them?",
            paragraphs: [
              "MyCareNet is the secure electronic exchange with the mutual insurers. INAMI (RIZIV in Dutch) is the national health and disability insurance institute. Four services are concerned. This is a summary of its pages, not legal advice.",
            ],
            table: {
              columns: ["Service", "What it does", "When you need it", "Deadline or detail"],
              rows: [
                ["eFact", "Electronic billing under third-party payment", "The mutual insurer pays you directly", "Send within two months"],
                ["eAttest", "Electronic certificate of care", "The patient pays you and you do not apply third-party payment", "Created on the day of the session, patient present"],
                ["eAgreement", "Notifications and approval requests to the insurer's advising doctors", "Treatments that need them", "Fee-for-service medical centres: not required until a tool exists"],
                ["Member Data", "The patient's insurance status", "Before billing", "Compulsory from the same date"],
              ],
            },
          },
          {
            heading: "Who is exempt?",
            paragraphs: [
              "According to INAMI, these are the only cases.",
            ],
            bullets: [
              "Physiotherapists who are 67 or older on 1 January 2027.",
              "Occasional cases where you bill outside your practice and electronic billing is technically impossible.",
              "Force majeure. A software or network failure only counts if it meets that legal definition.",
              "Hospital central billing.",
            ],
          },
          {
            heading: "What happens if you make a mistake with eAttest?",
            paragraphs: [
              "Once a receipt number has been issued, the certificate cannot be changed. You can cancel it on the same day. Later, you correct it with a new eFact or a paper certificate. For eFact, INAMI mentions a possible administrative fine for late sending, without stating the amount.",
            ],
          },
          {
            heading: "What must you give the patient?",
            paragraphs: [
              "The patient receives a supporting document showing the total fee, what the insurer covers and the receipt number, on paper or through eBox if they agree. It is free. INAMI asks you to keep a copy for 10 years, from the 2023 accounting year. For a missing supporting document, the page states a fine of €50 per insured person, up to €5,000.",
            ],
          },
          {
            heading: "Is there money for going digital?",
            paragraphs: [
              "INAMI pays a telematics bonus of €800 a year. The conditions: be a contracted physiotherapist for the whole year, deliver at least 500 services in the year (waived for the year of first registration and the following one) and use approved software. For 2025, claims were open from 28 August to 30 November 2026 through ProSanté.",
              "These three profiles are invented examples.",
            ],
            table: {
              columns: ["Example", "Sessions in the year", "Bonus"],
              rows: [
                ["Full-time practice, contracted all year, approved software", "1,400", "€800"],
                ["Part-time practice, third year of registration", "420", "none, below 500"],
                ["First year of registration", "120", "€800 if the other conditions are met"],
              ],
            },
          },
          {
            heading: "What should you check before 1 January?",
            paragraphs: [
              "INAMI has no round-the-clock helpdesk and asks you to contact your software helpdesk first. Then try one session of each type on the first working day, and decide what you will do if something fails.",
              "For what changes in fees and prescriptions at the same date, see [physiotherapy without a prescription in Belgium](/guides/kine-sans-prescription-belgique).",
              "Send your software publisher a message like this:",
            ],
            bullets: [
              "\"Do you handle eFact, eAttest, eAgreement and Member Data for physiotherapists? From which version? How do I cancel an eAttest the same day? Who do I call if it fails?\"",
            ],
          },
          {
            heading: "Does this cover exercise programmes?",
            paragraphs: [
              "No. These rules are about billing. EasyPhysio, which we make, bills nothing to insurers and does not replace your practice software. It sends [exercise videos to patients](/guides/envoyer-exercices-video-patient) and shows [whether they do them](/guides/savoir-si-patient-fait-ses-exercices). It is free for the physiotherapist; the patient pays €{low} to €{high} a month for access, plus your own price, which you can leave at €0. The app is in English, French, German, Dutch and Japanese; [try the demo](/demo). Details are on [our Belgium page, in French](/logiciel-exercices-kine/belgique).",
            ],
          },
        ],
        sources: [
          {
            label: "INAMI: MyCareNet for physiotherapists (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes",
          },
          {
            label: "INAMI: frequently asked questions on the compulsory services (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes/kinesitherapeutes-utilisation-obligatoire-des-services-electroniques-securises-eagreement-efact-eattest-et-member-data-de-mycarenet-questions-frequemment-posees",
          },
          {
            label: "INAMI: certifying care with eAttest (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/attester-les-soins-de-maniere-electronique-avec-eattest",
          },
          {
            label: "INAMI: the supporting document for the patient (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/remettre-un-document-justificatif-au-patient",
          },
          {
            label: "INAMI: telematics bonus (in French; read 26/12/2026)",
            url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/prime-telematique",
          },
        ],
      },
    },
  },
  ...OVERSEAS_GUIDES,
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
