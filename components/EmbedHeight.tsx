"use client";

import { useEffect } from "react";

/** Calculateur intégré sur un autre site (app/embed/[tool]) : envoie sa
 *  hauteur à la page qui l'accueille, pour que le cadre s'ajuste (le code
 *  proposé dans components/EmbedCode.tsx écoute ce message). */
export default function EmbedHeight() {
  useEffect(() => {
    if (window.self === window.top) return;
    const send = () => window.parent.postMessage({ easyphysioHeight: Math.ceil(document.documentElement.scrollHeight) }, "*");
    send();
    const ro = new ResizeObserver(send);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);
  return null;
}
