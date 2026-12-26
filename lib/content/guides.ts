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
    updated: "2026-12-23",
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
    updated: "2026-12-20",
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
    updated: "2026-12-20",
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
        sections: [
          {
            heading: "Le sportif en fait trop, ou pas assez",
            paragraphs: [
              "Un sportif blessé veut une date. Entre deux rendez-vous, il teste, il ajoute une sortie, il saute la partie ennuyeuse du programme. Vous l'apprenez une ou deux semaines plus tard, souvent parce qu'il a mal.",
              "Or le souvenir est trompeur. Dans une étude de 2018 sur 54 adultes ayant mal au genou, le carnet annonçait 220 exercices et le capteur 176."
            ]
          },
          {
            heading: "Que relever entre deux rendez-vous ?",
            paragraphs: [
              "Une ligne par séance suffit, à condition de la remplir le jour même."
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
        sections: [
          {
            heading: "Athletes do too much, or too little",
            paragraphs: [
              "An injured athlete wants a date. Between appointments they test things, add a run, skip the boring part of the programme. You hear about it a week or two later, often because it hurts.",
              "And memory misleads. In a 2018 study of 54 adults with knee pain, diaries showed 220 exercises and the sensor 176."
            ]
          },
          {
            heading: "What should you record between appointments?",
            paragraphs: [
              "One line per session is enough, provided it is filled in the same day."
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
    updated: "2026-12-22",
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
            paragraphs: ["Ce sont des liens statistiques, pas des preuves de cause à effet."],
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
            paragraphs: ["These are statistical links, not proof of cause and effect."],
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
    updated: "2026-12-21",
    text: {
      fr: {
        title: "Savoir si votre patient fait ses exercices à la maison",
        summary: "Demander ne suffit pas : dans une étude de 2018, les patients notaient 220 exercices dans leur carnet quand un capteur caché en comptait 176. Le plus simple reste un relevé fait au moment de la séance, sur le téléphone, avec la douleur notée.",
        faq: [
          {
            q: "Une application est-elle plus fiable qu'un carnet ?",
            a: "Elle enregistre la date au moment de la séance, ce qu'un carnet rempli la veille du rendez-vous ne fait pas. Elle ne prouve pas que le mouvement a été bien fait. Aucune étude n'a encore comparé EasyPhysio à un capteur."
          },
          {
            q: "Faut-il une montre connectée ou une caméra ?",
            a: "Non. Le patient suit sa séance sur son téléphone et indique sa douleur à la fin."
          }
        ],
        description: "Les patients surestiment leurs exercices : 220 notés au carnet, 176 mesurés par capteur. Quatre façons de savoir si un patient suit son programme.",
        sections: [
          {
            heading: "Peut-on croire un patient qui dit avoir fait ses exercices ?",
            paragraphs: [
              "En 2018, une équipe australienne a caché un capteur de mouvement dans le lest de cheville de 54 adultes souffrant du genou. Pendant 12 semaines, ils ont aussi tenu un carnet papier. Résultat médian : 220 exercices notés dans le carnet, 176 comptés par le capteur.",
              "L'écart est d'un quart. Les auteurs jugent aussi peu fiable la note sur 10 que le patient donne à sa propre assiduité. Ce n'est pas forcément un mensonge : rempli de mémoire, un carnet se trompe facilement. Les autres études sont réunies ici : [les chiffres de l'observance](/guides/observance-exercices-domicile-chiffres)."
            ]
          },
          {
            heading: "Quatre façons de le savoir, comparées",
            paragraphs: [
              "Aucune n'est parfaite. Elles se distinguent surtout par le moment où l'information est notée."
            ],
            table: {
              columns: ["Méthode", "Ce que vous apprenez", "Sa limite"],
              rows: [
                ["Demander au rendez-vous", "Ce dont le patient se souvient", "Souvent trop optimiste, aucun détail par jour"],
                ["Carnet ou fiche à cocher", "Les jours cochés", "Surestime d'environ un quart dans l'étude de 2018"],
                ["Faire refaire l'exercice au cabinet", "La qualité du mouvement", "Ne dit pas combien de fois il a été fait"],
                ["Application avec séance guidée", "Date de chaque séance terminée et douleur notée", "Repose sur la bonne foi : un patient peut valider sans avoir bougé"]
              ]
            }
          },
          {
            heading: "Que demander pour avoir une vraie réponse ?",
            paragraphs: ["« Vous avez fait vos exercices ? » appelle un oui. Ces questions ouvrent la discussion. Une réponse vague sur l'heure, ou un geste hésitant, en dit long."]
          },
          {
            heading: "Qui risque de décrocher ?",
            paragraphs: [
              "Une revue de 20 études (Jack et ses collègues, 2010) relie une faible observance à plusieurs signes : peu d'activité physique avant le traitement, peu de confiance en soi, anxiété ou dépression, entourage peu présent, et douleur qui augmente pendant l'exercice.",
              "Ce dernier point se repère vite si la douleur est notée à chaque séance, et passe inaperçu si on ne la découvre que deux semaines plus tard."
            ]
          },
          {
            heading: "Ce que vous voyez dans EasyPhysio",
            paragraphs: ["Chaque séance terminée est enregistrée le jour même. Votre tableau de bord montre :"],
            bullets: [
              "les séances faites, comparées au nombre prévu par semaine ;",
              "la douleur notée sur 10 et son évolution ;",
              "les patients en retard ou qui signalent une douleur élevée, en premier ;",
              "les messages du patient, au même endroit."
            ]
          }
        ],
        sources: [
          {
            label: "Nicolson et al., JOSPT, 2018 : carnets comparés à un capteur (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          },
          {
            label: "Jack et al., Manual Therapy, 2010 : revue de 20 études (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/20163979/"
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017 : revue de 30 études (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          }
        ]
      },
      en: {
        title: "How to know if your patient does their home exercises",
        summary: "Asking is not enough: in a 2018 study, patients wrote down 220 exercises in their diary while a hidden sensor counted 176. The simplest fix is a record made at the time of the session, on the phone, with pain rated.",
        faq: [
          {
            q: "Is an app more reliable than a diary?",
            a: "It records the date at the time of the session, which a diary filled in the night before does not. It doesn't prove the movement was done well. No study has yet compared EasyPhysio with a sensor."
          },
          {
            q: "Do you need a smartwatch or a camera?",
            a: "No. The patient follows the session on their phone and rates their pain at the end."
          }
        ],
        description: "Patients overestimate their home exercise: 220 in the diary, 176 counted by a sensor. Four ways to know whether a patient follows their programme.",
        sections: [
          {
            heading: "Can you believe a patient who says they did their exercises?",
            paragraphs: [
              "In 2018, a research team hid a motion sensor in the ankle weight of 54 adults with knee pain. For 12 weeks they also kept a paper diary. Median result: 220 exercises written in the diary, 176 counted by the sensor.",
              "That is a gap of one quarter. The authors also found that patients' own 0 to 10 rating of their adherence was not very reliable. It isn't necessarily lying: filled in from memory, a diary can easily be wrong. The other studies are gathered here: [home exercise adherence figures](/guides/observance-exercices-domicile-chiffres)."
            ]
          },
          {
            heading: "Four ways to find out, compared",
            paragraphs: [
              "None is perfect. They differ mostly in when the information is written down."
            ],
            table: {
              columns: ["Method", "What you learn", "Its limit"],
              rows: [
                ["Asking at the appointment", "What the patient remembers", "Often too optimistic, no day-by-day detail"],
                ["Diary or tick sheet", "The days ticked", "Overestimated by about a quarter in the 2018 study"],
                ["Having them repeat the exercise", "Quality of the movement", "Doesn't say how often it was done"],
                ["App with a guided session", "Date of each completed session and pain rated", "Relies on good faith: a patient can tick it off without moving"]
              ]
            }
          },
          {
            heading: "What should you ask to get a real answer?",
            paragraphs: ["\"Did you do your exercises?\" invites a yes. These questions open the conversation. A vague answer about the time, or a hesitant movement, says a lot."]
          },
          {
            heading: "Who is likely to drop off?",
            paragraphs: [
              "A review of 20 studies (Jack and colleagues, 2010) links poor adherence to several signs: little physical activity before treatment, low confidence, anxiety or depression, little support from others, and pain that increases during exercise.",
              "That last one is quick to spot if pain is rated at every session, and goes unnoticed if you only hear about it two weeks later."
            ]
          },
          {
            heading: "What you see in EasyPhysio",
            paragraphs: ["Each completed session is recorded the same day. Your dashboard shows:"],
            bullets: [
              "sessions done, against the number planned per week;",
              "pain rated out of 10 and how it changes;",
              "patients who are behind or report high pain, first;",
              "the patient's messages, in the same place."
            ]
          }
        ],
        sources: [
          {
            label: "Nicolson et al., JOSPT, 2018: diaries compared with a sensor (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          },
          {
            label: "Jack et al., Manual Therapy, 2010: review of 20 studies (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/20163979/"
          },
          {
            label: "Essery et al., Disability and Rehabilitation, 2017: review of 30 studies (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          }
        ]
      }
    },
  },
  {
    slug: "envoyer-exercices-video-patient",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-21",
    text: {
      fr: {
        title: "Envoyer des exercices en vidéo à vos patients",
        summary: "Pour un document isolé, utilisez la messagerie de Mon espace santé. Pour une séance complète, une application montre la vidéo, la dose et l'ordre, puis vous dit si c'est fait. Évitez l'e-mail ordinaire : la CNIL ne le juge pas sûr a priori pour des données de santé.",
        faq: [
          {
            q: "Puis-je envoyer une vidéo d'exercice par WhatsApp ?",
            a: "Une vidéo générale sans nom ni pathologie ne dit rien de la santé du patient. Dès que le message parle de son problème, il contient des données de santé, et une messagerie grand public n'est pas un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."
          },
          {
            q: "Le patient peut-il m'écrire le premier sur Mon espace santé ?",
            a: "Non. Selon l'Agence du Numérique en Santé, un patient ne peut écrire qu'à un professionnel qui l'a déjà contacté."
          },
          {
            q: "Puis-je utiliser mes propres vidéos dans EasyPhysio ?",
            a: "Oui, en MP4 ou MOV, en plus des exercices filmés de la bibliothèque."
          }
        ],
        description: "WhatsApp, SMS, e-mail, Mon espace santé ou application : comment envoyer des exercices en vidéo à un patient, ce que dit la CNIL et comment bien filmer.",
        sections: [
          {
            heading: "Par où envoyer une vidéo d'exercice ?",
            paragraphs: [
              "Le fichier vidéo seul n'est pas une donnée de santé. Il le devient quand il est lié à un patient et à son problème : « voici pour votre épaule, M. Durand »."
            ],
            table: {
              columns: ["Canal", "Pour des données de santé", "Côté pratique"],
              rows: [
                ["E-mail ordinaire", "« Pas a priori un moyen de communication sûr », selon la CNIL", "Les vidéos lourdes ne passent pas"],
                ["SMS, WhatsApp", "Messageries grand public, hors du cadre [HDS](/guides/appli-kine-hebergement-hds)", "La vidéo se perd dans la conversation"],
                ["Mon espace santé (MSSanté)", "Messagerie sécurisée prévue pour cela", "Vous devez écrire en premier ; le patient peut ensuite répondre"],
                ["Application d'exercices", "Demandez le nom de l'hébergeur certifié HDS", "Séance dans l'ordre, répétitions, retour du patient"]
              ]
            }
          },
          {
            heading: "Envoyer une séance filmée en trois étapes",
            paragraphs: [
              "Avec EasyPhysio, vous partez d'exercices filmés par un kiné ou animés, ou vous ajoutez vos propres vidéos (MP4 ou MOV)."
            ]
          },
          {
            heading: "Filmer un exercice avec son téléphone",
            paragraphs: ["Pas besoin de matériel. Ce qui change vraiment le résultat :"],
            bullets: [
              "le téléphone posé, jamais tenu à la main, à hauteur du mouvement ;",
              "le corps entier dans l'image, de profil ou de face selon ce qui se voit le mieux ;",
              "une lumière devant la personne filmée, pas une fenêtre derrière elle ;",
              "deux ou trois répétitions à vitesse réelle, pas une démonstration de deux minutes ;",
              "un fond vide, sans affiche ni dossier d'un autre patient ;",
              "si c'est le patient que vous filmez, son accord, et de préférence avec son propre téléphone."
            ]
          },
          {
            heading: "Que doit-on lire à côté de la vidéo ?",
            paragraphs: [
              "Une vidéo montre le geste, pas la dose. Si vous l'envoyez hors d'une application, copiez ces cinq lignes et remplissez-les."
            ]
          },
          {
            heading: "Écrire à un patient par Mon espace santé",
            paragraphs: [
              "Le patient a une messagerie sécurisée dès que son espace existe, sauf s'il s'y est opposé. Selon l'Agence du Numérique en Santé, seul le professionnel peut ouvrir la conversation, depuis sa boîte MSSanté. Le patient ne voit que votre nom, pas votre adresse.",
              "Pour arrêter les échanges, envoyez-lui un message dont l'objet contient seulement [FIN]. C'est une bonne solution pour un document ponctuel. Elle ne vous dira pas si l'exercice a été fait."
            ]
          }
        ],
        sources: [
          {
            label: "CNIL : sécurité des données de santé (consulté le 20/12/2026)",
            url: "https://cnil.fr/fr/securite-des-donnees-de-sante"
          },
          {
            label: "Agence du Numérique en Santé : écrire à ses patients par Mon espace santé (mis à jour le 29/07/2026)",
            url: "https://esante.gouv.fr/faq/en-tant-que-professionnel-habilite-et-avec-mon-espace-sante-ai-je-la-main-sur-la-communication-avec-les-patients-mssante"
          },
          {
            label: "Agence du Numérique en Santé : liste des hébergeurs certifiés HDS (consultée le 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies"
          }
        ]
      },
      en: {
        title: "Sending exercise videos to your patients",
        summary: "In France, use the Mon espace santé secure mailbox for a one-off document. For a full session, an app shows the video, the dose and the order, then tells you if it was done. Avoid ordinary email: the data protection authority (CNIL) does not consider it safe by default for health data.",
        faq: [
          {
            q: "Can I send an exercise video on WhatsApp?",
            a: "A general video with no name or condition says nothing about the patient's health. Once the message mentions their problem it contains health data, and consumer messaging is not a [certified health-data host](/guides/appli-kine-hebergement-hds)."
          },
          {
            q: "Can the patient write to me first on Mon espace santé?",
            a: "No. According to the Agence du Numérique en Santé, a patient can only write to a professional who has already contacted them."
          },
          {
            q: "Can I use my own videos in EasyPhysio?",
            a: "Yes, in MP4 or MOV, alongside the filmed exercises in the library."
          }
        ],
        description: "WhatsApp, text, email, Mon espace santé or an app: how to send exercise videos to a patient in France, what the CNIL says, and how to film them well.",
        sections: [
          {
            heading: "Which channel should you use?",
            paragraphs: [
              "A video file on its own is not health data. It becomes health data once tied to a patient and their problem: \"this is for your shoulder, Mr Durand\"."
            ],
            table: {
              columns: ["Channel", "For health data", "In practice"],
              rows: [
                ["Ordinary email", "Not a safe means of communication by default, says the CNIL", "Large videos won't go through"],
                ["Text, WhatsApp", "Consumer messaging, outside the [HDS framework](/guides/appli-kine-hebergement-hds)", "The video gets lost in the chat"],
                ["Mon espace santé (MSSanté)", "Secure mailbox designed for this in France", "You must write first; the patient can then reply"],
                ["Exercise app", "Ask for the name of the HDS-certified host", "Ordered session, repetitions, feedback from the patient"]
              ]
            }
          },
          {
            heading: "Sending a filmed session in three steps",
            paragraphs: [
              "With EasyPhysio, you start from exercises filmed by a physio or animated, or add your own videos (MP4 or MOV)."
            ]
          },
          {
            heading: "Filming an exercise with your phone",
            paragraphs: ["No special equipment needed. What really changes the result:"],
            bullets: [
              "the phone resting on something, never handheld, level with the movement;",
              "the whole body in the frame, from the side or front depending on what shows best;",
              "light in front of the person, not a window behind them;",
              "two or three repetitions at real speed, not a two-minute demonstration;",
              "an empty background, with no other patient's file in view;",
              "if you film the patient, their consent, and preferably on their own phone."
            ]
          },
          {
            heading: "What should be written next to the video?",
            paragraphs: [
              "A video shows the movement, not the dose. If you send it outside an app, copy these five lines and fill them in."
            ]
          },
          {
            heading: "Writing to a patient through Mon espace santé",
            paragraphs: [
              "Patients in France have a secure mailbox as soon as their Mon espace santé exists, unless they opted out. According to the Agence du Numérique en Santé, only the professional can start the conversation, from their MSSanté mailbox. The patient sees your name, not your address.",
              "To end the exchange, send a message whose subject is only [FIN]. It suits a one-off document. It won't tell you whether the exercise was done."
            ]
          }
        ],
        sources: [
          {
            label: "CNIL (French data protection authority): security of health data (checked 20/12/2026)",
            url: "https://cnil.fr/fr/securite-des-donnees-de-sante"
          },
          {
            label: "Agence du Numérique en Santé: writing to patients through Mon espace santé (updated 29/07/2026)",
            url: "https://esante.gouv.fr/faq/en-tant-que-professionnel-habilite-et-avec-mon-espace-sante-ai-je-la-main-sur-la-communication-avec-les-patients-mssante"
          },
          {
            label: "Agence du Numérique en Santé: list of HDS-certified hosts (checked 20/12/2026)",
            url: "https://esante.gouv.fr/produits-services/cybersecurite/hds/liste-des-hebergeurs-certifies"
          }
        ]
      }
    },
  },
  {
    slug: "fiche-exercices-kine-imprimer-pdf",
    audience: "kine",
    published: "2026-12-06",
    updated: "2026-12-22",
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
        seoDescription: "Carnet de suivi de la douleur en PDF gratuit : une note matin et soir de 0 à 10, pendant 14 jours. Et l'erreur qui rend un carnet inutile.",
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
        seoTitle: "Printable pain diary: free PDF template (14 days)",
        seoDescription: "Free pain diary template (PDF): a 0 to 10 score morning and evening for 14 days, to show your physio or doctor. And the mistake that ruins a diary.",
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
    updated: "2026-12-23",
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
        seoTitle: "Physiotherapy assessment form: free PDF and Word",
        seoDescription: "Free blank physiotherapy assessment form (PDF or Word, 2 pages): history, findings, function, goals, plan, discharge. And what UK bodies expect in a record.",
        description: "A blank two-page physiotherapy assessment form as a free PDF, and what the UK professional bodies expect a record to contain.",
        summary: "This blank physiotherapy assessment form is a free two-page PDF, with no sign-up: the first assessment, then progress and discharge. There is also a Word version you can edit. In the UK, neither the CSP nor the HCPC sets a compulsory layout. The CSP asks that assessment, treatment and judgement are all recorded, and that written notes are signed with the name printed.",
        sections: [
          {
            heading: "What does the form cover?",
            paragraphs: ["The headings are general on purpose. Add your own tests for the knee, shoulder or neuro patient in front of you."],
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
    updated: "2026-12-24",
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
        seoDescription: "Prix 2026 de 12 logiciels d'exercices pour kiné, relevés sur leurs sites avec sources datées. Lequel choisir selon votre budget et vos patients.",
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
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Physitrack : prix 2026 et alternative gratuite pour les kinés",
        seoTitle: "Physitrack : prix 2026 et alternative gratuite pour kinés",
        summary: "EasyPhysio est une alternative gratuite à Physitrack pour le kiné : pas d'abonnement, pas de limite de patients, exercices filmés et suivi de la douleur, données hébergées en France (HDS).",
        faq: [
          { q: "Combien coûte Physitrack ?", a: "Selon sa page de prix relevée le 23/12/2026, 22,95 € HT par praticien et par mois pour les programmes d'exercices, 10 % de moins en paiement annuel. La téléconsultation est une option à 11,99 € par praticien et par mois. Les prix peuvent changer : vérifiez sur le site de l'éditeur." },
          { q: "Physitrack est-il gratuit ?", a: "Non : Physitrack propose un essai gratuit de 2 semaines, puis un abonnement par praticien. Seule l'application patient, PhysiApp, est gratuite." },
          { q: "Où Physitrack héberge-t-il les données des kinés français ?", a: "Selon sa page sécurité (mise à jour en février 2026), l'instance française est hébergée chez AWS à Francfort, en Allemagne. Elle cite les normes ISO 27001 et 27018 ; la certification HDS n'y est pas mentionnée." },
          { q: "Existe-t-il une alternative gratuite à Physitrack ?", a: "Oui : EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients." },
          { q: "Peut-on passer de Physitrack à EasyPhysio progressivement ?", a: "Oui : commencez avec vos nouveaux patients sur EasyPhysio et gardez Physitrack pour les patients en cours le temps de comparer." },
        ],
        description:
          "Physitrack coûte 22,95 € HT par praticien et par mois. EasyPhysio est gratuit pour le kiné, en français, hébergé HDS en France. Ce qui change.",
        sections: [
          {
            heading: "Combien coûte Physitrack en 2026 ?",
            paragraphs: [
              "22,95 € HT par praticien et par mois en dessous de 20 praticiens, 10 % de moins en paiement annuel, après 2 semaines d'essai gratuit. La téléconsultation s'ajoute : 11,99 € par praticien et par mois (prix relevés le 23 décembre 2026).",
              "Pour un kiné français, deux points peuvent peser : l'abonnement est dû chaque mois, même avec peu de patients actifs, et les données sont hébergées hors de France. Selon la page sécurité de Physitrack, l'instance française est chez AWS à Francfort ; la certification HDS n'y est pas mentionnée.",
            ],
          },
          {
            heading: "Physitrack et EasyPhysio, point par point",
            paragraphs: ["Là où Physitrack facture chaque praticien tous les mois, EasyPhysio ne coûte rien au kiné. Vous y voyez aussi [si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)."],
            table: {
              columns: ["Critère", "Physitrack", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "22,95 € HT par praticien et par mois", "0 €"],
                ["Ce que paie le patient", "Rien : l'application est gratuite", "L'accès à l'application et le programme de son kiné (détail plus bas)"],
                ["Essayer", "2 semaines", "[Démo](/demo) sans inscription, puis compte gratuit sans limite de durée"],
                ["Téléconsultation", "En option, 11,99 € par praticien et par mois", "Non"],
                ["Données des patients français", "Chez AWS à Francfort ; certification HDS non mentionnée", "En France, [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)"],
              ],
            },
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec Physitrack, le praticien paie son abonnement et l'application patient est gratuite : à 22,95 € HT par mois, cela fait 275,40 € HT par an et par praticien.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission. Le kiné peut donc être [rémunéré pour son suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "Ce que Physitrack fait mieux aujourd'hui",
            paragraphs: [
              "Sa bibliothèque d'exercices est beaucoup plus vaste, il est traduit dans de nombreuses langues, et il propose la téléconsultation vidéo. La bibliothèque d'EasyPhysio est plus courte, centrée sur des exercices filmés, et il n'y a pas de téléconsultation. S'il vous faut l'une de ces fonctions, gardez Physitrack.",
            ],
          },
          {
            heading: "Passer de Physitrack à EasyPhysio",
            paragraphs: [
              "Commencez par un seul nouveau patient et gardez Physitrack pour les autres, le temps de comparer. La [démo](/demo) s'ouvre sans inscription, avec des patients fictifs. Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les autres options (Andrew, Axomove, Hexfit, KineHub, Physiom, Weasyo).",
            ],
          },
        ],
        sources: [
          { label: "Physitrack : tarifs (page officielle, consultée le 21/12/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
          { label: "Physitrack : sécurité et hébergement (page officielle, mise à jour en février 2026, consultée le 15/12/2026)", url: "https://www.physitrack.com/security" },
        ],
      },
      en: {
        title: "Physitrack pricing in 2026, and what the alternatives cost",
        seoTitle: "Physitrack pricing 2026 and cheaper alternatives",
        seoDescription: "Physitrack costs $23.99, £19.49 or €22.95 per practitioner a month, with no team discount. Yearly totals for 1, 4 and 10, next to four alternatives.",
        summary: "Physitrack costs $23.99 a month per practitioner in the US, £19.49 in the UK and €22.95 in the euro area, before tax, with 10% off if you pay yearly. There is no team discount below 20 practitioners. SimpleSet, Exercise Pro Live and Rehab My Patient all cost less per person. EasyPhysio, ours, is free for the physio because the patient pays for access.",
        description: "What Physitrack costs in six countries, what 1, 4 and 10 practitioners pay in a year, which alternatives are cheaper, and when to keep Physitrack.",
        faq: [
          { q: "How much does Physitrack cost?", a: "For exercise programmes, per practitioner per month before tax: $23.99 in the US, £19.49 in the UK, A$30.99 in Australia, €22.95 in the euro area. Paying yearly takes 10% off. The euro price was read on its pricing page on 25 December 2026, the others on 23 December." },
          { q: "Is Physitrack free?", a: "No. Physitrack offers a 2-week free trial, then a subscription for each practitioner. Only the patient app, PhysiApp, is free." },
          { q: "Does Physitrack get cheaper with more practitioners?", a: "Not in the online calculator: on 25 December 2026, ten practitioners cost ten times the price of one. From 20 practitioners, the page asks you to get in touch." },
          { q: "What is the difference between Physitrack HEP and Physitrack EMR?", a: "HEP is the exercise programme tool. EMR is the newer plan with scheduling, charting and patient payments. It was shown at €20.99 a month instead of €29.99 for practices that join before 1 January 2027." },
          { q: "Is there a free alternative to Physitrack?", a: "HEP2go has a free version for printed handouts. EasyPhysio, ours, is free for the physio with no patient limit; the patient pays for app access after a {trial}-day trial. It isn't suitable for US clinics covered by HIPAA, because we don't offer a business associate agreement." },
        ],
        sections: [
          {
            heading: "How much does Physitrack cost in your country?",
            paragraphs: ["The pricing page shows each visitor their local price. These are for one practitioner and exercise programmes only, read on 23 December 2026 (we checked the euro price again on 25 December). The free trial lasts 2 weeks."],
            table: {
              columns: ["Country", "Physitrack, per month", "Tax"],
              rows: [
                ["United Kingdom", "£19.49", "VAT extra"],
                ["Ireland and the euro area", "€22.95", "Tax extra"],
                ["United States", "$23.99", "Sales tax in New York State only"],
                ["Canada", "CA$29.99", "Tax extra"],
                ["Australia", "A$30.99", "No GST charged"],
                ["New Zealand", "NZ$32.99", "Tax extra"],
              ],
            },
          },
          {
            heading: "What 1, 4 or 10 practitioners pay in a year",
            paragraphs: ["We worked out these totals from the US prices on each vendor's own page, read between 23 and 25 December 2026. They are before tax and use the yearly price. We make EasyPhysio, so it comes last."],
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
            heading: "And in the UK?",
            paragraphs: ["One practitioner paying yearly comes to about £210 with Physitrack, before VAT. Rehab My Patient lists £123.34 a year for one practitioner, and from £14.42 a month for a clinic of two or more: see [Rehab My Patient](/guides/alternative-rehab-my-patient)."],
          },
          {
            heading: "Which alternative fits you?",
            paragraphs: ["Start from the reason you are looking:"],
            table: {
              columns: ["What you want", "Look at", "Good to know"],
              rows: [
                ["A lower bill for a team", "Exercise Pro Live", "US$79 per user a year for 6 to 10 users"],
                ["Clinic software from Jane", "SimpleSet", "Syncs with Jane: see [SimpleSet alternatives](/guides/alternative-simpleset)"],
                ["A UK vendor with telehealth included", "Rehab My Patient", "14-day trial, no card needed"],
                ["Printed handouts", "HEP2go", "Free to print, US$7 a month to email or text: see [HEP2go](/guides/alternative-hep2go)"],
                ["Courses for US clinicians", "MedBridge", "See [MedBridge alternatives](/guides/alternative-medbridge)"],
                ["No software cost for the physio", "EasyPhysio (ours)", "Patients pay for access. English, French, German and Dutch"],
              ],
            },
          },
          {
            heading: "Physitrack or EasyPhysio: who pays?",
            paragraphs: [
              "With Physitrack the practitioner pays and the patient app is free. With EasyPhysio it is the other way round. A patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial.",
              "You can also charge for your programme, €{kine} a month by default, or set it to zero. It goes to your own account and we take no commission. If your patients shouldn't pay anything, choose one of the other tools.",
            ],
            table: {
              columns: ["Criterion", "Physitrack", "EasyPhysio"],
              rows: [
                ["Exercises", "18,000+ according to the vendor", "A much shorter library of filmed exercises, plus your own"],
                ["Trying it", "2 weeks", "[Demo](/demo) with no sign-up, then a free account"],
                ["Telehealth", "Add-on, $11.99, £11.99 or €11.99 per practitioner per month", "No"],
                ["Following the patient", "Progress tracking", "[Sessions done and pain](/guides/savoir-si-patient-fait-ses-exercices)"],
              ],
            },
          },
          {
            heading: "When you should keep Physitrack",
            paragraphs: ["We would stay if one of these is true:"],
            bullets: [
              "you use a wide range of exercises: ours is a far smaller library;",
              "you run video consultations from the same tool;",
              "your patients need a language other than English, French, German and Dutch;",
              "you want booking, notes and exercises from one vendor, which its EMR plan now offers.",
            ],
          },
          {
            heading: "How to switch without losing a patient",
            paragraphs: [
              "Leave current patients where they are and start one new patient on the other tool. Compare after two weeks: did they open it, and did you spend less time on it?",
              "Our [demo](/demo) shows the physio side and the patient side with fictional patients. For more tools, see the [full price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "Physitrack: pricing (price per country, checked 23 and 25/12/2026)", url: "https://www.physitrack.com/pricing" },
          { label: "SimpleSet: pricing (checked 25/12/2026)", url: "https://www.simpleset.net/pricing" },
          { label: "Exercise Pro Live: pricing (checked 25/12/2026)", url: "https://www.exerciseprolive.com/hep-software-pricing/" },
          { label: "Rehab My Patient: pricing (checked 25/12/2026)", url: "https://www.rehabmypatient.com/pricing" },
          { label: "HEP2go: plans and prices (checked 25/12/2026)", url: "https://www.hep2go.com/register_options.php" },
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
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Alternative gratuite à MedBridge pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à MedBridge : là où la formule d'exercices de MedBridge coûte à partir de 169 $ par praticien et par an, EasyPhysio ne coûte rien au kiné, sans limite de patients ni de programmes.",
        faq: [
          { q: "Combien coûte MedBridge ?", a: "Selon sa page de prix pour les cabinets relevée le 25/12/2026 : 169 $ par praticien et par an pour Care Essentials (100 programmes inclus, puis 1,50 $ chacun) et 209 $ pour Care Elite (programmes illimités). Avec la formation continue, 329 $ et 369 $." },
          { q: "MedBridge a-t-il une formule gratuite ?", a: "Aucune formule gratuite n'est affichée sur sa page de prix. EasyPhysio, lui, est gratuit pour le kiné." },
          { q: "MedBridge est-il adapté à un kiné en France ?", a: "MedBridge est pensé pour les États-Unis. Il dit pouvoir être utilisé partout, mais ses formules pour cabinets n'acceptent que les paiements d'organisations situées aux États-Unis, au Canada ou en Australie (page consultée le 25/12/2026). EasyPhysio est fait en France, en français, en anglais, en allemand et en néerlandais, avec des données hébergées en France." },
        ],
        description:
          "MedBridge : dès 169 $ par praticien et par an, avec 100 programmes inclus. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        sections: [
          {
            heading: "MedBridge, en bref",
            paragraphs: [
              "MedBridge est une plateforme américaine pour kinésithérapeutes : programmes d'exercices à domicile (plus de 8 000 exercices dans 20 spécialités selon l'éditeur), formation continue et suivi à distance des patients.",
              "Sur sa page de prix pour les cabinets (2 praticiens ou plus), relevée le 25 décembre 2026, la formule Care Essentials coûte 169 $ par praticien et par an. Elle inclut 100 programmes d'exercices par praticien et par an, mis en commun dans le cabinet, puis 1,50 $ par programme supplémentaire. Care Elite coûte 209 $, avec des programmes illimités. Avec la formation continue, les formules passent à 329 $ et 369 $. Aucune formule gratuite n'est affichée.",
            ],
          },
          {
            heading: "MedBridge et EasyPhysio, point par point",
            paragraphs: ["MedBridge vise d'abord les cabinets américains ; EasyPhysio est conçu en France, pour les kinés français. Les données de santé d'EasyPhysio sont hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."],
            table: {
              columns: ["Critère", "MedBridge", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "169 $ par praticien et par an (Care Essentials), 209 $ (Care Elite)", "0 €"],
                ["Nombre de programmes", "100 par praticien et par an, puis 1,50 $ chacun (Care Essentials) ; illimités avec Care Elite", "Sans limite"],
                ["Exercices", "Plus de 8 000 selon l'éditeur", "Exercices filmés, bibliothèque plus courte"],
                ["Formation continue", "Oui", "Non"],
                ["Suivi à distance facturable aux États-Unis (RTM)", "Oui", "Non"],
                ["Pensé d'abord pour", "Les cabinets américains", "Les kinés en France"],
              ],
            },
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec MedBridge, le cabinet paie par praticien : avec Care Essentials à 169 $, un cabinet de 3 kinés paie 507 $ par an. Les 300 programmes inclus sont mis en commun ; à 400 programmes dans l'année, les 100 de plus coûtent 150 $ (1,50 $ chacun), soit 657 $ au total. À ce volume, Care Elite revient moins cher : 627 $.",
              "Avec EasyPhysio, ces trois kinés ne paient rien et il n'y a pas de quota de programmes. Ce sont les patients qui choisissent le suivi qui paient : l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à leur kiné, le prix du programme qu'il fixe ({kine} € par mois par défaut), versé sur son compte sans commission.",
            ],
          },
          {
            heading: "Ce que MedBridge fait mieux",
            paragraphs: [
              "MedBridge a une bibliothèque d'exercices bien plus vaste, des cours de formation continue, des parcours de soins guidés et le suivi à distance facturable aux États-Unis (RTM). EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, et ne propose ni formation ni téléconsultation. Pour un grand cabinet américain qui facture le suivi à distance, MedBridge reste un choix solide.",
            ],
          },
          {
            heading: "Essayer EasyPhysio",
            paragraphs: [
              "Pour comparer sur pièces, ouvrez la [démo](/demo) : pas de compte à créer, des patients fictifs, et vous voyez ce que reçoit le patient sur son téléphone. Si vous hésitez aussi avec Physitrack, voir [Physitrack : prix et alternative](/guides/alternative-physitrack) ; les autres prix sont dans le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "MedBridge : prix pour les cabinets (page officielle, consultée le 25/12/2026)", url: "https://www.medbridge.com/pricing/business" },
        ],
      },
      en: {
        "title": "MedBridge alternatives in 2026: prices and who each one suits",
        "seoTitle": "MedBridge alternatives in 2026: real prices compared",
        "seoDescription": "MedBridge starts at $169 per seat a year with 100 programs. Prices of 6 alternatives, read on the vendors' own pages, and when to stay with MedBridge.",
        "summary": "The cheapest MedBridge alternatives are HEP2go (free to print, $70 a year for Pro) and Exercise Pro Live ($134 a year for one clinician). If you need remote monitoring billing or courses, look at Exercise Pro Live or Physitrack. EasyPhysio, ours, is free for the therapist because patients pay for access, but it does not suit US clinics that need a HIPAA business associate agreement.",
        "faq": [
          {
            "q": "How much does MedBridge cost?",
            "a": "On 25 December 2026, a practice (2+ seats) paid $169 per seat a year for Care Essentials or $209 for Care Elite. With continuing education, the prices were $329 and $369. The individual Premium plan was listed at $455 a year and shown at $389."
          },
          {
            "q": "Does MedBridge have a free trial?",
            "a": "We found no free trial of the exercise builder on its pricing pages. It offers the first chapter of its courses for free, and 15 remote monitoring or Pathways episodes per seat when you buy an Elite plan."
          },
          {
            "q": "What counts as an episode in MedBridge?",
            "a": "An episode starts when you add the first exercise, education sheet or outcome questionnaire to a patient's program. Later changes to that episode are free, according to MedBridge."
          },
          {
            "q": "Can I buy MedBridge outside the US?",
            "a": "MedBridge says it can be used anywhere, but its practice plans only accept payment from organizations in the United States, Canada or Australia. It also says its courses are not accredited outside the US."
          },
          {
            "q": "Which MedBridge alternative supports RTM?",
            "a": "Exercise Pro Live says remote therapeutic monitoring is on every plan, and Physitrack says it supports it for US clinics. EasyPhysio cannot be used for RTM billing."
          }
        ],
        "description": "Six tools to compare with MedBridge, with the price each vendor published in December 2026 and the cases where MedBridge is still the better buy.",
        "sections": [
          {
            "heading": "Which MedBridge alternative fits your practice?",
            "paragraphs": [
              "We make EasyPhysio, so it comes last. Prices are for one clinician, read on each vendor's own page between 22 and 25 December 2026."
            ],
            "table": {
              "columns": [
                "Tool",
                "Price for one clinician",
                "Look at it if"
              ],
              "rows": [
                [
                  "HEP2go",
                  "Free, or $70 a year for Pro",
                  "You mostly print handouts. Email, text and QR codes need Pro"
                ],
                [
                  "Exercise Pro Live",
                  "$134 a year, or $16.99 a month",
                  "You want remote monitoring (RTM) at a low price"
                ],
                [
                  "Rehab My Patient",
                  "£123.34 a year",
                  "You want a 14-day trial with no card"
                ],
                [
                  "SimpleSet",
                  "US$14.24 a month",
                  "Your clinic runs on Jane: see [SimpleSet alternatives](/guides/alternative-simpleset)"
                ],
                [
                  "Physitrack",
                  "$23.99 a month in the US",
                  "You want a very large library, or video visits as an add-on: see [Physitrack pricing](/guides/alternative-physitrack)"
                ],
                [
                  "Wibbi",
                  "Not shown, quote or demo",
                  "You want over 20,000 exercises and can wait for a quote: see [Wibbi](/guides/alternative-wibbi-physiotec)"
                ],
                [
                  "EasyPhysio (ours)",
                  "€0, the patient pays",
                  "You are cash-pay and don't need a HIPAA agreement, or you work outside the US"
                ]
              ]
            }
          },
          {
            "heading": "What MedBridge really costs for a small practice",
            "paragraphs": [
              "The $169 plan includes 100 programs per seat a year, shared across the practice. After that, each new program costs $1.50.",
              "Do the math on new patients, not on seats. At $40 more per seat, Care Elite becomes the cheaper plan once you pass about 127 programs per clinician a year, or roughly 11 a month. Here is a practice with three clinicians:"
            ],
            "table": {
              "columns": [
                "Programs a year",
                "Care Essentials",
                "Care Elite"
              ],
              "rows": [
                [
                  "300 or fewer",
                  "$507",
                  "$627"
                ],
                [
                  "380",
                  "$627",
                  "$627"
                ],
                [
                  "500",
                  "$807",
                  "$627"
                ],
                [
                  "900",
                  "$1,407",
                  "$627"
                ]
              ]
            }
          },
          {
            "heading": "MedBridge or EasyPhysio?",
            "paragraphs": [
              "The two tools are paid for differently. With MedBridge, the practice pays per seat. With EasyPhysio, the therapist pays nothing and the patients who choose follow-up pay for app access: €{low} to €{high} a month depending on commitment, after a {trial}-day trial. The therapist can also charge for the program (€{kine} a month by default, or nothing) and EasyPhysio takes no commission on it."
            ],
            "table": {
              "columns": [
                "Criterion",
                "MedBridge",
                "EasyPhysio"
              ],
              "rows": [
                [
                  "Programs",
                  "100 per seat a year, or unlimited with Care Elite",
                  "No limit"
                ],
                [
                  "Exercises",
                  "8,000+ according to the vendor",
                  "A much shorter library of filmed exercises"
                ],
                [
                  "Continuing education",
                  "Yes, on the bundled plans",
                  "No"
                ],
                [
                  "RTM billing in the US",
                  "Yes, $10 per episode on Elite",
                  "No"
                ],
                [
                  "HIPAA",
                  "HITRUST certified",
                  "No business associate agreement: [who that rules out](/home-exercise-software/us)"
                ]
              ]
            }
          },
          {
            "heading": "When you should stay with MedBridge",
            "paragraphs": [
              "Changing tools costs you hours. MedBridge is still the sensible choice if one of these is true:"
            ],
            "bullets": [
              "you use its courses for your license renewal, since most of the alternatives above sell exercise software without courses (Physitrack says it bundles courses for US clinics);",
              "you bill RTM and your team already works with its episodes;",
              "your insurer contracts or your compliance officer ask for a certified vendor;",
              "you rely on its guided care pathways."
            ]
          },
          {
            "heading": "How to test a replacement in one week",
            "paragraphs": [
              "Write down the ten exercises you prescribe most and search for them in the new tool. If three are missing, stop there. Then rebuild two real programs, send them to a colleague's phone, and time yourself.",
              "Keep both tools until your current patients finish: moving someone mid-program confuses them. Before you cancel, ask MedBridge what happens to your saved programs.",
              "You can run the same test on ours in the [demo](/demo), with fictional patients and no sign-up. For more tools and prices, see the [full comparison](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "MedBridge: practice pricing and FAQ (checked 25/12/2026)",
            "url": "https://www.medbridge.com/pricing/business"
          },
          {
            "label": "MedBridge: individual pricing (checked 25/12/2026)",
            "url": "https://www.medbridge.com/pricing"
          },
          {
            "label": "Exercise Pro Live: pricing (checked 25/12/2026)",
            "url": "https://www.exerciseprolive.com/hep-software-pricing/"
          },
          {
            "label": "SimpleSet: pricing (checked 25/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          },
          {
            "label": "Rehab My Patient: pricing (checked 22/12/2026)",
            "url": "https://www.rehabmypatient.com/pricing"
          },
          {
            "label": "Physitrack: comparison of MedBridge alternatives, by the vendor (read 25 December 2026)",
            "url": "https://www.physitrack.com/insights/best-medbridge-alternatives-physical-therapy"
          }
        ]
      },
    },
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    "slug": "alternative-rehab-my-patient",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-21",
    "text": {
      "fr": {
        "title": "Alternative gratuite à Rehab My Patient pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à Rehab My Patient : Rehab My Patient coûte 11,42 £ par mois pour un praticien, EasyPhysio ne coûte rien au kiné et héberge les données en France.",
        faq: [
          { q: "Combien coûte Rehab My Patient ?", a: "Selon sa page de prix relevée le 22/12/2026 : 11,42 £ par mois ou 123,34 £ par an pour un praticien, à partir de 14,42 £ par mois pour un cabinet." },
          { q: "Rehab My Patient a-t-il une version gratuite ?", a: "Non, mais un essai de 14 jours sans carte. EasyPhysio est gratuit pour le kiné, sans limite de durée." },
          { q: "Où sont hébergées les données ?", a: "Rehab My Patient indique héberger ses données à Londres. EasyPhysio les héberge en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)." },
        ],
        "description": "Rehab My Patient coûte 11,42 £ par mois pour un praticien (123,34 £ par an). EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        "sections": [
          {
            "heading": "Rehab My Patient, en bref",
            "paragraphs": [
              "Rehab My Patient est un logiciel britannique de programmes d'exercices pour kinés, avec plus de 5 500 exercices et fiches de conseils selon l'éditeur (vidéos HD, photos, dessins), la télé-rééducation incluse et des liens avec des logiciels de cabinet anglo-saxons (Cliniko, Nookal…).",
              "Sur sa page de prix, relevée le 21 décembre 2026 : formule Individual (1 praticien) à 11,42 £ par mois ou 123,34 £ par an ; formule Clinic (2 praticiens ou plus) à partir de 14,42 £ par mois ; formule Multi-Clinic (4 praticiens ou plus) à partir de 20,42 £ par mois. Essai de 14 jours sans carte, pas de formule gratuite."
            ]
          },
          {
            "heading": "Rehab My Patient et EasyPhysio, point par point",
            "paragraphs": ["Rehab My Patient héberge ses données à Londres ; EasyPhysio les garde en France, et ne coûte rien au kiné."],
            table: {
              columns: ["Critère", "Rehab My Patient", "EasyPhysio"],
              rows: [
                ["Prix pour un praticien", "11,42 £ par mois ou 123,34 £ par an", "0 €"],
                ["Prix pour un cabinet (2 praticiens ou plus)", "À partir de 14,42 £ par mois", "0 €"],
                ["Essayer", "14 jours, sans carte", "[Démo](/demo) sans inscription, puis compte gratuit sans limite de durée"],
                ["Exercices", "Plus de 5 500 exercices et fiches de conseils selon l'éditeur", "Exercices filmés, bibliothèque plus courte"],
                ["Télé-rééducation", "Incluse", "Non"],
                ["Données des patients", "À Londres", "En France, [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)"],
              ],
            },
          },
          {
            "heading": "Qui paie, avec chaque outil",
            "paragraphs": [
              "Avec Rehab My Patient, le kiné ou le cabinet paie l'abonnement, au mois ou à l'année : pour un praticien, 11,42 £ par mois font 137,04 £ sur douze mois, contre 123,34 £ en payant l'année d'avance.",
              "Avec EasyPhysio, le kiné ne paie ni au mois ni à l'année. Le patient qui choisit le suivi règle deux choses distinctes : l'accès à l'application ({low} € à {high} € par mois selon la durée d'engagement, après {trial} jours d'essai) et le programme de son kiné, au prix fixé par celui-ci ({kine} € par mois par défaut), versé au kiné sans commission pour EasyPhysio."
            ]
          },
          {
            "heading": "Ce que Rehab My Patient fait mieux",
            "paragraphs": [
              "Sa bibliothèque est bien plus vaste, la télé-rééducation est incluse, il propose des modèles partagés par la communauté et se connecte à plusieurs logiciels de cabinet. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, et ne propose pas de téléconsultation. Rehab My Patient indique héberger ses données à Londres ; EasyPhysio les héberge en France, chez un hébergeur certifié pour les données de santé."
            ]
          },
          {
            "heading": "Essayer EasyPhysio",
            "paragraphs": [
              "Si vos patients sont en France, l'hébergement des données compte autant que le prix : voir [ce qu'impose l'hébergement HDS](/guides/appli-kine-hebergement-hds). La [démo](/demo) montre l'application côté kiné et côté patient avec des patients fictifs, sans compte à créer ; le [comparatif des prix](/guides/comparatif-logiciel-exercices-kine) liste les autres logiciels."
            ]
          }
        ],
        "sources": [
          {
            "label": "Rehab My Patient : tarifs (page officielle, consultée le 22/12/2026)",
            "url": "https://www.rehabmypatient.com/pricing"
          },
          {
            "label": "Rehab My Patient : RGPD (page officielle, consultée le 09/12/2026)",
            "url": "https://www.rehabmypatient.com/gdpr"
          }
        ]
      },
      "en": {
        "title": "A free Rehab My Patient alternative for physios",
        summary: "EasyPhysio is a free Rehab My Patient alternative: Rehab My Patient costs £11.42 a month for one practitioner, EasyPhysio costs the physio nothing and hosts data in France.",
        faq: [
          { q: "How much does Rehab My Patient cost?", a: "According to its pricing page checked on 22/12/2026: £11.42 a month or £123.34 a year for one practitioner, from £14.42 a month for a clinic." },
          { q: "Does Rehab My Patient have a free version?", a: "No, but a 14-day trial with no card. EasyPhysio is free for the physio, with no time limit." },
          { q: "Where is the data hosted?", a: "Rehab My Patient says it stores data in London. EasyPhysio stores it in France with a [certified health-data host](/guides/appli-kine-hebergement-hds)." },
        ],
        "description": "Rehab My Patient costs £11.42 a month for one practitioner (£123.34 a year). EasyPhysio is free for the physio, with unlimited patients. What's different.",
        "sections": [
          {
            "heading": "Rehab My Patient in short",
            "paragraphs": [
              "Rehab My Patient is a UK home exercise software for physios, with 5,500+ exercises and advice sheets according to the vendor (HD videos, photos, line drawings), telerehab included and integrations with practice software such as Cliniko and Nookal.",
              "On its pricing page, checked on 21 December 2026: Individual plan (1 practitioner) at £11.42 a month or £123.34 a year; Clinic (2+ practitioners) from £14.42 a month; Multi-Clinic (4+ practitioners) from £20.42 a month. 14-day trial with no card, no free plan."
            ]
          },
          {
            "heading": "Rehab My Patient and EasyPhysio, point by point",
            "paragraphs": ["Rehab My Patient keeps its data in London; EasyPhysio keeps it in France, and costs the physio nothing."],
            table: {
              columns: ["Criterion", "Rehab My Patient", "EasyPhysio"],
              rows: [
                ["Price for one practitioner", "£11.42 a month or £123.34 a year", "€0"],
                ["Price for a clinic (2+ practitioners)", "From £14.42 a month", "€0"],
                ["Trying it", "14 days, no card", "[Demo](/demo) with no sign-up, then a free account with no time limit"],
                ["Exercises", "5,500+ exercises and advice sheets according to the vendor", "Filmed exercises, shorter library"],
                ["Telehealth", "Included", "No"],
                ["Patient data", "In London", "In France, [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds)"],
              ],
            },
          },
          {
            "heading": "Who pays, with each tool",
            "paragraphs": [
              "With Rehab My Patient, the physio or the clinic pays the subscription, monthly or yearly: for one practitioner, £11.42 a month adds up to £137.04 over twelve months, against £123.34 paid a year upfront.",
              "With EasyPhysio, the physio pays neither monthly nor yearly. A patient who opts for follow-up pays two separate things: app access (€{low} to €{high} a month depending on commitment length, after a {trial}-day trial) and their physio's program, at the price the physio sets (€{kine} a month by default), paid to the physio with no commission for EasyPhysio."
            ]
          },
          {
            "heading": "What Rehab My Patient does better",
            "paragraphs": [
              "Its library is far larger, telerehab is included, it offers community-shared templates and connects to several practice-management tools. EasyPhysio has a shorter library focused on filmed exercises, and offers no telehealth. Rehab My Patient says it stores data in London; EasyPhysio stores it in France with a certified health-data host."
            ]
          },
          {
            "heading": "Try EasyPhysio",
            "paragraphs": [
              "If your patients are in France, where the data is hosted matters as much as the price: see [what HDS hosting requires](/guides/appli-kine-hebergement-hds). The [demo](/demo) shows the app from the physio's and the patient's side with fictional patients, no account needed; the [price comparison](/guides/comparatif-logiciel-exercices-kine) lists the other tools."
            ]
          }
        ],
        "sources": [
          {
            "label": "Rehab My Patient: pricing (official page, checked 22/12/2026)",
            "url": "https://www.rehabmypatient.com/pricing"
          },
          {
            "label": "Rehab My Patient: GDPR (official page, checked 09/12/2026)",
            "url": "https://www.rehabmypatient.com/gdpr"
          }
        ]
      }
    }
  },
  // Recherche « HEP2go alternative » (2026-12-22) : l'outil gratuit le plus cité par les assistants IA.
  // Offres lues sur la page officielle le 22/12/2026.
  {
    slug: "alternative-hep2go",
    audience: "kine",
    published: "2026-12-22",
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Alternative à HEP2go en français : prix, version gratuite, différences",
        seoTitle: "Alternative à HEP2go en français : gratuit ou payant ?",
        summary: "EasyPhysio est une alternative à HEP2go en français, gratuite pour le kiné : la séance arrive en vidéo sur le téléphone du patient, qui paie l'application après {trial} jours d'essai. HEP2go est en anglais. Sa version gratuite sert à imprimer ; l'envoi par e-mail ou SMS demande la version Pro, à 7 $ par mois.",
        faq: [
          { q: "C'est quoi, HEP2go ?", a: "Un site américain qui sert à composer une fiche d'exercices à domicile. Le kiné choisit les exercices, puis imprime la fiche ou l'enregistre en PDF." },
          { q: "HEP2go est-il gratuit ?", a: "Oui, en partie. La version gratuite donne accès aux exercices, à l'impression et à 2 modèles enregistrés. Envoyer le programme par e-mail ou SMS est réservé à la version Pro (7 $ par mois)." },
          { q: "HEP2go existe-t-il en français ?", a: "Le site est en anglais. La version Pro peut traduire un programme avec Google Traduction, dans 95 langues selon l'éditeur. Relisez les consignes avant de les donner." },
          { q: "HEP2go montre-t-il si le patient a fait ses exercices ?", a: "Sa page d'offres, lue le 22 décembre 2026, n'en parle pas." },
        ],
        description: "HEP2go gratuit : exercices, impression, 2 modèles. E-mail, SMS et QR code : 7 $ par mois. Ce qui change avec EasyPhysio, et quand garder HEP2go.",
        sections: [
          {
            heading: "Que contient la version gratuite de HEP2go ?",
            paragraphs: [
              "HEP2go est un site américain pour composer des fiches d'exercices. Voici ses deux offres individuelles, lues sur la page de l'éditeur le 22 décembre 2026. Il existe aussi des tarifs de groupe.",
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
                ["Traduction automatique du programme", "Non", "Oui"],
              ],
            },
          },
          {
            heading: "HEP2go et EasyPhysio, point par point",
            paragraphs: ["HEP2go sert à fabriquer une fiche. EasyPhysio sert à suivre le patient entre deux rendez-vous."],
            table: {
              columns: ["Critère", "HEP2go", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "0 $, ou 7 $ par mois en Pro", "0 €"],
                ["Prix pour le patient", "Aucun prix affiché", "{low} € à {high} € par mois, plus le programme de son kiné, après {trial} jours d'essai"],
                ["Sur le téléphone du patient", "Version Pro", "Oui, séance guidée en vidéo"],
                ["Séances faites et douleur", "Non mentionné sur la page d'offres", "Oui"],
                ["Langues", "Anglais, traduction automatique en Pro", "Français et anglais"],
                ["Essayer", "Compte gratuit", "[Démo](/demo) sans inscription"],
              ],
            },
          },
          {
            heading: "Quand garder HEP2go ?",
            paragraphs: ["HEP2go reste le bon choix dans ces cas :"],
            bullets: [
              "vous donnez surtout des fiches papier ;",
              "vous voulez que le patient n'ait rien à payer ;",
              "vous cherchez une bibliothèque plus large que la nôtre.",
            ],
          },
          {
            heading: "Quand choisir EasyPhysio ?",
            paragraphs: [
              "Quand une fiche ne suffit plus : vous voulez savoir si la séance a été faite et si elle a fait mal, puis changer le programme à distance. En France, les données de santé doivent aussi être chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds), ce qui est le cas d'EasyPhysio.",
              "Le kiné ne paie rien. Le patient qui souscrit paie l'application et le programme de son kiné ({kine} € par mois par défaut, prix fixé par le kiné, sans commission). Le détail est sur la page [tarifs](/tarifs).",
            ],
          },
          {
            heading: "Et les autres logiciels ?",
            paragraphs: [
              "Le [comparatif 2026](/guides/comparatif-logiciel-exercices-kine) donne les prix de douze logiciels, dont ceux faits pour la France. Pour rester au papier, notre [fiche vierge à imprimer](/guides/fiche-exercices-kine-imprimer-pdf) est gratuite et sans inscription.",
            ],
          },
        ],
        sources: [
          { label: "HEP2go : offres et prix (page officielle, consultée le 22/12/2026)", url: "https://www.hep2go.com/register_options.php" },
        ],
      },
      en: {
        title: "HEP2go alternatives in 2026: free and paid options compared",
        seoTitle: "HEP2go alternatives in 2026: free and paid",
        seoDescription: "HEP2go is free to print, $7 a month to email or text a program. What the alternatives cost per year, what they add, and when HEP2go is enough.",
        summary: "HEP2go is hard to beat on price: free for printed handouts, and $7 a month or $70 a year to send programs by email or text. People usually leave it for video, or to see whether the patient did the work. Exercise Pro Live ($134 a year) and SimpleSet (about $154) are the next steps up. EasyPhysio, ours, is free for the therapist and paid for by the patient, but isn't suitable for US clinics covered by HIPAA.",
        description: "What HEP2go gives you for free, what Pro adds for $7 a month, what the alternatives cost in a year, and when HEP2go is all you need.",
        faq: [
          { q: "What is HEP2go?", a: "A US website for building home exercise programs (HEP stands for home exercise program). The therapist picks exercises, then prints the handout or saves it as a PDF." },
          { q: "Is HEP2go free?", a: "Partly. The free version gives access to the exercises, printing and 2 saved routines. Sending a program by email, text or QR code is a Pro feature, at $7 a month or $70 a year." },
          { q: "Does HEP2go show whether patients did their exercises?", a: "Its plans page, read on 25 December 2026, doesn't mention it." },
          { q: "What is a free alternative to HEP2go?", a: "MoveHealth, from VALD, is advertised as free for the practitioner, with patient apps. EasyPhysio, ours, is free for the therapist and the patient pays for app access after a {trial}-day trial. We don't offer a business associate agreement, so it isn't suitable for US clinics covered by HIPAA." },
          { q: "Does HEP2go have a plan for clinics?", a: "Yes. Group plans let one administrator pay for staff and add or remove them. Discounts apply when you upgrade several members, but the page doesn't give the rates." },
        ],
        sections: [
          {
            heading: "What do you get with HEP2go for free?",
            paragraphs: ["Enough for paper. These are the two individual plans on the vendor's page, read on 25 December 2026."],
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
            heading: "What do the alternatives cost in a year?",
            paragraphs: ["For one therapist, before tax, at the yearly price when there is one. We read each vendor's own page between 23 and 25 December 2026. We make EasyPhysio, so it comes last."],
            table: {
              columns: ["Tool", "One year, one therapist", "Good to know"],
              rows: [
                ["HEP2go Pro", "US$70", "Handouts by email, text or QR code"],
                ["MoveHealth (VALD)", "Advertised as free", "iPhone and Android apps for patients: see [MoveHealth](/guides/alternative-movehealth)"],
                ["Exercise Pro Live", "US$134", "Includes RTM features. From 2 users, US$89 each"],
                ["SimpleSet", "US$154", "Outcome measures, syncs with Jane: see [SimpleSet](/guides/alternative-simpleset)"],
                ["Physitrack", "US$259", "18,000+ exercises according to the vendor: see [Physitrack pricing](/guides/alternative-physitrack)"],
                ["EasyPhysio (ours)", "€0", "The patient pays for access. No BAA, so not for US clinics covered by HIPAA"],
              ],
            },
          },
          {
            heading: "When is HEP2go all you need?",
            paragraphs: ["We would stay with it if:"],
            bullets: [
              "you mostly hand out paper and your patients are happy with it;",
              "you want the patient to pay nothing;",
              "you see most patients every few days, so you hear directly how the exercises went.",
            ],
          },
          {
            heading: "When does a handout stop being enough?",
            paragraphs: [
              "Usually when you see patients less often. A sheet can't tell you that someone stopped on day three because it hurt, and you find out two weeks later.",
              "If that sounds familiar, look for a tool that records sessions. In EasyPhysio, the patient follows a filmed session on their phone and rates their pain at the end. You see both, and you can change the program before the next visit.",
            ],
          },
          {
            heading: "What EasyPhysio costs, and who pays",
            paragraphs: [
              "You pay nothing. A patient who chooses follow-up pays €{low} to €{high} a month for app access, depending on commitment, after a {trial}-day trial. You can also charge for your program, €{kine} a month by default, or set it to zero. We take no commission.",
              "Our exercise library is short, so check yours are there in the [demo](/demo), which needs no sign-up. For local rules, see [UK](/home-exercise-software/uk), [Ireland](/home-exercise-software/ireland), [US](/home-exercise-software/us), [Australia](/home-exercise-software/australia), [Canada](/home-exercise-software/canada), [New Zealand](/home-exercise-software/new-zealand) and [Singapore](/home-exercise-software/singapore).",
            ],
          },
          {
            heading: "Staying on paper?",
            paragraphs: ["You can print our [blank exercise sheet](/guides/fiche-exercices-kine-imprimer-pdf) for free, with no sign-up. For more tools, see the [full price comparison](/guides/comparatif-logiciel-exercices-kine)."],
          },
        ],
        sources: [
          { label: "HEP2go: plans and prices (checked 25/12/2026)", url: "https://www.hep2go.com/register_options.php" },
          { label: "Exercise Pro Live: pricing (checked 25/12/2026)", url: "https://www.exerciseprolive.com/hep-software-pricing/" },
          { label: "SimpleSet: pricing (checked 25/12/2026)", url: "https://www.simpleset.net/pricing" },
          { label: "Physitrack: pricing (US price checked 23/12/2026)", url: "https://www.physitrack.com/pricing" },
          { label: "VALD: MoveHealth product page (checked 25/12/2026)", url: "https://valdperformance.com/products/movehealth" },
        ],
      },
    },
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    slug: "alternative-simpleset",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-25",
    "text": {
      "fr": {
        "title": "Alternative gratuite à SimpleSet pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à SimpleSet : SimpleSet coûte 14,24 $ US par praticien et par mois, EasyPhysio ne coûte rien au kiné, sans limite de patients.",
        faq: [
          { q: "Combien coûte SimpleSet ?", a: "Selon sa page de prix relevée le 25/12/2026 : 14,24 $ US par praticien et par mois (formule Standard, 1 à 15 praticiens), 10 % de remise en annuel." },
          { q: "SimpleSet est-il gratuit ?", a: "Seulement pour les étudiants. Pour les kinés en exercice, il y a un essai de 14 jours avec carte bancaire. EasyPhysio est gratuit pour le kiné." },
          { q: "SimpleSet est-il en français ?", a: "Oui, SimpleSet est disponible en 12 langues dont le français. EasyPhysio est en français, en anglais, en allemand et en néerlandais." },
        ],
        "description": "SimpleSet coûte 14,24 $ US par praticien et par mois. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences, honnêtement.",
        "sections": [
          {
            "heading": "SimpleSet, en bref",
            "paragraphs": [
              "SimpleSet est un logiciel canadien de programmes d'exercices, disponible en 12 langues dont le français. Selon l'éditeur : mesures de résultats, vos propres photos et exercices, partage au sein de l'équipe, bibliothèques spécialisées (pédiatrie, périnatalité, amputés, yoga…) et synchronisation avec le logiciel Jane.",
              "Sur sa page de prix, relevée le 25 décembre 2026 : formule Standard (1 à 15 praticiens) à 14,24 $ US par praticien et par mois, 10 % de remise en annuel ; au-delà de 15 praticiens, sur devis. Essai de 14 jours avec carte bancaire ; gratuit pour les étudiants, pas de formule gratuite pour les kinés en exercice."
            ]
          },
          {
            "heading": "SimpleSet et EasyPhysio, point par point",
            "paragraphs": ["SimpleSet se paie par praticien ; avec EasyPhysio, le kiné ne paie rien. Les données de santé d'EasyPhysio sont hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."],
            table: {
              columns: ["Critère", "SimpleSet", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "14,24 $ US par praticien et par mois (1 à 15 praticiens)", "0 €"],
                ["Au-delà de 15 praticiens", "Sur devis", "0 €"],
                ["Essayer", "14 jours, avec carte bancaire", "[Démo](/demo) sans inscription, puis compte gratuit sans limite de durée"],
                ["Langues", "12, dont le français", "Français et anglais"],
                ["Bibliothèques spécialisées", "Pédiatrie, périnatalité, amputés, yoga…", "Non"],
                ["Connexion à un logiciel de cabinet", "Jane", "Non"],
              ],
            },
          },
          {
            "heading": "Qui paie, avec chaque outil",
            "paragraphs": [
              "Avec SimpleSet, le coût suit la taille de l'équipe : à 14,24 $ US par praticien et par mois, un cabinet de 4 praticiens paie 683,52 $ US par an, ou 615,17 $ US avec la remise annuelle de 10 %.",
              "Avec EasyPhysio, ajouter un kiné au cabinet ne coûte rien. Le coût est porté par les patients qui souscrivent au suivi : l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et le programme facturé par leur kiné ({kine} € par mois par défaut, prix fixé par le kiné), qui revient en entier au kiné."
            ]
          },
          {
            "heading": "Ce que SimpleSet fait mieux",
            "paragraphs": [
              "SimpleSet propose des bibliothèques spécialisées que nous n'avons pas, des mesures de résultats intégrées, 12 langues et la synchronisation avec Jane, très utilisé au Canada. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, en français, en anglais, en allemand et en néerlandais. Pour un cabinet canadien déjà sur Jane, SimpleSet est un choix cohérent."
            ]
          },
          {
            "heading": "Essayer EasyPhysio",
            "paragraphs": [
              "Pour voir les consignes telles que vos patients les liront, ouvrez la [démo](/demo) : des patients fictifs, aucun compte à créer. Les autres options et leurs prix sont dans le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine), dont [Physitrack](/guides/alternative-physitrack)."
            ]
          }
        ],
        "sources": [
          {
            "label": "SimpleSet : tarifs (page officielle, consultée le 25/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          }
        ]
      },
      en: {
        "title": "SimpleSet alternatives in 2026 for small physio clinics",
        "seoTitle": "SimpleSet alternatives in 2026: prices for small clinics",
        "seoDescription": "SimpleSet costs US$14.24 per clinician a month. What 1, 4 and 10 clinicians pay with SimpleSet and its alternatives, and which trials need no card.",
        "summary": "SimpleSet costs US$14.24 per clinician a month, or about US$154 a year with the yearly discount. Exercise Pro Live is cheaper for a team (US$89 per clinician a year for 2 to 5 users), and HEP2go is free if you only print. EasyPhysio, ours, is free for the physio because the patient pays for access. If your clinic runs on Jane, SimpleSet is probably still the better fit.",
        "faq": [
          {
            "q": "How much does SimpleSet cost?",
            "a": "US$14.24 per clinician a month for 1 to 15 clinicians, with 10% off when you pay yearly, according to its pricing page on 25 December 2026. Larger teams get a quote. Some software directories show other prices."
          },
          {
            "q": "Is SimpleSet free?",
            "a": "Only for students. Working clinicians get a 14-day trial, and it asks for a credit card."
          },
          {
            "q": "Which SimpleSet alternatives have a trial without a card?",
            "a": "Rehab My Patient (14 days) and Phydeo (30 days) both say no card is needed. EasyPhysio has a demo you can open without an account."
          },
          {
            "q": "Does SimpleSet work with Jane?",
            "a": "Yes. SimpleSet announces a sync with Jane on its website. EasyPhysio does not connect to Jane."
          },
          {
            "q": "Which alternatives work in French?",
            "a": "SimpleSet itself does: it lists 12 languages, including French. EasyPhysio is fully available in English, French, German and Dutch."
          }
        ],
        "description": "What SimpleSet and its alternatives cost for 1, 4 and 10 clinicians, which ones you can try without a card, and when to keep SimpleSet.",
        "sections": [
          {
            "heading": "What 1, 4 or 10 clinicians pay in a year",
            "paragraphs": [
              "We worked out these yearly totals from the prices on each vendor's own page, read between 22 and 25 December 2026. They are before tax and use the yearly price when there is one. We make EasyPhysio, so it comes last."
            ],
            "table": {
              "columns": [
                "Tool",
                "1 clinician",
                "4 clinicians",
                "10 clinicians"
              ],
              "rows": [
                [
                  "SimpleSet",
                  "US$154",
                  "US$615",
                  "US$1,538"
                ],
                [
                  "Exercise Pro Live",
                  "US$134",
                  "US$356",
                  "US$790"
                ],
                [
                  "MedBridge Care Essentials",
                  "Not sold",
                  "US$676",
                  "US$1,690"
                ],
                [
                  "EasyPhysio (ours)",
                  "€0",
                  "€0",
                  "€0"
                ]
              ]
            }
          },
          {
            "heading": "Who pays when the physio pays nothing?",
            "paragraphs": [
              "With EasyPhysio, your patients do, and you should know that before you sign up. A patient who chooses follow-up pays for app access: €{low} to €{high} a month depending on commitment, after a {trial}-day trial.",
              "You can also charge for the program itself, €{kine} a month by default, or set it to zero. That money goes to your own account and we take no commission. If you would rather not ask patients to pay anything, a per-clinician tool like SimpleSet suits you better."
            ]
          },
          {
            "heading": "Which alternative for which clinic?",
            "paragraphs": [
              "Price is rarely the only reason to switch. Start from what bothers you today:"
            ],
            "table": {
              "columns": [
                "What you want",
                "Look at",
                "Good to know"
              ],
              "rows": [
                [
                  "To print handouts now and then",
                  "HEP2go",
                  "Free version is print only, with 2 saved routines: see [HEP2go](/guides/alternative-hep2go)"
                ],
                [
                  "A lower price for a team",
                  "Exercise Pro Live",
                  "US$79 per clinician a year for 6 to 10 users"
                ],
                [
                  "To film your own exercises",
                  "Phydeo",
                  "CA$190 a year, 30-day trial with no card"
                ],
                [
                  "A bigger library",
                  "Physitrack or Wibbi",
                  "See [Physitrack pricing](/guides/alternative-physitrack) and [Wibbi](/guides/alternative-wibbi-physiotec)"
                ],
                [
                  "Courses for US clinicians",
                  "MedBridge",
                  "See [MedBridge alternatives](/guides/alternative-medbridge)"
                ],
                [
                  "No software cost for the clinic",
                  "EasyPhysio (ours)",
                  "Patients pay for access. English, French, German and Dutch"
                ]
              ]
            }
          },
          {
            "heading": "When you should keep SimpleSet",
            "paragraphs": [
              "We would not switch if your clinic is in one of these cases:"
            ],
            "bullets": [
              "you book and chart in Jane, because SimpleSet syncs with it and we don't;",
              "you treat children, perinatal patients or amputees, because it has dedicated libraries for them;",
              "your patients need a language other than English, French, German and Dutch;",
              "you want outcome measures in the same tool."
            ]
          },
          {
            "heading": "Try before you move your patients",
            "paragraphs": [
              "Pick one patient you know well and rebuild their program in the new tool. Then open it on your own phone, the way they would: is the video clear, and can you tell what to do without the clinic's help?",
              "Our [demo](/demo) shows both sides, physio and patient, with fictional patients and no sign-up. Our library is still short, so check that yours are there. For local rules in Canada, see [exercise software for Canadian physios](/home-exercise-software/canada); for other tools, the [full price comparison](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "SimpleSet: pricing (checked 25/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          },
          {
            "label": "Exercise Pro Live: pricing (checked 25/12/2026)",
            "url": "https://www.exerciseprolive.com/hep-software-pricing/"
          },
          {
            "label": "MedBridge: practice pricing (checked 25/12/2026)",
            "url": "https://www.medbridge.com/pricing/business"
          },
          {
            "label": "Rehab My Patient: pricing (checked 22/12/2026)",
            "url": "https://www.rehabmypatient.com/pricing"
          }
        ]
      }
    }
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  // Guide de recherche fréquente (2026-12-09), faits officiels relevés le jour même (sources citées).
  {
    "slug": "kine-sans-ordonnance-acces-direct",
    "audience": "patient",
    "published": "2026-12-09",
    "updated": "2026-12-20",
    text: {
      fr: {
        title: "Kiné sans ordonnance : l'accès direct en 2026",
        description: "Depuis 2023, on peut consulter un kiné sans ordonnance dans certaines structures : jusqu'à 8 séances sans diagnostic médical. Où, combien, et le compte-rendu.",
        summary: "Oui, on peut aller chez le kiné sans ordonnance dans certains cas : en établissement de santé, en maison ou centre de santé, en équipe de soins coordonnés, et dans les CPTS des départements de l'expérimentation. Sans diagnostic médical préalable, c'est 8 séances au plus, avec un compte-rendu au médecin traitant.",
        faq: [
          {
            q: "Peut-on aller chez le kiné sans ordonnance ?",
            a: "Oui, en accès direct, quand le kiné exerce en établissement de santé ou médico-social, en maison ou centre de santé, en équipe de soins primaires ou spécialisés, ou dans une CPTS participant à l'expérimentation. Ailleurs, le kiné intervient sur prescription médicale."
          },
          {
            q: "Combien de séances sans ordonnance ?",
            a: "Sans diagnostic médical préalable, 8 séances au plus par patient, selon l'article L.4321-1 du Code de la santé publique."
          },
          {
            q: "Le médecin traitant est-il prévenu ?",
            a: "Oui : le kiné adresse un bilan initial et un compte-rendu des soins au médecin traitant et au patient, et les reporte dans le dossier médical partagé (DMP)."
          }
        ],
        sections: [
          {
            heading: "Ce que dit la loi",
            paragraphs: [
              "Depuis la loi du 19 mai 2023 (dite loi Rist), un kinésithérapeute peut, dans certains lieux d'exercice, prendre en charge un patient sans prescription médicale. La règle figure à l'article L.4321-1 du Code de la santé publique."
            ]
          },
          {
            heading: "Où l'accès direct est possible",
            paragraphs: ["L'accès direct concerne les kinés qui exercent :"],
            bullets: [
              "dans un établissement de santé, ou un établissement social ou médico-social ;",
              "dans une maison de santé ou un centre de santé ;",
              "au sein d'une équipe de soins primaires ou spécialisés (exercice coordonné) ;",
              "dans une CPTS participant à l'expérimentation lancée en 2024 (décret du 27 juin 2024), dans 20 départements fixés par un arrêté du 6 juin 2025, dont le Nord, le Rhône, l'Isère, le Var, les Yvelines et La Réunion."
            ]
          },
          {
            heading: "Combien de séances, et avec quel suivi",
            paragraphs: [
              "Sans diagnostic médical préalable, le kiné peut réaliser au plus 8 séances par patient. Il établit un bilan initial et un compte-rendu des soins, qu'il adresse au médecin traitant et au patient et reporte dans le dossier médical partagé (DMP). Si votre situation le demande, il vous oriente vers un médecin.",
              "Selon l'avenant 7 à la convention des kinés, avec un diagnostic médical déjà posé, il n'y a pas de plafond de séances, dans le respect des recommandations de la HAS."
            ]
          },
          {
            heading: "Et en dehors de ces cas ?",
            paragraphs: [
              "En dehors de ces lieux d'exercice, la prise en charge se fait sur prescription médicale. Pour savoir ce qui est remboursé, voir [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine). Entre les séances, votre kiné peut vous confier vos [exercices à faire à la maison](/guides/exercices-kine-a-la-maison). Pour la durée de validité et le nombre de séances, voir [l'ordonnance de kiné](/guides/ordonnance-kine-validite-nombre-seances).",
              "Ces informations sont générales et datées : la loi a encore été modifiée en 2026. Votre kiné, votre caisse ou ameli.fr restent les références."
            ]
          }
        ],
        sources: [
          {
            label: "Légifrance : article L.4321-1 du Code de la santé publique (consulté le 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          },
          {
            label: "ameli.fr : avenants à la convention des kinés (consulté le 09/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants"
          },
          {
            label: "Légifrance : décret n° 2024-618 du 27 juin 2024 (expérimentation en CPTS)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957"
          },
          {
            label: "Légifrance : arrêté du 6 juin 2025 (départements de l'expérimentation)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427"
          }
        ]
      },
      en: {
        title: "Seeing a physio without a prescription in France (2026)",
        description: "Since 2023, you can see a physio without a prescription in some settings in France: up to 8 sessions without a medical diagnosis. Where, how many, and the report.",
        seoDescription: "Since 2023, some settings in France let you see a physio without a prescription: up to 8 sessions without a medical diagnosis. Where and how many.",
        summary: "Yes, in France you can see a physio without a prescription in some cases: in a health facility, a health centre or multi-professional practice, a coordinated care team, and in CPTS networks of the pilot départements. Without a prior medical diagnosis, it's 8 sessions at most, with a report to your GP.",
        faq: [
          {
            q: "Can I see a physio without a prescription in France?",
            a: "Yes, through direct access, when the physio works in a health or medico-social facility, a health centre or multi-professional practice, a primary or specialised care team, or a CPTS in the pilot. Elsewhere, the physio works on medical prescription."
          },
          {
            q: "How many sessions without a prescription?",
            a: "Without a prior medical diagnosis, 8 sessions at most per patient, under article L.4321-1 of the Public Health Code."
          },
          {
            q: "Is my GP informed?",
            a: "Yes: the physio sends an initial assessment and a care report to your GP and to you, and records them in your shared medical record (DMP)."
          }
        ],
        sections: [
          {
            heading: "What the law says",
            paragraphs: [
              "Since the law of 19 May 2023 (the \"Rist law\"), a physiotherapist in France can, in some settings, treat a patient without a medical prescription. The rule is in article L.4321-1 of the Public Health Code."
            ]
          },
          {
            heading: "Where direct access applies",
            paragraphs: ["Direct access concerns physios who work:"],
            bullets: [
              "in a health facility, or a social or medico-social facility;",
              "in a multi-professional practice (maison de santé) or a health centre;",
              "within a primary or specialised care team (coordinated care);",
              "in a CPTS taking part in the pilot launched in 2024 (decree of 27 June 2024), in 20 départements set by an order of 6 June 2025, including Nord, Rhône, Isère, Var, Yvelines and La Réunion."
            ]
          },
          {
            heading: "How many sessions, with what follow-up",
            paragraphs: [
              "Without a prior medical diagnosis, the physio can give at most 8 sessions per patient. They write an initial assessment and a care report, sent to your GP and to you, and recorded in your shared medical record (DMP). If needed, they refer you to a doctor.",
              "According to amendment 7 of the physios' national agreement, when a medical diagnosis already exists there is no cap on sessions, within HAS guidelines."
            ]
          },
          {
            heading: "And outside these settings?",
            paragraphs: [
              "Outside these settings, care is on medical prescription. For what is reimbursed, see [physio session reimbursement](/guides/remboursement-seance-kine). Between sessions, your physio can give you [exercises to do at home](/guides/exercices-kine-a-la-maison). For how long it is valid and how many sessions it covers, see [the physio prescription](/guides/ordonnance-kine-validite-nombre-seances).",
              "This is general, dated information: the law was amended again in 2026. Check with your physio, your CPAM or ameli.fr."
            ]
          }
        ],
        sources: [
          {
            label: "Légifrance: article L.4321-1, Public Health Code (checked 09/12/2026)",
            url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          },
          {
            label: "ameli.fr: amendments to the physios' agreement (checked 09/12/2026)",
            url: "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants"
          },
          {
            label: "Légifrance: decree no. 2024-618 of 27 June 2024 (CPTS pilot)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957"
          },
          {
            label: "Légifrance: order of 6 June 2025 (pilot départements)",
            url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427"
          }
        ]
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
    updated: "2026-12-24",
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
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Remboursement kiné (physiothérapie) : 60 %, mutuelle, tiers payant",
        seoTitle: "Remboursement kiné : 60 %, mutuelle, tiers payant",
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
    updated: "2026-12-21",
    text: {
      fr: {
        title: "Exercices de kiné à la maison : comment s'y tenir",
        summary: "Pour tenir vos exercices de kiné à la maison, fixez des jours et une heure, gardez la consigne sous les yeux et notez chaque séance aussitôt. Si un exercice fait mal ou si vous avez arrêté, dites-le à votre kiné : il peut adapter le programme.",
        faq: [
          {
            q: "Est-ce grave de rater une séance d'exercices ?",
            a: "Demandez à votre kiné s'il faut la rattraper : cela dépend de votre programme. Dites-lui combien vous en avez vraiment fait, pour qu'il puisse l'adapter."
          },
          {
            q: "Que faire si un exercice fait mal ?",
            a: "En cas de douleur vive ou inhabituelle, arrêtez l'exercice et parlez-en à votre kiné, en précisant lequel et à quel moment."
          },
          {
            q: "Le suivi par application est-il remboursé ?",
            a: "Non, c'est un service hors nomenclature que vous choisissez et pouvez arrêter à tout moment. Voir [ce qui est remboursé chez le kiné](/guides/remboursement-seance-kine)."
          }
        ],
        description: "Vous oubliez vos exercices de kiné ? C'est fréquent. Les 6 questions à poser avant de quitter le cabinet, et quoi faire quand ça coince à la maison.",
        sections: [
          {
            heading: "Vous n'êtes pas le seul à les oublier",
            paragraphs: [
              "Selon une revue de 30 études publiée en 2017, jusqu'à 70 % des patients ne suivent pas complètement leurs exercices à domicile. Ce n'est donc pas une question de mauvaise volonté, et votre kiné le sait.",
              "La même revue montre ce qui aide : se sentir capable de faire les mouvements, avoir décidé de les faire, et avoir quelqu'un qui vous soutient."
            ]
          },
          {
            heading: "6 questions à poser avant de quitter le cabinet",
            paragraphs: ["Copiez cette liste sur votre téléphone et remplissez-la devant lui."]
          },
          {
            heading: "Quand ça coince à la maison",
            paragraphs: ["Les situations les plus courantes, et quoi faire :"],
            table: {
              columns: ["Ce qui se passe", "Ce que vous pouvez faire", "À dire à votre kiné"],
              rows: [
                ["J'oublie", "Accrochez la séance à une habitude : après le café, avant la douche", "L'heure qui marche pour vous"],
                ["Je ne sais plus faire le mouvement", "Ne l'inventez pas, passez au suivant", "« Pouvez-vous me le remontrer ? » et filmez-le avec votre téléphone"],
                ["Je n'ai pas le temps", "Faites l'exercice que votre kiné a désigné comme prioritaire", "Le temps dont vous disposez vraiment"],
                ["Ça fait mal", "En cas de douleur vive ou inhabituelle, arrêtez l'exercice", "Lequel, à quel moment, et combien sur 10"],
                ["J'ai arrêté depuis deux semaines", "Appelez avant de reprendre", "Que vous avez arrêté : il adaptera la reprise"]
              ]
            }
          },
          {
            heading: "Notez vos séances le jour même",
            paragraphs: [
              "Dans une étude de 2018, des patients avaient noté 220 exercices dans leur carnet alors qu'un capteur en avait compté 176. On se souvient mieux de ce qu'on voulait faire que de ce qu'on a fait. Cochez juste après la séance, même si vous n'en avez fait que la moitié : votre kiné a besoin du vrai chiffre."
            ]
          },
          {
            heading: "Faire ses exercices avec EasyPhysio",
            paragraphs: [
              "Si votre kiné utilise EasyPhysio, il prépare votre programme et vous invite. Chaque exercice est montré en vidéo ou en dessin animé, la séance avance pas à pas avec les répétitions et le repos, et vous notez votre douleur à la fin. Votre kiné la voit, et vous pouvez lui écrire. L'application ne remplace pas votre kiné.",
              "Après {trial} jours offerts, l'accès coûte de {low} € à {high} € par mois selon l'engagement, plus le prix du programme fixé par votre kiné ({kine} € par défaut, parfois offert), versé à votre kiné les mois où il met à jour votre programme. Ce n'est pas remboursé (voir [ce qui est remboursé chez le kiné](/guides/remboursement-seance-kine)) et vous pouvez arrêter à tout moment."
            ]
          }
        ],
        sources: [
          {
            label: "Essery et al., Disability and Rehabilitation, 2017 : revue de 30 études (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          },
          {
            label: "Nicolson et al., JOSPT, 2018 : carnets comparés à un capteur (résumé lu le 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          }
        ]
      },
      en: {
        title: "Physio exercises at home: how to keep them up",
        summary: "To keep up your physio exercises at home, set days and a time, keep the instructions in view and note each session straight away. If an exercise hurts or you have stopped, tell your physio: they can adapt the programme.",
        faq: [
          {
            q: "Does it matter if I miss an exercise session?",
            a: "Ask your physio whether to make it up: it depends on your programme. Tell them how many you really did so they can adapt it."
          },
          {
            q: "What if an exercise hurts?",
            a: "If the pain is sharp or unusual, stop the exercise and tell your physio which one it was and when it hurt."
          },
          {
            q: "Is app-based follow-up reimbursed in France?",
            a: "No, it is an out-of-schedule service that you choose and can stop at any time. See [what is reimbursed at the physio](/guides/remboursement-seance-kine)."
          }
        ],
        description: "Forgetting your physio exercises? It's common. 6 questions to ask before leaving the clinic, and what to do when you get stuck at home.",
        sections: [
          {
            heading: "You're not the only one who forgets",
            paragraphs: [
              "According to a review of 30 studies published in 2017, up to 70% of patients don't fully follow their home exercises. So it isn't about bad will, and your physio knows it.",
              "The same review shows what helps: feeling able to do the movements, having decided to do them, and having someone who supports you."
            ]
          },
          {
            heading: "6 questions to ask before you leave the clinic",
            paragraphs: ["Copy this list to your phone and fill it in with your physio."]
          },
          {
            heading: "When you get stuck at home",
            paragraphs: ["The most common situations, and what to do:"],
            table: {
              columns: ["What happens", "What you can do", "Tell your physio"],
              rows: [
                ["I forget", "Tie the session to a habit: after coffee, before your shower", "The time of day that works for you"],
                ["I can't remember the movement", "Don't invent it, move on to the next one", "\"Can you show me again?\" and film it on your phone"],
                ["I have no time", "Do the exercise your physio named as the priority", "The time you really have"],
                ["It hurts", "If the pain is sharp or unusual, stop the exercise", "Which one, when, and how much out of 10"],
                ["I stopped two weeks ago", "Call before starting again", "That you stopped: they will adapt the restart"]
              ]
            }
          },
          {
            heading: "Note your sessions the same day",
            paragraphs: [
              "In a 2018 study, patients had written down 220 exercises in their diary while a sensor had counted 176. We remember what we meant to do better than what we did. Tick it off right after the session, even if you only did half: your physio needs the real number."
            ]
          },
          {
            heading: "Doing your exercises with EasyPhysio",
            paragraphs: [
              "If your physio uses EasyPhysio, they prepare your programme and invite you. Each exercise is shown on video or as an animated drawing, the session moves step by step with repetitions and rest, and you rate your pain at the end. Your physio sees it, and you can write to them. The app does not replace your physio.",
              "After a {trial}-day free trial, access costs €{low} to €{high} a month depending on commitment, plus the programme price your physio sets (€{kine} by default, sometimes free), paid to your physio in months when they update your programme. It is not reimbursed (see [what is reimbursed at the physio](/guides/remboursement-seance-kine)) and you can stop at any time."
            ]
          }
        ],
        sources: [
          {
            label: "Essery et al., Disability and Rehabilitation, 2017: review of 30 studies (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/27097761/"
          },
          {
            label: "Nicolson et al., JOSPT, 2018: diaries compared with a sensor (abstract read 20/12/2026)",
            url: "https://pubmed.ncbi.nlm.nih.gov/30053792/"
          }
        ]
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
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Nouveau tarif de la physiothérapie en Suisse en 2027 : où en est-on ?",
        seoTitle: "Nouveau tarif physiothérapie 2027 en Suisse : le point",
        summary: "Non, le nouveau tarif ne s'applique pas au 1er janvier 2027. Au 10 décembre 2026, Physioswiss attend la décision du Conseil fédéral au premier trimestre 2027, puis une entrée en vigueur repoussée de plusieurs mois. Aucune nouvelle date n'est fixée : la structure actuelle continue de s'appliquer.",
        faq: [
          { q: "Dois-je changer ma facturation en janvier 2027 ?", a: "Pas pour la nouvelle structure : elle n'est pas approuvée. Vérifiez la valeur du point de votre canton auprès de votre association." },
          { q: "Le nouveau tarif est-il certain ?", a: "Non. Le Conseil fédéral doit encore l'approuver." },
          { q: "La caisse maladie rembourse-t-elle une application d'exercices ?", a: "Pour la nôtre, ne comptez pas dessus : l'accès à l'application est un achat du patient, pas une séance." },
        ],
        description: "Le nouveau tarif LAMal des physiothérapeutes ne s'applique pas au 1er janvier 2027. Calendrier, unités de 5 minutes, téléconsultation et suivi des exercices.",
        seoDescription: "Le nouveau tarif LAMal des physios ne s'applique pas au 1er janvier 2027. Calendrier, unités de 5 minutes, téléconsultation : le point au 25 décembre.",
        sections: [
          {
            heading: "Quand le nouveau tarif entrera-t-il en vigueur ?",
            paragraphs: ["Personne ne peut encore donner de date. L'OFSP examine la demande et ne communique pas sur l'avancement."],
            table: {
              columns: ["Date", "Étape"],
              rows: [
                ["2 avril 2026", "Physioswiss, H+ et prio.swiss déposent la nouvelle structure auprès du Conseil fédéral"],
                ["1er trimestre 2027", "Décision attendue par Physioswiss"],
                ["Date inconnue", "Entrée en vigueur, si la structure est approuvée"],
              ],
            },
          },
          {
            heading: "Qu'est-ce qui changerait ?",
            paragraphs: [
              "La facturation passerait à des unités de 5 minutes. Selon les trois partenaires tarifaires (6 juillet 2026), le volume total des prestations reste inchangé, mais sa répartition entre les types de traitement change. L'effet sur le revenu ne sera connu qu'une fois les négociations tarifaires terminées.",
              "La profession est divisée. Une nouvelle association, PROphysio, s'oppose au projet. Elle cite un sondage de l'institut Sotomo auprès de 2800 physiothérapeutes, rapporté par la RTS le 8 juillet 2026 : plus de 70 % jugeaient le nouveau tarif plutôt ou très négatif.",
            ],
          },
          {
            heading: "Vérifier les exercices d'un patient, est-ce une téléconsultation ?",
            paragraphs: [
              "Non, pas dans le projet. Son document explicatif prévoit une position de téléconsultation en vidéo, pour établir le tableau clinique et conseiller. Il en exclut le contrôle des séquences d'exercice, et la vidéo par une application mobile de type WhatsApp.",
              "Avant de facturer quoi que ce soit en plus au patient, demandez à votre association cantonale comment la protection tarifaire de la LAMal s'applique à votre cas.",
            ],
          },
          {
            heading: "Comment suivre les exercices à domicile en attendant ?",
            paragraphs: [
              "Une feuille papier suffit à certains patients. Un outil en ligne ajoute les vidéos et le retour sur les séances faites. EasyPhysio, que nous éditons, est gratuit pour le physiothérapeute ; le patient paie son accès de {low} à {high} € par mois, plus le prix que vous fixez si vous en fixez un.",
              "Ce n'est ni une position tarifaire, ni un outil de téléconsultation, ni un logiciel de facturation. L'application existe en français, en anglais, en allemand et en néerlandais, et les données de santé sont hébergées en France. Prix des autres logiciels, ordonnances et protection des données : [notre page pour la Suisse](/logiciel-exercices-kine/suisse).",
            ],
          },
        ],
        sources: [
          { label: "Physioswiss, 10 décembre 2026 (en allemand)", url: "https://physioswiss.ch/beitraege/neue-tarifstruktur-fuer-physiotherapie-auf-kurs/" },
          { label: "OFSP : modification de l'ordonnance sur les structures tarifaires, physiothérapie", url: "https://www.bag.admin.ch/fr/modification-de-lordonnance-sur-la-fixation-et-ladaptation-de-structures-tarifaires-dans-lassurance-maladie-prestations-de-physiotherapie" },
          { label: "Communiqué des partenaires tarifaires, 6 juillet 2026 (PDF)", url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260706_mm_tarifstruktur_physio_fakten_fr_final.pdf" },
          { label: "Document explicatif de la structure tarifaire (PDF)", url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260225_fr_a01b_erlaeuterungsdokument_zur_tarifstruktur_v1.pdf" },
          { label: "RTS, 8 juillet 2026", url: "https://www.rts.ch/info/sante/2026/article/physiotherapie-la-future-tarification-divise-profondement-la-branche-29297730.html" },
        ],
      },
      en: {
        title: "New Swiss physiotherapy tariff in 2027: where does it stand?",
        seoTitle: "New Swiss physiotherapy tariff 2027: current status",
        summary: "No, the new tariff does not start on 1 January 2027. As of 10 December 2026, Physioswiss expects the Federal Council to decide in the first quarter of 2027, with the start pushed back by several months. No new date is set, so the current structure still applies.",
        faq: [
          { q: "Do I need to change my billing in January 2027?", a: "Not for the new structure: it has not been approved. Check your canton's point value with your association." },
          { q: "Is the new tariff certain?", a: "No. The Federal Council still has to approve it." },
          { q: "Does Swiss health insurance pay for an exercise app?", a: "For ours, don't count on it: app access is bought by the patient and is not a session." },
        ],
        description: "The new Swiss physiotherapy tariff does not start on 1 January 2027. Timeline, five-minute units, video consultations and home exercise follow-up.",
        seoDescription: "The new Swiss physiotherapy tariff does not start on 1 January 2027. Timeline, five-minute units and video consultations, as of 25 December 2026.",
        sections: [
          {
            heading: "When will the new tariff start?",
            paragraphs: ["Nobody can give a date yet. The Federal Office of Public Health is examining the request and does not comment on progress."],
            table: {
              columns: ["Date", "Step"],
              rows: [
                ["2 April 2026", "Physioswiss, H+ and prio.swiss file the new structure with the Federal Council"],
                ["First quarter of 2027", "Decision expected by Physioswiss"],
                ["Unknown", "Start date, if the structure is approved"],
              ],
            },
          },
          {
            heading: "What would change?",
            paragraphs: [
              "Billing would move to five-minute units. The three tariff partners said on 6 July 2026 that the total volume stays the same while its split between treatment types changes. The effect on income will only be known once tariff negotiations are over.",
              "The profession is divided. A new association, PROphysio, opposes the plan. It cites a Sotomo survey of 2,800 physiotherapists, reported by RTS on 8 July 2026: more than 70% rated the new tariff rather or very negative.",
            ],
          },
          {
            heading: "Does checking a patient's exercises count as a video consultation?",
            paragraphs: [
              "Not in the proposal. Its explanatory document has a video consultation item for building the clinical picture and giving advice. It excludes checking exercise sequences, and video through a WhatsApp-type mobile app.",
              "Before charging a patient anything extra, ask your cantonal association how tariff protection under the health insurance act applies to you.",
            ],
          },
          {
            heading: "How can you follow home exercises in the meantime?",
            paragraphs: [
              "Paper is enough for some patients. An online tool adds videos and shows which sessions were done. EasyPhysio, which we make, is free for the physiotherapist; the patient pays €{low} to €{high} a month for access, plus your own price if you set one.",
              "It is not a tariff item, a video consultation tool or billing software. The app is in French, English, German and Dutch, and health data is hosted in France. Prices and rules are on [our Switzerland page, in French](/logiciel-exercices-kine/suisse).",
            ],
          },
        ],
        sources: [
          { label: "Physioswiss, 10 December 2026 (in German)", url: "https://physioswiss.ch/beitraege/neue-tarifstruktur-fuer-physiotherapie-auf-kurs/" },
          { label: "Federal Office of Public Health: tariff structure ordinance, physiotherapy (in French)", url: "https://www.bag.admin.ch/fr/modification-de-lordonnance-sur-la-fixation-et-ladaptation-de-structures-tarifaires-dans-lassurance-maladie-prestations-de-physiotherapie" },
          { label: "Tariff partners' release, 6 July 2026 (PDF, in French)", url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260706_mm_tarifstruktur_physio_fakten_fr_final.pdf" },
          { label: "Explanatory document of the tariff structure (PDF, in French)", url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260225_fr_a01b_erlaeuterungsdokument_zur_tarifstruktur_v1.pdf" },
          { label: "RTS, 8 July 2026 (in French)", url: "https://www.rts.ch/info/sante/2026/article/physiotherapie-la-future-tarification-divise-profondement-la-branche-29297730.html" },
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
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Kiné sans prescription en Belgique : où en est-on en 2027 ?",
        seoTitle: "Kiné sans prescription en Belgique : le point pour 2027",
        summary: "Pas encore possible sous le nouveau régime, à notre connaissance au 25 décembre 2026. Le Conseil des ministres a approuvé un projet d'arrêté royal en septembre 2026, transmis au Conseil d'État pour avis. Nous n'avons trouvé ni publication au Moniteur belge ni date d'application.",
        faq: [
          { q: "Puis-je recevoir un patient sans prescription dès janvier 2027 sous ce nouveau régime ?", a: "Non, tant que l'arrêté n'est pas publié et entré en vigueur." },
          { q: "Tous les kinés pourront-ils le faire ?", a: "Non. Le projet le réserve aux kinés qui remplissent des conditions de formation et d'expérience." },
          { q: "Toutes les douleurs sont-elles concernées ?", a: "Non, le projet se limite à certaines affections musculosquelettiques." },
        ],
        description: "En Belgique, l'accès direct au kiné n'est pas encore en vigueur. Projet d'arrêté royal, conditions annoncées, limite de 7 séances et règles actuelles.",
        seoDescription: "En Belgique, l'accès direct au kiné n'est pas encore en vigueur. Projet d'arrêté royal, conditions, limite de 7 séances et ce qui vaut aujourd'hui.",
        sections: [
          {
            heading: "Que prévoit le projet d'arrêté royal ?",
            paragraphs: ["Voici ce que la presse médicale belge en a rapporté en septembre 2026. Le texte peut encore changer."],
            table: {
              columns: ["", "Projet"],
              rows: [
                ["Domaine", "Certaines affections musculosquelettiques"],
                ["Limite", "7 séances par an pour une même pathologie"],
                ["Kinés concernés", "Master en deux ans et au moins deux ans d'expérience, sur une liste tenue par le SPF Santé publique"],
                ["Médecin généraliste", "Informé au début, pendant et à la fin du traitement"],
              ],
            },
          },
          {
            heading: "Qu'est-ce qui peut encore bouger ?",
            paragraphs: ["Le Cartel, un syndicat de médecins, demande un lien formel entre le kiné et une pratique de médecine générale. Quant au remboursement précis des séances en accès direct, nous n'avons pas pu le vérifier."],
          },
          {
            heading: "Qu'est-ce qui vaut déjà en 2027 ?",
            bullets: [
              "La séance de 30 minutes au cabinet (code 560011) d'un kiné conventionné passe à 32,27 € au 1er janvier 2027.",
              "Depuis le 1er juillet 2026, un kiné peut attester des séances individuelles en vidéo, après au moins une séance en présence du patient et sans dépasser deux séances à distance de suite.",
            ],
            paragraphs: [],
          },
          {
            heading: "Et les exercices entre les séances ?",
            paragraphs: [
              "Avec ou sans prescription, un programme suivi à la maison n'est pas une séance : n'attestez rien pour lui. EasyPhysio, que nous éditons, vous montre les séances faites et la douleur notée. Il est gratuit pour le kiné ; le patient paie son accès de {low} à {high} € par mois, plus le prix que vous fixez si vous en fixez un.",
              "Vous êtes conventionné ? Demandez à votre union professionnelle ou à l'INAMI avant de fixer un prix, ou laissez-le à 0 €. L'application existe en français, en néerlandais, en anglais et en allemand. Prix des autres logiciels et règles du dossier patient : [notre page pour la Belgique](/logiciel-exercices-kine/belgique).",
            ],
          },
        ],
        sources: [
          { label: "Le Spécialiste, 11 septembre 2026 : projet approuvé et transmis au Conseil d'État", url: "https://www.lespecialiste.be/fr/actualites/bij-milde-klachten-kan-je-binnenkort-zonder-voorschrift-naar-kinesist.html" },
          { label: "Le Spécialiste, 20 septembre 2026 : position du Cartel", url: "https://www.lespecialiste.be/fr/actualites/socio-professionnel/acces-direct-a-la-kinesitherapie-le-cartel-veut-preserver-le-role-central-du-generaliste.html" },
          { label: "INAMI : tarifs des kinésithérapeutes 2027 (PDF)", url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20270701.pdf" },
          { label: "INAMI : prestations à distance", url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/kinesitherapeutes-prestations-a-distance" },
        ],
      },
      en: {
        title: "Physiotherapy without a prescription in Belgium: where does it stand in 2027?",
        seoTitle: "Physio without a prescription in Belgium: 2027 status",
        summary: "Not yet possible under the new scheme, as far as we know on 25 December 2026. The Council of Ministers approved a draft royal decree in September 2026, now with the Council of State for its opinion. We found no publication in the Belgian official gazette and no start date.",
        faq: [
          { q: "Can I see a patient without a prescription from January 2027 under the new scheme?", a: "No, not until the decree is published and in force." },
          { q: "Will every physiotherapist be able to?", a: "No. The draft limits it to physiotherapists who meet training and experience conditions." },
          { q: "Does it cover every kind of pain?", a: "No, only certain musculoskeletal conditions." },
        ],
        description: "Direct access to physiotherapy is not yet in force in Belgium. The draft royal decree, its conditions, the seven-session limit and today's rules.",
        seoDescription: "Direct access to physiotherapy is not yet in force in Belgium. The draft royal decree, its conditions, the seven-session limit and today's rules.",
        sections: [
          {
            heading: "What does the draft royal decree say?",
            paragraphs: ["This is what the Belgian medical press reported in September 2026. The text may still change."],
            table: {
              columns: ["", "Draft"],
              rows: [
                ["Scope", "Certain musculoskeletal conditions"],
                ["Limit", "7 sessions a year for the same condition"],
                ["Which physiotherapists", "Two-year master's degree and at least two years' experience, on a list kept by the federal health ministry"],
                ["GP", "Informed at the start, during and at the end of treatment"],
              ],
            },
          },
          {
            heading: "What could still change?",
            paragraphs: ["The Cartel, a doctors' union, wants a formal link between the physiotherapist and a general practice. We could not verify how direct access sessions would be reimbursed."],
          },
          {
            heading: "What already applies in 2027?",
            bullets: [
              "A 30-minute session at the practice (code 560011) with a contracted physiotherapist goes to €32.27 on 1 January 2027.",
              "Since 1 July 2026, physiotherapists can bill individual video sessions, after at least one in-person session and with no more than two remote sessions in a row.",
            ],
            paragraphs: [],
          },
          {
            heading: "What about exercises between sessions?",
            paragraphs: [
              "With or without a prescription, a home programme is not a session, so do not bill it as one. EasyPhysio, which we make, shows you which sessions were done and the pain score. It is free for the physiotherapist; the patient pays €{low} to €{high} a month for access, plus your own price if you set one.",
              "Under contract with the national insurer? Ask your professional body or INAMI before setting a price, or leave it at €0. The app is in French, Dutch, English and German. Prices and patient record rules are on [our Belgium page, in French](/logiciel-exercices-kine/belgique).",
            ],
          },
        ],
        sources: [
          { label: "Le Spécialiste, 11 September 2026: draft approved and sent to the Council of State (in French)", url: "https://www.lespecialiste.be/fr/actualites/bij-milde-klachten-kan-je-binnenkort-zonder-voorschrift-naar-kinesist.html" },
          { label: "Le Spécialiste, 20 September 2026: the Cartel's position (in French)", url: "https://www.lespecialiste.be/fr/actualites/socio-professionnel/acces-direct-a-la-kinesitherapie-le-cartel-veut-preserver-le-role-central-du-generaliste.html" },
          { label: "INAMI: physiotherapy rates 2027 (PDF, in French)", url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20270701.pdf" },
          { label: "INAMI: remote sessions (in French)", url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/kinesitherapeutes-prestations-a-distance" },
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
    updated: "2026-12-25",
    text: {
      fr: {
        title: "Kinés en Belgique : ce qui devient obligatoire au 1er janvier 2027",
        seoTitle: "eAttest, eFact, eAgreement : kinés au 1er janvier 2027",
        summary: "À partir du 1er janvier 2027, les kinés doivent utiliser quatre services MyCareNet : eFact, eAttest, eAgreement et Member Data. Ceux qui ont 67 ans ou plus à cette date en sont dispensés.",
        description: "eFact, eAttest, eAgreement et Member Data deviennent obligatoires pour les kinés belges : à quoi sert chaque service, qui est dispensé, quoi vérifier.",
        seoDescription: "eFact, eAttest, eAgreement et Member Data deviennent obligatoires le 1er janvier 2027 pour les kinés. Qui est dispensé, ce qu'il faut vérifier.",
        faq: [
          { q: "eAttest est-il obligatoire en tiers payant ?", a: "Non. L'INAMI indique qu'eAttest sera obligatoire si vous n'appliquez pas le tiers payant. Le tiers payant passe par eFact." },
          { q: "Puis-je envoyer l'attestation par eAttest et remettre aussi un papier ?", a: "Non, pas pour la même prestation : l'INAMI l'interdit." },
          { q: "Que risque-t-on sans ces services ?", a: "Les deux pages de l'INAMI citées plus bas, lues le 25 décembre 2026, n'indiquent pas de sanction." },
        ],
        sections: [
          {
            heading: "Quels services, et pour quoi ?",
            paragraphs: ["D'après l'INAMI, pages lues le 25 décembre 2026. Jusqu'au 31 décembre, eAttest reste volontaire."],
            table: {
              columns: ["Service", "Quand il vous concerne"],
              rows: [
                ["eFact", "Facturation en tiers payant"],
                ["eAttest", "Attestation de soins quand vous n'appliquez pas le tiers payant"],
                ["eAgreement", "Demandes d'accord"],
                ["Member Data", "Consultation des données d'assurabilité du patient"],
              ],
            },
          },
          {
            heading: "Qui est dispensé ?",
            bullets: [
              "Les kinés âgés de 67 ans ou plus au 1er janvier 2027.",
              "Au cas par cas : facturation hors du cabinet quand l'électronique est techniquement impossible, ou force majeure.",
              "Les kinés hospitaliers qui facturent par le système central de l'hôpital.",
            ],
            paragraphs: ["En dehors de ces situations, l'INAMI n'accorde aucune dérogation individuelle. Dans ces cas, le papier reste possible."],
          },
          {
            heading: "Que vérifier avant le 1er janvier ?",
            bullets: [
              "Demandez à l'éditeur de votre logiciel s'il gère les quatre services, et depuis quelle version.",
              "Faites un essai avec votre certificat eHealth avant le premier jour de soins de janvier.",
              "Décidez à l'avance quoi faire en cas de panne.",
            ],
            paragraphs: [],
          },
          {
            heading: "Et les programmes d'exercices ?",
            paragraphs: [
              "Ces obligations concernent la facturation, pas les exercices à domicile. EasyPhysio, que nous éditons, ne facture rien aux mutuelles et ne remplace pas votre logiciel de cabinet : il sert à envoyer un programme d'exercices filmés et à voir si le patient le suit. Il est gratuit pour le kiné ; le patient paie son accès de {low} à {high} € par mois, plus le prix que vous fixez, que vous pouvez laisser à 0 €.",
              "[Voir la démo](/demo) ou [notre page pour la Belgique](/logiciel-exercices-kine/belgique).",
            ],
          },
        ],
        sources: [
          { label: "INAMI : MyCareNet pour les kinésithérapeutes (lu le 25 décembre 2026)", url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes" },
          { label: "INAMI : attester les soins avec eAttest (lu le 25 décembre 2026)", url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/attester-les-soins-de-maniere-electronique-avec-eattest" },
        ],
      },
      en: {
        title: "Physiotherapists in Belgium: what becomes compulsory on 1 January 2027",
        seoTitle: "MyCareNet: compulsory for Belgian physios from 2027",
        summary: "From 1 January 2027, physiotherapists must use four MyCareNet services: eFact, eAttest, eAgreement and Member Data. Those aged 67 or over on that date are exempt.",
        description: "eFact, eAttest, eAgreement and Member Data become compulsory for Belgian physiotherapists: what each does, who is exempt, what to check.",
        seoDescription: "eFact, eAttest, eAgreement and Member Data are compulsory for Belgian physios from 1 January 2027. Who is exempt and what to check.",
        faq: [
          { q: "Is eAttest compulsory under third-party payment?", a: "No. The health insurance institute (INAMI) says eAttest is compulsory if you do not apply third-party payment. Third-party billing goes through eFact." },
          { q: "Can I send the certificate by eAttest and also hand over a paper one?", a: "No, not for the same treatment: INAMI forbids it." },
          { q: "What happens without these services?", a: "The two INAMI pages cited below, read on 25 December 2026, state no penalty." },
        ],
        sections: [
          {
            heading: "Which services, and for what?",
            paragraphs: ["According to INAMI, pages read on 25 December 2026. Until 31 December, eAttest is still voluntary."],
            table: {
              columns: ["Service", "When it applies to you"],
              rows: [
                ["eFact", "Third-party payment billing"],
                ["eAttest", "Treatment certificate when you do not apply third-party payment"],
                ["eAgreement", "Requests for approval"],
                ["Member Data", "Looking up the patient's insurance status"],
              ],
            },
          },
          {
            heading: "Who is exempt?",
            bullets: [
              "Physiotherapists aged 67 or over on 1 January 2027.",
              "Case by case: billing outside your practice when electronic billing is technically impossible, or force majeure.",
              "Hospital physiotherapists who bill through the hospital's central system.",
            ],
            paragraphs: ["Outside these situations, INAMI grants no individual exemption. In these cases paper is still possible."],
          },
          {
            heading: "What should you check before 1 January?",
            bullets: [
              "Ask your software publisher whether it handles all four services, and from which version.",
              "Run a test with your eHealth certificate before your first day of treatment in January.",
              "Decide in advance what to do if something fails.",
            ],
            paragraphs: [],
          },
          {
            heading: "What about exercise programmes?",
            paragraphs: [
              "These rules are about billing, not home exercises. EasyPhysio, which we make, bills nothing to insurers and does not replace your practice software: it sends a programme of filmed exercises and shows whether the patient follows it. It is free for the physiotherapist; the patient pays €{low} to €{high} a month for access, plus your own price, which you can leave at €0.",
              "[Try the demo](/demo). The app is in French, Dutch, English and German.",
            ],
          },
        ],
        sources: [
          { label: "INAMI: MyCareNet for physiotherapists (in French, read 25 December 2026)", url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/mycarenet-pour-les-kinesitherapeutes" },
          { label: "INAMI: certifying treatment with eAttest (in French, read 25 December 2026)", url: "https://www.inami.fgov.be/fr/professionnels/info-pour-tous/attester-les-soins-de-maniere-electronique-avec-eattest" },
        ],
      },
    },
  },
  ...OVERSEAS_GUIDES,
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
