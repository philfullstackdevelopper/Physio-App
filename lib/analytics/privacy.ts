// =============================================================================
// Mesure d'audience (PostHog) — ce qui part, et ce qui ne part jamais.
// Philippe, 2026-11-04 : site public + tableau de bord kiné seulement, sans
// cookie ni bandeau de consentement.
//
// Règles :
// - Seules les pages de la liste TRACKED_PREFIXES sont mesurées. L'espace
//   patient (/patient), les documents (notes d'honoraires, programme
//   imprimé), l'admin, les invitations et l'API ne le sont JAMAIS : ce sont
//   des données de santé ou des données personnelles, et PostHog n'est pas
//   un hébergeur certifié HDS. Une nouvelle page n'est pas mesurée tant
//   qu'on ne l'ajoute pas ici (liste blanche, pas liste noire).
// - Dans les adresses, les identifiants (uuid) deviennent « :id », les
//   paramètres (?…) et ancres (#…) sont retirés, les e-mails masqués.
// - Le titre de l'onglet n'est pas envoyé (il peut contenir le nom d'un
//   patient) ; le texte des boutons cliqués est masqué à la source
//   (mask_all_text dans instrumentation-client.ts).
// =============================================================================

const TRACKED_PREFIXES = [
  "/praticiens",
  "/demo",
  "/signup",
  "/login",
  "/forgot-password",
  "/cgu",
  "/confidentialite",
  "/mentions-legales",
  "/dashboard",
  // 2026-12-16 : pages publiques de contenu (guides, chiffres, calculateurs
  // intégrés sur d'autres sites) ; sans elles, le référencement n'était pas mesurable.
  "/guides",
  "/chiffres-kinesitherapeutes",
  "/embed",
  // 2026-12-21 : page « premier appel » (réservation par un kiné).
  "/kine",
  // 2026-12-22 : pages produit.
  "/fonctionnalites",
  "/tarifs",
  "/a-propos",
  "/fiches-patients",
  "/presse",
  "/home-exercise-software",
  "/logiciel-exercices-kine",
  // 2026-12-31 : fiches d'exercices en vidéo.
  "/exercices",
];

export function isTrackedPath(pathname: string): boolean {
  if (pathname === "/" || pathname === "") return true;
  // version anglaise des pages publiques (« /en/guides/… », voir lib/i18n/localizedPaths.ts)
  // (seules les pages publiques ont une version /en : accueil, guides, chiffres, calculateurs)
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const inner = pathname.slice(3) || "/";
    return inner === "/" || ["/guides", "/chiffres-kinesitherapeutes", "/embed", "/kine", "/demo", "/features", "/pricing", "/about", "/patient-handouts", "/press", "/home-exercise-software"].some((p) => inner === p || inner.startsWith(`${p}/`));
  }
  // Pages publiques des autres langues (« /de », « /de/pricing », « /de/<page> »).
  if (/^\/(de|nl|ja|es|it|pt)(\/[a-z0-9-]+)?$/.test(pathname)) return true;
  return TRACKED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

// Ahrefs (components/AhrefsAnalytics.tsx) : pages vitrine seulement. Pages
// mesurées ci-dessus MOINS l'espace kiné, la connexion, l'inscription et les
// textes légaux (ouverts aussi depuis l'appli mobile).
const NOT_MARKETING = ["/dashboard", "/login", "/signup", "/forgot-password", "/cgu", "/confidentialite", "/mentions-legales"];

export function isMarketingPath(pathname: string): boolean {
  // « /local/… » : adresse interne des pages publiques « /de/<page> » (proxy.ts).
  if (pathname.startsWith("/local/")) return true;
  return isTrackedPath(pathname) && !NOT_MARKETING.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/** Faux si la page précédente est une page privée de notre site : son adresse
 *  (identifiant, code d'invitation) ne doit pas partir chez Ahrefs. */
export function isSafeReferrer(referrer: string, origin: string): boolean {
  if (!referrer) return true;
  try {
    const u = new URL(referrer);
    return u.origin !== origin || isMarketingPath(u.pathname);
  } catch {
    return false;
  }
}

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
const EMAIL = /[^\s"'<>/?#&=]+@[^\s"'<>/?#&=]+\.[a-z]{2,}/gi;

/** Retire de n'importe quel texte les identifiants et les e-mails. */
export function scrubText(text: string): string {
  return text.replace(UUID, ":id").replace(EMAIL, ":email");
}

/** Adresse sans paramètres ni ancre, identifiants remplacés. Une adresse
 *  d'une page non mesurée (ex. un referrer /patient/…) est réduite à son
 *  site d'origine. */
export function scrubUrl(url: string): string {
  try {
    const u = new URL(url);
    const path = isTrackedPath(u.pathname) ? scrubText(u.pathname) : "/";
    return `${u.origin}${path}`;
  } catch {
    return scrubText(url.split(/[?#]/)[0]);
  }
}

const URL_PROPS = ["$current_url", "$referrer", "$initial_referrer", "$prev_pageview_url"];
const PATH_PROPS = ["$pathname", "$prev_pageview_pathname"];
const DROPPED_PROPS = ["title", "$title", "$el_text"];

type Props = Record<string, unknown>;

/** Nettoie un événement avant envoi ; null = on ne l'envoie pas. */
export function scrubEvent<T extends { properties?: Props; $set?: Props; $set_once?: Props } | null>(
  event: T,
  pathname: string,
): T | null {
  if (!event || !isTrackedPath(pathname)) return null;
  for (const bag of [event.properties, event.$set, event.$set_once]) {
    if (!bag) continue;
    // Vitesse (web vitals) : pages vitrine seulement, et seulement les chiffres
    // (le détail « _event » contient l'adresse complète).
    const vitals = Object.keys(bag).filter((k) => k.startsWith("$web_vitals_"));
    if (vitals.length) {
      const url = String(bag.$current_url ?? "");
      if (!URL.canParse(url) || !isMarketingPath(new URL(url).pathname)) return null;
      for (const k of vitals) if (k.endsWith("_event")) delete bag[k];
    }
    for (const k of URL_PROPS) if (typeof bag[k] === "string") bag[k] = scrubUrl(bag[k] as string);
    for (const k of PATH_PROPS) {
      const v = bag[k];
      if (typeof v === "string") bag[k] = isTrackedPath(v) ? scrubText(v) : "/";
    }
    for (const k of DROPPED_PROPS) delete bag[k];
    // Liens et attributs des éléments cliqués (autocapture).
    if (typeof bag.$elements_chain === "string") bag.$elements_chain = scrubText(bag.$elements_chain);
    // Erreurs (capture_exceptions) : message et pile sans identifiant ni e-mail.
    if (Array.isArray(bag.$exception_list)) bag.$exception_list = JSON.parse(scrubText(JSON.stringify(bag.$exception_list)));
    if (Array.isArray(bag.$elements)) bag.$elements = JSON.parse(scrubText(JSON.stringify(bag.$elements)));
  }
  return event;
}
