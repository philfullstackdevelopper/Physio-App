import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import { DEPS, DEP_PATHS, NATIONAL, densityColor, depPopulation, depRank, depSlug, findDep, pathsBox, type DepStat } from "@/lib/content/kineStats";
import { FEES_NATIONAL, KINE_FEES, feesGap, feesRank } from "@/lib/content/kineFees";
import { findGuide } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Une page par département (2026-12-16) : « nombre de kinés Gironde »,
// « manque de kinés Oise »… Chaque page n'a que des chiffres propres à son
// département (effectif, densité, rang, évolution, région, voisins de densité),
// tirés de lib/content/kineStats.ts ; textes : home.json, home.kineStats.dep.
// Honoraires 2025 par département : lib/content/kineFees.ts (2026-12-30).
// Ne rien y écrire qui ne vienne pas de ces données (pas de zonage, pas de délais chiffrés).
const BASE = "/chiffres-kinesitherapeutes";
type Props = { params: Promise<{ dep: string }> };

export function generateStaticParams() {
  return DEPS.map((d) => ({ dep: depSlug(d) }));
}

/** « Corse (2A et 2B) » suivi de son code répéterait les numéros. */
const depName = (d: DepStat) => (d.code === "20" ? "Corse" : d.name);

const growth = (d: DepStat) => d.n2026 / d.n2017 - 1;

function fmt(locale: Locale) {
  const tag = intlTag(locale);
  const n = (v: number, digits = 0) => v.toLocaleString(tag, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const pct = (v: number) => `${v >= 0 ? "+" : "−"}${n(Math.abs(v * 100), 0)}${locale === "fr" ? " %" : "%"}`;
  const ord = (r: number) => {
    if (locale === "fr") return r === 1 ? "1er" : `${r}e`;
    const s = r % 100 >= 11 && r % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[r % 10] ?? "th";
    return `${r}${s}`;
  };
  const code = (d: DepStat) => (d.code === "20" ? "2A, 2B" : d.code);
  return { n, pct, ord, code };
}

/** Le premier texte qui tient dans la longueur que Google affiche, sinon le dernier. */
function fits(max: number, ...texts: string[]) {
  return texts.find((x) => x.length <= max) ?? texts[texts.length - 1];
}

export async function generateMetadata({ params }: Props) {
  const d = findDep((await params).dep);
  if (!d) return {};
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home.kineStats.dep");
  const { n, code } = fmt(locale);
  const args = { name: depName(d), code: code(d), count: n(d.n2026), density: n(d.density, 1), national: n(NATIONAL.density, 1), region: d.region };
  const { canonical } = bilingualAlternates(`${BASE}/${depSlug(d)}`, locale);
  const description = t("metaDescription", args);
  return {
    title: { absolute: fits(60, t("metaTitleLong", args), t("metaTitle", args)) },
    description: fits(160, `${description} ${t("metaSource")}`, `${description} ${t("metaSourceShort")}`, description),
    // Version anglaise en ligne mais hors de Google (2026-12-20) : 100 pages au
    // texte presque identique, que personne ne cherche en anglais. Pas de
    // hreflang entre les deux versions, puisque l'une n'est pas indexable ; ne
    // pas la bloquer dans robots.txt, sinon Google ne lirait pas ce « noindex ».
    ...(locale !== "fr" ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical },
    openGraph: { type: "website", url: canonical, title: t("metaTitle", args), description: t("metaDescription", args), images: [{ url: "/donnees/carte-kines-par-departement-2026.png", width: 2000, height: 1560 }] },
  };
}

export default async function DepPage({ params }: Props) {
  const d = findDep((await params).dep);
  if (!d) notFound();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home.kineStats.dep");
  const { n, pct, ord, code } = fmt(locale);
  const href = (x: DepStat) => localizedHref(`${BASE}/${depSlug(x)}`, locale);
  const url = `${siteConfig.url}${href(d)}`;
  const total = DEPS.length;
  const rank = depRank(d);
  const above = d.density >= NATIONAL.density;
  const gap = Math.round(Math.abs(d.density / NATIONAL.density - 1) * 100);
  const g = growth(d);
  const base = { name: depName(d), code: code(d), region: d.region, count: n(d.n2026), density: n(d.density, 1), national: n(NATIONAL.density, 1) };
  const cmp = { ...base, gap, rank: ord(rank), total };

  const region = DEPS.filter((x) => x.region === d.region).sort((a, b) => b.density - a.density);
  const regionRank = region.findIndex((x) => x.code === d.code) + 1;
  const box = pathsBox(region.map((x) => x.code));
  // Voisins dans le classement national : deux au-dessus, deux en dessous.
  const sorted = [...DEPS].sort((a, b) => b.density - a.density);
  const near = sorted.slice(Math.max(0, rank - 3), rank + 2).filter((x) => x.code !== d.code);

  const kind = d.density < 100 ? "patientLow" : d.density >= NATIONAL.density * 1.2 ? "patientHigh" : "patientMid";
  const guideLinks = (slugs: string[]) =>
    slugs.map((s) => findGuide(s)).filter((x) => !!x).map((x) => ({ slug: x.slug, title: guideText(x, locale).title }));
  const guides = guideLinks(["kine-sans-ordonnance-acces-direct", "ordonnance-kine-validite-nombre-seances", "prix-seance-kine", "remboursement-seance-kine", "exercices-kine-a-la-maison"]);
  // Ces pages parlent de kinés : elles mènent aussi aux guides que les kinés cherchent (2026-12-30).
  const kineGuides = guideLinks(["salaire-kine", "forfait-fami-kine", "cotisation-ordre-kine", "comparatif-logiciel-exercices-kine"]);
  const [feesAvg, extraAvg] = KINE_FEES[d.code];
  const fGap = feesGap(d.code);
  const fees = { ...base, fees: n(feesAvg), extra: n(extraAvg), feesNational: n(FEES_NATIONAL[0]), extraNational: n(FEES_NATIONAL[1]), feesGap: Math.abs(fGap), feesRank: ord(feesRank(d.code)), total };

  const faq = [
    { question: t("faq1q", base), answer: t("faq1a", { ...base, lib: n(d.libDensity, 1), n2017: n(d.n2017) }) },
    { question: t("faq2q", base), answer: t(above ? "faq2aAbove" : "faq2aBelow", cmp) },
    { question: t("faq3q", fees), answer: t("faq3a", fees) },
  ];
  const facts = [
    { value: n(d.n2026), label: t("factCount") },
    { value: n(d.density, 1), label: t("factDensity", { national: n(NATIONAL.density, 1) }) },
    { value: n(d.libDensity, 1), label: t("factLib", { national: n(NATIONAL.libDensity, 1) }) },
    { value: pct(g), label: t("factGrowth", { national: pct(NATIONAL.growth) }) },
  ];
  const link = "font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900";
  const h2 = "font-display text-2xl font-semibold text-slate-900";
  const p = "mt-4 leading-relaxed text-slate-700";

  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("breadcrumb"), url: `${siteConfig.url}${localizedHref(BASE, locale)}` },
            { name: `${depName(d)} (${code(d)})`, url },
          ]),
          faqLd(faq),
        )}
      />
      <main className="mx-auto max-w-5xl px-6 pt-32 sm:pt-40">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-slate-500">
          <Link href={localizedHref(BASE, locale)} className="hover:text-slate-900">{t("breadcrumb")}</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-slate-700">{depName(d)}</span>
        </nav>
        <header className="mt-4 max-w-3xl">
          <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.4rem]">{t("heading", base)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{t("intro", base)}</p>
          <p className="mt-3 text-sm text-slate-500">{t("updated")}</p>
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-slate-200 py-7 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-sm leading-snug text-slate-600">{f.label}</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums text-slate-900 sm:text-3xl">{f.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-12 max-w-3xl">
          <h2 className={h2}>{t("compareTitle")}</h2>
          <p className={p}>{t(above ? "compareAbove" : "compareBelow", cmp)}</p>
          <p className={p}>
            {t("comparePop", {
              pop: n(Math.round(depPopulation(d) / 1000) * 1000),
              per: n(Math.round(depPopulation(d) / d.n2026)),
              perNational: n(Math.round(100000 / NATIONAL.density)),
            })}
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className={h2}>{t("trendTitle")}</h2>
          <p className={p}>
            {t(g < 0 ? "trendDown" : "trendUp", { n2017: n(d.n2017), n2026: n(d.n2026), growth: pct(g), national: pct(NATIONAL.growth) })}
            {g >= 0 ? ` ${t(g > NATIONAL.growth ? "trendFaster" : "trendSlower")}` : ""}
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className={h2}>{t("feesTitle", fees)}</h2>
          <p className={p}>{t(fGap === 0 ? "feesSame" : fGap > 0 ? "feesAbove" : "feesBelow", fees)}</p>
          <p className={p}>{t("feesExtra", fees)}</p>
          <h3 className="mt-6 font-semibold text-slate-900">{t("kineGuidesTitle")}</h3>
          <ul className="mt-3 space-y-2">
            {kineGuides.map((x) => (
              <li key={x.slug}>
                <Link href={localizedHref(`/guides/${x.slug}`, locale)} className={link}>{x.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className={h2}>{t("regionTitle", { region: d.region })}</h2>
          <p className={`${p} max-w-3xl`}>{region.length > 1 ? t("regionRank", { rank: ord(regionRank), count: region.length }) : t("regionAlone", { region: d.region })}</p>
          <div className={`mt-6 grid gap-6 ${box ? "md:grid-cols-[minmax(0,20rem)_1fr]" : ""}`}>
            {box && (
              <svg viewBox={box} role="img" aria-label={t("mapAlt", { region: d.region, name: depName(d) })} className="h-auto w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm">
                {region.filter((x) => DEP_PATHS[x.code]).map((x) => (
                  <path key={x.code} d={DEP_PATHS[x.code]} fill={densityColor(x.density)} stroke="#ffffff" strokeWidth={0.8} />
                ))}
                {DEP_PATHS[d.code] && <path d={DEP_PATHS[d.code]} fill="none" stroke="#0f172a" strokeWidth={2.2} />}
              </svg>
            )}
            <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white shadow-sm">
              <table className="w-full min-w-[34rem] text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th scope="col" className="px-3 py-2.5 text-left font-medium">{t("colDep")}</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colCount")}</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colDensity")}</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colGrowth")}</th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium">{t("colFees")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  {region.map((x) => (
                    <tr key={x.code} className={x.code === d.code ? "bg-blue-50/60" : undefined}>
                      <th scope="row" className="px-3 py-2.5 text-left font-medium text-slate-900">
                        {x.code === d.code ? depName(x) : <Link href={href(x)} className={link}>{depName(x)}</Link>}{" "}
                        <span className="font-normal text-slate-500">({code(x)})</span>
                      </th>
                      <td className="px-3 py-2.5 text-right">{n(x.n2026)}</td>
                      <td className="px-3 py-2.5 text-right font-medium text-slate-900">{n(x.density, 1)}</td>
                      <td className="px-3 py-2.5 text-right">{pct(growth(x))}</td>
                      <td className="px-3 py-2.5 text-right">{n(KINE_FEES[x.code][0])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className={h2}>{t("neighboursTitle")}</h2>
          <ul className="mt-4 space-y-2">
            {near.map((x) => (
              <li key={x.code} className="text-slate-700">
                <Link href={href(x)} className={link}>{depName(x)} ({code(x)})</Link>
                <span className="tabular-nums"> · {n(x.density, 1)} · {ord(depRank(x))}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className={h2}>{t("patientTitle")}</h2>
          <p className={p}>{t(kind)}</p>
          <h3 className="mt-6 font-semibold text-slate-900">{t("guidesTitle")}</h3>
          <ul className="mt-3 space-y-2">
            {guides.map((x) => (
              <li key={x.slug}>
                <Link href={localizedHref(`/guides/${x.slug}`, locale)} className={link}>{x.title}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 max-w-3xl">
          {faq.map((f) => (
            <div key={f.question} className="mt-6">
              <h2 className="font-semibold text-slate-900">{f.question}</h2>
              <p className="mt-2 leading-relaxed text-slate-700">{f.answer}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 max-w-3xl text-sm leading-relaxed text-slate-600">
          <p>
            <Link href={localizedHref(BASE, locale)} className={link}>{t("allDeps", { total })}</Link>
          </p>
          <p className="mt-4">{t("sourceNote")} {t("feesSource")}</p>
          <p className="mt-2">{t("reuse")}</p>
        </section>

        <section className="my-24 sm:my-32">
          <GuideCta audience="patient" />
        </section>
      </main>
    </GuidesShell>
  );
}
