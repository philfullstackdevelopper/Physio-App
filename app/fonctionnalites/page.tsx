import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import GuideVisual from "@/components/GuideVisual";
import ProductPage, { Bullets, PRODUCT_PAGES_CHECKED, ProductFaq, ProductLink, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import { STRIPE_CONNECT_COUNTRIES } from "@/lib/billing/countries";
import { COUNTRY_PAGES, COUNTRY_PATH } from "@/lib/content/countryPages";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR } from "@/lib/content/countryPagesFr";
import { PATIENT_SCREENS } from "@/lib/content/guideVisuals";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { intlTag } from "@/lib/i18n/translator";
import { applicationLd, breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// « Fonctionnalités » (/en/features) : ce que l'appli fait et ne fait pas.
// Textes : home.productFeatures. N'écrire ici que ce qui existe vraiment.

const FAQ = ["q1", "q2", "q3", "q4"] as const;
const FACTS = ["price", "pricePatient", "exercises", "languages", "devices", "data", "countries", "publisher"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.productFeatures");
  const alternates = bilingualAlternates("/fonctionnalites", await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function FeaturesPage() {
  const t = await getTranslations("home.productFeatures");
  const locale = (await getLocale()) as Locale;
  const lang = locale === "en" ? "en" : "fr";
  const count = FILMED_EXERCISE_NAMES.size;
  const url = bilingualAlternates("/fonctionnalites", locale).canonical;
  const faq = FAQ.map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const links: Partial<Record<(typeof FACTS)[number], string>> = { pricePatient: "/tarifs", data: "/guides/appli-kine-hebergement-hds" };

  return (
    <ProductPage
      title={t("title")}
      answer={t("answer")}
      updated={t("updated", { date: new Date(PRODUCT_PAGES_CHECKED).toLocaleDateString(intlTag(locale), { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source="fonctionnalites"
    >
      <JsonLd
        data={graph(
          applicationLd(t("answer")),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url },
          ]),
          faqLd(faq),
        )}
      />

      <ProductSection title={t("build.title")}>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div>
            <p className="leading-relaxed text-slate-700">{t("build.body")}</p>
            <Bullets items={[t("build.b1", { count }), t("build.b2"), t("build.b3"), t("build.b4")]} />
          </div>
          <GuideVisual visual={{ kind: "app", screen: "editeur", caption: { fr: t("build.caption"), en: t("build.caption") } }} locale={lang} />
        </div>
      </ProductSection>

      <ProductSection title={t("patient.title")}>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <p className="leading-relaxed text-slate-700">{t("patient.body")}</p>
          <GuideVisual visual={{ kind: "phones", screens: [PATIENT_SCREENS.seance, PATIENT_SCREENS.douleur] }} locale={lang} className="w-full" />
        </div>
      </ProductSection>

      <ProductSection title={t("follow.title")}>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <p className="leading-relaxed text-slate-700">{t("follow.body")}</p>
          <GuideVisual visual={{ kind: "app", screen: "fiche", caption: { fr: t("follow.caption"), en: t("follow.caption") } }} locale={lang} />
        </div>
      </ProductSection>

      <ProductSection title={t("facts.title")}>
        <table className="mt-6 w-full border-collapse text-left leading-snug">
          <tbody>
            {FACTS.map((k) => (
              <tr key={k} className="border-b border-slate-200 align-top max-sm:block max-sm:py-3">
                <th scope="row" className="py-3 pr-6 font-medium text-slate-900 max-sm:block max-sm:p-0 max-sm:text-sm max-sm:text-slate-500 sm:w-1/3">{t(`facts.${k}`)}</th>
                <td className="py-3 text-slate-700 max-sm:block max-sm:p-0 max-sm:pt-1">
                  {t.rich(`facts.${k}V`, { count, link: (c) => <ProductLink href={localizedHref(links[k] ?? "/", locale)}>{c}</ProductLink> })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ProductSection>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <ProductSection title={t("limits.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("limits.body")}</p>
          <Bullets items={[t("limits.b1"), t("limits.b2"), t("limits.b3"), t("limits.b4")]} />
          <p className="mt-4 leading-relaxed text-slate-700">
            {t.rich("limits.more", { link: (c) => <ProductLink href={localizedHref("/guides/comparatif-logiciel-exercices-kine", locale)}>{c}</ProductLink> })}
          </p>
        </ProductSection>
        <ProductSection title={t("abroad.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("abroad.body")}</p>
          <Bullets items={[t("abroad.b1", { payout: STRIPE_CONNECT_COUNTRIES.length }), t("abroad.b2"), t("abroad.b3")]} />
          <p className="mt-4 leading-relaxed text-slate-700">
              {t("abroad.more")}{" "}
              {(locale === "en" ? COUNTRY_PAGES : COUNTRY_PAGES_FR).map((c, i) => (
                <span key={c.slug}>
                  {i > 0 && ", "}
                  <ProductLink href={localizedHref(`${locale === "en" ? COUNTRY_PATH : COUNTRY_PATH_FR}/${c.slug}`, locale)}>{c.country}</ProductLink>
                </span>
              ))}
              .
            </p>
        </ProductSection>
      </div>

      <ProductFaq title={t("faqTitle")} items={faq} />
    </ProductPage>
  );
}
