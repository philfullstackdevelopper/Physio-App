"use client";

import { useEffect } from "react";

export default function GoToOffers({ label }: { label: string }) {
  useEffect(() => {
    // Venu de l'e-mail de l'appli : après le choix, « Revenir dans l'appli ».
    document.cookie = "ep_from_app=1; path=/patient; max-age=86400; samesite=lax; secure";
    window.location.replace("/patient/suivi");
  }, []);
  return (
    // Vrai chargement de page, comme la redirection.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/patient/suivi" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
      {label}
    </a>
  );
}
