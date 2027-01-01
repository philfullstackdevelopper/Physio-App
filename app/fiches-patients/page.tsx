import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import CopyCode from "@/components/CopyCode";
import GuidesShell, { GuideCta } from "@/components/GuidesShell";
import JsonLd from "@/components/JsonLd";
import { Bullets, ProductFaq, ProductLink, ProductSection } from "@/components/ProductPage";
import type { Locale } from "@/i18n/locales";
import { SHEETS } from "@/lib/content/guideVisuals";
import { bilingualAlternates, localizedHref } from "@/lib/i18n/localizedPaths";
import { breadcrumbLd, faqLd, graph } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/site";

// « Fiches patients » (/en/patient-handouts, 2026-12-24) : quatre fiches qu'un
// cabinet imprime ou met sur son propre site. Le code à copier contient un lien
// de crédit FACULTATIF, avec le seul nom « EasyPhysio » : un lien imposé ou
// bourré de mots-clés serait pénalisé par Google. Rien de médical dans les
// fiches. Textes : home.handouts ; PDF : scripts/fiches-imprimables.mjs.

const FAQ = ["q1", "q2", "q3", "q4"] as const;
const PDFS = [
  { id: "rdv", fr: "premier-rendez-vous-kine", en: "first-physio-appointment", es: "primera-cita-fisioterapia", it: "primo-appuntamento-fisioterapia", pt: "primeira-consulta-fisioterapia" },
  { id: "seance", fr: "notes-seance-kine", en: "physio-session-notes", es: "notas-sesion-fisioterapia", it: "appunti-seduta-fisioterapia", pt: "notas-sessao-fisioterapia" },
  { id: "suivi", fr: SHEETS.suivi.fr, en: SHEETS.suivi.en, es: "registro-ejercicios-imprimir", it: "registro-esercizi-da-stampare", pt: "registo-exercicios-imprimir", guide: "/guides/tableau-suivi-exercices-imprimer-pdf" },
  { id: "douleur", fr: SHEETS.douleur.fr, en: SHEETS.douleur.en, es: "diario-dolor-imprimir", it: "diario-del-dolore-da-stampare", pt: "diario-de-dor-imprimir", guide: "/guides/carnet-douleur-imprimer-pdf" },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.handouts");
  const alternates = bilingualAlternates("/fiches-patients", await getLocale());
  const title = t("metaTitle");
  const description = t("metaDescription");
  return { title: { absolute: title }, description, alternates, openGraph: { type: "website", title, description, url: alternates.canonical, images: ["/opengraph-image"] } };
}

export default async function HandoutsPage() {
  const t = await getTranslations("home.handouts");
  const locale = (await getLocale()) as Locale;
  // Fiches traduites en espagnol, italien, portugais ; les autres langues reçoivent l'anglais.
  const pdfLocale = locale === "fr" || locale === "es" || locale === "it" || locale === "pt" ? locale : "en";
  const url = bilingualAlternates("/fiches-patients", locale).canonical;
  const faq = FAQ.map((k) => ({ question: t(`faq.${k}.q`), answer: t(`faq.${k}.a`) }));
  const code = [
    `<h3>${t("code.heading")}</h3>`,
    "<ul>",
    ...PDFS.map((s) => `  <li><a href="${siteConfig.url}/telechargements/${s[pdfLocale]}.pdf">${t(`sheets.${s.id}.title`)}</a> (PDF)</li>`),
    "</ul>",
    `<p><small>${t("code.credit")} <a href="${url}">EasyPhysio</a></small></p>`,
  ].join("\n");

  return (
    <GuidesShell>
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-24 sm:pt-32">
        <JsonLd
          data={graph(
            breadcrumbLd([
              { name: siteConfig.name, url: `${siteConfig.url}${localizedHref("/", locale)}` },
              { name: t("title"), url },
            ]),
            faqLd(faq),
          )}
        />
        <header className="max-w-3xl">
          <h1 className="font-display text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-slate-900 sm:text-[2.6rem]">{t("title")}</h1>
          <p className="mt-4 leading-relaxed text-slate-700 sm:text-lg">{t("answer")}</p>
        </header>

        <ul className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {PDFS.map((s) => {
            const wide = s.id === "suivi";
            const pdf = `/telechargements/${s[pdfLocale]}`;
            return (
              <li key={s.id} className="flex flex-col">
                <a href={`${pdf}.pdf`} target="_blank" rel="noopener" className="flex h-64 items-start justify-center overflow-hidden rounded-2xl bg-slate-100 px-6 pt-6 sm:h-72">
                  <Image
                    src={`/guide-visuels/fiche-${s.id}-${pdfLocale}.webp`}
                    alt={t("previewAlt", { title: t(`sheets.${s.id}.title`) })}
                    width={wide ? 1269 : 900}
                    height={wide ? 897 : 1272}
                    sizes="(min-width: 640px) 420px, 90vw"
                    className="h-auto w-full max-w-sm rounded-t-md bg-white shadow-md"
                  />
                </a>
                <h2 className="mt-5 font-display text-xl font-semibold leading-tight text-slate-900">{t(`sheets.${s.id}.title`)}</h2>
                <p className="mt-2 leading-relaxed text-slate-700">{t(`sheets.${s.id}.text`)}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a href={`${pdf}.pdf`} download className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 font-medium text-white transition hover:bg-blue-700 active:scale-95">
                    <Download className="h-4 w-4" strokeWidth={2} />
                    {t("download")}
                  </a>
                  {locale === "en" && <a href={`${pdf}-us-letter.pdf`} download className="font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900">{t("letter")}</a>}
                  {"guide" in s && (pdfLocale === "fr" || pdfLocale === "en") && <ProductLink href={localizedHref(s.guide, locale)}>{t("howTo")}</ProductLink>}
                </p>
              </li>
            );
          })}
        </ul>

        <ProductSection title={t("code.title")}>
          <div className="max-w-3xl">
            <Bullets items={[t("code.s1"), t("code.s2"), t("code.s3")]} />
            <CopyCode code={code} label={t("code.label")} copy={t("code.copy")} copied={t("code.copied")} />
          </div>
        </ProductSection>

        <ProductFaq title={t("faqTitle")} items={faq} />

        <div className="mt-20">
          <GuideCta audience="kine" source="fiches-patients" />
        </div>
      </main>
    </GuidesShell>
  );
}
