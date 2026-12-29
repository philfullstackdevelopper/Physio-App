"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/i18n/translator";
import { DEPS, DEP_PATHS, DENSITY_COLORS, densityColor, depSlug, type DepStat } from "@/lib/content/kineStats";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Carte + tableau triable de /chiffres-kinesitherapeutes. La carte a toujours
// son double en tableau (lecteurs d'écran, téléphones, impression).
type SortKey = "name" | "n2026" | "density" | "libDensity" | "growth";

const growth = (d: DepStat) => (d.n2017 >= 50 ? (d.n2026 / d.n2017 - 1) * 100 : null); // Mayotte : 4 kinés en 2017, évolution sans intérêt
const OVERSEAS = DEPS.filter((d) => !DEP_PATHS[d.code]);

export default function KineStatsExplorer() {
  const t = useTranslations("home.kineStats");
  const locale = useLocale() === "fr" ? "fr" : "en";
  const tag = intlTag(locale);
  const [active, setActive] = useState<string | null>(null);
  const [sort, setSort] = useState<{ key: SortKey; asc: boolean }>({ key: "density", asc: false });
  const [query, setQuery] = useState("");

  const n = (v: number, digits = 0) => v.toLocaleString(tag, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const pct = (v: number | null) => (v === null ? "–" : `${v > 0 ? "+" : ""}${n(v)} %`);
  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  const value = (d: DepStat) => (sort.key === "growth" ? (growth(d) ?? -Infinity) : d[sort.key]);
  const rows = DEPS.filter((d) => norm(`${d.code} ${d.name} ${d.region}`).includes(norm(query.trim()))).sort((a, b) => {
    const x = value(a);
    const y = value(b);
    const c = typeof x === "string" ? x.localeCompare(y as string, "fr") : x - (y as number);
    return sort.asc ? c : -c;
  });
  const shown = DEPS.find((d) => d.code === active);
  const labels = [t("bin1"), t("bin2"), t("bin3"), t("bin4"), t("bin5")];

  const header = (key: SortKey, label: string, className = "text-right") => (
    <th scope="col" aria-sort={sort.key === key ? (sort.asc ? "ascending" : "descending") : "none"} className={`px-3 py-3 font-medium ${className}`}>
      <button
        type="button"
        onClick={() => setSort((s) => (s.key === key ? { key, asc: !s.asc } : { key, asc: key === "name" }))}
        className="rounded hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
      >
        {label}
        <span aria-hidden className="ml-1 inline-block w-3.5 text-center">{sort.key === key ? (sort.asc ? "↑" : "↓") : ""}</span>
      </button>
    </th>
  );

  return (
    <>
      <figure className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-7">
        <figcaption>
          <span className="font-display block text-lg font-semibold text-slate-900">{t("mapTitle")}</span>
          <span aria-live="polite" className="mt-1 block min-h-10 text-sm text-slate-600 sm:min-h-5">
            {shown ? t("mapActive", { name: shown.name, density: n(shown.density, 1), count: n(shown.n2026) }) : t("mapHint")}
          </span>
        </figcaption>
        <div className="mt-4 grid gap-6 sm:grid-cols-[1fr_13rem]">
          <svg viewBox="-4 -4 642 618" role="img" aria-label={t("mapAlt")} className="h-auto w-full" onMouseLeave={() => setActive(null)}>
            {DEPS.filter((d) => DEP_PATHS[d.code]).map((d) => (
              <path
                key={d.code}
                d={DEP_PATHS[d.code]}
                fill={densityColor(d.density)}
                stroke={active === d.code ? "#0f172a" : "#ffffff"}
                strokeWidth={active === d.code ? 2 : 0.8}
                onMouseEnter={() => setActive(d.code)}
                onClick={() => setActive(d.code)}
              />
            ))}
          </svg>
          <div className="text-sm text-slate-700">
            <p className="font-medium text-slate-900">{t("legend")}</p>
            <ul className="mt-2 space-y-1.5">
              {DENSITY_COLORS.map((c, i) => (
                <li key={c} className="flex items-center gap-2">
                  <span aria-hidden className="h-4 w-4 rounded" style={{ background: c }} />
                  {labels[i]}
                </li>
              ))}
            </ul>
            <p className="mt-5 font-medium text-slate-900">{t("overseas")}</p>
            <ul className="mt-2 space-y-1.5">
              {OVERSEAS.map((d) => (
                <li key={d.code} className="flex items-center gap-2" onMouseEnter={() => setActive(d.code)} onMouseLeave={() => setActive(null)}>
                  <span aria-hidden className="h-4 w-4 rounded" style={{ background: densityColor(d.density) }} />
                  {d.name}
                  <span className="ml-auto tabular-nums">{n(d.density, 1)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </figure>

      <div className="mt-10 flex flex-wrap items-end justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold text-slate-900">{t("tableTitle")}</h2>
        <label className="text-sm text-slate-600">
          <span className="sr-only">{t("search")}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className="w-64 max-w-full rounded-full border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none"
          />
        </label>
      </div>
      <div className="mt-4 max-h-[36rem] overflow-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm" tabIndex={0} role="region" aria-label={t("tableTitle")}>
        <table className="w-full min-w-[40rem] text-sm">
          <thead className="sticky top-0 bg-slate-50 text-slate-600 shadow-[0_1px_0_#e2e8f0]">
            <tr>
              {header("name", t("colDep"), "text-left")}
              {header("n2026", t("colCount"))}
              {header("density", t("colDensity"))}
              {header("libDensity", t("colLib"))}
              {header("growth", t("colGrowth"))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {rows.map((d) => (
              <tr key={d.code}>
                <th scope="row" className="px-3 py-2.5 text-left font-medium text-slate-900">
                  <Link href={localizedHref(`/chiffres-kinesitherapeutes/${depSlug(d)}`, locale)} className="underline decoration-slate-300 underline-offset-4 hover:text-blue-700 hover:decoration-blue-400">{d.name}</Link> <span className="font-normal text-slate-500">({d.code === "20" ? "2A, 2B" : d.code})</span>
                </th>
                <td className="px-3 py-2.5 text-right">{n(d.n2026)}</td>
                <td className="px-3 py-2.5 text-right font-medium text-slate-900">{n(d.density, 1)}</td>
                <td className="px-3 py-2.5 text-right">{n(d.libDensity, 1)}</td>
                <td className="px-3 py-2.5 text-right">{pct(growth(d))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="px-4 py-6 text-sm text-slate-600">{t("noResult")}</p>}
      </div>
    </>
  );
}
