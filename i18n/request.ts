import { cookies, headers } from "next/headers";
import { FORCED_LOCALE_HEADER } from "@/lib/i18n/localizedPaths";
import { getRequestConfig } from "next-intl/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "./locales";

// Langue de la requête : le cookie NEXT_LOCALE (posé par le sélecteur de
// langue, et resynchronisé depuis app_users.locale à chaque connexion — voir
// app/apres-connexion). Pas de langue dans l'adresse des pages.
//
// Les textes sont rangés par zone (messages/<langue>/<zone>.json). Une clé
// absente en anglais retombe sur le français, une clé absente dans une autre
// langue retombe sur l'anglais : une traduction oubliée ne casse pas la page.

const AREAS = ["common", "home", "auth", "legal", "patient", "dashboard", "billing", "exercise", "admin", "demo"] as const;

type Messages = Record<string, unknown>;

async function load(locale: Locale): Promise<Messages> {
  const parts = await Promise.all(
    AREAS.map(async (area) => {
      try {
        return [area, (await import(`../messages/${locale}/${area}.json`)).default] as const;
      } catch (e) {
        // Langue en cours de traduction : une zone pas encore écrite.
        if (locale === "fr" || locale === "en") throw e;
        return [area, {}] as const;
      }
    }),
  );
  return Object.fromEntries(parts);
}

function deepMerge(base: Messages, over: Messages): Messages {
  const out: Messages = { ...base };
  for (const [k, v] of Object.entries(over)) {
    const b = out[k];
    out[k] =
      v && typeof v === "object" && !Array.isArray(v) && b && typeof b === "object" && !Array.isArray(b)
        ? deepMerge(b as Messages, v as Messages)
        : v;
  }
  return out;
}

export default getRequestConfig(async ({ locale: explicit }) => {
  // Langue demandée explicitement (getTranslations({ locale, … })) : sert à
  // écrire un message automatique ou une notification dans la langue du
  // PATIENT, quelle que soit celle de la personne qui déclenche l'envoi.
  // Sinon : le cookie de l'appareil.
  // Sinon, une adresse anglaise /en/… (proxy.ts, lib/i18n/localizedPaths.ts)
  // impose l'anglais. Sinon : le cookie de l'appareil.
  const forced = (await headers()).get(FORCED_LOCALE_HEADER) ?? undefined;
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale: Locale = isLocale(explicit)
    ? explicit
    : isLocale(forced)
      ? forced
      : isLocale(fromCookie)
        ? fromCookie
        : DEFAULT_LOCALE;
  const fr = await load("fr");
  // Repli : français → anglais → langue demandée. Un texte pas encore traduit
  // s'affiche en anglais.
  let messages = fr;
  if (locale !== "fr") messages = deepMerge(messages, await load("en"));
  if (locale !== "fr" && locale !== "en") messages = deepMerge(messages, await load(locale));
  return {
    locale,
    messages,
    // Toutes les heures de l'app sont celles de Paris (next.config.ts).
    timeZone: "Europe/Paris",
  };
});
