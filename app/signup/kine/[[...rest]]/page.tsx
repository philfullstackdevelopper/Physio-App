import KineSignupFlow from "@/components/KineSignupFlow";
import SignupClosed from "@/components/SignupClosed";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { cabinetByInvite, INVITE_TOKEN } from "@/lib/db/cabinets";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { getTranslations } from "next-intl/server";
// Titre et description propres à la page (audit du 2026-11-10 : toutes les
// pages publiques portaient le titre de l'accueil).
export async function generateMetadata() {
  const t = await getTranslations("auth.meta");
  return { title: t("signupKineTitle"), description: t("signupKineDescription") };
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ invitation?: string }> }) {
  // Avant le lancement : pas de création de compte (lib/launchFlags.ts).
  if (!SIGNUPS_OPEN) return <SignupClosed />;
  // Arrivé par le lien d'invitation d'un collègue (/cabinet/<code>, migration
  // 0091) : le cabinet est déjà choisi, il le rejoindra directement.
  const token = String((await searchParams).invitation ?? "");
  const cabinet = INVITE_TOKEN.test(token) ? await cabinetByInvite(token).catch(() => null) : null;
  const invite = cabinet ? { token, ...cabinet } : null;
  return <KineSignupFlow invite={invite} inApp={!!(await nativeAppPlatform())} />;
}
