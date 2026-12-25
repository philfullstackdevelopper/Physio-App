// Balises « hreflang » communes aux pages pays (2026-12-25) : chaque page dit
// à Google quelles sont ses sœurs des autres pays, pour qu'un kiné belge voie
// la page Belgique et un kiné britannique la page Royaume-Uni.
// Toutes les pages doivent se citer entre elles, sinon Google ignore tout.

import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { COUNTRY_HREFLANG } from "@/lib/content/countryHreflang";
import { LOCAL_PAGES } from "@/lib/content/local";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";
import { siteConfig } from "@/lib/site";

export function countryLanguages(): Record<string, string> {
  const entries = [
    ...COUNTRY_PAGES.map((c) => [c.slug, bilingualAlternates(`${COUNTRY_PATH}/${c.slug}`, "en").canonical]),
    ...COUNTRY_PAGES_FR.map((c) => [c.slug, bilingualAlternates(`${COUNTRY_PATH_FR}/${c.slug}`, "fr").canonical]),
  ];
  return Object.fromEntries([
    ...entries.filter(([slug]) => COUNTRY_HREFLANG[slug]).map(([slug, url]) => [COUNTRY_HREFLANG[slug], url]),
    ...LOCAL_PAGES.filter((p) => p.page.hreflang).map((p) => [p.page.hreflang, `${siteConfig.url}${p.path}`]),
  ]);
}
