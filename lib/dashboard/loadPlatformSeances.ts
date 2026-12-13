import type { SupabaseClient } from "@supabase/supabase-js";
import { cachedCatalogue } from "@/lib/dashboard/platformCatalogue";

// created_by et patient_id des exercices : pour la vérification avant mise en
// mémoire (lib/dashboard/platformCatalogue.ts), pas pour l'affichage.
const FIELDS =
  "id, name, description, duration_minutes, times_per_week, stage, created_by, condition_id, patient_id, created_at, workout_exercises ( position, sets, reps, hold_seconds, exercises ( id, name, equipment, created_by, patient_id, exercise_body_parts ( body_part_id ) ) )";

/** Séances de la plateforme, triées par nom, avec leurs exercices. À appeler
 *  APRÈS requireApprovedInstructor(). Ne pas modifier les objets renvoyés :
 *  ils sont partagés entre les demandes. */
export function loadPlatformSeances<T>(supabase: SupabaseClient, locale: string): Promise<T[]> {
  return cachedCatalogue(locale, () =>
    supabase.from("workouts").select(FIELDS).is("created_by", null).is("patient_id", null).order("name"),
  ) as unknown as Promise<T[]>;
}
