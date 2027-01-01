import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { GUIDES } from "@/lib/content/guides";
import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { LOCAL_PAGES } from "@/lib/content/local";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { EXERCISE_PAGES } from "@/lib/content/exercisePages";
import { DEPS, depSlug } from "@/lib/content/kineStats";
import { countryLanguages } from "@/lib/content/countryAlternates";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";

// Départements absents de la liste « détectée, non indexée » (Search Console, vu le
// 2026-12-30). Les 72 autres pages, presque identiques, attendaient sans être
// lues : elles restent en ligne et liées depuis la carte, mais ne sont plus
// annoncées ici, pour que Google passe d'abord sur les guides.
const INDEXED_DEPS = new Set([
  "01", "13", "16", "22", "24", "28", "31", "33", "34", "40", "42", "47", "48", "50", "58", "59", "60",
  "61", "63", "65", "69", "73", "75", "76", "79", "85", "95", "972",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  // Date fixe, à avancer quand le contenu de ces pages change vraiment : avec
  // « maintenant » à chaque lecture, les moteurs de recherche voyaient des
  // pages « modifiées » en permanence et finissaient par ignorer la date.
  const now = new Date("2026-11-16");
  // Accueil et démo : dernière vraie modification du contenu.
  const homePass = new Date("2026-12-30");
  // Liste des guides : la date du guide le plus récent.
  const latestGuide = new Date(GUIDES.map((g) => g.updated).sort().at(-1) ?? "2026-12-30");
  // Mise en ligne des adresses anglaises /en/….
  const englishPages = new Date("2026-12-09");

  // Accueil et guides existent en français (adresse normale) et en anglais
  // (/en/…, lib/i18n/localizedPaths.ts, 2026-12-09) : deux entrées liées par
  // « hreflang », pour que Google montre la bonne langue à chaque kiné.
  const bilingual = (
    frPath: string,
    lastModified: Date,
    changeFrequency: "weekly" | "monthly",
    priority: number,
  ): MetadataRoute.Sitemap => {
    const { "x-default": _default, ...languages } = bilingualAlternates(frPath, "fr").languages;
    // Mêmes adresses que dans la page elle-même (« Fonctionnalités » cite aussi les pages par pays).
    const alternates = { languages: frPath === "/fonctionnalites" ? countryLanguages() : bilingualAlternates(frPath, "fr").languages };
    const others = Object.entries(languages as Record<string, string>).filter(([l]) => l !== "fr" && l !== "en");
    return [
      { url: languages.fr, lastModified, changeFrequency, priority, alternates },
      { url: languages.en, lastModified: lastModified > englishPages ? lastModified : englishPages, changeFrequency, priority: Math.round(priority * 0.9 * 10) / 10, alternates },
      ...others.map(([, url]) => ({ url, lastModified, changeFrequency, priority: Math.round(priority * 0.9 * 10) / 10, alternates })),
    ];
  };

  return [
    ...bilingual("/", homePass, "monthly", 1),
    ...bilingual("/kine", new Date("2026-12-21"), "monthly", 0.9),
    ...bilingual("/logiciel-exercices-kine", new Date("2027-01-01"), "monthly", 0.9),
    ...bilingual("/fonctionnalites", new Date("2027-01-01"), "monthly", 0.9),
    ...bilingual("/tarifs", new Date("2027-01-01"), "monthly", 0.9),
    ...bilingual("/a-propos", new Date("2026-12-31"), "monthly", 0.9),
    ...bilingual("/fiches-patients", new Date("2026-12-24"), "monthly", 0.7),
    ...bilingual("/presse", homePass, "monthly", 0.5),
    ...bilingual("/guides", latestGuide, "weekly", 0.8),
    ...bilingual("/chiffres-kinesitherapeutes", new Date("2026-12-30"), "monthly", 0.8),
    // Une page par département (2026-12-16), en français seulement : la version
    // anglaise est en « noindex » (2026-12-20).
    ...DEPS.filter((d) => INDEXED_DEPS.has(d.code)).map((d) => ({
      url: bilingualAlternates(`/chiffres-kinesitherapeutes/${depSlug(d)}`, "fr").canonical,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    // Une page par pays anglophone, en anglais seulement (2026-12-22).
    ...COUNTRY_PAGES.map((c) => ({
      url: bilingualAlternates(`${COUNTRY_PATH}/${c.slug}`, "en").canonical,
      lastModified: new Date(c.checked ?? "2026-12-22"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Belgique et Suisse, en français seulement (2026-12-24).
    ...COUNTRY_PAGES_FR.map((c) => ({
      url: bilingualAlternates(`${COUNTRY_PATH_FR}/${c.slug}`, "fr").canonical,
      lastModified: new Date(c.checked ?? "2026-12-24"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Pages écrites pour un pays dans sa langue (lib/content/local).
    ...LOCAL_PAGES.map(({ path, page }) => ({
      url: `${base}${path}`,
      lastModified: new Date(page.checked ?? "2026-12-25"),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    // Démo publique, sans compte : la page « essayer gratuitement » du site.
    ...bilingual("/demo", homePass, "monthly", 0.7),
    // Guides publics (lib/content/guides.ts) : date de leur dernière mise à jour.
    ...GUIDES.flatMap((g) => {
      return bilingual(`/guides/${g.slug}`, new Date(g.updated), "monthly", 0.7);
    }),
    // Fiches d'exercices en vidéo, en français seulement (2026-12-31).
    ...["", ...EXERCISE_PAGES.map((e) => `/${e.slug}`)].map((path) => ({
      url: `${base}/exercices${path}`,
      lastModified: new Date(EXERCISE_PAGES.find((e) => path === `/${e.slug}`)?.updated ?? EXERCISE_PAGES.map((e) => e.updated).sort().at(-1)!),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${base}/cgu`, lastModified: new Date("2026-12-28"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/confidentialite`, lastModified: new Date("2026-12-24"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
