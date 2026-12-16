import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import ClientMessages from "@/components/ClientMessages";
import GuideTool from "@/components/GuideTools";
import EmbedHeight from "@/components/EmbedHeight";
import { GUIDES } from "@/lib/content/guides";
import { guideText } from "@/lib/content/guideText";
import { GUIDES_MESSAGES } from "@/lib/i18n/clientMessages";
import { localizedHref } from "@/lib/i18n/localizedPaths";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/locales";

// Calculateurs à intégrer sur d'autres sites (SEO, 2026-12-15) : un cabinet,
// un blog ou une association colle un cadre (iframe) vers /embed/<outil> ;
// le code proposé sous chaque calculateur (components/EmbedCode.tsx) ajoute
// aussi un lien « EasyPhysio » sur la page qui l'accueille. Pages hors index
// Google (le guide reste la page de référence), affichables dans un cadre par
// tout site (next.config.ts). Anglais : /en/embed/<outil>.

const TOOLS = ["fami", "refund", "cotation", "carpimko"] as const;
type Tool = (typeof TOOLS)[number];

type Props = { params: Promise<{ tool: string }> };

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ tool }));
}

export async function generateMetadata({ params }: Props) {
  const { tool } = await params;
  const guide = GUIDES.find((g) => g.tool === tool);
  if (!guide) return {};
  const text = guideText(guide, await getLocale());
  return {
    title: { absolute: text.title },
    robots: { index: false, follow: true },
    alternates: { canonical: `${siteConfig.url}/guides/${guide.slug}` },
  };
}

export default async function EmbedPage({ params }: Props) {
  const { tool } = await params;
  if (!TOOLS.includes(tool as Tool)) notFound();
  const guide = GUIDES.find((g) => g.tool === tool);
  if (!guide) notFound();
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("home.guides.tools.embed");
  const href = `${siteConfig.url}${localizedHref(`/guides/${guide.slug}`, locale)}`;
  return (
    <ClientMessages only={GUIDES_MESSAGES}>
      <main className="bg-white px-3 pb-3 [&>section]:mt-0">
        <GuideTool tool={tool as Tool} />
        <p className="mt-2 text-right text-xs text-slate-500">
          {t("poweredBy")}{" "}
          <a href={href} target="_blank" rel="noopener" className="font-medium text-blue-600 hover:underline">
            EasyPhysio
          </a>
        </p>
      </main>
      <EmbedHeight />
    </ClientMessages>
  );
}
