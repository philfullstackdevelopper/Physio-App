"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades a section up into place the first time it scrolls into view.
 *  `delay` staggers siblings; it never re-triggers on scroll-back.
 *
 *  Même mouvement qu'avant (0,6 s, monte de 24 px, déclenché 80 px après
 *  l'entrée à l'écran), mais en CSS au lieu de la bibliothèque motion : les
 *  guides et les pages qui n'utilisent que ce composant ne la chargent plus
 *  (audit vitesse du 2026-11-25). */
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Vitesse (2026-12-15, Lighthouse téléphone 52/100, affichage du plus grand
  // élément retardé de 3,4 s) : le contenu n'est plus caché dans la page
  // envoyée par le serveur. Il ne l'est qu'après le chargement des scripts, et
  // seulement s'il est encore sous l'écran : ce qui est déjà visible s'affiche
  // tout de suite, le reste garde son apparition au défilement.
  const [state, setState] = useState<"static" | "hidden" | "shown">("static");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "-80px" },
    );
    // Un minuteur : pas de mise à jour d'état directement dans l'effet.
    const id = window.setTimeout(() => {
      setState("hidden");
      io.observe(el);
    }, 0);
    return () => {
      window.clearTimeout(id);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={
        state === "static"
          ? undefined
          : {
              opacity: state === "shown" ? 1 : 0,
              transform: state === "shown" ? "none" : "translateY(24px)",
              transition: `opacity 0.6s ${EASE} ${delay}s, transform 0.6s ${EASE} ${delay}s`,
            }
      }
    >
      {children}
    </div>
  );
}
