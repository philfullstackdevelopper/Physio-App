// Espace de la personne (kiné ou patient), retenu sur l'appareil après une
// connexion réussie (31/12/2026). À l'ouverture suivante, l'appli va droit à
// cet espace au lieu de passer par /apres-connexion, plus lente et où elle
// pouvait rester bloquée sur « Connexion en cours ». Le cookie porte
// l'identifiant du compte : il ne sert à rien pour quelqu'un d'autre. Ce n'est
// qu'un raccourci, chaque espace vérifie toujours lui-même les droits.
export const HOME_COOKIE = "ep_home";

const HOMES: Record<string, string> = { p: "/patient", k: "/dashboard" };

/** Valeur à retenir, ou null si la destination n'est pas l'accueil d'un espace. */
export function homeCookieValue(userId: string | null | undefined, to: string): string | null {
  const key = Object.keys(HOMES).find((k) => HOMES[k] === to);
  return userId && key ? `${key}.${userId}` : null;
}

/** Espace retenu pour CE compte, ou null. */
export function homeFromCookie(value: string | undefined, userId: string): string | null {
  const key = Object.keys(HOMES).find((k) => value === `${k}.${userId}`);
  return key ? HOMES[key] : null;
}
