import { getTranslations } from "next-intl/server";
import { FRANCHISE_PER_ACT, KEY_LETTER, actAmount } from "@/lib/content/cotation";
import { PATIENT_PRICES } from "@/lib/content/patientPrices";
import { intlTag } from "@/lib/i18n/translator";

/** Prix d'une séance selon le motif, pour les patients : tarif, part de l'Assurance
 *  Maladie (60 % moins la franchise) et reste sans mutuelle. */
export default async function PatientPriceTable({ lang }: { lang: "fr" | "en" }) {
  const t = await getTranslations("home.guides.tools.patientPrices");
  const euro = (v: number) => v.toLocaleString(intlTag(lang), { style: "currency", currency: "EUR" });
  const cell = "whitespace-nowrap px-3 py-2.5 max-sm:px-2 text-right tabular-nums";
  return (
    <section id="prix-par-motif" className="mt-12 scroll-mt-28">
      <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">{t("title")}</h2>
      <p className="mt-4 text-[1.0625rem] leading-relaxed text-slate-700">{t("intro")}</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm" tabIndex={0} role="region" aria-label={t("title")}>
        <table className="w-full text-sm max-sm:text-[0.8125rem]">
          <thead className="bg-slate-50 align-bottom text-slate-600">
            <tr>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-left font-medium">{t("colReason")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-right font-medium">{t("colPrice")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-right font-medium">{t("colPaid")}</th>
              <th scope="col" className="px-3 py-2.5 max-sm:px-2 text-right font-medium">{t("colLeft")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {PATIENT_PRICES.map((p) => {
              const price = actAmount(p.coef, KEY_LETTER.metro);
              const paid = Math.round(price * 60) / 100 - FRANCHISE_PER_ACT;
              return (
                <tr key={p.fr}>
                  <th scope="row" className="px-3 py-2.5 max-sm:px-2 text-left font-normal leading-snug text-slate-800">{p[lang]}</th>
                  <td className={`${cell} font-semibold text-slate-900`}>{euro(price)}</td>
                  <td className={`${cell} text-slate-600`}>{euro(paid)}</td>
                  <td className={`${cell} text-slate-600`}>{euro(price - paid)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-500">{t("note")}</p>
    </section>
  );
}
