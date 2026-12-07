// Lien « Vous êtes kiné ? » de l'espace patient (2026-12-07). Le paramètre
// ref ne porte qu'une étiquette fixe, jamais de donnée personnelle. Seules les
// valeurs de cette liste sont comptées par l'accueil (ReferralTracker).

export const KNOWN_REFS = ["app-patient"] as const;
export type KnownRef = (typeof KNOWN_REFS)[number];

export const KINE_REFERRAL_PATH = "/?ref=app-patient#cote-kine";
export const KINE_REFERRAL_URL = "https://easyphysio.fr/?ref=app-patient";

export function knownRef(value: string | null): KnownRef | null {
  return (KNOWN_REFS as readonly string[]).includes(value ?? "") ? (value as KnownRef) : null;
}
