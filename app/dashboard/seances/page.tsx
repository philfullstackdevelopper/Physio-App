import { doseKindOf, loadRecentExercises } from "@/lib/exercise/kineLibraryExtras";
import { createClient } from "@/lib/supabase/server";
import { isPickableExercise, isPickableSeance } from "@/lib/exercise/filmedExercises";
import { fitsPatient } from "@/lib/exercise/kineExercises";
import { STAGE_LABELS, stageLabel, type InjuryStage } from "@/lib/exercise/prescription";
import { getLocale, getTranslations } from "next-intl/server";
import SeancesTabs from "@/components/SeancesTabs";
import { type BodyPart } from "@/lib/exercise/category";
import { createSeance, duplicateSeance, deleteSeance, hideTemplateWorkout, unhideTemplateWorkout } from "./actions";
import { loadPlatformSeances } from "@/lib/dashboard/loadPlatformSeances";
import { requireApprovedInstructor } from "@/lib/dashboard/requireApprovedInstructor";

const STAGE_IDS = Object.keys(STAGE_LABELS) as InjuryStage[];

type WorkoutExerciseRow = {
  position: number;
  exercise: { id: string; name: string } | null;
};

type PlatformSeance = Omit<OwnSeance, "workout_exercises"> & {
  workout_exercises: { position: number; exercises: { id: string; name: string } | null }[];
};
type OwnSeance = {
  id: string;
  name: string;
  stage: string | null;
  condition_id: string | null;
  workout_exercises: WorkoutExerciseRow[];
};

// The instructor's own exercise ordering (position) is the best available
// signal for "the movement that represents this séance" — no separate
// cover-image field needed, this just reuses the illustration already
// resolved for that exercise (see ExerciseIllustration).
function leadExerciseName(rows: WorkoutExerciseRow[] | null | undefined): string | undefined {
  if (!rows || rows.length === 0) return undefined;
  return [...rows].sort((a, b) => a.position - b.position)[0]?.exercise?.name ?? undefined;
}

function exerciseNames(rows: WorkoutExerciseRow[] | null | undefined): string[] {
  if (!rows) return [];
  return [...rows]
    .sort((a, b) => a.position - b.position)
    .map((r) => r.exercise?.name)
    .filter((n): n is string => !!n);
}

export default async function SeancesPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; nouvelle?: string; retour?: string }>;
}) {
  const { error, nouvelle, retour } = await searchParams;
  // Seul retour accepté : une fiche patient du tableau de bord (jamais une URL externe).
  const returnTo = retour && /^\/dashboard\/patients\/[0-9a-f-]{36}$/.test(retour) ? retour : undefined;

  const [tp, tStage] = await Promise.all([getTranslations("exercise.seancesPage"), getTranslations("exercise.stage")]);
  const STAGES = STAGE_IDS.map((s) => [s, stageLabel(s, tStage)] as [InjuryStage, string]);
  const supabase = await createClient();
  // Validation du compte vérifiée ICI aussi (audit du 2026-10-08) : le
  // layout ne se ré-exécute pas à chaque navigation (doc Next.js 16).
  const { user } = await requireApprovedInstructor(supabase);

  // Toutes les lectures indépendantes partent ENSEMBLE (vitesse, 2026-12-13) :
  // à la suite, la page attendait 9 allers-retours avec la base.
  // Bibliothèque pour la fenêtre « Nouvelle séance » (même source que
  // l'éditeur de séance), sans les exercices que ce kiné a masqués.
  const [
    { data: conditions },
    { data: bodyParts },
    { data: exerciseRows },
    { data: hiddenExerciseRows },
    recentIds,
    { data: mine },
    templatesData,
    { data: hiddenRows },
  ] = await Promise.all([
    supabase.from("conditions").select("id, name").order("name"),
    supabase.from("body_parts").select("id, slug, label, position").order("position"),
    supabase.from("exercises").select("id, name, created_by, equipment, search_keywords, patient_id, instructions, exercise_body_parts(body_part_id)").order("name"),
    supabase.from("instructor_hidden_exercises").select("exercise_id").eq("instructor_id", user.id),
    loadRecentExercises(supabase, user.id),
    // Séances created by this instructor.
    supabase
      .from("workouts")
      .select("id, name, stage, condition_id, workout_exercises(position, exercise:exercises(id, name))")
      .eq("created_by", user.id)
      .is("patient_id", null)
      .order("created_at", { ascending: false }),
    // Platform séances the instructor can duplicate as a starting point.
    loadPlatformSeances<PlatformSeance>(supabase, await getLocale()),
    // Templates this instructor has personally hidden from their own list —
    // a filter on the shared library, never a deletion (migration 0046).
    supabase.from("instructor_hidden_workouts").select("workout_id").eq("instructor_id", user.id),
  ]);
  const hiddenExerciseIds = new Set((hiddenExerciseRows ?? []).map((r) => r.exercise_id as string));
  const pickerExercises = (exerciseRows ?? [])
    .filter((ex) => !hiddenExerciseIds.has(ex.id as string) && isPickableExercise(ex) && fitsPatient(ex, null))
    .map((ex) => ({
      id: ex.id as string,
      name: ex.name as string,
      searchKeywords: (ex.search_keywords as string[] | null) ?? null,
      equipment: (ex.equipment as string[] | null) ?? [],
      bodyPartIds: ((ex.exercise_body_parts as { body_part_id: string }[] | null) ?? []).map((t) => t.body_part_id),
      doseKind: doseKindOf(ex.instructions as string | null),
    }));
  const conditionName = (cid: string | null) => conditions?.find((c) => c.id === cid)?.name;

  // Zones du corps d'une séance (Philippe, 2026-10-10 : filtrer « Mes séances »
  // par zone, comme « Mes exercices »). Une séance n'a pas de zone à elle : on
  // la déduit des exercices qu'elle contient — la ou les zones que travaillent
  // au moins la moitié de ses exercices, sinon la plus représentée. Une séance
  // « genou » qui contient un seul exercice de hanche ne s'affiche donc pas
  // sous « Hanche ».
  const bodyPartsByExercise = new Map<string, string[]>(
    (exerciseRows ?? []).map((ex) => [
      ex.id as string,
      ((ex.exercise_body_parts as { body_part_id: string }[] | null) ?? []).map((t) => t.body_part_id),
    ]),
  );
  function seanceBodyPartIds(rows: WorkoutExerciseRow[] | null | undefined): string[] {
    const counts = new Map<string, number>();
    let total = 0;
    for (const r of rows ?? []) {
      if (!r.exercise) continue;
      total += 1;
      for (const bp of bodyPartsByExercise.get(r.exercise.id) ?? []) counts.set(bp, (counts.get(bp) ?? 0) + 1);
    }
    if (counts.size === 0) return [];
    const max = Math.max(...counts.values());
    return [...counts].filter(([, n]) => n * 2 >= total || n === max).map(([id]) => id);
  }

  const seances = (mine ?? []) as unknown as OwnSeance[];
  const seanceIds = seances.map((s) => s.id);

  // Whether each of the instructor's own séances is currently in use, so the
  // delete control can explain up front why it's disabled instead of the
  // kiné only finding out after clicking (deleteSeance blocks the same
  // cases server-side — this just previews the reason).
  const usageByWorkout = new Map<string, { recommended: number; logged: number }>();
  if (seanceIds.length > 0) {
    const [{ data: recRows }, { data: logRows }] = await Promise.all([
      supabase.from("patient_recommended_workouts").select("workout_id").in("workout_id", seanceIds),
      supabase.from("workout_logs").select("workout_id").in("workout_id", seanceIds),
    ]);
    for (const id of seanceIds) usageByWorkout.set(id, { recommended: 0, logged: 0 });
    for (const r of recRows ?? []) {
      const u = usageByWorkout.get(r.workout_id as string);
      if (u) u.recommended += 1;
    }
    for (const l of logRows ?? []) {
      const u = usageByWorkout.get(l.workout_id as string);
      if (u) u.logged += 1;
    }
  }
  function inUseReason(id: string): string | undefined {
    const u = usageByWorkout.get(id);
    if (!u) return undefined;
    const parts: string[] = [];
    if (u.recommended > 0) parts.push(tp("recommendedTo", { count: u.recommended }));
    if (u.logged > 0) parts.push(tp("loggedCount", { count: u.logged }));
    return parts.length ? parts.join(", ") : undefined;
  }

  const rawTemplates = templatesData
    .map((w): OwnSeance => ({
      id: w.id,
      name: w.name,
      stage: w.stage,
      condition_id: w.condition_id,
      workout_exercises: w.workout_exercises.map((we) => ({
        position: we.position,
        exercise: we.exercises && { id: we.exercises.id, name: we.exercises.name },
      })),
    }))
    .filter((t) => isPickableSeance(t));
  const hiddenIds = new Set((hiddenRows ?? []).map((r) => r.workout_id as string));

  // Group by condition (what a kiné actually scans for), then by phase order
  // within each condition — not insertion/seed order, which scattered the
  // same condition's phases across the list.
  const stageOrder = new Map<string, number>(STAGES.map(([value], i) => [value, i]));
  const templates = [...rawTemplates].sort((a, b) => {
    const condCompare = (conditionName(a.condition_id) ?? "").localeCompare(
      conditionName(b.condition_id) ?? "",
      "fr",
    );
    if (condCompare !== 0) return condCompare;
    const aOrder = a.stage ? (stageOrder.get(a.stage) ?? 99) : 99;
    const bOrder = b.stage ? (stageOrder.get(b.stage) ?? 99) : 99;
    return aOrder - bOrder;
  });

  return (
    // Une page = un écran : seule la liste des séances défile (2026-10-10).
    <main className="flex h-dvh min-h-0 flex-col max-sm:h-[calc(100dvh-var(--phone-chrome))]">
      <div className="mx-auto flex min-h-0 w-full flex-1 flex-col px-4 pb-4 pt-2 sm:px-8 sm:py-6 short:sm:py-4">
        <div className="flex min-h-0 flex-1 flex-col animate-[pageIn_0.22s_ease-out_both]">
          <SeancesTabs
            openNewSeance={nouvelle === "1"}
            exercises={pickerExercises}
            recentIds={recentIds}
            bodyParts={(bodyParts ?? []) as BodyPart[]}
            returnTo={returnTo}
            error={error}
            mine={seances.map((s) => ({
              id: s.id,
              name: s.name,
              conditionName: conditionName(s.condition_id),
              stage: s.stage as InjuryStage | null,
              stageLabel: s.stage ? stageLabel(s.stage as InjuryStage, tStage) : undefined,
              extra: tp("exerciseCount", { count: s.workout_exercises?.length ?? 0 }),
              leadExerciseName: leadExerciseName(s.workout_exercises),
              exerciseNames: exerciseNames(s.workout_exercises),
              exerciseCount: s.workout_exercises?.length ?? 0,
              bodyPartIds: seanceBodyPartIds(s.workout_exercises),
              blockedReason: inUseReason(s.id),
            }))}
            templates={templates.map((t) => ({
              id: t.id,
              name: t.name,
              conditionName: conditionName(t.condition_id),
              stage: t.stage as InjuryStage | null,
              stageLabel: t.stage ? stageLabel(t.stage as InjuryStage, tStage) : undefined,
              leadExerciseName: leadExerciseName(t.workout_exercises),
              exerciseNames: exerciseNames(t.workout_exercises),
              bodyPartIds: seanceBodyPartIds(t.workout_exercises),
              hidden: hiddenIds.has(t.id),
            }))}
            duplicateSeance={duplicateSeance}
            deleteSeance={deleteSeance}
            hideTemplateWorkout={hideTemplateWorkout}
            unhideTemplateWorkout={unhideTemplateWorkout}
            createSeance={createSeance}
            conditions={conditions ?? []}
            stages={STAGES}
          />
        </div>
      </div>
    </main>
  );
}
