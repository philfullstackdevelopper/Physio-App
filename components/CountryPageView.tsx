import { getTranslations } from "next-intl/server";
import { CompareTable, RichText } from "@/components/GuideText";
import JsonLd from "@/components/JsonLd";
import ProductPage, { PRODUCT_PAGES_CHECKED, ProductSection } from "@/components/ProductPage";
import { INTL_TAGS, type Locale } from "@/i18n/locales";
import { eurosFR, HIGHEST_PLATFORM_CENTS, KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS, pilotEndLabel, TRIAL_DAYS } from "@/lib/billing/patientPlans";
import type { CountryPage } from "@/lib/content/countryPages";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Rendu commun des pages « par pays » : anglais (/en/home-exercise-software/…)
// et français (/logiciel-exercices-kine/…). Chaque page n'existe que dans une langue.

const fill = (text: string, locale: Locale) =>
  text
    .replaceAll("{low}", eurosFR(LOWEST_PLATFORM_CENTS, locale))
    .replaceAll("{high}", eurosFR(HIGHEST_PLATFORM_CENTS, locale))
    .replaceAll("{kine}", eurosFR(KINE_FOLLOW_UP_CENTS, locale))
    .replaceAll("{trial}", String(TRIAL_DAYS))
    .replaceAll("{pilot}", pilotEndLabel(locale));

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

export default async function CountryPageView({ page, url, locale }: { page: CountryPage; url: string; locale: Locale }) {
  const t = await getTranslations("home.productFeatures");
  const tg = await getTranslations("home.guides");
  const faq = page.faq.map((f) => ({ question: f.q, answer: fill(f.a, locale) }));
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
            { name: t("title"), url: bilingualAlternates("/fonctionnalites", locale).canonical },
            { name: page.title, url },
          ]),
          faqLd(faq.map((f) => ({ ...f, answer: plain(f.answer) }))),
        )}
      />
      {page.sections.map((s) => (
        <ProductSection key={s.heading} title={s.heading}>
          {s.paragraphs?.map((p) => (
            <p key={p} className={text}><RichText text={fill(p, locale)} locale={locale} /></p>
          ))}
          {s.bullets && (
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-slate-700">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span><RichText text={fill(b, locale)} locale={locale} /></span>
                </li>
              ))}
            </ul>
          )}
          {s.table && <CompareTable table={{ columns: s.table.columns, rows: s.table.rows.map((r) => r.map((c) => fill(c, locale))) }} locale={locale} />}
        </ProductSection>
      ))}
      <ProductSection title={t("faqTitle")}>
        <div className="mt-6 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {faq.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold text-slate-900">{f.question}</h3>
              <p className="mt-1.5 leading-relaxed text-slate-600">{f.answer}</p>
            </div>
          ))}
        </div>
      </ProductSection>
      <section className="mt-14">
        <h2 className="font-display text-lg font-semibold text-slate-900">{tg("sources")}</h2>
        <ul className="mt-3 space-y-1.5 text-[0.95rem]">
          {page.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline-offset-4 hover:underline">{s.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </ProductPage>
  );
}
