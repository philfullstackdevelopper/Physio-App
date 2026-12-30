"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export type MenuLink = { href: string; label: string; small?: boolean; rel?: string };

/** Menu des pages publiques sur téléphone : tout ce qui se trouvait plus bas dans la
 *  page (comparaison, tarifs, questions…), plus la langue et les pages légales. */
export default function PhoneHomeMenu({ links }: { links: MenuLink[] }) {
  const t = useTranslations("home.header");
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const trigger = button.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);
  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("menu")}
        aria-expanded={open}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-700 active:bg-slate-200/60 sm:hidden"
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} />
      </button>
      {open &&
        createPortal(
          <div
            ref={panel}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={t("menu")}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-[#f6f8fd] px-6 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-[calc(0.75rem+env(safe-area-inset-top))] outline-none sm:hidden"
          >
            <button type="button" onClick={close} aria-label={t("closeMenu")} className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-full text-slate-700">
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
            <nav className="flex flex-1 flex-col">
              {links.filter((l) => !l.small).map((l) => (
                <Link key={l.href} href={l.href} rel={l.rel} onClick={close} className="border-b border-slate-200 py-3 text-lg font-medium text-slate-900">
                  {l.label}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher className="mt-5 self-start" />
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-slate-600">
              {links.filter((l) => l.small).map((l) => (
                <Link key={l.href} href={l.href} onClick={close} prefetch={false} className="py-1">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
