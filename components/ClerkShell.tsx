import { ClerkProvider } from "@clerk/nextjs";
import { getLocale } from "next-intl/server";
import { easyPhysioEN, easyPhysioFR, easyPhysioOthers } from "@/lib/clerk/localization";
import type { Locale } from "@/i18n/locales";
import ClientMessages from "@/components/ClientMessages";
import AppBridge from "@/components/AppBridge";
import WebPushPrompt from "@/components/WebPushPrompt";

// Pack de textes Clerk (connexion, création de compte) pour chaque langue.
const CLERK_LOCALIZATION = { fr: easyPhysioFR, en: easyPhysioEN, ...easyPhysioOthers } satisfies Record<Locale, unknown>;

// Bleu et logo du site sur toutes les cartes Clerk : sans cela, bouton noir et
// logo « A » par défaut de Clerk (2026-12-22).
const CLERK_APPEARANCE = {
  variables: { colorPrimary: "#155dfc" },
  options: { logoImageUrl: "/brand/easyphysio-icon.png" },
};

/**
 * Clerk (connexion) seulement là où on en a besoin (audit vitesse du
 * 2026-11-25). Avant, <ClerkProvider> était dans app/layout.tsx : chaque page
 * publique (accueil, guides, démo, pages légales) téléchargeait et lançait le
 * code de Clerk (~quelques centaines de Ko de JavaScript + la protection
 * anti-robots), ce qui rendait l'accueil très lent sur téléphone.
 *
 * Ce cadre est posé dans le layout de chaque partie qui utilise Clerk :
 * /login, /signup, /invitation, /rejoindre, /cabinet, /apres-connexion,
 * /deconnexion, /dashboard, /patient, /admin, /documents, /connection-error,
 * /prototypes. Les pages publiques savent si la personne est connectée par le
 * serveur (components/SiteHeader.tsx), sans le code de Clerk.
 *
 * Toute nouvelle partie de l'appli qui utilise un composant ou un hook de
 * Clerk (SignIn, SignOutButton, useUser, useAuth…) doit avoir ce cadre dans
 * son layout, sinon la page plante (« must be used within ClerkProvider »).
 *
 * Il apporte aussi les textes des composants « use client » : tous, ou
 * seulement `messages` (pages publiques, lib/i18n/clientMessages.ts).
 */
export default async function ClerkShell({ children, messages }: { children: React.ReactNode; messages?: readonly string[] }) {
  const locale = (await getLocale()) as Locale;
  return (
    <ClerkProvider localization={CLERK_LOCALIZATION[locale] ?? easyPhysioFR} appearance={CLERK_APPEARANCE}>
      <ClientMessages only={messages}>
        {children}
        {/* Appli mobile : notifications (ne fait rien dans un navigateur). */}
        <AppBridge />
        {/* Site installé sur l'écran d'accueil : notifications (rien ailleurs). */}
        <WebPushPrompt />
      </ClientMessages>
    </ClerkProvider>
  );
}
