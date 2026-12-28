"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const noop = () => () => {};

/** Faux sur le serveur et pendant le tout premier affichage, vrai ensuite. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}

// Les écrans de Clerk (inscription, connexion) n'affichent pas la même chose
// que le serveur quand Clerk est déjà chargé au moment où la page se met en
// route : React jetait alors toute la page et la redessinait (l'écran
// clignotait — 2026-12-28). On ne les pose donc qu'une fois la page en route.
export default function AfterHydration({ children, fallback }: { children: ReactNode; fallback: ReactNode }) {
  return useHydrated() ? children : fallback;
}
