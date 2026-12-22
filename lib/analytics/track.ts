// Actions clés envoyées à PostHog sous un nom clair (Philippe, 2026-11-04),
// pour les entonnoirs, les alertes et les messages Discord. Jamais de nom,
// d'e-mail ni d'identifiant dans les propriétés : seulement des catégories.
// Sans clé PostHog (posthog non chargé), ne fait rien.

import { withPosthog } from "./posthogClient";

export type TrackedEvent =
  | "liste_attente_inscription" // { role: "kine" | "patient" }
  | "demo_ouverte" // { espace: "kine" | "patient" }
  | "demo_inscription" // « Créer mon compte » dans la démo { espace, depuis: "pastille" | "fin_visite" }
  | "seance_creee"
  | "seance_modifiee"
  | "seance_ajustee_patient"
  | "calculateur_utilise"; // { outil: "fami" | "refund" | "cotation" | "carpimko", integre: boolean }

export function track(event: TrackedEvent, props: Record<string, string | number | boolean> = {}) {
  const demo = window.location.pathname.startsWith("/demo");
  withPosthog((posthog) => posthog.capture(event, { ...props, demo }));
}
