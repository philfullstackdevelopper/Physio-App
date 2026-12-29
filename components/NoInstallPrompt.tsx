"use client";

import { useEffect } from "react";

/** Android propose de lui-même « Installer l'application » : plus proposé
 *  (Philippe, 2026-12-30), la vraie appli arrive dans les magasins. */
export default function NoInstallPrompt() {
  useEffect(() => {
    const stop = (e: Event) => e.preventDefault();
    window.addEventListener("beforeinstallprompt", stop);
    return () => window.removeEventListener("beforeinstallprompt", stop);
  }, []);
  return null;
}
