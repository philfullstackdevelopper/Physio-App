"use client";

// Visite guidée de la démo : un seul bouton en évidence à la fois, par une
// lumière douce (Philippe, 2026-12-29). Rien n'est assombri ni bloqué : si le
// visiteur clique ailleurs, la bulle s'efface et il ne reste qu'une pastille
// « Reprendre la visite ».
// Étapes et avancement : lib/demo/guide.ts.
// Présentation reprise de driver.js (licence MIT, © Kamran Ahmed) : lumière qui
// glisse d'un bouton au suivant, bulle blanche avec une flèche.

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { GUIDE, closeGuideEnd, guideCount, guideHasNext, guideLeaving, nextChapter, setAside, skipGuide, type GuideSide, type GuideState } from "@/lib/demo/guide";
import type { DemoMoment } from "@/lib/demo/signupExit";
import { PAD, placeBubble, reachable } from "@/lib/ui/pointer";

/** Avant de montrer un chemin de repli, puis « Reprendre » (ms). */
const DETOUR_AFTER = 900;
const LOST_AFTER = 3000;
/** Glissement de la lumière vers le bouton suivant (ms). */
const GLIDE = 400;

type Box = { x: number; y: number; w: number; h: number };
/** Dernière place de la lumière : l'étape suivante en repart. */
let last: { box: Box; at: number } | null = null;

const easeInOut = (p: number) => (p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2);

function findTarget(selector: string, scrolled: Set<Element> | null): Element | null {
  const all = [...document.querySelectorAll(selector)];
  const now = all.find(reachable);
  if (now || !scrolled) return now ?? null;
  // Présent mais hors de vue : on l'amène au milieu, une seule fois.
  const hidden = all.find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && !scrolled.has(el);
  });
  if (hidden) {
    scrolled.add(hidden);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hidden.scrollIntoView({ block: "center", inline: "center", behavior: calm ? "auto" : "smooth" });
  }
  return null;
}

type Mode = "wait" | "target" | "detour" | "lost";

function GuidePointer({ side, step, aside }: { side: GuideSide; step: number; aside: boolean }) {
  const t = useTranslations("demo.guide");
  const router = useRouter();
  const patientOpen = useSearchParams().get("patient");
  const current = GUIDE[side][step];
  const [mode, setMode] = useState<Mode>("wait");
  const hole = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wanted = current.home.match(/patient=(\w+)/)?.[1];
    const elsewhere = !!wanted && wanted !== patientOpen;
    const scrolled = new Set<Element>();
    const start = performance.now();
    let missingSince = start;
    let el: Element | null = null;
    let shown: Mode = "wait";
    let lastSearch = 0;
    let frame = 0;
    let lit: Element | null = null;
    let from: Box | null = null;
    let glideStart = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (next: Mode) => {
      if (next !== shown) setMode((shown = next));
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastSearch > 120) {
        lastSearch = now;
        // Mise de côté : la page ne bouge plus toute seule, aucun autre chemin proposé.
        if (current.quietIn && document.querySelector(current.quietIn)) {
          el = null;
          missingSince = now;
          show("wait");
          return;
        }
        el = elsewhere ? null : findTarget(current.target, aside ? null : scrolled);
        if (el) {
          missingSince = now;
          show("target");
        } else if (guideLeaving()) {
          missingSince = now;
          show("wait");
        } else {
          const missing = now - missingSince;
          if (!elsewhere && !aside && missing > DETOUR_AFTER) {
            for (const via of current.via ?? []) if ((el = findTarget(via, scrolled))) break;
          }
          show(el ? "detour" : missing > LOST_AFTER ? "lost" : "wait");
        }
      }
      const h = hole.current;
      if (!h || !el) return;
      const r = el.getBoundingClientRect();
      if (el !== lit) {
        lit = el;
        from = !calm && last && now - last.at < 1200 ? last.box : null;
        glideStart = now;
      }
      // Barre du bas (téléphone) : le cadre reste dans l'écran.
      let box: Box = { x: r.left - PAD, y: r.top - PAD, w: r.width + PAD * 2, h: Math.min(r.height + PAD * 2, window.innerHeight - 8 - r.top + PAD) };
      const p = Math.min(1, (now - glideStart) / GLIDE);
      if (from && p < 1) {
        const [a, z, k] = [from, box, easeInOut(p)];
        const mix = (u: number, v: number) => u + (v - u) * k;
        box = { x: mix(a.x, z.x), y: mix(a.y, z.y), w: mix(a.w, z.w), h: mix(a.h, z.h) };
      }
      last = { box, at: now };
      h.style.transform = `translate(${box.x}px, ${box.y}px)`;
      h.style.width = `${box.w}px`;
      h.style.height = `${box.h}px`;
      h.style.borderRadius = `calc(${getComputedStyle(el).borderTopLeftRadius || "0px"} + ${PAD}px)`;
      const b = bubble.current;
      if (!b) return;
      placeBubble(b, arrow.current, el, current.low ? el.closest('[role="dialog"]')?.getBoundingClientRect().bottom ?? window.innerHeight : null);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [side, step, current, patientOpen, aside]);

  // La suite est à l'écran : on la montre. Sinon, on ramène au bon endroit.
  const resume = () => {
    const near = [current.target, ...(current.via ?? [])].some((s) => findTarget(s, null));
    setAside(side, false);
    if (!near || mode === "lost") router.push(current.home);
  };

  const { n, total } = guideCount(side, step);
  const count = <span className="tabular-nums">{t("count", { n, total })}</span>;
  const quit = (
    <button type="button" onClick={() => skipGuide(side)} aria-label={t("skip")} title={t("skip")} className="-m-1.5 shrink-0 rounded-full p-2 text-muted hover:bg-app-bg hover:text-ink">
      <X className="h-4 w-4" strokeWidth={2} />
    </button>
  );
  const lit = mode === "target" || mode === "detour";
  const pill = aside || mode === "lost";
  if (!lit && !pill) return null;
  return (
    <div data-guide-ui className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {lit && (
        <div ref={hole} className="demo-guide-hole absolute left-0 top-0">
          <span className={`demo-guide-ring absolute inset-0 rounded-[inherit] ${aside ? "demo-guide-calm" : ""}`} />
        </div>
      )}
      {pill ? (
        // Fenêtre ouverte ou séance en cours : la pastille attend (elle couvrait
        // « Terminer la séance », 2026-12-30).
        <div key="pill" className="demo-guide-pill pointer-events-auto absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-surface py-1.5 pl-1.5 pr-3 text-xs text-muted max-sm:bottom-[calc(5.75rem+env(safe-area-inset-bottom))] [body:has([aria-modal=true])_&]:hidden [body:has([data-guide=quit-session])_&]:hidden">
          <button type="button" onClick={resume} className="rounded-full bg-amber-400 px-3.5 py-2 font-semibold text-slate-950 hover:bg-amber-300">
            {t("resume")}
          </button>
          {count}
          {quit}
        </div>
      ) : (
        <div key="bubble" ref={bubble} className="demo-guide-bubble pointer-events-auto absolute left-0 top-0 w-64 max-w-[calc(100vw-1.25rem)] rounded-xl bg-surface p-3.5 text-ink">
          <span ref={arrow} aria-hidden className="absolute left-0 top-0 h-3 w-3 rounded-[2px] bg-surface" style={{ display: "none" }} />
          <div className="flex items-start justify-between gap-2">
            <p role="status" className="text-[15px] font-medium leading-snug">
              {mode === "detour" ? t(current.detour ? `${side}.${current.detour}` : "detour") : t(`${side}.${current.id}`)}
            </p>
            {quit}
          </div>
          <div className="mt-2.5 flex items-center gap-3 text-xs text-muted">
            <span aria-hidden className="flex flex-1 gap-1">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className={`h-1 flex-1 rounded-full ${i < n ? "bg-amber-400" : "bg-line"}`} />
              ))}
            </span>
            {count}
          </div>
        </div>
      )}
    </div>
  );
}

/** Le temps de voir le résultat à l'écran (semaine remplie, messages ouverts)
 *  avant la suite (ms). */
const END_AFTER: Record<GuideSide, number> = { kine: 1400, patient: 2600 };

/** Fin d'un chapitre. Après la séance de Hugo et à la toute fin, l'inscription
 *  s'ouvre en plein écran ; entre les deux, la visite continue sans interrompre
 *  (Philippe, 2027-01-02). Le chapitre suivant est lancé AVANT de partir : au
 *  retour, par la croix ou par le bouton du navigateur, la visite est déjà là. */
function GuideEnd({ side, step, onSignup }: { side: GuideSide; step: number; onSignup: (moment: DemoMoment) => void }) {
  const open = useEffectEvent(() => {
    const more = guideHasNext(side, step);
    if (more) nextChapter(side);
    else closeGuideEnd(side);
    if (!more) onSignup(side === "kine" ? "fin" : "finPatient");
    else if (GUIDE[side][step].chapter === 1) onSignup("hugo");
  });
  useEffect(() => {
    const wait = window.setTimeout(() => open(), END_AFTER[side]);
    return () => window.clearTimeout(wait);
  }, [side]);
  return null;
}

export default function DemoGuide({ side, state, onSignup }: { side: GuideSide; state: GuideState; onSignup: (moment: DemoMoment) => void }) {
  if (state.status === "on") return createPortal(<GuidePointer key={`${side}-${state.step}`} side={side} step={state.step} aside={!!state.aside} />, document.body);
  if (state.status === "end") return <GuideEnd key={`${side}-${state.step}`} side={side} step={state.step} onSignup={onSignup} />;
  return null;
}
