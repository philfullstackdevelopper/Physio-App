import { thisWeekSessions, type AdherenceAssignment } from "../exercise/adherence.ts";

// Faut-il envoyer ce soir un e-mail de rappel à ce patient ? Règles pures, testées.

/** Nombre maximal d'e-mails de rappel par semaine et par patient. */
export const MAX_REMINDER_EMAILS_PER_WEEK = 2;
/** Au-delà de ce nombre de jours sans séance ni nouveau programme, on n'écrit plus. */
export const QUIET_AFTER_DAYS = 28;

const DAY = 24 * 60 * 60 * 1000;

/** Lundi (UTC) de la semaine en cours, au format AAAA-MM-JJ. */
export function weekKey(now: Date): string {
  const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
}

export function shouldRemindByEmail(p: {
  assignments: AdherenceAssignment[];
  completedAt: string[];
  now: Date;
}): boolean {
  const { done, target } = thisWeekSessions(p);
  if (target === null || done >= target) return false;

  const now = p.now.getTime();
  const moments = [...p.completedAt, ...p.assignments.map((a) => a.weekStartDate)]
    .map((s) => new Date(s).getTime())
    .filter((t) => Number.isFinite(t) && t <= now);
  if (moments.length === 0) return false;
  return now - Math.max(...moments) <= QUIET_AFTER_DAYS * DAY;
}
