"use client";

import { useState, type ReactNode } from "react";

/** Pastille dont l'explication s'ouvre au toucher (et reste au survol sur ordinateur). */
export default function HintChip({ hint, className, children }: { hint: string; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex max-w-full">
      <button type="button" title={hint} aria-expanded={open} onClick={() => setOpen((o) => !o)} onBlur={() => setOpen(false)} className={className}>
        {children}
      </button>
      {open && (
        <span role="status" className="absolute left-0 top-full z-30 mt-1 w-64 max-w-[80vw] rounded-xl border border-line bg-surface p-3 text-left text-xs font-normal leading-relaxed text-ink shadow-soft">
          {hint}
        </span>
      )}
    </span>
  );
}
