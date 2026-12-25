"use client";

import { Fragment, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { KEY_LETTER, actAmount } from "@/lib/content/cotation";
import { NGAP_TABLE } from "@/lib/content/ngapTable";
import { intlTag } from "@/lib/i18n/translator";

/** Sans accents ni majuscules : « epaule » trouve « Épaule ». */
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/**
 * Tableau complet des cotations NGAP (données : lib/content/ngapTable.ts), affiché
 * sous le calculateur du guide. Toutes les lignes sont dans la page envoyée par le
 * serveur (Google les lit) ; la recherche ne fait que filtrer.
 */
export default function CotationTable() {
  const t = useTranslations("home.guides.tools.ngapTable");
  const locale = useLocale();
  const lang = locale === "fr" ? "fr" : "en";
  const tag = intlTag(lang);
  const [query, setQuery] = useState("");
  const words = plain(query).split(/\s+/).filter(Boolean);
  const euro = (v: number) => v.toLocaleString(tag, { style: "currency", currency: "EUR" });
  const coef = (v: number) => v.toLocaleString(tag, { maximumFractionDigits: 2 });
  const count = NGAP_TABLE.reduce((n, g) => n + g.rows.length, 0);
  const groups = NGAP_TABLE.map((g) => ({
    ...g,
    rows: g.rows.filter((r) => {
      const hay = plain(`${g[lang]} ${r[lang]} ${r.code} ${coef(r.coef)}`);
      return words.every((w) => hay.includes(w));
    }),
  })).filter((g) => g.rows.length > 0);

  return (
    <section id="tableau" className="mt-12 scroll-mt-28">
      <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">{t("title")}</h2>
      <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate-700">{t("intro", { count })}</p>
      <label className="mt-4 block text-sm">
        <span className="sr-only">{t("search")}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
          className="w-72 max-w-full rounded-full border border-slate-300 bg-white px-4 py-2 text-base text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:outline-none"
        />
      </label>
      <div className="mt-4 max-h-[36rem] overflow-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm" tabIndex={0} role="region" aria-label={t("title")}>
        <table className="w-full text-sm max-sm:text-[0.8125rem] sm:min-w-[38rem]">
          <thead className="sticky top-0 bg-slate-50 text-slate-600 shadow-[0_1px_0_#e2e8f0]">
            <tr>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-left font-medium">{t("colAct")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-left font-medium">{t("colCode")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-right font-medium">{t("colMetro")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-right font-medium max-sm:hidden">{t("colDom")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-left font-medium max-sm:hidden">{t("colDap")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {groups.map((g) => (
              <Fragment key={g.id}>
                <tr>
                  <th scope="colgroup" colSpan={5} className="bg-blue-50/60 px-3 py-2 text-left font-semibold text-slate-900">{g[lang]}</th>
                </tr>
                {g.rows.map((r) => {
                  const dap = r.dap ? (r.dap === 1 ? t("dapBefore") : t("dapFrom", { n: r.dap })) : null;
                  return (
                    <tr key={`${r.code}${r.coef}${r.fr}`}>
                      <th scope="row" className="px-3 py-2.5 max-sm:px-2 text-left font-normal leading-snug text-slate-800">
                        {r[lang]}
                        {dap && <span className="mt-0.5 block text-xs text-slate-500 sm:hidden">{t("colDap")} : {dap}</span>}
                      </th>
                      <td className="whitespace-nowrap px-3 py-2.5 max-sm:px-2 font-medium tabular-nums text-slate-900">{r.code} {coef(r.coef)}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 max-sm:px-2 text-right font-medium tabular-nums text-slate-900">{euro(actAmount(r.coef, KEY_LETTER.metro))}</td>
                      <td className="whitespace-nowrap px-3 py-2.5 max-sm:px-2 text-right tabular-nums text-slate-600 max-sm:hidden">{euro(actAmount(r.coef, KEY_LETTER.dom))}</td>
                      <td className="px-3 py-2.5 max-sm:px-2 text-slate-600 max-sm:hidden">{dap ?? t("none")}</td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
        {groups.length === 0 && <p className="px-4 py-6 text-sm text-slate-600">{t("noResult")}</p>}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">{t("note")}</p>
    </section>
  );
}
