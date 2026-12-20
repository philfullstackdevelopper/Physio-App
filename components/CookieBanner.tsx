"use client";

import { useEffect, useState } from "react";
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

  useEffect(() => {
    // Démo intégrée dans le téléphone de l'accueil (KinePhonePreview, iframe) :
    // la page qui l'entoure affiche déjà le bandeau — pas de deuxième bandeau
    // qui couvrirait l'écran du téléphone (2026-10-28).
    if (window.self !== window.top) return;
    if (localStorage.getItem(COOKIE_NOTICE_KEY)) return;
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-4 max-sm:p-3 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] backdrop-blur">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-sm text-slate-600 max-sm:flex-row max-sm:text-xs max-sm:leading-snug sm:flex-row sm:justify-between">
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
          className="shrink-0 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 max-sm:px-3"
        >
          {t("gotIt")}
        </button>
      </div>
    </div>
  );
}
