// Mesure d'audience PostHog (Philippe, 2026-11-04) — règles dans
// lib/analytics/privacy.ts. Ne charge rien tant que NEXT_PUBLIC_POSTHOG_KEY
// n'est pas défini (clé publique du projet PostHog, région UE).
//
// Sans cookie : persistence « memory » ne stocke rien sur l'appareil du
// visiteur (pas de cookie, pas de localStorage) — d'où l'absence de bandeau
// de consentement (CNIL). Contrepartie : un visiteur qui revient compte comme
// un nouveau visiteur. Jamais d'enregistrement d'écran ni de sondage, et
// aucun visiteur n'est identifié (pas de posthog.identify).
//
// Les envois passent par /ingest sur notre propre domaine (réécrit vers
// PostHog UE dans next.config.ts) : l'adresse IP du visiteur n'est pas
// transmise directement à PostHog, et les bloqueurs de pub ne coupent pas la
// mesure.

//
// Chargé APRÈS la page (2026-12-14) : c'est un gros script, qui occupait un
// téléphone lent avant même que la page réponde. Les erreurs survenues entre
// temps sont gardées puis envoyées.

import { posthogReady } from "@/lib/analytics/posthogClient";
import { scrubEvent } from "@/lib/analytics/privacy";
import { isExcludedDevice, requestedChoice, setOwnDevice } from "@/lib/analytics/ownDevice";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

// Aperçu téléphone de l'accueil (KinePhonePreview) : la démo s'y charge toute
// seule dans un cadre. Ce n'est pas une visite : non mesurée (2026-12-20, 57
// des 83 « ouvertures » de /demo/kine venaient de là).
const demoPreview = typeof window !== "undefined" && window.self !== window.top && window.location.pathname.startsWith("/demo");

// Appareils de Philippe et navigateurs de test : jamais comptés.
if (typeof window !== "undefined") {
  const choice = requestedChoice(window.location.search);
  if (choice !== null) setOwnDevice(choice);
}

if (key && !demoPreview && !isExcludedDevice()) {
  const early: unknown[] = [];
  const onError = (e: ErrorEvent) => early.push(e.error ?? e.message);
  const onRejection = (e: PromiseRejectionEvent) => early.push(e.reason);
  window.addEventListener("error", onError);
  window.addEventListener("unhandledrejection", onRejection);

  const start = async () => {
    try {
      const { default: posthog } = await import("posthog-js");
      posthog.init(key, {
        api_host: "/ingest",
        ui_host: "https://eu.posthog.com",
        defaults: "2026-08-30",
        persistence: "memory",
        person_profiles: "never",
        capture_pageview: "history_change",
        capture_pageleave: true,
        autocapture: true,
        mask_all_text: true,
        mask_all_element_attributes: true,
        disable_session_recording: true,
        disable_surveys: true,
        disable_product_tours: true,
        disable_conversations: true,
        disable_web_experiments: true,
        // Erreurs du navigateur (pages mesurées seulement — même filtre) : lues
        // par la routine de correction des bugs (docs/routine-bugs.md).
        capture_exceptions: true,
        // Clics qui ne font rien (bouton muet, page bloquée) : remplace
        // l'enregistrement d'écran, texte masqué comme pour autocapture.
        capture_dead_clicks: true,
        // Vitesse réelle chez les visiteurs (2026-12-30) : quatre chiffres
        // (LCP, INP, CLS, FCP), pages publiques seulement (privacy.ts).
        capture_performance: { web_vitals: true, network_timing: false, web_vitals_attribution: false },
        advanced_disable_flags: true,
        respect_dnt: true,
        // Revérifié à chaque envoi : l'appareil peut être marqué après le chargement.
        before_send: (event) => (isExcludedDevice() ? null : scrubEvent(event, window.location.pathname)),
      });
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
      for (const error of early.slice(0, 5)) posthog.captureException(error);
      posthogReady(posthog);
    } catch {
      // La mesure d'audience ne doit jamais casser le site.
    }
  };
  const whenIdle = () =>
    "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 4000 }) : setTimeout(start, 1500);
  if (document.readyState === "complete") whenIdle();
  else window.addEventListener("load", whenIdle, { once: true });
}
