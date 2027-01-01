// Langues de l'interface (Philippe, 2026-11-06, élargi le 2026-12-25). Pour en
// traduire une : docs/seo/ajouter-une-langue.md.

export const LOCALES = ["fr", "en", "de", "nl", "es", "it", "pt", "ja", "ko", "zh", "th", "vi", "id", "pl", "cs", "hu", "ro", "el", "tr"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "fr";

// Langues que les visiteurs voient. Une langue de LOCALES reste invisible
// tant qu'elle n'est pas ici : pas de bouton, pas d'adresse, pas de devinette.
// Pour l'ajouter : messages/<code>/ et i18n/content/<code>.json complets
// (vérifié par lib/i18n/languages.test.ts), migration 0106 appliquée.
export const READY_LOCALES: readonly Locale[] = ["fr", "en", "de", "nl", "ja"];

// Aperçu d'une langue en cours de traduction, sur un ordinateur de
// développement seulement : NEXT_PUBLIC_PREVIEW_LOCALES="de,nl".
const PREVIEW = process.env.NODE_ENV === "production" ? [] : (process.env.NEXT_PUBLIC_PREVIEW_LOCALES ?? "").split(",").map((s) => s.trim());

export const VISIBLE_LOCALES: readonly Locale[] = LOCALES.filter((l) => READY_LOCALES.includes(l) || PREVIEW.includes(l));

// Copie rapide du choix, lue à chaque page sans interroger la base.
export const LOCALE_COOKIE = "NEXT_LOCALE";

// Présent quand la langue a seulement été DEVINÉE (langue du navigateur, voir
// proxy.ts) : une langue devinée n'est jamais enregistrée sur le compte, seul
// un choix fait avec le sélecteur l'est (app/apres-connexion).
export const LOCALE_GUESSED_COOKIE = "NEXT_LOCALE_GUESSED";

// Nom de chaque langue écrit dans cette langue (pour le sélecteur).
export const LOCALE_LABELS: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  de: "Deutsch",
  nl: "Nederlands",
  es: "Español",
  it: "Italiano",
  pt: "Português",
  ja: "日本語",
  ko: "한국어",
  zh: "繁體中文",
  th: "ไทย",
  vi: "Tiếng Việt",
  id: "Bahasa Indonesia",
  pl: "Polski",
  cs: "Čeština",
  hu: "Magyar",
  ro: "Română",
  el: "Ελληνικά",
  tr: "Türkçe",
};

// « Lire dans ma langue », écrit dans cette langue (components/LanguageHint.tsx).
// À ajouter en ouvrant une langue ; sans texte, rien n'est proposé.
export const LOCALE_HINTS: Partial<Record<Locale, string>> = {
  fr: "Voir en français",
  en: "Read in English",
  de: "Auf Deutsch ansehen",
  nl: "Bekijk in het Nederlands",
  es: "Ver en español",
  ja: "日本語で見る",
};

// Étiquette complète pour Intl (dates, montants). Anglais britannique :
// jour/mois/année et euros, comme le public visé (Belgique, Luxembourg,
// Suisse…).
export const INTL_TAGS: Record<Locale, string> = {
  fr: "fr-FR",
  en: "en-GB",
  de: "de-DE",
  nl: "nl-NL",
  es: "es-ES",
  it: "it-IT",
  pt: "pt-PT",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-TW",
  th: "th-TH",
  vi: "vi-VN",
  id: "id-ID",
  pl: "pl-PL",
  cs: "cs-CZ",
  hu: "hu-HU",
  ro: "ro-RO",
  el: "el-GR",
  tr: "tr-TR",
};

// Première visite, aucun choix encore fait (Philippe, 2026-11-06 : adapter
// la langue au visiteur) : on suit la langue du NAVIGATEUR (en-tête
// Accept-Language), plus fiable que le pays — Belgique et Suisse ont
// plusieurs langues. Français dans le navigateur → français ; une autre
// langue (anglais, néerlandais, allemand…) → anglais, la langue étrangère la
// plus partagée tant qu'on n'en propose pas d'autre ; rien d'indiqué (robots
// de Google…) → français. Les langues sont lues dans l'ordre de préférence
// du navigateur ; une langue proposée par l'app l'emporte dès qu'elle
// apparaît.
export function localeFromAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return DEFAULT_LOCALE;
  const prefs = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.trim().toLowerCase().split("-")[0], q: q ? Number(q.split("=")[1]) || 0 : 1 };
    })
    .filter((p) => p.lang && p.lang !== "*" && p.q > 0)
    .sort((a, b) => b.q - a.q);
  if (prefs.length === 0) return DEFAULT_LOCALE;
  const supported = prefs.find((p) => isLocale(p.lang));
  if (supported) return supported.lang as Locale;
  return "en";
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (VISIBLE_LOCALES as readonly string[]).includes(value);
}
