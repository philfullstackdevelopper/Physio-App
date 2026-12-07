"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics/track";
import { knownRef } from "@/lib/analytics/referral";

// Accueil : compte les arrivées par un lien ?ref=… connu (ex. « Vous êtes
// kiné ? » de l'espace patient). PostHog retire les paramètres des adresses
// (lib/analytics/privacy.ts), d'où cet événement à part, avec la seule
// étiquette fixe. Une seule fois par chargement de page.
export default function ReferralTracker() {
  useEffect(() => {
    const ref = knownRef(new URLSearchParams(window.location.search).get("ref"));
    if (!ref) return;
    // PostHog s'initialise juste avant (instrumentation-client.ts) ; petit
    // délai par sécurité.
    const id = window.setTimeout(() => track("arrivee_par_lien", { ref }), 500);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}
