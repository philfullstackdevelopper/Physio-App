// Séance en cours, gardée sur l'appareil du patient : si la page se recharge ou
// si le téléphone la ferme, il reprend au même exercice. Effacée dès que la
// séance est enregistrée ; ignorée après 12 h.

const MAX_AGE_MS = 12 * 60 * 60 * 1000;

export interface SessionDraft<R> {
  /** Les exercices de la séance : si le kiné l'a modifiée, on repart de zéro. */
  signature: string;
  savedAt: number;
  idx: number;
  phase: "exercise" | "celebrate" | "rate";
  setsDone: number;
  results: Record<number, R>;
}

export function draftKey(patientId: string, workoutId: string) {
  return `ep-seance:${patientId}:${workoutId}`;
}

export function parseDraft<R>(raw: string | null, signature: string, total: number, now = Date.now()): SessionDraft<R> | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw) as SessionDraft<R>;
    if (d.signature !== signature || !(now - d.savedAt < MAX_AGE_MS)) return null;
    if (!Number.isInteger(d.idx) || d.idx < 0 || d.idx >= total) return null;
    if (!["exercise", "celebrate", "rate"].includes(d.phase)) return null;
    if (!d.results || typeof d.results !== "object") return null;
    return d;
  } catch {
    return null;
  }
}

// Le stockage peut être refusé (navigation privée, quota) : on fait sans.
export function readDraft(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeDraft(key: string, draft: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(draft));
  } catch {}
}

export function clearDraft(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {}
}
