import { headers } from "next/headers";
import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Plus_Jakarta_Sans } from "next/font/google";
import ClientMessages from "@/components/ClientMessages";
import { ROOT_MESSAGES } from "@/lib/i18n/clientMessages";
import { firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import { getLocale, getTranslations } from "next-intl/server";
import AhrefsAnalytics from "@/components/AhrefsAnalytics";
import CookieBanner from "@/components/CookieBanner";
import NoInstallPrompt from "@/components/NoInstallPrompt";
import { INTL_TAGS, type Locale } from "@/i18n/locales";
import { siteConfig } from "@/lib/site";
import { appStoreId, storeLinks } from "@/lib/app/storeLinks";
import AppComingSoonBanner from "@/components/AppComingSoonBanner";
import "./globals.css";

// Bannière Safari « Ouvrir dans l'App Store » sur iPhone, une fois l'appli
// publiée (APP_STORE_URL, lib/app/storeLinks.ts).
const iosAppId = appStoreId();

// A distinctive humanist sans instead of the ubiquitous default-template
// font — keeps the UI from reading as a generic scaffolded app.
const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Police du logo « EasyPhysio » (maquette d'identité visuelle, 2026-10-07) :
// le mot est écrit en vraie police, pas en image, pour rester net partout.
const brandFont = Plus_Jakarta_Sans({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["500", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("common.site");
  // Offre de lancement : la description Google dit aussi que c'est gratuit pour les
  // patients (le résumé IA de Google annonçait des prix patients, 2026-12-09).
  const description = firstMonthFreeActive()
    ? t("descriptionPilot", { date: firstMonthFreeLabel(locale) })
    : t("description");
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      // Titre de l'accueil : l'offre d'abord, dans les mots que les kinés
      // tapent (pack de recherche SEO, 2026-11-25).
      default: t("homeTitle"),
      template: `%s · ${siteConfig.name}`,
    },
    description,
    // Adresse de référence de chaque page (« ./ » = la page en cours, sur
    // l'adresse principale du site) : le site répond aussi sur l'adresse
    // technique de Scalingo, et les moteurs de recherche ne doivent retenir
    // que easyphysio.fr (audit du 2026-11-10).
    alternates: { canonical: "./" },
    // Sans titre ni description ici : chaque page garde les siens dans
    // l'aperçu d'un lien partagé (audit du 2026-12-20).
    openGraph: {
      type: "website",
      // « ./ » = la page en cours, comme pour l'adresse de référence.
      url: "./",
      locale: INTL_TAGS[locale as Locale].replace("-", "_"),
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
    },
    ...(iosAppId ? { itunes: { appId: iosAppId } } : {}),
    // Site ajouté à l'écran d'accueil de l'iPhone (app/manifest.ts) : s'ouvre
    // en plein écran sous le nom « EasyPhysio », barre d'état claire.
    appleWebApp: { capable: true, title: siteConfig.name, statusBarStyle: "default" },
  };
}

// viewport-fit: cover lets the patient bottom nav (PatientNav) pad itself
// with env(safe-area-inset-bottom) so it clears the iOS home indicator —
// without this, that env() value resolves to 0 and does nothing.
// iPhone : toucher un champ de moins de 16 px agrandit toute la page, qui reste
// ensuite décalée. maximumScale l'empêche ; posé sur iPhone seulement, où l'on
// peut toujours agrandir avec deux doigts dans Safari (sur Android, il
// l'interdirait).
export async function generateViewport(): Promise<Viewport> {
  const iphone = /iPhone|iPod/.test((await headers()).get("user-agent") ?? "");
  return {
    width: "device-width",
    initialScale: 1,
    ...(iphone && { maximumScale: 1 }),
    viewportFit: "cover",
    themeColor: "#f5f7fb",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await getLocale()) as Locale;
  return (
    <html
      lang={locale}
      // Défilement doux (app/globals.css) seulement À L'INTÉRIEUR d'une page :
      // sans cet attribut, Next 16 le garde aussi en changeant de page, et la
      // nouvelle page remontait en glissant depuis l'endroit où l'on était
      // (vitesse, 2026-12-13).
      data-scroll-behavior="smooth"
      className={`${instrumentSans.variable} ${brandFont.variable} h-full antialiased`}
      // Browser extensions (e.g. LanguageTool) add attributes to <html> before React loads.
      suppressHydrationWarning
    >
      {/* Idem sur <body> : Grammarly y ajoute data-gr-ext-installed /
          data-new-gr-c-s-check-loaded. N'agit que sur les attributs de
          <body> lui-même, pas sur ses enfants. */}
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Seulement les textes communs : chaque partie du site ajoute les siens
            (lib/i18n/clientMessages.ts). */}
        <ClientMessages only={ROOT_MESSAGES}>
          {/* Pas de <ClerkProvider> ici (audit vitesse du 2026-11-25) : il est
              posé seulement dans les parties qui utilisent Clerk
              (components/ClerkShell.tsx), pour que les pages publiques ne
              chargent pas son code. */}
          {children}
          {/* Téléphone : « l'appli arrive bientôt » tant que les stores ne sont pas configurés. */}
          <AppComingSoonBanner enabled={!storeLinks().ios && !storeLinks().android} />
          <CookieBanner />
          <NoInstallPrompt />
        </ClientMessages>
        <AhrefsAnalytics />
      </body>
    </html>
  );
}
