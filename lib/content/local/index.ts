// Pages écrites pour un pays, dans sa langue (2026-12-25) : /de/<slug>,
// /nl/<slug>… Écrites directement dans la langue, jamais traduites en série.
// Un fichier par langue, une page = même forme que lib/content/countryPages.ts.
// Une page n'est en ligne que si sa langue est dans READY_LOCALES (i18n/locales.ts).

import { VISIBLE_LOCALES, type Locale } from "@/i18n/locales";
import type { CountryPage } from "@/lib/content/countryPages";
import { de } from "./de";
import { es } from "./es";
import { it } from "./it";
import { nl } from "./nl";
import { pt } from "./pt";

/** `hreflang` : langue + pays de la page principale d'un pays (« de-DE »). Une
 *  seule page par code ; les guides n'en ont pas. */
export type LocalPage = CountryPage & { hreflang?: string };

const PAGES: Partial<Record<Locale, LocalPage[]>> = { de, nl, es, it, pt };

export const LOCAL_PAGES = VISIBLE_LOCALES.flatMap((locale) => (PAGES[locale] ?? []).map((page) => ({ locale, page, path: `/${locale}/${page.slug}` })));

export const findLocalPage = (locale: string, slug: string) => LOCAL_PAGES.find((p) => p.locale === locale && p.page.slug === slug);
