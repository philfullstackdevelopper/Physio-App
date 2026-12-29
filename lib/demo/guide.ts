// Visite guidée de la démo (Philippe, 2026-12-29 : « one highlighted button »,
// comme les premiers pas de Clash of Clans). Ici : les étapes et où en est le
// visiteur. L'affichage est dans components/DemoGuide.tsx.
//
// Chaque étape désigne UN bouton à toucher (`target`). S'il n'est pas à l'écran
// parce que le visiteur a fermé une fenêtre ou changé d'onglet, `via` donne le
// bouton qui y ramène. Les repères data-guide sont posés sur les vrais boutons
// de l'appli.
import { track } from "@/lib/analytics/track";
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
  /** Bulle à côté de la fenêtre, pas dessus : elle cacherait la vidéo. */
  beside?: boolean;
  /** Bulle en bas de la fenêtre : la liste sous le bouton reste lisible. */
  low?: boolean;
  /** Le bouton a disparu tout seul (fenêtre fermée autrement) : étape suivante. */
  skipIfGone?: boolean;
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
const ADJUST = `${g("adjust-header")},${g("choose")}`;

export const GUIDE: Record<GuideSide, GuideStep[]> = {
  kine: [
    { id: "patients", part: 1, target: PATIENTS, home: `${K}accueil` },
    { id: "fresh", part: 1, target: patient(FRESH_ID), via: [PATIENTS], home: `${K}patients` },
    { id: "week", part: 2, target: g("week"), home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "choose", part: 2, target: g("choose"), via: [g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "workout", part: 2, low: true, target: g("workout"), via: [g("choose"), g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "video", part: 2, target: g("info"), via: [g("workout"), g("choose"), g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "close", part: 2, beside: true, skipIfGone: true, target: g("info-close"), home: `${K}fiche&patient=${FRESH_ID}` },
    { id: "assign", part: 2, submit: true, target: `${g("assign")}:not([disabled])`, via: [g("info-close"), g("phone-back"), g("workout"), g("choose"), g("week")], home: `${K}fiche&patient=${FRESH_ID}` },
    // Il est sur la fiche de Hugo : « Mes patients » le ramène à la liste.
    { id: "watch", part: 3, detour: "back", target: patient(WATCHED_ID), via: [PATIENTS], home: `${K}patients` },
    { id: "adjust", part: 3, detour: "openWeek", target: ADJUST, via: [g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "remove", part: 3, target: g("exercise-remove"), via: [g("phone-back"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "add", part: 3, target: g("exercise-add"), via: [g("phone-add"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
    { id: "save", part: 3, submit: true, target: `${g("save")}:not([disabled])`, via: [g("phone-back"), g("exercise-add"), g("phone-add"), ADJUST, g("week")], home: `${K}fiche&patient=${WATCHED_ID}` },
  ],
  patient: [
    { id: "start", part: 1, target: `a[href$="/seance"],a[href$="ecran=seance"]`, home: "/demo/patient?ecran=accueil" },
    { id: "done", part: 2, target: g("exercise-done"), home: "/demo/patient?ecran=seance" },
    { id: "progress", part: 3, target: link("/patient/progres", "progres"), via: [g("quit-session")], home: "/demo/patient?ecran=accueil" },
    { id: "messages", part: 4, target: link("/patient/messages", "messages"), home: "/demo/patient?ecran=progres" },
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

function goTo(side: GuideSide, step: number) {
  if (step >= GUIDE[side].length) {
    log(side, GUIDE[side].length - 1, "finie");
    return setGuide(side, { status: "end", step: GUIDE[side].length - 1 });
  }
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

export function closeGuideEnd(side: GuideSide) {
  setGuide(side, { status: "done", step: GUIDE[side].length - 1 });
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
    if (!steps[i].submit && el.closest(steps[i].target)) {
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
  // Il a cliqué sur autre chose : on le laisse faire (Philippe, 2026-12-29 :
  // « moins rigide, pas de frustration »).
  if (el.closest("a[href],button") && !el.closest("[data-guide-ui]")) setAside(side, true);
}

/** Met la visite de côté, ou la ramène au premier plan. */
export function setAside(side: GuideSide, aside: boolean) {
  const s = guideState(side);
  if (s.status === "on" && !!s.aside !== aside) setGuide(side, { ...s, aside });
}

/** Le bouton attendu n'est plus là mais un suivant l'est : on y passe. */
export function guideJump(side: GuideSide, step: number) {
  if (guideState(side).status === "on") goTo(side, step);
}

/** Formulaire envoyé pendant la visite. Vrai si la visite s'en occupe. */
export function guideSubmit(side: GuideSide, change: DemoChange | null): boolean {
  const s = guideState(side);
  if (s.status !== "on" || !change) return false;
  const followUp = GUIDE.kine.findIndex((x) => x.id === "watch");
  if (side === "kine" && change.patientId === FRESH_ID && change.kind === "assign" && s.step < followUp) goTo(side, followUp);
  else if (side === "kine" && change.patientId !== FRESH_ID && s.step >= followUp) goTo(side, GUIDE.kine.length);
  return true;
}
