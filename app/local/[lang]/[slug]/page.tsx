import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import CountryPageView from "@/components/CountryPageView";
import { countryLanguages } from "@/lib/content/countryAlternates";
import { findLocalPage } from "@/lib/content/local";
import { siteConfig } from "@/lib/site";

// Pages écrites pour un pays dans sa langue (lib/content/local). Adresse
// publique : /de/<slug> ; proxy.ts l'amène ici en fixant la langue.

type Props = { params: Promise<{ lang: string; slug: string }> };

async function find(params: Props["params"]) {
  const { lang, slug } = await params;
  return findLocalPage(lang, slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { page, path } = found;
  const canonical = `${siteConfig.url}${path}`;
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    // Les pages principales d'un pays se citent entre elles ; un guide local n'a pas d'équivalent.
    alternates: { canonical, languages: page.hreflang ? countryLanguages() : undefined },
    openGraph: { type: "website", title: page.metaTitle, description: page.description, url: canonical, images: ["/opengraph-image"] },
  };
}

export default async function LocalPage({ params }: Props) {
  const found = await find(params);
  if (!found) notFound();
  if ((await getLocale()) !== found.locale) redirect(found.path);
  return <CountryPageView page={found.page} url={`${siteConfig.url}${found.path}`} locale={found.locale} />;
}
