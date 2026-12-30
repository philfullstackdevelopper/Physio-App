"use client";

// Un conseil, montré une seule fois au bon moment, à un patient qui découvre
// l'appli (Philippe, 2026-12-30) : commencer la séance, valider l'exercice,
// écrire à son kiné. Même lumière et même bulle que la visite de la démo. Rien
// n'est bloqué ni défilé : si le bouton n'est pas à l'écran, rien ne s'affiche.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { PAD, placeBubble, reachable } from "@/lib/ui/pointer";

const TARGETS = {
  start: '[data-tip="start"]',
  done: '[data-guide="exercise-done"]',
  message: 'a[href="/patient/messages"]',
} as const;

export default function FirstTip({ id, owner }: { id: keyof typeof TARGETS; owner: string }) {
  const t = useTranslations("patient.firstTips");
  const [lit, setLit] = useState(false);
  const [over, setOver] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  // Retenu sur cet appareil, par patient : un conseil fermé ne revient pas.
  const key = `conseil-${id}-${owner}`;

  useEffect(() => {
    if (over) return;
    try {
      if (localStorage.getItem(key)) return;
    } catch {
      return; // Sans mémoire, le conseil reviendrait à chaque page.
    }
    let frame = 0;
    let lastSearch = 0;
    let el: Element | null = null;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastSearch > 150) {
        lastSearch = now;
        el = [...document.querySelectorAll(TARGETS[id])].find(reachable) ?? null;
        setLit(!!el);
      }
      const h = ring.current;
      if (!el || !h || !bubble.current) return;
      const r = el.getBoundingClientRect();
      h.style.transform = `translate(${r.left - PAD}px, ${r.top - PAD}px)`;
      h.style.width = `${r.width + PAD * 2}px`;
      h.style.height = `${Math.min(r.height + PAD * 2, window.innerHeight - 8 - r.top + PAD)}px`;
      h.style.borderRadius = `calc(${getComputedStyle(el).borderTopLeftRadius || "0px"} + ${PAD}px)`;
      placeBubble(bubble.current, arrow.current, el);
    };
    // Vu : il a touché le bouton, fermé la bulle, ou changé de page.
    const onClick = (e: MouseEvent) => {
      const hit = e.target as Element | null;
      if (!bubble.current || !hit?.closest(`${TARGETS[id]},a[href],[data-tip-close]`)) return;
      try {
        localStorage.setItem(key, "1");
      } catch {
        /* stockage indisponible */
      }
      setLit(false);
      setOver(true);
    };
    frame = requestAnimationFrame(tick);
    window.addEventListener("click", onClick, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("click", onClick, true);
    };
  }, [id, key, over]);

  if (!lit || over) return null;
  return createPortal(
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <div ref={ring} className="absolute left-0 top-0">
        <span className="demo-guide-ring absolute inset-0 rounded-[inherit]" />
      </div>
      <div ref={bubble} className="demo-guide-bubble pointer-events-auto absolute left-0 top-0 w-64 max-w-[calc(100vw-1.25rem)] rounded-xl bg-surface p-3.5 text-ink">
        <span ref={arrow} aria-hidden className="absolute left-0 top-0 h-3 w-3 rounded-[2px] bg-surface" style={{ display: "none" }} />
        <div className="flex items-start justify-between gap-2">
          <p role="status" className="text-[15px] font-medium leading-snug">{t(id)}</p>
          <button type="button" data-tip-close="" aria-label={t("close")} className="-m-1.5 shrink-0 rounded-full p-2 text-muted hover:bg-app-bg hover:text-ink">
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
