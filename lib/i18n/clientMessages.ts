// Textes envoyés au navigateur, partie par partie (vitesse, 2026-12-14).
//
// Avant, chaque page embarquait dans son HTML TOUS les textes du site (150 Ko,
// tableau de bord compris) : un téléphone lent passait une demi-seconde à les
// lire avant de pouvoir afficher l'accueil. Chaque partie publique ne reçoit
// plus que les zones utilisées par ses composants « use client ».
//
// Les parties connectées (/dashboard, /patient…) et la démo reçoivent tout
// (ALL) : leurs écrans partagent beaucoup de composants.
//
// Un oubli afficherait « home.faq.title » au lieu du texte :
// clientMessages.test.ts suit les imports de chaque page et échoue en disant
// quelle zone ajouter ici.

/** Toujours présents (app/layout.tsx) : bandeaux, langue, pages d'erreur, pages légales. */
export const ROOT_MESSAGES = ["common", "home.cookies", "home.header", "home.logo"];

const withRoot = (...paths: string[]) => [...ROOT_MESSAGES, ...paths];

export const HOME_MESSAGES = withRoot(
  "home.faq",
  "home.intro",
  "home.plans",
  "home.testimonials",
  "home.waitlist",
  "demo.journey",
  "demo.kinePreview",
  "demo.phone",
  "exercise.illustration",
);
/** Page « premier appel » (/kine). */
export const KINE_MESSAGES = withRoot(
  "home.kineCall.form",
  "home.faq",
  "home.waitlist",
  "demo.journey",
  "demo.kinePreview",
  "demo.phone",
  "exercise.illustration",
);
export const GUIDES_MESSAGES = withRoot("home.waitlist", "home.guides.tools", "home.guides.copyCard");
/** Page « Tarifs » : le calculateur du kiné (KinePlans). */
export const PRICING_MESSAGES = withRoot("home.plans", "home.waitlist", "home.guides.copyCard");
export const STATS_MESSAGES = withRoot("home.kineStats", "home.waitlist");
export const LOGIN_MESSAGES = withRoot("auth.login.form", "auth.showcase", "exercise.illustration");
export const SIGNUP_MESSAGES = withRoot(
  "home.waitlist",
  "auth.cabinet",
  "auth.redirect",
  "auth.referral",
  "auth.shared",
  "auth.showcase",
  "auth.signupKine",
  "home.logo",
  "exercise.illustration",
);

type Messages = Record<string, unknown>;

/** Garde seulement les zones demandées (« home.faq » → { home: { faq } }). */
export function pickMessages(all: Messages, paths: readonly string[]): Messages {
  const out: Messages = {};
  for (const path of paths) {
    const keys = path.split(".");
    let from: unknown = all;
    for (const k of keys) from = (from as Messages | undefined)?.[k];
    if (from === undefined) continue;
    let to = out;
    for (const k of keys.slice(0, -1)) to = (to[k] = { ...(to[k] as Messages | undefined) }) as Messages;
    to[keys[keys.length - 1]] = from;
  }
  return out;
}
