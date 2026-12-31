import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import CountryLinks from "@/components/CountryLinks";
import AuthorPhoto from "@/components/AuthorPhoto";
import JsonLd from "@/components/JsonLd";
import ProductPage, { Bullets, PRODUCT_PAGES_CHECKED, ProductFaq, ProductLink, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import { eurosFR, HIGHEST_PLATFORM_CENTS, KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS, firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { intlTag } from "@/lib/i18n/translator";
import { breadcrumbLd, faqLd, graph, organizationLd, webPageLd } from "@/lib/seo/structuredData";
import { AUTHOR } from "@/lib/seo/author";
import { siteConfig } from "@/lib/site";

// « À propos » (/en/about) : la fiche d'identité d'EasyPhysio, pour qui cherche
// « EasyPhysio avis » et pour les assistants IA. Textes : home.productAbout.
// Aucun avis inventé : tant qu'il n'y en a pas, la page le dit.

const FAQ = ["q1", "q2", "q3", "q4"] as const;
const FACTS = ["what", "open", "price", "pricePatient", "exercises", "data", "limits", "publisher", "contact"] as const;

const LISTINGS = {
  g2: "https://www.g2.com/products/easyphysio/reviews",
  capterra: "https://www.capterra.com/p/10320093/EasyPhysio/",
  getapp: "https://www.getapp.com/all-software/a/easyphysio/",
  advice: "https://www.softwareadvice.com/product/827638-EasyPhysio/",
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.productAbout");
  const alternates = bilingualAlternates("/a-propos", await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function AboutPage() {
  const t = await getTranslations("home.productAbout");
  const tPress = await getTranslations("home.press");
  const locale = (await getLocale()) as Locale;
  const url = bilingualAlternates("/a-propos", locale).canonical;
  const values = {
    count: FILMED_EXERCISE_NAMES.size,
    low: eurosFR(LOWEST_PLATFORM_CENTS, locale),
    high: eurosFR(HIGHEST_PLATFORM_CENTS, locale),
    kine: eurosFR(KINE_FOLLOW_UP_CENTS, locale),
  };
  const faq = FAQ.map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const links: Partial<Record<(typeof FACTS)[number], string>> = {
    pricePatient: "/tarifs",
    data: "/guides/appli-kine-hebergement-hds",
    limits: "/fonctionnalites",
    publisher: "/mentions-legales",
  };
  const listing = (href: string) =>
    function Listing(c: React.ReactNode) {
      return <a href={href} rel="noopener" className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">{c}</a>;
    };

  return (
    <ProductPage
      title={t("title")}
      answer={t("answer")}
      note={firstMonthFreeActive() ? t("pilot", { date: firstMonthFreeLabel(locale) }) : undefined}
      updated={t("updated", { date: new Date(PRODUCT_PAGES_CHECKED).toLocaleDateString(intlTag(locale), { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source="a-propos"
    >
      <JsonLd
        data={graph(
          organizationLd(),
          webPageLd({ url, name: t("title"), description: t("answer"), locale, type: "AboutPage" }),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url },
          ]),
          faqLd(faq),
        )}
      />

      <ProductSection title={t("facts.title")}>
        <table className="mt-6 w-full border-collapse text-left leading-snug">
          <tbody>
            {FACTS.map((k) => (
              <tr key={k} className="border-b border-slate-200 align-top max-sm:block max-sm:py-3">
                <th scope="row" className="py-3 pr-6 font-medium text-slate-900 max-sm:block max-sm:p-0 max-sm:text-sm max-sm:text-slate-500 sm:w-1/3">{t(`facts.${k}`)}</th>
                <td className="py-3 text-slate-700 max-sm:block max-sm:p-0 max-sm:pt-1">
                  {t.rich(`facts.${k}V`, { ...values, link: (c) => <ProductLink href={localizedHref(links[k] ?? "/", locale)}>{c}</ProductLink> })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ProductSection>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <ProductSection title={t("reviews.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("reviews.body")}</p>
          <p className="mt-4 leading-relaxed text-slate-700">
            {t.rich("reviews.where", {
              g2: listing(LISTINGS.g2),
              capterra: listing(LISTINGS.capterra),
              getapp: listing(LISTINGS.getapp),
              advice: listing(LISTINGS.advice),
            })}
          </p>
        </ProductSection>
        <ProductSection title={t("who.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("who.body")}</p>
          <p className="mt-4 leading-relaxed text-slate-700">{t("who.names")}</p>
          <p className="mt-4 leading-relaxed"><ProductLink href={localizedHref("/presse", locale)}>{tPress("title")}</ProductLink></p>
        </ProductSection>
      </div>

      {/* Écrit à partir de ce que Philippe a raconté (2026-12-23) : ne rien y ajouter sans lui. */}
      <ProductSection title={t("story.title")}>
        <div id={AUTHOR.anchor} className="max-w-prose scroll-mt-40 text-lg leading-relaxed text-slate-700">
          <p className="mt-4">{t("story.p1")}</p>
          <p className="mt-4">{t("story.p2")}</p>
          <p className="mt-4">{t("story.p3")}</p>
          <div className="mt-6 flex items-center gap-4 text-base text-slate-500">
            <AuthorPhoto size={88} />
            <p>
              {t("story.signature")}
              <br />
              <a href={AUTHOR.linkedin} target="_blank" rel="me noopener noreferrer" className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">LinkedIn</a>
            </p>
          </div>
        </div>
      </ProductSection>

      <ProductSection title={t("fit.title")}>
        <div className="grid gap-x-12 lg:grid-cols-2">
          <div>
            <p className="mt-4 font-medium text-slate-900">{t("fit.yes")}</p>
            <Bullets items={[t("fit.y1"), t("fit.y2"), t("fit.y3")]} />
          </div>
          <div>
            <p className="mt-4 font-medium text-slate-900">{t("fit.no")}</p>
            <Bullets items={[t("fit.n1"), t("fit.n2"), t("fit.n3", values)]} />
          </div>
        </div>
        <p className="mt-6 leading-relaxed text-slate-700">
          {t.rich("fit.more", { link: (c) => <ProductLink href={localizedHref("/guides/comparatif-logiciel-exercices-kine", locale)}>{c}</ProductLink> })}
        </p>
        <CountryLinks intro={t("fit.abroad")} />
      </ProductSection>

      <ProductFaq title={t("faqTitle")} items={faq} />
    </ProductPage>
  );
}
