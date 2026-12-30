import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { CompareTable, RichText } from "@/components/GuideText";
import CountryLinks from "@/components/CountryLinks";
import GuideVisual from "@/components/GuideVisual";
import JsonLd from "@/components/JsonLd";
import ProductPage, { Bullets, ProductFaq, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import { eurosFR, firstMonthFreeActive, firstMonthFreeLabel, HIGHEST_PLATFORM_CENTS, KINE_FOLLOW_UP_CENTS, LOWEST_PLATFORM_CENTS, trialDays } from "@/lib/billing/patientPlans";
import { PATIENT_SCREENS } from "@/lib/content/guideVisuals";
import { FILMED_EXERCISE_NAMES } from "@/lib/exercise/filmedExercises";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { intlTag } from "@/lib/i18n/translator";
import { breadcrumbLd, faqLd, graph, webPageLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// « Logiciel d'exercices kiné » (/en/home-exercise-software), 2026-12-30 :
// l'adresse mère des pages par pays, qui répondait 404. Elle vise la recherche
// d'un logiciel ; « Fonctionnalités » décrit l'appli, le comparatif compare 12
// outils. Textes : home.productHub.

const PATH = "/logiciel-exercices-kine";
const CHECKED = "2026-12-30";
const FAQ = ["q1", "q2", "q3", "q4"] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.productHub");
  const alternates = bilingualAlternates(PATH, await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function ExerciseSoftwarePage() {
  const t = await getTranslations("home.productHub");
  const ta = await getTranslations("home.productAbout");
  const locale = (await getLocale()) as Locale;
  const lang = locale === "fr" ? "fr" : "en";
  const prices = {
    low: eurosFR(LOWEST_PLATFORM_CENTS, locale),
    high: eurosFR(HIGHEST_PLATFORM_CENTS, locale),
    kine: eurosFR(KINE_FOLLOW_UP_CENTS, locale),
    trial: trialDays(),
  };
  const url = bilingualAlternates(PATH, locale).canonical;
  const answer = t("answer", prices);
  const faq = FAQ.map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const text = "mt-4 max-w-3xl leading-relaxed text-slate-700";

  return (
    <ProductPage
      title={t("title")}
      answer={answer}
      note={firstMonthFreeActive() ? ta("pilot", { date: firstMonthFreeLabel(locale) }) : undefined}
      updated={t("updated", { date: new Date(CHECKED).toLocaleDateString(intlTag(locale), { dateStyle: "long" }) })}
      demo={t("demo")}
      account={t("account")}
      source="logiciel-exercices-kine"
    >
      <JsonLd
        data={graph(
          webPageLd({ url, name: t("title"), description: answer, locale }),
          breadcrumbLd([
            { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
            { name: t("title"), url },
          ]),
          faqLd(faq),
        )}
      />

      <ProductSection title={t("how.title")}>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <div>
            <p className="leading-relaxed text-slate-700">{t("how.body")}</p>
            <Bullets items={[t("how.b1", { count: FILMED_EXERCISE_NAMES.size }), t("how.b2"), t("how.b3"), t("how.b4")]} />
          </div>
          <GuideVisual visual={{ kind: "app", screen: "editeur", caption: { fr: t("how.caption"), en: t("how.caption") } }} locale={lang} />
        </div>
      </ProductSection>

      <ProductSection title={t("compare.title")}>
        <p className={text}><RichText text={t("compare.body")} locale={locale} /></p>
        <CompareTable table={{ columns: t.raw("compare.columns") as string[], rows: t.raw("compare.rows") as string[][] }} locale={locale} />
      </ProductSection>

      <ProductSection title={t("free.title")}>
        <p className={text}>{t("free.body", prices)}</p>
        <p className={text}><RichText text={t("free.body2")} locale={locale} /></p>
      </ProductSection>

      <ProductSection title={t("patient.title")}>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
          <p className="leading-relaxed text-slate-700">{t("patient.body")}</p>
          <GuideVisual visual={{ kind: "phones", screens: [PATIENT_SCREENS.seance, PATIENT_SCREENS.douleur] }} locale={lang} className="w-full" />
        </div>
      </ProductSection>

      <div className="grid gap-x-12 lg:grid-cols-2">
        <ProductSection title={t("limits.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("limits.body")}</p>
          <Bullets items={[t("limits.b1"), t("limits.b2"), t("limits.b3"), t("limits.b4")]} />
          <p className="mt-4 leading-relaxed text-slate-700"><RichText text={t("limits.more")} locale={locale} /></p>
        </ProductSection>
        <ProductSection title={t("data.title")}>
          <p className="mt-4 leading-relaxed text-slate-700">{t("data.body")}</p>
          <p className="mt-4 leading-relaxed text-slate-700"><RichText text={t("data.more")} locale={locale} /></p>
          <CountryLinks intro={t("countries")} />
        </ProductSection>
      </div>

      <ProductFaq title={t("faqTitle")} items={faq} />
    </ProductPage>
  );
}
