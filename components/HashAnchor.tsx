"use client";

import { useEffect } from "react";

/**
 * Accueil ouvert sur une section (« /#faq », « /#tarifs » depuis une autre
 * page) : les blocs mis à l'échelle (FitToViewport) changent de hauteur juste
 * après l'affichage, et la section visée se retrouvait cachée ~170 px trop
 * haut (vitesse, 2026-12-13). On la remet en place tant que la page bouge,
 * pendant une seconde et demie au plus, et jamais si la personne a défilé.
 */
export default function HashAnchor() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;

    // Téléphone : la section est seule à l'écran (PhoneHomePages), on reste en haut.
    const phone = window.matchMedia("(width < 40rem)").matches;
    const align = () => (phone ? window.scrollTo({ top: 0, behavior: "instant" }) : target.scrollIntoView({ behavior: "instant", block: "start" }));
    const ro = new ResizeObserver(align);
    const stop = () => {
      ro.disconnect();
      window.clearTimeout(timer);
      for (const e of USER_MOVES) window.removeEventListener(e, stop);
    };
    const timer = window.setTimeout(stop, 1500);
    for (const e of USER_MOVES) window.addEventListener(e, stop, { passive: true });
    ro.observe(document.body);
    return stop;
  }, []);
  return null;
}

const USER_MOVES = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
