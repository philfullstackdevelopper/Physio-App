"use client";

import { useEffect } from "react";

/** Calculateur intégré sur un autre site (app/embed/[tool]) : envoie sa
 *  hauteur à la page qui l'accueille, pour que le cadre s'ajuste (le code
 *  proposé dans components/EmbedCode.tsx écoute ce message). */
export default function EmbedHeight() {
  useEffect(() => {
    if (window.self === window.top) return;
    // Hauteur du contenu (<main>), pas du document : celui-ci fait au moins
    // la hauteur du cadre, qui ne pourrait alors jamais rétrécir.
    const main = document.querySelector("main");
    if (!main) return;
    const send = () => window.parent.postMessage({ easyphysioHeight: Math.ceil(main.getBoundingClientRect().height) + 2 }, "*");
    send();
    const ro = new ResizeObserver(send);
    ro.observe(main);
    return () => ro.disconnect();
  }, []);
  return null;
}
