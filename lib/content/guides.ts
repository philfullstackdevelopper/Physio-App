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
    updated: "2026-12-09",
    text: {
      fr: {
        title: "Logiciel kiné gratuit : exercices à domicile sans abonnement",
        summary: "Oui : EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients. Le kiné compose des programmes à partir d'exercices filmés, le patient les suit sur son téléphone, et le kiné voit les séances faites et la douleur notée.",
        faq: [
          { q: "Existe-t-il un logiciel kiné vraiment gratuit ?", a: "Oui. EasyPhysio est gratuit pour le kiné : pas d'abonnement, pas de limite de patients ni de programmes. C'est le patient qui choisit de souscrire au suivi entre les séances." },
          { q: "Comment un logiciel peut-il être gratuit pour le kiné ?", a: "Le patient qui souscrit paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement) et, à son kiné, le prix du programme fixé par celui-ci, versé sans commission. Le kiné ne paie rien." },
          { q: "Faut-il installer quelque chose au cabinet ?", a: "Non. Le kiné utilise EasyPhysio depuis un navigateur ; le patient installe l'application sur son téléphone et la rejoint avec un lien ou un QR code. La [démo](/demo) s'essaie sans inscription." },
        ],
        description:
          "Logiciel et application d'exercices gratuits pour le kiné, sans abonnement ni limite de patients : exercices filmés, suivi de la douleur et des séances.",
        sections: [
          {
            heading: "Pourquoi un logiciel d'exercices ?",
            paragraphs: [
              "Une feuille d'exercices photocopiée se perd vite, et d'une séance à l'autre le kiné ne sait pas si le patient a travaillé, ni comment ça s'est passé.",
              "Une application d'exercices remplace la feuille par un programme sur le téléphone du patient : il voit chaque exercice, suit sa séance pas à pas et note ce qu'il a ressenti. Le kiné a tout sous les yeux avant le rendez-vous suivant.",
            ],
          },
          {
            heading: "Ce qu'il doit faire, concrètement",
            paragraphs: ["Le minimum à attendre :"],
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
              "La plupart des logiciels d'exercices facturent au kiné un abonnement mensuel, qu'il ait beaucoup de patients actifs ou très peu. EasyPhysio, lui, ne coûte rien au kiné. Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les tarifs affichés.",
              "C'est le patient qui choisit de souscrire au suivi entre les séances : il paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut, de 0 à 500 €), versé directement sur le compte du kiné, sans commission, les mois où celui-ci met à jour son programme. Le kiné peut donc être rémunéré pour le temps qu'il passe à suivre son patient à distance.",
            ],
          },
          {
            heading: "Comment démarrer",
            paragraphs: [
              "Créez votre compte praticien, composez un premier programme à partir des exercices filmés, puis invitez un patient avec un lien ou un QR code. Le patient installe l'application sur son téléphone et retrouve son programme. Pour voir l'outil avant de créer un compte, la [démo](/demo) s'essaie sans inscription, avec des patients fictifs. Vous suivez des sportifs ? Voir [le suivi du retour au sport pour les kinés du sport](/guides/kine-du-sport-suivi-retour-au-sport).",
            ],
          },
        ],
      },
      en: {
        title: "Free exercise software for physios: home programmes",
        summary: "Yes: EasyPhysio is free for physios, with no subscription and no patient limit. The physio builds programs from filmed exercises, the patient follows them on their phone, and the physio sees sessions done and pain rated.",
        faq: [
          { q: "Is there truly free physio exercise software?", a: "Yes. EasyPhysio is free for the physio: no subscription, no limit on patients or programs. The patient chooses whether to subscribe to follow-up between sessions." },
          { q: "How can software be free for the physio?", a: "A patient who subscribes pays for app access (€{low} to €{high} a month depending on commitment) and, to their physio, the program price the physio sets, paid with no commission. The physio pays nothing." },
          { q: "Do I need to install anything at the practice?", a: "No. The physio uses EasyPhysio in a web browser; the patient installs the app on their phone and joins with a link or QR code. The [demo](/demo) works without signing up." },
        ],
        description:
          "EasyPhysio is free exercise software for physiotherapists, with no subscription and no patient limit: filmed exercises, pain and adherence tracking.",
        sections: [
          {
            heading: "Why exercise software?",
            paragraphs: [
              "A photocopied exercise sheet gets lost, and from one session to the next you don't know whether the patient did the work or how it went.",
              "An exercise app puts the programme on the patient's phone instead: they see each exercise, follow the session step by step and record how it felt. You see all of it before the next appointment.",
            ],
          },
          {
            heading: "What it should actually do",
            paragraphs: ["The minimum to expect:"],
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
              "Most exercise software charges the physio a monthly subscription, however few active patients they have. EasyPhysio costs the physio nothing. The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) lists published prices.",
              "The patient chooses to subscribe to follow-up between sessions: they pay for app access (€{low} to €{high} a month depending on commitment) and, to their physio, the programme price the physio sets (€{kine} a month by default, from €0 to €500), paid straight into the physio's account with no commission, in months when the physio updates their programme. The physio can therefore be paid for the time spent following the patient remotely.",
            ],
          },
          {
            heading: "How to get started",
            paragraphs: [
              "Create your practitioner account, build a first programme from the filmed exercises, then invite a patient with a link or QR code. The patient installs the app and finds their programme. To see the tool before creating an account, the [demo](/demo) works without signing up, with fictional patients. Working with athletes? See [return-to-sport follow-up for sports physios](/guides/kine-du-sport-suivi-retour-au-sport).",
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
        title: "Programme d'exercices à domicile du kiné : 5 principes pour qu'il soit suivi",
        seoTitle: "Exercices à domicile du kiné : 5 principes pour les suivre",
        summary: "Un programme d'exercices à domicile est mieux suivi quand il est court, montré en vidéo ou en dessin, guidé séance par séance, et quand le patient sait que son kiné voit s'il l'a fait.",
        faq: [
          { q: "Pourquoi les patients ne font-ils pas leurs exercices à domicile ?", a: "Manque de temps, manque de motivation, mouvements oubliés. Une feuille ne règle aucun des trois." },
          { q: "Combien d'exercices mettre dans un programme à domicile ?", a: "Peu, et bien choisis : un programme court est plus facile à tenir qu'une longue liste. Le nombre exact reste la décision du kiné, selon son patient." },
          { q: "Comment le kiné peut-il savoir si le programme est suivi ?", a: "Avec une application de suivi, chaque séance faite est enregistrée avec la douleur notée. Voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)." },
        ],
        description:
          "Un programme d'exercices à domicile est mieux suivi s'il est court, montré en vidéo, guidé pas à pas, avec un retour simple au kiné. Les 5 principes.",
        sections: [
          {
            heading: "Le problème : ce qui se passe entre deux séances",
            paragraphs: [
              "Une partie des patients fait peu ses exercices à la maison : faute de temps, de motivation, ou parce qu'ils ont oublié les mouvements. Et le kiné ne l'apprend qu'en revoyant son patient.",
            ],
          },
          {
            heading: "Ce qui aide le patient à s'y tenir",
            paragraphs: ["Les cinq principes :"],
            bullets: [
              "un programme court, avec peu d'exercices bien choisis plutôt qu'une longue liste ;",
              "chaque exercice montré, en vidéo ou en dessin, avec la consigne sous les yeux au moment de le faire ;",
              "une séance guidée, exercice après exercice, avec les répétitions et les temps de repos ;",
              "un moyen simple de dire « c'était difficile » ou « ça m'a fait mal » ;",
              "le patient sait que son kiné voit ses séances (voir [savoir si le patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)).",
            ],
          },
          {
            heading: "Ce que le kiné voit dans EasyPhysio",
            paragraphs: [
              "Avec EasyPhysio, le kiné voit pour chaque patient les séances faites, leur régularité et la douleur notée en fin de séance. Il ajuste le programme à distance, pour ce patient uniquement, et le patient reçoit automatiquement un message. Les échanges restent dans l'application, et les données de santé sont hébergées en France chez un hébergeur certifié HDS.",
              "C'est le kiné qui choisit les exercices, les dose et décide quand passer à l'étape suivante. L'application ne remplace ni le bilan ni les séances au cabinet.",
            ],
          },
        ],
      },
      en: {
        title: "Home exercise programmes from your physio: 5 principles that make them stick",
        seoTitle: "Home exercise programmes: 5 principles that make them stick",
        summary: "A home exercise program is followed better when it is short, shown on video or animation, guided session by session, and when the patient knows their physio can see whether they did it.",
        faq: [
          { q: "Why don't patients do their home exercises?", a: "Lack of time, lack of motivation, forgotten movements. A paper sheet fixes none of these." },
          { q: "How many exercises should a home program have?", a: "Few, well chosen: a short program is easier to stick to than a long list. The exact number remains the physio's decision for each patient." },
          { q: "How can the physio know whether the program is followed?", a: "With a follow-up app, every completed session is recorded with the pain rated. See [how to know if your patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices)." },
        ],
        description:
          "A home exercise programme is followed better when it is short, shown on video, guided step by step, with simple feedback to the physio. The 5 principles.",
        sections: [
          {
            heading: "The problem: what happens between sessions",
            paragraphs: [
              "Some patients do little of their home programme: no time, no motivation, or they've forgotten the movements. And you only find out when you see them again.",
            ],
          },
          {
            heading: "What helps patients stick to it",
            paragraphs: ["The five principles:"],
            bullets: [
              "a short programme, with a few well-chosen exercises rather than a long list;",
              "each exercise shown, on video or as a drawing, with the instruction in view while doing it;",
              "a guided session, one exercise after another, with repetitions and rest times;",
              "a simple way to say \"that was hard\" or \"that hurt\";",
              "the patient knows their physio can see their sessions (see [knowing whether the patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices)).",
            ],
          },
          {
            heading: "What the physio sees in EasyPhysio",
            paragraphs: [
              "With EasyPhysio, the physio sees for each patient the sessions done, how regular they are and the pain noted at the end of each session. They adjust the programme remotely, for that patient only, and the patient automatically gets a message. Conversations stay in the app, and health data is hosted in France with a certified health-data host (HDS).",
              "The physio chooses the exercises, sets the dose and decides when to move to the next stage. The app replaces neither the assessment nor the clinic sessions.",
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
        summary: "Avec EasyPhysio, le kiné peut être rémunéré pour le suivi entre les séances : le patient qui souscrit lui verse le prix du programme qu'il fixe ({kine} € par mois par défaut), sans commission, les mois où le kiné met à jour son programme.",
        faq: [
          { q: "Le suivi à distance entre les séances est-il remboursé ?", a: "Non. Ce suivi n'entre pas dans les actes remboursés par l'Assurance Maladie ; le patient choisit d'y souscrire et peut l'arrêter à tout moment." },
          { q: "EasyPhysio prend-il une commission sur ce que touche le kiné ?", a: "Non. Les deux paiements sont séparés, avec deux factures : l'accès à l'application pour EasyPhysio, le programme pour le kiné, versé sur son compte Stripe sans commission." },
          { q: "Le kiné paie-t-il un abonnement ?", a: "Non. EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients." },
        ],
        description:
          "Avec EasyPhysio, le patient qui souscrit au suivi paie à son kiné le prix qu'il fixe ({kine} € par mois par défaut), sans commission. Le fonctionnement.",
        sections: [
          {
            heading: "Un temps de travail qui n'était pas payé",
            paragraphs: [
              "Préparer un programme, le relire, l'ajuster après un retour du patient, répondre à ses messages : ce suivi entre deux séances prend du temps, et aucun acte remboursé ne le rémunère.",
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
            heading: "Commission, facture, remboursement",
            paragraphs: [
              "EasyPhysio ne prend aucune commission sur la somme versée au kiné : les deux paiements sont séparés, avec deux factures distinctes. Le kiné reçoit une note d'honoraires à son nom, et le patient accepte ce suivi avant tout paiement. Ce suivi n'est pas remboursé par l'Assurance Maladie, et le patient peut l'arrêter à tout moment depuis l'application.",
              "Pour le kiné, l'outil reste gratuit : pas d'abonnement, pas de limite de patients (voir le [comparatif des prix](/guides/comparatif-logiciel-exercices-kine)). Cet article décrit le fonctionnement d'EasyPhysio ; ce n'est pas un conseil juridique ou fiscal.",
            ],
          },
        ],
      },
      en: {
        title: "Follow-up between sessions: getting paid as a physio",
        summary: "With EasyPhysio, the physio can be paid for follow-up between sessions: a subscribing patient pays them the program price they set (€{kine} a month by default), with no commission, in months when the physio updates the program.",
        faq: [
          { q: "Is remote follow-up between sessions reimbursed?", a: "No. In France, this follow-up isn't one of the acts reimbursed by health insurance; the patient chooses to subscribe and can stop at any time." },
          { q: "Does EasyPhysio take a commission on what the physio earns?", a: "No. The two payments are separate, with two invoices: app access for EasyPhysio, the program for the physio, paid into their Stripe account with no commission." },
          { q: "Does the physio pay a subscription?", a: "No. EasyPhysio is free for the physio, with no subscription and no patient limit." },
        ],
        description:
          "With EasyPhysio, a patient who subscribes pays their physio the price the physio sets (€{kine} a month by default), with no commission. How it works.",
        sections: [
          {
            heading: "Work that wasn't paid",
            paragraphs: [
              "Preparing a programme, reviewing it, adjusting it after the patient's feedback, answering messages: this follow-up between sessions takes time, and no reimbursed act pays for it.",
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
        summary: "Pour suivre un sportif entre les séances, le kiné du sport a besoin de voir les séances faites et la douleur ressentie. Avec EasyPhysio, il le voit sur son tableau de bord, ajuste le programme à distance, et la progression ralentit d'elle-même quand le patient signale de la douleur.",
        faq: [
          { q: "Comment suivre le retour au sport d'un patient à distance ?", a: "En lui donnant son programme sur son téléphone : chaque séance faite est enregistrée avec la douleur notée sur 10, et le kiné voit qui est en retard ou a mal avant le rendez-vous suivant." },
          { q: "L'application fait-elle progresser le patient toute seule ?", a: "Non. Le programme avance par étapes définies par le kiné ; une douleur signalée ralentit la progression, elle ne l'accélère jamais. C'est le kiné qui décide." },
          { q: "Peut-on adapter les exercices au matériel du sportif ?", a: "Oui. Le patient déclare son matériel (élastique, haltères…) et le kiné en tient compte pour choisir les exercices de sa séance." },
        ],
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
            heading: "Ce que voit le kiné",
            paragraphs: [
              "Le kiné voit, pour chaque patient, les séances terminées, leur régularité et la douleur notée sur 10 à la fin de chaque séance. Son tableau de bord fait ressortir les patients en retard et ceux qui signalent une douleur élevée, pour qu'il puisse réagir avant le rendez-vous suivant. Le détail : [savoir si votre patient fait ses exercices à la maison](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "Un programme par étapes",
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
            heading: "Côté kiné",
            paragraphs: [
              "EasyPhysio est un [logiciel d'exercices gratuit pour le kiné](/guides/logiciel-exercices-kine-gratuit), sans abonnement ni limite de patients. Le kiné fixe le prix de son suivi entre les séances ({kine} € par mois par défaut, de 0 à 500 €), payé directement par le patient qui souscrit, sans commission. Les données de santé sont hébergées en France chez un hébergeur certifié HDS.",
            ],
          },
        ],
      },
      en: {
        title: "Sports physio: following return to sport remotely",
        summary: "To follow an athlete between sessions, a sports physio needs to see sessions done and pain felt. With EasyPhysio, they see it on their dashboard, adjust the program remotely, and progression slows by itself when the patient reports pain.",
        faq: [
          { q: "How do you follow a patient's return to sport remotely?", a: "Give them their program on their phone: each completed session is recorded with pain rated out of 10, and the physio sees who is behind or in pain before the next appointment." },
          { q: "Does the app progress the patient on its own?", a: "No. The program moves through stages set by the physio; reported pain slows progression, it never speeds it up. The physio decides." },
          { q: "Can exercises be matched to the athlete's equipment?", a: "Yes. The patient declares their equipment (band, dumbbells…) and the physio takes it into account when choosing exercises." },
        ],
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
            heading: "What the physio sees",
            paragraphs: [
              "For each patient, the physio sees the sessions completed, how regular they are and the pain noted out of 10 at the end of each session. The dashboard highlights patients who are behind and those reporting high pain, so the physio can react before the next appointment. More detail: [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices).",
            ],
          },
          {
            heading: "A programme in stages",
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
            heading: "For the physio",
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
        summary: "Pour savoir si un patient fait ses exercices à la maison, il faut qu'il les suive sur une application : chaque séance terminée est enregistrée avec la douleur notée sur 10, et le kiné voit sa régularité sans avoir à demander.",
        faq: [
          { q: "Comment savoir si mon patient fait ses exercices ?", a: "Avec une feuille, on ne le sait que par ce qu'il dit. Avec une appli de suivi, chaque séance faite est enregistrée, avec la douleur notée, et apparaît sur le tableau de bord du kiné." },
          { q: "Faut-il une montre connectée ou une caméra ?", a: "Non. Un téléphone suffit : le patient suit sa séance guidée et indique sa douleur à la fin." },
          { q: "Est-ce que cela améliore l'observance ?", a: "Nous n'avançons pas de chiffre. Le patient sait que son kiné voit ses séances, et la séance guidée lui rappelle les répétitions et les temps de repos. Voir les [5 principes d'un programme à domicile](/guides/programme-exercices-domicile-patient)." },
        ],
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
              "Quand le patient suit sa séance sur son téléphone, chaque séance terminée est enregistrée, avec la douleur notée sur 10 à la fin. Le kiné le voit sans rien demander :",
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
              "Un patient qui sait que son kiné verra ses séances a une raison de plus de les faire. La séance guidée aide aussi (voir les [5 principes d'un programme d'exercices à domicile](/guides/programme-exercices-domicile-patient)) : chaque exercice est montré en vidéo ou en dessin, avec les répétitions et les temps de repos, et un téléphone suffit, sans caméra ni montre connectée.",
              "EasyPhysio ne coûte rien au kiné, quel que soit son nombre de patients (voir [le logiciel d'exercices gratuit](/guides/logiciel-exercices-kine-gratuit)). Le kiné choisit les exercices et ajuste le programme ; l'application ne remplace ni le bilan ni les séances au cabinet.",
            ],
          },
        ],
      },
      en: {
        title: "How to know if your patient does their home exercises",
        summary: "To know whether a patient does their home exercises, they need to follow them in an app: every completed session is recorded with pain rated out of 10, and the physio sees their regularity without asking.",
        faq: [
          { q: "How can I know if my patient does their exercises?", a: "With a sheet, only from what they say. With a follow-up app, each session done is recorded with the pain rated and shows on the physio's dashboard." },
          { q: "Is a smartwatch or camera needed?", a: "No. A phone is enough: the patient follows the guided session and rates their pain at the end." },
          { q: "Does it improve adherence?", a: "We don't claim a figure. The patient knows their physio sees their sessions, and the guided session reminds them of the reps and rest times. See the [5 principles of a home program](/guides/programme-exercices-domicile-patient)." },
        ],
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
              "When the patient follows their session on their phone, each completed session is recorded, with the pain noted out of 10 at the end. The physio sees it without asking:",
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
              "A patient who knows their physio will see their sessions has one more reason to do them. The guided session helps too (see the [5 principles of a home exercise programme](/guides/programme-exercices-domicile-patient)): each exercise is shown on video or as a drawing, with repetitions and rest times, and a phone is enough, with no camera or smartwatch.",
              "EasyPhysio costs the physio nothing, however many patients they have (see [free exercise software for physios](/guides/logiciel-exercices-kine-gratuit)). The physio chooses the exercises and adjusts the programme; the app replaces neither the assessment nor the sessions in the clinic.",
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
        summary: "Le plus efficace pour envoyer des exercices en vidéo à un patient est de les lui donner dans un programme sur son téléphone, avec les répétitions et les temps de repos, plutôt qu'une vidéo par message qui se perd et ne renvoie aucune information.",
        faq: [
          { q: "Puis-je envoyer une vidéo d'exercice par WhatsApp ou SMS ?", a: "C'est possible, mais la vidéo se perd dans la conversation, ne donne ni répétitions ni ordre, et une messagerie grand public n'est pas un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds) pour des données de santé." },
          { q: "Puis-je utiliser mes propres vidéos ?", a: "Oui. Avec EasyPhysio, le kiné peut ajouter ses propres exercices avec leur vidéo (MP4 ou MOV), en plus des exercices filmés de la bibliothèque." },
          { q: "Et si le patient préfère le papier ?", a: "Le programme peut être imprimé ou enregistré en PDF. Voir [la fiche d'exercices à imprimer](/guides/fiche-exercices-kine-imprimer-pdf)." },
        ],
        description:
          "Envoyer des exercices en vidéo à un patient : un programme dans une appli vaut mieux qu'une vidéo par message. Il la retrouve, vous voyez ce qu'il fait.",
        sections: [
          {
            heading: "Vidéo par message ou programme dans une appli ?",
            paragraphs: [
              "Une vidéo filmée au cabinet et envoyée par SMS ou par une messagerie se perd vite dans la conversation, ne dit ni combien de répétitions faire ni dans quel ordre, et ne vous renvoie aucune information.",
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
            heading: "Après l'envoi : suivre et ajuster",
            paragraphs: [
              "Vous voyez qui a fait ses séances et qui a eu mal, et vous ajustez le programme à distance (voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)). Le kiné n'a rien à payer pour l'utiliser (voir [le logiciel d'exercices gratuit](/guides/logiciel-exercices-kine-gratuit)), et la [démo](/demo) montre l'application avec des patients fictifs. Pour un patient qui préfère le papier, voir [la fiche d'exercices à imprimer en PDF](/guides/fiche-exercices-kine-imprimer-pdf).",
            ],
          },
        ],
      },
      en: {
        title: "Sending exercise videos to your patients",
        summary: "The most effective way to send exercise videos to a patient is in a program on their phone, with reps and rest times, rather than a video by message that gets lost and sends nothing back.",
        faq: [
          { q: "Can I send an exercise video by WhatsApp or text?", a: "You can, but it gets lost in the conversation, gives no reps or order, and a consumer messaging app is not a [certified health-data host](/guides/appli-kine-hebergement-hds)." },
          { q: "Can I use my own videos?", a: "Yes. With EasyPhysio, the physio can add their own exercises with their video (MP4 or MOV), on top of the filmed library." },
          { q: "What if the patient prefers paper?", a: "The program can be printed or saved as PDF. See [printable exercise sheets](/guides/fiche-exercices-kine-imprimer-pdf)." },
        ],
        description:
          "To send exercise videos to a patient, a programme in an app beats a video sent by message: the patient finds it again, and you see what they do.",
        sections: [
          {
            heading: "Video by message or programme in an app?",
            paragraphs: [
              "A video filmed in the clinic and sent by text or a messaging app soon gets lost in the conversation, says neither how many repetitions to do nor in what order, and tells you nothing back.",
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
            heading: "What you see afterwards",
            paragraphs: [
              "You see who did their sessions and who had pain, and you adjust the programme remotely (see [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices)). The physio pays nothing to use it (see [free exercise software](/guides/logiciel-exercices-kine-gratuit)), and the [demo](/demo) shows the app with fictional patients. For a patient who prefers paper, see [printable exercise sheets as PDF](/guides/fiche-exercices-kine-imprimer-pdf).",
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
        summary: "Une fiche d'exercices imprimée ou en PDF est simple, mais elle ne montre pas bien le mouvement et ne dit rien au kiné. Avec EasyPhysio, le patient suit sa séance sur son téléphone, et le kiné peut quand même imprimer la séance de la semaine pour celui qui préfère le papier.",
        faq: [
          { q: "Comment faire une fiche d'exercices pour un patient ?", a: "Le kiné compose le programme dans EasyPhysio à partir d'exercices filmés ou animés, puis l'imprime ou l'enregistre en PDF : chaque exercice avec son dessin, sa dose et ses étapes." },
          { q: "Quelle est la limite d'une fiche papier ?", a: "Un dessin figé montre mal le mouvement, et la fiche ne renvoie rien : le kiné ne sait pas si les séances ont été faites ni si le patient a eu mal." },
          { q: "Le patient doit-il avoir un smartphone ?", a: "Pour la séance guidée et le suivi, oui. Sinon, la version imprimée reste possible." },
        ],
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
            paragraphs: ["Avec EasyPhysio, le même programme sert aux deux :"],
            bullets: [
              "le kiné compose le programme à partir d'exercices filmés ou animés ;",
              "le patient suit sa séance pas à pas sur son téléphone, avec les répétitions et les temps de repos, puis note sa douleur ;",
              "pour le patient qui préfère le papier, le kiné imprime la séance de la semaine ou l'enregistre en PDF : chaque exercice avec son dessin, sa dose et ses étapes ;",
              "le patient est invité par e-mail ou en scannant le QR code du kiné.",
            ],
          },
          {
            heading: "Le retour au kiné",
            paragraphs: [
              "Le kiné voit les séances faites et la douleur notée, et peut ajuster le programme à distance (voir [savoir si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)). Côté kiné, EasyPhysio est [gratuit](/guides/logiciel-exercices-kine-gratuit) ; la [démo](/demo) montre la version sur téléphone, avec des patients fictifs.",
            ],
          },
        ],
      },
      en: {
        title: "Printable physio exercise sheets: paper, PDF or app",
        summary: "A printed or PDF exercise sheet is simple, but it shows movement poorly and tells the physio nothing. With EasyPhysio, the patient follows their session on their phone, and the physio can still print the week's session for those who prefer paper.",
        faq: [
          { q: "How do I make an exercise sheet for a patient?", a: "Build the program in EasyPhysio from filmed or animated exercises, then print it or save it as PDF: each exercise with its drawing, dose and steps." },
          { q: "What's the limit of a paper sheet?", a: "A still drawing shows movement poorly, and the sheet sends nothing back: the physio doesn't know whether sessions were done or whether the patient had pain." },
          { q: "Does the patient need a smartphone?", a: "For the guided session and tracking, yes. Otherwise, the printed version is still available." },
        ],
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
            paragraphs: ["With EasyPhysio, the same programme does both:"],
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
              "The physio sees sessions done and pain noted, and can adjust the programme remotely (see [how to know if your patient does their home exercises](/guides/savoir-si-patient-fait-ses-exercices)). For the physio, EasyPhysio is [free](/guides/logiciel-exercices-kine-gratuit); the [demo](/demo) shows the phone version with fictional patients.",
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
    updated: "2026-12-15",
    text: {
      fr: {
        title: "Meilleur logiciel d'exercices kiné ? Les prix de 8 logiciels en 2026",
        seoTitle: "Meilleur logiciel d'exercices kiné : 8 prix en 2026",
        summary: "La plupart des logiciels d'exercices pour kiné se paient par abonnement mensuel du kiné. EasyPhysio est gratuit pour le kiné : c'est le patient qui choisit de souscrire au suivi. Le tableau ci-dessous compare les prix affichés par chaque éditeur.",
        faq: [
          { q: "Ce comparatif est-il neutre ?", a: "Il est publié par EasyPhysio, qui figure dans le tableau : nous le disons clairement. Pour rester vérifiable, chaque prix vient de la page officielle de l'éditeur, avec la date de lecture, et nous ne classons pas les logiciels entre eux." },
          { q: "Quel est le meilleur logiciel d'exercices pour kiné ?", a: "Nous ne trancherons pas : EasyPhysio figure dans le tableau. Comparez qui paie et combien, où sont hébergées les données, et si vous voyez ce que fait le patient entre les séances." },
          { q: "Quelle différence avec un logiciel de cabinet comme Vega ?", a: "Le logiciel de cabinet sert à facturer et télétransmettre ; le logiciel d'exercices sert à envoyer le programme à domicile et suivre le patient. Les deux se complètent." },
          { q: "Le FAMI rembourse-t-il un logiciel d'exercices ?", a: "Pas directement : c'est une aide forfaitaire versée si le kiné remplit des indicateurs. Voir [le forfait FAMI](/guides/forfait-fami-kine)." },
        ],
        description:
          "Meilleur logiciel d'exercices pour kiné en 2026 ? Prix de 8 logiciels (Andrew, Axomove, Weasyo, KineHub, Physitrack…) relevés sur leurs sites, sources datées. Qui paie, et combien.",
        seoDescription: "Prix 2026 de 8 logiciels d'exercices pour kiné (Andrew, Axomove, Weasyo, Physitrack…), relevés sur leurs sites avec sources datées. Qui paie, et combien.",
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
              "KineHub : une formule gratuite sans limite de durée (Hub Free) ; Hub Essentiel, avec la prescription d'exercices, à 19 € par mois (199 € par an), présenté comme remboursé par le FAMI ; gratuit pour le patient ; 14 jours d'essai (prix relevés le 15/12/2026).",
              "Physiom : 24,90 € par mois, soit 298,80 € par an ; patients illimités ; application patient comprise ; 15 jours d'essai sans carte bancaire.",
              "Physitrack : 23,99 $ HT par praticien et par mois (moins de 20 praticiens), 10 % de moins en paiement annuel ; un prix en euros existe pour la zone euro mais n'est pas affiché ; 2 semaines d'essai ; application patient gratuite (prix relevés le 15/12/2026).",
              "Weasyo : gratuit pour les professionnels de santé selon sa page pro ; abonnements Premium proposés aux patients (prix non affiché sur la page lue).",
              "EasyPhysio : 0 € pour le kiné, sans abonnement, patients illimités. Le patient qui souscrit paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et le prix du programme fixé par son kiné ({kine} € par mois par défaut), versé au kiné sans commission.",
            ],
          },
          {
            heading: "Et les logiciels de gestion de cabinet (Vega, Topaze, Doctolib…) ?",
            paragraphs: [
              "Ce comparatif porte sur les logiciels d'exercices et de suivi du patient. Les logiciels de gestion de cabinet, comme Vega, Topaze, Kinépratik ou Doctolib Kiné, font un autre travail : facturation SESAM-Vitale, agenda, dossier du patient. Un logiciel d'exercices les complète, il ne les remplace pas. Leurs prix : [logiciels de facturation kiné, prix 2026](/guides/logiciel-facturation-kine-prix).",
              "EasyPhysio ne fait pas la facturation SESAM-Vitale : il gère le programme d'exercices à domicile, le suivi de l'assiduité et de la douleur entre les séances, et la note d'honoraires du suivi « hors nomenclature » que le patient paie au kiné.",
            ],
          },
          {
            heading: "Les critères qui comptent",
            paragraphs: ["À demander à chaque éditeur :"],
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
              "Cette page est publiée par EasyPhysio. Les prix des autres logiciels peuvent changer : vérifiez-les sur le site de chaque éditeur, dont les liens figurent ci-dessous. Vous utilisez un autre logiciel ? Voir les alternatives gratuites à [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (ex-Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset) et [Rehab My Patient](/guides/alternative-rehab-my-patient). Pour voir EasyPhysio avant de créer un compte, ouvrez la [démo](/demo).",
            ],
          },
        ],
        sources: [
          { label: "Andrew : tarifs (page officielle, consultée le 26/11/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "Axomove : offre kinésithérapeute (page officielle, consultée le 26/11/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Hexfit : tarifs (page officielle, consultée le 26/11/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
          { label: "KineHub : tarifs (page officielle, consultée le 15/12/2026)", url: "https://www.kinehub.fr/pricing" },
          { label: "Physiom : tarifs (page officielle, consultée le 25/11/2026)", url: "https://physiom.tech/#tarifs" },
          { label: "Physitrack : tarifs (page officielle, consultée le 15/12/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
          { label: "Physitrack : sécurité et hébergement (page officielle, mise à jour en février 2026, consultée le 15/12/2026)", url: "https://www.physitrack.com/security" },
          { label: "Weasyo : espace professionnel (page officielle, consultée le 26/11/2026)", url: "https://weasyo.com/pro/" },
        ],
      },
      en: {
        title: "Best HEP software for physios? Prices of 8 apps in 2026",
        summary: "Most exercise software for physios is paid by the physio through a monthly subscription. EasyPhysio is free for the physio: the patient chooses to subscribe to follow-up. The table below compares the prices each vendor shows.",
        faq: [
          { q: "Is this comparison neutral?", a: "It is published by EasyPhysio, which appears in the table: we say so plainly. To keep it checkable, every price comes from the vendor's official page, with the date it was read, and we do not rank the apps against each other." },
          { q: "What is the best exercise software for physios?", a: "We won't pick one: EasyPhysio is in the table. Compare who pays and how much, where data is hosted, and whether you see what the patient does between sessions." },
          { q: "How is it different from practice-management software?", a: "Practice software handles billing and claims; exercise software sends the home program and tracks the patient. They complement each other." },
          { q: "Does France's FAMI allowance pay for exercise software?", a: "Not directly: it's a flat allowance paid when the physio meets indicators. See [the FAMI allowance](/guides/forfait-fami-kine)." },
        ],
        description:
          "Best home exercise program software for physios in 2026? Prices of 8 apps (Andrew, Axomove, Weasyo, KineHub, Physitrack…) taken from their own sites, with dated sources. Who pays, and how much.",
        seoDescription: "2026 prices of 8 exercise apps for physios (Andrew, Axomove, Weasyo, Physitrack…), from their own sites with dated sources. Who pays, and how much.",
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
              "KineHub: a free plan with no time limit (Hub Free); Hub Essentiel, which includes exercise prescription, at €19 a month (€199 a year), presented as reimbursed by FAMI; free for the patient; 14-day trial (prices checked 15/12/2026).",
              "Physiom: €24.90 a month, i.e. €298.80 a year; unlimited patients; patient app included; 15-day trial with no card.",
              "Physitrack: $23.99 per practitioner per month excluding tax (under 20 practitioners), 10% less when paid yearly; a euro price exists for the eurozone but is not displayed; 2-week trial; free patient app (prices checked 15/12/2026).",
              "Weasyo: free for health professionals according to its pro page; Premium subscriptions offered to patients (price not shown on the page read).",
              "EasyPhysio: €0 for the physio, no subscription, unlimited patients. A patient who subscribes pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and the programme price their physio sets (€{kine} a month by default), paid to the physio with no commission.",
            ],
          },
          {
            heading: "What about practice-management software (Vega, Topaze, Doctolib…)?",
            paragraphs: [
              "This comparison covers exercise and patient follow-up software. Practice-management software used by French physios, such as Vega, Topaze, Kinépratik or Doctolib Kiné, does a different job: SESAM-Vitale billing, scheduling, patient records. Exercise software complements it; it does not replace it. Their prices: [physio billing software, 2026 prices](/guides/logiciel-facturation-kine-prix).",
              "EasyPhysio does not do SESAM-Vitale billing: it handles the home exercise programme, adherence and pain follow-up between sessions, and the fee note for the out-of-schedule follow-up the patient pays to the physio.",
            ],
          },
          {
            heading: "What to compare",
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
              "This page is published by EasyPhysio. Other vendors' prices may change: check them on each vendor's website, linked below. Using another tool? See the free alternatives to [Physitrack](/guides/alternative-physitrack), [MedBridge](/guides/alternative-medbridge), [Wibbi (formerly Physiotec)](/guides/alternative-wibbi-physiotec), [SimpleSet](/guides/alternative-simpleset) and [Rehab My Patient](/guides/alternative-rehab-my-patient). To see EasyPhysio before creating an account, open the [demo](/demo).",
            ],
          },
        ],
        sources: [
          { label: "Andrew: pricing (official page, checked 26/11/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "Axomove: physiotherapist offer (official page, checked 26/11/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Hexfit: pricing (official page, checked 26/11/2026)", url: "https://hexfit.com/fr-fr/tarifs/" },
          { label: "KineHub: pricing (official page, checked 15/12/2026)", url: "https://www.kinehub.fr/pricing" },
          { label: "Physiom: pricing (official page, checked 25/11/2026)", url: "https://physiom.tech/#tarifs" },
          { label: "Physitrack: pricing (official page, checked 15/12/2026)", url: "https://www.physitrack.com/pricing" },
          { label: "Physitrack: security and hosting (official page, updated February 2026, checked 15/12/2026)", url: "https://www.physitrack.com/security" },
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
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Physitrack : prix 2026 et alternative gratuite pour les kinés",
        seoTitle: "Physitrack : prix 2026 et alternative gratuite pour kinés",
        summary: "EasyPhysio est une alternative gratuite à Physitrack pour le kiné : pas d'abonnement, pas de limite de patients, exercices filmés et suivi de la douleur, données hébergées en France (HDS).",
        faq: [
          { q: "Combien coûte Physitrack ?", a: "Selon sa page de prix relevée le 15/12/2026, 23,99 $ HT par praticien et par mois pour les programmes d'exercices, 10 % de moins en paiement annuel. La téléconsultation est une option à 11,99 $ par praticien et par mois. Les prix peuvent changer : vérifiez sur le site de l'éditeur." },
          { q: "Physitrack est-il gratuit ?", a: "Non : Physitrack propose un essai gratuit de 2 semaines, puis un abonnement par praticien. Seule l'application patient, PhysiApp, est gratuite." },
          { q: "Où Physitrack héberge-t-il les données des kinés français ?", a: "Selon sa page sécurité (mise à jour en février 2026), l'instance française est hébergée chez AWS à Francfort, en Allemagne. Elle cite les normes ISO 27001 et 27018 ; la certification HDS n'y est pas mentionnée." },
          { q: "Existe-t-il une alternative gratuite à Physitrack ?", a: "Oui : EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients." },
          { q: "Peut-on passer de Physitrack à EasyPhysio progressivement ?", a: "Oui : commencez avec vos nouveaux patients sur EasyPhysio et gardez Physitrack pour les patients en cours le temps de comparer." },
        ],
        description:
          "Physitrack coûte 23,99 $ par praticien et par mois. EasyPhysio est gratuit pour le kiné, en français, hébergé HDS en France. Ce qui change.",
        sections: [
          {
            heading: "Les raisons de chercher une alternative à Physitrack",
            paragraphs: [
              "Physitrack est l'un des logiciels de programmes d'exercices les plus connus des kinés : une très grande bibliothèque d'exercices, une application patient, la téléconsultation et des questionnaires de suivi. Son prix affiché est de 23,99 $ HT par praticien et par mois (moins de 20 praticiens), 10 % de moins en paiement annuel, avec 2 semaines d'essai gratuit (relevé le 15 décembre 2026). La téléconsultation est une option à 11,99 $ par praticien et par mois. Physitrack PLC a son siège à Londres ; selon sa page sécurité, l'instance française est hébergée chez AWS à Francfort (Allemagne), et la certification HDS n'y est pas mentionnée.",
              "Pour un kiné français, trois points peuvent peser : un abonnement dû chaque mois même avec peu de patients actifs, un outil pensé d'abord en anglais, et des données hébergées hors de France.",
            ],
          },
          {
            heading: "Physitrack et EasyPhysio, point par point",
            paragraphs: ["Là où Physitrack facture chaque praticien tous les mois, EasyPhysio ne coûte rien au kiné. Vous y voyez aussi [si votre patient fait ses exercices](/guides/savoir-si-patient-fait-ses-exercices)."],
            table: {
              columns: ["Critère", "Physitrack", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "23,99 $ HT par praticien et par mois", "0 €"],
                ["Ce que paie le patient", "Rien : l'application est gratuite", "L'accès à l'application et le programme de son kiné (détail plus bas)"],
                ["Essayer", "2 semaines", "[Démo](/demo) sans inscription, puis compte gratuit sans limite de durée"],
                ["Téléconsultation", "En option, 11,99 $ par praticien et par mois", "Non"],
                ["Données des patients français", "Chez AWS à Francfort ; certification HDS non mentionnée", "En France, [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)"],
              ],
            },
          },
          {
            heading: "Qui paie, avec chaque outil",
            paragraphs: [
              "Avec Physitrack, le praticien paie son abonnement et l'application patient est gratuite : à 23,99 $ HT par mois, cela fait 287,88 $ HT par an et par praticien.",
              "Avec EasyPhysio, le kiné ne paie rien. Le patient qui souscrit au suivi paie l'accès à l'application ({low} € à {high} € par mois selon l'engagement, après {trial} jours d'essai) et, à son kiné, le prix du programme fixé par celui-ci ({kine} € par mois par défaut), versé sur le compte du kiné sans commission. Le kiné peut donc être [rémunéré pour son suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "Ce que Physitrack fait mieux aujourd'hui",
            paragraphs: [
              "Physitrack existe depuis bien plus longtemps, sa bibliothèque d'exercices est beaucoup plus vaste, il est traduit dans de nombreuses langues et propose la téléconsultation vidéo. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, et ne fait pas de téléconsultation. Si vous avez besoin de ces fonctions, Physitrack reste un bon choix.",
            ],
          },
          {
            heading: "Passer de Physitrack à EasyPhysio",
            paragraphs: [
              "Rien à migrer d'un coup : créez votre compte, composez un premier programme pour un nouveau patient, et gardez votre outil actuel pour les patients en cours le temps de comparer. En attendant, la [démo](/demo) permet de tout tester avec des patients fictifs. Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les autres options (Andrew, Axomove, Hexfit, KineHub, Physiom, Weasyo).",
            ],
          },
        ],
        sources: [
          { label: "Physitrack : tarifs (page officielle, consultée le 15/12/2026)", url: "https://www.physitrack.com/fr/physitrack-pricing" },
          { label: "Physitrack : sécurité et hébergement (page officielle, mise à jour en février 2026, consultée le 15/12/2026)", url: "https://www.physitrack.com/security" },
        ],
      },
      en: {
        title: "Physitrack pricing 2026 and a free alternative for physiotherapists",
        seoTitle: "Physitrack pricing 2026 and a free alternative",
        summary: "EasyPhysio is a free Physitrack alternative for physios: no subscription, no patient limit, filmed exercises and pain tracking, data hosted in France (HDS).",
        faq: [
          { q: "How much does Physitrack cost?", a: "According to its pricing page checked on 15/12/2026, $23.99 per practitioner per month excluding tax for exercise programmes, 10% less when paid yearly. Telehealth is an add-on at $11.99 per practitioner per month. Prices may change: check the vendor's site." },
          { q: "Is Physitrack free?", a: "No: Physitrack offers a 2-week free trial, then a per-practitioner subscription. Only the patient app, PhysiApp, is free." },
          { q: "Is there a free alternative to Physitrack?", a: "Yes: EasyPhysio is free for the physio, with no subscription and no patient limit." },
          { q: "Can I switch from Physitrack gradually?", a: "Yes: start new patients on EasyPhysio and keep Physitrack for current patients while you compare." },
        ],
        description:
          "Physitrack costs $23.99 per practitioner per month. EasyPhysio is free for the physio, with unlimited patients and filmed exercises. What changes.",
        sections: [
          {
            heading: "Why physios look for a Physitrack alternative",
            paragraphs: [
              "Physitrack is one of the best-known home exercise programme tools for physiotherapists: a very large exercise library, a patient app, telehealth and outcome questionnaires. Its listed price is $23.99 per practitioner per month excluding tax (under 20 practitioners), 10% less when paid yearly, with a 2-week free trial (checked 15 December 2026). Telehealth is an add-on at $11.99 per practitioner per month. Physitrack PLC is headquartered in London; according to its security page, its French instance is hosted on AWS in Frankfurt, Germany.",
              "Three points can weigh against it: a monthly fee even with few active patients, a cost that grows with each practitioner, and no way to be paid for follow-up between sessions.",
            ],
          },
          {
            heading: "Physitrack and EasyPhysio, point by point",
            paragraphs: ["Where Physitrack bills each practitioner every month, EasyPhysio costs the physio nothing. You also see [whether your patient does their exercises](/guides/savoir-si-patient-fait-ses-exercices)."],
            table: {
              columns: ["Criterion", "Physitrack", "EasyPhysio"],
              rows: [
                ["Price for the physio", "$23.99 per practitioner per month, excluding tax", "€0"],
                ["What the patient pays", "Nothing: the app is free", "App access and their physio's programme (details below)"],
                ["Trying it", "2 weeks", "[Demo](/demo) with no sign-up, then a free account with no time limit"],
                ["Telehealth", "Add-on, $11.99 per practitioner per month", "No"],
                ["French patients' data", "On AWS in Frankfurt; HDS certification not mentioned", "In France, [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds)"],
              ],
            },
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With Physitrack, the practitioner pays the subscription and the patient app is free: at $23.99 a month excluding tax, that is $287.88 a year per practitioner.",
              "With EasyPhysio, the physio pays nothing. A patient who subscribes to follow-up pays for app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the programme price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission. The physio can therefore be [paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration).",
            ],
          },
          {
            heading: "What Physitrack does better today",
            paragraphs: [
              "Physitrack has been around much longer, its exercise library is far larger, it is translated into many languages and it offers video telehealth. EasyPhysio has a shorter library focused on filmed exercises, and no telehealth. If you need those features, Physitrack remains a good choice.",
            ],
          },
          {
            heading: "Switching from Physitrack to EasyPhysio",
            paragraphs: [
              "Nothing to migrate in one go: create your account, build a first programme for a new patient, and keep your current tool for ongoing patients while you compare. Meanwhile, the [demo](/demo) lets you test everything with fictional patients. The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) covers other options.",
            ],
          },
        ],
        sources: [
          { label: "Physitrack: pricing (official page, checked 15/12/2026)", url: "https://www.physitrack.com/pricing" },
          { label: "Physitrack: security and hosting (official page, updated February 2026, checked 15/12/2026)", url: "https://www.physitrack.com/security" },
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
    updated: "2026-12-20",
    text: {
      fr: {
        title: "Alternative gratuite à MedBridge pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à MedBridge : là où MedBridge coûte 329 $ par praticien et par an, EasyPhysio ne coûte rien au kiné, sans limite de patients ni de programmes.",
        faq: [
          { q: "Combien coûte MedBridge ?", a: "Selon sa page de prix pour les cabinets relevée le 09/12/2026, 329 $ par praticien et par an ; la formule Care Essentials inclut 100 programmes par praticien et par an, puis 1,50 $ par programme." },
          { q: "MedBridge a-t-il une formule gratuite ?", a: "Aucune formule gratuite n'est affichée sur sa page de prix. EasyPhysio, lui, est gratuit pour le kiné." },
          { q: "MedBridge est-il adapté à un kiné en France ?", a: "MedBridge est pensé pour les États-Unis (formation continue, facturation du suivi à distance RTM). EasyPhysio est fait en France, en français et en anglais, avec des données hébergées en France." },
        ],
        description:
          "MedBridge coûte 329 $ par praticien et par an, avec 100 programmes inclus. EasyPhysio est gratuit pour le kiné, sans limite de patients. Les différences.",
        sections: [
          {
            heading: "MedBridge, en bref",
            paragraphs: [
              "MedBridge est une plateforme américaine pour kinésithérapeutes : programmes d'exercices à domicile (plus de 8 000 exercices dans 20 spécialités selon l'éditeur), formation continue et suivi à distance des patients.",
              "Sur sa page de prix pour les cabinets (2 praticiens ou plus), relevée le 9 décembre 2026, chaque formule coûte 329 $ par praticien et par an. La formule Care Essentials inclut 100 programmes d'exercices par praticien et par an, mis en commun dans le cabinet, puis 1,50 $ par programme supplémentaire ; la formule Care Elite donne des programmes illimités. Aucune formule gratuite n'est affichée.",
            ],
          },
          {
            heading: "MedBridge et EasyPhysio, point par point",
            paragraphs: ["MedBridge vise d'abord les cabinets américains ; EasyPhysio est conçu en France, pour les kinés français. Les données de santé d'EasyPhysio sont hébergées en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)."],
            table: {
              columns: ["Critère", "MedBridge", "EasyPhysio"],
              rows: [
                ["Prix pour le kiné", "329 $ par praticien et par an", "0 €"],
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
              "Avec MedBridge, le cabinet paie par praticien : à 329 $ par an chacun, un cabinet de 3 kinés paie 987 $ par an. Avec la formule Care Essentials, les 300 programmes inclus sont mis en commun ; à 400 programmes dans l'année, les 100 de plus coûtent 150 $ (1,50 $ chacun), soit 1 137 $ au total.",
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
          { label: "MedBridge : prix pour les cabinets (page officielle, consultée le 09/12/2026)", url: "https://www.medbridge.com/pricing/business" },
        ],
      },
      en: {
        title: "A free MedBridge alternative for physical therapists",
        summary: "EasyPhysio is a free MedBridge alternative: where MedBridge costs $329 per seat per year, EasyPhysio costs the physio nothing, with no limit on patients or programs.",
        faq: [
          { q: "How much does MedBridge cost?", a: "According to its practice pricing page checked on 09/12/2026, $329 per seat per year; Care Essentials includes 100 HEP episodes per seat per year, then $1.50 each." },
          { q: "Does MedBridge have a free plan?", a: "No free plan is shown on its pricing page. EasyPhysio is free for the physio." },
          { q: "Is MedBridge suited to physios outside the US?", a: "MedBridge is built around the US (continuing education, billable RTM). EasyPhysio is made in France, in English and French, with data hosted in the EU." },
        ],
        description:
          "MedBridge costs $329 per seat per year, with 100 HEP episodes included. EasyPhysio is free for the physio, with unlimited patients. What's different.",
        sections: [
          {
            heading: "MedBridge in short",
            paragraphs: [
              "MedBridge is a US platform for physical therapists: home exercise programs (8,000+ exercises across 20 specialties, according to the vendor), continuing education and remote patient monitoring.",
              "On its pricing page for practices (2+ seats), checked on 9 December 2026, each plan costs $329 per seat per year. Care Essentials includes 100 HEP episodes per seat per year, pooled across the organisation, then $1.50 per extra episode; Care Elite includes unlimited HEP episodes. No free plan is shown.",
            ],
          },
          {
            heading: "MedBridge and EasyPhysio, point by point",
            paragraphs: ["MedBridge is built first for US practices; EasyPhysio is built in France, for French physios. EasyPhysio hosts health data in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds)."],
            table: {
              columns: ["Criterion", "MedBridge", "EasyPhysio"],
              rows: [
                ["Price for the physio", "$329 per seat per year", "€0"],
                ["Number of programs", "100 per seat per year, then $1.50 each (Care Essentials); unlimited with Care Elite", "No limit"],
                ["Exercises", "8,000+ according to the vendor", "Filmed exercises, shorter library"],
                ["Continuing education", "Yes", "No"],
                ["Billable remote monitoring in the US (RTM)", "Yes", "No"],
                ["Built first for", "US practices", "Physios in France"],
              ],
            },
          },
          {
            heading: "Who pays, with each tool",
            paragraphs: [
              "With MedBridge, the practice pays per seat: at $329 a year each, a 3-physio practice pays $987 a year. On Care Essentials the 300 included programs are pooled; at 400 programs in a year, the extra 100 cost $150 ($1.50 each), so $1,137 in total.",
              "With EasyPhysio, those three physios pay nothing and there is no program quota. The cost sits with the patients who choose follow-up: app access (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and, to their physio, the program price the physio sets (€{kine} a month by default), paid into the physio's own account with no commission.",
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
              "To compare side by side, open the [demo](/demo): no account needed, fictional patients, and you see what the patient gets on their phone. If you are also weighing Physitrack, see [Physitrack pricing and alternative](/guides/alternative-physitrack); other prices are in the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine).",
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
    "updated": "2026-12-20",
    "text": {
      "fr": {
        "title": "Alternative gratuite à Rehab My Patient pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à Rehab My Patient : Rehab My Patient coûte 11,42 £ par mois pour un praticien, EasyPhysio ne coûte rien au kiné et héberge les données en France.",
        faq: [
          { q: "Combien coûte Rehab My Patient ?", a: "Selon sa page de prix relevée le 09/12/2026 : 11,42 £ par mois ou 123,34 £ par an pour un praticien, à partir de 14,42 £ par mois pour un cabinet." },
          { q: "Rehab My Patient a-t-il une version gratuite ?", a: "Non, mais un essai de 14 jours sans carte. EasyPhysio est gratuit pour le kiné, sans limite de durée." },
          { q: "Où sont hébergées les données ?", a: "Rehab My Patient indique héberger ses données à Londres. EasyPhysio les héberge en France chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds)." },
        ],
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
        summary: "EasyPhysio is a free Rehab My Patient alternative: Rehab My Patient costs £11.42 a month for one practitioner, EasyPhysio costs the physio nothing and hosts data in France.",
        faq: [
          { q: "How much does Rehab My Patient cost?", a: "According to its pricing page checked on 09/12/2026: £11.42 a month or £123.34 a year for one practitioner, from £14.42 a month for a clinic." },
          { q: "Does Rehab My Patient have a free version?", a: "No, but a 14-day trial with no card. EasyPhysio is free for the physio, with no time limit." },
          { q: "Where is the data hosted?", a: "Rehab My Patient says it stores data in London. EasyPhysio stores it in France with a [certified health-data host](/guides/appli-kine-hebergement-hds)." },
        ],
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
    "updated": "2026-12-20",
    "text": {
      "fr": {
        "title": "Alternative gratuite à SimpleSet pour les kinés",
        summary: "EasyPhysio est une alternative gratuite à SimpleSet : SimpleSet coûte 14,24 $ US par praticien et par mois, EasyPhysio ne coûte rien au kiné, sans limite de patients.",
        faq: [
          { q: "Combien coûte SimpleSet ?", a: "Selon sa page de prix relevée le 09/12/2026 : 14,24 $ US par praticien et par mois (formule Standard, 1 à 15 praticiens), 10 % de remise en annuel." },
          { q: "SimpleSet est-il gratuit ?", a: "Seulement pour les étudiants. Pour les kinés en exercice, il y a un essai de 14 jours avec carte bancaire. EasyPhysio est gratuit pour le kiné." },
          { q: "SimpleSet est-il en français ?", a: "Oui, SimpleSet est disponible en 12 langues dont le français. EasyPhysio est en français et en anglais." },
        ],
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
              "SimpleSet propose des bibliothèques spécialisées que nous n'avons pas, des mesures de résultats intégrées, 12 langues et la synchronisation avec Jane, très utilisé au Canada. EasyPhysio a une bibliothèque plus courte, centrée sur des exercices filmés, en français et en anglais seulement. Pour un cabinet canadien déjà sur Jane, SimpleSet est un choix cohérent."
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
            "label": "SimpleSet : tarifs (page officielle, consultée le 09/12/2026)",
            "url": "https://www.simpleset.net/pricing"
          }
        ]
      },
      "en": {
        "title": "A free SimpleSet alternative for physiotherapists",
        summary: "EasyPhysio is a free SimpleSet alternative: SimpleSet costs US$14.24 per clinician per month, EasyPhysio costs the physio nothing, with no patient limit.",
        faq: [
          { q: "How much does SimpleSet cost?", a: "According to its pricing page checked on 09/12/2026: US$14.24 per seat per month (Standard, 1–15 clinicians), 10% off yearly." },
          { q: "Is SimpleSet free?", a: "Only for students. Practising clinicians get a 14-day trial with a card. EasyPhysio is free for the physio." },
          { q: "What languages does SimpleSet support?", a: "12 languages according to the vendor. EasyPhysio is in English and French." },
        ],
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
            "heading": "SimpleSet and EasyPhysio, point by point",
            "paragraphs": ["SimpleSet is paid per practitioner; with EasyPhysio, the physio pays nothing. EasyPhysio hosts health data in France with a [certified health-data host (HDS)](/guides/appli-kine-hebergement-hds)."],
            table: {
              columns: ["Criterion", "SimpleSet", "EasyPhysio"],
              rows: [
                ["Price for the physio", "US$14.24 per practitioner per month (1 to 15 practitioners)", "€0"],
                ["Above 15 practitioners", "On quote", "€0"],
                ["Trying it", "14 days, bank card required", "[Demo](/demo) with no sign-up, then a free account with no time limit"],
                ["Languages", "12, including French", "French and English"],
                ["Specialist libraries", "Paediatrics, perinatal, amputees, yoga…", "No"],
                ["Practice software link", "Jane", "No"],
              ],
            },
          },
          {
            "heading": "Who pays, with each tool",
            "paragraphs": [
              "With SimpleSet, cost grows with the team: at US$14.24 per clinician per month, a 4-clinician practice pays US$683.52 a year, or US$615.17 with the 10% yearly discount.",
              "With EasyPhysio, adding a physio to the practice costs nothing. The cost is carried by the patients who subscribe to follow-up: the app (€{low} to €{high} a month depending on commitment, after a {trial}-day trial) and the program their physio bills (€{kine} a month by default, price set by the physio), which goes to the physio in full."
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
              "To see the instructions the way your patients will read them, open the [demo](/demo): fictional patients, no account needed. Other options and their prices are in the [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine), including [Physitrack](/guides/alternative-physitrack)."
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
  // Guide de recherche fréquente (2026-12-09), faits officiels relevés le jour même (sources citées).
  {
    "slug": "kine-sans-ordonnance-acces-direct",
    "audience": "patient",
    "published": "2026-12-09",
    "updated": "2026-12-09",
    "text": {
      "fr": {
        "title": "Kiné sans ordonnance : l'accès direct en 2026",
        "description": "Depuis 2023, on peut consulter un kiné sans ordonnance dans certaines structures : jusqu'à 8 séances sans diagnostic médical. Où, combien, et le compte-rendu.",
        "summary": "Oui, on peut aller chez le kiné sans ordonnance dans certains cas : en établissement de santé, en maison ou centre de santé, en équipe de soins coordonnés, et dans les CPTS des départements de l'expérimentation. Sans diagnostic médical préalable, c'est 8 séances au plus, avec un compte-rendu au médecin traitant.",
        "faq": [
          {
            "q": "Peut-on aller chez le kiné sans ordonnance ?",
            "a": "Oui, en accès direct, quand le kiné exerce en établissement de santé ou médico-social, en maison ou centre de santé, en équipe de soins primaires ou spécialisés, ou dans une CPTS participant à l'expérimentation. Ailleurs, le kiné intervient sur prescription médicale."
          },
          {
            "q": "Combien de séances sans ordonnance ?",
            "a": "Sans diagnostic médical préalable, 8 séances au plus par patient, selon l'article L.4321-1 du Code de la santé publique."
          },
          {
            "q": "Le médecin traitant est-il prévenu ?",
            "a": "Oui : le kiné adresse un bilan initial et un compte-rendu des soins au médecin traitant et au patient, et les reporte dans le dossier médical partagé (DMP)."
          }
        ],
        "sections": [
          {
            "heading": "Ce que dit la loi",
            "paragraphs": [
              "Depuis la loi du 19 mai 2023 (dite loi Rist), un kinésithérapeute peut, dans certains lieux d'exercice, prendre en charge un patient sans prescription médicale. La règle figure à l'article L.4321-1 du Code de la santé publique."
            ]
          },
          {
            "heading": "Où l'accès direct est possible",
            "paragraphs": [
              "L'accès direct concerne les kinés qui exercent :"
            ],
            "bullets": [
              "dans un établissement de santé, ou un établissement social ou médico-social ;",
              "dans une maison de santé ou un centre de santé ;",
              "au sein d'une équipe de soins primaires ou spécialisés (exercice coordonné) ;",
              "dans une CPTS participant à l'expérimentation lancée en 2024 (décret du 27 juin 2024), dans 20 départements fixés par un arrêté du 6 juin 2025, dont le Nord, le Rhône, l'Isère, le Var, les Yvelines et La Réunion."
            ]
          },
          {
            "heading": "Combien de séances, et avec quel suivi",
            "paragraphs": [
              "Sans diagnostic médical préalable, le kiné peut réaliser au plus 8 séances par patient. Il établit un bilan initial et un compte-rendu des soins, qu'il adresse au médecin traitant et au patient et reporte dans le dossier médical partagé (DMP). Si votre situation le demande, il vous oriente vers un médecin.",
              "Selon l'avenant 7 à la convention des kinés, avec un diagnostic médical déjà posé, il n'y a pas de plafond de séances, dans le respect des recommandations de la HAS."
            ]
          },
          {
            "heading": "Et en dehors de ces cas ?",
            "paragraphs": [
              "En dehors de ces lieux d'exercice, la prise en charge se fait sur prescription médicale. Pour savoir ce qui est remboursé, voir [le remboursement d'une séance de kiné](/guides/remboursement-seance-kine). Entre les séances, votre kiné peut vous confier vos [exercices à faire à la maison](/guides/exercices-kine-a-la-maison).",
              "Ces informations sont générales et datées : la loi a encore été modifiée en 2026. Votre kiné, votre caisse ou ameli.fr restent les références."
            ]
          }
        ],
        "sources": [
          {
            "label": "Légifrance : article L.4321-1 du Code de la santé publique (consulté le 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          },
          {
            "label": "ameli.fr : avenants à la convention des kinés (consulté le 09/12/2026)",
            "url": "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants"
          },
          {
            "label": "Légifrance : décret n° 2024-618 du 27 juin 2024 (expérimentation en CPTS)",
            "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957"
          },
          {
            "label": "Légifrance : arrêté du 6 juin 2025 (départements de l'expérimentation)",
            "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427"
          }
        ]
      },
      "en": {
        "title": "Seeing a physio without a prescription in France (2026)",
        "description": "Since 2023, you can see a physio without a prescription in some settings in France: up to 8 sessions without a medical diagnosis. Where, how many, and the report.",
        "seoDescription": "Since 2023, some settings in France let you see a physio without a prescription: up to 8 sessions without a medical diagnosis. Where and how many.",
        "summary": "Yes, in France you can see a physio without a prescription in some cases: in a health facility, a health centre or multi-professional practice, a coordinated care team, and in CPTS networks of the pilot départements. Without a prior medical diagnosis, it's 8 sessions at most, with a report to your GP.",
        "faq": [
          {
            "q": "Can I see a physio without a prescription in France?",
            "a": "Yes, through direct access, when the physio works in a health or medico-social facility, a health centre or multi-professional practice, a primary or specialised care team, or a CPTS in the pilot. Elsewhere, the physio works on medical prescription."
          },
          {
            "q": "How many sessions without a prescription?",
            "a": "Without a prior medical diagnosis, 8 sessions at most per patient, under article L.4321-1 of the Public Health Code."
          },
          {
            "q": "Is my GP informed?",
            "a": "Yes: the physio sends an initial assessment and a care report to your GP and to you, and records them in your shared medical record (DMP)."
          }
        ],
        "sections": [
          {
            "heading": "What the law says",
            "paragraphs": [
              "Since the law of 19 May 2023 (the \"Rist law\"), a physiotherapist in France can, in some settings, treat a patient without a medical prescription. The rule is in article L.4321-1 of the Public Health Code."
            ]
          },
          {
            "heading": "Where direct access applies",
            "paragraphs": [
              "Direct access concerns physios who work:"
            ],
            "bullets": [
              "in a health facility, or a social or medico-social facility;",
              "in a multi-professional practice (maison de santé) or a health centre;",
              "within a primary or specialised care team (coordinated care);",
              "in a CPTS taking part in the pilot launched in 2024 (decree of 27 June 2024), in 20 départements set by an order of 6 June 2025, including Nord, Rhône, Isère, Var, Yvelines and La Réunion."
            ]
          },
          {
            "heading": "How many sessions, with what follow-up",
            "paragraphs": [
              "Without a prior medical diagnosis, the physio can give at most 8 sessions per patient. They write an initial assessment and a care report, sent to your GP and to you, and recorded in your shared medical record (DMP). If needed, they refer you to a doctor.",
              "According to amendment 7 of the physios' national agreement, when a medical diagnosis already exists there is no cap on sessions, within HAS guidelines."
            ]
          },
          {
            "heading": "And outside these settings?",
            "paragraphs": [
              "Outside these settings, care is on medical prescription. For what is reimbursed, see [physio session reimbursement](/guides/remboursement-seance-kine). Between sessions, your physio can give you [exercises to do at home](/guides/exercices-kine-a-la-maison).",
              "This is general, dated information: the law was amended again in 2026. Check with your physio, your CPAM or ameli.fr."
            ]
          }
        ],
        "sources": [
          {
            "label": "Légifrance: article L.4321-1, Public Health Code (checked 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054527102"
          },
          {
            "label": "ameli.fr: amendments to the physios' agreement (checked 09/12/2026)",
            "url": "https://www.ameli.fr/masseur-kinesitherapeute/textes-reference/convention/avenants"
          },
          {
            "label": "Légifrance: decree no. 2024-618 of 27 June 2024 (CPTS pilot)",
            "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049797957"
          },
          {
            "label": "Légifrance: order of 6 June 2025 (pilot départements)",
            "url": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051700427"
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
    "updated": "2026-12-09",
    "text": {
      "fr": {
        "title": "Acte hors nomenclature kiné : ce que dit la règle",
        "description": "Un acte hors nomenclature n'est pas remboursé et ne figure pas sur la feuille de soins. Information préalable, tact et mesure, note d'honoraires : les règles.",
        "summary": "Un kiné peut réaliser des actes hors nomenclature s'ils relèvent de sa compétence et sont fondés sur les données actuelles de la science. Ils ne sont pas remboursés, ne figurent pas sur la feuille de soins, et le patient doit en être informé avant ; les honoraires sont fixés avec tact et mesure.",
        "faq": [
          {
            "q": "Un kiné peut-il facturer un acte hors nomenclature ?",
            "a": "Oui, si l'acte relève de sa compétence et est fondé sur les données actuelles de la science. Il n'est pas remboursé par l'Assurance Maladie et ne figure pas sur la feuille de soins."
          },
          {
            "q": "Faut-il prévenir le patient ?",
            "a": "Oui : le kiné informe le patient, avant, qu'une prestation n'est pas remboursée. L'information doit être écrite dès que les dépassements atteignent 70 € (arrêté du 30 mai 2018)."
          },
          {
            "q": "Peut-on demander un forfait ou un acompte ?",
            "a": "Non : le code de déontologie (article R.4321-98) interdit le forfait pour un traitement et la demande d'acompte, et impose de fixer les honoraires avec tact et mesure."
          }
        ],
        "sections": [
          {
            "heading": "Ce qu'est un acte hors nomenclature",
            "paragraphs": [
              "Un acte hors nomenclature est un acte qui ne figure pas dans la nomenclature générale des actes professionnels (NGAP). Selon le guide de l'Assurance Maladie sur la NGAP des kinés, le kiné peut le réaliser s'il relève de sa compétence et s'il est fondé sur les données actuelles de la science. Il n'est pas remboursé par l'Assurance Maladie, et les honoraires non remboursables ne doivent pas figurer sur la feuille de soins."
            ]
          },
          {
            "heading": "Les règles sur les honoraires",
            "paragraphs": [
              "L'article R.4321-98 du Code de la santé publique (code de déontologie des kinés) prévoit notamment :"
            ],
            "bullets": [
              "des honoraires fixés avec tact et mesure ;",
              "l'obligation de répondre à toute demande d'information préalable sur les honoraires ;",
              "pas de refus de délivrer une note d'honoraires, pas de mode de paiement imposé ;",
              "l'interdiction du forfait pour un traitement et de l'acompte."
            ]
          },
          {
            "heading": "L'information préalable du patient",
            "paragraphs": [
              "L'arrêté du 30 mai 2018 (article 7) impose au kiné d'informer le patient, avant, qu'une prestation n'est pas remboursée par la Sécurité sociale. L'information doit être donnée par écrit lorsque les dépassements d'honoraires atteignent 70 €. Pour une prestation non remboursable, une note est due à partir de 25 €."
            ]
          },
          {
            "heading": "Le cas du suivi entre les séances",
            "paragraphs": [
              "Le suivi d'un programme d'exercices à distance n'est pas un acte de la nomenclature. Avec EasyPhysio, le patient accepte par écrit le prix du programme fixé par son kiné avant tout paiement, et le kiné reçoit une note d'honoraires à son nom, sans commission (voir [être rémunéré pour le suivi entre les séances](/guides/suivi-entre-seances-kine-remuneration)).",
              "Cet article résume des textes publics à une date donnée ; ce n'est pas un conseil juridique. En cas de doute, votre conseil départemental de l'Ordre reste l'interlocuteur."
            ]
          }
        ],
        "sources": [
          {
            "label": "ameli.fr : guide pratique de la NGAP en masso-kinésithérapie, V8 du 28/05/2026 (consulté le 09/12/2026)",
            "url": "https://www.ameli.fr/content/kine-guide-ngap"
          },
          {
            "label": "Ordre des masseurs-kinésithérapeutes : article R.4321-98 commenté (consulté le 09/12/2026)",
            "url": "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/"
          },
          {
            "label": "Légifrance : arrêté du 30 mai 2018, article 7 (consulté le 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037033183"
          }
        ]
      },
      "en": {
        "title": "Non-reimbursed physio services in France: the rules",
        "description": "In France, an act outside the physio fee schedule isn't reimbursed and isn't on the care form. Prior information, fair fees, receipts: the rules.",
        "summary": "In France, a physio may provide services outside the fee schedule (hors nomenclature) if they fall within their competence and rest on current scientific evidence. They aren't reimbursed, don't go on the care form, and the patient must be told beforehand; fees must be set with moderation.",
        "faq": [
          {
            "q": "Can a French physio bill a service outside the fee schedule?",
            "a": "Yes, if it falls within their competence and rests on current scientific evidence. It isn't reimbursed by health insurance and doesn't go on the care form."
          },
          {
            "q": "Must the patient be told?",
            "a": "Yes: the physio tells the patient beforehand that a service isn't reimbursed. It must be in writing once extra fees reach €70 (order of 30 May 2018)."
          },
          {
            "q": "Can a physio ask for a package price or deposit?",
            "a": "No: the code of ethics (article R.4321-98) forbids package prices for a treatment and deposits, and requires fees set with moderation."
          }
        ],
        "sections": [
          {
            "heading": "What \"hors nomenclature\" means",
            "paragraphs": [
              "A hors nomenclature act is one not listed in the French fee schedule (NGAP). According to the health insurance guide to the physio NGAP, the physio may provide it if it falls within their competence and rests on current scientific evidence. It isn't reimbursed by health insurance, and non-reimbursable fees must not appear on the care form."
            ]
          },
          {
            "heading": "Fee rules",
            "paragraphs": [
              "Article R.4321-98 of the Public Health Code (physios' code of ethics) provides in particular:"
            ],
            "bullets": [
              "fees set with moderation (tact et mesure);",
              "a duty to answer any request for prior information about fees;",
              "no refusal to issue a receipt, no imposed payment method;",
              "no package price for a treatment and no deposit."
            ]
          },
          {
            "heading": "Informing the patient beforehand",
            "paragraphs": [
              "The order of 30 May 2018 (article 7) requires the physio to tell the patient beforehand that a service isn't reimbursed by social security. It must be in writing once extra fees reach €70. For a non-reimbursable service, a receipt is due from €25."
            ]
          },
          {
            "heading": "Follow-up between sessions",
            "paragraphs": [
              "Remote follow-up of an exercise program isn't a scheduled act. With EasyPhysio, the patient accepts in writing the program price set by their physio before any payment, and the physio receives a fee note in their own name, with no commission (see [getting paid for follow-up between sessions](/guides/suivi-entre-seances-kine-remuneration)).",
              "This article summarises public texts at a given date; it isn't legal advice. If in doubt, ask your departmental council of the Order (conseil départemental de l'Ordre)."
            ]
          }
        ],
        "sources": [
          {
            "label": "ameli.fr: practical guide to the physio fee schedule (NGAP), V8 of 28/05/2026 (checked 09/12/2026)",
            "url": "https://www.ameli.fr/content/kine-guide-ngap"
          },
          {
            "label": "Order of physiotherapists: article R.4321-98 with commentary (checked 09/12/2026)",
            "url": "https://deontologie.ordremk.fr/devoirs-envers-les-patients/r-4321-98-fixation-des-honoraires-avec-tact-et-mesure/"
          },
          {
            "label": "Légifrance: order of 30 May 2018, article 7 (checked 09/12/2026)",
            "url": "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037033183"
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
    slug: "appli-kine-hebergement-hds",
    audience: "kine",
    published: "2026-11-25",
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Appli kiné et données de santé : l'hébergement HDS",
        summary: "En France, une appli kiné qui conserve des données de santé doit les héberger chez un hébergeur certifié HDS (article L.1111-8 du Code de la santé publique). EasyPhysio les héberge en France chez Scalingo, certifié HDS.",
        faq: [
          { q: "Une appli d'exercices kiné doit-elle être HDS ?", a: "Oui, dès qu'elle confie des données de santé à un prestataire (douleur notée, séances, messages) : c'est l'article L.1111-8 du Code de la santé publique." },
          { q: "Où sont hébergées les données d'EasyPhysio ?", a: "En France, chez Scalingo, hébergeur certifié HDS." },
          { q: "Un autre kiné peut-il voir mes patients ?", a: "Non. La base de données elle-même empêche un kiné de voir les patients d'un autre kiné ; le patient ne voit que ses propres données." },
        ],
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
              "Les données de santé d'EasyPhysio sont hébergées en France chez Scalingo, hébergeur certifié HDS. L'application et sa base de données tournent toutes deux dans l'offre HDS de Scalingo.",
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
            heading: "Côté kiné",
            paragraphs: [
              "EasyPhysio est gratuit pour le kiné, sans abonnement ni limite de patients (voir le [comparatif des prix](/guides/comparatif-logiciel-exercices-kine)) : il compose des programmes à partir d'exercices filmés et suit l'assiduité et la douleur de ses patients. Cet article décrit le fonctionnement d'EasyPhysio ; ce n'est pas un conseil juridique.",
            ],
          },
        ],
      },
      en: {
        title: "Physio apps and health data: HDS hosting",
        summary: "In France, a physio app that stores health data must host it with a certified health-data host (HDS, article L.1111-8 of the Public Health Code). EasyPhysio hosts it in France with Scalingo, HDS-certified.",
        faq: [
          { q: "Must a physio exercise app be HDS-hosted?", a: "In France, yes, as soon as health data (pain ratings, sessions, messages) is entrusted to a provider: article L.1111-8 of the Public Health Code." },
          { q: "Where is EasyPhysio's data hosted?", a: "In France, with Scalingo, an HDS-certified host." },
          { q: "Can another physio see my patients?", a: "No. The database itself prevents a physio from seeing another physio's patients; a patient only sees their own data." },
        ],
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
              "EasyPhysio's health data is hosted in France with Scalingo, an HDS-certified host. Both the app and its database run under Scalingo's HDS offer.",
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
            heading: "For the physio",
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
    updated: "2026-12-15",
    text: {
      fr: {
        // Titre revu le 2026-12-09 : 5e sur « remboursement seance kine » mais
        // aucun clic ; on promet la réponse chiffrée dès le titre.
        title: "Remboursement kiné (physiothérapie) : 60 %, mutuelle, tiers payant",
        seoTitle: "Remboursement kiné : 60 %, mutuelle, tiers payant",
        summary: "Une séance de kiné est remboursée à 60 % par l'Assurance Maladie sur la base du tarif conventionnel (ex. 10,74 € sur 17,90 € en 2026), moins 1 € de franchise ; le reste peut être pris en charge par la mutuelle. Le calculateur ci-dessous estime votre reste à charge.",
        faq: [
          { q: "Combien rembourse la Sécu pour une séance de kiné ?", a: "60 % du tarif conventionnel : par exemple 10,74 € pour une séance à 17,90 € (entorse de la cheville, NGAP en vigueur au 06/11/2026). Une franchise de 1 € par séance est retenue." },
          { q: "Quel est le prix d'une séance de kiné ?", a: "La plupart des séances valent entre 17,66 € et 17,97 € au tarif conventionnel en 2026. Le détail : [prix d'une séance de kiné en 2026](/guides/prix-seance-kine)." },
          { q: "La mutuelle rembourse-t-elle le reste ?", a: "Elle peut prendre en charge les 40 % restants (ticket modérateur), selon votre contrat. Elle ne rembourse pas la franchise médicale." },
          { q: "Peut-on ne rien avancer chez le kiné ?", a: "Avec le tiers payant, l'Assurance Maladie paie directement le kiné. Il s'applique d'office notamment en ALD, en accident du travail ou pendant l'assurance maternité." },
        ],
        description:
          "Une séance de kiné (kinésithérapie ou physiothérapie) est remboursée à 60 % par l'Assurance Maladie (ex. 10,74 € sur 17,90 €), le reste par la mutuelle. Tiers payant, 100 %, franchise.",
        seoDescription: "Une séance de kiné est remboursée à 60 % par l'Assurance Maladie (ex. 10,74 € sur 17,90 €), le reste par la mutuelle. Tiers payant, 100 %, franchise.",
        sections: [
          {
            heading: "Combien rembourse l'Assurance Maladie ?",
            paragraphs: [
              "Une séance de kinésithérapie est remboursée à 60 % par l'Assurance Maladie (régime général), sur la base du tarif conventionnel. Exemple, d'après la NGAP publiée par ameli.fr (en vigueur au 6 novembre 2026) : pour une séance de rééducation d'une entorse de la cheville à 17,90 €, l'Assurance Maladie prend en charge 10,74 €, moins 1 € de franchise. Voir aussi [le prix d'une séance de kiné en 2026](/guides/prix-seance-kine).",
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
              "Avec le tiers payant, l'Assurance Maladie paie directement le kiné : vous n'avancez pas sa part. Il s'applique d'office en cas d'accident du travail ou de maladie professionnelle, d'affection de longue durée (ALD) ou pendant l'assurance maternité. Dans les autres cas, le professionnel de santé peut vous le proposer sur la part obligatoire. Pensez à présenter votre carte Vitale. Détails : [kiné et tiers payant](/guides/kine-tiers-payant).",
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
        title: "Is physiotherapy reimbursed in France? 60%, mutuelle and tiers payant",
        seoTitle: "Is physiotherapy reimbursed in France? 60% and mutuelle",
        summary: "In France, a physio session is reimbursed at 60% by Assurance Maladie on the contracted rate (e.g. €10.74 of €17.90 in 2026), minus a €1 deductible; your top-up insurer may cover the rest. The calculator below estimates what you pay.",
        faq: [
          { q: "How much does French health insurance reimburse for a physio session?", a: "60% of the contracted rate: e.g. €10.74 for a €17.90 session (ankle sprain, NGAP in force on 06/11/2026). A €1 deductible per session is withheld." },
          { q: "How much is a physio session in France?", a: "Most sessions cost €17.66 to €17.97 at the agreed rate in 2026. Details: [cost of a physio session in 2026](/guides/prix-seance-kine)." },
          { q: "Does the mutuelle cover the rest?", a: "It may cover the remaining 40% (ticket modérateur), depending on your contract. It can't cover the medical deductible." },
          { q: "Can I avoid paying upfront?", a: "With tiers payant, health insurance pays the physio directly. It applies automatically for long-term conditions (ALD), work accidents or maternity insurance." },
        ],
        description:
          "In France a physio session is reimbursed at 60% by health insurance, the rest by your top-up insurer per your contract. Tiers payant, 100%, deductible.",
        sections: [
          {
            heading: "How much does the health insurance reimburse?",
            paragraphs: [
              "In France, a physiotherapy session is reimbursed at 60% by the national health insurance (general scheme), based on the agreed rate. Example, based on the NGAP published by ameli.fr (in force on 6 November 2026): for a €17.90 rehab session for an ankle sprain, the health insurance pays €10.74, minus the €1 deductible. See also [the cost of a physio session in 2026](/guides/prix-seance-kine).",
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
              "With tiers payant, the health insurance pays the physio directly: you don't advance its share. It applies automatically for a work accident or occupational disease, a long-term condition (ALD) or under maternity insurance. Otherwise, the health professional may offer it on the mandatory share. Remember to show your carte Vitale. Details: [physio and tiers payant](/guides/kine-tiers-payant).",
            ],
          },
          {
            heading: "And follow-up of exercises between sessions?",
            paragraphs: [
              "Following your home exercises with an app such as EasyPhysio is not a reimbursed act: it is an out-of-schedule service that you choose to take or not, and can stop at any time. See [doing your physio exercises at home](/guides/exercices-kine-a-la-maison).",
              "This is general information: amounts and conditions may change. For your own situation, ask your CPAM and your top-up insurer.",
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
    updated: "2026-11-25",
    text: {
      fr: {
        title: "Exercices de kiné à la maison : l'appli qui vous guide",
        summary: "Pour faire ses exercices de kiné à la maison, le plus simple est de suivre le programme préparé par son kiné sur son téléphone : chaque exercice est montré en vidéo, la séance est guidée pas à pas, et le kiné voit la douleur notée.",
        faq: [
          { q: "Comment bien faire ses exercices de kiné à la maison ?", a: "En suivant le programme donné par votre kiné, régulièrement, avec les consignes sous les yeux. En cas de douleur vive ou inhabituelle, arrêtez et parlez-en à votre kiné." },
          { q: "L'application remplace-t-elle le kiné ?", a: "Non. C'est votre kiné qui choisit vos exercices et les adapte ; l'application vous guide entre les séances." },
          { q: "Le suivi par application est-il remboursé ?", a: "Non, c'est un service hors nomenclature que vous choisissez et pouvez arrêter à tout moment. Voir [ce qui est remboursé chez le kiné](/guides/remboursement-seance-kine)." },
        ],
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
        summary: "The easiest way to do your physio exercises at home is to follow the program your physio prepared on your phone: each exercise is shown on video, the session is guided step by step, and your physio sees the pain you rate.",
        faq: [
          { q: "How do I do my physio exercises properly at home?", a: "Follow the program your physio gave you, regularly, with the instructions in front of you. If you feel sharp or unusual pain, stop and tell your physio." },
          { q: "Does the app replace my physio?", a: "No. Your physio chooses and adapts your exercises; the app guides you between sessions." },
          { q: "Is app follow-up reimbursed?", a: "In France, no: it's an optional service you can stop at any time. See [what's reimbursed at the physio](/guides/remboursement-seance-kine)." },
        ],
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
              "KineHub propose une formule gratuite sans limite de durée (Hub Free) ; Physitrack coûte 23,99 $ HT par praticien et par mois (voir [Physitrack : prix et alternative](/guides/alternative-physitrack)). Le [comparatif des prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) détaille les autres. Pour EasyPhysio, la [démo](/demo) tourne avec des patients fictifs.",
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
              "KineHub has a free plan with no time limit (Hub Free); Physitrack costs $23.99 per practitioner per month excluding tax (see [Physitrack pricing and alternative](/guides/alternative-physitrack)). The [exercise software price comparison](/guides/comparatif-logiciel-exercices-kine) covers the rest. For EasyPhysio, the [demo](/demo) runs with fictional patients.",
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
    updated: "2026-12-15",
    text: {
      fr: {
        title: "Logiciel de facturation kiné : prix 2026 (Vega, Topaze, Milo, Maiia…)",
        seoTitle: "Logiciel de facturation kiné : prix 2026",
        summary: "En décembre 2026, seuls deux logiciels de facturation pour kiné affichent un prix : Vega, à partir de 45 € par mois, et Topaze Air Kiné, à 35 € TTC par mois (64 € avec la facturation mobile). Milo Kiné, Maiia Kiné et Kiné+4000 sont sur devis. Une partie du coût est compensée par le forfait FAMI de l'Assurance Maladie.",
        faq: [
          { q: "Combien coûte le logiciel Vega pour un kiné ?", a: "Vega affiche « à partir de 45 € par mois » sur sa page kinésithérapeute, sans préciser HT ou TTC, sans engagement, avec un tarif dégressif à partir du 2e praticien ; le lecteur de cartes et l'agenda sont en plus (page consultée le 15/12/2026)." },
          { q: "Quel est le logiciel de facturation kiné le moins cher ?", a: "Parmi les prix publiés, Topaze Air Kiné à 35 € TTC par mois. Les autres éditeurs donnent leurs prix sur devis : comparez des devis écrits, matériel et maintenance compris." },
          { q: "Le FAMI rembourse-t-il le logiciel du kiné ?", a: "Le FAMI n'est pas un remboursement de facture : c'est un forfait annuel de 490 € (jusqu'à 1 115 € avec les options) versé si le cabinet remplit des indicateurs, dont un logiciel compatible DMP et à jour du cahier des charges SESAM-Vitale. Voir notre [guide du FAMI](/guides/forfait-fami-kine)." },
          { q: "EasyPhysio fait-il la facturation ?", a: "Non. EasyPhysio sert aux programmes d'exercices à domicile et au suivi des patients entre les séances ; il s'utilise à côté de votre logiciel de facturation, et il est gratuit pour le kiné." },
        ],
        description:
          "Prix 2026 des logiciels de facturation et télétransmission pour kiné : Vega dès 45 €/mois, Topaze 35 € TTC/mois, Milo, Maiia, Kiné+4000 sur devis. FAMI et critères de choix.",
        seoDescription: "Prix 2026 des logiciels de facturation kiné : Vega dès 45 €/mois, Topaze 35 € TTC/mois, Milo, Maiia, Kiné+4000 sur devis. FAMI et critères de choix.",
        sections: [
          {
            heading: "Les prix affichés par les éditeurs",
            paragraphs: ["Relevés le 15 décembre 2026 sur les sites des éditeurs :"],
            bullets: [
              "Vega (Epsilog, groupe CompuGroup Medical, Castries) : « à partir de 45 € par mois », HT ou TTC non précisé, sans engagement, dégressif à partir du 2e praticien ; lecteur de cartes et agenda en plus. Logiciel installé sur Windows, avec une tablette pour les visites à domicile ; ADRi, SCOR et DMP cités ;",
              "Topaze Air Kiné (Sofia Dev, Antibes) : 35 € TTC par mois, 64 € TTC avec l'option de facturation mobile ; en ligne sur Mac ou PC, avec une application iOS et Android. Offre jusqu'au 31 décembre 2026 pour les nouveaux clients : un an offert avec un engagement de 12 mois ;",
              "Milo Kiné (CBA Informatique Libérale) : trois formules sur devis, lecteur inclus ; agréé SESAM-Vitale addendum 8 ; Mac, PC et mobile. Offre jusqu'au 31 décembre 2026 : six mois offerts ;",
              "Maiia Kiné (Cegedim Santé) : en ligne, deux niveaux, prix sur demande de démonstration ; SCOR et DMP cités ;",
              "Kiné+4000 (Cegedim Santé) : logiciel installé, prix non publié.",
            ],
          },
          {
            heading: "Ce qu'il faut vérifier avant de signer",
            paragraphs: ["Au-delà du prix mensuel, demandez par écrit :"],
            bullets: [
              "le prix HT ou TTC, la durée d'engagement et le prix après une offre promotionnelle ;",
              "ce qui est compris : lecteur de cartes Vitale, maintenance, mises à jour, assistance, agenda en ligne ;",
              "la version du cahier des charges SESAM-Vitale (addendum 8 exigé pour le FAMI 2025), ADRi, SCOR et la compatibilité DMP (ADRi évite la plupart des rejets en tiers payant : voir [la gestion du tiers payant](/guides/gestion-tiers-payant-kine)) ;",
              "la facturation à domicile (lecteur mobile, application) si vous faites des visites ;",
              "l'hébergement des données de santé chez un hébergeur certifié HDS, et la récupération de vos données si vous changez de logiciel.",
            ],
          },
          {
            heading: "Le FAMI compense une partie du coût",
            paragraphs: [
              "Le forfait d'aide à la modernisation et à l'informatisation du cabinet (FAMI) verse 490 € par an au kiné qui remplit cinq indicateurs : logiciel compatible DMP, cahier des charges SESAM-Vitale à jour, utilisation de SCOR, au moins 70 % de feuilles de soins électroniques et une messagerie sécurisée de santé. Il a remplacé l'ancienne aide à la télétransmission. Détail et calculateur : [forfait FAMI kiné](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Facturation et suivi des patients : deux outils différents",
            paragraphs: [
              "Un logiciel de facturation gère les feuilles de soins, la télétransmission et l'agenda. Il ne suit pas ce que fait le patient entre les séances. C'est ce que fait EasyPhysio, gratuit pour le kiné : programmes d'exercices filmés sur le téléphone du patient, séances faites et douleur notée, messagerie. Les deux s'utilisent côte à côte. Voir le [comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine) et notre [calculateur de cotation kiné](/guides/cotation-kine-ngap-2026).",
            ],
          },
        ],
        sources: [
          { label: "Vega : logiciel kinésithérapeute (page officielle, consultée le 15/12/2026)", url: "https://www.vega-logiciel.fr/kinesitherapeute/" },
          { label: "Topaze : conditions des offres (page officielle, consultée le 15/12/2026)", url: "https://www.topaze.com/conditions-des-offres/" },
          { label: "Milo Kiné : offres (page officielle, consultée le 15/12/2026)", url: "https://www.milo-kine.fr/nos-offres/" },
          { label: "Cegedim Santé : Maiia Kiné (page officielle, consultée le 15/12/2026)", url: "https://www.cegedim-sante.com/solutions-sante-cegedim/solutions-web/maiia-kine/" },
          { label: "Ameli : forfait d'aide à la modernisation et à l'informatisation du cabinet (consultée le 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet" },
          { label: "GIE SESAM-Vitale : catalogue des produits homologués", url: "https://www.sesam-vitale.fr/web/sesam-vitale/catalogue-produits" },
        ],
      },
      en: {
        title: "Physio billing software in France: 2026 prices (Vega, Topaze, Milo, Maiia…)",
        seoTitle: "Physio billing software in France: 2026 prices",
        summary: "In December 2026, only two French physio billing programs publish a price: Vega, from €45 a month, and Topaze Air Kiné, €35 a month including VAT (€64 with mobile billing). Milo Kiné, Maiia Kiné and Kiné+4000 are priced on request. Part of the cost is offset by the health insurance's FAMI allowance.",
        faq: [
          { q: "How much does Vega cost for a physio?", a: "Vega states \"from €45 a month\" on its physiotherapist page, without saying whether VAT is included, with no commitment and a lower rate from the 2nd practitioner; the card reader and calendar cost extra (page checked 15/12/2026)." },
          { q: "What is the cheapest physio billing software in France?", a: "Among published prices, Topaze Air Kiné at €35 a month including VAT. Other vendors quote on request: compare written quotes, including hardware and maintenance." },
          { q: "Does the FAMI pay for the physio's software?", a: "The FAMI is not an invoice refund: it is a yearly allowance of €490 (up to €1,115 with options) paid if the practice meets indicators, including DMP-compatible software up to date with the SESAM-Vitale specifications. See our [FAMI guide](/guides/forfait-fami-kine)." },
          { q: "Does EasyPhysio handle billing?", a: "No. EasyPhysio is for home exercise programmes and patient follow-up between sessions; it is used alongside your billing software, and it is free for the physio." },
        ],
        description:
          "2026 prices of French physio billing and remote-transmission software: Vega from €45/month, Topaze €35/month, Milo, Maiia, Kiné+4000 on request. FAMI and how to choose.",
        seoDescription: "2026 prices of French physio billing software: Vega from €45/month, Topaze €35/month, Milo, Maiia, Kiné+4000 on request. FAMI and how to choose.",
        sections: [
          {
            heading: "Prices published by the vendors",
            paragraphs: ["Checked on 15 December 2026 on the vendors' websites:"],
            bullets: [
              "Vega (Epsilog, CompuGroup Medical group, Castries): \"from €45 a month\", VAT not stated, no commitment, lower rate from the 2nd practitioner; card reader and calendar extra. Installed on Windows, with a tablet for home visits; ADRi, SCOR and DMP mentioned;",
              "Topaze Air Kiné (Sofia Dev, Antibes): €35 a month including VAT, €64 with the mobile billing option; online on Mac or PC, with an iOS and Android app. Offer until 31 December 2026 for new customers: one year free with a 12-month commitment;",
              "Milo Kiné (CBA Informatique Libérale): three plans on request, card reader included; SESAM-Vitale addendum 8 approved; Mac, PC and mobile. Offer until 31 December 2026: six months free;",
              "Maiia Kiné (Cegedim Santé): online, two tiers, price on demo request; SCOR and DMP mentioned;",
              "Kiné+4000 (Cegedim Santé): installed software, price not published.",
            ],
          },
          {
            heading: "What to check before signing",
            paragraphs: ["Beyond the monthly price, ask in writing for:"],
            bullets: [
              "the price with or without VAT, the commitment period and the price after any promotional offer;",
              "what is included: Vitale card reader, maintenance, updates, support, online calendar;",
              "the SESAM-Vitale specification version (addendum 8 required for the 2025 FAMI), ADRi, SCOR and DMP compatibility (ADRi prevents most tiers payant rejections: see [managing tiers payant](/guides/gestion-tiers-payant-kine));",
              "home-visit billing (mobile reader, app) if you do home visits;",
              "health data hosting with a certified health-data host (HDS), and how to get your data back if you switch.",
            ],
          },
          {
            heading: "The FAMI offsets part of the cost",
            paragraphs: [
              "The practice modernisation and computerisation allowance (FAMI) pays €490 a year to a physio who meets five indicators: DMP-compatible software, up-to-date SESAM-Vitale specifications, use of SCOR, at least 70% electronic claims and a secure health messaging service. It replaced the former remote-transmission aid. Details and calculator: [FAMI for physios](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Billing and patient follow-up: two different tools",
            paragraphs: [
              "Billing software handles claims, remote transmission and the calendar. It does not follow what the patient does between sessions. That is what EasyPhysio does, free for the physio: filmed exercise programmes on the patient's phone, sessions done and pain rated, messaging. The two are used side by side. See the [exercise software comparison](/guides/comparatif-logiciel-exercices-kine) and our [physio billing code calculator](/guides/cotation-kine-ngap-2026).",
            ],
          },
        ],
        sources: [
          { label: "Vega: physiotherapist software (official page, checked 15/12/2026)", url: "https://www.vega-logiciel.fr/kinesitherapeute/" },
          { label: "Topaze: offer conditions (official page, checked 15/12/2026)", url: "https://www.topaze.com/conditions-des-offres/" },
          { label: "Milo Kiné: plans (official page, checked 15/12/2026)", url: "https://www.milo-kine.fr/nos-offres/" },
          { label: "Cegedim Santé: Maiia Kiné (official page, checked 15/12/2026)", url: "https://www.cegedim-sante.com/solutions-sante-cegedim/solutions-web/maiia-kine/" },
          { label: "Ameli: practice modernisation allowance (FAMI) (checked 15/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet" },
          { label: "GIE SESAM-Vitale: catalogue of approved products", url: "https://www.sesam-vitale.fr/web/sesam-vitale/catalogue-produits" },
        ],
      },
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
    updated: "2026-12-16",
    text: {
      fr: {
        title: "Gestion du tiers payant au cabinet de kiné : paiement, suivi, rejets",
        seoTitle: "Gestion tiers payant kiné : paiement, suivi, rejets",
        summary: "En tiers payant, l'Assurance Maladie doit payer une feuille de soins électronique dans les 7 jours ouvrés, sinon elle vous doit une pénalité. Avec une FSE sécurisée faite avec la carte Vitale, sans forçage, le paiement est garanti. Les rejets les plus fréquents viennent de droits mal transmis (ALD, maternité, C2S) : vérifiez-les avec ADRi avant de facturer.",
        faq: [
          { q: "Quel est le délai de paiement du tiers payant pour un kiné ?", a: "7 jours ouvrés au plus pour une feuille de soins électronique (décret n° 2016-1069 du 3 août 2016). Payée le 8e ou le 9e jour ouvré, chaque facture vous rapporte une pénalité de 1 € ; à partir du 10e, 10 % de la part de l'Assurance Maladie. Les pénalités sont versées le semestre suivant." },
          { q: "Quand le paiement en tiers payant est-il garanti ?", a: "Quand la FSE est sécurisée, faite avec la carte Vitale du patient et sans forçage. Vous êtes alors payé sur la base des droits inscrits dans la carte, qu'elle soit à jour ou non, et même si le patient n'a pas déclaré de médecin traitant." },
          { q: "Pourquoi mes factures de tiers payant sont-elles rejetées ?", a: "Le plus souvent pour une question de droits : exonération (ALD, maternité) non transmise ou plus valable, contrat C2S différent de celui de la caisse, régime incompatible avec un accident du travail, carte Vitale inconnue. ADRi, intégré au logiciel SESAM-Vitale, vérifie ces droits avant la facturation." },
          { q: "Un kiné doit-il faire le tiers payant ?", a: "Oui dans certains cas : accident du travail ou maladie professionnelle, complémentaire santé solidaire (C2S), AME, ALD, maternité, soins liés à un acte de terrorisme. Dans les autres cas, il peut le proposer, sur la part obligatoire au moins." },
        ],
        description:
          "Tiers payant chez le kiné, côté cabinet : délai de paiement de 7 jours ouvrés, garantie de paiement, retour NOEMIE, rejets les plus courants et feuille papier.",
        sections: [
          {
            heading: "Les cas où vous devez le faire",
            paragraphs: ["Selon ameli.fr, le kiné pratique le tiers payant pour :"],
            bullets: [
              "les accidents du travail et maladies professionnelles ;",
              "les bénéficiaires de la complémentaire santé solidaire (C2S) et de l'AME ;",
              "les soins en rapport avec une ALD, et l'assurance maternité (depuis le 1er janvier 2017) ;",
              "les soins liés à un acte de terrorisme.",
            ],
          },
          {
            heading: "Ailleurs, c'est votre choix",
            paragraphs: [
              "Pour les autres patients, le tiers payant est facultatif. Vous pouvez le proposer sur la part de l'Assurance Maladie seule, ou sur la part obligatoire et la part complémentaire, à condition d'avoir signé des conventions avec les complémentaires concernées. Le patient paie alors ce qui n'est pas pris en charge (voir [le remboursement d'une séance](/guides/remboursement-seance-kine)).",
              "Le refus du tiers payant obligatoire n'est aujourd'hui pas sanctionné, indique ameli.fr. Mais c'est un droit du patient, et un patient en ALD qui doit avancer ses séances risque de changer de cabinet.",
            ],
          },
          {
            heading: "Être payé : la garantie et le délai",
            paragraphs: [
              "La garantie de paiement joue quand la FSE est sécurisée, faite avec la carte Vitale du patient et sans forçage. Vous êtes payé sur la base de ce que contient la carte, même si elle n'est pas à jour. Les rejets liés au parcours de soins ont été supprimés : un patient sans médecin traitant déclaré ne vous fait pas perdre la séance. Si une FSE faite sans forçage est quand même rejetée, ameli.fr rappelle que la cause est ailleurs : appelez votre caisse au 36 08 (du lundi au vendredi, 8 h 30 – 17 h 30).",
              "Le délai est fixé par le code de la sécurité sociale (article L. 161-36-3) et le décret n° 2016-1069 du 3 août 2016 : 7 jours ouvrés au plus pour une FSE. Une facture payée le 8e ou le 9e jour ouvré vous donne droit à 1 € de pénalité ; à partir du 10e jour ouvré, à 10 % de la part de l'Assurance Maladie. Ces pénalités sont versées au semestre suivant.",
              "Exception : depuis le décret n° 2023-1423 du 29 décembre 2023, la caisse peut porter ce délai à 30 jours ouvrés, pour trois mois au plus, quand le professionnel fait l'objet d'une plainte pénale ou d'une sanction antérieure.",
            ],
          },
          {
            heading: "Suivre ses paiements : retour NOEMIE et amelipro",
            paragraphs: [
              "Après chaque envoi de lot, votre logiciel reçoit d'abord l'ARL (accusé de réception logique). Un ARL positif dit seulement que le lot est arrivé : la facture peut encore être rejetée au moment du paiement.",
              "Le retour NOEMIE, appelé « RSP » (rejet, signalement, paiement) dans beaucoup de logiciels, arrive dans les 48 heures. Il dit, facture par facture, ce qui est payé et ce qui est rejeté, avec le motif. Le motif « Traitement Caisse » signifie que la caisse étudie la facture : un second retour donnera le résultat.",
            ],
            bullets: [
              "sur le relevé bancaire, le virement s'appelle « Virement CPAM » suivi du nom de la caisse ; les 6 derniers chiffres de la référence sont la date comptable (AAMMJJ) ;",
              "la somme des lots d'un même retour NOEMIE égale le montant du virement ;",
              "quand une complémentaire passe par l'Assurance Maladie, le retour donne le total des deux parts, mais la banque affiche deux crédits à la même date ;",
              "le module « suivi des factures tiers payant » du logiciel SESAM-Vitale rapproche rejets, régularisations et virements ;",
              "sur amelipro, « Mes Paiements » donne les relevés mensuels en PDF sur 18 mois.",
            ],
          },
          {
            heading: "Les rejets les plus courants",
            paragraphs: [
              "La CPAM de la Gironde a publié pour les kinés un mémo des rejets de télétransmission les plus fréquents (mis à jour le 22/11/2019, d'où les anciens noms CMU-C et ACS, aujourd'hui C2S) :",
            ],
            bullets: [
              "0450 056 « ETM connue en BDO mais non transmise » : le patient a une exonération (ALD, maternité…) que la facture n'indique pas ; télétransmettez avec le code d'exonération ;",
              "0450 054 « ETM non trouvée en BDO » : le patient n'est pas ou plus pris en charge à 100 %, ou le code d'exonération est faux ;",
              "0480 054 « Fact TPC incom. type contrat » : le contrat de complémentaire santé solidaire transmis ne correspond pas à celui de la caisse ;",
              "0317 051 « Incompatibilité ASU-NAT régime » : le régime du patient et la nature d'assurance (par exemple un accident du travail) ne vont pas ensemble ;",
              "9080 036 « Carte Vitale inexistante » : le numéro de carte utilisé est inconnu.",
            ],
          },
          {
            heading: "Les éviter avant de facturer",
            paragraphs: [
              "Presque tous ces rejets viennent de droits mal connus au moment de la facture. Le mémo donne trois moyens de les vérifier : ADRi, le service intégré au logiciel SESAM-Vitale qui interroge les droits à jour du patient (ALD, maternité, C2S, AME) ; la consultation des droits sur amelipro ; l'attestation de droits du patient, qu'il peut aussi vous montrer sur l'application ameli de son téléphone. Avec ADRi, il n'y a plus de rejet lié aux droits du patient, précise ameli.fr.",
              "Demandez aussi au patient de mettre à jour sa carte Vitale après une reconnaissance d'ALD ou une déclaration de grossesse, et tenez votre logiciel à jour. ADRi et SCOR comptent d'ailleurs dans le [forfait FAMI](/guides/forfait-fami-kine) ; pour comparer les logiciels qui les proposent, voir [le prix des logiciels de facturation kiné](/guides/logiciel-facturation-kine-prix).",
            ],
          },
          {
            heading: "Sans carte Vitale : la feuille papier",
            paragraphs: [
              "Sans carte Vitale, le tiers payant reste possible en mode dégradé, avec une feuille de soins papier envoyée à la caisse du patient, qui vous paie directement. Pour être payé, cochez les deux cases « l'assuré n'a pas payé la part obligatoire » et « l'assuré n'a pas payé la part complémentaire ». Ajoutez « C2S » ou « AME » près de la signature pour ces patients, avec leur attestation. Pour un accident du travail, cochez aussi la case AT/MP et indiquez le numéro ou la date de l'accident.",
              "Le suivi des exercices à la maison (par exemple avec EasyPhysio, gratuit pour le kiné) est un service hors nomenclature : il ne passe ni par la FSE ni par le tiers payant (voir [l'acte hors nomenclature](/guides/acte-hors-nomenclature-kine)). Côté patient, ses questions sur le tiers payant sont dans [kiné et tiers payant](/guides/kine-tiers-payant).",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr, masseurs-kinésithérapeutes : tiers payant, mode d'emploi (publié le 09/04/2025, consulté le 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi" },
          { label: "ameli.fr, masseurs-kinésithérapeutes : tiers payant, réponses à vos questions (10/06/2025, consulté le 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-faq" },
          { label: "ameli.fr, masseurs-kinésithérapeutes : le retour NOEMIE (22/08/2025, consulté le 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/la-teletransmission-des-feuilles-de-soins/retour-noemie" },
          { label: "ameli.fr, masseurs-kinésithérapeutes : suivi des factures en tiers payant", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/suivi-factures-tiers-payant" },
          { label: "CPAM de la Gironde : rejets de télétransmission les plus courants, mémo kinés (PDF, MAJ 22/11/2019)", url: "https://www.ameli.fr/sites/default/files/memo_mk_rejets_ok_0.pdf" },
          { label: "Légifrance : décret n° 2016-1069 du 3 août 2016, garanties et délais de paiement du tiers payant", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032967626" },
          { label: "Légifrance : décret n° 2023-1423 du 29 décembre 2023, allongement dérogatoire des délais", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048737315" },
        ],
      },
      en: {
        title: "Managing tiers payant in a French physio practice: payment, tracking, rejections",
        seoTitle: "Tiers payant for French physios: payment and rejections",
        summary: "Under tiers payant, French health insurance must pay an electronic claim (FSE) within 7 working days, or it owes you a penalty. A secure FSE made with the patient's carte Vitale, without forcing, is guaranteed to be paid. Most rejections come from patient rights sent wrongly (ALD, maternity, C2S): check them with ADRi before billing.",
        faq: [
          { q: "How fast does French health insurance pay a physio under tiers payant?", a: "Within 7 working days for an electronic claim (decree no. 2016-1069 of 3 August 2016). Paid on the 8th or 9th working day, each claim earns you a €1 penalty; from the 10th, 10% of the health-insurance share. Penalties are paid the following half-year." },
          { q: "When is a tiers payant payment guaranteed?", a: "When the FSE is secure, made with the patient's carte Vitale and without forcing. You are then paid on the rights recorded in the card, up to date or not, even if the patient has no declared GP." },
          { q: "Why are my tiers payant claims rejected?", a: "Mostly because of patient rights: an exemption (ALD, maternity) not sent or no longer valid, a C2S contract that differs from the fund's, a scheme incompatible with a work accident, an unknown carte Vitale. ADRi, built into SESAM-Vitale software, checks these rights before billing." },
          { q: "Must a physio in France offer tiers payant?", a: "Yes in some cases: work accident or occupational disease, complémentaire santé solidaire (C2S), AME, ALD, maternity, care linked to a terrorist act. Otherwise it is optional, at least on the mandatory share." },
        ],
        description:
          "Tiers payant for French physios, practice side: 7-working-day payment deadline, payment guarantee, NOEMIE returns, most common rejections and paper claims.",
        sections: [
          {
            heading: "When you must apply it",
            paragraphs: ["According to ameli.fr, the physio applies tiers payant for:"],
            bullets: [
              "work accidents and occupational diseases;",
              "patients with the complémentaire santé solidaire (C2S) or AME;",
              "care related to a long-term condition (ALD), and maternity insurance (since 1 January 2017);",
              "care linked to a terrorist act.",
            ],
          },
          {
            heading: "Elsewhere, it's your choice",
            paragraphs: [
              "For other patients, tiers payant is optional. You can offer it on the health-insurance share only, or on both the mandatory and top-up shares, provided you have signed agreements with the top-up insurers concerned. The patient then pays what isn't covered (see [physio session reimbursement](/guides/remboursement-seance-kine)).",
              "Refusing mandatory tiers payant is currently not penalised, ameli.fr says. But it is the patient's right, and a patient with an ALD who has to pay upfront may well change practice.",
            ],
          },
          {
            heading: "Getting paid: the guarantee and the deadline",
            paragraphs: [
              "The payment guarantee applies when the FSE is secure, made with the patient's carte Vitale and without forcing. You are paid on what the card contains, even if it isn't up to date. Rejections linked to the care pathway were removed: a patient with no declared GP doesn't cost you the session. If an FSE made without forcing is still rejected, ameli.fr notes the cause lies elsewhere: call your fund on 36 08 (Monday to Friday, 8:30am–5:30pm).",
              "The deadline is set by the Social Security Code (article L. 161-36-3) and decree no. 2016-1069 of 3 August 2016: at most 7 working days for an FSE. A claim paid on the 8th or 9th working day entitles you to a €1 penalty; from the 10th working day, to 10% of the health-insurance share. These penalties are paid in the following half-year.",
              "Exception: since decree no. 2023-1423 of 29 December 2023, the fund may extend this deadline to 30 working days, for three months at most, when the professional is subject to a criminal complaint or a previous sanction.",
            ],
          },
          {
            heading: "Tracking payments: NOEMIE returns and amelipro",
            paragraphs: [
              "After each batch is sent, your software first receives the ARL (logical acknowledgement). A positive ARL only says the batch arrived: the claim can still be rejected at payment.",
              "The NOEMIE return, called « RSP » (rejection, notice, payment) in many programs, arrives within 48 hours. It says, claim by claim, what is paid and what is rejected, with the reason. The reason « Traitement Caisse » means the fund is reviewing the claim: a second return will give the outcome.",
            ],
            bullets: [
              "on your bank statement, the transfer reads « Virement CPAM » followed by the fund's name; the last 6 digits of the reference are the accounting date (YYMMDD);",
              "the sum of the batches in one NOEMIE return equals the transfer amount;",
              "when a top-up insurer goes through health insurance, the return shows the total of both shares, but the bank shows two credits on the same date;",
              "the « suivi des factures tiers payant » module of SESAM-Vitale software matches rejections, adjustments and transfers;",
              "on amelipro, « Mes Paiements » gives monthly statements as PDFs over 18 months.",
            ],
          },
          {
            heading: "The most common rejections",
            paragraphs: [
              "The Gironde health-insurance fund (CPAM) published for physios a memo of the most frequent transmission rejections (updated 22/11/2019, hence the old names CMU-C and ACS, now C2S):",
            ],
            bullets: [
              "0450 056 « ETM connue en BDO mais non transmise »: the patient has an exemption (ALD, maternity…) the claim doesn't show; send it with the exemption code;",
              "0450 054 « ETM non trouvée en BDO »: the patient is not, or no longer, covered at 100%, or the exemption code is wrong;",
              "0480 054 « Fact TPC incom. type contrat »: the C2S contract sent doesn't match the fund's;",
              "0317 051 « Incompatibilité ASU-NAT régime »: the patient's scheme and the insurance type (a work accident, for instance) don't match;",
              "9080 036 « Carte Vitale inexistante »: the card number used is unknown.",
            ],
          },
          {
            heading: "Avoiding them before billing",
            paragraphs: [
              "Nearly all these rejections come from rights not known at billing time. The memo gives three ways to check them: ADRi, the service built into SESAM-Vitale software that queries the patient's current rights (ALD, maternity, C2S, AME); checking rights on amelipro; the patient's rights certificate, which they can also show you in the ameli app on their phone. With ADRi, there are no more rejections linked to patient rights, ameli.fr says.",
              "Also ask the patient to update their carte Vitale after an ALD is recognised or a pregnancy declared, and keep your software up to date. ADRi and SCOR also count toward the [FAMI allowance](/guides/forfait-fami-kine); to compare programs that offer them, see [physio billing software prices](/guides/logiciel-facturation-kine-prix).",
            ],
          },
          {
            heading: "No carte Vitale: the paper claim",
            paragraphs: [
              "Without a carte Vitale, tiers payant is still possible in degraded mode, with a paper claim (feuille de soins) sent to the patient's fund, which pays you directly. To get paid, tick both boxes « l'assuré n'a pas payé la part obligatoire » and « l'assuré n'a pas payé la part complémentaire ». Write « C2S » or « AME » near the signature for those patients, with their certificate. For a work accident, also tick the AT/MP box and give the accident number or date.",
              "Home-exercise follow-up (for instance with EasyPhysio, free for the physio) is an off-schedule service (hors nomenclature): it goes through neither the FSE nor tiers payant (see [off-schedule services](/guides/acte-hors-nomenclature-kine)). For the patient's side of tiers payant, see [physio and tiers payant](/guides/kine-tiers-payant).",
            ],
          },
        ],
        sources: [
          { label: "ameli.fr, physiotherapists: tiers payant, how it works (published 09/04/2025, checked 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-mode-emploi" },
          { label: "ameli.fr, physiotherapists: tiers payant FAQ (10/06/2025, checked 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/tiers-payant-faq" },
          { label: "ameli.fr, physiotherapists: the NOEMIE return (22/08/2025, checked 16/12/2026)", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/la-teletransmission-des-feuilles-de-soins/retour-noemie" },
          { label: "ameli.fr, physiotherapists: tracking tiers payant claims", url: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/facturation-remuneration/pratique-tiers-payant/suivi-factures-tiers-payant" },
          { label: "CPAM Gironde: most common transmission rejections, physio memo (PDF, updated 22/11/2019)", url: "https://www.ameli.fr/sites/default/files/memo_mk_rejets_ok_0.pdf" },
          { label: "Légifrance: decree no. 2016-1069 of 3 August 2016, tiers payant payment guarantees and deadlines", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000032967626" },
          { label: "Légifrance: decree no. 2023-1423 of 29 December 2023, exceptional deadline extension", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000048737315" },
        ],
      },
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
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
