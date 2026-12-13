"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { PHONE_FORMAT_QUERY } from "@/lib/phoneFormat";

// Même requête que la variante `phone-land` (app/globals.css).
const PHONE_LAND_QUERY = "(orientation: landscape) and (max-height: 500px) and (pointer: coarse)";
const QUERIES = [PHONE_FORMAT_QUERY, PHONE_LAND_QUERY];

function subscribe(onChange: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

const shown = () => !window.matchMedia(PHONE_FORMAT_QUERY).matches || window.matchMedia(PHONE_LAND_QUERY).matches;

/**
 * Pour un bloc lourd DÉJÀ caché sur téléphone par son parent
 * (`max-sm:hidden phone-land:block`) : ne le construit pas du tout tant qu'il
 * est caché (vitesse, 2026-12-13 — plus d'un tiers de l'accueil était fabriqué
 * pour rien à chaque retour sur la page). Aucun changement visible ; le bloc
 * apparaît dès que le téléphone est tourné à l'horizontale.
 */
export default function SkipOnPhone({ children }: { children: ReactNode }) {
  return useSyncExternalStore(subscribe, shown, () => true) ? children : null;
}
