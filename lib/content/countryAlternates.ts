// Balises « hreflang » communes aux pages pays (2026-12-25) : chaque page dit
// à Google quelles sont ses sœurs des autres pays, pour qu'un kiné belge voie
// la page Belgique et un kiné britannique la page Royaume-Uni.
// Toutes les pages doivent se citer entre elles, sinon Google ignore tout.

import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { COUNTRY_HREFLANG } from "@/lib/content/countryHreflang";
import { LOCAL_PAGES } from "@/lib/content/local";
import { findGuide } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { siteConfig } from "@/lib/site";

export function countryLanguages(): Record<string, string> {
  const entries = [
    ...COUNTRY_PAGES.map((c) => [c.slug, bilingualAlternates(`${COUNTRY_PATH}/${c.slug}`, "en").canonical]),
    ...COUNTRY_PAGES_FR.map((c) => [c.slug, bilingualAlternates(`${COUNTRY_PATH_FR}/${c.slug}`, "fr").canonical]),
  ];
  // Page générale « Fonctionnalités » dans chaque langue, et « x-default » pour
  // les pays sans page à eux (2026-12-30). Elle cite les pays en retour.
  return Object.fromEntries([
    ...Object.entries(bilingualAlternates("/fonctionnalites", "fr").languages),
    ...entries.filter(([slug]) => COUNTRY_HREFLANG[slug]).map(([slug, url]) => [COUNTRY_HREFLANG[slug], url]),
    ...LOCAL_PAGES.filter((p) => p.page.hreflang).map((p) => [p.page.hreflang, `${siteConfig.url}${p.path}`]),
  ]);
}

/** Pages à lire ensuite depuis une page pays, dans la même langue : les pages
 *  suivantes de la liste, en boucle, pour qu'aucune ne reste sans lien. */
export function relatedCountryPages(slug: string, locale: string): { href: string; title: string }[] {
  const guide = (s: string) => {
    const g = findGuide(s);
    return g ? [{ href: localizedHref(`/guides/${s}`, locale), title: guideText(g, locale).title }] : [];
  };
  const after = <T extends { slug: string }>(pages: readonly T[], count: number) => {
    const at = pages.findIndex((p) => p.slug === slug);
    return [...pages.slice(at + 1), ...pages.slice(0, Math.max(at, 0))].slice(0, count);
  };
  if (locale === "fr" || locale === "en") {
    const [pages, path, count] = locale === "fr" ? [COUNTRY_PAGES_FR, COUNTRY_PATH_FR, 4] as const : [COUNTRY_PAGES, COUNTRY_PATH, 5] as const;
    return [
      ...after(pages, count).map((p) => ({ href: localizedHref(`${path}/${p.slug}`, locale), title: p.title })),
      ...guide("comparatif-logiciel-exercices-kine"),
      ...guide("logiciel-exercices-kine-gratuit"),
    ];
  }
  const own = LOCAL_PAGES.filter((p) => p.locale === locale);
  return after(own.map((p) => ({ slug: p.page.slug, href: p.path, title: p.page.title })), 8).map(({ href, title }) => ({ href, title }));
}
