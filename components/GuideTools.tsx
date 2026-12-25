"use client";

import { localizedHref } from "@/lib/i18n/localizedPaths";
import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Calculator, Check as CheckIcon, Link2 } from "lucide-react";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import { COTATION_ACTS, IFD, IFS, IK, IK_DEDUCTION, KEY_LETTER, SURCHARGE, actAmount } from "@/lib/content/cotation";
import { track } from "@/lib/analytics/track";

// Petits calculateurs affichés dans certains guides (champ `tool` de
// lib/content/guides.ts) et sur d'autres sites (app/embed/[tool]). Les
// montants viennent des pages officielles citées en source du guide
// (ameli.fr) — à mettre à jour ici s'ils changent.
// Un outil utile attire des liens et des visites répétées, mieux qu'un article.
// Qualité (2026-12-15) : chaque calcul a sa propre adresse (bouton « Copier le
// lien de ce calcul »), le détail du calcul est affiché ligne par ligne, et la
// source officielle avec sa date est visible dans l'outil.

/** FAMI kiné (ameli.fr, page consultée le 09/12/2026). */
const FAMI_BASE = 490;
const FAMI_OPTIONS = { coord: 100, devices: 175, video: 350 } as const;
const FAMI_REQUIRED = ["dmp", "sesam", "scor", "fse", "mss"] as const;
type FamiOption = keyof typeof FAMI_OPTIONS;

/** Remboursement d'une séance (ameli.fr / service-public.gouv.fr). */
const REFUND_RATE = 0.6;
const FRANCHISE_PER_ACT = 1;
const FRANCHISE_PER_YEAR = 70;

/** CARPIMKO 2026 (carpimko.com, « selon mes revenus », lue le 16/12/2026). PASS 2026 = 48 060 €. */
const PASS = 48060;
const CARPIMKO = {
  baseT1: 0.0873, // jusqu'à 1 PASS
  baseT2: 0.0187, // jusqu'à 5 PASS
  compl: 0.087, // assiette bornée entre 0,5 et 3 PASS
  asvForfaitKine: 224, // sur 671 € (447 € payés par la CPAM)
  asvProp: 0.004,
  id: 1022,
} as const;

const SOURCES = {
  carpimko: "https://www.carpimko.com/je-suis-en-activite/cotisations/selon-mes-revenus",
  fami: "https://www.ameli.fr/masseur-kinesitherapeute/exercice-liberal/vie-cabinet/forfait-d-aide-la-modernisation-et-l-informatisation-du-cabinet",
  ngap: "https://www.ameli.fr/sites/default/files/Documents/NGAP%2006.11.2026%20VF.pdf",
} as const;

type Tool = "fami" | "refund" | "cotation" | "carpimko";
/** Guide de référence de chaque outil (lien partagé depuis un site qui l'intègre). */
const TOOL_GUIDE: Record<Tool, string> = {
  fami: "forfait-fami-kine",
  refund: "remboursement-seance-kine",
  cotation: "cotation-kine-ngap-2026",
  carpimko: "cotisation-carpimko-kine",
};

function useEuro() {
  const locale = useLocale() as Locale;
  return (n: number) => new Intl.NumberFormat(intlTag(locale), { style: "currency", currency: "EUR" }).format(n);
}

/**
 * État d'un calculateur recopié dans l'adresse (?a=…&km=…) : un calcul peut
 * être envoyé ou cité tel quel. Lu après le premier affichage (la page envoyée
 * par le serveur montre l'exemple par défaut, identique pour Google), puis mis
 * à jour sans recharger ni ajouter d'entrée dans l'historique.
 */
/** Un seul « calculateur_utilise » par outil et par page : mesure l'usage réel (2026-12-16). */
const usedTools = new Set<Tool>();

function useShareState<T extends Record<string, string>>(tool: Tool, defaults: T): [T, (patch: Partial<T>) => void] {
  const [state, setState] = useState<T>(defaults);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const keys = Object.keys(defaults).filter((k) => q.get(k) !== null);
    if (!keys.length) return;
    const next: Record<string, string> = { ...defaults };
    for (const k of keys) next[k] = q.get(k)!.slice(0, 40);
    // Lecture unique de l'adresse au chargement (indisponible côté serveur).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState(next as T);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const update = (patch: Partial<T>) => {
    const next = { ...state, ...patch } as T;
    setState(next);
    if (!usedTools.has(tool)) {
      usedTools.add(tool);
      track("calculateur_utilise", { outil: tool, integre: /^(\/en)?\/embed\//.test(window.location.pathname) });
    }
    const q = new URLSearchParams(window.location.search);
    for (const k of Object.keys(defaults)) {
      if (next[k] === defaults[k]) q.delete(k);
      else q.set(k, next[k]);
    }
    const qs = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`);
  };
  return [state, update];
}

/** Lien du calcul en cours : l'adresse de la page, ou du guide quand l'outil est intégré ailleurs. */
function shareUrl(tool: Tool): string {
  const { origin, pathname, search } = window.location;
  const embedded = pathname.match(/^(\/en)?\/embed\//);
  if (!embedded) return `${origin}${pathname}${search}`;
  return `${origin}${localizedHref(`/guides/${TOOL_GUIDE[tool]}`, embedded[1] ? "en" : "fr")}${search}`;
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id="calculateur" className="mt-10 scroll-mt-28 rounded-2xl border border-blue-100 bg-blue-50/40 p-5 sm:p-6">
      <h2 className="font-display flex items-center gap-2 text-xl font-semibold text-slate-900">
        <Calculator className="h-5 w-5 text-blue-600" strokeWidth={2} />
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Bas de chaque calculateur : source officielle datée + lien du calcul. */
function Footer({ tool, disclaimer, source, sourceUrl }: { tool: Tool; disclaimer: string; source: string; sourceUrl: string }) {
  const t = useTranslations("home.guides.tools.share");
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-3 space-y-2 text-xs text-slate-500">
      <p>{disclaimer}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={sourceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-slate-700">
          {t("source", { source })}
        </a>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(shareUrl(tool)).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            });
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-50"
        >
          {copied ? <CheckIcon className="h-4 w-4" strokeWidth={2} /> : <Link2 className="h-4 w-4" strokeWidth={2} />}
          {copied ? t("copied") : t("copy")}
        </button>
      </div>
    </div>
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

/** « Détail du calcul » : une formule par ligne, pour qu'on puisse vérifier. */
function How({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="mt-3 rounded-lg bg-slate-50 px-3 py-2.5 text-sm text-slate-600">
      <p className="font-medium text-slate-700">{title}</p>
      <ul className="mt-1 space-y-0.5 tabular-nums">
        {lines.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
    </div>
  );
}

const on = (v: string) => v === "1";
const flag = (b: boolean) => (b ? "1" : "0");

export function FamiCalculator() {
  const t = useTranslations("home.guides.tools.fami");
  const share = useTranslations("home.guides.tools.share");
  const euro = useEuro();
  // r = indicateurs obligatoires cochés, o = options (listes séparées par des virgules).
  const [s, set] = useShareState("fami", { r: "", o: "" });
  const req = new Set(s.r.split(",").filter(Boolean));
  const opt = new Set(s.o.split(",").filter(Boolean));
  const toggle = (list: Set<string>, k: string, v: boolean) => {
    const n = new Set(list);
    if (v) n.add(k);
    else n.delete(k);
    return [...n].sort().join(",");
  };
  const allRequired = FAMI_REQUIRED.every((k) => req.has(k));
  const options = (Object.keys(FAMI_OPTIONS) as FamiOption[]).filter((k) => opt.has(k));
  const optionsTotal = options.reduce((sum, k) => sum + FAMI_OPTIONS[k], 0);
  const total = allRequired ? FAMI_BASE + optionsTotal : 0;
  const how = allRequired
    ? [`${euro(FAMI_BASE)} (${t("howBase")})`, ...options.map((k) => `+ ${euro(FAMI_OPTIONS[k])} (${t(`opt.${k}`)})`), `= ${euro(total)}`]
    : [t("missing")];

  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{t("required", { amount: euro(FAMI_BASE) })}</p>
      {FAMI_REQUIRED.map((k) => (
        <Check key={k} checked={req.has(k)} onChange={(v) => set({ r: toggle(req, k, v) })} label={t(`req.${k}`)} />
      ))}
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{t("optional")}</p>
      {(Object.keys(FAMI_OPTIONS) as FamiOption[]).map((k) => (
        <Check key={k} checked={opt.has(k)} onChange={(v) => set({ o: toggle(opt, k, v) })} label={`${t(`opt.${k}`)} (${euro(FAMI_OPTIONS[k])})`} />
      ))}
      <div className="mt-4 rounded-xl bg-white p-4" aria-live="polite">
        <Row label={t("total")} value={euro(total)} strong />
        <How title={share("how")} lines={how} />
      </div>
      <Footer tool="fami" disclaimer={t("disclaimer")} source={t("source")} sourceUrl={SOURCES.fami} />
    </Box>
  );
}

export function RefundCalculator() {
  const t = useTranslations("home.guides.tools.refund");
  const share = useTranslations("home.guides.tools.share");
  const locale = useLocale() as Locale;
  const euro = useEuro();
  // p = tarif, e = dépassement, n = séances, f = 100 %, m = mutuelle.
  const [s, set] = useShareState("refund", { p: "17.88", e: "0", n: "10", f: "0", m: "1" });
  const full = on(s.f);
  const mutuelle = on(s.m);

  const num = (v: string) => Math.max(0, Number(v.replace(",", ".")) || 0);
  const base = num(s.p);
  const over = num(s.e);
  const n = Math.min(100, Math.round(num(s.n)));
  const rate = full ? 1 : REFUND_RATE;
  // Une séance par jour : franchise de 1 € par acte, plafonnée à 70 € par an.
  const franchise = Math.min(n * FRANCHISE_PER_ACT, FRANCHISE_PER_YEAR);
  const paid = (base + over) * n;
  const insurance = Math.max(0, rate * base * n - franchise);
  const topUp = mutuelle ? (1 - rate) * base * n : 0;
  const left = Math.max(0, paid - insurance - topUp);
  // Type de séance : remplit le tarif avec le montant NGAP 2026 (métropole).
  const presets = COTATION_ACTS.map((a) => ({ id: a.id, label: locale === "fr" ? a.fr : a.en, price: actAmount(a.coef, KEY_LETTER.metro) }));
  const preset = presets.find((p) => p.price.toFixed(2) === s.p);
  const pct = (r: number) => `${Math.round(r * 100)} %`;
  const how = [
    t("howInsurance", { rate: pct(rate), price: euro(base), n, franchise: euro(franchise), amount: euro(insurance) }),
    ...(mutuelle && !full ? [t("howTopUp", { rate: pct(1 - rate), price: euro(base), n, amount: euro(topUp) })] : []),
    t("howLeft", { paid: euro(paid), amount: euro(left) }),
  ];

  const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none";
  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <label className="mt-4 block text-sm text-slate-600">
        {t("preset")}
        <select
          value={preset?.id ?? "custom"}
          onChange={(e) => {
            const p = presets.find((x) => x.id === e.target.value);
            if (p) set({ p: p.price.toFixed(2) });
          }}
          className={field}
        >
          {!preset && <option value="custom">{t("presetCustom")}</option>}
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label} — {euro(p.price)}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        <label className="text-sm text-slate-600">
          {t("price")}
          <input inputMode="decimal" value={s.p} onChange={(e) => set({ p: e.target.value })} className={field} />
        </label>
        <label className="text-sm text-slate-600">
          {t("extra")}
          <input inputMode="decimal" value={s.e} onChange={(e) => set({ e: e.target.value })} className={field} />
        </label>
        <label className="text-sm text-slate-600">
          {t("sessions")}
          <input inputMode="numeric" value={s.n} onChange={(e) => set({ n: e.target.value })} className={field} />
        </label>
      </div>
      <div className="mt-3">
        <Check checked={full} onChange={(v) => set({ f: flag(v) })} label={t("full")} />
        <Check checked={mutuelle} onChange={(v) => set({ m: flag(v) })} label={t("mutuelle")} />
      </div>
      <div className="mt-4 rounded-xl bg-white p-4" aria-live="polite">
        <Row label={t("paid")} value={euro(paid)} />
        <Row label={t("insurance")} value={`− ${euro(insurance)}`} />
        <Row label={t("topUp")} value={`− ${euro(topUp)}`} />
        <Row label={t("left")} value={euro(left)} strong />
        <p className="mt-2 text-sm text-slate-600">{t("franchise", { amount: euro(franchise) })}</p>
        <How title={share("how")} lines={how} />
      </div>
      <Footer tool="refund" disclaimer={t("disclaimer")} source={share("ngap")} sourceUrl={SOURCES.ngap} />
    </Box>
  );
}

export function CotationCalculator() {
  const t = useTranslations("home.guides.tools.cotation");
  const share = useTranslations("home.guides.tools.share");
  const locale = useLocale() as Locale;
  const euro = useEuro();
  // a = acte, z = zone, h = domicile, km, mt = montagne, s = majoration, f = 100 %, x = exonéré.
  const [s, set] = useShareState("cotation", { a: "lombalgie", z: "metro", h: "0", km: "0", mt: "0", s: "none", f: "0", x: "0" });
  const act = COTATION_ACTS.find((a) => a.id === s.a) ?? COTATION_ACTS.find((a) => a.id === "lombalgie")!;
  const zone: "metro" | "dom" = s.z === "dom" ? "dom" : "metro";
  const surcharge: keyof typeof SURCHARGE = s.s === "sunday" || s.s === "night" ? s.s : "none";
  const home = on(s.h);
  const mountain = on(s.mt);
  const full = on(s.f);
  const exempt = on(s.x);

  const num = (n: number) => n.toLocaleString(intlTag(locale));
  const key = KEY_LETTER[zone];
  const actPrice = actAmount(act.coef, key);
  const travelCode = act.ifs ? "IFS" : "IFD";
  const travel = home ? (act.ifs ? IFS : IFD) : 0;
  const kind = mountain ? "mountain" : "plain";
  const distance = Math.min(500, Math.max(0, Number(s.km.replace(",", ".")) || 0));
  const ik = home ? Math.round(Math.max(0, distance - IK_DEDUCTION[kind]) * IK[zone][kind] * 100) / 100 : 0;
  const extra = SURCHARGE[surcharge];
  const total = Math.round((actPrice + travel + ik + extra) * 100) / 100;
  const rate = full ? 1 : 0.6;
  const franchise = exempt ? 0 : FRANCHISE_PER_ACT; // même franchise (1 €) que le calculateur de remboursement
  const insurance = Math.max(0, Math.round((rate * total - franchise) * 100) / 100);
  const rest = Math.max(0, Math.round((total - insurance) * 100) / 100);
  const coef = num(act.coef);
  const how = [
    t("howAct", { code: act.code, coef, key: euro(key), amount: euro(actPrice) }),
    ...(home ? [`${travelCode} = ${euro(travel)}`] : []),
    ...(home && ik > 0 ? [t("howIk", { km: num(distance), ded: IK_DEDUCTION[kind], rate: euro(IK[zone][kind]), amount: euro(ik) })] : []),
    ...(extra > 0 ? [`${t("rowSurcharge")} = ${euro(extra)}`] : []),
    t("howInsurance", { rate: full ? "100 %" : "60 %", total: euro(total), franchise: euro(franchise), amount: euro(insurance) }),
  ];

  const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[2fr_1fr]">
        <label className="text-sm text-slate-600">
          {t("act")}
          <select value={act.id} onChange={(e) => set({ a: e.target.value })} className={field}>
            {COTATION_ACTS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.code} {num(a.coef)} · {locale === "fr" ? a.fr : a.en}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm text-slate-600">
          {t("zone")}
          <select value={zone} onChange={(e) => set({ z: e.target.value })} className={field}>
            <option value="metro">{t("metro")}</option>
            <option value="dom">{t("dom")}</option>
          </select>
        </label>
        <label className="text-sm text-slate-600">
          {t("surcharge")}
          <select value={surcharge} onChange={(e) => set({ s: e.target.value })} className={field}>
            <option value="none">{t("surchargeNone")}</option>
            <option value="sunday">{t("surchargeSunday", { amount: euro(SURCHARGE.sunday) })}</option>
            <option value="night">{t("surchargeNight", { amount: euro(SURCHARGE.night) })}</option>
          </select>
        </label>
        {home && (
          <label className="text-sm text-slate-600">
            {t("distance")}
            <input inputMode="decimal" value={s.km} onChange={(e) => set({ km: e.target.value })} className={`${field} tabular-nums`} />
          </label>
        )}
      </div>
      <div className="mt-3">
        <Check checked={home} onChange={(v) => set({ h: flag(v) })} label={t("home")} />
        {home && <Check checked={mountain} onChange={(v) => set({ mt: flag(v) })} label={t("mountain")} />}
        <Check checked={full} onChange={(v) => set({ f: flag(v) })} label={t("full")} />
        <Check checked={exempt} onChange={(v) => set({ x: flag(v) })} label={t("exempt")} />
      </div>
      <div className="mt-4 rounded-xl bg-white p-4" aria-live="polite">
        <Row label={t("rowAct", { code: act.code, coef })} value={euro(actPrice)} />
        {home && <Row label={t("rowTravel", { code: travelCode })} value={euro(travel)} />}
        {home && ik > 0 && <Row label={t("rowIk")} value={euro(ik)} />}
        {extra > 0 && <Row label={t("rowSurcharge")} value={euro(extra)} />}
        <Row label={t("total")} value={euro(total)} strong />
        <Row label={t("insurance", { rate: full ? "100" : "60" })} value={euro(insurance)} />
        <Row label={t("rest")} value={euro(rest)} />
        <How title={share("how")} lines={how} />
      </div>
      <Footer tool="cotation" disclaimer={t("disclaimer")} source={share("ngap")} sourceUrl={SOURCES.ngap} />
    </Box>
  );
}

export function CarpimkoCalculator() {
  const t = useTranslations("home.guides.tools.carpimko");
  const share = useTranslations("home.guides.tools.share");
  const euro = useEuro();
  // r = revenu annuel, c = conventionné.
  const [s, set] = useShareState("carpimko", { r: "40000", c: "1" });
  const income = Math.min(10_000_000, Math.max(0, Number(s.r.replace(/[\s\u202f]/g, "").replace(",", ".")) || 0));
  const conv = on(s.c);
  const t1 = Math.min(income, PASS);
  const t2 = Math.min(income, 5 * PASS);
  const base = CARPIMKO.baseT1 * t1 + CARPIMKO.baseT2 * t2;
  const complBase = Math.min(Math.max(income, 0.5 * PASS), 3 * PASS);
  const compl = CARPIMKO.compl * complBase;
  const asv = conv ? CARPIMKO.asvForfaitKine + CARPIMKO.asvProp * income : 0;
  const total = base + compl + asv + CARPIMKO.id;
  const how = [
    t("howBase", { t1: euro(t1), t2: euro(t2), amount: euro(base) }),
    t("howCompl", { base: euro(complBase), amount: euro(compl) }),
    conv ? t("howAsv", { income: euro(income), amount: euro(asv) }) : t("howAsvNo"),
    t("howId"),
    `= ${euro(total)}`,
  ];
  const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 tabular-nums focus:border-blue-500 focus:outline-none";
  return (
    <Box title={t("title")}>
      <p className="mt-2 text-[0.95rem] text-slate-600">{t("intro")}</p>
      <label className="mt-4 block text-sm text-slate-600">
        {t("income")}
        <input inputMode="decimal" value={s.r} onChange={(e) => set({ r: e.target.value })} className={field} />
      </label>
      <div className="mt-3">
        <Check checked={conv} onChange={(v) => set({ c: flag(v) })} label={t("conv")} />
      </div>
      <div className="mt-4 rounded-xl bg-white p-4" aria-live="polite">
        <Row label={t("base")} value={euro(base)} />
        <Row label={t("compl")} value={euro(compl)} />
        <Row label={t("asv")} value={euro(asv)} />
        <Row label={t("id")} value={euro(CARPIMKO.id)} />
        <Row label={t("total")} value={euro(total)} strong />
        <p className="mt-2 text-sm text-slate-600">{t("monthly", { amount: euro(total / 12) })}</p>
        <How title={share("how")} lines={how} />
      </div>
      <Footer tool="carpimko" disclaimer={t("disclaimer")} source={t("source")} sourceUrl={SOURCES.carpimko} />
    </Box>
  );
}

export default function GuideTool({ tool }: { tool: Tool }) {
  if (tool === "carpimko") return <CarpimkoCalculator />;
  if (tool === "cotation") return <CotationCalculator />;
  return tool === "fami" ? <FamiCalculator /> : <RefundCalculator />;
}
