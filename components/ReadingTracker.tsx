"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { isReading, readPercent, sectionReached } from "@/lib/analytics/reading";
import { track } from "@/lib/analytics/track";

// Jusqu'où un article public est lu (guides, fiches d'exercices, pages
// des autres langues). À poser dans <article> ou <main>, juste APRÈS le texte : sa place marque la fin de la lecture
// (ni sources, ni « À lire aussi », ni pied de page).
//
// PostHog mesure déjà le défilement, mais sur la page entière, et son temps
// compte les onglets oubliés (un visiteur à 2 h 13). Ici : texte seul, et temps
// où le visiteur est là. Des nombres seulement, rien n'est stocké sur
// l'appareil ; mêmes règles que le reste (lib/analytics/privacy.ts).
//
// Un envoi chaque fois que la page est cachée ou quittée, s'il y a du nouveau :
// pour une visite (« vue »), garder le plus grand (scripts/lecture-articles.mjs).
const GESTURES = ["scroll", "pointerdown", "pointermove", "touchstart", "keydown"] as const;

export default function ReadingTracker() {
  const end = useRef<HTMLSpanElement>(null);
  const page = usePathname();

  useEffect(() => {
    const marker = end.current;
    const article = marker?.closest("article, main");
    if (!marker || !article) return;
    const headings = [...article.querySelectorAll("h2")].filter((h) => h.compareDocumentPosition(marker) & Node.DOCUMENT_POSITION_FOLLOWING);
    const video = document.querySelector<HTMLVideoElement>("main video");

    const vue = Math.random().toString(36).slice(2, 10);
    let percent = 0;
    let section = 0;
    let seconds = 0;
    let videoSeconds = 0;
    let sentSeconds = 0;
    let lastGesture = Date.now();

    const measure = () => {
      const h = window.innerHeight;
      percent = Math.max(percent, readPercent(article.getBoundingClientRect().top, marker.getBoundingClientRect().top, h));
      section = Math.max(section, sectionReached(headings.map((x) => x.getBoundingClientRect().top), h));
    };
    const gesture = () => {
      lastGesture = Date.now();
    };
    // Une mesure par seconde suffit, et ne ralentit pas le défilement.
    const timer = setInterval(() => {
      if (!isReading(document.visibilityState === "visible", Date.now(), lastGesture)) return;
      seconds += 1;
      measure();
      if (video && !video.paused) {
        const r = video.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) videoSeconds += 1;
      }
    }, 1000);

    const send = () => {
      if (seconds === sentSeconds) return;
      sentSeconds = seconds;
      track(
        "article_lu",
        { page, vue, pourcent: percent, secondes: seconds, partie: section, parties: headings.length, ...(video ? { video_secondes: videoSeconds } : {}) },
        // Un téléphone peut fermer la page juste après : envoi immédiat.
        { send_instantly: true, transport: "sendBeacon" },
      );
    };
    const hidden = () => {
      if (document.visibilityState === "hidden") send();
    };

    GESTURES.forEach((e) => window.addEventListener(e, gesture, { passive: true }));
    document.addEventListener("visibilitychange", hidden);
    window.addEventListener("pagehide", send);
    return () => {
      send();
      clearInterval(timer);
      GESTURES.forEach((e) => window.removeEventListener(e, gesture));
      document.removeEventListener("visibilitychange", hidden);
      window.removeEventListener("pagehide", send);
    };
  }, [page]);

  return <span ref={end} aria-hidden className="block" />;
}
