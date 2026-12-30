"use client";

// =============================================================================
// Invitations à créer un compte, pendant la démo (Philippe, 2026-12-28 :
// presque aucun visiteur de la démo n'ouvrait l'inscription).
//
// L'offre est la vraie, rien d'inventé : gratuit pour le kiné, et gratuit pour
// ses patients jusqu'à la fin de l'offre de lancement. Après cette date, la phrase
// sur les patients disparaît toute seule. Deux moments :
//  - DemoSignupDialog : le visiteur vient de faire quelque chose d'utile
//    (enregistrer une séance, écrire à un patient…) et la démo ne garde rien ;
//  - DemoSignupCard : après quelques écrans, petite carte qui ne bloque rien.
// Chacune une seule fois par visite (components/DemoShell.tsx). Jamais de
// promesse que le travail fait dans la démo sera repris dans le compte.
// =============================================================================

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import type { Locale } from "@/i18n/locales";

/** Inscription kiné : la démo s'adresse aux kinés, même côté patient. */
export const DEMO_SIGNUP_HREF = "/signup/kine";

/** Ce que le visiteur était en train de faire : choisit le titre. */
export type InviteTopic = "seance" | "patient" | "exercice" | "message" | "revenus" | "patientSide" | "visite";

/** « Gratuit pour vous. Gratuit aussi pour vos patients jusqu'au 31 mars 2027… » */
export function useDemoOffer(): string {
  const t = useTranslations("demo.invite");
  const locale = useLocale() as Locale;
  return firstMonthFreeActive() ? t("offerPilot", { date: firstMonthFreeLabel(locale) }) : t("offer");
}

function SignupLink({ embedded, onClick, className }: { embedded: boolean; onClick: () => void; className: string }) {
  const t = useTranslations("demo.shell");
  return (
    <Link
      href={DEMO_SIGNUP_HREF}
      rel="nofollow"
      prefetch={!embedded}
      // Démo affichée dans le téléphone de l'accueil : l'inscription s'ouvre
      // dans la page entière, pas dans le petit téléphone.
      target={embedded ? "_top" : undefined}
      data-demo-exit
      onClick={onClick}
      className={`flex items-center justify-center rounded-full bg-brand text-center font-semibold text-white hover:bg-brand-dark ${className}`}
    >
      {t("signup")}
    </Link>
  );
}

export function DemoSignupDialog({
  topic,
  embedded,
  onSignup,
  onClose,
}: {
  topic: InviteTopic;
  embedded: boolean;
  onSignup: () => void;
  onClose: () => void;
}) {
  const t = useTranslations("demo.invite");
  const offer = useDemoOffer();
  const titleId = useId();
  const textId = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Le focus entre dans la fenêtre, y reste, et revient où il était ensuite.
  // Échap ne ferme QUE cette fenêtre (pas celle de la démo restée derrière).
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    boxRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      e.stopImmediatePropagation();
      const items = Array.from(boxRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
      if (items.length === 0) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : (at + 1) % items.length;
      items[next].focus();
    };
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      before?.focus?.();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4" onClick={onClose}>
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={textId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto rounded-2xl bg-surface p-6 shadow-xl outline-none max-sm:p-5"
      >
        <h2 id={titleId} className="text-lg font-semibold leading-snug text-ink">
          {t(`title.${topic}`)}
        </h2>
        <div id={textId}>
          <p className="mt-2 text-sm leading-relaxed text-muted">{t("notKept")}</p>
          <p className="mt-3 text-sm font-medium leading-relaxed text-ink">{offer}</p>
        </div>
        <SignupLink embedded={embedded} onClick={onSignup} className="mt-5 w-full px-4 py-2.5 text-sm" />
        <p className="mt-2 text-center text-xs text-muted">{t("steps")}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full rounded-full py-2 text-sm font-medium text-muted hover:bg-app-bg hover:text-ink"
        >
          {t("continue")}
        </button>
      </div>
    </div>
  );
}

export function DemoSignupCard({ side, onSignup, onClose }: { side: "kine" | "patient"; onSignup: () => void; onClose: () => void }) {
  const t = useTranslations("demo.invite");
  const offer = useDemoOffer();
  return (
    <section
      aria-label={t("cardAria")}
      className="mb-2 ml-auto w-72 rounded-2xl bg-surface p-4 text-sm shadow-xl ring-1 ring-line max-sm:w-[calc(100vw-1.5rem)]"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold leading-snug text-ink">{t(side === "patient" ? "title.patientSide" : "title.visite")}</p>
        <button type="button" onClick={onClose} aria-label={t("close")} className="-mr-1 -mt-1 shrink-0 rounded-full p-1.5 text-muted hover:bg-app-bg hover:text-ink">
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
      <p className="mt-1 text-[13px] leading-snug text-muted">{offer}</p>
      <SignupLink embedded={false} onClick={onSignup} className="mt-3 w-full px-4 py-2 text-sm" />
    </section>
  );
}
