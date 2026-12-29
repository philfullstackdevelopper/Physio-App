"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

// Standard, low-key cookie notice — typical pattern on French/EU sites.
// EasyPhysio only uses essential authentication cookies today (no
// analytics/advertising trackers), which under CNIL guidance don't require
// an opt-in choice, just information. If that ever changes (analytics,
// etc.), this needs a real accept/reject choice, not just a dismiss button.
// PostHog (2026-11-04) is set up WITHOUT cookies or any storage on the
// device (persistence « memory », instrumentation-client.ts), so this notice
// stays accurate. Switching PostHog to cookies would require real consent.
export const COOKIE_NOTICE_KEY = "physio-app-cookie-notice-dismissed";
/** Envoyé quand l'avis est fermé : la barre « appli bientôt » attend ce signal. */
export const COOKIE_NOTICE_CLOSED = "easyphysio:cookie-notice-closed";

export default function CookieBanner() {
  const t = useTranslations("home.cookies");
  const [visible, setVisible] = useState(false);
  // Écrans de la démo : le bas de page porte déjà le guide et « Créer mon
  // compte », l'avis les recouvrait (2026-12-28). Il s'affiche sur les autres pages.
  // Pareil quand on crée un compte ou se connecte : sur téléphone, il cachait
  // le bas du formulaire et le code reçu par e-mail.
  const pathname = usePathname() ?? "";
  const hidden = /\/demo(\/|$)/.test(pathname) || /^\/(signup|login|rejoindre|cabinet|invitation|apres-connexion)(\/|$)/.test(pathname);

  useEffect(() => {
    // Démo intégrée dans le téléphone de l'accueil (KinePhonePreview, iframe) :
    // la page qui l'entoure affiche déjà le bandeau — pas de deuxième bandeau
    // qui couvrirait l'écran du téléphone (2026-10-28).
    if (window.self !== window.top) return;
    if (localStorage.getItem(COOKIE_NOTICE_KEY)) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!visible || hidden) return null;

  // Ordinateur : une fine bande sur toute la largeur ; le cadre du coin cachait
  // la moitié du téléphone de l'accueil (2026-12-29).
  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-[22rem] rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_6px_20px_-8px_rgba(15,42,92,0.25)] max-sm:inset-x-3 max-sm:bottom-3 max-sm:max-w-none max-sm:p-3 lg:inset-x-0 lg:bottom-0 lg:max-w-none lg:rounded-none lg:border-x-0 lg:border-b-0 lg:px-8 lg:py-2 lg:shadow-none">
      <div className="flex items-center gap-3 text-xs leading-snug text-slate-600 lg:justify-center lg:gap-6">
        <p>
          {t.rich("text", {
            link: (c) => (
              <a href="/confidentialite" className="text-blue-700 underline">
                {c}
              </a>
            ),
          })}
        </p>
        <button
          onClick={() => {
            localStorage.setItem(COOKIE_NOTICE_KEY, "1");
            setVisible(false);
            window.dispatchEvent(new Event(COOKIE_NOTICE_CLOSED));
          }}
          className="shrink-0 rounded-full border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-800 lg:py-1 hover:border-slate-500"
        >
          {t("gotIt")}
        </button>
      </div>
    </div>
  );
}
