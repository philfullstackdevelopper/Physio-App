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

export type GuideLocale = "fr" | "en";

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideText {
  title: string;
  /** Phrase sous le titre, reprise dans la description Google. */
  description: string;
  sections: GuideSection[];
  /** Sources citées (pages officielles, avec la date de relevé dans le texte). */
  sources?: { label: string; url: string }[];
}

export interface Guide {
  slug: string;
  audience: "kine" | "patient";
  published: string;
  updated: string;
  /** Calculateur affiché sous l'en-tête du guide (components/GuideTools.tsx). */
  tool?: "fami" | "refund";
  text: Record<GuideLocale, GuideText>;
}

export const GUIDES: Guide[] = [
  {
    slug: "logiciel-exercices-kine-gratuit",
    audience: "kine",
    published: "2026-11-16",
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Logiciel kiné gratuit : exercices à domicile sans abonnement",
        description:
          "Logiciel et application d'exercices gratuits pour le kiné, sans abonnement ni limite de patients : exercices filmés, suivi de la douleur et des séances.",
        sections: [
          {
            heading: "Pourquoi un logiciel d'exercices ?",
            paragraphs: [
              "Une rééducation se joue autant entre les séances qu'au cabinet. Une feuille d'exercices photocopiée se perd vite, et le kiné ne sait pas, d'une séance à l'autre, si le patient a travaillé ni comment il l'a vécu.",
              "Un logiciel (ou une application) d'exercices pour kiné remplace la feuille par un programme sur le téléphone du patient : il voit chaque exercice, suit sa séance pas à pas et indique ce qu'il a ressenti. Le kiné retrouve ces informations avant le rendez-vous suivant.",
            ],
          },
          {
            heading: "Ce qu'il doit faire, concrètement",
            paragraphs: ["Pour être utile au quotidien d'un cabinet, l'outil doit au minimum :"],
            bullets: [
              "proposer une bibliothèque d'exercices montrés en vidéo ou en animation, avec des consignes claires (voir [envoyer des exercices en vidéo à vos patients](/guides/envoyer-exercices-video-patient)) ;",
              "permettre d'assembler un programme en quelques minutes, puis de l'ajuster pour un patient précis ;",
              "guider le patient séance par séance sur son téléphone, sans matériel particulier ;",
              "remonter au kiné l'assiduité et la douleur ressentie, pour adapter le programme ;",
              "permettre d'échanger des messages avec le patient ;",
              "héberger les données de santé chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds), comme l'exige la loi en France.",
            ],
          },
          {
            heading: "Gratuit pour le kiné : comment c'est possible",
            paragraphs: [
              "La plupart des logiciels du marché demandent au kiné un abonnement mensuel, qu'il ait beaucoup de patients actifs ou très peu. EasyPhysio fonctionne autrement : le kiné l'utilise gratuitement, sans abonnement et sans limite de patients. Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les tarifs affichés.",
              "C'est le patient qui choisit de souscrire au suivi entre les séances : il paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut, de 0 à 500 €), versé directement sur le compte du kiné, sans commission, les mois où celui-ci met à jour son programme. Le kiné peut donc être rémunéré pour le temps qu'il passe à suivre son patient à distance.",
            ],
          },
          {
            heading: "Comment démarrer",
            paragraphs: [
              "Créez votre compte praticien, composez un premier programme à partir des exercices filmés, puis invitez un patient avec un lien ou un QR code. Le patient installe l'application sur son téléphone et retrouve son programme. Pour voir l'outil avant de créer un compte, la [démo](/demo) s'essaie sans inscription, avec des patients fictifs Vous suivez des sportifs ? Voir [le suivi du retour au sport pour les kinés du sport](/guides/kine-du-sport-suivi-retour-au-sport).",
            ],
          },
        ],
      },
      en: {
        title: "Free exercise software for physios: home programmes",
        description:
          "EasyPhysio is free exercise software for physiotherapists, with no subscription and no patient limit: filmed exercises, pain and adherence tracking.",
        sections: [
          {
            heading: "Why exercise software?",
            paragraphs: [
              "Rehab happens as much between sessions as in the clinic. A photocopied exercise sheet gets lost, and from one session to the next the physio doesn't know whether the patient trained or how it felt.",
              "Exercise software (or an exercise app) for physios replaces the sheet with a programme on the patient's phone: they see every exercise, follow their session step by step and say how it felt. The physio finds this information before the next appointment.",
            ],
          },
          {
            heading: "What it should actually do",
            paragraphs: ["To be useful in a busy practice, the tool should at least:"],
            bullets: [
              "offer a library of exercises shown on video or animation, with clear instructions (see [sending exercise videos to your patients](/guides/envoyer-exercices-video-patient));",
              "let you build a programme in a few minutes, then adjust it for a given patient;",
              "guide the patient session by session on their phone, with no special equipment;",
              "report adherence and pain back to the physio, so the programme can be adapted;",
              "let you message the patient;",
              "host health data with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), as French law requires.",
            ],
          },
          {
            heading: "Free for the physio: how it works",
            paragraphs: [
              "Most software on the market charges the physio a monthly subscription, however many active patients they have. EasyPhysio works differently: physios use it for free, with no subscription and no patient limit. The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) lists published prices.",
              "The patient chooses to subscribe to follow-up between sessions: they pay for app access (€{low} to €{high} a month depending on commitment) and, to their physio, the programme price the physio sets (€{kine} a month by default, from €0 to €500), paid straight into the physio's account with no commission, in months when the physio updates their programme. The physio can therefore be paid for the time spent following the patient remotely.",
            ],
          },
          {
            heading: "How to get started",
            paragraphs: [
              "Create your practitioner account, build a first programme from the filmed exercises, then invite a patient with a link or QR code. The patient installs the app and finds their programme. To see the tool before creating an account, the [demo](/demo) works without signing up, with fictional patients Working with athletes? See [return-to-sport follow-up for sports physios](/guides/kine-du-sport-suivi-retour-au-sport).",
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
    updated: "2026-12-06",
    text: {
      fr: {
        title: "Programme d'exercices à domicile : 5 principes",
        description:
          "Un programme d'exercices à domicile est mieux suivi s'il est court, montré en vidéo, guidé pas à pas, avec un retour simple au kiné. Les 5 principes.",
        sections: [
          {
            heading: "Le problème : ce qui se passe entre deux séances",
            paragraphs: [
              "Tous les kinés le constatent : l'observance des exercices à domicile est souvent faible, et une partie des patients fait peu ses exercices à la maison, faute de temps, de motivation ou parce qu'ils ne se souviennent plus bien des mouvements. Or le kiné n'a souvent aucun moyen de le savoir avant de revoir son patient.",
            ],
          },
          {
            heading: "Ce qui aide le patient à s'y tenir",
            paragraphs: ["Quelques principes simples rendent le travail à domicile plus régulier :"],
            bullets: [
              "un programme court, avec peu d'exercices bien choisis plutôt qu'une longue liste ;",
              "chaque exercice montré, en vidéo ou en dessin, avec la consigne sous les yeux au moment de le faire ;",
              "une séance guidée, exercice après exercice, avec les répétitions et les temps de repos ;",
              "un moyen simple de dire « c'était difficile » ou « ça m'a fait mal » ;",
              "le sentiment que le kiné regarde : [savoir si le patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices), et le lui montrer, motive davantage.",
            ],
          },
          {
            heading: "Ce qu'EasyPhysio apporte au kiné",
            paragraphs: [
              "Avec EasyPhysio, le kiné voit pour chaque patient les séances faites, leur régularité et la douleur notée en fin de séance. Il ajuste le programme à distance, pour ce patient uniquement, et le patient reçoit automatiquement un message. Les échanges restent dans l'application, et les données de santé sont hébergées en France chez un hébergeur certifié HDS.",
              "Le kiné garde la main : c'est lui qui choisit les exercices, les dose et décide quand passer à l'étape suivante. L'application ne remplace pas le bilan ni les séances au cabinet ; elle fait le lien entre les deux.",
            ],
          },
        ],
      },
      en: {
        title: "Home exercise programmes: 5 principles",
        description:
          "A home exercise programme is followed better when it is short, shown on video, guided step by step, with simple feedback to the physio. The 5 principles.",
        sections: [
          {
            heading: "The problem: what happens between sessions",
            paragraphs: [
              "Every physio sees it: some patients do few of their exercises at home, for lack of time or motivation, or because they no longer remember the movements well. And the physio often has no way of knowing before seeing the patient again.",
            ],
          },
          {
            heading: "What helps patients stick to it",
            paragraphs: ["A few simple principles make home training more regular:"],
            bullets: [
              "a short programme, with a few well-chosen exercises rather than a long list;",
              "each exercise shown, on video or as a drawing, with the instruction in view while doing it;",
              "a guided session, one exercise after another, with repetitions and rest times;",
              "a simple way to say \"that was hard\" or \"that hurt\";",
              "the feeling that the physio is watching: [knowing whether the patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices), and showing it, motivates patients more.",
            ],
          },
          {
            heading: "What EasyPhysio gives the physio",
            paragraphs: [
              "With EasyPhysio, the physio sees for each patient the sessions done, how regular they are and the pain noted at the end of each session. They adjust the programme remotely, for that patient only, and the patient automatically gets a message. Conversations stay in the app, and health data is hosted in France with a certified health-data host (HDS).",
              "The physio stays in charge: they choose the exercises, set the dose and decide when to move to the next stage. The app does not replace the assessment or the sessions in the clinic; it links the two.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "suivi-entre-seances-kine-remuneration",
    audience: "kine",
    published: "2026-11-16",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Suivi entre les séances : être rémunéré comme kiné",
        description:
          "Avec EasyPhysio, le patient qui souscrit au suivi paie à son kiné le prix qu'il fixe ({kine} € par mois par défaut), sans commission. Le fonctionnement.",
        sections: [
          {
            heading: "Un temps de travail qui n'était pas payé",
            paragraphs: [
              "Préparer un programme, le relire, l'ajuster après un retour du patient, répondre à ses messages : ce suivi entre deux séances représente un vrai travail, qui n'entre pas dans les actes remboursés.",
            ],
          },
          {
            heading: "Le fonctionnement",
            paragraphs: ["Avec EasyPhysio, le patient choisit de souscrire au suivi entre les séances. Il paie alors deux choses distinctes :"],
            bullets: [
              "l'accès à l'application, à EasyPhysio : de {low} € à {high} € par mois selon la durée d'engagement, après {trial} jours d'essai ;",
              "le programme de son kiné, au prix fixé par le kiné ({kine} € par mois par défaut, de 0 à 500 €, 0 € voulant dire offert), versé directement sur le compte Stripe du kiné, uniquement les mois où le kiné met à jour son programme.",
            ],
          },
          {
            heading: "Ce qu'il faut savoir",
            paragraphs: [
              "EasyPhysio ne prend aucune commission sur la somme versée au kiné : les deux paiements sont séparés, avec deux factures distinctes. Le kiné reçoit une note d'honoraires à son nom, et le patient accepte ce suivi avant tout paiement. Ce suivi n'est pas remboursé par l'Assurance Maladie, et le patient peut l'arrêter à tout moment depuis l'application.",
              "Pour le kiné, l'outil reste gratuit : pas d'abonnement, pas de limite de patients (voir le [comparatif des prix](/guides/comparatif-logiciel-exercices-kine)). Cet article décrit le fonctionnement d'EasyPhysio ; ce n'est pas un conseil juridique ou fiscal.",
            ],
          },
        ],
      },
      en: {
        title: "Follow-up between sessions: getting paid as a physio",
        description:
          "With EasyPhysio, a patient who subscribes pays their physio the price the physio sets (€{kine} a month by default), with no commission. How it works.",
        sections: [
          {
            heading: "Work that wasn't paid",
            paragraphs: [
              "Preparing a programme, reviewing it, adjusting it after the patient's feedback, answering messages: this follow-up between sessions is real work that isn't part of reimbursed treatment.",
            ],
          },
          {
            heading: "How it works",
            paragraphs: ["With EasyPhysio, the patient chooses to subscribe to follow-up between sessions. They then pay for two separate things:"],
            bullets: [
              "access to the app, to EasyPhysio: €{low} to €{high} a month depending on commitment, after a {trial}-day trial;",
              "their physio's programme, at the price the physio sets (€{kine} a month by default, from €0 to €500, €0 meaning free), paid straight into the physio's Stripe account, only in months when the physio updates the programme.",
            ],
          },
          {
            heading: "Good to know",
            paragraphs: [
              "EasyPhysio takes no commission on what the physio receives: the two payments are separate, with two separate invoices. The physio receives a fee note in their own name, and the patient agrees to this follow-up before any payment. In France this follow-up is not reimbursed by the national health insurance, and the patient can stop it at any time from the app.",
              "For the physio the tool stays free: no subscription, no patient limit (see the [price comparison](/guides/comparatif-logiciel-exercices-kine)). This article describes how EasyPhysio works; it is not legal or tax advice.",
            ],
          },
        ],
      },
    },
  },
  // Deux guides « question précise » (2026-11-25, pack de recherche SEO : sur un
  // site jeune, les pages qui répondent à UNE question précise se classent
  // avant les pages génériques). Rien de clinique : on décrit l'outil.
  {
    slug: "kine-du-sport-suivi-retour-au-sport",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Kiné du sport : suivre le retour au sport à distance",
        description:
          "Un kiné du sport peut suivre à distance le retour au sport avec EasyPhysio : programme par étapes, douleur notée après chaque séance, messages.",
        sections: [
          {
            heading: "Le sportif s'entraîne surtout entre les séances",
            paragraphs: [
              "Un patient sportif veut reprendre vite, et c'est souvent entre deux rendez-vous qu'il en fait trop, ou pas assez. Le kiné du sport a donc besoin de savoir ce qui se passe pendant ces jours-là : séances faites, douleur ressentie, difficultés rencontrées.",
            ],
          },
          {
            heading: "Que voit le kiné, concrètement ?",
            paragraphs: [
              "Le kiné voit, pour chaque patient, les séances terminées, leur régularité et la douleur notée sur 10 à la fin de chaque séance. Son tableau de bord fait ressortir les patients en retard et ceux qui signalent une douleur élevée, pour qu'il puisse réagir avant le rendez-vous suivant. Le détail : [savoir si votre patient fait ses exercices à la maison](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "Comment avance le programme ?",
            paragraphs: [
              "Le programme avance par étapes définies par le kiné : le patient ne passe à l'étape suivante que lorsque la précédente est acquise. Quand le patient signale de la douleur, l'application ralentit la progression, elle ne l'accélère jamais. C'est toujours le kiné qui décide d'ajuster le programme.",
            ],
            bullets: [
              "ajuster une séance pour un seul patient, sans toucher au programme des autres ;",
              "échanger des messages avec le patient dans l'application ;",
              "tenir compte du matériel que le patient a déclaré (élastique, haltères…) pour choisir les exercices.",
            ],
          },
          {
            heading: "Et pour le kiné ?",
            paragraphs: [
              "EasyPhysio est un [logiciel d'exercices gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit), sans abonnement ni limite de patients. Le kiné fixe le prix de son suivi entre les séances ({kine} € par mois par défaut, de 0 à 500 €), payé directement par le patient qui souscrit, sans commission. Les données de santé sont hébergées en France chez un hébergeur certifié HDS.",
            ],
          },
        ],
      },
      en: {
        title: "Sports physio: following return to sport remotely",
        description:
          "A sports physio can follow their patients' return to sport remotely with EasyPhysio: a step-by-step programme, pain noted after each session, messages.",
        sections: [
          {
            heading: "Athletes train mostly between sessions",
            paragraphs: [
              "An athlete wants to get back quickly, and it is often between appointments that they do too much, or too little. A sports physio therefore needs to know what happens on those days: sessions done, pain felt, difficulties met.",
            ],
          },
          {
            heading: "What does the physio actually see?",
            paragraphs: [
              "For each patient, the physio sees the sessions completed, how regular they are and the pain noted out of 10 at the end of each session. The dashboard highlights patients who are behind and those reporting high pain, so the physio can react before the next appointment. More detail: [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "How does the programme progress?",
            paragraphs: [
              "The programme moves forward in stages set by the physio: the patient only moves to the next stage once the previous one is achieved. When the patient reports pain, the app slows progression down, never speeds it up. The physio always decides when to adjust the programme.",
            ],
            bullets: [
              "adjust a session for one patient only, without changing anyone else's programme;",
              "message the patient in the app;",
              "take into account the equipment the patient has declared (resistance band, dumbbells…) when choosing exercises.",
            ],
          },
          {
            heading: "And for the physio?",
            paragraphs: [
              "EasyPhysio is [free exercise software for physios](/guides/logiciel-exercices-kine-gratuit), with no subscription and no patient limit. The physio sets the price of their follow-up between sessions (€{kine} a month by default, from €0 to €500), paid directly by the patient who subscribes, with no commission. Health data is hosted in France with a certified health-data host (HDS).",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "savoir-si-patient-fait-ses-exercices",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-12-06",
    text: {
      fr: {
        title: "Savoir si votre patient fait ses exercices à la maison",
        description:
          "Pour savoir si un patient fait ses exercices à la maison, il faut un retour après chaque séance : avec EasyPhysio, le kiné voit séances faites et douleur.",
        sections: [
          {
            heading: "Pourquoi le kiné ne le sait pas, aujourd'hui",
            paragraphs: [
              "Avec une feuille d'exercices ou une vidéo envoyée par message, le kiné n'a qu'une source : ce que le patient lui dit au rendez-vous suivant. « Oui oui, j'ai fait mes exercices » ne dit ni combien de séances ont été faites, ni comment elles ont été vécues.",
            ],
          },
          {
            heading: "Ce qu'une appli de suivi change",
            paragraphs: [
              "C'est la question de l'observance des exercices à domicile. Quand le patient suit sa séance sur son téléphone, chaque séance terminée est enregistrée, avec la douleur notée sur 10 à la fin. Le kiné le voit sans rien demander :",
            ],
            bullets: [
              "les séances faites, et leur régularité par rapport au nombre de séances prévues par semaine ;",
              "la douleur signalée, et son évolution sur les dernières semaines ;",
              "les patients en retard ou qui signalent une douleur élevée, mis en avant sur son tableau de bord ;",
              "les messages du patient, au même endroit.",
            ],
          },
          {
            heading: "Est-ce que ça aide le patient à s'y tenir ?",
            paragraphs: [
              "Savoir que son kiné voit son suivi motive davantage. La séance guidée aide aussi (voir les [5 principes d'un programme d'exercices à domicile](/guides/programme-exercices-domicile-patient)) : chaque exercice est montré en vidéo ou en dessin, avec les répétitions et les temps de repos, et un téléphone suffit, sans caméra ni montre connectée.",
              "EasyPhysio est un [logiciel d'exercices gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit), sans abonnement ni limite de patients. Le kiné choisit les exercices et ajuste le programme ; l'application ne remplace ni le bilan ni les séances au cabinet.",
            ],
          },
        ],
      },
      en: {
        title: "How to know if your patient does their home exercises",
        description:
          "To know whether a patient does their home exercises, you need feedback after each session: with EasyPhysio, the physio sees sessions done and pain.",
        sections: [
          {
            heading: "Why the physio doesn't know today",
            paragraphs: [
              "With an exercise sheet or a video sent by message, the physio has one source: what the patient says at the next appointment. \"Yes, yes, I did my exercises\" tells you neither how many sessions were done nor how they felt.",
            ],
          },
          {
            heading: "What a follow-up app changes",
            paragraphs: [
              "This is the question of home exercise adherence. When the patient follows their session on their phone, each completed session is recorded, with the pain noted out of 10 at the end. The physio sees it without asking:",
            ],
            bullets: [
              "the sessions done, and how regular they are compared with the number planned per week;",
              "the pain reported, and how it changes over the last few weeks;",
              "patients who are behind or report high pain, highlighted on the dashboard;",
              "the patient's messages, in the same place.",
            ],
          },
          {
            heading: "Does it help the patient stick to it?",
            paragraphs: [
              "Knowing their physio sees their follow-up motivates patients more. The guided session helps too (see the [5 principles of a home exercise programme](/guides/programme-exercices-domicile-patient)): each exercise is shown on video or as a drawing, with repetitions and rest times, and a phone is enough, with no camera or smartwatch.",
              "EasyPhysio is [free exercise software for physios](/guides/logiciel-exercices-kine-gratuit), with no subscription and no patient limit. The physio chooses the exercises and adjusts the programme; the app replaces neither the assessment nor the sessions in the clinic.",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "envoyer-exercices-video-patient",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Envoyer des exercices en vidéo à vos patients",
        description:
          "Envoyer des exercices en vidéo à un patient : un programme dans une appli vaut mieux qu'une vidéo par message. Il la retrouve, vous voyez ce qu'il fait.",
        sections: [
          {
            heading: "Vidéo par message ou programme dans une appli ?",
            paragraphs: [
              "Pour envoyer des exercices en vidéo à un patient, le plus efficace est de les lui donner dans un programme sur son téléphone, plutôt qu'une vidéo envoyée par message. Une vidéo filmée au cabinet et envoyée par SMS ou par une messagerie se perd vite dans la conversation, ne dit ni combien de répétitions faire ni dans quel ordre, et ne vous renvoie aucune information.",
              "Une messagerie grand public n'est pas non plus un hébergeur certifié pour les données de santé : une vidéo du patient ou de ses exercices y circule hors du cadre [HDS](/guides/appli-kine-hebergement-hds).",
            ],
          },
          {
            heading: "Ce que permet EasyPhysio",
            paragraphs: ["Avec EasyPhysio, le patient retrouve sa séance du jour dans l'application :"],
            bullets: [
              "les exercices sont montrés en vidéo (filmés par un kiné) ou en dessin animé, avec les consignes écrites, les répétitions et les temps de repos ;",
              "le kiné peut ajouter ses propres exercices et leur vidéo (MP4 ou MOV) ;",
              "la vidéo se lit en plein écran sur le téléphone, sans son ;",
              "à la fin de la séance, le patient note sa douleur, et le kiné la voit ;",
              "le programme peut aussi être imprimé pour le patient qui préfère le papier.",
            ],
          },
          {
            heading: "Et ensuite ?",
            paragraphs: [
              "Vous voyez qui a fait ses séances et qui a eu mal, et vous ajustez le programme à distance (voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)). EasyPhysio est un [logiciel d'exercices gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit), sans abonnement ni limite de patients ; la [démo](/demo) s'essaie sans inscription Pour un patient qui préfère le papier, voir [la fiche d'exercices à imprimer en PDF](/guides/fiche-exercices-kine-imprimer-pdf).",
            ],
          },
        ],
      },
      en: {
        title: "Sending exercise videos to your patients",
        description:
          "To send exercise videos to a patient, a programme in an app beats a video sent by message: the patient finds it again, and you see what they do.",
        sections: [
          {
            heading: "Video by message or programme in an app?",
            paragraphs: [
              "To send exercise videos to a patient, the most effective way is to give them a programme on their phone rather than a video sent by message. A video filmed in the clinic and sent by text or a messaging app soon gets lost in the conversation, says neither how many repetitions to do nor in what order, and tells you nothing back.",
              "A consumer messaging app is not a certified health-data host either: a video of the patient or their exercises travels outside the [HDS](/guides/appli-kine-hebergement-hds) framework.",
            ],
          },
          {
            heading: "What EasyPhysio does",
            paragraphs: ["With EasyPhysio, the patient finds their session of the day in the app:"],
            bullets: [
              "exercises are shown on video (filmed by a physio) or as an animation, with written instructions, repetitions and rest times;",
              "the physio can add their own exercises and their video (MP4 or MOV);",
              "videos play full screen on the phone, without sound;",
              "at the end of the session the patient notes their pain, and the physio sees it;",
              "the programme can also be printed for patients who prefer paper.",
            ],
          },
          {
            heading: "And then?",
            paragraphs: [
              "You see who did their sessions and who had pain, and you adjust the programme remotely (see [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices)). EasyPhysio is [free exercise software for physios](/guides/logiciel-exercices-kine-gratuit), with no subscription and no patient limit; the [demo](/demo) works without signing up For a patient who prefers paper, see [printable exercise sheets as PDF](/guides/fiche-exercices-kine-imprimer-pdf).",
            ],
          },
        ],
      },
    },
  },
  {
    slug: "fiche-exercices-kine-imprimer-pdf",
    audience: "kine",
    published: "2026-12-06",
    updated: "2026-12-06",
    text: {
      fr: {
        title: "Fiche d'exercices kiné à imprimer : papier, PDF ou appli",
        description:
          "Une fiche d'exercices kiné à imprimer reste utile, mais ne dit rien au kiné. Avec EasyPhysio, le programme s'imprime en PDF et se suit sur téléphone.",
        sections: [
          {
            heading: "La fiche papier : simple, mais muette",
            paragraphs: [
              "La fiche d'exercices imprimée reste le moyen le plus courant de donner un programme à domicile : le patient l'emporte, la pose sur le frigo, la relit. Mais elle a deux limites. Un dessin figé montre mal le mouvement, et la fiche ne renvoie rien au kiné : impossible de savoir si le patient a fait ses séances, ni s'il a eu mal.",
            ],
          },
          {
            heading: "Le PDF envoyé par e-mail",
            paragraphs: [
              "Envoyer la fiche en PDF évite de la perdre, mais le problème reste le même : le patient a un document, pas une séance guidée, et le kiné n'a toujours aucun retour avant le rendez-vous suivant.",
            ],
          },
          {
            heading: "Le programme dans une appli, et imprimable",
            paragraphs: ["Avec EasyPhysio, on n'a pas à choisir :"],
            bullets: [
              "le kiné compose le programme à partir d'exercices filmés ou animés ;",
              "le patient suit sa séance pas à pas sur son téléphone, avec les répétitions et les temps de repos, puis note sa douleur ;",
              "pour le patient qui préfère le papier, le kiné imprime la séance de la semaine ou l'enregistre en PDF : chaque exercice avec son dessin, sa dose et ses étapes ;",
              "le patient est invité par e-mail ou en scannant le QR code du kiné.",
            ],
          },
          {
            heading: "Ce que le kiné y gagne",
            paragraphs: [
              "Le kiné voit les séances faites et la douleur notée, et peut ajuster le programme à distance (voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)). EasyPhysio est un [logiciel d'exercices gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit), sans abonnement ni limite de patients ; la [démo](/demo) s'essaie sans inscription.",
            ],
          },
        ],
      },
      en: {
        title: "Printable physio exercise sheets: paper, PDF or app",
        description:
          "A printable physio exercise sheet is useful but tells the physio nothing. With EasyPhysio the programme prints to PDF and runs on the patient's phone.",
        sections: [
          {
            heading: "The paper sheet: simple, but silent",
            paragraphs: [
              "A printed exercise sheet is still the most common way to give a home programme: the patient takes it home, sticks it on the fridge, reads it again. But it has two limits. A still drawing shows the movement poorly, and the sheet sends nothing back to the physio: no way of knowing whether the patient did their sessions, or whether it hurt.",
            ],
          },
          {
            heading: "The PDF sent by e-mail",
            paragraphs: [
              "Sending the sheet as a PDF stops it getting lost, but the problem is the same: the patient has a document, not a guided session, and the physio still has no feedback before the next appointment.",
            ],
          },
          {
            heading: "The programme in an app, and printable",
            paragraphs: ["With EasyPhysio, you don't have to choose:"],
            bullets: [
              "the physio builds the programme from filmed or animated exercises;",
              "the patient follows the session step by step on their phone, with repetitions and rest times, then notes their pain;",
              "for patients who prefer paper, the physio prints the week's session or saves it as a PDF: each exercise with its drawing, dose and steps;",
              "the patient is invited by e-mail or by scanning the physio's QR code.",
            ],
          },
          {
            heading: "What the physio gains",
            paragraphs: [
              "The physio sees sessions done and pain noted, and can adjust the programme remotely (see [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices)). EasyPhysio is [free exercise software for physios](/guides/logiciel-exercices-kine-gratuit), with no subscription and no patient limit; the [demo](/demo) works without signing up.",
            ],
          },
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
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Meilleur logiciel d'exercices kiné ? Comparatif 2026",
        description:
          "Prix de 8 logiciels d'exercices pour kiné (Andrew, Axomove, Weasyo, KineHub, Physitrack…), relevés en novembre 2026. Qui paie, et combien.",
        sections: [
          {
            heading: "Logiciel de cabinet ou logiciel d'exercices ?",
            paragraphs: [
              "Quand on cherche « logiciel kiné », on tombe sur deux familles d'outils. Le logiciel de gestion de cabinet (comme Vega) sert à facturer, télétransmettre les feuilles de soins et tenir le dossier : c'est lui qui compte pour le [forfait FAMI](/guides/forfait-fami-kine). Le logiciel d'exercices sert à envoyer au patient son programme à faire à la maison et à suivre s'il le fait. Les deux se complètent : ce comparatif porte uniquement sur le second.",
            ],
          },
          {
            heading: "Qui paie : le kiné ou le patient ?",
            paragraphs: [
              "La plupart des logiciels d'exercices pour kiné sont payés par le kiné, par un abonnement mensuel, souvent entre 19 et 50 € par mois. Quelques-uns sont gratuits pour le kiné, comme Weasyo et EasyPhysio. EasyPhysio permet en plus au kiné d'être payé pour son suivi entre les séances, directement par le patient qui y souscrit, sans commission.",
            ],
          },
          {
            heading: "Les prix affichés, relevés les 25 et 26 novembre 2026",
            paragraphs: ["Prix publiés sur la page officielle de chaque éditeur à ces dates, par ordre alphabétique :"],
            bullets: [
              "Andrew : Andrew Lite à 34,90 € par mois, patients illimités ; Andrew Coach à 49,90 € par mois (19,90 € après remboursement FAMI) ; 15 jours d'essai, carte bancaire requise.",
              "Axomove : pack Exercices à 30 € TTC par mois (300 € par an), pack Télésoin à 60 € par mois ; patients illimités ; 15 jours d'essai.",
              "Hexfit : offre Solo pour thérapeutes à 50 € par mois, jusqu'à 50 patients actifs ; 14 jours d'essai sans carte bancaire.",
              "KineHub : Hub Essentiel, avec la prescription d'exercices, à 19 € par mois (199 € par an), présenté comme remboursé par le FAMI ; gratuit pour le patient ; 14 jours d'essai.",
              "Physiom : 24,90 € par mois, soit 298,80 € par an ; patients illimités ; application patient comprise ; 15 jours d'essai sans carte bancaire.",
              "Physitrack : 23,99 $ par praticien et par mois (formule mensuelle, moins de 20 praticiens), ou 259,09 $ par an ; 2 semaines d'essai ; application patient gratuite.",
              "Weasyo : gratuit pour les professionnels de santé selon sa page pro ; abonnements Premium proposés aux patients (prix non affiché sur la page lue).",
              "EasyPhysio : 0 € pour le kiné, sans abonnement, patients illimités. Le patient qui souscrit paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et le prix du programme fixé par son kiné ({kine} € par mois par défaut), versé au kiné sans commission.",
            ],
          },
          {
            heading: "Et les logiciels de gestion de cabinet (Vega, Topaze, Doctolib…) ?",
            paragraphs: [
              "Ce comparatif porte sur les logiciels d'exercices et de suivi du patient. Les logiciels de gestion de cabinet, comme Vega, Topaze, Kinépratik ou Doctolib Kiné, font un autre travail : facturation SESAM-Vitale, agenda, dossier du patient. Un logiciel d'exercices les complète, il ne les remplace pas.",
              "EasyPhysio ne fait pas la facturation SESAM-Vitale : il gère le programme d'exercices à domicile, le suivi de l'assiduité et de la douleur entre les séances, et la note d'honoraires du suivi « hors nomenclature » que le patient paie au kiné.",
            ],
          },
          {
            heading: "Comment choisir ?",
            paragraphs: ["Quelques questions à poser à chaque éditeur avant de se décider :"],
            bullets: [
              "qui paie, et combien par mois pour votre nombre de patients ;",
              "où sont hébergées les données de santé (en France, un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds) est obligatoire) ;",
              "les exercices sont-ils montrés en vidéo, avec des consignes en français ;",
              "voyez-vous l'assiduité et la douleur du patient entre les séances ;",
              "pouvez-vous ajuster le programme d'un patient à distance.",
            ],
          },
          {
            heading: "À savoir",
            paragraphs: [
              "Plusieurs éditeurs affichent un prix « après FAMI » : le forfait d'aide à la modernisation et à l'informatisation de l'Assurance Maladie est une aide annuelle versée si le kiné remplit des indicateurs, qui peut compenser une partie du coût. Détails : [le forfait FAMI du kiné](/guides/forfait-fami-kine).",
              "Cette page est publiée par EasyPhysio. Les prix des autres logiciels peuvent changer : vérifiez-les sur le site de chaque éditeur, dont les liens figurent ci-dessous. Vous utilisez un autre logiciel ? Voir les alternatives gratuites à [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (ex-Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset) et [Rehab My Patient](/guides/alternative-rehab-my-patient). Pour voir EasyPhysio avant de créer un compte, la [démo](/demo) s'essaie sans inscription.",
            ],
          },
        ],
        sources: [
          { label: "Andrew : tarifs (page officielle, consultée le 26/11/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "Axomove : offre kinésithérapeute (page officielle, consultée le 26/11/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Hexfit : tarifs (page officielle, consultée le 26/11/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
          { label: "KineHub : tarifs (page officielle, consultée le 26/11/2026)", url: "https://www.kinehub.fr/pricing" },
          { label: "Physiom : tarifs (page officielle, consultée le 25/11/2026)", url: "https://physiom.tech/#tarifs" },
          { label: "Physitrack : tarifs (page officielle, consultée le 25/11/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
          { label: "Weasyo : espace professionnel (page officielle, consultée le 26/11/2026)", url: "https://weasyo.com/pro/" },
        ],
      },
      en: {
        title: "Best HEP software for physios: 2026 price comparison",
        description:
          "Prices of 8 exercise apps for physios (Andrew, Axomove, Weasyo, KineHub, Physitrack…), checked in November 2026. Who pays, and how much.",
        sections: [
          {
            heading: "Practice software or exercise software?",
            paragraphs: [
              "\"Physio software\" covers two kinds of tools. Practice-management software handles billing, claims and records. Home exercise programme (HEP) software sends patients their programme to do at home and shows whether they do it. The two complement each other: this comparison covers only the second.",
            ],
          },          {
            heading: "Who pays: the physio or the patient?",
            paragraphs: [
              "Most exercise software for physiotherapists is paid by the physio, through a monthly subscription, often between €19 and €50 a month. A few are free for the physio, such as Weasyo and EasyPhysio. EasyPhysio also lets the physio be paid for follow-up between sessions, directly by the patient who subscribes, with no commission.",
            ],
          },
          {
            heading: "Listed prices, checked on 25 and 26 November 2026",
            paragraphs: ["Prices published on each vendor's official page on those dates, in alphabetical order:"],
            bullets: [
              "Andrew: Andrew Lite at €34.90 a month, unlimited patients; Andrew Coach at €49.90 a month (€19.90 after FAMI reimbursement); 15-day trial, card required.",
              "Axomove: Exercises pack at €30 a month incl. VAT (€300 a year), Telehealth pack at €60 a month; unlimited patients; 15-day trial.",
              "Hexfit: Solo plan for therapists at €50 a month, up to 50 active patients; 14-day trial with no card.",
              "KineHub: Hub Essentiel, which includes exercise prescription, at €19 a month (€199 a year), presented as reimbursed by FAMI; free for the patient; 14-day trial.",
              "Physiom: €24.90 a month, i.e. €298.80 a year; unlimited patients; patient app included; 15-day trial with no card.",
              "Physitrack: $23.99 per practitioner per month (monthly plan, under 20 practitioners), or $259.09 a year; 2-week trial; free patient app.",
              "Weasyo: free for health professionals according to its pro page; Premium subscriptions offered to patients (price not shown on the page read).",
              "EasyPhysio: €0 for the physio, no subscription, unlimited patients. A patient who subscribes pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and the programme price their physio sets (€{kine} a month by default), paid to the physio with no commission.",
            ],
          },
          {
            heading: "What about practice-management software (Vega, Topaze, Doctolib…)?",
            paragraphs: [
              "This comparison covers exercise and patient follow-up software. Practice-management software used by French physios, such as Vega, Topaze, Kinépratik or Doctolib Kiné, does a different job: SESAM-Vitale billing, scheduling, patient records. Exercise software complements it; it does not replace it.",
              "EasyPhysio does not do SESAM-Vitale billing: it handles the home exercise programme, adherence and pain follow-up between sessions, and the fee note for the out-of-schedule follow-up the patient pays to the physio.",
            ],
          },
          {
            heading: "How to choose?",
            paragraphs: ["A few questions to ask each vendor before deciding:"],
            bullets: [
              "who pays, and how much a month for your number of patients;",
              "where health data is hosted (in France, a [certified HDS host](/guides/appli-kine-hebergement-hds) is mandatory);",
              "whether exercises are shown on video, with instructions in your language;",
              "whether you see the patient's adherence and pain between sessions;",
              "whether you can adjust a patient's programme remotely.",
            ],
          },
          {
            heading: "Good to know",
            paragraphs: [
              "Several French vendors show a price \"after FAMI\": this yearly French health-insurance allowance, paid when the physio meets set indicators, can offset part of the cost. Details: [the FAMI allowance for physios](/guides/forfait-fami-kine).",
              "This page is published by EasyPhysio. Other vendors' prices may change: check them on each vendor's website, linked below. Using another tool? See the free alternatives to [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (formerly Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset) and [Rehab My Patient](/guides/alternative-rehab-my-patient). To see EasyPhysio before creating an account, the [demo](/demo) works without signing up.",
            ],
          },
        ],
        sources: [
          { label: "Andrew: pricing (official page, checked 26/11/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "Axomove: physiotherapist offer (official page, checked 26/11/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Hexfit: pricing (official page, checked 26/11/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
          { label: "KineHub: pricing (official page, checked 26/11/2026)", url: "https://www.kinehub.fr/pricing" },
          { label: "Physiom: pricing (official page, checked 25/11/2026)", url: "https://physiom.tech/#tarifs" },
          { label: "Physitrack: pricing (official page, checked 25/11/2026)", url: "https://www.physitrack.com/physitrack-pricing" },
          { label: "Weasyo: professional page (official page, checked 26/11/2026)", url: "https://weasyo.com/pro/" },
        ],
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
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Alternative gratuite à Physitrack pour les kinés",
        description:
          "Physitrack coûte 23,99 $ par praticien et par mois. EasyPhysio est gratuit pour le kiné, en français, hébergé HDS en France. Ce qui change, honnêtement.",
        sections: [
          {
            heading: "Pourquoi chercher une alternative à Physitrack ?",
            paragraphs: [
              "Physitrack est l'un des logiciels de programmes d'exercices les plus connus des kinés : une très grande bibliothèque d'exercices, une application patient, la téléconsultation et des questionnaires de suivi. Son prix affiché était de 23,99 $ par praticien et par mois en formule mensuelle (moins de 20 praticiens), ou 259,09 $ par an, relevé le 25 novembre 2026.",
              "Les kinés qui cherchent une alternative citent surtout trois raisons : payer chaque mois même avec peu de patients actifs, un outil pensé d'abord pour l'anglais, et la question de l'hébergement des données de santé en France.",
            ],
          },
          {
            heading: "EasyPhysio en bref",
            paragraphs: ["EasyPhysio est une application de programmes d'exercices à domicile, faite en France :"],
            bullets: [
              "gratuit pour le kiné : sans abonnement, sans limite de patients ;",
              "exercices filmés en vidéo, consignes en français (et en anglais), et vos propres exercices avec leur vidéo ;",
              "séance guidée pas à pas sur le téléphone du patient, douleur notée à la fin ;",
              "suivi de l'assiduité et de la douleur entre les séances, messagerie avec le patient ([savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)) ;",
              "données de santé hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds).",
            ],
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec Physitrack, c'est le praticien qui paie son abonnement ; l'application patient est gratuite.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission. Le kiné peut donc être [rémunéré pour son suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "Ce que Physitrack fait mieux aujourd'hui",
            paragraphs: [
              "Pour être juste : Physitrack existe depuis bien plus longtemps, sa bibliothèque d'exercices est beaucoup plus vaste, il est traduit dans de nombreuses langues et propose la téléconsultation vidéo. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, et ne fait pas de téléconsultation. Si vous avez besoin de ces fonctions, Physitrack reste un bon choix.",
            ],
          },
          {
            heading: "Passer de Physitrack à EasyPhysio",
            paragraphs: [
              "Rien à migrer d'un coup : créez votre compte, composez un premier programme pour un nouveau patient, et gardez votre outil actuel pour les patients en cours le temps de comparer. La [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les autres options (Andrew, Axomove, Hexfit, KineHub, Physiom, Weasyo).",
            ],
          },
        ],
        sources: [
          { label: "Physitrack : tarifs (page officielle, consultée le 25/11/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
        ],
      },
      en: {
        title: "A free Physitrack alternative for physiotherapists",
        description:
          "Physitrack costs $23.99 per practitioner per month. EasyPhysio is free for the physio, with unlimited patients and filmed exercises. What changes, honestly.",
        sections: [
          {
            heading: "Why look for a Physitrack alternative?",
            paragraphs: [
              "Physitrack is one of the best-known home exercise programme tools for physiotherapists: a very large exercise library, a patient app, telehealth and outcome questionnaires. Its listed price was $23.99 per practitioner per month on the monthly plan (under 20 practitioners), or $259.09 a year, checked on 25 November 2026.",
              "Physios looking for an alternative mostly give three reasons: paying every month even with few active patients, paying per practitioner as the clinic grows, and wanting to be paid for the time spent following patients between sessions.",
            ],
          },
          {
            heading: "EasyPhysio in short",
            paragraphs: ["EasyPhysio is a home exercise programme app built in France:"],
            bullets: [
              "free for the physio: no subscription, no patient limit;",
              "filmed exercises with instructions in English and French, plus your own exercises with their video;",
              "step-by-step guided sessions on the patient's phone, with pain rated at the end;",
              "adherence and pain tracking between sessions, and messaging with the patient ([how to know if your patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices));",
              "health data hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), in the EU under GDPR.",
            ],
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With Physitrack, the practitioner pays the subscription; the patient app is free.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the programme price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission. The physio can therefore be [paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "What Physitrack does better today",
            paragraphs: [
              "To be fair: Physitrack has been around much longer, its exercise library is far larger, it is translated into many languages and it offers video telehealth. EasyPhysio has a shorter library focused on filmed exercises, and no telehealth. If you need those features, Physitrack remains a good choice.",
            ],
          },
          {
            heading: "Switching from Physitrack to EasyPhysio",
            paragraphs: [
              "Nothing to migrate in one go: create your account, build a first programme for a new patient, and keep your current tool for ongoing patients while you compare. The [demo](/demo) works without signing up, with fictional patients. The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) covers other options.",
            ],
          },
        ],
        sources: [
          { label: "Physitrack: pricing (official page, checked 25/11/2026)", url: "https://www.physitrack.com/physitrack-pricing" },
        ],
      },
    },
  },
  {
    // « MedBridge alternative » (SEO anglais, 2026-12-09) : MedBridge est le
    // logiciel d'exercices le plus connu des kinés américains. Prix relevés sur
    // sa page officielle le 09/12/2026 ; rester factuel et honnête.
    slug: "alternative-medbridge",
    audience: "kine",
    published: "2026-12-09",
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Alternative gratuite à MedBridge pour les kinés",
        description:
          "MedBridge coûte 329 $ par praticien et par an, avec 100 programmes inclus. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        sections: [
          {
            heading: "MedBridge, en bref",
            paragraphs: [
              "MedBridge est une plateforme américaine très répandue auprès des kinésithérapeutes aux États-Unis : programmes d'exercices à domicile (plus de 8 000 exercices dans 20 spécialités selon l'éditeur), formation continue et suivi à distance des patients.",
              "Sur sa page de prix pour les cabinets (2 praticiens ou plus), relevée le 9 décembre 2026, chaque formule coûte 329 $ par praticien et par an. La formule Care Essentials inclut 100 programmes d'exercices par praticien et par an, mis en commun dans le cabinet, puis 1,50 $ par programme supplémentaire ; la formule Care Elite donne des programmes illimités. Aucune formule gratuite n'est affichée.",
            ],
          },
          {
            heading: "EasyPhysio, en bref",
            paragraphs: ["EasyPhysio est une application de programmes d'exercices à domicile, faite en France :"],
            bullets: [
              "gratuit pour le kiné : sans abonnement, sans limite de patients ni de programmes ;",
              "exercices filmés, consignes en français et en anglais, et vos propres exercices avec leur vidéo ;",
              "séance guidée pas à pas sur le téléphone du patient, douleur notée à la fin ;",
              "suivi de l'assiduité et de la douleur, messagerie avec le patient ;",
              "données de santé hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds).",
            ],
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec MedBridge, c'est le cabinet qui paie, par praticien.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission.",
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
              "La [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Voir aussi [l'alternative gratuite à Physitrack](/guides/alternative-physitrack) et le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "MedBridge : prix pour les cabinets (page officielle, consultée le 09/12/2026)", url: "https://www.medbridge.com/pricing/business" },
        ],
      },
      en: {
        title: "A free MedBridge alternative for physical therapists",
        description:
          "MedBridge costs $329 per seat per year, with 100 HEP episodes included. EasyPhysio is free for the physio, with unlimited patients. What's different.",
        sections: [
          {
            heading: "MedBridge in short",
            paragraphs: [
              "MedBridge is one of the most widely used platforms among physical therapists in the US: home exercise programs (8,000+ exercises across 20 specialties, according to the vendor), continuing education and remote patient monitoring.",
              "On its pricing page for practices (2+ seats), checked on 9 December 2026, each plan costs $329 per seat per year. Care Essentials includes 100 HEP episodes per seat per year, pooled across the organisation, then $1.50 per extra episode; Care Elite includes unlimited HEP episodes. No free plan is shown.",
            ],
          },
          {
            heading: "EasyPhysio in short",
            paragraphs: ["EasyPhysio is a home exercise program app built in France:"],
            bullets: [
              "free for the physio: no subscription, no limit on patients or programs;",
              "filmed exercises with instructions in English and French, plus your own exercises with their video;",
              "step-by-step guided sessions on the patient's phone, with pain rated at the end;",
              "adherence and pain tracking, and messaging with the patient;",
              "health data hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), in the EU under GDPR.",
            ],
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With MedBridge, the practice pays per seat.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the program price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission.",
            ],
          },
          {
            heading: "What MedBridge does better",
            paragraphs: [
              "MedBridge has a far larger exercise library, continuing-education courses, guided care pathways and billable remote therapeutic monitoring (RTM) in the US. EasyPhysio has a shorter library focused on filmed exercises, and offers no courses or telehealth. For a large US practice that bills RTM, MedBridge remains a solid choice. EasyPhysio does not handle US billing codes.",
            ],
          },
          {
            heading: "Try EasyPhysio",
            paragraphs: [
              "The [demo](/demo) works without signing up, with fictional patients. See also [the free Physitrack alternative](/guides/alternative-physitrack) and the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "MedBridge: pricing for practices (official page, checked 09/12/2026)", url: "https://www.medbridge.com/pricing/business" },
        ],
      },
    },
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    "slug": "alternative-rehab-my-patient",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-09",
    "text": {
      "fr": {
        "title": "Alternative gratuite à Rehab My Patient pour les kinés",
        "description": "Rehab My Patient coûte 11,42 £ par mois pour un praticien (123,34 £ par an). EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        "sections": [
          {
            "heading": "Rehab My Patient, en bref",
            "paragraphs": [
              "Rehab My Patient est un logiciel britannique de programmes d'exercices pour kinés, avec plus de 5 500 exercices et fiches de conseils selon l'éditeur (vidéos HD, photos, dessins), la télé-rééducation incluse et des liens avec des logiciels de cabinet anglo-saxons (Cliniko, Nookal…).",
              "Sur sa page de prix, relevée le 9 décembre 2026 : formule Individual (1 praticien) à 11,42 £ par mois ou 123,34 £ par an ; formule Clinic (2 praticiens ou plus) à partir de 14,42 £ par mois ; formule Multi-Clinic (4 praticiens ou plus) à partir de 20,42 £ par mois. Essai de 14 jours sans carte, pas de formule gratuite."
            ]
          },
          {
            "heading": "EasyPhysio, en bref",
            "paragraphs": [
              "EasyPhysio est une application de programmes d'exercices à domicile, faite en France :"
            ],
            "bullets": [
              "gratuit pour le kiné : sans abonnement, sans limite de patients ni de programmes ;",
              "exercices filmés, consignes en français et en anglais, et vos propres exercices avec leur vidéo ;",
              "séance guidée pas à pas sur le téléphone du patient, douleur notée à la fin ;",
              "suivi de l'assiduité et de la douleur, messagerie avec le patient ;",
              "données de santé hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."
            ]
          },
          {
            "heading": "Qui paie, avec chaque outil",
            "paragraphs": [
              "Avec Rehab My Patient, c'est le kiné ou le cabinet qui paie l'abonnement.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission."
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
              "La [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Voir aussi [l'alternative gratuite à Physitrack](/guides/alternative-physitrack) et le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "Rehab My Patient : tarifs (page officielle, consultée le 09/12/2026)",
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
        "description": "Rehab My Patient costs £11.42 a month for one practitioner (£123.34 a year). EasyPhysio is free for the physio, with unlimited patients. What's different.",
        "sections": [
          {
            "heading": "Rehab My Patient in short",
            "paragraphs": [
              "Rehab My Patient is a UK home exercise software for physios, with 5,500+ exercises and advice sheets according to the vendor (HD videos, photos, line drawings), telerehab included and integrations with practice software such as Cliniko and Nookal.",
              "On its pricing page, checked on 9 December 2026: Individual plan (1 practitioner) at £11.42 a month or £123.34 a year; Clinic (2+ practitioners) from £14.42 a month; Multi-Clinic (4+ practitioners) from £20.42 a month. 14-day trial with no card, no free plan."
            ]
          },
          {
            "heading": "EasyPhysio in short",
            "paragraphs": [
              "EasyPhysio is a home exercise program app built in France:"
            ],
            "bullets": [
              "free for the physio: no subscription, no limit on patients or programs;",
              "filmed exercises with instructions in English and French, plus your own exercises with their video;",
              "step-by-step guided sessions on the patient's phone, with pain rated at the end;",
              "adherence and pain tracking, and messaging with the patient;",
              "health data hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), in the EU under GDPR."
            ]
          },
          {
            "heading": "Who pays, with each tool",
            "paragraphs": [
              "With Rehab My Patient, the physio or the clinic pays the subscription.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the program price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission."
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
              "The [demo](/demo) works without signing up, with fictional patients. See also [the free Physitrack alternative](/guides/alternative-physitrack) and the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "Rehab My Patient: pricing (official page, checked 09/12/2026)",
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
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    "slug": "alternative-simpleset",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-09",
    "text": {
      "fr": {
        "title": "Alternative gratuite à SimpleSet pour les kinés",
        "description": "SimpleSet coûte 14,24 $ US par praticien et par mois. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences, honnêtement.",
        "sections": [
          {
            "heading": "SimpleSet, en bref",
            "paragraphs": [
              "SimpleSet est un logiciel canadien de programmes d'exercices, disponible en 12 langues dont le français. Selon l'éditeur : mesures de résultats, vos propres photos et exercices, partage au sein de l'équipe, bibliothèques spécialisées (pédiatrie, périnatalité, amputés, yoga…) et synchronisation avec le logiciel Jane.",
              "Sur sa page de prix, relevée le 9 décembre 2026 : formule Standard (1 à 15 praticiens) à 14,24 $ US par praticien et par mois, 10 % de remise en annuel ; au-delà de 15 praticiens, sur devis. Essai de 14 jours avec carte bancaire ; gratuit pour les étudiants, pas de formule gratuite pour les kinés en exercice."
            ]
          },
          {
            "heading": "EasyPhysio, en bref",
            "paragraphs": [
              "EasyPhysio est une application de programmes d'exercices à domicile, faite en France :"
            ],
            "bullets": [
              "gratuit pour le kiné : sans abonnement, sans limite de patients ni de programmes ;",
              "exercices filmés, consignes en français et en anglais, et vos propres exercices avec leur vidéo ;",
              "séance guidée pas à pas sur le téléphone du patient, douleur notée à la fin ;",
              "suivi de l'assiduité et de la douleur, messagerie avec le patient ;",
              "données de santé hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."
            ]
          },
          {
            "heading": "Qui paie, avec chaque outil",
            "paragraphs": [
              "Avec SimpleSet, c'est le cabinet qui paie, par praticien.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission."
            ]
          },
          {
            "heading": "Ce que SimpleSet fait mieux",
            "paragraphs": [
              "SimpleSet propose des bibliothèques spécialisées que nous n'avons pas, des mesures de résultats intégrées, 12 langues et la synchronisation avec Jane, très utilisé au Canada. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, en français et en anglais seulement. Pour un cabinet canadien déjà sur Jane, SimpleSet est un choix cohérent."
            ]
          },
          {
            "heading": "Essayer EasyPhysio",
            "paragraphs": [
              "La [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Voir aussi [l'alternative gratuite à Physitrack](/guides/alternative-physitrack) et le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "SimpleSet : tarifs (page officielle, consultée le 09/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          }
        ]
      },
      "en": {
        "title": "A free SimpleSet alternative for physiotherapists",
        "description": "SimpleSet costs US$14.24 per clinician per month. EasyPhysio is free for the physio, with unlimited patients. The differences, honestly.",
        "sections": [
          {
            "heading": "SimpleSet in short",
            "paragraphs": [
              "SimpleSet is a Canadian home exercise program software, available in 12 languages. According to the vendor: outcome measures, your own photos and exercises, team sharing, specialty libraries (paediatric, perinatal, amputee, yoga…) and sync with Jane.",
              "On its pricing page, checked on 9 December 2026: Standard plan (1–15 clinicians) at US$14.24 per seat per month, 10% off when paid yearly; over 15 clinicians, custom quote. 14-day trial with a card; free for students, no free plan for practising clinicians."
            ]
          },
          {
            "heading": "EasyPhysio in short",
            "paragraphs": [
              "EasyPhysio is a home exercise program app built in France:"
            ],
            "bullets": [
              "free for the physio: no subscription, no limit on patients or programs;",
              "filmed exercises with instructions in English and French, plus your own exercises with their video;",
              "step-by-step guided sessions on the patient's phone, with pain rated at the end;",
              "adherence and pain tracking, and messaging with the patient;",
              "health data hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), in the EU under GDPR."
            ]
          },
          {
            "heading": "Who pays, with each tool",
            "paragraphs": [
              "With SimpleSet, the clinic pays per clinician.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the program price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission."
            ]
          },
          {
            "heading": "What SimpleSet does better",
            "paragraphs": [
              "SimpleSet has specialty libraries we don't have, built-in outcome measures, 12 languages and sync with Jane, widely used in Canada. EasyPhysio has a shorter library focused on filmed exercises, in English and French only. For a Canadian clinic already on Jane, SimpleSet makes sense."
            ]
          },
          {
            "heading": "Try EasyPhysio",
            "paragraphs": [
              "The [demo](/demo) works without signing up, with fictional patients. See also [the free Physitrack alternative](/guides/alternative-physitrack) and the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "SimpleSet: pricing (official page, checked 09/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          }
        ]
      }
    }
  },
  // Recherche « alternative à … » (SEO, 2026-12-09) : prix relevés sur la page officielle de l'éditeur.
  {
    "slug": "alternative-wibbi-physiotec",
    "audience": "kine",
    "published": "2026-12-09",
    "updated": "2026-12-09",
    "text": {
      "fr": {
        "title": "Alternative gratuite à Wibbi (ex-Physiotec) pour les kinés",
        "description": "Physiotec est devenu Wibbi, dont les prix sont sur devis. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        "sections": [
          {
            "heading": "Wibbi (ex-Physiotec), en bref",
            "paragraphs": [
              "Physiotec, logiciel d'exercices connu de nombreux kinés francophones, s'appelle désormais Wibbi : l'adresse physiotec.ca renvoie vers wibbi.com. Selon l'éditeur : plus de 20 000 vidéos d'exercices dans plus de 18 spécialités, plus de 300 modèles de programmes, l'application patient Wibbi Vive (iOS et Android) et plus de 70 intégrations avec des logiciels de cabinet. Interface en français, en anglais et en allemand.",
              "Sur sa page de prix, relevée le 9 décembre 2026, aucun montant n'est affiché : les formules (Wibbi Professional notamment) sont sur devis, avec des options payantes (application à vos couleurs, sécurité renforcée…). Essai gratuit de 30 jours."
            ]
          },
          {
            "heading": "EasyPhysio, en bref",
            "paragraphs": [
              "EasyPhysio est une application de programmes d'exercices à domicile, faite en France :"
            ],
            "bullets": [
              "gratuit pour le kiné : sans abonnement, sans limite de patients ni de programmes ;",
              "exercices filmés, consignes en français et en anglais, et vos propres exercices avec leur vidéo ;",
              "séance guidée pas à pas sur le téléphone du patient, douleur notée à la fin ;",
              "suivi de l'assiduité et de la douleur, messagerie avec le patient ;",
              "données de santé hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."
            ]
          },
          {
            "heading": "Qui paie, avec chaque outil",
            "paragraphs": [
              "Avec Wibbi, c'est le kiné ou le cabinet qui paie, selon un devis.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission."
            ]
          },
          {
            "heading": "Ce que Wibbi fait mieux",
            "paragraphs": [
              "Wibbi a l'une des plus grandes bibliothèques du marché, de nombreux modèles, des questionnaires de résultats, une application à la marque du cabinet en option et beaucoup d'intégrations. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, et pas d'application en marque blanche. En revanche, son prix est affiché : gratuit pour le kiné."
            ]
          },
          {
            "heading": "Essayer EasyPhysio",
            "paragraphs": [
              "La [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Voir aussi [l'alternative gratuite à Physitrack](/guides/alternative-physitrack) et le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "Wibbi : tarifs (page officielle, consultée le 09/12/2026)",
            "url": "https://wibbi.com/pricing/"
          }
        ]
      },
      "en": {
        "title": "A free Wibbi (formerly Physiotec) alternative for physios",
        "description": "Physiotec is now Wibbi, with quote-only pricing. EasyPhysio is free for the physio, with unlimited patients. What's different.",
        "sections": [
          {
            "heading": "Wibbi (formerly Physiotec) in short",
            "paragraphs": [
              "Physiotec, a well-known exercise software, is now called Wibbi: physiotec.ca redirects to wibbi.com. According to the vendor: 20,000+ exercise videos across 18+ specialties, 300+ program templates, the Wibbi Vive patient app (iOS and Android) and 70+ integrations with practice software. Available in English, French and German.",
              "On its pricing page, checked on 9 December 2026, no amount is shown: plans (including Wibbi Professional) are quote-only, with paid add-ons (custom-branded app, enhanced security…). 30-day free trial."
            ]
          },
          {
            "heading": "EasyPhysio in short",
            "paragraphs": [
              "EasyPhysio is a home exercise program app built in France:"
            ],
            "bullets": [
              "free for the physio: no subscription, no limit on patients or programs;",
              "filmed exercises with instructions in English and French, plus your own exercises with their video;",
              "step-by-step guided sessions on the patient's phone, with pain rated at the end;",
              "adherence and pain tracking, and messaging with the patient;",
              "health data hosted in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds), in the EU under GDPR."
            ]
          },
          {
            "heading": "Who pays, with each tool",
            "paragraphs": [
              "With Wibbi, the physio or the clinic pays, on a quote.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the program price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission."
            ]
          },
          {
            "heading": "What Wibbi does better",
            "paragraphs": [
              "Wibbi has one of the largest libraries on the market, many templates, outcome questionnaires, an optional clinic-branded app and many integrations. EasyPhysio has a shorter library focused on filmed exercises, and no white-label app. On the other hand, its price is public: free for the physio."
            ]
          },
          {
            "heading": "Try EasyPhysio",
            "paragraphs": [
              "The [demo](/demo) works without signing up, with fictional patients. See also [the free Physitrack alternative](/guides/alternative-physitrack) and the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine)."
            ]
          }
        ],
        "sources": [
          {
            "label": "Wibbi: pricing (official page, checked 09/12/2026)",
            "url": "https://wibbi.com/pricing/"
          }
        ]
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
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Forfait FAMI kiné : indicateurs, montants et logiciels",
        description:
          "Le FAMI du kiné : 490 € si les 5 indicateurs obligatoires sont remplis, + 100 € (exercice coordonné), + 175 € et 350 € (télésanté). Et les logiciels ?",
        sections: [
          {
            heading: "Le FAMI, c'est quoi ?",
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
              "Un logiciel d'exercices gratuit pour le kiné, comme EasyPhysio, n'a pas besoin du FAMI pour être rentable : le kiné garde son aide pour le reste de l'équipement du cabinet. Voir le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine).",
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
          { label: "ameli.fr : guide méthodologique FAMI 2026 (PDF)", url: "https://www.ameli.fr/sites/default/files/Documents/Guide_Methodologique_FAMI_2026%20MK.pdf" },
        ],
      },
      en: {
        title: "FAMI allowance for French physios: indicators and amounts",
        description:
          "France's FAMI for physios: €490 if the 5 mandatory indicators are met, +€100 (coordinated care), +€175 and €350 (telehealth). And exercise software?",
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
              "Exercise software that is free for the physio, such as EasyPhysio, doesn't need FAMI to pay off: the physio keeps the allowance for the rest of the practice's equipment. See the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
            ],
          },
          {
            heading: "How to declare it",
            paragraphs: [
              "The declaration is made every year on amelipro, during the entry period set by Assurance Maladie. The methodological guide is linked below. This is general information: the ameli.fr page and your local fund remain the reference.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr: FAMI for physiotherapists (official page, checked 09/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet" },
          { label: "ameli.fr: FAMI 2026 methodological guide (PDF)", url: "https://www.ameli.fr/sites/default/files/Documents/Guide_Methodologique_FAMI_2026%20MK.pdf" },
        ],
      },
    },
  },
  {
    slug: "appli-kine-hebergement-hds",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Appli kiné et données de santé : l'hébergement HDS",
        description:
          "Une appli de suivi kiné doit héberger les données de santé chez un hébergeur certifié HDS. EasyPhysio les héberge en France chez Scalingo, certifié HDS.",
        sections: [
          {
            heading: "Pourquoi une appli kiné doit être hébergée HDS",
            paragraphs: [
              "En France, des données de santé confiées à un prestataire doivent être hébergées chez un hébergeur certifié HDS (Hébergeur de Données de Santé), selon l'article L.1111-8 du Code de la santé publique. Une appli de suivi des exercices en contient : douleur notée, séances faites, situation du patient, messages avec le kiné.",
            ],
          },
          {
            heading: "Où sont hébergées les données d'EasyPhysio ?",
            paragraphs: [
              "Les données de santé d'EasyPhysio sont hébergées en France chez Scalingo, hébergeur certifié HDS. L'application et sa base de données tournent sur une infrastructure ouverte avec l'option HDS.",
            ],
          },
          {
            heading: "Qui voit les données d'un patient ?",
            paragraphs: ["Les règles sont appliquées par la base de données elle-même, pas seulement par l'affichage :"],
            bullets: [
              "le patient voit ses propres données, et son kiné celles de ses patients, jamais celles d'un autre kiné ;",
              "le patient donne son accord explicite au traitement de ses données de santé avant d'utiliser l'application ;",
              "il peut exporter ses données ou supprimer son compte depuis l'application ;",
              "les données servent uniquement au suivi : jamais revendues ni utilisées à des fins publicitaires.",
            ],
          },
          {
            heading: "Et pour le kiné ?",
            paragraphs: [
              "EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients (voir le [comparatif des prix](/guides/comparatif-logiciel-exercices-kine)) : il compose des programmes à partir d'exercices filmés et suit l'assiduité et la douleur de ses patients. Cet article décrit le fonctionnement d'EasyPhysio ; ce n'est pas un conseil juridique.",
            ],
          },
        ],
      },
      en: {
        title: "Physio apps and health data: HDS hosting",
        description:
          "In France, a physio follow-up app must host health data with a certified HDS host. EasyPhysio hosts it in France with Scalingo, an HDS-certified host.",
        sections: [
          {
            heading: "Why a physio app must use HDS hosting",
            paragraphs: [
              "In France, health data entrusted to a provider must be hosted by a certified health-data host (HDS, Hébergeur de Données de Santé), under article L.1111-8 of the Public Health Code. An exercise follow-up app holds such data: pain scores, sessions done, the patient's situation, messages with the physio.",
            ],
          },
          {
            heading: "Where is EasyPhysio's data hosted?",
            paragraphs: [
              "EasyPhysio's health data is hosted in France with Scalingo, an HDS-certified host. The app and its database run on infrastructure set up with the HDS option.",
            ],
          },
          {
            heading: "Who sees a patient's data?",
            paragraphs: ["The rules are enforced by the database itself, not only by the screens:"],
            bullets: [
              "patients see their own data, and physios see their own patients' data, never another physio's;",
              "patients give explicit consent to the processing of their health data before using the app;",
              "they can export their data or delete their account from the app;",
              "the data is used only for follow-up: never sold or used for advertising.",
            ],
          },
          {
            heading: "And for the physio?",
            paragraphs: [
              "EasyPhysio is free for physiotherapists, with no subscription and no patient limit (see the [price comparison](/guides/comparatif-logiciel-exercices-kine)): they build programmes from filmed exercises and track their patients' adherence and pain. This article describes how EasyPhysio works; it is not legal advice.",
            ],
          },
        ],
      },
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
    updated: "2026-12-09",
    text: {
      fr: {
        // Titre revu le 2026-12-09 : 5e sur « remboursement seance kine » mais
        // aucun clic ; on promet la réponse chiffrée dès le titre.
        title: "Remboursement séance kiné : 60 %, mutuelle, tiers payant",
        description:
          "Une séance de kiné est remboursée à 60 % par l'Assurance Maladie (ex. 9,95 € sur 16,58 €), le reste par la mutuelle. Tiers payant, 100 %, franchise.",
        sections: [
          {
            heading: "Combien rembourse l'Assurance Maladie ?",
            paragraphs: [
              "Une séance de kinésithérapie est remboursée à 60 % par l'Assurance Maladie (régime général), sur la base du tarif conventionnel. Exemple donné par ameli.fr : pour une séance de rééducation après une entorse à 16,58 €, l'Assurance Maladie prend en charge 9,95 €.",
              "Les 40 % restants, le « ticket modérateur », peuvent être pris en charge par votre complémentaire santé (mutuelle), selon votre contrat.",
            ],
          },
          {
            heading: "Ce qui reste à votre charge",
            bullets: [
              "une franchise médicale de 1 € par acte paramédical, dans la limite de 4 € par jour et de 70 € par an ; la mutuelle ne peut pas la rembourser ;",
              "un éventuel dépassement d'honoraires, qui n'est pas pris en charge par l'Assurance Maladie (votre mutuelle peut le couvrir selon votre contrat).",
            ],
            paragraphs: [],
          },
          {
            heading: "Quand est-on remboursé à 100 % ?",
            paragraphs: [
              "Vous êtes dispensé du ticket modérateur, donc remboursé à 100 % dans la limite des tarifs conventionnels, notamment en cas d'affection de longue durée (ALD) ou si vous êtes enceinte. Vérifiez votre situation sur ameli.fr ou auprès de votre caisse.",
            ],
          },
          {
            heading: "Le tiers payant chez le kiné",
            paragraphs: [
              "Avec le tiers payant, l'Assurance Maladie paie directement le kiné : vous n'avancez pas sa part. Il s'applique d'office en cas d'accident du travail ou de maladie professionnelle, d'affection de longue durée (ALD) ou pendant l'assurance maternité. Dans les autres cas, le professionnel de santé peut vous le proposer sur la part obligatoire. Pensez à présenter votre carte Vitale.",
            ],
          },
          {
            heading: "Et le suivi des exercices entre les séances ?",
            paragraphs: [
              "Le suivi de vos exercices à la maison avec une application comme EasyPhysio n'est pas un acte remboursé : c'est un service « hors nomenclature », que vous choisissez de prendre ou non, et que vous pouvez arrêter à tout moment. Voir [faire ses exercices de kiné à la maison](/guides/exercices-kine-a-la-maison).",
              "Ces informations sont générales : les montants et les conditions peuvent évoluer. Votre caisse d'Assurance Maladie et votre mutuelle restent les références pour votre situation.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr : tableaux récapitulatifs des taux de remboursement (page du 30/09/2026, consultée le 06/12/2026)", url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement" },
          { label: "service-public.gouv.fr : tiers payant (vérifié le 30/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167" },
          { label: "service-public.gouv.fr : ticket modérateur, forfait, franchises (vérifié le 01/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165" },
        ],
      },
      en: {
        title: "Physio session reimbursement in France and tiers payant",
        description:
          "In France a physio session is reimbursed at 60% by health insurance, the rest by your top-up insurer per your contract. Tiers payant, 100%, deductible.",
        sections: [
          {
            heading: "How much does the health insurance reimburse?",
            paragraphs: [
              "In France, a physiotherapy session is reimbursed at 60% by the national health insurance (general scheme), based on the agreed rate. Example given by ameli.fr: for a €16.58 rehab session after a sprain, the health insurance pays €9.95.",
              "The remaining 40%, the \"ticket modérateur\", may be covered by your top-up health insurance (mutuelle), depending on your contract.",
            ],
          },
          {
            heading: "What you still pay",
            bullets: [
              "a €1 deductible per paramedical act, up to €4 a day and €70 a year; top-up insurance cannot reimburse it;",
              "any extra fee above the agreed rate, which the health insurance does not cover (your top-up insurance may, depending on your contract).",
            ],
            paragraphs: [],
          },
          {
            heading: "When are you covered at 100%?",
            paragraphs: [
              "You are exempt from the ticket modérateur, so covered at 100% within the agreed rates, in particular for a long-term condition (ALD) or if you are pregnant. Check your situation on ameli.fr or with your insurance fund.",
            ],
          },
          {
            heading: "Tiers payant at the physio",
            paragraphs: [
              "With tiers payant, the health insurance pays the physio directly: you don't advance its share. It applies automatically for a work accident or occupational disease, a long-term condition (ALD) or under maternity insurance. Otherwise, the health professional may offer it on the mandatory share. Remember to show your carte Vitale.",
            ],
          },
          {
            heading: "And follow-up of exercises between sessions?",
            paragraphs: [
              "Following your home exercises with an app such as EasyPhysio is not a reimbursed act: it is an out-of-schedule service that you choose to take or not, and can stop at any time. See [doing your physio exercises at home](/guides/exercices-kine-a-la-maison).",
              "This is general information: amounts and conditions may change. Your health insurance fund and your top-up insurer remain the references for your situation.",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr: reimbursement rate tables (page of 30/09/2026, checked 06/12/2026)", url: "https://www.ameli.fr/assure/remboursements/rembourse/tableau-recapitulatif-taux-remboursement" },
          { label: "service-public.gouv.fr: tiers payant (checked 30/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F167" },
          { label: "service-public.gouv.fr: ticket modérateur, flat fees, deductibles (checked 01/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F165" },
        ],
      },
    },
  },
  {
    slug: "exercices-kine-a-la-maison",
    audience: "patient",
    published: "2026-11-16",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Exercices de kiné à la maison : l'appli qui vous guide",
        description:
          "Pour faire vos exercices de kiné à la maison, EasyPhysio vous guide séance par séance sur votre téléphone, et votre kiné suit vos progrès et votre douleur.",
        sections: [
          {
            heading: "Pourquoi les exercices à la maison comptent",
            paragraphs: [
              "Votre kiné vous voit une ou deux fois par semaine. Le reste du temps, c'est vous qui faites avancer votre rééducation, avec les exercices qu'il vous a confiés. Les faire régulièrement et correctement aide à reprendre plus sereinement vos activités.",
            ],
          },
          {
            heading: "Ce que fait l'application",
            paragraphs: ["EasyPhysio reprend le programme préparé par votre kiné :"],
            bullets: [
              "chaque exercice est montré en vidéo ou en dessin animé, avec des consignes écrites ;",
              "la séance se déroule pas à pas, avec les répétitions et les temps de repos ;",
              "en fin de séance, vous notez votre douleur, et votre kiné la voit ;",
              "vous pouvez écrire à votre kiné depuis l'application ;",
              "un téléphone suffit : pas de caméra, pas de montre connectée.",
            ],
          },
          {
            heading: "Toujours avec votre kiné",
            paragraphs: [
              "EasyPhysio ne remplace pas votre kiné : c'est lui qui choisit vos exercices et les adapte. En cas de douleur vive ou inhabituelle, arrêtez l'exercice et parlez-en à votre kiné.",
              "L'application s'utilise sur invitation de votre kiné. Après {trial} jours offerts, le suivi coûte de {low} € à {high} € par mois pour l'accès à l'application selon l'engagement, plus le prix du programme fixé par votre kiné ({kine} € par défaut, parfois offert), versé à votre kiné les mois où il met à jour votre programme. Ce suivi n'est pas remboursé par l'Assurance Maladie (voir [ce qui est remboursé chez le kiné](/guides/remboursement-seance-kine)), et vous pouvez l'arrêter à tout moment.",
            ],
          },
        ],
      },
      en: {
        title: "Physio exercises at home: the app that guides you",
        description:
          "To do your physio exercises at home, EasyPhysio guides you session by session on your phone, and your physio follows your progress and your pain.",
        sections: [
          {
            heading: "Why home exercises matter",
            paragraphs: [
              "Your physio sees you once or twice a week. The rest of the time, you move your rehab forward with the exercises they gave you. Doing them regularly and correctly helps you get back to your activities with more confidence.",
            ],
          },
          {
            heading: "What the app does",
            paragraphs: ["EasyPhysio follows the programme your physio prepared:"],
            bullets: [
              "each exercise is shown on video or as an animation, with written instructions;",
              "the session runs step by step, with repetitions and rest times;",
              "at the end of the session you note your pain, and your physio sees it;",
              "you can message your physio from the app;",
              "a phone is enough: no camera, no smartwatch.",
            ],
          },
          {
            heading: "Always with your physio",
            paragraphs: [
              "EasyPhysio does not replace your physio: they choose your exercises and adapt them. If you feel sharp or unusual pain, stop the exercise and talk to your physio.",
              "The app is used on your physio's invitation. After a {trial}-day free trial, follow-up costs €{low} to €{high} a month for app access depending on commitment, plus the programme price your physio sets (€{kine} by default, sometimes free), paid to your physio in months when they update your programme. In France it is not reimbursed by the national health insurance (see [what is reimbursed at the physio](/guides/remboursement-seance-kine)), and you can stop at any time.",
            ],
          },
        ],
      },
    },
  },
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
