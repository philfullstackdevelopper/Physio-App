"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import PassingScreen from "@/components/PassingScreen";
import { HOME_COOKIE } from "@/lib/app/homeCookie";
import { LOCALE_COOKIE, LOCALE_GUESSED_COOKIE, type Locale } from "@/i18n/locales";

// Page de passage juste après la connexion : envoie le kiné vers /dashboard et
// le patient vers /patient.
//
// Chargement COMPLET de la page (window.location.replace), pas une navigation
// interne du routeur : la navigation interne pouvait rester bloquée et laisser
// un écran blanc (Philippe, 2026-11-01, sur ordinateur — même cause que l'écran
// blanc corrigé après « J'accepte et je continue », voir
// components/PatientWelcomeGate.tsx). Le léger délai laisse la connexion Clerk
// se terminer avant de partir.
//
// Jamais d'écran vide : un message s'affiche tout de suite, et un lien de
// secours apparaît si la page ne s'est pas ouverte au bout de 4 secondes, un
// deuxième essai part tout seul à 8 secondes, et la balise « refresh » prend le
// relais à 10 secondes même si le code de la page n'a pas démarré (31/12/2026).
export default function ClientRedirect({ to, locale, home, clearCookies, signup = false }: { to: string; locale?: Locale | null; home?: string | null; clearCookies?: string[]; signup?: boolean }) {
  const t = useTranslations("auth.redirect");
  const [slow, setSlow] = useState(false);
  const clearKey = (clearCookies ?? []).join(",");

  useEffect(() => {
    // Cookies de passage devenus inutiles (ex. « pending_cabinet » après l'inscription).
    for (const name of clearKey ? clearKey.split(",") : []) document.cookie = `${name}=; path=/; max-age=0`;
    // Langue enregistrée sur le compte → appliquée à cet appareil avant
    // d'ouvrir l'app (voir page.tsx).
    if (locale) {
      document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
      document.cookie = `${LOCALE_GUESSED_COOKIE}=; path=/; max-age=0`;
    }
    // Prochaine ouverture de l'appli : directement dans son espace (proxy.ts).
    if (home) document.cookie = `${HOME_COOKIE}=${home}; path=/; max-age=31536000; samesite=lax; secure`;
    const go = setTimeout(() => window.location.replace(to), 50);
    const fallback = setTimeout(() => setSlow(true), 4000);
    const retry = setTimeout(() => window.location.replace(to), 8000);
    return () => {
      clearTimeout(go);
      clearTimeout(retry);
      clearTimeout(fallback);
    };
  }, [to, locale, home, clearKey]);

  return (
    <PassingScreen signup={signup}>
      <meta httpEquiv="refresh" content={`10;url=${to}`} />
      <span data-redirecting hidden />
      {slow && (
        <a href={to} className="mt-3 inline-block text-sm font-medium text-blue-700 underline underline-offset-2">
          {t("notOpening")}
        </a>
      )}
    </PassingScreen>
  );
}
