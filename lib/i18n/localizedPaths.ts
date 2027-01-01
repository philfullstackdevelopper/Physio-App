// Adresses anglaises des pages publiques (SEO, 2026-12-09).
//
// L'application n'a pas de langue dans ses adresses : la langue vient du
// cookie NEXT_LOCALE (i18n/request.ts). Mais un moteur de recherche n'a pas de
// cookie : il ne voyait donc que le français. Pour que Google et Bing
// trouvent aussi les pages en anglais, l'accueil et les guides ont une seconde
// adresse préfixée par /en (/en, /en/guides, /en/guides/<slug>) : proxy.ts la
// réécrit vers la page normale en forçant l'anglais (en-tête x-forced-locale).
// Les adresses sans préfixe restent la version française de référence.
//
// N'ajouter ici que des pages publiques sans données personnelles.

import { VISIBLE_LOCALES, type Locale } from "@/i18n/locales";
import { siteConfig } from "@/lib/site";

export const EN_PREFIX = "/en";
export const FORCED_LOCALE_HEADER = "x-forced-locale";

/**
 * Pages dont l'adresse anglaise est traduite (2026-12-22) : /tarifs devient
 * /en/pricing. Les autres gardent la même adresse derrière /en.
 */
/**
 * Guides dont l'adresse anglaise est en anglais (2026-12-25). L'ancienne
 * adresse /en/guides/<slug français> est redirigée (proxy.ts).
 */
const EN_GUIDE_SLUGS: Record<string, string> = {
  "logiciel-exercices-kine-gratuit": "free-exercise-software-for-physios",
  "programme-exercices-domicile-patient": "home-exercise-programme-principles",
  "suivi-entre-seances-kine-remuneration": "getting-paid-for-follow-up-between-sessions",
  "kine-du-sport-suivi-retour-au-sport": "return-to-sport-remote-follow-up",
  "observance-exercices-domicile-chiffres": "home-exercise-adherence-statistics",
  "savoir-si-patient-fait-ses-exercices": "is-my-patient-doing-their-exercises",
  "envoyer-exercices-video-patient": "send-exercise-videos-to-patients",
  "fiche-exercices-kine-imprimer-pdf": "printable-physio-exercise-sheets",
  "tableau-suivi-exercices-imprimer-pdf": "exercise-log-printable-pdf",
  "carnet-douleur-imprimer-pdf": "pain-diary-printable-pdf",
  "fiche-bilan-kine-pdf": "physiotherapy-assessment-form-pdf",
  "comparatif-logiciel-exercices-kine": "best-home-exercise-program-software",
  "alternative-physitrack": "physitrack-alternative",
  "alternative-medbridge": "medbridge-alternative",
  "alternative-simpleset": "simpleset-alternative",
  "alternative-axomove": "axomove-alternative",
  "alternative-fullphysio": "fullphysio-alternative",
  "alternative-andrew-kinehub": "andrew-kinehub-alternative",
  "alternative-rehab-guru": "rehab-guru-alternative",
  "alternative-hep2go": "hep2go-alternative",
  "alternative-wibbi-physiotec": "wibbi-physiotec-alternative",
  "nombre-physiotherapeutes-dans-le-monde": "how-many-physiotherapists-are-there",
  "remboursement-kine-australie-medicare": "medicare-physiotherapy-rebate",
  "remboursement-kine-canada": "physiotherapy-coverage-canada",
  "codes-suivi-a-distance-etats-unis": "rtm-cpt-codes-physical-therapy",
  "tarifs-acc-kine-nouvelle-zelande": "acc-physiotherapy-rates",
  "exercices-kine-a-la-maison": "how-to-keep-up-physio-exercises-at-home",
  "remboursement-kine-irlande-impots-assurance": "claim-physio-tax-relief-ireland",
  "prix-logiciel-exercices-kine-royaume-uni": "exercise-prescription-software-prices-uk",
  "cotisations-physiotherapeute-royaume-uni": "uk-physiotherapist-fees-hcpc-csp",
  "envoyer-videos-patient-royaume-uni": "sending-exercise-videos-to-patients-uk",
  "frais-coru-physiotherapeute-irlande": "coru-fee-physiotherapists-ireland",
  "prix-seance-kine-prive-royaume-uni": "private-physio-prices-uk",
  "reconnaissance-assureurs-physiotherapeute-royaume-uni": "physio-insurer-recognition-uk",
  "verifier-inscription-physiotherapeute-royaume-uni-irlande": "check-physiotherapist-registration-uk-ireland",
  "donnees-patients-hors-australie": "physio-patient-data-overseas-australia",
  "donnees-patients-hors-canada": "physio-patient-data-outside-canada",
  "alternative-movehealth": "movehealth-alternative",
  "acces-direct-kine-hong-kong": "hong-kong-physiotherapy-referral",
  "logiciel-exercices-hipaa-baa": "home-exercise-software-hipaa-baa",
  "kine-mycarenet-2027-belgique": "mycarenet-belgium-physiotherapists-2027",
  "logiciel-exercices-kine-inde": "physiotherapy-exercise-software-india",
  "donnees-patients-physiotherapie-inde": "physiotherapy-patient-data-consent-india",
  "enregistrement-ncahp-physiotherapeutes": "ncahp-registration-physiotherapists",
};

const EN_SLUGS: Record<string, string> = {
  "/fonctionnalites": "/features",
  "/tarifs": "/pricing",
  "/a-propos": "/about",
  "/fiches-patients": "/patient-handouts",
  "/presse": "/press",
  "/logiciel-exercices-kine": "/home-exercise-software",
  ...Object.fromEntries(Object.entries(EN_GUIDE_SLUGS).map(([fr, en]) => [`/guides/${fr}`, `/guides/${en}`])),
};
const FR_SLUGS = Object.fromEntries(Object.entries(EN_SLUGS).map(([fr, en]) => [en, fr]));

/** Pages qui existent aussi à une adresse /en/… */
export function isLocalizablePath(path: string): boolean {
  return path in EN_SLUGS || path === "/" || path === "/kine" || path === "/demo" || path.startsWith("/home-exercise-software/") || path === "/guides" || path.startsWith("/guides/") || path === "/chiffres-kinesitherapeutes" || path.startsWith("/chiffres-kinesitherapeutes/") || path.startsWith("/embed/");
}

/**
 * Adresse dont la page doit toujours s'afficher en français (proxy.ts) : celles
 * qui ont une jumelle anglaise, les pages par pays francophone et les fiches
 * d'exercices (français seulement pour l'instant). Pas les
 * calculateurs intégrés ailleurs (/embed), qui suivent la langue du lecteur.
 */
export function isFrenchAddress(path: string): boolean {
  if (path.startsWith("/embed/") || path.startsWith("/home-exercise-software/")) return false;
  return isLocalizablePath(path) || path.startsWith("/logiciel-exercices-kine/") || path === "/exercices" || path.startsWith("/exercices/");
}

/** Ancienne adresse anglaise (slug français) → nouvelle ; null sinon. */
export function renamedEnPath(path: string): string | null {
  if (!path.startsWith(`${EN_PREFIX}/`)) return null;
  const moved = EN_SLUGS[path.slice(EN_PREFIX.length)];
  return moved ? `${EN_PREFIX}${moved}` : null;
}

/** « /en/guides/x » → « /guides/x » ; null si l'adresse n'est pas une adresse anglaise connue. */
export function stripEnPrefix(path: string): string | null {
  if (path !== EN_PREFIX && !path.startsWith(`${EN_PREFIX}/`)) return null;
  const inner = path.slice(EN_PREFIX.length) || "/";
  if (inner in FR_SLUGS) return FR_SLUGS[inner];
  // « /en/tarifs » n'existe pas : une seule adresse anglaise par page.
  return isLocalizablePath(inner) && !(inner in EN_SLUGS) ? inner : null;
}

// ── Autres langues (allemand, néerlandais…, 2026-12-25) ─────────────────────
// Les pages principales ont une adresse par langue : « /de », « /de/pricing »…
// Les pages écrites pour un pays (lib/content/local/<code>.ts) sont à
// « /de/<slug> ». Le reste (guides…) n'existe qu'en français et en anglais :
// on y envoie vers l'adresse anglaise.
const CORE_PAGES = ["/", "/fonctionnalites", "/tarifs", "/a-propos"];

/** Adresses traduites des pages principales ; sans traduction, l'adresse anglaise.
 *  À fixer avant d'ouvrir la langue : une adresse publiée ne change plus. */
const LOCAL_SLUGS: Partial<Record<Locale, Record<string, string>>> = {
  de: { "/fonctionnalites": "/funktionen", "/tarifs": "/preise", "/a-propos": "/ueber-uns" },
  nl: { "/fonctionnalites": "/functies", "/tarifs": "/prijzen", "/a-propos": "/over-ons" },
  es: { "/fonctionnalites": "/funciones", "/tarifs": "/precios", "/a-propos": "/quienes-somos", "/fiches-patients": "/hojas-para-pacientes-fisioterapia" },
  it: { "/fonctionnalites": "/funzionalita", "/tarifs": "/prezzi", "/a-propos": "/chi-siamo", "/fiches-patients": "/schede-per-pazienti-fisioterapia" },
  pt: { "/fonctionnalites": "/funcionalidades", "/tarifs": "/precos", "/a-propos": "/quem-somos", "/fiches-patients": "/fichas-para-pacientes-fisioterapia" },
};

/** Guide qu'une langue a écrit pour elle-même et qui remplace la version
 *  anglaise dans les liens (ici : le comparatif des logiciels). */
const LOCAL_EQUIVALENTS: Partial<Record<Locale, Record<string, string>>> = {
  ja: { "/guides/comparatif-logiciel-exercices-kine": "/jishutore-app-hikaku" },
};

/** Pages principales d'une langue : les fiches à imprimer n'en font partie que
 *  là où elles ont été traduites (une adresse dans LOCAL_SLUGS). */
const corePages = (locale: Locale) =>
  LOCAL_SLUGS[locale]?.["/fiches-patients"] ? [...CORE_PAGES, "/fiches-patients"] : CORE_PAGES;

const isExtra = (locale: string): locale is Locale =>
  locale !== "fr" && locale !== "en" && (VISIBLE_LOCALES as readonly string[]).includes(locale);

const localCoreHref = (frPath: string, locale: Locale) =>
  frPath === "/" ? `/${locale}` : `/${locale}${LOCAL_SLUGS[locale]?.[frPath] ?? EN_SLUGS[frPath]}`;

/**
 * « /de/pricing » → { locale: "de", inner: "/tarifs", core: true } ;
 * « /de/<page locale> » → la page interne /local/de/<slug> (404 si elle
 * n'existe pas) ; null si l'adresse n'est pas dans une autre langue visible.
 */
export function stripLocalPrefix(path: string): { locale: Locale; inner: string; core: boolean } | null {
  const [, locale, slug, ...rest] = path.split("/");
  if (!locale || !isExtra(locale) || rest.length > 0) return null;
  const core = corePages(locale).find((p) => localCoreHref(p, locale) === path);
  if (core) return { locale, inner: core, core: true };
  return slug ? { locale, inner: `/local/${locale}/${slug}`, core: false } : null;
}

/**
 * Lien vers une page dans la langue voulue : en anglais, « /guides » devient
 * « /en/guides » et « /#faq » devient « /en#faq ». Les autres liens
 * (connexion, démo, inscription…) ne changent pas.
 */
export function localizedHref(href: string, locale: Locale | string): string {
  // Pages par pays anglophone : elles n'existent qu'en anglais. Depuis une page
  // française, le lien sans /en passait par une redirection (2026-12-30).
  if (href.startsWith("/home-exercise-software/")) return EN_PREFIX + href;
  if ((locale !== "en" && !isExtra(locale)) || !href.startsWith("/")) return href;
  const hashAt = href.indexOf("#");
  const path = (hashAt === -1 ? href : href.slice(0, hashAt)) || "/";
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  if (path.startsWith(`${EN_PREFIX}/`) || path === EN_PREFIX) return href;
  if (!isLocalizablePath(path)) return href;
  // La démo n'a que deux adresses ; les autres langues y suivent le cookie.
  if (path === "/demo" && isExtra(locale)) return href;
  if (isExtra(locale) && corePages(locale).includes(path)) return localCoreHref(path, locale) + hash;
  const own = isExtra(locale) ? LOCAL_EQUIVALENTS[locale]?.[path] : undefined;
  if (own) return `/${locale}${own}${hash}`;
  return (path === "/" ? EN_PREFIX : `${EN_PREFIX}${EN_SLUGS[path] ?? path}`) + hash;
}

/**
 * Adresse de la page en cours dans une autre langue (sélecteur de langue) :
 * null quand la page n'a pas d'adresse propre à chaque langue.
 */
export function switchLocalePath(currentPath: string, target: Locale): string | null {
  const local = stripLocalPrefix(currentPath);
  // Page écrite pour un seul pays : l'accueil dans la langue choisie.
  const inner = local ? (local.core ? local.inner : "/") : (stripEnPrefix(currentPath) ?? (isLocalizablePath(currentPath) ? currentPath : null));
  if (!inner) return null;
  if (inner === "/demo" && isExtra(target)) return "/demo";
  // Guides, etc. n'existent pas dans les autres langues : leur accueil.
  if (isExtra(target) && !corePages(target).includes(inner)) return `/${target}`;
  return localizedHref(inner, target);
}

/**
 * Balises « canonical » + « hreflang » d'une page qui existe dans les deux
 * langues. `frPath` = adresse française (sans /en).
 */
export function bilingualAlternates(frPath: string, locale: Locale | string) {
  const fr = `${siteConfig.url}${frPath === "/" ? "/" : frPath}`;
  const en = `${siteConfig.url}${localizedHref(frPath, "en")}`;
  const extra = Object.fromEntries(
    VISIBLE_LOCALES.filter(isExtra)
      .filter((l) => corePages(l).includes(frPath))
      .map((l) => [l, `${siteConfig.url}${localCoreHref(frPath, l)}`]),
  );
  return {
    canonical: locale === "fr" ? fr : (extra[locale] ?? en),
    // Visiteur dont la langue n'est ni le français ni l'anglais : anglais.
    languages: { ...extra, fr, en, "x-default": en },
  };
}
