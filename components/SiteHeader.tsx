import { auth } from "@clerk/nextjs/server";
import { getLocale, getTranslations } from "next-intl/server";
import SiteHeaderClient from "@/components/SiteHeaderClient";
import { localizedHref } from "@/lib/i18n/localizedPaths";

// Menu de l'accueil sur téléphone (libellés du pied de page).
const MENU = [
  { href: "/fonctionnalites", label: "features" },
  { href: "/#comparaison", label: "comparison" },
  { href: "/tarifs", label: "pricing" },
  { href: "/guides", label: "guides" },
  { href: "/fiches-patients", label: "handouts" },
  { href: "/#faq", label: "faq" },
  { href: "/a-propos", label: "about" },
  { href: "/cgu", label: "cgu", small: true },
  { href: "/confidentialite", label: "privacy", small: true },
  { href: "/mentions-legales", label: "legalNotice", small: true },
];

// En-tête des pages publiques (accueil, guides, pages légales). Savoir si la
// personne est connectée (« Mon espace » au lieu de « Se connecter ») se fait
// ici, côté serveur, avec la session déjà lue par proxy.ts : plus besoin de
// charger le code de Clerk dans le navigateur (audit vitesse du 2026-11-25).
export default async function SiteHeader() {
  const { userId } = await auth();
  const t = await getTranslations("home.footer.links");
  const locale = await getLocale();
  const menu = MENU.map(({ href, label, small }) => ({ href: localizedHref(href, locale), label: t(label), small }));
  return <SiteHeaderClient signedIn={Boolean(userId)} menu={menu} />;
}
