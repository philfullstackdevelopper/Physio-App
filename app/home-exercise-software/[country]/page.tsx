import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { CompareTable, RichText } from "@/components/GuideText";
import JsonLd from "@/components/JsonLd";
import ProductPage, { PRODUCT_PAGES_CHECKED, ProductSection } from "@/components/ProductPage";
import { eurosFR, HIGHEST_PLATFORM_CENTS, KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS, pilotEndLabel, TRIAL_DAYS } from "@/lib/billing/patientPlans";
import { COUNTRY_PAGES, COUNTRY_PATH, findCountryPage } from "@/lib/content/countryPages";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// Une page par pays anglophone (lib/content/countryPages.ts), en anglais
// seulement : /en/home-exercise-software/<pays>. En français, on renvoie vers
// « Fonctionnalités », qui parle déjà de l'usage hors de France.

type Props = { params: Promise<{ country: string }> };

const fill = (text: string) =>
  text
    .replaceAll("{low}", eurosFR(LOWEST_PLATFORM_CENTS, "en"))
    .replaceAll("{high}", eurosFR(HIGHEST_PLATFORM_CENTS, "en"))
    .replaceAll("{kine}", eurosFR(KINE_FOLLOW_UP_CENTS, "en"))
    .replaceAll("{trial}", String(TRIAL_DAYS))
    .replaceAll("{pilot}", pilotEndLabel("en"));

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");

export function generateStaticParams() {
  return COUNTRY_PAGES.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findCountryPage((await params).country);
  if (!page) return {};
  const { canonical } = bilingualAlternates(`${COUNTRY_PATH}/${page.slug}`, "en");
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical },
    openGraph: { title: page.metaTitle, description: page.description, url: canonical, images: ["/opengraph-image"] },
  };
}

export default async function CountryPage({ params }: Props) {
  const page = findCountryPage((await params).country);
  if (!page) notFound();
  if ((await getLocale()) !== "en") redirect("/fonctionnalites");
  const t = await getTranslations("home.productFeatures");
  const tg = await getTranslations("home.guides");
  const url = bilingualAlternates(`${COUNTRY_PATH}/${page.slug}`, "en").canonical;
  const faq = page.faq.map((f) => ({ question: f.q, answer: fill(f.a) }));
  const text = "mt-4 max-w-3xl leading-relaxed text-slate-700";

  return (
    <ProductPage
      title={page.title}
      answer={page.answer}
      updated={t("updated", { date: new Date(PRODUCT_PAGES_CHECKED).toLocaleDateString("en-GB", { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source={`country-${page.slug}`}
      demoOnly={page.demoOnly}
    >
      <JsonLd
        data={graph(
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}/en` },
            { name: t("title"), url: `${siteConfig.url}/en/features` },
            { name: page.title, url },
          ]),
          faqLd(faq.map((f) => ({ ...f, answer: plain(f.answer) }))),
        )}
      />
      {page.sections.map((s) => (
        <ProductSection key={s.heading} title={s.heading}>
          {s.paragraphs?.map((p) => (
            <p key={p} className={text}><RichText text={fill(p)} locale="en" /></p>
          ))}
          {s.bullets && (
            <ul className="mt-4 max-w-3xl space-y-2.5">
              {s.bullets.map((b) => (
                <li key={b} className="flex gap-3 leading-relaxed text-slate-700">
                  <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  <span><RichText text={fill(b)} locale="en" /></span>
                </li>
              ))}
            </ul>
          )}
          {s.table && <CompareTable table={s.table} locale="en" />}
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
