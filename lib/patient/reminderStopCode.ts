import { createHmac, timingSafeEqual } from "node:crypto";

// Code du lien « ne plus recevoir ces rappels » : l'identifiant du patient suivi
// d'une signature. Personne ne peut donc couper les rappels d'un autre patient
// en devinant une adresse.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function signature(key: string, id: string): string {
  return createHmac("sha256", key).update(`reminder-stop:${id.toLowerCase()}`).digest("base64url").slice(0, 24);
}

export function signReminderStopCode(key: string, patientId: string): string {
  return `${patientId.toLowerCase()}.${signature(key, patientId)}`;
}

/** L'identifiant du patient si le code est valable, sinon null. */
export function verifyReminderStopCode(keys: readonly string[], raw: string): string | null {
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
    const expected = Buffer.from(signature(key, parts[0]));
    if (expected.length === given.length && timingSafeEqual(expected, given)) return parts[0].toLowerCase();
  }
  return null;
}
