import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import AuthorPhoto from "@/components/AuthorPhoto";
import ExerciseCard from "@/components/ExerciseCard";
import GuidesShell, { GuideCta, GuideTopicCta } from "@/components/GuidesShell";
import { CompareTable, RichText } from "@/components/GuideText";
import JsonLd from "@/components/JsonLd";
import ReadingTracker from "@/components/ReadingTracker";
import LoopVideo from "@/components/LoopVideo";
import { ACSM_SOURCE, DOSE, EXERCISES_HUB, EXERCISES_PUBLISHED, EXERCISE_PAGES, findExercise, LABELS, nb } from "@/lib/content/exercisePages";
import { AUTHOR } from "@/lib/seo/author";
import { outboundRel } from "@/lib/seo/links";
import { articleLd, breadcrumbLd, faqLd, graph, videoLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Fiche publique d'un exercice (contenu : lib/content/exercisePages.ts), en
// français seulement. Chaque intertitre est une question, et sa réponse vient
// juste en dessous.

type Props = { params: Promise<{ slug: string }> };

const H2 = "font-display text-balance text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.95rem] sm:leading-[1.15]";
const P = "mt-4 max-w-[42rem] text-pretty text-[1.0625rem] leading-relaxed text-slate-700";

export function generateStaticParams() {
  return EXERCISE_PAGES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = findExercise((await params).slug);
  if (!e) return {};
  const canonical = `${siteConfig.url}/exercices/${e.slug}`;
  return {
    title: { absolute: e.seoTitle },
    description: e.description,
    alternates: { canonical },
    openGraph: { type: "article", title: e.title, description: e.description, url: canonical, images: [`/exercices-video/${e.video}.jpg`] },
  };
}

export default async function ExercisePage({ params }: Props) {
  const e = findExercise((await params).slug);
  if (!e) notFound();
  const t = await getTranslations("home.guides");
  const url = `${siteConfig.url}/exercices/${e.slug}`;
  const src = `/exercices-video/${e.video}.mp4`;
  const poster = `/exercices-video/${e.video}.jpg`;
  const updated = new Date(e.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          articleLd({ url, title: e.title, description: e.description, published: EXERCISES_PUBLISHED, updated: e.updated, locale: "fr", image: siteConfig.url + poster }),
          videoLd({ page: url, name: e.title, description: e.answer, src: siteConfig.url + src, poster: siteConfig.url + poster, seconds: e.seconds, uploaded: EXERCISES_PUBLISHED }),
          breadcrumbLd([
            { name: siteConfig.name, url: siteConfig.url },
            { name: EXERCISES_HUB.crumb, url: `${siteConfig.url}/exercices` },
            { name: e.name, url },
          ]),
          faqLd(e.faq.map((f) => ({ question: f.q, answer: f.a }))),
        )}
      />
      <main className="mx-auto max-w-6xl px-6 pt-24 sm:pt-28">
        <header className="grid gap-x-14 gap-y-7 md:grid-cols-[minmax(0,1fr)_15rem] lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div>
            <nav aria-label={t("breadcrumb")} className="flex items-center gap-1 text-sm text-slate-500">
              <Link href="/" className="font-medium text-blue-600 hover:underline">{siteConfig.name}</Link>
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
              <Link href="/exercices" className="font-medium text-blue-600 hover:underline">{EXERCISES_HUB.crumb}</Link>
              <ChevronRight className="h-3.5 w-3.5 max-sm:hidden" strokeWidth={2} />
              <span className="max-sm:hidden">{e.name}</span>
            </nav>
            <h1 className="font-display mt-4 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] text-slate-900 sm:text-[2.35rem] lg:text-[2.6rem]">{nb(e.title)}</h1>
            <div className="mt-5 flex items-center gap-3 text-sm text-slate-500">
              <AuthorPhoto size={40} />
              <p>
                {t.rich("byline", {
                  name: AUTHOR.name,
                  link: (c) => <Link href={`/a-propos#${AUTHOR.anchor}`} className="underline underline-offset-4 hover:text-slate-900">{c}</Link>,
                })}. {t("updated", { date: updated })}
              </p>
            </div>
            <p className="mt-7 max-w-[44rem] text-pretty text-[1.2rem] font-medium leading-relaxed text-ink">{e.answer}</p>
            <dl className="mt-6 grid max-w-[42rem] grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 border-t border-line pt-4 text-[0.95rem]">
              <dt className="text-slate-500">{LABELS.area}</dt>
              <dd className="text-slate-900">{e.area}</dd>
              <dt className="text-slate-500">{LABELS.gear}</dt>
              <dd className="text-slate-900">{e.gear}</dd>
            </dl>
          </div>
          <LoopVideo
            src={src}
            poster={poster}
            label={`Vidéo : ${e.name}`}
            controls
            className="aspect-[9/16] w-full rounded-2xl bg-slate-200 object-cover max-md:mx-auto max-md:max-h-[70dvh] max-md:w-auto md:max-h-[calc(100dvh-8.5rem)] md:w-auto md:justify-self-end"
          />
        </header>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
          <article className="w-full max-w-[51rem]">
            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.how(e))}</h2>
              <ol className="mt-6 max-w-[42rem] space-y-3.5">
                {e.steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[1.75rem_1fr] text-[1.0625rem] leading-relaxed text-slate-700">
                    <span aria-hidden className="font-semibold tabular-nums text-brand">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.mistakes)}</h2>
              <CompareTable table={{ columns: LABELS.mistakesColumns, rows: e.mistakes.map((m) => [m.wrong, m.right]) }} locale="fr" />
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.muscles(e))}</h2>
              <p className={P}>{e.muscles}</p>
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.levels)}</h2>
              <CompareTable table={{ columns: LABELS.levelsColumns, rows: e.levels.map((l) => [l.name, l.how]) }} locale="fr" />
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.dose)}</h2>
              <p className={P}>{DOSE[e.kind]}</p>
              <p className={P}>{e.dose}</p>
            </section>

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{nb(LABELS.stop)}</h2>
              <p className={P}>{LABELS.stopBody}</p>
            </section>

            <GuideTopicCta slug={`exercice-${e.slug}`} audience="patient" className="mt-12 lg:hidden" />

            <section className="mt-14 sm:mt-16">
              <h2 className={H2}>{t("faq")}</h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {e.faq.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-pretty text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">{nb(f.q)}</h3>
                    <p className="mt-2 max-w-[42rem] text-pretty text-[1.0625rem] leading-relaxed text-slate-700">{f.a}</p>
                  </div>
                ))}
              </div>
              <p className={P}><RichText text={LABELS.forKine} locale="fr" /></p>
            </section>

            <ReadingTracker />
            {e.kind !== "control" && (
              <section className="mt-12 max-w-[42rem]">
                <h2 className="font-display text-lg font-semibold text-slate-900">{t("sources")}</h2>
                <p className="mt-3 text-[0.95rem]">
                  <a href={ACSM_SOURCE.url} target="_blank" rel={outboundRel(ACSM_SOURCE.url)} className="text-blue-600 underline-offset-4 hover:underline">{ACSM_SOURCE.label}</a>
                </p>
              </section>
            )}

            <aside className="mt-10 flex gap-5 border-t border-line pt-6 text-[0.95rem] leading-relaxed text-slate-600">
              <AuthorPhoto size={72} className="max-sm:hidden" />
              <p>
                {LABELS.author(AUTHOR.name)}{" "}
                <Link href={`/a-propos#${AUTHOR.anchor}`} className="text-blue-600 underline-offset-4 hover:underline">{t("authorMore")}</Link>
              </p>
            </aside>
          </article>

          <div className="pt-16 max-lg:hidden">
            <GuideTopicCta slug={`exercice-${e.slug}`} audience="patient" className="sticky top-24" />
          </div>
        </div>

        <section className="mt-20 sm:mt-24">
          <h2 className="font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink sm:text-[1.75rem]">{LABELS.related}</h2>
          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-3">
            {e.related.map((s) => {
              const r = findExercise(s);
              return r ? <li key={s}><ExerciseCard exercise={r} /></li> : null;
            })}
          </ul>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2.5 border-t border-line pt-6 text-[0.95rem] font-medium">
            <Link href="/exercices" className="text-blue-600 underline underline-offset-4">{LABELS.all}</Link>
            {LABELS.guides.map((g) => (
              <Link key={g.href} href={g.href} className="text-blue-600 underline underline-offset-4">{g.label}</Link>
            ))}
          </p>
        </section>

        <section className="my-20 sm:my-28">
          <GuideCta audience="patient" source={`exercice-${e.slug}`} />
        </section>
      </main>
    </GuidesShell>
  );
}
