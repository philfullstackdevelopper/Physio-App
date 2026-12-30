"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { X } from "lucide-react";
import { LOCALE_COOKIE, LOCALE_GUESSED_COOKIE, LOCALE_HINTS, localeFromAcceptLanguage, type Locale } from "@/i18n/locales";
import { changeLocale } from "@/lib/i18n/actions";
import { switchLocalePath } from "@/lib/i18n/localizedPaths";

// « Read in English » (audit du 2026-12-30). Une adresse française s'affiche
// toujours en français (proxy.ts) : à un visiteur dont le navigateur est dans
// une autre langue, on propose la même page dans la sienne, sans l'y envoyer
// de force. Rien si la langue a déjà été choisie, ni après fermeture.
const STORAGE_KEY = "language-hint-closed";

/** Langue et adresse à proposer ; null s'il n'y a rien à dire. */
function suggestion(current: Locale): { locale: Locale; path: string } | null {
  const wanted = localeFromAcceptLanguage(navigator.languages?.join(",") || navigator.language);
  if (wanted === current) return null;
  const path = switchLocalePath(window.location.pathname, wanted);
  if (!path) return null;
  // Page qui n'existe pas dans cette langue (guides en allemand…) : l'anglais.
  const home = window.location.pathname === "/" || window.location.pathname === `/${current}`;
  if (path === `/${wanted}` && wanted !== "en" && !home) {
    const en = current === "en" ? null : switchLocalePath(window.location.pathname, "en");
    return en ? { locale: "en", path: en } : null;
  }
  return path === window.location.pathname ? null : { locale: wanted, path };
}

export default function LanguageHint() {
  const current = useLocale() as Locale;
  const t = useTranslations("home.header");
  const [hint, setHint] = useState<{ locale: Locale; path: string } | null>(null);

  useEffect(() => {
    if (window.self !== window.top) return;
    const cookies = document.cookie;
    if (cookies.includes(`${LOCALE_COOKIE}=`) && !cookies.includes(`${LOCALE_GUESSED_COOKIE}=`)) return;
    const id = requestAnimationFrame(() => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        // Stockage bloqué : on propose quand même.
      }
      setHint(suggestion(current));
    });
    return () => cancelAnimationFrame(id);
  }, [current]);

  const label = hint && LOCALE_HINTS[hint.locale];
  if (!hint || !label) return null;
  return (
    <div className="absolute right-4 top-[calc(4.75rem+env(safe-area-inset-top))] z-40 flex items-center rounded-full border border-slate-200 bg-white text-sm shadow-sm sm:right-6">
      <a
        href={hint.path}
        lang={hint.locale}
        onClick={(e) => {
          e.preventDefault();
          // Enregistre le choix, puis chargement complet dans la nouvelle langue.
          void changeLocale(hint.locale).finally(() => window.location.assign(hint.path));
        }}
        className="py-2 pl-4 pr-1 font-medium text-blue-700 underline-offset-4 hover:underline"
      >
        {label}
      </a>
      <button
        type="button"
        aria-label={t("closeHint")}
        onClick={() => {
          try {
            localStorage.setItem(STORAGE_KEY, "1");
          } catch {
            // Stockage bloqué : il reviendra, sans gravité.
          }
          setHint(null);
        }}
        className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:text-slate-900"
      >
        <X className="h-4 w-4" strokeWidth={1.75} />
      </button>
    </div>
  );
}
