"use client";

// Visite guidée de la démo : un seul bouton en évidence à la fois (Philippe,
// 2026-12-29). Le reste de l'écran s'assombrit légèrement mais reste
// utilisable : on peut toujours cliquer ailleurs, la visite suit.
// Étapes et avancement : lib/demo/guide.ts.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { GUIDE, closeGuideEnd, guideJump, guideLeaving, skipGuide, type GuideSide, type GuideState } from "@/lib/demo/guide";
import { DEMO_SIGNUP_HREF, useDemoOffer } from "@/components/DemoSignupInvite";
import { DEMO_INTENT_KEY } from "@/lib/signup/demoIntent";
import { track } from "@/lib/analytics/track";

/** Avant de montrer un chemin de repli, puis « Reprendre » (ms). */
const DETOUR_AFTER = 900;
const LOST_AFTER = 3000;
const PAD = 6;
const GAP = 14;

const center = (r: DOMRect) => [r.left + r.width / 2, r.top + r.height / 2] as const;

/** Le bouton est-il vraiment sous le doigt (à l'écran, pas sous une fenêtre) ? */
function reachable(el: Element) {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const hit = document.elementFromPoint(...center(r));
  return !!hit && el.contains(hit);
}

function findTarget(selector: string, scrolled: Set<Element>): Element | null {
  const all = [...document.querySelectorAll(selector)];
  const now = all.find(reachable);
  if (now) return now;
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

function GuidePointer({ side, step }: { side: GuideSide; step: number }) {
  const t = useTranslations("demo.guide");
  const router = useRouter();
  const patientOpen = useSearchParams().get("patient");
  const current = GUIDE[side][step];
  const [mode, setMode] = useState<Mode>("wait");
  const hole = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);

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
    const show = (next: Mode) => {
      if (next !== shown) setMode((shown = next));
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastSearch > 120) {
        lastSearch = now;
        el = elsewhere ? null : findTarget(current.target, scrolled);
        if (el) {
          missingSince = now;
          show("target");
        } else if (guideLeaving()) {
          missingSince = now;
          show("wait");
        } else {
          const missing = now - missingSince;
          if (current.skipIfGone && missing > DETOUR_AFTER) return guideJump(side, step + 1);
          if (!elsewhere && missing > DETOUR_AFTER) {
            for (const via of current.via ?? []) if ((el = findTarget(via, scrolled))) break;
          }
          show(el ? "detour" : missing > LOST_AFTER ? "lost" : "wait");
        }
      }
      const h = hole.current;
      const b = bubble.current;
      if (!h || !b || !el) return;
      const r = el.getBoundingClientRect();
      h.style.transform = `translate(${r.left - PAD}px, ${r.top - PAD}px)`;
      h.style.width = `${r.width + PAD * 2}px`;
      // Barre du bas (téléphone) : le cadre et le point de contact restent dans l'écran.
      const low = r.bottom + 28 > window.innerHeight;
      h.style.height = `${Math.min(r.height + PAD * 2, window.innerHeight - 8 - r.top + PAD)}px`;
      h.toggleAttribute("data-low", low);
      h.style.borderRadius = `calc(${getComputedStyle(el).borderTopLeftRadius || "0px"} + ${PAD}px)`;
      // Bulle : dessous, sinon dessus, sinon à côté ; toujours dans l'écran.
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const w = b.offsetWidth;
      const bh = b.offsetHeight;
      const clamp = (v: number, max: number) => Math.max(10, Math.min(v, max - 10));
      let x = clamp(r.left + r.width / 2 - w / 2, vw - w);
      let y: number;
      if (r.bottom + PAD + GAP + bh < vh - 10) y = r.bottom + PAD + GAP;
      else if (r.top - PAD - GAP - bh > 10) y = r.top - PAD - GAP - bh;
      else {
        y = clamp(r.top + r.height / 2 - bh / 2, vh - bh);
        x = r.left - PAD - GAP - w > 10 ? r.left - PAD - GAP - w : clamp(r.right + PAD + GAP, vw - w);
      }
      if (current.low) y = clamp((el.closest('[role="dialog"]')?.getBoundingClientRect().bottom ?? vh) - bh - 12, vh - bh);
      const box = current.beside ? el.closest('[role="dialog"]')?.getBoundingClientRect() : null;
      if (box && box.right + GAP + w < vw - 10) {
        x = box.right + GAP;
        y = clamp(r.top, vh - bh);
      } else if (box) {
        // Téléphone : sous la fenêtre, au plus bas de l'écran si elle est haute.
        x = clamp(box.left + box.width / 2 - w / 2, vw - w);
        y = clamp(box.bottom + GAP, vh - bh);
      }
      b.style.transform = `translate(${x}px, ${y}px)`;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [side, step, current, patientOpen]);

  if (mode === "wait") return null;
  const lost = mode === "lost";
  return (
    <div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      {!lost && (
        <div ref={hole} className={`demo-guide-hole group absolute left-0 top-0 ${current.light ? "" : "demo-guide-dim"}`}>
          <span className="demo-guide-ring absolute inset-0 rounded-[inherit]" />
          <span className="demo-guide-tap absolute -bottom-3.5 right-1 h-7 w-7 rounded-full border-2 border-white bg-slate-950/40 shadow-md group-data-low:bottom-1" />
        </div>
      )}
      <div
        ref={bubble}
        className={`pointer-events-auto absolute max-w-[calc(100vw-1.25rem)] rounded-2xl bg-ink p-4 text-white shadow-xl ${lost ? "w-[22rem] bottom-5 left-1/2 -translate-x-1/2 max-sm:bottom-[calc(5.75rem+env(safe-area-inset-bottom))]" : "left-0 top-0 w-72"}`}
      >
        <p role="status" className="text-[15px] font-medium leading-snug">
          {lost ? t("lost") : mode === "detour" ? t(current.detour ? `${side}.${current.detour}` : "detour") : t(`${side}.${current.id}`)}
        </p>
        <div className="mt-2.5 flex items-center justify-between gap-3 whitespace-nowrap text-xs text-white/75">
          <span className="tabular-nums">{t("count", { n: step + 1, total: GUIDE[side].length })}</span>
          <span className="flex items-center gap-3">
            <button type="button" onClick={() => skipGuide(side)} className="rounded py-1 underline-offset-2 hover:text-white hover:underline">
              {t("skip")}
            </button>
            {lost && (
              <button type="button" onClick={() => router.push(current.home)} className="rounded-full bg-amber-400 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-300">
                {t("resume")}
              </button>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}

function GuideEnd({ side }: { side: GuideSide }) {
  const t = useTranslations("demo.guide");
  const tShell = useTranslations("demo.shell");
  const offer = useDemoOffer();
  const other: GuideSide = side === "kine" ? "patient" : "kine";
  return (
    <div
      role="region"
      aria-label={t(`end.${side}.title`)}
      className="demo-guide-end fixed bottom-5 right-5 z-[80] w-[22rem] rounded-2xl bg-surface p-5 shadow-2xl ring-1 ring-line max-sm:inset-x-3 max-sm:bottom-[calc(5.5rem+env(safe-area-inset-bottom))] max-sm:w-auto"
    >
      <p role="status" className="text-lg font-semibold leading-snug text-ink">{t(`end.${side}.title`)}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(`end.${side}.text`)}</p>
      <Link
        href={DEMO_SIGNUP_HREF}
        prefetch
        onClick={() => {
          try {
            if (side === "kine") sessionStorage.setItem(DEMO_INTENT_KEY, "patient");
          } catch {
            /* stockage indisponible */
          }
          track("demo_inscription", { espace: side, depuis: "guide" });
        }}
        className="mt-4 flex w-full items-center justify-center rounded-full bg-brand py-3 text-[15px] font-semibold text-white hover:bg-brand-dark"
      >
        {tShell("signup")}
      </Link>
      <p className="mt-2 text-center text-xs text-muted">{offer}</p>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 text-sm font-medium">
        <Link href={`/demo/${other}`} onClick={() => closeGuideEnd(side)} className="text-brand hover:underline">
          {tShell("seeOtherSide", { side: other })}
        </Link>
        <button type="button" onClick={() => closeGuideEnd(side)} className="text-muted hover:text-ink">
          {t("explore")}
        </button>
      </div>
    </div>
  );
}

export default function DemoGuide({ side, state }: { side: GuideSide; state: GuideState }) {
  if (state.status === "on") return createPortal(<GuidePointer key={`${side}-${state.step}`} side={side} step={state.step} />, document.body);
  if (state.status === "end") return createPortal(<GuideEnd side={side} />, document.body);
  return null;
}
