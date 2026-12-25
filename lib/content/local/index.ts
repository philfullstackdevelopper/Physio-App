// Pages écrites pour un pays, dans sa langue (2026-12-25) : /de/<slug>,
// /nl/<slug>… Écrites directement dans la langue, jamais traduites en série.
// Un fichier par langue, une page = même forme que lib/content/countryPages.ts.
// Une page n'est en ligne que si sa langue est dans READY_LOCALES (i18n/locales.ts).

import { VISIBLE_LOCALES, type Locale } from "@/i18n/locales";
import type { CountryPage } from "@/lib/content/countryPages";
import { cs } from "./cs";
import { de } from "./de";
import { el } from "./el";
import { es } from "./es";
import { esGuides } from "./es-guides";
import { hu } from "./hu";
import { id } from "./id";
import { it } from "./it";
import { itGuides } from "./it-guides";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { pl } from "./pl";
import { pt } from "./pt";
import { ro } from "./ro";
import { th } from "./th";
import { tr } from "./tr";
import { vi } from "./vi";
import { zh } from "./zh";

/** `hreflang` : langue + pays de la page principale d'un pays (« de-DE »). Une
 *  seule page par code ; les guides n'en ont pas. */
export type LocalPage = CountryPage & { hreflang?: string };

const PAGES: Partial<Record<Locale, LocalPage[]>> = { cs, de, el, es: [...es, ...esGuides], hu, id, it: [...it, ...itGuides], ja, ko, nl, pl, pt, ro, th, tr, vi, zh };

export const LOCAL_PAGES = VISIBLE_LOCALES.flatMap((locale) => (PAGES[locale] ?? []).map((page) => ({ locale, page, path: `/${locale}/${page.slug}` })));

export const findLocalPage = (locale: string, slug: string) => LOCAL_PAGES.find((p) => p.locale === locale && p.page.slug === slug);
