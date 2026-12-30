// Images des guides (2026-12-21, Philippe : « des photos, des exemples de
// l'appli » plutôt que du texte seul). Modèle : les guides d'Ahrefs montrent
// leur outil à chaque étape. Seuls les guides dont le lecteur cherche un outil
// en ont ; les guides de prix, cotation et remboursement n'en ont pas (mesure
// en cours jusqu'au 10/01/2027).
//
// Écrans : public/guide-visuels/, captures de la démo publique (patients
// fictifs), une par langue. À refaire si l'écran change dans l'appli.
// Rendu : components/GuideVisual.tsx.
import type { GuideLocale } from "@/lib/content/guides";

type L = Record<GuideLocale, string>;

/** Écrans de l'espace kiné : version ordinateur + version téléphone. */
export type KineScreen = "accueil" | "fiche" | "editeur" | "patients";
/** Écrans du patient (téléphone). */
export type PatientScreen = "seance" | "progres" | "douleur" | "compte";

export interface Clip {
  /** public/videos-demo/<file>.mp4 et .jpg */
  file: string;
  /** Filmée à la verticale. */
  tall?: boolean;
  label: L;
}

export type GuideVisual =
  | { kind: "app"; screen: KineScreen; caption: L }
  | { kind: "phones"; screens: { screen: PatientScreen; caption: L }[] }
  | { kind: "steps"; steps: { title: L; text: L; kine?: KineScreen; patient?: PatientScreen }[] }
  | { kind: "clips"; clips: Clip[]; caption: L }
  | { kind: "bars"; title: L; bars: { label: L; value: number; display: L; ours?: boolean }[]; note: L }
  /** Une barre découpée : les parts d'un tout. */
  | { kind: "split"; title: L; parts: { label: L; value: number; display: L }[]; note: L }
  /** Dates dans l'ordre ; `next` = pas encore arrivé (point creux). */
  | { kind: "timeline"; title: L; events: { date: L; text: L; next?: boolean }[]; note?: L }
  | { kind: "copy"; title: L; lines: Record<GuideLocale, string[]> }
  | { kind: "sheet"; sheet?: SheetId; title: L; text: L };

/** Fiches vierges à télécharger (scripts/fiches-imprimables.mjs). Aperçu : guide-visuels/fiche-<id>-<langue>.webp */
export type SheetId = "vierge" | "suivi" | "douleur" | "bilan";
/** wide : paysage. word : existe aussi en .docx. letter : la version anglaise existe aussi en US Letter. */
export const SHEETS: Record<SheetId, L & { wide?: boolean; edit?: "docx" | "xlsx"; letter?: boolean }> = {
  vierge: { fr: "fiche-exercices-kine-vierge", en: "blank-home-exercise-sheet" },
  suivi: { fr: "suivi-exercices-imprimer", en: "printable-exercise-log", wide: true, edit: "xlsx", letter: true },
  douleur: { fr: "carnet-douleur-imprimer", en: "printable-pain-diary", letter: true },
  bilan: { fr: "fiche-bilan-kine-vierge", en: "blank-physiotherapy-assessment-form", edit: "docx", letter: true },
};

export interface GuideVisuals {
  /** Sous « En bref ». */
  hero?: GuideVisual;
  /** Le « hero » ne vaut que pour la version française (outils et prix différents en anglais). */
  heroFrOnly?: boolean;
  /** Après le texte de la partie n° (0 = première). */
  sections?: Record<number, GuideVisual>;
}

const SEANCE: { screen: PatientScreen; caption: L } = {
  screen: "seance",
  caption: { fr: "Il suit l'exercice filmé", en: "They follow the filmed exercise" },
};
const DOULEUR: { screen: PatientScreen; caption: L } = {
  screen: "douleur",
  caption: { fr: "Il dit s'il a eu mal, et où", en: "They say if it hurt, and where" },
};
const PROGRES: { screen: PatientScreen; caption: L } = {
  screen: "progres",
  caption: { fr: "Il voit ses progrès", en: "They see their progress" },
};

/** Écrans patient déjà légendés, réutilisés par la page « Fonctionnalités ». */
export const PATIENT_SCREENS = { seance: SEANCE, douleur: DOULEUR };

/** Carnet papier contre capteur (Nicolson 2018), repris par deux guides. */
const BARS_DIARY: GuideVisual = {
  kind: "bars",
  title: { fr: "Exercices faits en 12 semaines", en: "Exercises done over 12 weeks" },
  bars: [
    { label: { fr: "Notés dans le carnet", en: "Written in the diary" }, value: 220, display: { fr: "220", en: "220" } },
    { label: { fr: "Comptés par le capteur", en: "Counted by the sensor" }, value: 176, display: { fr: "176", en: "176" }, ours: true },
  ],
  note: { fr: "Valeurs médianes, 54 adultes ayant mal au genou. Nicolson et al., JOSPT, 2018.", en: "Median values, 54 adults with knee pain. Nicolson et al., JOSPT, 2018." },
};

export const GUIDE_VISUALS: Record<string, GuideVisuals> = {
  "envoyer-exercices-video-patient": {
    hero: {
      kind: "clips",
      clips: [
        { file: "straight-leg-raise", label: { fr: "Élévation jambe tendue", en: "Straight leg raise" } },
        { file: "salle-v-pallof-press", tall: true, label: { fr: "Pallof press", en: "Pallof press" } },
      ],
      caption: { fr: "Deux exercices de la bibliothèque EasyPhysio, filmés par un kiné.", en: "Two exercises from the EasyPhysio library, filmed by a physio." },
    },
    sections: {
      1: {
        kind: "steps",
        steps: [
          {
            title: { fr: "Vous composez la séance", en: "You build the session" },
            text: { fr: "Touchez les exercices à ajouter, puis réglez séries, répétitions ou temps de maintien.", en: "Tap the exercises to add, then set the sets, repetitions or hold time." },
            kine: "editeur",
          },
          {
            title: { fr: "Votre patient la suit chez lui", en: "Your patient follows it at home" },
            text: { fr: "La vidéo, la dose et la consigne sont sur le même écran. Il coche ses séries, passe au suivant, puis dit s'il a eu mal.", en: "The video, the dose and the instructions share one screen. They tick off their sets, move on, then say whether it hurt." },
            patient: "seance",
          },
          {
            title: { fr: "Vous voyez ce qui a été fait", en: "You see what was done" },
            text: { fr: "Séances faites, douleur, semaine par semaine. Ici, une douleur à 7 sur 10 : c'est le moment d'ajuster.", en: "Sessions done and pain, week by week. Here, pain at 7 out of 10: time to adjust." },
            kine: "fiche",
          },
        ],
      },
      2: {
        kind: "clips",
        clips: [
          { file: "glute-bridge", label: { fr: "Allongé : téléphone à l'horizontale", en: "Lying down: phone sideways" } },
          { file: "salle-v-y-balance", tall: true, label: { fr: "Debout : à la verticale", en: "Standing: phone upright" } },
        ],
        caption: { fr: "Le corps entier tient dans l'image, sans zoom ni mouvement de caméra.", en: "The whole body fits in the frame, with no zoom or camera movement." },
      },
      3: {
        kind: "copy",
        title: { fr: "À écrire sous chaque vidéo", en: "To write under each video" },
        lines: {
          fr: ["Exercice :", "Séries × répétitions (ou secondes) :", "Repos entre les séries :", "Jours de la semaine :", "J'arrête et je vous préviens si :"],
          en: ["Exercise:", "Sets × repetitions (or seconds):", "Rest between sets:", "Days of the week:", "I stop and tell you if:"],
        },
      },
    },
  },
  "savoir-si-patient-fait-ses-exercices": {
    hero: BARS_DIARY,
    sections: {
      1: {
        kind: "copy",
        title: { fr: "Les 4 questions à garder sous la main", en: "The 4 questions to keep at hand" },
        lines: {
          fr: ["Quel exercice avez-vous laissé de côté cette semaine ?", "À quel moment de la journée les faites-vous ?", "Montrez-moi le deuxième.", "Est-ce que l'un d'eux vous fait mal ?"],
          en: ["Which exercise did you leave out this week?", "What time of day do you do them?", "Show me the second one.", "Does any of them hurt?"],
        },
      },
      6: { kind: "app", screen: "fiche", caption: { fr: "La fiche de Thomas, patient fictif : 33 % des séances faites, douleur à 7 sur 10.", en: "Thomas, a fictional patient: 33% of sessions done, pain at 7 out of 10." } },
    },
  },
  "fiche-exercices-kine-imprimer-pdf": {
    sections: {
      1: {
        kind: "sheet",
        title: { fr: "Fiche vierge, prête à imprimer", en: "Blank sheet, ready to print" },
        text: { fr: "Une page A4, trois exercices, les jours à cocher. PDF gratuit, sans inscription.", en: "One A4 page, three exercises, days to tick. Free PDF, no sign-up." },
      },
      4: { kind: "app", screen: "editeur", caption: { fr: "La séance composée ici s'imprime ou s'enregistre en PDF, dessins compris.", en: "The session built here can be printed or saved as a PDF, drawings included." } },
    },
  },
  "tableau-suivi-exercices-imprimer-pdf": {
    hero: {
      kind: "sheet",
      sheet: "suivi",
      title: { fr: "Tableau de suivi, 4 semaines", en: "Exercise log, 4 weeks" },
      text: { fr: "Sept exercices, une case par jour, une ligne pour la douleur. Une page A4, sans inscription.", en: "Seven exercises, one box per day, one row for pain. One A4 page, no sign-up." },
    },
    sections: { 1: BARS_DIARY, 2: { kind: "phones", screens: [SEANCE, DOULEUR] } },
  },
  "carnet-douleur-imprimer-pdf": {
    hero: {
      kind: "sheet",
      sheet: "douleur",
      title: { fr: "Carnet de douleur, 14 jours", en: "Pain diary, 14 days" },
      text: { fr: "Une note le matin, une le soir, et ce qui se passait. Une page A4, sans inscription.", en: "A score in the morning, one in the evening, and what was going on. One A4 page, no sign-up." },
    },
    sections: {
      1: {
        kind: "bars",
        title: { fr: "Notes de douleur écrites à l'heure prévue", en: "Pain scores written at the set time" },
        bars: [
          { label: { fr: "Papier, déclaré", en: "Paper, reported" }, value: 90, display: { fr: "90 %", en: "90%" } },
          { label: { fr: "Papier, réel", en: "Paper, actual" }, value: 11, display: { fr: "11 %", en: "11%" } },
          { label: { fr: "Carnet électronique", en: "Electronic diary" }, value: 94, display: { fr: "94 %", en: "94%" } },
        ],
        note: { fr: "Stone et al., 2003 : personnes avec une douleur chronique, 3 notes par jour pendant 21 jours.", en: "Stone et al., 2003: people with chronic pain, 3 scores a day for 21 days." },
      },
      3: { kind: "phones", screens: [DOULEUR, PROGRES] },
    },
  },
  "fiche-bilan-kine-pdf": {
    hero: {
      kind: "sheet",
      sheet: "bilan",
      title: { fr: "Fiche de bilan vierge, 2 pages", en: "Blank assessment form, 2 pages" },
      text: { fr: "Bilan initial, puis suivi et fin de traitement. Rubriques de la NGAP, sans inscription.", en: "First assessment, then progress and discharge. No sign-up." },
    },
    sections: { 3: { kind: "app", screen: "fiche", caption: { fr: "Entre deux bilans : séances faites et douleur, semaine par semaine.", en: "Between two assessments: sessions done and pain, week by week." } } },
  },
  "programme-exercices-domicile-patient": {
    sections: { 4: { kind: "phones", screens: [SEANCE, DOULEUR] } },
  },
  "kine-du-sport-suivi-retour-au-sport": {
    hero: {
      kind: "clips",
      clips: [
        { file: "banded-clamshell", label: { fr: "Clamshell avec élastique", en: "Banded clamshell" } },
        { file: "salle-v-y-balance", tall: true, label: { fr: "Y-balance", en: "Y-balance" } },
      ],
      caption: { fr: "Au cabinet ou en salle : le sportif retrouve l'exercice filmé sur son téléphone.", en: "At the practice or in the gym: athletes find the filmed exercise on their phone." },
    },
    sections: {
      3: { kind: "app", screen: "accueil", caption: { fr: "Le tableau de bord de la démo : qui a mal, qui n'a rien fait depuis 12 jours.", en: "The demo dashboard: who is in pain, who has done nothing for 12 days." } },
    },
  },
  "suivi-entre-seances-kine-remuneration": {
    sections: {
      0: { kind: "app", screen: "patients", caption: { fr: "La liste de la démo : une ligne par patient, les alertes en premier.", en: "The demo list: one line per patient, alerts first." } },
    },
  },
  "logiciel-exercices-kine-gratuit": {
    sections: {
      0: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance : les exercices à droite, le programme à gauche.", en: "Building a session: exercises on the right, the programme on the left." } },
      4: { kind: "phones", screens: [SEANCE, PROGRES] },
    },
  },
  "comparatif-logiciel-exercices-kine": {
    heroFrOnly: true,
    hero: {
      kind: "bars",
      title: { fr: "Prix par mois pour un kiné seul", en: "Monthly price for one physio" },
      bars: [
        { label: { fr: "Hexfit Solo", en: "Hexfit Solo" }, value: 50, display: { fr: "50 €", en: "€50" } },
        { label: { fr: "Kinedo Pro", en: "Kinedo Pro" }, value: 49, display: { fr: "49 €", en: "€49" } },
        { label: { fr: "Andrew Lite", en: "Andrew Lite" }, value: 39.9, display: { fr: "39,90 €", en: "€39.90" } },
        { label: { fr: "Axomove Exercices", en: "Axomove Exercises" }, value: 30, display: { fr: "30 €", en: "€30" } },
        { label: { fr: "FullPhysio", en: "FullPhysio" }, value: 25, display: { fr: "25 €", en: "€25" } },
        { label: { fr: "Physiom", en: "Physiom" }, value: 24.9, display: { fr: "24,90 €", en: "€24.90" } },
        { label: { fr: "Physitrack", en: "Physitrack" }, value: 22.95, display: { fr: "22,95 € HT", en: "€22.95 excl. tax" } },
        { label: { fr: "KineHub Essentiel", en: "KineHub Essentiel" }, value: 19, display: { fr: "19 €", en: "€19" } },
        { label: { fr: "MonAssistantKiné", en: "MonAssistantKiné" }, value: 19, display: { fr: "19 €", en: "€19" } },
        { label: { fr: "SimpleSet", en: "SimpleSet" }, value: 14.24, display: { fr: "14,24 $ US", en: "US$14.24" } },
        { label: { fr: "Weasyo", en: "Weasyo" }, value: 0, display: { fr: "Gratuit", en: "Free" } },
        { label: { fr: "EasyPhysio (nous)", en: "EasyPhysio (us)" }, value: 0, display: { fr: "Gratuit", en: "Free" }, ours: true },
      ],
      note: {
        fr: "Prix affichés par les éditeurs le 24/12/2026. SimpleSet est en dollars. Avec EasyPhysio, c'est le patient qui paie s'il souscrit.",
        en: "Prices shown by each vendor on 24/12/2026. SimpleSet is in dollars. With EasyPhysio, the patient pays if they subscribe.",
      },
    },
    sections: {
      2: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance dans la démo d'EasyPhysio, sans inscription.", en: "Building a session in the EasyPhysio demo, no sign-up." } },
      5: { kind: "app", screen: "fiche", caption: { fr: "Ce qu'il faut pouvoir voir entre deux rendez-vous. Ici, la démo d'EasyPhysio.", en: "What you should be able to see between appointments. Here, the EasyPhysio demo." } },
    },
  },
  "alternative-physitrack": {
    sections: {
      2: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance dans la démo d'EasyPhysio, sans inscription.", en: "Building a session in the EasyPhysio demo, no sign-up." } },
      4: { kind: "phones", screens: [SEANCE, DOULEUR] },
      6: { kind: "app", screen: "fiche", caption: { fr: "La fiche d'un patient fictif : séances faites et douleur, semaine par semaine.", en: "A fictional patient's page: sessions done and pain, week by week." } },
    },
  },
  "alternative-axomove": {
    sections: { 2: { kind: "app", screen: "fiche", caption: { fr: "Dans EasyPhysio : les séances faites et la douleur d'un patient fictif.", en: "In EasyPhysio: a fictional patient's sessions and pain." } }, 4: { kind: "phones", screens: [SEANCE, DOULEUR] } },
  },
  "alternative-fullphysio": {
    sections: { 1: { kind: "app", screen: "patients", caption: { fr: "La liste des patients dans la démo, sans limite de nombre.", en: "The patient list in the demo, with no limit." } }, 2: { kind: "phones", screens: [SEANCE, PROGRES] } },
  },
  "alternative-andrew-kinehub": {
    sections: { 3: { kind: "phones", screens: [SEANCE, DOULEUR] }, 5: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance dans la démo, sans compte.", en: "Building a session in the demo, no account." } } },
  },
  "alternative-rehab-guru": {
    sections: { 1: { kind: "phones", screens: [SEANCE, DOULEUR] }, 3: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance dans la démo d'EasyPhysio.", en: "Building a session in the EasyPhysio demo." } } },
  },
  "alternative-medbridge": {
    sections: { 3: { kind: "app", screen: "editeur", caption: { fr: "Composer une séance dans la démo, sans inscription.", en: "Building a session in the demo, no sign-up." } } },
  },
  "alternative-wibbi-physiotec": {
    sections: { 4: { kind: "app", screen: "fiche", caption: { fr: "La fiche patient dans EasyPhysio : douleur, séances faites, programme semaine par semaine.", en: "The patient page in EasyPhysio: pain, sessions done, programme week by week." } } },
  },
  "alternative-hep2go": {
    sections: { 3: { kind: "phones", screens: [SEANCE, DOULEUR] } },
  },
  "observance-exercices-domicile-chiffres": {
    sections: {
      1: {
        kind: "bars",
        title: { fr: "Observance pendant le traitement, 173 patients", en: "Adherence during treatment, 173 patients" },
        bars: [
          { label: { fr: "Stable", en: "Stable" }, value: 45, display: { fr: "45 %", en: "45%" } },
          { label: { fr: "En hausse", en: "Increasing" }, value: 43, display: { fr: "43 %", en: "43%" } },
          { label: { fr: "En baisse", en: "Declining" }, value: 12, display: { fr: "12 %", en: "12%" } },
        ],
        note: { fr: "Patients ayant mal au bas du dos, 51 jours de traitement en moyenne. Arensman et al., Physical Therapy, 2023.", en: "Patients with low back pain, 51 days of treatment on average. Arensman et al., Physical Therapy, 2023." },
      },
    },
  },
  "alternative-simpleset": {
    sections: { 2: { kind: "phones", screens: [SEANCE, PROGRES] } },
  },
  "alternative-rehab-my-patient": {
    sections: { 3: { kind: "app", screen: "accueil", caption: { fr: "Le tableau de bord de la démo : les patients à rappeler en premier.", en: "The demo dashboard: patients to contact first." } } },
  },
  "application-kine": {
    sections: { 3: { kind: "phones", screens: [SEANCE, DOULEUR] } },
  },
  "appli-kine-hebergement-hds": {
    sections: {
      3: {
        kind: "copy",
        title: { fr: "À envoyer à l'éditeur", en: "To send to the vendor" },
        lines: {
          fr: ["Qui héberge les données, et dans quel pays sont les serveurs ?", "Quel est le numéro du certificat HDS, et jusqu'à quand est-il valable ?", "Qui, chez vous, peut lire les données de mes patients, et depuis quel pays ?", "Comment récupérer mes données si je pars ?", "Que deviennent les données d'un patient qui supprime son compte ?"],
          en: ["Who hosts the data, and in which country are the servers?", "What is the HDS certificate number, and when does it expire?", "Who on your side can read my patients' data, and from which country?", "How do I get my data back if I leave?", "What happens to a patient's data when they delete their account?"],
        },
      },
      4: { kind: "phones", screens: [{ screen: "compte", caption: { fr: "Côté patient : télécharger ses données ou supprimer son compte, sans nous écrire.", en: "Patient side: download their data or delete their account, without writing to us." } }] },
    },
  },
  "exercices-kine-a-la-maison": {
    sections: {
      1: {
        kind: "copy",
        title: { fr: "À remplir devant votre kiné", en: "To fill in with your physio" },
        lines: {
          fr: ["Mes jours :", "Répétitions, séries, repos :", "Ce que je dois sentir, ce qui doit me faire arrêter :", "Si je n'ai que 5 minutes :", "Si je rate une séance :", "En cas de doute, j'appelle :"],
          en: ["My days:", "Repetitions, sets, rest:", "What I should feel, and what should make me stop:", "If I only have 5 minutes:", "If I miss a session:", "If in doubt, I call:"],
        },
      },
      4: { kind: "phones", screens: [{ screen: "seance", caption: { fr: "Vous suivez l'exercice filmé", en: "You follow the filmed exercise" } }, { screen: "douleur", caption: { fr: "Vous dites si ça a fait mal", en: "You say if it hurt" } }] },
    },
  },
};

/** Vignette de la liste /guides : écran recadré (public/guide-visuels/liste/) ou photo d'un exercice filmé. */
const CLIP_THUMBS: Record<string, string> = {
  "envoyer-exercices-video-patient": "straight-leg-raise",
  "kine-du-sport-suivi-retour-au-sport": "banded-clamshell",
  "exercices-kine-a-la-maison": "glute-bridge",
  "application-kine": "salle-v-y-balance",
  "alternative-hep2go": "bird-dog",
  "observance-exercices-domicile-chiffres": "dead-bug",
};

export function guideThumb(slug: string, locale: GuideLocale): string | null {
  if (CLIP_THUMBS[slug]) return `/videos-demo/${CLIP_THUMBS[slug]}.jpg`;
  return GUIDE_VISUALS[slug] ? `/guide-visuels/liste/${slug}-${locale}.webp` : null;
}
