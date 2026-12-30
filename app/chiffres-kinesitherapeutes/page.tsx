import { Download } from "lucide-react";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import KineStatsExplorer from "@/components/KineStatsExplorer";
import { FEES_NATIONAL, FEES_SORTED, KINE_FEES } from "@/lib/content/kineFees";
import { DEPS, depSlug } from "@/lib/content/kineStats";
import { findGuide } from "@/lib/content/guides";
import { articleLd, breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Page de référence « combien de kinés en France, par département »
// (2026-12-14) : données ouvertes DREES + Insee, réutilisables librement en
// citant la source. Faite pour être citée (presse, étudiants, CPTS, URPS).
// Données : lib/content/kineStats.ts ; textes : home.json, home.kineStats.
const PATH = "/chiffres-kinesitherapeutes";
const CSV = "/donnees/kines-par-departement-2026.csv";
const PNG = "/donnees/carte-kines-par-departement-2026.png";
const SVG = "/donnees/carte-kines-par-departement-2026.svg";
const FEES_CSV = "/donnees/honoraires-kines-par-departement-2025.csv";
const SOURCES = [
  { key: "srcDrees", url: "https://data.drees.solidarites-sante.gouv.fr/explore/dataset/la-demographie-des-professionnels-de-sante-depuis-2012/" },
  { key: "srcInsee", url: "https://www.insee.fr/fr/statistiques/8721456" },
  { key: "srcFees", url: "https://data.ameli.fr/explore/dataset/honoraires/" },
] as const;

export async function generateMetadata() {
  const t = await getTranslations("home.kineStats");
  const locale = await getLocale();
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: bilingualAlternates(PATH, locale),
    openGraph: { type: "website", url: bilingualAlternates(PATH, locale).canonical, title: t("metaTitle"), description: t("metaDescription"), images: [{ url: PNG, width: 2000, height: 1560 }] },
  };
}

export default async function KineStatsPage() {
  const t = await getTranslations("home.kineStats");
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  const url = `${siteConfig.url}${localizedHref(PATH, locale)}`;
  const faq = [1, 2, 3, 4].map((i) => ({ question: t(`q${i}`), answer: t(`a${i}`) }));
  const facts = [1, 2, 3, 4].map((i) => ({ value: t(`fact${i}Value`), label: t(`fact${i}Label`) }));
  const related = ["salaire-kine", "prix-seance-kine", "cotation-kine-ngap-2026", "ordonnance-kine-validite-nombre-seances"].flatMap((slug) => {
    const guide = findGuide(slug);
    return guide ? [{ href: localizedHref(`/guides/${slug}`, locale), title: guide.text[locale].title }] : [];
  });
  related.push({ href: localizedHref("/presse", locale), title: (await getTranslations("home.press"))("title") });
  const link = "font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900";
  const n = (v: number) => v.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB");
  const salary = findGuide("salaire-kine");
  const feeRows = (codes: string[]) => codes.flatMap((c) => DEPS.filter((d) => d.code === c));
  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("heading"), url },
          ]),
          articleLd({ url, title: t("metaTitle"), description: t("metaDescription"), published: "2026-12-14", updated: "2026-12-30", locale }),
          {
            "@type": "Dataset",
            name: t("metaTitle"),
            description: t("datasetDescription"),
            url,
            license: "https://www.etalab.gouv.fr/wp-content/uploads/2017/04/ETALAB-Licence-Ouverte-v2.0.pdf",
            isAccessibleForFree: true,
            temporalCoverage: "2017/2026",
            spatialCoverage: "France",
            isBasedOn: SOURCES.map((s) => s.url),
            creator: { "@type": "Organization", "@id": `${siteConfig.url}/#organisation`, name: siteConfig.name, url: siteConfig.url },
            distribution: [{ "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${siteConfig.url}${CSV}` }, { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${siteConfig.url}${FEES_CSV}` }],
          },
          faqLd(faq),
        )}
      />
      <main className="mx-auto max-w-5xl px-6 pt-32 sm:pt-40">
        <header className="max-w-3xl">
          <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem]">{t("heading")}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{t("intro")}</p>
          <p className="mt-3 text-sm text-slate-500">{t("updated")}</p>
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-slate-200 py-7 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-slate-600">{f.label}</dt>
              <dd className="font-display text-2xl font-semibold text-slate-900 sm:text-3xl">{f.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-12">
          <KineStatsExplorer />
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("readTitle")}</h2>
          {[1, 2, 3].map((i) => (
            <p key={i} className="mt-4 leading-relaxed text-slate-700">{t(`read${i}`)}</p>
          ))}
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("feesTitle")}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">{t("feesIntro", { national: n(FEES_NATIONAL[0]) })}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {([["feesTop", FEES_SORTED.slice(0, 10)], ["feesLow", FEES_SORTED.slice(-10).reverse()]] as const).map(([key, codes]) => (
              <div key={key} className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th scope="col" className="px-3 py-2.5 text-left font-medium">{t(key)}</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colFees")}</th>
                      <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colExtra")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {feeRows(codes).map((d) => (
                      <tr key={d.code}>
                        <th scope="row" className="px-3 py-2.5 text-left font-medium">
                          <Link href={localizedHref(`${PATH}/${depSlug(d)}`, locale)} prefetch={false} className={link}>{d.code === "20" ? "Corse" : d.name}</Link>
                        </th>
                        <td className="px-3 py-2.5 text-right font-medium text-slate-900">{n(KINE_FEES[d.code][0])}</td>
                        <td className="px-3 py-2.5 text-right">{n(KINE_FEES[d.code][1])}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          {salary && (
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-700">
              {t("feesNote")}{" "}
              <Link href={localizedHref("/guides/salaire-kine", locale)} prefetch={false} className={link}>{salary.text[locale].title}</Link>.
            </p>
          )}
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("reuseTitle")}</h2>
          <p className="mt-4 leading-relaxed text-slate-700">{t("reuseBody")}</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {[
              [CSV, t("dlCsv")],
              [FEES_CSV, t("dlFees")],
              [PNG, t("dlPng")],
              [SVG, t("dlSvg")],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={href} download className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-blue-400">
                  <Download className="h-4 w-4" strokeWidth={2} aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 rounded-xl bg-white p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">{t("citation", { url })}</p>
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("methodTitle")}</h2>
          {[1, 2, 3].map((i) => (
            <p key={i} className="mt-4 leading-relaxed text-slate-700">{t(`method${i}`)}</p>
          ))}
          <ul className="mt-4 space-y-2 text-sm">
            {SOURCES.map((s) => (
              <li key={s.key}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={link}>{t(s.key)}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("faqTitle")}</h2>
          {faq.map((f) => (
            <div key={f.question} className="mt-6">
              <h3 className="font-semibold text-slate-900">{f.question}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{f.answer}</p>
            </div>
          ))}
        </section>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-slate-900">{t("relatedTitle")}</h2>
          <ul className="mt-5 space-y-3">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} prefetch={false} className={link}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="my-24 sm:my-32">
          <GuideCta audience="kine" source="chiffres" />
        </section>
      </main>
    </GuidesShell>
  );
}
