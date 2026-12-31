import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import { GuideFigure, GuideTile } from "@/components/GuideFigure";
import JsonLd from "@/components/JsonLd";
import { EXERCISES_HUB } from "@/lib/content/exercisePages";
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
    { key: "tools", title: t("kineTools"), items: kine.filter((g) => g.thumb) },
    { key: "rules", title: t("kineRules"), items: kine.filter((g) => !g.thumb) },
    { key: "patient", title: t("forPatient"), items: cards.filter((g) => g.audience === "patient").sort((a, b) => Number(!!b.thumb) - Number(!!a.thumb)) },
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
      <main>
        <div>
          <header className="mx-auto max-w-5xl px-6 pb-2 pt-28 sm:pt-32 lg:grid lg:grid-cols-[1fr_17rem] lg:items-center lg:gap-10">
            <div>
            <h1 className="font-display max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-slate-900 sm:text-5xl">
              {t("heading")}
            </h1>
            <p className="mt-6 max-w-[58ch] text-pretty text-lg leading-relaxed text-slate-600">{t("intro")}</p>
            <Link
              href={localizedHref("/chiffres-kinesitherapeutes", locale)}
              className="mt-6 inline-block rounded-sm font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            >
              {ts("guidesTeaser")}
            </Link>
            {locale === "fr" && (
              <Link
                href="/exercices"
                className="mt-3 block w-fit rounded-sm font-medium text-blue-600 underline decoration-blue-600/30 underline-offset-4 hover:decoration-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
              >
                {EXERCISES_HUB.teaser}
              </Link>
            )}
            </div>
            <GuideFigure slug="exercices-kine-a-la-maison" className="hidden w-full lg:block" />
          </header>
        </div>

        <div className="mx-auto max-w-5xl px-6">
          {groups.map((group) => {
            // Avec une vraie capture de l'appli : le premier en grand, les autres en grille.
            // Sans capture : une ligne avec le dessin propre au guide.
            const pictured = group.items.filter((g) => g.thumb);
            const plain = group.items.filter((g) => !g.thumb);
            return (
              <section key={group.key} className="mt-16 sm:mt-24">
                <h2 className="font-display max-w-2xl text-balance text-[1.7rem] font-semibold leading-[1.12] tracking-[-0.025em] text-ink sm:text-4xl">
                  {group.title}
                </h2>
                {pictured.length > 0 && (
                  <ul className="mt-8 grid gap-x-8 gap-y-10 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
                    {pictured.map((g, i) => (
                      <li key={g.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-3" : ""}>
                        <Link
                          href={localizedHref(`/guides/${g.slug}`, locale)}
                          prefetch
                          className={`group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
                            i === 0 ? "sm:grid sm:grid-cols-[1.45fr_1fr] sm:items-center sm:gap-10" : ""
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element -- vignette statique déjà compressée */}
                          <img src={g.thumb ?? undefined} alt="" width={800} height={450} loading={i === 0 ? "eager" : "lazy"} className={`aspect-video w-full object-cover ${i === 0 ? "rounded-2xl" : "rounded-lg"}`} />
                          <span className={`block ${i === 0 ? "max-sm:mt-4" : "mt-4"}`}>
                            <span className={`font-display block text-balance font-semibold text-ink decoration-brand decoration-2 underline-offset-4 group-hover:underline ${i === 0 ? "text-2xl leading-tight tracking-[-0.02em] sm:text-3xl" : "text-lg leading-snug"}`}>
                              {g.title}
                            </span>
                            <span className={`mt-2 block text-pretty leading-relaxed text-slate-600 ${i === 0 ? "" : "text-sm max-sm:hidden"}`}>{g.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                {plain.length > 0 && (
                  <ul className={`grid gap-x-12 sm:grid-cols-2 ${pictured.length > 0 ? "mt-12" : "mt-8"}`}>
                    {plain.map((g) => (
                      <li key={g.slug} className="border-t border-line">
                        <Link
                          href={localizedHref(`/guides/${g.slug}`, locale)}
                          prefetch
                          className="group flex gap-4 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          <GuideTile slug={g.slug} className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-md" />
                          <span className="min-w-0">
                            <span className="font-display block text-pretty font-semibold leading-snug text-ink decoration-brand decoration-2 underline-offset-4 group-hover:underline">{g.title}</span>
                            <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">{g.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}

          <section className="my-24 sm:my-32">
            <GuideCta audience="kine" />
          </section>
        </div>
      </main>
    </GuidesShell>
  );
}
