// Mémoire de la démo kiné : ce que le visiteur assigne ou modifie sur la fiche
// d'un patient fictif reste affiché pendant sa visite (Philippe, 2026-12-29 :
// assigner une séance à un patient qui n'a rien de prévu doit se VOIR).
// Tout vit dans l'onglet du navigateur, rien n'est envoyé ni enregistré : un
// rechargement de la page remet la démo à zéro.
import type { KineAssignment, KineWorkoutSummary } from "@/components/KineWeekProgramme";
import type { AddableExercise, AddableWorkout } from "@/components/AdjustWorkoutModal";

export interface DemoProgramme {
  assignments: KineAssignment[];
  workoutsById: Record<string, KineWorkoutSummary>;
}

interface Base extends DemoProgramme {
  addableWorkouts: AddableWorkout[];
  addableExercises: AddableExercise[];
}

const bases = new Map<string, Base>();
const edited = new Map<string, DemoProgramme>();
const listeners = new Set<() => void>();

export function subscribeDemoProgramme(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

export const editedProgramme = (patientId: string) => edited.get(patientId) ?? null;

/** Appelé par la fiche affichée : de quoi retrouver une séance ou un exercice par son id. */
export function registerDemoProgramme(patientId: string, base: Base) {
  bases.set(patientId, base);
}

export type DemoChange = { kind: "assign" | "adjust" | "remove"; patientId: string };

/** Applique un formulaire de la fiche (assigner, ajuster, retirer) au
 *  programme fictif. Renvoie ce qui a changé, ou null si ce n'en est pas un. */
export function applyDemoForm(form: HTMLFormElement, submitter: HTMLElement | null): DemoChange | null {
  const data = new FormData(form, submitter);
  const get = (key: string) => {
    const v = data.get(key);
    return typeof v === "string" && v ? v : null;
  };
  const patientId = get("patient_id");
  const base = patientId ? bases.get(patientId) : undefined;
  if (!patientId || !base) return null;
  const now = edited.get(patientId) ?? { assignments: base.assignments, workoutsById: base.workoutsById };
  const recId = get("rec_id");
  const workoutId = get("workout_id");

  const commit = (kind: DemoChange["kind"], next: DemoProgramme): DemoChange => {
    edited.set(patientId, next);
    listeners.forEach((l) => l());
    return { kind, patientId };
  };

  if (!workoutId) {
    if (!recId) return null;
    return commit("remove", { ...now, assignments: now.assignments.filter((a) => a.id !== recId) });
  }

  const picked = base.addableWorkouts.find((w) => w.id === workoutId);
  const source: KineWorkoutSummary | undefined =
    now.workoutsById[workoutId] ??
    (picked && { id: picked.id, name: picked.name, exercises: picked.exercises ?? [], timesPerWeek: picked.timesPerWeek, conditionId: picked.conditionId, stage: picked.stage });
  if (!source) return null;
  const removed = new Set(data.getAll("remove_ids"));
  const added = data
    .getAll("add_ids")
    .map((id) => base.addableExercises.find((e) => e.id === id))
    .filter((e): e is AddableExercise => !!e)
    .map((e) => ({ id: e.id, name: e.name }));
  const workout = { ...source, exercises: [...source.exercises.filter((e) => !removed.has(e.id)), ...added] };
  const workoutsById = { ...now.workoutsById, [workoutId]: workout };
  if (recId) return commit("adjust", { ...now, workoutsById });

  const weekStartDate = get("week_start_date");
  if (!weekStartDate) return null;
  const count = Number(get("week_count"));
  return commit("assign", {
    workoutsById,
    assignments: [
      ...now.assignments.filter((a) => a.weekStartDate !== weekStartDate),
      { id: `demo-${weekStartDate}-${workoutId}`, workoutId, weekStartDate, weekCount: count > 0 ? count : null },
    ].sort((a, b) => (a.weekStartDate < b.weekStartDate ? -1 : 1)),
  });
}
