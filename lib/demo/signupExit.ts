// De la démo à l'inscription (Philippe, 2027-01-02) : à un moment choisi, un
// clic dans la démo ouvre la vraie page /signup/kine en plein écran, avec un
// titre qui reprend ce qui vient d'être fait, et une croix qui ramène à la démo
// là où elle en était. C'est la vraie page et non une copie posée sur la démo :
// Clerk (Google, code par e-mail) y marche tel quel, et la démo reste légère.
import { DEMO_INTENT_KEY, isDemoIntent } from "../signup/demoIntent.ts";

/** Ce qui vient d'être fait : choisit le titre (demo.guide.end, demo.invite.title). */
export const DEMO_MOMENTS = {
  // Visite guidée : séance de Hugo, fin côté kiné, fin côté patient.
  hugo: "guide.end.kineFirst.title",
  fin: "guide.end.kine.title",
  finPatient: "guide.end.patient.title",
  // Première action hors visite, selon l'écran.
  seance: "invite.title.seance",
  patient: "invite.title.patient",
  exercice: "invite.title.exercice",
  message: "invite.title.message",
  revenus: "invite.title.revenus",
  patientSide: "invite.title.patientSide",
  visite: "invite.title.visite",
} as const;
export type DemoMoment = keyof typeof DEMO_MOMENTS;

export const isDemoMoment = (v: unknown): v is DemoMoment => typeof v === "string" && Object.hasOwn(DEMO_MOMENTS, v);

export const demoSignupHref = (moment: DemoMoment) => `/signup/kine?demo=${moment}`;

/** Démo finie d'un côté : l'autre espace à proposer. */
export const demoOtherSide = (moment: DemoMoment | null) => (moment === "fin" ? "patient" : moment === "finPatient" ? "kine" : null);

/** Textes de la page d'inscription ouverte depuis la démo, préparés par le serveur. */
export interface DemoWelcome {
  moment: DemoMoment;
  title: string;
  /** Bouton du haut, avec la croix. */
  close: string;
  /** Lien du bas, démo finie : voir l'autre espace. */
  more: string | null;
  /** Visiteur déjà connecté : pas de formulaire, un bouton vers son espace. */
  signedIn: { text: string; open: string } | null;
}

const RETURN_KEY = "demo-retour";
const isDemoPath = (v: string | null): v is string => !!v && /^\/([a-z]{2}\/)?demo\/(kine|patient)(\?|$)/.test(v);

/** À appeler juste avant d'ouvrir l'inscription : écran où revenir, et écran où arriver une fois inscrit. */
export function leaveDemo(moment: DemoMoment) {
  const intent = moment === "hugo" || moment === "fin" ? "patient" : moment;
  try {
    sessionStorage.setItem(RETURN_KEY, window.location.pathname + window.location.search);
    if (isDemoIntent(intent)) sessionStorage.setItem(DEMO_INTENT_KEY, intent);
  } catch {
    /* stockage indisponible : retour au début de la démo */
  }
}

/** Écran de la démo à rouvrir. Jamais une adresse hors de la démo. */
export function demoReturnHref(moment: DemoMoment): string {
  const start = moment === "finPatient" || moment === "patientSide" ? "/demo/patient" : "/demo/kine";
  try {
    const saved = sessionStorage.getItem(RETURN_KEY);
    sessionStorage.removeItem(DEMO_INTENT_KEY);
    return isDemoPath(saved) ? saved : start;
  } catch {
    return start;
  }
}
