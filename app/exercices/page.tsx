import type { Metadata } from "next";
import ExerciseCard from "@/components/ExerciseCard";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import { EXERCISES_HUB, EXERCISE_PAGES, nb } from "@/lib/content/exercisePages";
import { breadcrumbLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Liste des fiches d'exercices publiques, par zone du corps (français seulement).

const URL_ = `${siteConfig.url}/exercices`;
const AREAS = [...new Set(EXERCISE_PAGES.map((e) => e.area))];

export const metadata: Metadata = {
  title: { absolute: EXERCISES_HUB.seoTitle },
  description: EXERCISES_HUB.description,
  alternates: { canonical: URL_ },
  openGraph: { type: "website", title: EXERCISES_HUB.title, description: EXERCISES_HUB.description, url: URL_, images: ["/opengraph-image"] },
};

export default function ExercisesPage() {
  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          breadcrumbLd([{ name: siteConfig.name, url: siteConfig.url }, { name: EXERCISES_HUB.crumb, url: URL_ }]),
          {
            "@type": "CollectionPage",
            name: EXERCISES_HUB.title,
            url: URL_,
            inLanguage: "fr-FR",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: EXERCISE_PAGES.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.name, url: `${URL_}/${e.slug}` })),
            },
          },
        )}
      />
      <main className="mx-auto max-w-5xl px-6">
        <header className="pt-28 sm:pt-32">
          <h1 className="font-display max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl">{nb(EXERCISES_HUB.title)}</h1>
          <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-slate-600">{EXERCISES_HUB.intro}</p>
        </header>
        {AREAS.map((area) => (
          <section key={area} className="mt-14 sm:mt-16">
            <h2 className="font-display text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink">{area}</h2>
            <ul className="mt-6 grid gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
              {EXERCISE_PAGES.filter((e) => e.area === area).map((e) => (
                <li key={e.slug}><ExerciseCard exercise={e} /></li>
              ))}
            </ul>
          </section>
        ))}
        <section className="my-24 sm:my-28">
          <GuideCta audience="patient" source="exercices" />
        </section>
      </main>
    </GuidesShell>
  );
}
