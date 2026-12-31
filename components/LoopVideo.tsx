"use client";

import { useEffect, useRef } from "react";

// Courte vidéo muette en boucle pour la landing (exécutions filmées avec
// Jules, extraits dans public/videos-demo/). Ne se charge et ne joue que
// lorsqu'elle est à l'écran ; avec « réduire les animations », seule l'image
// fixe (poster) s'affiche.
//
// Téléphone (2026-11-01, Philippe : « elles ne jouent pas ») : un téléphone ne
// lance seule qu'une vidéo MUETTE. React n'écrit pas l'attribut `muted` dans
// la page rendue par le serveur : on le force ici avant de lancer la lecture.
// Si le téléphone refuse quand même (mode économie d'énergie de l'iPhone), la
// vidéo repart au premier toucher de l'écran.
// Dans un bandeau qui défile (data-loop-group), on surveille le bandeau
// entier : toutes ses vidéos tournent dès qu'il est à l'écran, sinon chacune
// ne commençait à charger qu'en entrant et passait en image fixe.
// Elles ne démarrent qu'après le chargement de la page et un premier geste
// du visiteur (ou 6 s), voir plus bas.
export default function LoopVideo({ src, poster, className, label, controls }: { src: string; poster: string; className?: string; label: string; /** Boutons lecture et plein écran (fiches d'exercices). */ controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute("muted", "");

    let visible = false;
    let waitingForTouch = false;
    const retry = () => {
      waitingForTouch = false;
      if (visible) v.play().catch(() => {});
    };
    const tryPlay = () => {
      v.play().catch(() => {
        if (waitingForTouch) return;
        waitingForTouch = true;
        document.addEventListener("touchend", retry, { once: true, passive: true });
        document.addEventListener("pointerdown", retry, { once: true, passive: true });
      });
    };

    const group = v.closest("[data-loop-group]");
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) tryPlay();
        else v.pause();
      },
      { threshold: 0 },
    );

    // Dans un bandeau, les 12 vidéos tournaient en même temps alors qu'on en
    // voit 2 ou 3 : un téléphone y passait un tiers de son processeur (vitesse,
    // 2026-12-13). Une vidéo ENTIÈREMENT chargée est mise en pause hors de
    // l'écran et repart dès qu'elle entre (sous le bord fondu du bandeau). Tant
    // qu'elle charge, on la laisse tourner : jamais d'image figée à l'entrée.
    let onScreen = true;
    const loaded = () => v.duration > 0 && v.buffered.length > 0 && v.buffered.end(v.buffered.length - 1) >= v.duration - 0.1;
    const rest = () => {
      if (!onScreen && loaded()) v.pause();
    };
    const own = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!onScreen) rest();
      else if (visible && v.paused) tryPlay();
    });
    // Vitesse (audit du 2026-12-09, Lighthouse téléphone 39/100) : le bandeau
    // est dans le premier écran, ses 6 vidéos (≈ 5 Mo) se chargeaient en même
    // temps que la page et la ralentissaient (affichage du contenu à 6,6 s).
    // On attend la fin du chargement de la page, plus un court délai, avant de
    // les lancer : le visiteur voit d'abord l'image fixe (poster), identique.
    // Vitesse (2026-12-15, Lighthouse téléphone 52/100, 11 Mo téléchargés
    // dont 9 Mo de vidéos) : elles partent au premier geste du visiteur
    // (défilement, toucher, souris), ou peu après le chargement s'il ne bouge
    // pas. Jusque-là, l'image fixe (poster), identique.
    let timer: ReturnType<typeof setTimeout> | undefined;
    let started = false;
    const gestures = ["scroll", "touchstart", "pointerdown", "pointermove", "keydown"] as const;
    const go = () => {
      if (started) return;
      started = true;
      clearTimeout(timer);
      gestures.forEach((e) => window.removeEventListener(e, go));
      io.observe(group ?? v);
      if (!group) return;
      own.observe(v);
      v.addEventListener("progress", rest);
      v.addEventListener("timeupdate", rest);
    };
    const start = () => {
      // Bandeau de l'accueil : 2 s, car c'est la première chose qu'on voit sur
      // téléphone (Philippe, 2026-12-22). La page est déjà chargée à ce moment.
      timer = setTimeout(go, group ? 2000 : 6000);
      gestures.forEach((e) => window.addEventListener(e, go, { passive: true }));
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      clearTimeout(timer);
      gestures.forEach((e) => window.removeEventListener(e, go));
      window.removeEventListener("load", start);
      io.disconnect();
      own.disconnect();
      v.removeEventListener("progress", rest);
      v.removeEventListener("timeupdate", rest);
      document.removeEventListener("touchend", retry);
      document.removeEventListener("pointerdown", retry);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      controls={controls}
      playsInline
      preload="none"
      aria-label={label}
      className={className}
    />
  );
}
