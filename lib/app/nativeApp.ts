// Appli mobile iPhone / Android (Philippe, 2026-11-07) : l'appli (dossier
// mobile/, Expo) affiche le site dans une vue web et ajoute à son
// « user-agent » la marque « EasyPhysioApp/<version> (ios|android) ». Le site
// la reconnaît ainsi pour :
//   - ne jamais afficher de prix ni de bouton de paiement aux patients dans
//     l'appli (règles d'Apple : le paiement se fait sur le site) ;
//   - ouvrir directement l'espace de la personne au lieu des pages vitrine.
// Ce fichier ne lit rien côté serveur : utilisable partout.

export type NativePlatform = "ios" | "android";

export const APP_USER_AGENT_MARK = "EasyPhysioApp";

export function nativePlatformFromUserAgent(ua: string | null | undefined): NativePlatform | null {
  const m = /EasyPhysioApp\/[\w.-]+ \((ios|android)\)/.exec(ua ?? "");
  return m ? (m[1] as NativePlatform) : null;
}

/** L'appli sait-elle imprimer ? Une vue web ignore « window.print() » : c'est
 *  l'appli qui ouvre l'impression du téléphone, depuis la version 1.0.1. */
export function printModeFromUserAgent(ua: string | null | undefined): "browser" | "app" | "none" {
  if (!nativePlatformFromUserAgent(ua)) return "browser";
  return appPatchAtLeast(ua, 1) ? "app" : "none";
}

/** Version de l'appli 1.0.<patch> ou plus récente ? */
function appPatchAtLeast(ua: string | null | undefined, patch: number): boolean {
  const v = /EasyPhysioApp\/(\d+)\.(\d+)\.(\d+)/.exec(ua ?? "");
  if (!v) return false;
  const [a, b, c] = v.slice(1).map(Number);
  return a > 1 || (a === 1 && (b > 0 || c >= patch));
}

/** Depuis la 1.0.2, l'appli joue elle-même l'ouverture bleue « EasyPhysio »
 *  (mobile/src/Opening.tsx) : le site ne la rejoue pas par-dessus. */
export function appPlaysOwnOpening(ua: string | null | undefined): boolean {
  return !!nativePlatformFromUserAgent(ua) && appPatchAtLeast(ua, 2);
}

/** Pages du site qui gardent tout leur sens dans l'appli ; les autres (accueil,
 *  vitrine, démo) renvoient vers l'espace de la personne. */
const APP_PATH_PREFIXES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/invitation",
  "/rejoindre",
  "/cabinet",
  "/apres-connexion",
  "/connection-error",
  "/dashboard",
  "/patient",
  "/documents",
  "/admin",
  "/cgu",
  "/confidentialite",
  "/mentions-legales",
  "/api",
  "/.well-known",
];

export function isAppPath(pathname: string): boolean {
  return APP_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
