import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import GuidesShell from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import { ProductLink, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import { eurosFR, HIGHEST_PLATFORM_CENTS, KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS } from "@/lib/billing/patientPlans";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { breadcrumbLd, graph, organizationLd, webPageLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// « Presse » (/en/press, 2026-12-30) : ce qu'un journaliste, une école ou un
// blog peut reprendre. Que des faits déjà publiés ailleurs sur le site (fiche de
// « À propos », page des chiffres) : ne rien ajouter sans preuve.
// Textes : home.press et home.productAbout.

const FACTS = ["what", "open", "price", "pricePatient", "exercises", "data", "publisher"] as const;
const LINKS: Partial<Record<(typeof FACTS)[number], string>> = {
  pricePatient: "/tarifs",
  data: "/guides/appli-kine-hebergement-hds",
  publisher: "/mentions-legales",
};
const LOGOS = [
  { file: "easyphysio-logo.png", key: "logo" },
  { file: "easyphysio-icon.png", key: "icon" },
] as const;
// Dimensions réelles des deux fichiers.
const SIZES = { logo: [370, 115], icon: [134, 134] } as const;
const CONTACT = "contact@easyphysio.fr";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.press");
  const alternates = bilingualAlternates("/presse", await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function PressPage() {
  const t = await getTranslations("home.press");
  const ta = await getTranslations("home.productAbout");
  const locale = (await getLocale()) as Locale;
  const url = bilingualAlternates("/presse", locale).canonical;
  const values = {
    count: FILMED_EXERCISE_NAMES.size,
    low: eurosFR(LOWEST_PLATFORM_CENTS, locale),
    high: eurosFR(HIGHEST_PLATFORM_CENTS, locale),
    kine: eurosFR(KINE_FOLLOW_UP_CENTS, locale),
  };
  const button = "inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:border-blue-400";

  return (
    <GuidesShell>
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
        <JsonLd
          data={graph(
            organizationLd(),
            webPageLd({ url, name: t("title"), description: t("metaDescription"), locale }),
            breadcrumbLd([
              { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
              { name: t("title"), url },
            ]),
          )}
        />
        <header className="max-w-3xl">
          <h1 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem]">{t("title")}</h1>
          <p className="mt-4 leading-relaxed text-slate-700 sm:text-lg">{t("answer")}</p>
          <p className="mt-4 text-slate-700">
            {t("contact")}{" "}
            <a href={`mailto:${CONTACT}`} className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">{CONTACT}</a>
          </p>
        </header>

        <ProductSection title={t("about.title")}>
          <div className="max-w-3xl">
            <p className="mt-4 leading-relaxed text-slate-700">{ta("answer")}</p>
            <p className="mt-4 leading-relaxed text-slate-700">{ta("who.body")}</p>
            <p className="mt-4 leading-relaxed text-slate-700">
              <ProductLink href={localizedHref("/a-propos", locale)}>{ta("story.title")}</ProductLink>
            </p>
          </div>
        </ProductSection>

        <ProductSection title={ta("facts.title")}>
          <table className="mt-6 w-full border-collapse text-left leading-snug">
            <tbody>
              {FACTS.map((k) => (
                <tr key={k} className="border-b border-slate-200 align-top max-sm:block max-sm:py-3">
                  <th scope="row" className="py-3 pr-6 font-medium text-slate-900 max-sm:block max-sm:p-0 max-sm:text-sm max-sm:text-slate-500 sm:w-1/3">{ta(`facts.${k}`)}</th>
                  <td className="py-3 text-slate-700 max-sm:block max-sm:p-0 max-sm:pt-1">
                    {ta.rich(`facts.${k}V`, { ...values, link: (c) => <ProductLink href={localizedHref(LINKS[k] ?? "/", locale)}>{c}</ProductLink> })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ProductSection>

        <ProductSection title={t("data.title")}>
          <div className="max-w-3xl">
            <p className="mt-4 leading-relaxed text-slate-700">
              {t.rich("data.france", { link: (c) => <ProductLink href={localizedHref("/chiffres-kinesitherapeutes", locale)}>{c}</ProductLink> })}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              {t.rich("data.world", { link: (c) => <ProductLink href={localizedHref("/guides/nombre-physiotherapeutes-dans-le-monde", locale)}>{c}</ProductLink> })}
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              {t.rich("data.tools", {
                fees: (c) => <ProductLink href={localizedHref("/guides/cotation-kine-ngap-2026", locale)}>{c}</ProductLink>,
                sheets: (c) => <ProductLink href={localizedHref("/fiches-patients", locale)}>{c}</ProductLink>,
              })}
            </p>
            <a href="/donnees/kines-par-departement-2026.csv" download className={`${button} mt-5`}>
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden />
              {t("data.csv")}
            </a>
          </div>
        </ProductSection>

        <ProductSection title={t("logos.title")}>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">{t("logos.body")}</p>
          <ul className="mt-6 flex flex-wrap items-end gap-x-12 gap-y-8">
            {LOGOS.map((l) => (
              <li key={l.key}>
                <Image src={`/brand/${l.file}`} alt={t(`logos.${l.key}`)} width={SIZES[l.key][0]} height={SIZES[l.key][1]} className="h-20 w-auto" />
                <a href={`/brand/${l.file}`} download className={`${button} mt-4`}>
                  <Download className="h-4 w-4" strokeWidth={2} aria-hidden />
                  {t(`logos.${l.key}`)}
                </a>
              </li>
            ))}
          </ul>
        </ProductSection>
      </main>
    </GuidesShell>
  );
}
