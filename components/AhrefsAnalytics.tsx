"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isMarketingPath, isSafeReferrer } from "@/lib/analytics/privacy";
import { isExcludedDevice } from "@/lib/analytics/ownDevice";

// Ahrefs Web Analytics (Philippe, 2026-12-30) : d'où viennent les visiteurs du
// site public. Clé publique, visible dans la page de toute façon.
//
// Pages vitrine SEULEMENT (isMarketingPath) : ni l'espace patient, ni le
// tableau de bord (le titre de l'onglet peut contenir le nom d'un patient), ni
// la connexion ou l'inscription (donc jamais dans l'appli mobile). Ahrefs n'est
// pas un hébergeur certifié HDS.
//
// Une fois chargé, le script reste dans la page quand on passe du site au
// tableau de bord sans rechargement. Ses envois automatiques sont donc TOUS
// coupés (pages, liens, formulaires) et c'est ce composant qui envoie chaque
// page vue. Ne pas retirer ces attributs. Sans cookie ni stockage.
const SRC = "https://analytics.ahrefs.com/analytics.js";
const KEY = "Bl0EGvHlZsoCwkaK9S9aTw";
const READY = "AhrefsAnalytics-ready";

type Ahrefs = { sendEvent: (name: string) => void };
const ahrefs = () => (window as { AhrefsAnalytics?: Ahrefs }).AhrefsAnalytics;

export default function AhrefsAnalytics() {
  const pathname = usePathname() ?? "";
  const measured = isMarketingPath(pathname);

  useEffect(() => {
    if (!measured) return;
    if (window.self !== window.top) return; // aperçu de la démo, calculateurs intégrés
    if (navigator.doNotTrack === "1") return; // promis dans la politique de confidentialité
    if (isExcludedDevice()) return; // appareils de Philippe, navigateurs de test
    if (!isSafeReferrer(document.referrer, window.location.origin)) return;

    const send = () => ahrefs()?.sendEvent("pageview");
    // Court délai : le titre de la nouvelle page est posé juste après.
    const timer = setTimeout(() => {
      if (ahrefs()) send();
      else document.addEventListener(READY, send, { once: true });
    }, 300);
    return () => {
      clearTimeout(timer);
      document.removeEventListener(READY, send);
    };
  }, [pathname, measured]);

  if (!measured) return null;
  return (
    <script
      async
      src={SRC}
      data-key={KEY}
      data-no-pageview-auto=""
      data-no-link-click=""
      data-no-form-submit=""
      data-filter-referrer-query=""
    />
  );
}
