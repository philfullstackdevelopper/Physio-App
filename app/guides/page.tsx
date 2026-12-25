import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { GUIDES } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import { guideThumb } from "@/lib/content/guideVisuals";
import { breadcrumbLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";

// Liste des guides publics (contenu : lib/content/guides.ts ; textes
// d'interface : home.json, home.guides). Même habillage que l'accueil.
export async function generateMetadata() {
  const t = await getTranslations("home.guides");
  const locale = await getLocale();
  // Adresse française /guides, anglaise /en/guides (lib/i18n/localizedPaths.ts).
  return { title: t("metaTitle"), description: t("metaDescription"), alternates: bilingualAlternates("/guides", locale) };
}

export default async function GuidesPage() {
  const t = await getTranslations("home.guides");
  const ts = await getTranslations("home.kineStats");
  const locale = await getLocale();
  const cards = GUIDES.map((g) => ({ slug: g.slug, audience: g.audience, thumb: guideThumb(g.slug, locale === "fr" ? "fr" : "en"), ...guideText(g, locale) }));
  const kine = cards.filter((g) => g.audience === "kine");
  // Guides kiné : ceux qui montrent l'appli (avec vignette) d'abord, puis les règles et tarifs.
  const groups = [
    { key: "tools", title: t("kineTools"), label: t("forKine"), items: kine.filter((g) => g.thumb) },
    { key: "rules", title: t("kineRules"), label: t("forKine"), items: kine.filter((g) => !g.thumb) },
    { key: "patient", title: t("forPatient"), label: null, items: cards.filter((g) => g.audience === "patient").sort((a, b) => Number(!!b.thumb) - Number(!!a.thumb)) },
  ];
  return (
    <GuidesShell>
      <JsonLd
        data={graph(
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url: `${siteConfig.url}${localizedHref("/guides", locale)}` },
          ]),
          // Liste des guides pour les moteurs et les assistants IA (2026-12-21).
          {
            "@type": "CollectionPage",
            name: t("heading"),
            url: `${siteConfig.url}${localizedHref("/guides", locale)}`,
            inLanguage: locale,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: groups.flatMap((gr) => gr.items).map((it, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: it.title,
                url: `${siteConfig.url}${localizedHref(`/guides/${it.slug}`, locale)}`,
              })),
            },
          },
        )}
      />
      <main className="mx-auto max-w-5xl px-6 pt-32 sm:pt-40">
        <header className="max-w-2xl animate-[pageIn_0.22s_ease-out_both]">
          <p className="text-sm font-semibold text-blue-600">{t("title")}</p>
          <h1 className="font-display mt-2 text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem]">
            {t("heading")}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{t("intro")}</p>
          <Link href={localizedHref("/chiffres-kinesitherapeutes", locale)} className="mt-5 inline-flex items-center gap-1.5 font-medium text-blue-700 underline-offset-4 hover:underline">
            {ts("guidesTeaser")}
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </header>

        {groups.map((group) => (
          <Reveal key={group.key}>
            <section className="mt-16 sm:mt-20">
              {group.label && <p className="text-sm font-semibold text-blue-600">{group.label}</p>}
              <h2 className="font-display mt-1 text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl">{group.title}</h2>
              <ul className={`mt-8 grid gap-4 max-sm:mt-6 max-sm:gap-3 sm:grid-cols-2 ${group.key === "tools" ? "lg:grid-cols-3" : ""}`}>
                {group.items.map((g) => (
                  <li key={g.slug} className={group.key === "patient" && g.thumb ? "sm:col-span-2" : ""}>
                    <Link
                      href={localizedHref(`/guides/${g.slug}`, locale)}
                      prefetch
                      className={`group flex h-full overflow-hidden sm:flex-col rounded-2xl border border-slate-200/70 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md ${group.key === "patient" && g.thumb ? "sm:!flex-row" : ""}`}
                    >
                      {g.thumb && (
                        // eslint-disable-next-line @next/next/no-img-element -- vignette statique déjà compressée
                        <img src={g.thumb} alt="" width={800} height={450} loading="lazy" className={`border-slate-100 object-cover max-sm:w-28 max-sm:shrink-0 max-sm:border-r sm:aspect-video sm:h-auto ${group.key === "patient" ? "sm:w-1/2 sm:border-r" : "sm:w-full sm:border-b"}`} />
                      )}
                      <span className="flex flex-1 flex-col p-6 max-sm:p-4">
                        <span className="font-display text-lg font-semibold leading-snug max-sm:text-base text-slate-900">{g.title}</span>
                        <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 max-sm:hidden">{g.description}</span>
                        <span className="mt-5 inline-flex max-sm:mt-2 items-center gap-1.5 text-sm font-medium text-blue-600">
                          {t("read")}
                          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" strokeWidth={2} />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        ))}

        <Reveal>
          <section className="my-24 sm:my-32">
            <GuideCta audience="kine" />
          </section>
        </Reveal>
      </main>
    </GuidesShell>
  );
}
