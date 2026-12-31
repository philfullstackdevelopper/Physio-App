import { headers } from "next/headers";
import { redirect } from "next/navigation";
import GetAppView from "@/components/GetAppView";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { getTranslations } from "next-intl/server";
import { phoneFromUserAgent, storeLinks } from "@/lib/app/storeLinks";

export async function generateMetadata() {
  const t = await getTranslations("patient.appli");
  return { title: t("metaTitle") };
}

// Après l'activation de l'accès dans le navigateur (SuiviView, `appStep`) :
// propose l'appli ; le patient s'y connecte avec le même compte.
// Sans appli dans son magasin (lib/app/storeLinks.ts), ou déjà dans l'appli :
// directement le programme.
export default async function PatientAppPage() {
  if (await nativeAppPlatform()) redirect("/patient");
  const links = storeLinks();
  const phone = phoneFromUserAgent((await headers()).get("user-agent"));
  if (!links.ios && !links.android) redirect("/patient");

  if (phone && !links[phone]) redirect("/patient");
  const t = await getTranslations("patient.appli");

  return <GetAppView links={links} phone={phone} title={t("title")} text={t("text")} continueHref="/patient" />;
}
