"use client";

import { useEffect, useState } from "react";
import { LogoMark } from "@/components/Logo";

/**
 * Ouverture douce de l'appli patient sur téléphone (Philippe, 2026-10-07 :
 * « le même feature que sur le web Aurascan, où ça s'ouvre doucement ») :
 * écran plein bleu marine avec le logo, puis fondu vers l'appli. Même esprit
 * que l'ancienne ouverture de l'accueil (retirée le 2026-12-30), en plus court.
 *
 * - Téléphone uniquement (sm:hidden) : rien ne change sur ordinateur/tablette.
 * - Une fois par visite (sessionStorage) : le script en ligne marque
 *   <html data-app-open-seen> avant le premier affichage, donc en naviguant
 *   d'une page à l'autre on ne revoit jamais l'écran, même un instant.
 * - Appli mobile (inApp) : l'image de lancement de l'iPhone reste devant la page
 *   jusqu'à son chargement complet (mobile/App.tsx, onLoadEnd). L'ouverture
 *   attend donc ce moment, sinon elle se jouait cachée derrière (01/01/2027).
 *   Elle est montrée à tous dans l'appli : patient, kiné, et écran d'accueil.
 * - Un toucher le passe ; « réduire les animations » le supprime.
 */
const KEY = "ep-app-open-seen";
export const APP_OPEN_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${KEY}")==="1")document.documentElement.dataset.appOpenSeen="1"}catch(e){}`;
const TOTAL_MS = 1300;
/** Page jamais « chargée » (image bloquée…) : on n'attend pas plus longtemps. */
const MAX_WAIT_MS = 15000;

export default function PatientAppOpening({ inApp = false }: { inApp?: boolean }) {
  const [gone, setGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(!inApp);

  useEffect(() => {
    if (document.documentElement.dataset.appOpenSeen === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- l'état « déjà vu » ne se lit qu'après l'affichage (sessionStorage) ; le lire plus tôt ferait différer le rendu serveur et navigateur.
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const timers: number[] = [];
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setVisible(true);
      timers.push(window.setTimeout(() => setLeaving(true), TOTAL_MS - 500), window.setTimeout(() => setGone(true), TOTAL_MS));
    };
    if (!inApp || document.readyState === "complete") start();
    else {
      window.addEventListener("load", start);
      timers.push(window.setTimeout(start, MAX_WAIT_MS));
    }
    return () => {
      window.removeEventListener("load", start);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [inApp]);

  if (gone) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: APP_OPEN_SEEN_SCRIPT }} />
      <style>{`
        html[data-app-open-seen="1"] .ep-app-open { display: none; }
        @media (prefers-reduced-motion: reduce) { .ep-app-open { display: none; } }
        @keyframes ep-app-open-in { 0% { opacity: 0; transform: scale(.88); } 100% { opacity: 1; transform: none; } }
      `}</style>
      <div
        role="presentation"
        onClick={() => {
          setLeaving(true);
          window.setTimeout(() => setGone(true), 450);
        }}
        className={`ep-app-open fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f2a5c] transition-opacity duration-500 ease-out sm:hidden ${
          leaving ? "opacity-0" : ""
        }`}
      >
        <div className="flex items-center gap-3" style={visible ? { animation: "ep-app-open-in .5s cubic-bezier(.2,.8,.2,1) both" } : { opacity: 0 }}>
          <LogoMark size={52} />
          <p className="text-4xl tracking-[-0.02em] text-white" style={{ fontFamily: "var(--font-brand)" }}>
            <span className="font-extrabold">Easy</span>
            <span className="font-medium">Physio</span>
          </p>
        </div>
      </div>
    </>
  );
}
