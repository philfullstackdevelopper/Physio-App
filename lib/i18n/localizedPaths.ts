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

import type { Locale } from "@/i18n/locales";
import { siteConfig } from "@/lib/site";

export const EN_PREFIX = "/en";
export const FORCED_LOCALE_HEADER = "x-forced-locale";

/** Pages qui existent aussi à une adresse /en/… */
export function isLocalizablePath(path: string): boolean {
  return path === "/" || path === "/kine" || path === "/guides" || path.startsWith("/guides/") || path === "/chiffres-kinesitherapeutes" || path.startsWith("/chiffres-kinesitherapeutes/") || path.startsWith("/embed/");
}

/** « /en/guides/x » → « /guides/x » ; null si l'adresse n'est pas une adresse anglaise connue. */
export function stripEnPrefix(path: string): string | null {
  if (path !== EN_PREFIX && !path.startsWith(`${EN_PREFIX}/`)) return null;
  const inner = path.slice(EN_PREFIX.length) || "/";
  return isLocalizablePath(inner) ? inner : null;
}

/**
 * Lien vers une page dans la langue voulue : en anglais, « /guides » devient
 * « /en/guides » et « /#faq » devient « /en#faq ». Les autres liens
 * (connexion, démo, inscription…) ne changent pas.
 */
export function localizedHref(href: string, locale: Locale | string): string {
  if (locale !== "en" || !href.startsWith("/")) return href;
  const hashAt = href.indexOf("#");
  const path = (hashAt === -1 ? href : href.slice(0, hashAt)) || "/";
  const hash = hashAt === -1 ? "" : href.slice(hashAt);
  if (path.startsWith(`${EN_PREFIX}/`) || path === EN_PREFIX) return href;
  if (!isLocalizablePath(path)) return href;
  return (path === "/" ? EN_PREFIX : `${EN_PREFIX}${path}`) + hash;
}

/**
 * Adresse de la page en cours dans une autre langue (sélecteur de langue) :
 * null quand la page n'a pas d'adresse propre à chaque langue.
 */
export function switchLocalePath(currentPath: string, target: Locale): string | null {
  const inner = stripEnPrefix(currentPath);
  if (inner) return target === "en" ? currentPath : inner;
  if (isLocalizablePath(currentPath)) return target === "en" ? localizedHref(currentPath, "en") : currentPath;
  return null;
}

/**
 * Balises « canonical » + « hreflang » d'une page qui existe dans les deux
 * langues. `frPath` = adresse française (sans /en).
 */
export function bilingualAlternates(frPath: string, locale: Locale | string) {
  const fr = `${siteConfig.url}${frPath === "/" ? "/" : frPath}`;
  const en = `${siteConfig.url}${localizedHref(frPath, "en")}`;
  return {
    canonical: locale === "en" ? en : fr,
    languages: { fr, en, "x-default": fr },
  };
}
