import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { resolveMediaUrl } from "@/lib/storage/r2-videos";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { requirePatientAccess } from "@/lib/patient/requirePatientAccess";
import { doseFromRow, recommendPrescription } from "@/lib/exercise/prescription";
import { isProfileComplete, profileToContext } from "@/lib/exercise/patientProfile";
import FirstTip from "@/components/FirstTip";
import WorkoutSession, { type SessionExercise } from "@/components/WorkoutSession";
import { applyEquipmentSwaps } from "@/lib/exercise/applyEquipmentSwaps";
import { isPlatformSeance } from "@/lib/exercise/equipmentSwaps";

type WorkoutExerciseRow = {
  position: number;
  sets?: number | null;
  reps?: number | null;
  hold_seconds?: number | null;
  exercises: {
    id?: string;
    name: string;
    instructions: string | null;
    media_url: string | null;
    media_start_seconds: number | null;
    equipment?: string[] | null;
  } | null;
};

// Colonnes de l'exercice — aussi celles du remplaçant « faute de matériel ».
const EXERCISE_COLUMNS = "id, name, instructions, media_url, media_start_seconds, equipment";

export default async function SeancePage({
  params,
}: {
  params: Promise<{ workoutId: string }>;
}) {
  const { workoutId } = await params;

  const supabase = await createClient();
  const user = await requireUser(supabase);
  // Barrières du patient (CGU, accès payé, consentement) refaites ici : le
  // layout ne se rejoue pas à chaque navigation (audit du 2026-11-10, B4).
  if (!(await requirePatientAccess())) return null;

  // Lectures indépendantes en parallèle (vitesse, 2026-12-13). Les contrôles
  // (profil complet, séance bien à CE patient) restent faits avant l'affichage.
  const [{ data: profile }, firstTry, { data: meta }, { data: patientRow }, { count: assignedCount }, { count: doneEver }] = await Promise.all([
    supabase
      .from("patient_profiles")
      .select("condition_id, injury_stage, date_of_birth, height_cm, weight_kg, activity_level, equipment")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("workouts")
      .select(
        `id, name, created_by, patient_id, workout_exercises ( position, sets, reps, hold_seconds, exercises ( ${EXERCISE_COLUMNS} ) )`,
      )
      .eq("id", workoutId)
      .maybeSingle(),
    supabase.from("workouts").select("patient_id, condition_id").eq("id", workoutId).maybeSingle(),
    supabase.from("patients").select("condition_id").eq("id", user.id).maybeSingle(),
    supabase
      .from("patient_recommended_workouts")
      .select("id", { count: "exact", head: true })
      .eq("patient_id", user.id)
      .eq("workout_id", workoutId),
    supabase.from("workout_logs").select("id", { count: "exact", head: true }).eq("patient_id", user.id),
  ]);
  if (!isProfileComplete(profile)) redirect("/patient/onboarding");

  // media_start_seconds needs migration 0022. Until it's run by hand in
  // Supabase (this project's convention — see CLAUDE.md), fall back to the
  // query without it rather than let the whole session silently 404. Only
  // retry when the column itself is the problem (Postgres 42703 /
  // undefined_column) — a workoutId that's just wrong or not this patient's
  // must not pay for a second, doomed round trip that would find nothing
  // either way.
  let workoutData = firstTry.data;
  if (firstTry.error?.code === "42703") {
    ({ data: workoutData } = await supabase
      .from("workouts")
      // Sans les doses (migration 0080 pas encore passée).
      .select(`id, name, created_by, patient_id, workout_exercises ( position, exercises ( ${EXERCISE_COLUMNS} ) )`)
      .eq("id", workoutId)
      .maybeSingle());
  }
  if (!workoutData) redirect("/patient");

  // Seulement une séance de CE patient (audit du 2026-10-08) : avant,
  // n'importe quelle séance de la bibliothèque s'ouvrait et s'enregistrait.
  // Autorisée si elle lui a été attribuée, si c'est sa copie personnelle
  // (« Ajuster la séance »), ou si elle fait partie de la condition que son
  // kiné lui a donnée (les séances alternatives, CLAUDE.md §4).
  const isMine =
    meta?.patient_id === user.id ||
    (assignedCount ?? 0) > 0 ||
    (meta?.patient_id == null && !!meta?.condition_id && meta.condition_id === patientRow?.condition_id);
  if (!isMine) redirect("/patient");

  const workout = workoutData as unknown as {
    id: string;
    name: string;
    created_by: string | null;
    patient_id: string | null;
    workout_exercises: WorkoutExerciseRow[];
  };

  // Séance de la plateforme : un exercice dont le patient n'a pas le matériel
  // est remplacé par un exercice sans matériel (lib/exercise/equipmentSwaps.ts).
  const sortedRows = [...(workout.workout_exercises ?? [])].sort((a, b) => a.position - b.position);
  const rows = isPlatformSeance(workout)
    ? await applyEquipmentSwaps(supabase, sortedRows, (profile?.equipment as string[] | null | undefined) ?? null, EXERCISE_COLUMNS)
    : sortedRows;

  const tc = await getTranslations("patient.common");
  const exercises: SessionExercise[] = await Promise.all(
    rows
      .map(async (we) => ({
        id: we.exercises?.id ?? null,
        name: we.exercises?.name ?? tc("exercise"),
        dose: doseFromRow(we),
        instructions: we.exercises?.instructions ?? null,
        // Vidéo chez Cloudflare R2 : lien signé fabriqué ici, côté serveur.
        mediaUrl: await resolveMediaUrl(we.exercises?.media_url ?? null),
        mediaStartSeconds: we.exercises?.media_start_seconds ?? 0,
      })),
  );

  const prescription = recommendPrescription(profileToContext(profile!));

  return (
    <main className="p-6 max-sm:min-h-[calc(100dvh-var(--phone-chrome))] max-sm:p-4 max-sm:short:py-2 sm:min-h-dvh sm:p-8 short:sm:py-3">
      <div className="mx-auto max-w-xl sm:max-w-5xl">
        {/* Toute première séance : un conseil sur le premier exercice. */}
        {doneEver === 0 && <FirstTip id="done" owner={user.id} />}
        <WorkoutSession
          workoutId={workout.id}
          patientId={user.id}
          workoutName={workout.name}
          exercises={exercises}
          prescription={prescription}
        />
      </div>
    </main>
  );
}
