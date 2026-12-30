// Visite guidée de la démo (Philippe, 2026-12-29 : « one highlighted button »,
// comme les premiers pas de Clash of Clans). Ici : les étapes et où en est le
// visiteur. L'affichage est dans components/DemoGuide.tsx.
//
// Chaque étape désigne UN bouton à toucher (`target`). S'il n'est pas à l'écran
// parce que le visiteur a fermé une fenêtre ou changé d'onglet, `via` donne le
// bouton qui y ramène. Les repères data-guide sont posés sur les vrais boutons
// de l'appli.
import { track } from "../analytics/track.ts";
import type { DemoChange } from "@/lib/demo/programme";

export type GuideSide = "kine" | "patient";

export interface GuideStep {
  /** Texte : demo.guide.<espace>.<id>. */
  id: string;
  target: string;
  via?: string[];
  /** Phrase propre à ce chemin (demo.guide.<espace>), sinon la phrase générale. */
  detour?: string;
  /** Un formulaire fait avancer l'étape, pas le clic. */
  submit?: boolean;
  /** Autre bouton qui valide aussi l'étape. */
  or?: string;
  /** Bulle en bas de la fenêtre : la liste sous le bouton reste lisible. */
  low?: boolean;
  /** Rien à l'écran tant que ce repère y est : le visiteur est occupé. */
  quietIn?: string;
  /** Chapitre : une carte de fin après chacun. Visites de 6 étapes au plus, les plus
   *  suivies (UserGuiding, Navattic) ; le compteur repart à 1 (2026-12-30). */
  chapter: number;
  /** Étapes d'une même partie : on peut y sauter en avant. */
  part: number;
  /** Écran où reprendre si le visiteur s'est éloigné. */
  home: string;
}

const g = (name: string) => `[data-guide="${name}"]`;
const link = (app: string, ecran: string) => `a[href="${app}"],a[href$="ecran=${ecran}"]`;
const PATIENTS = link("/dashboard/patients", "patients");
const patient = (id: string) => `${g(`patient-${id}`)},a[href$="/dashboard/patients/${id}"],a[href*="ecran=fiche&patient=${id}"]`;

/** Patients de la visite, dans l'ordre : Hugo (rien de prévu, on lui assigne sa
 *  première séance), puis Thomas (douleur en hausse, on ajuste la sienne). */
const WATCHED_ID = "p2";
const FRESH_ID = "p8";
const K = "/demo/kine?ecran=";
/** Présent pendant toute la séance guidée du patient. */
const SESSION = g("quit-session");
const NEW_PATIENT = link("/dashboard/patients/new", "nouveau");
const SEND = g("invite-send");
const ADJUST = `${g("adjust-header")},${g("choose")}`;

export const GUIDE: Record<GuideSide, GuideStep[]> = {
  kine: [
    { id: "patients", chapter: 1, part: 1, target: PATIENTS, home: `${K}accueil` },
    { id: "fresh", chapter: 1, part: 1, target: patient(FRESH_ID), via: [PATIENTS], home: `${K}patients` },
    { id: "week", chapter: 1, part: 2, target: g("week"), home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "choose", chapter: 1, part: 2, target: g("choose"), via: [g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "workout", chapter: 1, part: 2, low: true, target: g("workout"), via: [g("choose"), g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "assign", chapter: 1, part: 2, submit: true, target: `${g("assign")}:not([disabled])`, via: [g("info-close"), g("phone-back"), g("workout"), g("choose"), g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    // Il est sur la fiche de Hugo : « Mes patients » le ramène à la liste.
    { id: "watch", chapter: 2, part: 3, detour: "back", target: patient(WATCHED_ID), via: [PATIENTS], home: `${K}patients` },
    { id: "adjust", chapter: 2, part: 3, detour: "openWeek", target: ADJUST, via: [g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "remove", chapter: 2, part: 3, target: g("exercise-remove"), via: [g("phone-back"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "add", chapter: 2, part: 3, target: g("exercise-add"), via: [g("phone-add"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "save", chapter: 2, part: 3, submit: true, target: `${g("save")}:not([disabled])`, via: [g("phone-back"), g("exercise-add"), g("phone-add"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    // Facultatif aussi (Philippe, 2026-12-30) : inviter un patient fictif, rien ne part.
    { id: "invite", chapter: 3, part: 4, detour: "back", target: NEW_PATIENT, via: [PATIENTS], home: `${K}patients` },
    { id: "send", chapter: 3, part: 5, submit: true, target: SEND, via: [NEW_PATIENT, PATIENTS], home: `${K}nouveau` },
  ],
  patient: [
    { id: "start", chapter: 1, part: 1, target: `a[href$="/seance"],a[href$="ecran=seance"]`, home: "/demo/patient?ecran=accueil" },
    { id: "done", chapter: 1, part: 2, target: g("exercise-done"), home: "/demo/patient?ecran=seance" },
    { id: "next", chapter: 1, part: 3, target: g("exercise-next"), or: SESSION, home: "/demo/patient?ecran=seance" },
    // Séance en cours : la visite se tait, et reprend quand elle est finie ou quittée.
    { id: "progress", chapter: 1, part: 4, quietIn: SESSION, target: link("/patient/progres", "progres"), home: "/demo/patient?ecran=accueil" },
    { id: "messages", chapter: 1, part: 5, target: link("/patient/messages", "messages"), home: "/demo/patient?ecran=progres" },
  ],
};

/** `off` : pas commencée ou passée ; `end` : terminée, carte de fin affichée ; `done` : refermée. */
export interface GuideState {
  status: "new" | "on" | "off" | "end" | "done";
  step: number;
  /** Le visiteur explore de son côté : la bulle s'efface, sans perdre sa place. */
  aside?: boolean;
}

const NEW: GuideState = { status: "new", step: 0 };
const cache = new Map<GuideSide, GuideState>();
const listeners = new Set<() => void>();
const key = (side: GuideSide) => `demo-visite-${side}`;

export function subscribeGuide(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export const guideServerState = () => NEW;

export function guideState(side: GuideSide): GuideState {
  const known = cache.get(side);
  if (known) return known;
  let state = NEW;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key(side)) ?? "null") as GuideState | null;
    if (saved && GUIDE[side][saved.step]) state = saved;
  } catch {
    /* stockage indisponible : la visite repart du début */
  }
  cache.set(side, state);
  return state;
}

function setGuide(side: GuideSide, state: GuideState) {
  cache.set(side, state);
  try {
    sessionStorage.setItem(key(side), JSON.stringify(state));
  } catch {
    /* stockage indisponible */
  }
  listeners.forEach((l) => l());
}

const log = (side: GuideSide, step: number, action: "vue" | "passee" | "finie") =>
  track("demo_guide", { espace: side, etape: GUIDE[side][step].id, numero: step + 1, action });

/** Place de l'étape dans son chapitre, pour le compteur. */
export function guideCount(side: GuideSide, step: number) {
  const all = GUIDE[side];
  const same = all.filter((s) => s.chapter === all[step].chapter);
  return { n: same.indexOf(all[step]) + 1, total: same.length };
}

/** Reste-t-il un chapitre après cette étape ? */
export const guideHasNext = (side: GuideSide, step: number) => step < GUIDE[side].length - 1;

/** Chapitre fini : carte de fin. */
function endAt(side: GuideSide, step: number) {
  log(side, step, "finie");
  setGuide(side, { status: "end", step });
}

function goTo(side: GuideSide, step: number) {
  if (step >= GUIDE[side].length) return endAt(side, GUIDE[side].length - 1);
  setGuide(side, { status: "on", step });
  log(side, step, "vue");
}

/** Commence la visite, ou la reprend là où elle s'était arrêtée. */
export function startGuide(side: GuideSide) {
  const s = guideState(side);
  goTo(side, s.status === "off" ? s.step : 0);
}

export function skipGuide(side: GuideSide) {
  const s = guideState(side);
  log(side, s.step, "passee");
  setGuide(side, { status: "off", step: s.step });
}

/** Carte refermée. S'il reste un chapitre, le menu Guide y reprendra. */
export function closeGuideEnd(side: GuideSide) {
  const { step } = guideState(side);
  setGuide(side, guideHasNext(side, step) ? { status: "off", step: step + 1 } : { status: "done", step });
}

/** Chapitre suivant, demandé depuis la carte de fin. */
export function nextChapter(side: GuideSide) {
  goTo(side, guideState(side).step + 1);
}

/** Lien de la visite cliqué, page suivante pas encore affichée. */
let leaving: { from: string; at: number } | null = null;

/** Page en cours de chargement : ne pas proposer d'autre chemin (10 s au plus). */
export function guideLeaving() {
  if (leaving && (window.location.href !== leaving.from || Date.now() - leaving.at > 10_000)) leaving = null;
  return !!leaving;
}

/** Clic du visiteur, où que ce soit : avance si c'est le bouton attendu, ou un
 *  bouton plus loin dans la même partie (il est allé plus vite que la visite). */
export function guideClick(side: GuideSide, el: Element | null) {
  const s = guideState(side);
  if (s.status !== "on" || !el) return;
  const steps = GUIDE[side];
  for (let i = s.step; i < steps.length && steps[i].part === steps[s.step].part; i++) {
    const { target, or, submit } = steps[i];
    if (!submit && el.closest(or ? `${target},${or}` : target)) {
      if (el.closest('a[href],[data-guide^="patient-"]')) leaving = { from: window.location.href, at: Date.now() };
      return goTo(side, i + 1);
    }
  }
  const back = steps[s.step].via?.map((v) => el.closest(v)).find(Boolean);
  if (back) {
    // Lien qui ramène au bon écran : la liste se charge, ne pas redemander un clic
    // (chaque clic relancerait le chargement).
    if (back.matches("a[href]")) leaving = { from: window.location.href, at: Date.now() };
    return setAside(side, false);
  }
  const quiet = steps[s.step].quietIn;
  if (quiet && document.querySelector(quiet)) return;
  // Il a cliqué sur autre chose : on le laisse faire (Philippe, 2026-12-29 :
  // « moins rigide, pas de frustration »).
  if (el.closest("a[href],button") && !el.closest("[data-guide-ui]")) setAside(side, true);
}

/** Met la visite de côté, ou la ramène au premier plan. */
export function setAside(side: GuideSide, aside: boolean) {
  const s = guideState(side);
  if (s.status === "on" && !!s.aside !== aside) setGuide(side, { ...s, aside });
}

/** Formulaire envoyé pendant la visite. Vrai si la visite s'en occupe. */
export function guideSubmit(side: GuideSide, change: DemoChange | null, form: HTMLFormElement): boolean {
  const s = guideState(side);
  if (s.status !== "on") return false;
  if (side === "kine" && GUIDE.kine[s.step].chapter === 3 && form.querySelector(SEND)) {
    endAt(side, GUIDE.kine.length - 1);
    return true;
  }
  if (!change) return false;
  const followUp = GUIDE.kine.findIndex((x) => x.id === "watch");
  if (side === "kine" && change.patientId === FRESH_ID && change.kind === "assign" && s.step < followUp) endAt(side, followUp - 1);
  else if (side === "kine" && change.patientId !== FRESH_ID && GUIDE.kine[s.step].chapter === 2) endAt(side, GUIDE.kine.findIndex((x) => x.id === "save"));
  return true;
}
