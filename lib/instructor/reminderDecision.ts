// Quel e-mail automatique envoyer à ce kiné aujourd'hui ? Règles pures, testées.
// Chaque e-mail part une seule fois : un kiné en reçoit quatre au plus, en tout.

export type KineReminderKind = "firstPatient" | "help" | "firstProgramme" | "checkIn";

/** Jours minimum entre deux e-mails au même kiné. */
export const MIN_GAP_DAYS = 5;
/** Le kiné a eu ce délai pour agir seul avant le premier e-mail. */
export const START_AFTER_DAYS = 2;
/** Dernier programme enregistré il y a plus de ce délai. La base ne note pas chaque
 * retouche : le texte ne dit donc jamais « vous n'avez rien modifié ». */
export const CHECK_IN_AFTER_DAYS = 30;

const DAY = 24 * 60 * 60 * 1000;

type When = string | Date | null;

export function nextKineReminder(p: {
  createdAt: string | Date;
  firstPatientAt: When;
  lastProgrammeAt: When;
  sentKinds: readonly string[];
  lastSentAt: When;
  now: Date;
}): KineReminderKind | null {
  // Un kiné travaille en semaine : rien le samedi ni le dimanche.
  const weekday = p.now.getUTCDay();
  if (weekday === 0 || weekday === 6) return null;

  const daysSince = (v: string | Date) => (p.now.getTime() - new Date(v).getTime()) / DAY;
  if (p.lastSentAt && daysSince(p.lastSentAt) <= MIN_GAP_DAYS) return null;
  const once = (kind: KineReminderKind) => (p.sentKinds.includes(kind) ? null : kind);

  if (p.lastProgrammeAt) {
    return daysSince(p.lastProgrammeAt) >= CHECK_IN_AFTER_DAYS ? once("checkIn") : null;
  }
  if (p.firstPatientAt) {
    return daysSince(p.firstPatientAt) >= START_AFTER_DAYS ? once("firstProgramme") : null;
  }
  if (daysSince(p.createdAt) < START_AFTER_DAYS) return null;
  return once("firstPatient") ?? once("help");
}
