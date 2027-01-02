import { GuideKeyFigures } from "@/components/GuideKeyFigures";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta, GuideTopicCta } from "@/components/GuidesShell";
import { GuideFigure, GuideTile } from "@/components/GuideFigure";
import GuideTool from "@/components/GuideTools";
import EmbedCode from "@/components/EmbedCode";
import CotationTable from "@/components/CotationTable";
import PatientPriceTable from "@/components/PatientPriceTable";
import AuthorPhoto from "@/components/AuthorPhoto";
import JsonLd from "@/components/JsonLd";
import ReadingTracker from "@/components/ReadingTracker";
import { EXERCISE_PAGES } from "@/lib/content/exercisePages";
import { AUTHOR } from "@/lib/seo/author";
import { GUIDES, findGuide } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import { CompareTable, GuideBullets, RichText } from "@/components/GuideText";
import GuideVisual from "@/components/GuideVisual";
import { GUIDE_CHARTS } from "@/lib/content/guideCharts";
import { relatedGuides } from "@/lib/content/relatedGuides";
import { GUIDE_VISUALS } from "@/lib/content/guideVisuals";
import { outboundRel } from "@/lib/seo/links";
import { articleLd, breadcrumbLd, faqLd, itemListLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Un guide public (contenu : lib/content/guides.ts ; textes d'interface :
// home.json, home.guides). Même habillage que l'accueil.

type Props = { params: Promise<{ slug: string }> };

/** Ancre d'un intertitre : « Qui paie ? » → « qui-paie » (menu « Sur cette page »). */
const anchor = (heading: string) =>
  heading
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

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

/** Texte sans liens « [texte](/adresse) », pour les données structurées. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home.guides");
  const text = guideText(guide, locale);
  const url = bilingualAlternates(`/guides/${slug}`, locale).canonical;
  const guidesHref = localizedHref("/guides", locale);
  const visuals = GUIDE_VISUALS[slug] ?? GUIDE_CHARTS[slug];
  const updated = new Date(guide.updated).toLocaleDateString(intlTag(locale), { day: "numeric", month: "long", year: "numeric" });
  // « À lire aussi » : des guides du même sujet (lib/content/relatedGuides.ts).
  // Les 3 premiers en images, les autres en simples liens dessous.
  const related = relatedGuides(slug)
    .flatMap((r) => findGuide(r) ?? [])
    .map((g) => ({ slug: g.slug, ...guideText(g, locale) }));
  const others = related.slice(0, 3);
  const moreLinks = related.slice(3);

  // Pages où un kiné choisit son logiciel : liées depuis le corps de chaque guide
  // kiné, avec leur titre exact (2026-12-30). Elles ne l'étaient presque pas.
  const tFeatures = await getTranslations("home.productFeatures");
  const tHub = await getTranslations("home.productHub");
  const tPricing = await getTranslations("home.productPricing");
  const choose = guide.audience === "kine"
    ? [
        ...["comparatif-logiciel-exercices-kine", "logiciel-exercices-kine-gratuit", "alternative-physitrack"].flatMap((s) => {
          const g = s === slug ? undefined : findGuide(s);
          return g ? [{ href: `/guides/${s}`, label: guideText(g, locale).title }] : [];
        }),
        { href: "/logiciel-exercices-kine", label: tHub("title") },
        { href: "/tarifs", label: tPricing("metaTitle") },
        { href: "/fonctionnalites", label: tFeatures("metaTitle") },
      ]
    : [];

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
          articleLd({ url, title: text.title, description: text.description, published: guide.published, updated: guide.updated, locale: locale === "fr" ? "fr" : "en" }),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url: `${siteConfig.url}${guidesHref}` },
            { name: text.title, url },
          ]),
          // Logiciels du tableau principal (section marquée « tools »).
          ...text.sections.flatMap((s) => (s.table?.tools ? [itemListLd({ url, name: s.heading, items: s.table.rows.map(([name]) => plain(name)) })] : [])),
          // Liens « [texte](/adresse) » réduits à leur texte dans les données.
          ...(text.faq?.length ? [faqLd(text.faq.map((f) => ({ question: f.q, answer: plain(f.a) })))] : []),
        )}
      />
      <main>
        {/* En-tête clair, comme la page des chiffres : titre, date, puis les chiffres clés. */}
        <header className="mx-auto max-w-6xl px-6 pt-24 sm:pt-28">
          <div className="grid gap-x-12 md:grid-cols-[minmax(0,1fr)_12rem] md:items-center lg:grid-cols-[minmax(0,1fr)_15.5rem]">
            <div>
              <nav aria-label={t("breadcrumb")} className="flex items-center gap-1 text-sm text-slate-500">
                <Link href={localizedHref("/", locale)} className="font-medium text-blue-600 hover:underline">{siteConfig.name}</Link>
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
                <Link href={guidesHref} prefetch className="font-medium text-blue-600 hover:underline">{t("title")}</Link>
                <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{guide.audience === "kine" ? t("forKine") : t("forPatient")}</span>
              </nav>
              <h1 className="font-display mt-4 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-slate-900 sm:text-[2.35rem] lg:text-[2.6rem]">{text.title}</h1>
              <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
                <AuthorPhoto size={40} />
                <p>
                  {t.rich("byline", {
                    name: AUTHOR.name,
                    link: (c) => <Link href={localizedHref(`/a-propos#${AUTHOR.anchor}`, locale)} className="underline underline-offset-4 hover:text-slate-900">{c}</Link>,
                  })}. {t("updated", { date: updated })}
                </p>
              </div>
            </div>
            <GuideFigure slug={slug} className="hidden w-full md:block" />
          </div>
          <GuideKeyFigures slug={slug} locale={locale} />
        </header>

        <div className="mx-auto max-w-6xl px-6 pt-10 sm:pt-14">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
        <article className="mx-auto w-full max-w-[51rem] lg:mx-0">
          {!text.summary && <p className="max-w-[42rem] text-pretty text-xl leading-normal text-ink">{text.description}</p>}

          {text.summary && (
            <p className="max-w-[44rem] text-pretty text-[1.2rem] font-medium leading-relaxed text-ink sm:text-[1.375rem] sm:leading-[1.5]"><RichText text={text.summary} locale={locale} /></p>
          )}

          {visuals?.hero && !(visuals.heroFrOnly && locale !== "fr") && <GuideVisual visual={visuals.hero} locale={locale === "fr" ? "fr" : "en"} className="mt-9" />}

          {/* Téléphone et tablette : le bouton juste après la réponse (ou après le
              calculateur). Ordinateur : il reste visible à droite. */}
          {!guide.tool && <GuideTopicCta slug={slug} audience={guide.audience} className="mt-5 lg:hidden" />}

          {/* Menu repliable : va droit à la bonne partie (audit du 2026-12-20). */}
          {toc.length >= 4 && (
            <details className="group mt-6 lg:hidden">
              <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-1 text-sm font-medium text-blue-600 [&::-webkit-details-marker]:hidden">
                <ChevronRight className="h-4 w-4 transition-transform duration-150 ease-out group-open:rotate-90" strokeWidth={2} />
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
          {guide.slug === "prix-seance-kine" && <PatientPriceTable lang={locale === "fr" ? "fr" : "en"} />}

          <div className="mt-4">
            {text.sections.map((s, i) => (
              <section key={s.heading} id={anchor(s.heading)} className="mt-14 scroll-mt-28 sm:mt-20">
                <h2 className="font-display text-balance text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.95rem] sm:leading-[1.15]">{s.heading}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 max-w-[42rem] text-pretty text-[1.0625rem] leading-relaxed text-slate-700"><RichText text={p} locale={locale} /></p>
                ))}
                {s.bullets && <GuideBullets items={s.bullets} locale={locale} />}
                {s.table && <CompareTable table={s.table} locale={locale} />}
                {visuals?.sections?.[i] && <GuideVisual visual={visuals.sections[i]} locale={locale === "fr" ? "fr" : "en"} className="mt-8" />}
              </section>
            ))}
            {text.faq && text.faq.length > 0 && (
              <section id="faq" className="mt-14 scroll-mt-28 sm:mt-20">
                <h2 className="font-display text-balance text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.95rem] sm:leading-[1.15]">{t("faq")}</h2>
                <div className="mt-6 divide-y divide-line border-y border-line">
                  {text.faq.map((f) => (
                    <div key={f.q} className="py-5">
                      <h3 className="text-pretty text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">{f.q}</h3>
                      <p className="mt-2 max-w-[42rem] text-pretty text-[1.0625rem] leading-relaxed text-slate-700"><RichText text={f.a} locale={locale} /></p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            <ReadingTracker />
            {text.sources && text.sources.length > 0 && (
              <section className="mt-14 max-w-[42rem]">
                <h2 className="font-display text-lg font-semibold text-slate-900">{t("sources")}</h2>
                <ul className="mt-3 space-y-1.5 text-[0.95rem]">
                  {text.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel={outboundRel(s.url)} className="text-blue-600 underline-offset-4 hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="mt-10 flex gap-5 border-t border-line pt-6 text-[0.95rem] leading-relaxed text-slate-600">
            <AuthorPhoto size={72} className="max-sm:hidden" />
            <div>
              <p className="font-semibold text-slate-900">{t("authorTitle")}</p>
              <p className="mt-1.5">
                {t("authorBody", { name: AUTHOR.name })}{" "}
                <Link href={localizedHref(`/a-propos#${AUTHOR.anchor}`, locale)} className="text-blue-600 underline-offset-4 hover:underline">{t("authorMore")}</Link>
              </p>
            </div>
          </aside>
        </article>

        {/* Ordinateur : bouton et menu restent à l'écran pendant la lecture. */}
        <div className="max-lg:hidden">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-1 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin]">
            {toc.length >= 4 && (
              <nav aria-label={t("onThisPage", { count: toc.length })} className="mb-8">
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
            <GuideTopicCta slug={slug} audience={guide.audience} />
          </div>
        </div>
        </div>

        <section className="mt-20 sm:mt-28">
          <h2 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">{t("more")}</h2>
          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-[1.5fr_1fr_1fr]">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={localizedHref(`/guides/${o.slug}`, locale)}
                  prefetch
                  className="group flex gap-4 rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand sm:flex-col sm:gap-3.5"
                >
                  <GuideTile slug={o.slug} className="h-24 w-28 shrink-0 rounded-xl sm:h-44 sm:w-full" />
                  <span className="font-display text-pretty font-semibold leading-snug text-ink underline-offset-4 group-hover:underline max-sm:self-center sm:text-lg">{o.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          {moreLinks.length > 0 && (
            <ul className="mt-8 grid gap-x-10 gap-y-2.5 text-[0.95rem] sm:grid-cols-2">
              {moreLinks.map((o) => (
                <li key={o.slug}>
                  <Link href={localizedHref(`/guides/${o.slug}`, locale)} className="text-blue-600 underline-offset-4 hover:underline">{o.title}</Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-10 border-t border-line pt-6 text-[0.95rem]">
            {choose.length > 0 && (
              <>
                <h3 className="font-semibold text-slate-900">{t("choose")}</h3>
                <ul className="mt-3 grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
                  {choose.map((c) => (
                    <li key={c.href}>
                      <Link href={localizedHref(c.href, locale)} className="text-blue-600 underline-offset-4 hover:underline">{c.label}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {/* Sur ce seul guide : douze liens sur tous les guides patients retiraient
                12 à 17 % de force aux guides de prix et de remboursement (simulation du 2026-12-31). */}
            {locale === "fr" && slug === "exercices-kine-a-la-maison" && (
              <>
                <h3 className="font-semibold text-slate-900">Exercices expliqués en vidéo</h3>
                <ul className="mb-5 mt-3 grid gap-x-10 gap-y-2.5 sm:grid-cols-3">
                  {EXERCISE_PAGES.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/exercices/${e.slug}`} prefetch={false} className="text-blue-600 underline-offset-4 hover:underline">{e.name}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <Link href={guidesHref} className={`inline-block font-medium text-blue-600 underline underline-offset-4 ${choose.length > 0 ? "mt-5" : ""}`}>{t("allGuides")}</Link>
          </div>
        </section>

        <section className="my-20 sm:my-28">
          <GuideCta audience={guide.audience} source={`guide-${slug}`} />
        </section>
        </div>
      </main>
    </GuidesShell>
  );
}
