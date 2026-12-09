"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Calculator } from "lucide-react";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";

// Petits calculateurs affichés dans certains guides (champ `tool` de
// lib/content/guides.ts). Les montants viennent des pages officielles citées
// en source du guide (ameli.fr) — à mettre à jour ici s'ils changent.
// Un outil utile attire des liens et des visites répétées, mieux qu'un article.

/** FAMI kiné (ameli.fr, page consultée le 09/12/2026). */
const FAMI_BASE = 490;
const FAMI_OPTIONS = { coord: 100, devices: 175, video: 350 } as const;
const FAMI_REQUIRED = ["dmp", "sesam", "scor", "fse", "mss"] as const;

/** Remboursement d'une séance (ameli.fr / service-public.gouv.fr). */
const REFUND_RATE = 0.6;
const FRANCHISE_PER_ACT = 1;
const FRANCHISE_PER_YEAR = 70;

function useEuro() {
  const locale = useLocale() as Locale;
  return (n: number) => new Intl.NumberFormat(intlTag(locale), { style: "currency", currency: "EUR" }).format(n);
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/40 p-5 sm:p-6">
      <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-slate-900">
        <Calculator className="h-5 w-5 text-blue-600" strokeWidth={2} />
        {title}
      </h2>
      {children}
    </section>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 py-1.5 text-[0.98rem] leading-snug text-slate-700">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600" />
      <span>{label}</span>
    </label>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-1.5 ${strong ? "border-t border-blue-100 pt-3 font-semibold text-slate-900" : "text-slate-700"}`}>
      <span>{label}</span>
      <span className="tabular-nums">{value}</span>
    </div>
  );
}

export function FamiCalculator() {
  const t = useTranslations("home.guides.tools.fami");
  const euro = useEuro();
  const [req, setReq] = useState<Record<string, boolean>>({});
  const [opt, setOpt] = useState<Record<keyof typeof FAMI_OPTIONS, boolean>>({ coord: false, devices: false, video: false });
  const allRequired = FAMI_REQUIRED.every((k) => req[k]);
  const optionsTotal = (Object.keys(FAMI_OPTIONS) as (keyof typeof FAMI_OPTIONS)[]).reduce((s, k) => s + (opt[k] ? FAMI_OPTIONS[k] : 0), 0);
  const total = allRequired ? FAMI_BASE + optionsTotal : 0;

  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{t("required", { amount: euro(FAMI_BASE) })}</p>
      {FAMI_REQUIRED.map((k) => (
        <Check key={k} checked={!!req[k]} onChange={(v) => setReq({ ...req, [k]: v })} label={t(`req.${k}`)} />
      ))}
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{t("optional")}</p>
      {(Object.keys(FAMI_OPTIONS) as (keyof typeof FAMI_OPTIONS)[]).map((k) => (
        <Check key={k} checked={opt[k]} onChange={(v) => setOpt({ ...opt, [k]: v })} label={`${t(`opt.${k}`)} (${euro(FAMI_OPTIONS[k])})`} />
      ))}
      <div className="mt-4 rounded-xl bg-white p-4">
        <Row label={t("total")} value={euro(total)} strong />
        {!allRequired && <p className="mt-2 text-sm text-slate-600">{t("missing")}</p>}
      </div>
      <p className="mt-3 text-xs text-slate-500">{t("disclaimer")}</p>
    </Box>
  );
}

export function RefundCalculator() {
  const t = useTranslations("home.guides.tools.refund");
  const euro = useEuro();
  const [price, setPrice] = useState("17.88");
  const [extra, setExtra] = useState("0");
  const [sessions, setSessions] = useState("10");
  const [full, setFull] = useState(false);
  const [mutuelle, setMutuelle] = useState(true);

  const num = (s: string) => Math.max(0, Number(s.replace(",", ".")) || 0);
  const base = num(price);
  const over = num(extra);
  const n = Math.min(100, Math.round(num(sessions)));
  const rate = full ? 1 : REFUND_RATE;
  // Une séance par jour : franchise de 1 € par acte, plafonnée à 70 € par an.
  const franchise = Math.min(n * FRANCHISE_PER_ACT, FRANCHISE_PER_YEAR);
  const paid = (base + over) * n;
  const insurance = Math.max(0, rate * base * n - franchise);
  const topUp = mutuelle ? (1 - rate) * base * n : 0;
  const left = Math.max(0, paid - insurance - topUp);

  const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none";
  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <label className="text-sm text-slate-600">
          {t("price")}
          <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} className={field} />
        </label>
        <label className="text-sm text-slate-600">
          {t("extra")}
          <input inputMode="decimal" value={extra} onChange={(e) => setExtra(e.target.value)} className={field} />
        </label>
        <label className="text-sm text-slate-600">
          {t("sessions")}
          <input inputMode="numeric" value={sessions} onChange={(e) => setSessions(e.target.value)} className={field} />
        </label>
      </div>
      <div className="mt-3">
        <Check checked={full} onChange={setFull} label={t("full")} />
        <Check checked={mutuelle} onChange={setMutuelle} label={t("mutuelle")} />
      </div>
      <div className="mt-4 rounded-xl bg-white p-4">
        <Row label={t("paid")} value={euro(paid)} />
        <Row label={t("insurance")} value={`− ${euro(insurance)}`} />
        <Row label={t("topUp")} value={`− ${euro(topUp)}`} />
        <Row label={t("left")} value={euro(left)} strong />
        <p className="mt-2 text-sm text-slate-600">{t("franchise", { amount: euro(franchise) })}</p>
      </div>
      <p className="mt-3 text-xs text-slate-500">{t("disclaimer")}</p>
    </Box>
  );
}

export default function GuideTool({ tool }: { tool: "fami" | "refund" }) {
  return tool === "fami" ? <FamiCalculator /> : <RefundCalculator />;
}
