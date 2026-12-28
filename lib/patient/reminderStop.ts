import "server-only";
import { getPool } from "@/lib/db/pool";
import { signReminderStopCode, verifyReminderStopCode } from "./reminderStopCode";

// Lien « ne plus recevoir ces rappels » des e-mails de rappel de séance.

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

function signingKey(): string {
  const key = process.env.JOIN_LINK_SECRET || process.env.CLERK_SECRET_KEY;
  if (!key) throw new Error("Aucune clé pour signer le lien d'arrêt des rappels.");
  return key;
}

/** `page` : la page à ouvrir ; `oneClick` : l'adresse du bouton « Se désabonner » des messageries. */
export function reminderStopUrls(patientId: string): { page: string; oneClick: string } {
  const code = signReminderStopCode(signingKey(), patientId);
  return { page: `${ORIGIN}/rappels/${code}`, oneClick: `${ORIGIN}/api/rappels/arret/${code}` };
}

export function patientIdFromStopCode(code: string): string | null {
  const keys = [process.env.JOIN_LINK_SECRET, process.env.CLERK_SECRET_KEY].filter((k): k is string => !!k);
  return verifyReminderStopCode(keys, code);
}

/** Coupe ou relance les rappels. false = code non valable ou compte supprimé. */
export async function setRemindersStopped(code: string, stopped: boolean): Promise<boolean> {
  const id = patientIdFromStopCode(code);
  if (!id) return false;
  const { rows } = await getPool().query<{ ok: boolean }>(
    "select internal.set_patient_reminder_stopped($1, $2) as ok",
    [id, stopped],
  );
  return rows[0]?.ok === true;
}
