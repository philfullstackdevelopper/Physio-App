import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import CountryPageView from "@/components/CountryPageView";
import { COUNTRY_PAGES, COUNTRY_PATH, findCountryPage } from "@/lib/content/countryPages";
import { countryLanguages } from "@/lib/content/countryAlternates";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";

// Une page par pays anglophone (lib/content/countryPages.ts), en anglais
// seulement : /en/home-exercise-software/<pays>. En français, on renvoie vers
// « Fonctionnalités », qui parle déjà de l'usage hors de France.

type Props = { params: Promise<{ country: string }> };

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
    alternates: { canonical, languages: countryLanguages() },
    openGraph: { type: "website", title: page.metaTitle, description: page.description, url: canonical, images: ["/opengraph-image"] },
  };
}

export default async function CountryPage({ params }: Props) {
  const page = findCountryPage((await params).country);
  if (!page) notFound();
  if ((await getLocale()) !== "en") redirect("/fonctionnalites");
  const url = bilingualAlternates(`${COUNTRY_PATH}/${page.slug}`, "en").canonical;
  return <CountryPageView page={page} url={url} locale="en" />;
}
