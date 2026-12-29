// État d'une semaine dans la frise de l'accueil patient (Philippe, 2026-12-29) :
// la coche verte veut dire « toutes les séances prévues sont faites », pas
// « au moins une ». Même règle que « Mon historique » (historyWeeks.ts) : la
// séance en vigueur cette semaine-là donne le nombre de fois prévu.
import { resolveAssignmentForWeek, type WeeklyAssignment } from "../exercise/activeRecommendation.ts";

export type WeekStatus = "done" | "partial" | "none";

/** Nombre de séances prévues par semaine, rangé par lundi (« YYYY-MM-DD »).
 *  Absent = aucun nombre prévu cette semaine-là. */
export type WeekTargets = Record<string, number>;

export function weekTargetsFor(
  mondays: string[],
  assignments: (WeeklyAssignment & { timesPerWeek: number | null })[],
): WeekTargets {
  const targets: WeekTargets = {};
  for (const monday of mondays) {
    const planned = resolveAssignmentForWeek(assignments, monday)?.timesPerWeek;
    if (planned && planned > 0) targets[monday] = planned;
  }
  return targets;
}

/** Sans nombre prévu, une seule séance suffit. */
export function weekStatus(done: number, target: number | undefined): WeekStatus {
  if (done <= 0) return "none";
  return done >= (target ?? 1) ? "done" : "partial";
}
