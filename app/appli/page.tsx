import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import GetAppView from "@/components/GetAppView";
import { phoneFromUserAgent, storeLinks } from "@/lib/app/storeLinks";

export async function generateMetadata() {
  const t = await getTranslations("patient.appli");
  return { title: t("metaTitle"), robots: { index: false, follow: false } };
}

// Une seule adresse pour installer l'appli, kiné ou patient : sur téléphone,
// droit au magasin ; sur ordinateur, un QR code à scanner. Tant que l'appli
// n'est pas publiée pour ce téléphone : la connexion du site, qui marche pareil.
export default async function GetAppPage() {
  const links = storeLinks();
  const phone = phoneFromUserAgent((await headers()).get("user-agent"));
  if (phone) redirect(links[phone] ?? "/login");
  if (!links.ios && !links.android) redirect("/login");
  const t = await getTranslations("patient.appli");
  return <GetAppView links={links} phone={null} title={t("publicTitle")} text={t("publicText")} continueHref="/login" />;
}
