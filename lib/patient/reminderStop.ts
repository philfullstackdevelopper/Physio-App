import "server-only";
import { getPool } from "@/lib/db/pool";
import { signReminderStopCode, verifyReminderStopCode, type ReminderRole } from "./reminderStopCode";

// Lien « ne plus recevoir ces rappels » des e-mails de rappel de séance
// (patients) et des e-mails automatiques aux kinés.

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

function signingKey(): string {
  const key = process.env.JOIN_LINK_SECRET || process.env.CLERK_SECRET_KEY;
  if (!key) throw new Error("Aucune clé pour signer le lien d'arrêt des rappels.");
  return key;
}

/** `page` : la page à ouvrir ; `oneClick` : l'adresse du bouton « Se désabonner » des messageries. */
export function reminderStopUrls(patientId: string): { page: string; oneClick: string } {
  return stopUrls(patientId, "patient");
}

export function kineReminderStopUrls(instructorId: string): { page: string; oneClick: string } {
  return stopUrls(instructorId, "kine");
}

function stopUrls(id: string, role: ReminderRole): { page: string; oneClick: string } {
  const code = signReminderStopCode(signingKey(), id, role);
  return { page: `${ORIGIN}/rappels/${code}`, oneClick: `${ORIGIN}/api/rappels/arret/${code}` };
}

/** La personne désignée par le code, ou null s'il n'est pas valable. */
export function reminderStopTarget(code: string): { id: string; role: ReminderRole } | null {
  const keys = [process.env.JOIN_LINK_SECRET, process.env.CLERK_SECRET_KEY].filter((k): k is string => !!k);
  for (const role of ["patient", "kine"] as const) {
    const id = verifyReminderStopCode(keys, code, role);
    if (id) return { id, role };
  }
  return null;
}

/** Coupe ou relance les rappels. false = code non valable ou compte supprimé. */
export async function setRemindersStopped(code: string, stopped: boolean): Promise<boolean> {
  const target = reminderStopTarget(code);
  if (!target) return false;
  const { rows } = await getPool().query<{ ok: boolean }>(
    target.role === "kine"
      ? "select internal.set_kine_reminder_stopped($1, $2) as ok"
      : "select internal.set_patient_reminder_stopped($1, $2) as ok",
    [target.id, stopped],
  );
  return rows[0]?.ok === true;
}
