"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HandNote } from "@/components/HandDrawn";
import {
  KINE_FOLLOW_UP_CENTS,
  KINE_NET_CENTS,
  HIGHEST_MONTHLY_TOTAL_CENTS,
  HIGHEST_PLATFORM_CENTS,
  LOWEST_MONTHLY_TOTAL_CENTS,
  LOWEST_PLATFORM_CENTS,
  trialDays,
  firstMonthFreeLabel,
  firstMonthFreeActive,
} from "@/lib/billing/patientPlans";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";

// « Et moi, comment je suis payé ? » — modèle définitif (Philippe, 2026-11-04 ;
// montants : lib/billing/patientPlans.ts). EasyPhysio est GRATUIT pour le kiné.
// Chaque patient paie 9,99 € par mois en deux parts distinctes : 3,99 €
// d'accès à la plateforme (à EasyPhysio) et 6,00 € de programme (au kiné,
// directement, seulement les mois où il le met à jour). Le kiné choisit un
// nombre de patients et voit ce qu'il touche. Même langage visuel qu'avant.
// Offre de lancement (2026-12-07) : tant qu'elle dure, une ligne « accès gratuit pour
// vos patients jusqu'au 31 mars 2027 » passe en tête, et le partage ci-dessous
// est présenté comme ce qui s'applique ENSUITE.

const PATIENT_CHOICES = [5, 10, 20, 40] as const;

function Choice<T extends string | number>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  render: (v: T) => string;
}) {
  return (
    <div>
      <p className="text-sm text-slate-600">{label}</p>
      <div className="mt-2 flex w-fit rounded-full bg-slate-100 p-1" role="group" aria-label={label}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={value === o}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition max-sm:px-2.5 ${
              value === o ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {render(o)}
          </button>
        ))}
      </div>
    </div>
  );
}

// Textes : messages/<langue>/home.json (home.plans).
export default function KinePlans() {
  const t = useTranslations("home.plans");
  const locale = useLocale() as Locale;
  const tag = intlTag(locale);
  // Offre de lancement (2026-12-07) : accès gratuit pour les patients jusqu'au 31 mars 2027.
  const pilot = firstMonthFreeActive();
  // fr-FR : identique à eurosFR de patientPlans.
  const euros = (cents: number) =>
    (cents / 100).toLocaleString(tag, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const [patients, setPatients] = useState<(typeof PATIENT_CHOICES)[number]>(10);
  const href = SIGNUPS_OPEN ? "/signup/kine" : "#liste-attente";

  return (
    <div className="mx-auto max-w-4xl text-left">
      <div className="grid rounded-2xl border border-slate-200 bg-white sm:grid-cols-[1.1fr_1fr]">
        {/* Le choix et le partage des 9,99 € */}
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-8 max-sm:gap-4 max-sm:p-4 sm:short:gap-4 sm:short:p-6">
          <Choice label={t("patientsFollowed")} options={PATIENT_CHOICES} value={patients} onChange={setPatients} render={(n) => String(n)} />
          <div className="text-sm leading-snug text-slate-600">
            {pilot && (
              <p className="mb-2 text-base font-semibold text-slate-900">{t("pilot", { date: firstMonthFreeLabel(locale) })}</p>
            )}
            <p>
              {t(pilot ? "patientPaysAfterPilot" : "patientPays", {
                low: euros(LOWEST_MONTHLY_TOTAL_CENTS),
                high: euros(HIGHEST_MONTHLY_TOTAL_CENTS),
                trialDays: trialDays(),
              })}
            </p>
            <ul className="mt-2 space-y-1">
              <li className="flex justify-between gap-3">
                <span>{t("kineShare")}</span>
                <span className="font-semibold tabular-nums text-slate-900">{t("amount", { value: euros(KINE_FOLLOW_UP_CENTS) })}</span>
              </li>
              <li className="flex justify-between gap-3">
                <span>{t("platformShare")}</span>
                <span className="font-semibold tabular-nums text-slate-900">{t("range", { low: euros(LOWEST_PLATFORM_CENTS), high: euros(HIGHEST_PLATFORM_CENTS) })}</span>
              </li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">{t("feesNote")}</p>
          </div>
        </div>

        {/* Ce que le kiné touche */}
        <div className="relative flex flex-col justify-center border-slate-200 p-6 max-sm:border-t max-sm:p-4 sm:border-l sm:p-8 sm:short:p-6">
          <HandNote direction="down" className="absolute -right-3 -top-7 rotate-3 max-lg:hidden">
            {t("handNote")}
          </HandNote>
          <p className="text-sm font-medium text-slate-600">{t("forYou")}</p>
          <p className="flex items-baseline gap-2">
            <span className="font-display text-5xl font-semibold tracking-tight tabular-nums text-slate-900 max-sm:text-4xl" aria-live="polite">
              {t("amount", { value: euros(KINE_NET_CENTS * patients) })}
            </span>
          </p>
          <p className="mt-2 text-sm text-slate-600">
            {t("calc", { patients, net: euros(KINE_NET_CENTS), fee: euros(KINE_FOLLOW_UP_CENTS) })}
          </p>
          <Link
            href={href}
            rel={SIGNUPS_OPEN ? "nofollow" : undefined}
            className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 active:scale-[0.97] sm:short:mt-4"
          >
            {SIGNUPS_OPEN ? t("createFreeAccount") : t("joinWaitlist")}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
          <p className="mt-3 text-xs text-slate-500">{t("footnote")}</p>
        </div>
      </div>
    </div>
  );
}
