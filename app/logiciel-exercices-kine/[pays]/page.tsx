import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import CountryPageView from "@/components/CountryPageView";
import { COUNTRY_PAGES_FR, COUNTRY_PATH_FR, findCountryPageFr } from "@/lib/content/countryPagesFr";
import { countryLanguages } from "@/lib/content/countryAlternates";
import { bilingualAlternates } from "@/lib/i18n/localizedPaths";

// Une page par pays francophone hors de France (lib/content/countryPagesFr.ts),
// en français seulement. En anglais, on renvoie vers « Features ».

type Props = { params: Promise<{ pays: string }> };

export function generateStaticParams() {
  return COUNTRY_PAGES_FR.map((c) => ({ pays: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findCountryPageFr((await params).pays);
  if (!page) return {};
  const { canonical } = bilingualAlternates(`${COUNTRY_PATH_FR}/${page.slug}`, "fr");
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical, languages: countryLanguages() },
    openGraph: { type: "website", title: page.metaTitle, description: page.description, url: canonical, images: ["/opengraph-image"] },
  };
}

export default async function CountryPage({ params }: Props) {
  const page = findCountryPageFr((await params).pays);
  if (!page) notFound();
  if ((await getLocale()) !== "fr") redirect("/en/features");
  const url = bilingualAlternates(`${COUNTRY_PATH_FR}/${page.slug}`, "fr").canonical;
  return <CountryPageView page={page} url={url} locale="fr" />;
}
