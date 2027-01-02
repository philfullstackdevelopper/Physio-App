import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { CompareTable, RichText } from "@/components/GuideText";
import JsonLd from "@/components/JsonLd";
import ReadingTracker from "@/components/ReadingTracker";
import ProductPage, { PRODUCT_PAGES_CHECKED, ProductSection } from "@/components/ProductPage";
import { INTL_TAGS, type Locale } from "@/i18n/locales";
import { eurosFR, FRANCE_PRICING, firstMonthFreeLabel, STANDARD_TRIAL_DAYS, SOLD_OFFER_KEY } from "@/lib/billing/patientPlans";
import { LEVEL_PRICES, priceLevel } from "@/lib/billing/priceLevels";
import type { CountryPage } from "@/lib/content/countryPages";
import { relatedCountryPages } from "@/lib/content/countryAlternates";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { outboundRel } from "@/lib/seo/links";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Rendu commun des pages « par pays » : anglais (/en/home-exercise-software/…)
// et français (/logiciel-exercices-kine/…). Chaque page n'existe que dans une langue.

const fillWith = (code: string | undefined, locale: Locale) => {
  const level = code ? priceLevel(code) : "standard";
  const prices = level === "standard" ? FRANCE_PRICING : LEVEL_PRICES[level];
  return (text: string) => text
    .replaceAll("{access}", eurosFR(prices.platform[SOLD_OFFER_KEY], locale))
    .replaceAll("{kine}", eurosFR(prices.kineFollowUp, locale))
    .replaceAll("{trial}", String(STANDARD_TRIAL_DAYS))
    .replaceAll("{pilot}", firstMonthFreeLabel(locale));
};

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

export default async function CountryPageView({ page, url, locale }: { page: CountryPage; url: string; locale: Locale }) {
  const t = await getTranslations("home.productFeatures");
  const tg = await getTranslations("home.guides");
  const th = await getTranslations("home.productHub");
  const tp = await getTranslations("home.productPricing");
  const ta = await getTranslations("home.productAbout");
  const fill = fillWith(page.code, locale);
  // « À lire aussi » : sans ces liens, les pages d'un pays n'étaient citées que
  // par 0 à 3 autres pages, et Google les visitait à peine (2026-12-30).
  const related = [
    ...relatedCountryPages(page.slug, locale),
    ...(locale === "fr" || locale === "en" ? [{ href: localizedHref("/logiciel-exercices-kine", locale), title: th("title") }] : []),
    { href: localizedHref("/tarifs", locale), title: tp("metaTitle") },
    { href: localizedHref("/fonctionnalites", locale), title: t("metaTitle") },
    { href: localizedHref("/a-propos", locale), title: ta("metaTitle") },
  ];
  const faq = page.faq.map((f) => ({ question: f.q, answer: fill(f.a) }));
  const text = "mt-4 max-w-3xl leading-relaxed text-slate-700";

  return (
    <ProductPage
      title={page.title}
      answer={page.answer}
      updated={t("updated", { date: new Date(page.checked ?? PRODUCT_PAGES_CHECKED).toLocaleDateString(INTL_TAGS[locale], { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source={`country-${page.slug}`}
      demoOnly={page.demoOnly}
    >
      <JsonLd
        data={graph(
          breadcrumbLd([
            { name: siteConfig.name, url: locale === "fr" ? siteConfig.url : bilingualAlternates("/", locale).canonical },
            locale === "fr" || locale === "en"
              ? { name: th("title"), url: bilingualAlternates("/logiciel-exercices-kine", locale).canonical }
              : { name: t("title"), url: bilingualAlternates("/fonctionnalites", locale).canonical },
            { name: page.title, url },
          ]),
          faqLd(faq.map((f) => ({ ...f, answer: plain(f.answer) }))),
        )}
      />
      {page.sections.map((s) => (
        <ProductSection key={s.heading} title={s.heading}>
          {s.paragraphs?.map((p) => (
            <p key={p} className={text}><RichText text={fill(p)} locale={locale} /></p>
          ))}
          {s.bullets && (
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-slate-700">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span><RichText text={fill(b)} locale={locale} /></span>
                </li>
              ))}
            </ul>
          )}
          {s.table && <CompareTable table={{ columns: s.table.columns, rows: s.table.rows.map((r) => r.map((c) => fill(c))) }} locale={locale} />}
        </ProductSection>
      ))}
      <ProductSection title={t("faqTitle")}>
        <div className="mt-6 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {faq.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold text-slate-900">{f.question}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600"><RichText text={f.answer} locale={locale} /></p>
            </div>
          ))}
        </div>
      </ProductSection>
      <ReadingTracker />
      <ProductSection title={tg("more")}>
        <ul className="mt-5 grid gap-x-12 gap-y-3 sm:grid-cols-2">
          {related.map((r) => (
            <li key={r.href} className="leading-snug">
              <Link href={r.href} prefetch={false} className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">{r.title}</Link>
            </li>
          ))}
        </ul>
      </ProductSection>
      <section className="mt-14">
        <h2 className="font-display text-lg font-semibold text-slate-900">{tg("sources")}</h2>
        <ul className="mt-3 space-y-1.5 text-[0.95rem]">
          {page.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel={outboundRel(s.url)} className="text-blue-600 underline-offset-4 hover:underline">{s.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </ProductPage>
  );
}
