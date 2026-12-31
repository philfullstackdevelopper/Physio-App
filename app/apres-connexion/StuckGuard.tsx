"use client";

import { useEffect } from "react";

// Filet de sécurité (31/12/2026, vu sur l'iPhone de Philippe) : si l'écran
// « Connexion en cours » est encore là au bout de 8 secondes sans avoir reçu
// sa destination, on redemande la page en entier, une seule fois par minute.
// Posé dans le layout, donc actif aussi pendant l'écran d'attente (loading.tsx).
// Quand la destination est connue, ClientRedirect s'occupe lui-même de réessayer.
const KEY = "ep-apres-connexion-retry";

export default function StuckGuard() {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (document.querySelector("[data-redirecting]")) return;
      try {
        if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 60_000) return;
        sessionStorage.setItem(KEY, String(Date.now()));
      } catch {
        return; // sans mémoire, on ne risque pas de recharger en boucle
      }
      window.location.reload();
    }, 8000);
    return () => clearTimeout(timer);
  }, []);
  return null;
}
