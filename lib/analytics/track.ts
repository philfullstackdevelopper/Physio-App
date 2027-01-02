// Actions clés envoyées à PostHog sous un nom clair (Philippe, 2026-11-04),
// pour les entonnoirs, les alertes et les messages Discord. Jamais de nom,
// d'e-mail ni d'identifiant dans les propriétés : seulement des catégories.
// Sans clé PostHog (posthog non chargé), ne fait rien.

import type { CaptureOptions } from "posthog-js";
import { withPosthog } from "./posthogClient.ts";

export type TrackedEvent =
  | "liste_attente_inscription" // { role: "kine" | "patient" }
  | "demo_ouverte" // { espace: "kine" | "patient", integre: boolean } — integre = petit téléphone de l'accueil
  | "demo_inscription" // inscription depuis la démo { espace, depuis: "pastille" | "fin_visite" = lien cliqué, ou un moment de lib/demo/signupExit.ts = formulaire commencé }
  | "demo_invitation" // inscription ouverte en plein écran par la démo { espace, moment: voir lib/demo/signupExit.ts, suite: "affichee" | "fermee" | "autre_espace" }
  | "demo_guide" // visite guidée { espace, etape, numero, action: "vue" | "passee" | "finie" } — étape par étape, pour voir où l'on décroche
  | "inscription_commencee" // /signup/kine : premier geste dans le formulaire { moyen: "email" | "google", source, site, page } (signupSource.ts)
  | "article_lu" // guide ou fiche d'exercice { page, vue, pourcent, secondes, partie, parties, video_secondes? } (components/ReadingTracker.tsx)
  | "seance_creee"
  | "seance_modifiee"
  | "seance_ajustee_patient"
  | "calculateur_utilise"; // { outil: "fami" | "refund" | "cotation" | "carpimko", integre: boolean }

export function track(event: TrackedEvent, props: Record<string, string | number | boolean> = {}, options?: CaptureOptions) {
  const demo = /^(\/en)?\/demo(\/|$)/.test(window.location.pathname);
  withPosthog((posthog) => posthog.capture(event, { ...props, demo }, options));
}
