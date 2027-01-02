"use client";

// Invitation à créer un compte dans le petit téléphone de l'accueil (démo en
// iframe) : l'inscription s'ouvre alors dans la page entière. Partout ailleurs,
// la démo ouvre directement la page d'inscription (lib/demo/signupExit.ts).

import { useEffect, useId, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LogoLockup } from "@/components/Logo";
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

export function DemoSignupDialog({ topic, onSignup, onClose }: { topic: InviteTopic; onSignup: () => void; onClose: () => void }) {
  const t = useTranslations("demo.invite");
  const tShell = useTranslations("demo.shell");
  const offer = useDemoOffer();
  const titleId = useId();
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => boxRef.current?.focus(), []);
  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="demo-signup-screen fixed inset-0 z-[90] flex flex-col overflow-y-auto bg-[#f6f8fd] px-5 py-6 outline-none"
    >
      <LogoLockup height={28} />
      <div className="my-auto py-6">
        <h2 id={titleId} className="text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink">
          {t(`title.${topic}`)}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">{t("notKept")}</p>
        <a
          href={DEMO_SIGNUP_HREF}
          target="_top"
          rel="nofollow"
          data-demo-exit
          onClick={onSignup}
          className="mt-6 flex h-12 items-center justify-center rounded-xl bg-brand px-4 text-base font-semibold text-white hover:bg-brand-dark"
        >
          {tShell("signup")}
        </a>
        <p className="mt-3 text-sm leading-snug text-muted">{offer}</p>
        <button type="button" onClick={onClose} className="mt-5 py-2 text-[15px] font-medium text-muted hover:text-ink">
          {t("continue")}
        </button>
      </div>
    </div>
  );
}
