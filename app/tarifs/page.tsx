import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import CountryLinks from "@/components/CountryLinks";
import JsonLd from "@/components/JsonLd";
import GuideVisual from "@/components/GuideVisual";
import KinePlans from "@/components/KinePlans";
import ProductPage, { Bullets, PRODUCT_PAGES_CHECKED, ProductFaq, ProductLink, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import {
  eurosFR,
  HIGHEST_PLATFORM_CENTS,
  KINE_FOLLOW_UP_CENTS,
  LOWEST_PLATFORM_CENTS,
  monthlyTotalCents,
  firstMonthFreeLabel,
  firstMonthFreeActive,
  PLATFORM_OFFERS,
  trialDays,
} from "@/lib/billing/patientPlans";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { intlTag } from "@/lib/i18n/translator";
import { breadcrumbLd, faqLd, graph, organizationLd, webPageLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// « Tarifs » (/en/pricing). Tous les montants viennent de
// lib/billing/patientPlans.ts ; textes : home.productPricing.

const FAQ = ["q1", "q2", "q3", "q4"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.productPricing");
  const alternates = bilingualAlternates("/tarifs", await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function PricingPage() {
  const t = await getTranslations("home.productPricing");
  const locale = (await getLocale()) as Locale;
  const euros = (cents: number) => eurosFR(cents, locale);
  const kine = euros(KINE_FOLLOW_UP_CENTS);
  const answer = t("answer", { low: euros(LOWEST_PLATFORM_CENTS), high: euros(HIGHEST_PLATFORM_CENTS), kine });
  const url = bilingualAlternates("/tarifs", locale).canonical;
  const faq = FAQ.map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const th = "py-3 pr-4 font-semibold text-slate-900 max-sm:pr-2";
  const td = "py-3 pr-4 tabular-nums max-sm:pr-2";
  const totals = PLATFORM_OFFERS.map((o) => monthlyTotalCents(o));

  return (
    <ProductPage
      title={t("title")}
      answer={answer}
      note={firstMonthFreeActive() ? t("pilot", { date: firstMonthFreeLabel(locale) }) : undefined}
      updated={t("updated", { date: new Date(PRODUCT_PAGES_CHECKED).toLocaleDateString(intlTag(locale), { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source="tarifs"
    >
      <JsonLd
        data={graph(
          organizationLd(),
          webPageLd({ url, name: t("title"), description: answer, locale }),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url },
          ]),
          faqLd(faq),
        )}
      />

      <ProductSection title={t("table.title")}>
        <p className="mt-4 leading-relaxed text-slate-700">{t("table.lead", { min: euros(Math.min(...totals)), max: euros(Math.max(...totals)) })}</p>
        <table className="mt-6 w-full border-collapse text-left leading-snug text-slate-700 max-sm:text-sm">
          <thead>
            <tr className="border-b border-slate-300 align-bottom">
              <th scope="col" className={th}>{t("table.offer")}</th>
              <th scope="col" className={th}>{t("table.access")}</th>
              <th scope="col" className={th}>{t("table.programme")}</th>
              <th scope="col" className={th}>{t("table.total")}</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORM_OFFERS.map((o) => (
              <tr key={o.key} className="border-b border-slate-200 align-top">
                <th scope="row" className="py-3 pr-4 font-medium text-slate-900 max-sm:pr-2">
                  {o.commitmentMonths ? t("table.months", { months: o.commitmentMonths }) : t("table.none")}
                </th>
                <td className={td}>{t("table.amount", { value: euros(o.platformCents) })}</td>
                <td className={td}>{t("table.amount", { value: kine })}</td>
                <td className={`${td} font-semibold text-slate-900`}>{t("table.amount", { value: euros(monthlyTotalCents(o)) })}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm leading-relaxed text-slate-500">{t("table.note", { kine, trial: trialDays() })}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">{t("table.countryNote")}</p>
        <CountryLinks intro={t("abroad")} />
      </ProductSection>

      <ProductSection title={t("included.title")}>
        <Bullets
          items={[
            t("included.b1", { count: FILMED_EXERCISE_NAMES.size }),
            t("included.b2"),
            t("included.b3"),
            t("included.b4"),
            t.rich("included.b5", { link: (c) => <ProductLink href={localizedHref("/guides/appli-kine-hebergement-hds", locale)}>{c}</ProductLink> }),
          ]}
        />
      </ProductSection>

      <ProductSection title={t("who.title")}>
        <Bullets items={[t("who.b1"), t("who.b2"), t("who.b3")]} />
      </ProductSection>

      <ProductSection title={t("screen.title")}>
        <GuideVisual
          visual={{ kind: "app", screen: "fiche", caption: { fr: t("screen.caption"), en: t("screen.caption") } }}
          locale={locale === "fr" ? "fr" : "en"}
        />
      </ProductSection>

      <ProductSection title={t("calcTitle")}>
        <div className="mt-10">
          <KinePlans />
        </div>
        <p className="mt-6 leading-relaxed text-slate-700">
          {t.rich("compare", { link: (c) => <ProductLink href={localizedHref("/guides/comparatif-logiciel-exercices-kine", locale)}>{c}</ProductLink> })}
        </p>
      </ProductSection>

      <ProductSection title={t("limits.title")}>
        <Bullets items={[t("limits.b1"), t("limits.b2"), t("limits.b3")]} />
        <p className="mt-6 leading-relaxed text-slate-700">
          {t.rich("limits.more", {
            features: (c) => <ProductLink href={localizedHref("/fonctionnalites", locale)}>{c}</ProductLink>,
            demo: (c) => <ProductLink href={localizedHref("/demo", locale)}>{c}</ProductLink>,
            guide: (c) => <ProductLink href={localizedHref("/guides/logiciel-exercices-kine-gratuit", locale)}>{c}</ProductLink>,
          })}
        </p>
      </ProductSection>

      <ProductFaq title={t("faqTitle")} items={faq} />
    </ProductPage>
  );
}
