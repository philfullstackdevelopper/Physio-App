import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta, GuideTopicCta } from "@/components/GuidesShell";
import Reveal from "@/components/Reveal";
import GuideTool from "@/components/GuideTools";
import EmbedCode from "@/components/EmbedCode";
import CotationTable from "@/components/CotationTable";
import PatientPriceTable from "@/components/PatientPriceTable";
import JsonLd from "@/components/JsonLd";
import { GUIDES, findGuide, type GuideSection } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import GuideVisual from "@/components/GuideVisual";
import { GUIDE_VISUALS } from "@/lib/content/guideVisuals";
import { articleLd, breadcrumbLd, calculatorLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Un guide public (contenu : lib/content/guides.ts ; textes d'interface :
// home.json, home.guides). Même habillage que l'accueil.

type Props = { params: Promise<{ slug: string }> };

/** Auteur des guides (identique à l'auteur des données Article, lib/seo/structuredData.ts). */
const AUTHOR = "Philippe Maupain";

/**
 * Liens dans le texte d'un guide : « [texte](/adresse) » dans lib/content/guides.ts
 * devient un vrai lien. Les liens internes entre guides aident Google à trouver
 * les pages et à comprendre de quoi elles parlent (texte du lien = sujet visé).
 */
function RichText({ text, locale }: { text: string; locale: Locale }) {
  const parts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (!m) return part;
        return (
          <Link key={i} href={localizedHref(m[2], locale)} className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700">
            {m[1]}
          </Link>
        );
      })}
    </>
  );
}

/** Ancre d'un intertitre : « Qui paie ? » → « qui-paie » (menu « Sur cette page »). */
const anchor = (heading: string) =>
  heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Tableau comparatif d'un guide ; sur téléphone, le critère passe au-dessus des deux colonnes. */
function CompareTable({ table, locale }: { table: NonNullable<GuideSection["table"]>; locale: Locale }) {
  return (
    <table className="mt-6 w-full border-collapse text-left text-[0.95rem] leading-snug text-slate-700 max-sm:block">
      <thead className="max-sm:block">
        <tr className="border-b border-slate-300 align-bottom text-slate-900 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4">
          {table.columns.map((c, i) => (
            <th key={c} scope="col" className={`py-2.5 pr-4 font-semibold max-sm:pr-0 ${i === 0 ? "w-[28%] max-sm:sr-only" : ""}`}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody className="max-sm:block">
        {table.rows.map((r) => (
          <tr key={r[0]} className="border-b border-slate-200 align-top max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:py-3">
            {r.map((cell, i) =>
              i === 0 ? (
                <th key={i} scope="row" className="py-3 pr-4 font-medium text-slate-900 max-sm:col-span-2 max-sm:pb-1.5 max-sm:pr-0 max-sm:pt-0 max-sm:text-sm max-sm:text-slate-500">{cell}</th>
              ) : (
                <td key={i} className="py-3 pr-4 max-sm:p-0"><RichText text={cell} locale={locale} /></td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  const locale = await getLocale();
  const text = guideText(guide, locale);
  const alternates = bilingualAlternates(`/guides/${slug}`, locale);
  return {
    // Titre Google = titre affiché (H1), ou sa version courte (seoTitle), sans « · EasyPhysio » ajouté : les
    // titres des guides font déjà ~50 caractères, et Google coupe vers 60.
    title: { absolute: text.seoTitle ?? text.title },
    description: text.seoDescription ?? text.description,
    // Adresse française /guides/<slug>, anglaise /en/guides/<slug> (lib/i18n/localizedPaths.ts).
    alternates,
    openGraph: { type: "article", title: text.title, description: text.description, url: alternates.canonical },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home.guides");
  const text = guideText(guide, locale);
  const url = bilingualAlternates(`/guides/${slug}`, locale).canonical;
  const guidesHref = localizedHref("/guides", locale);
  const visuals = GUIDE_VISUALS[slug];
  const updated = new Date(guide.updated).toLocaleDateString(intlTag(locale), { day: "numeric", month: "long", year: "numeric" });
  // « À lire aussi » : 3 guides du même public, en commençant juste après
  // celui-ci dans la liste (en boucle) : chaque guide est ainsi cité par ses
  // voisins, aucun ne reste sans lien (audit SEO du 2026-12-09).
  const same = GUIDES.filter((g) => g.audience === guide.audience);
  const start = same.findIndex((g) => g.slug === slug);
  const rotated = [...same.slice(start + 1), ...same.slice(0, start)];
  const others = [...rotated, ...GUIDES.filter((g) => g.audience !== guide.audience)]
    .slice(0, 3)
    .map((g) => ({ slug: g.slug, ...guideText(g, locale) }));

  const toc = [
    ...(guide.tool === "cotation" ? [{ id: "tableau", label: (await getTranslations("home.guides.tools.ngapTable"))("title") }] : []),
    ...(guide.slug === "prix-seance-kine" ? [{ id: "prix-par-motif", label: (await getTranslations("home.guides.tools.patientPrices"))("title") }] : []),
    ...text.sections.map((s) => ({ id: anchor(s.heading), label: s.heading })),
    ...(text.faq?.length ? [{ id: "faq", label: t("faq") }] : []),
  ];

  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          articleLd({ url, title: text.title, description: text.description, published: guide.published, updated: guide.updated, locale: locale === "en" ? "en" : "fr" }),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url: `${siteConfig.url}${guidesHref}` },
            { name: text.title, url },
          ]),
          ...(guide.tool ? [calculatorLd({ url, name: text.title, description: text.description, locale: locale === "en" ? "en" : "fr" })] : []),
          // Liens « [texte](/adresse) » réduits à leur texte dans les données.
          ...(text.faq?.length ? [faqLd(text.faq.map((f) => ({ question: f.q, answer: f.a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1") })))] : []),
        )}
      />
      <main className="mx-auto max-w-5xl px-6 pt-24 sm:pt-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,42rem)_15.5rem] lg:justify-between lg:gap-10">
        <article className="mx-auto w-full max-w-2xl lg:mx-0">
          <header className="animate-[pageIn_0.22s_ease-out_both]">
            <nav aria-label={t("breadcrumb")} className="flex items-center gap-1 text-sm text-slate-500">
              <Link href={guidesHref} prefetch className="font-medium text-blue-600 hover:underline">{t("title")}</Link>
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              <span>{guide.audience === "kine" ? t("forKine") : t("forPatient")}</span>
            </nav>
            <h1 className="font-display mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900 sm:text-[2.4rem]">
              {text.title}
            </h1>
            {/* « En bref » répond déjà : la description ne reste que pour Google
                (2026-12-21 : elle disait deux fois la même chose avant la réponse). */}
            {!text.summary && <p className="mt-5 text-lg leading-relaxed text-slate-600">{text.description}</p>}
            {/* Auteur visible (expérience vécue, E-E-A-T) — même nom que articleLd. */}
            <p className="mt-3 text-sm text-slate-500">
              {t("byline", { name: AUTHOR })} · {t("updated", { date: updated })}
            </p>
          </header>

          {text.summary && (
            <div className="mt-5 rounded-2xl border-l-4 border-blue-500 bg-blue-50/60 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{t("summary")}</p>
              <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-slate-800"><RichText text={text.summary} locale={locale} /></p>
            </div>
          )}

          {visuals?.hero && !(visuals.heroFrOnly && locale === "en") && <GuideVisual visual={visuals.hero} locale={locale === "en" ? "en" : "fr"} className="mt-6" />}

          {/* Téléphone et tablette : le bouton juste après la réponse (ou après le
              calculateur). Ordinateur : il reste visible à droite. */}
          {!guide.tool && <GuideTopicCta slug={slug} audience={guide.audience} className="mt-5 lg:hidden" />}

          {/* Menu repliable : va droit à la bonne partie (audit du 2026-12-20). */}
          {toc.length >= 4 && (
            <details className="group mt-6 lg:hidden">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 text-sm font-medium text-blue-600 [&::-webkit-details-marker]:hidden">
                <ChevronRight className="h-4 w-4 transition group-open:rotate-90" strokeWidth={2} />
                {t("onThisPage", { count: toc.length })}
              </summary>
              <nav aria-label={t("onThisPage", { count: toc.length })}>
                <ol className="mt-2 space-y-1 border-l border-slate-200 pl-4">
                  {toc.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} className="block py-1 text-[0.95rem] leading-snug text-slate-700 hover:text-blue-600">{x.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            </details>
          )}

          {guide.tool && <GuideTool tool={guide.tool} />}
          {guide.tool && <GuideTopicCta slug={slug} audience={guide.audience} className="mt-8 lg:hidden" />}
          {guide.tool && <EmbedCode tool={guide.tool} slug={guide.slug} title={text.title} />}
          {guide.tool === "cotation" && <CotationTable />}
          {guide.slug === "prix-seance-kine" && <PatientPriceTable lang={locale === "en" ? "en" : "fr"} />}

          <div className="mt-10 border-t border-slate-200/70 pt-2">
            {text.sections.map((s, i) => (
              <section key={s.heading} id={anchor(s.heading)} className="mt-10 scroll-mt-28">
                <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-[1.0625rem] leading-relaxed text-slate-700"><RichText text={p} locale={locale} /></p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[1.0625rem] leading-relaxed text-slate-700">
                        <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span><RichText text={b} locale={locale} /></span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.table && <CompareTable table={s.table} locale={locale} />}
                {visuals?.sections?.[i] && <GuideVisual visual={visuals.sections[i]} locale={locale === "en" ? "en" : "fr"} className="mt-8" />}
              </section>
            ))}
            {text.faq && text.faq.length > 0 && (
              <section id="faq" className="mt-10 scroll-mt-28">
                <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">{t("faq")}</h2>
                {text.faq.map((f) => (
                  <div key={f.q} className="mt-5">
                    <h3 className="font-semibold text-slate-900">{f.q}</h3>
                    <p className="mt-1.5 text-[1.0625rem] leading-relaxed text-slate-700"><RichText text={f.a} locale={locale} /></p>
                  </div>
                ))}
              </section>
            )}
            {text.sources && text.sources.length > 0 && (
              <section className="mt-10">
                <h2 className="font-display text-lg font-semibold text-slate-900">{t("sources")}</h2>
                <ul className="mt-3 space-y-1.5 text-[0.95rem]">
                  {text.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline-offset-4 hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="mt-12 rounded-2xl border border-slate-200/70 bg-white p-5 text-[0.95rem] leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-900">{t("authorTitle")}</p>
            <p className="mt-1.5">{t("authorBody", { name: AUTHOR })}</p>
          </aside>
        </article>

        {/* Ordinateur : bouton et menu restent à l'écran pendant la lecture. */}
        <div className="max-lg:hidden">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto">
            <GuideTopicCta slug={slug} audience={guide.audience} />
            {toc.length >= 4 && (
              <nav aria-label={t("onThisPage", { count: toc.length })} className="mt-6">
                <p className="text-sm font-semibold text-slate-900">{t("tocTitle")}</p>
                <ol className="mt-2 space-y-0.5 border-l border-slate-200 pl-3.5">
                  {toc.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} className="block py-1 text-sm leading-snug text-slate-600 hover:text-blue-600">{x.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
        </div>
        </div>

        <Reveal>
          <section className="mt-20 sm:mt-24">
            <GuideCta audience={guide.audience} source={`guide-${slug}`} />
          </section>
        </Reveal>

        <Reveal>
          <section className="my-20 sm:my-24">
            <h2 className="font-display text-2xl font-semibold leading-tight text-slate-900">{t("more")}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={localizedHref(`/guides/${o.slug}`, locale)}
                    prefetch
                    className="group flex h-full flex-col rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                  >
                    <span className="font-display flex-1 font-semibold leading-snug text-slate-900">{o.title}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600">
                      {t("read")}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </main>
    </GuidesShell>
  );
}
