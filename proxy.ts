import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { HOME_COOKIE, homeFromCookie } from "@/lib/app/homeCookie";
import { isAppPath, nativePlatformFromUserAgent } from "@/lib/app/nativeApp";
import { LOCALE_COOKIE, LOCALE_GUESSED_COOKIE, isLocale, localeFromAcceptLanguage } from "@/i18n/locales";
import { FORCED_LOCALE_HEADER, isFrenchAddress, localizedHref, renamedEnPath, stripEnPrefix, stripLocalPrefix } from "@/lib/i18n/localizedPaths";

// Next.js 16 renamed Middleware → Proxy (same job: runs before each request).
// clerkMiddleware() makes the Clerk session available to Server Components and
// Server Actions via auth()/currentUser(), and keeps session cookies fresh.
//
// Also stamps the current path onto a response header: Server Components have
// no built-in way to read the request pathname, and app/patient/layout.tsx
// needs it to gate incomplete-onboarding patients to /patient/onboarding
// without looping when they're already there.
// Adresse principale du site (Philippe, 2026-10-16 : domaines achetés chez
// OVH). Les variantes — www, et easy-physio.fr avec tiret, acheté pour éviter
// qu'un tiers ne l'utilise — renvoient définitivement (301) vers easyphysio.fr.
// La redirection est faite ici et pas avec le « domaine canonique » de
// Scalingo : celui-ci redirigerait aussi easyphysio.osc-fr1.scalingo.io, où
// Stripe envoie ses notifications de paiement, et Stripe ne suit pas les
// redirections.
const MAIN_HOST = "easyphysio.fr";
const ALIAS_HOSTS = new Set(["www.easyphysio.fr", "easy-physio.fr", "www.easy-physio.fr"]);

// L'adresse technique de Scalingo (easyphysio.osc-fr1.scalingo.io) doit
// continuer à répondre sans redirection (Stripe y envoie ses notifications),
// mais elle montre le même site que easyphysio.fr : on demande aux moteurs de
// recherche de ne pas la référencer, pour qu'ils ne voient pas deux sites
// identiques (audit du 2026-11-10).
function withHostRules(res: NextResponse, host: string): NextResponse {
  if (host.endsWith(".scalingo.io")) res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

export default clerkMiddleware(async (auth, req) => {
  const host = (req.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (ALIAS_HOSTS.has(host)) {
    return NextResponse.redirect(`https://${MAIN_HOST}${req.nextUrl.pathname}${req.nextUrl.search}`, 301);
  }

  // « /en/ » et « /en » affichaient la même page à deux adresses (audit du
  // 2026-12-30) : une seule, sans la barre finale. Lectures seulement, jamais
  // les appels de données (Stripe ne suit pas les redirections).
  if ((req.method === "GET" || req.method === "HEAD") && /.\/+$/.test(req.nextUrl.pathname) && !req.nextUrl.pathname.startsWith("/api/")) {
    // On ne change que le chemin de l'adresse en cours : « //autre-site.com/ » ne peut pas mener ailleurs.
    // Pas de « nextUrl.clone() » : il remet la barre finale, et la page se redirige vers elle-même.
    const url = new URL(req.url);
    url.pathname = `/${url.pathname.replace(/^\/+|\/+$/g, "")}`;
    return withHostRules(NextResponse.redirect(url, 301), host);
  }

  // Appli mobile (lib/app/nativeApp.ts) : pas de pages vitrine (accueil,
  // tarifs, démo) dans l'appli, on ouvre directement l'espace de la personne.
  // Seulement les pages (pas les vidéos, images ou appels de données).
  const isPage = (req.headers.get("accept") ?? "").includes("text/html");
  // Un lien touché dans l'appli ne redemande pas la page entière mais ses
  // données (accept « */* ») : sans cette règle, la flèche retour de la
  // connexion ouvrait l'accueil du site, avec ses prix (2026-12-30).
  const { pathname } = req.nextUrl;
  const inAppLink = (req.headers.get("accept") ?? "").trim() === "*/*" && !pathname.includes(".") && !pathname.startsWith("/_next");
  if ((isPage || inAppLink) && nativePlatformFromUserAgent(req.headers.get("user-agent")) && !isAppPath(pathname)) {
    const { userId } = await auth();
    return withHostRules(NextResponse.redirect(new URL(userId ? "/apres-connexion" : "/signup", req.url)), host);
  }

  // Appli ouverte sans être connecté : l'écran « Je suis kinésithérapeute /
  // Je suis patient » du site mobile (Philippe, 2026-12-30), avec « Déjà un
  // compte ? Se connecter » en bas, plutôt que le formulaire de connexion nu.
  // Vrais chargements de page seulement : pas l'arrivée juste après connexion.
  if (isPage && req.nextUrl.pathname === "/apres-connexion" && !req.nextUrl.search && nativePlatformFromUserAgent(req.headers.get("user-agent"))) {
    const { userId } = await auth();
    if (!userId) return withHostRules(NextResponse.redirect(new URL("/signup", req.url)), host);
    // Déjà connecté sur cet appareil : droit dans son espace, sans l'écran de
    // passage « Connexion en cours » (31/12/2026, lib/app/homeCookie.ts).
    const home = homeFromCookie(req.cookies.get(HOME_COOKIE)?.value, userId);
    if (home) return withHostRules(NextResponse.redirect(new URL(home, req.url)), host);
  }

  // Already signed in and asking for the login page (any « Se connecter »
  // link): go straight to the app instead of flashing Clerk's <SignIn> while
  // it notices the session and forwards (Philippe, 2026-10-02 — confusing for
  // users). /dashboard itself sends patients on to /patient. Exact "/login"
  // only: Clerk's own sub-steps (/login/factor-one, /login/sso-callback…)
  // must keep working mid-sign-in.
  if (req.nextUrl.pathname === "/login") {
    const { userId } = await auth();
    if (userId) return withHostRules(NextResponse.redirect(new URL("/dashboard", req.url)), host);
  }
  // Même chose pour l'inscription (essai en ligne du 2026-12-28) : déjà
  // connecté, le formulaire de Clerk reste vide plusieurs secondes sous le
  // titre. /signup/finalize sait où envoyer chacun (kiné, patient, inscription
  // à finir). Vrais chargements de page seulement, et pas les invitations de
  // cabinet, dont le code doit d'abord être gardé (KineSignupFlow).
  if (isPage && req.nextUrl.pathname === "/signup/kine" && !req.nextUrl.searchParams.has("invitation")) {
    const { userId } = await auth();
    if (userId) return withHostRules(NextResponse.redirect(new URL("/signup/finalize", req.url)), host);
  }

  // Must be set on the *request* headers (not just the response) — only
  // request headers are forwarded into the Server Component render, which is
  // where app/patient/layout.tsx reads x-pathname via headers(). Setting it
  // only on the outgoing response (the previous version of this file) meant
  // that read always came back empty, so the onboarding gate could never
  // tell it was already on /patient/onboarding.
  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-pathname", req.nextUrl.pathname);

  // Adresses anglaises de l'accueil et des guides (/en, /en/guides/…, voir
  // lib/i18n/localizedPaths.ts) : la page normale, affichée en anglais quel
  // que soit le cookie, pour que les moteurs de recherche voient l'anglais.
  // Un visiteur dont la langue n'était que devinée passe en anglais pour la
  // suite de sa visite (il a choisi une adresse anglaise).
  // Anciennes adresses anglaises des guides (slug français, 2026-12-25).
  const moved = renamedEnPath(req.nextUrl.pathname);
  if (moved) {
    return withHostRules(NextResponse.redirect(new URL(`${moved}${req.nextUrl.search}`, req.url), 301), host);
  }

  const enInner = stripEnPrefix(req.nextUrl.pathname);
  // Autres langues : /de, /de/pricing, /de/<page écrite pour ce pays>.
  const local = enInner ? null : stripLocalPrefix(req.nextUrl.pathname);
  const inner = enInner ?? local?.inner;
  if (inner) {
    const forced = local?.locale ?? "en";
    requestHeaders.set(FORCED_LOCALE_HEADER, forced);
    const url = req.nextUrl.clone();
    url.pathname = inner;
    const res = NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    const current = req.cookies.get(LOCALE_COOKIE)?.value;
    // Une page anglaise ne fait pas perdre l'allemand (ou autre) deviné : les
    // guides n'existent qu'en français et en anglais.
    const keep = forced === "en" && current !== "fr";
    if (!current || (req.cookies.get(LOCALE_GUESSED_COOKIE) && current !== forced && !keep)) {
      res.cookies.set(LOCALE_COOKIE, forced, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
      res.cookies.set(LOCALE_GUESSED_COOKIE, "1", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return withHostRules(res, host);
  }
  // Personne ne doit pouvoir forcer la langue depuis l'extérieur.
  requestHeaders.delete(FORCED_LOCALE_HEADER);

  // Adresses françaises (« / », « /tarifs », « /guides/… ») : toujours en
  // français (audit du 2026-12-30). Elles suivaient la langue du navigateur : un
  // robot ou un outil anglophone y lisait de l'anglais, et la page française
  // disparaissait de ses résultats. Une langue vraiment CHOISIE avec le
  // sélecteur mène à l'adresse de cette langue ; une langue seulement devinée
  // est proposée par un petit lien (components/LanguageHint.tsx).
  const cookieLocale = req.cookies.get(LOCALE_COOKIE)?.value;
  if (isFrenchAddress(pathname)) {
    if (isLocale(cookieLocale) && cookieLocale !== "fr" && !req.cookies.get(LOCALE_GUESSED_COOKIE)) {
      const target = localizedHref(pathname, cookieLocale);
      if (target !== pathname) return withHostRules(NextResponse.redirect(new URL(`${target}${req.nextUrl.search}`, req.url), 307), host);
    }
    // La démo n'a pas d'adresse allemande, néerlandaise ou japonaise : elle suit le cookie s'il existe.
    if (pathname !== "/demo" || !cookieLocale) requestHeaders.set(FORCED_LOCALE_HEADER, "fr");
  }

  // Première visite (pas encore de cookie de langue) : langue devinée depuis
  // le navigateur (i18n/locales.ts). Le cookie est posé sur la réponse pour
  // les visites suivantes, et ajouté à la requête en cours pour que cette
  // toute première page s'affiche déjà dans la bonne langue. Un choix fait
  // avec le sélecteur, ou enregistré sur le compte, l'emporte toujours.
  if (!cookieLocale) {
    const guessed = localeFromAcceptLanguage(req.headers.get("accept-language"));
    const existing = req.headers.get("cookie");
    requestHeaders.set("cookie", `${existing ? `${existing}; ` : ""}${LOCALE_COOKIE}=${guessed}`);
    const res = NextResponse.next({ request: { headers: requestHeaders } });
    res.cookies.set(LOCALE_COOKIE, guessed, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    res.cookies.set(LOCALE_GUESSED_COOKIE, "1", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return withHostRules(res, host);
  }
  return withHostRules(NextResponse.next({ request: { headers: requestHeaders } }), host);
});

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - ingest (mesure d'audience PostHog, réécrite dans next.config.ts)
     * - image assets
     */
    "/((?!_next/static|_next/image|favicon.ico|ingest|.*\\.(?:svg|png|jpg|jpeg|gif|webp|mp4|woff2)$).*)",
  ],
};
