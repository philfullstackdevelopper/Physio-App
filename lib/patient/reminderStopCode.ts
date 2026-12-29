import { createHmac, timingSafeEqual } from "node:crypto";

// Code du lien « ne plus recevoir ces rappels » : l'identifiant du patient suivi
// d'une signature. Personne ne peut donc couper les rappels d'un autre patient
// en devinant une adresse. Les e-mails aux kinés utilisent le même code, signé
// pour un autre usage (`role`) : un code de kiné ne vaut rien côté patient.

export type ReminderRole = "patient" | "kine";

const PURPOSE: Record<ReminderRole, string> = { patient: "reminder-stop", kine: "kine-reminder-stop" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function signature(key: string, id: string, role: ReminderRole): string {
  return createHmac("sha256", key).update(`${PURPOSE[role]}:${id.toLowerCase()}`).digest("base64url").slice(0, 24);
}

export function signReminderStopCode(key: string, id: string, role: ReminderRole = "patient"): string {
  return `${id.toLowerCase()}.${signature(key, id, role)}`;
}

/** L'identifiant de la personne si le code est valable, sinon null. */
export function verifyReminderStopCode(keys: readonly string[], raw: string, role: ReminderRole = "patient"): string | null {
  let code: string;
  try {
    code = decodeURIComponent(raw);
  } catch {
    return null;
  }
  const parts = code.split(".");
  if (parts.length !== 2 || !UUID.test(parts[0])) return null;
  const given = Buffer.from(parts[1]);
  for (const key of keys) {
    const expected = Buffer.from(signature(key, parts[0], role));
    if (expected.length === given.length && timingSafeEqual(expected, given)) return parts[0].toLowerCase();
  }
  return null;
}
