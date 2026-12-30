"use client";

import { useEffect } from "react";

export default function GoToOffers({ label }: { label: string }) {
  useEffect(() => window.location.replace("/patient/suivi"), []);
  return (
    // Vrai chargement de page, comme la redirection.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a href="/patient/suivi" className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white">
      {label}
    </a>
  );
}
