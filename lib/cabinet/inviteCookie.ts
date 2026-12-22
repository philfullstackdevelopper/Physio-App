// Lien d'invitation d'un collègue (/cabinet/<code>, migration 0091) gardé
// pendant la création du compte : posé par components/KineSignupFlow.tsx, lu
// par app/signup/onboarding, où le kiné confirme (case cochée) qu'il rejoint
// ce cabinet. Seul le code du lien y est écrit, rien sur la personne.
export const CABINET_INVITE_COOKIE = "cabinet_invite";
export const CABINET_INVITE_MAX_AGE = 60 * 60; // 1 h

const TOKEN = /^[0-9a-f]{32}$/;

/** Le code s'il a la bonne forme, sinon null. */
export function parseInviteCookie(raw: string | undefined | null): string | null {
  return raw && TOKEN.test(raw) ? raw : null;
}
