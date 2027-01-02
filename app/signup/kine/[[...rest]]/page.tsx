import KineSignupFlow from "@/components/KineSignupFlow";
import SignupClosed from "@/components/SignupClosed";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { cabinetByInvite, INVITE_TOKEN } from "@/lib/db/cabinets";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { auth } from "@clerk/nextjs/server";
import { getTranslations } from "next-intl/server";
import { DEMO_MOMENTS, demoOtherSide, isDemoMoment, type DemoWelcome } from "@/lib/demo/signupExit";
// Titre et description propres à la page (audit du 2026-11-10 : toutes les
// pages publiques portaient le titre de l'accueil).
export async function generateMetadata() {
  const t = await getTranslations("auth.meta");
  return { title: t("signupKineTitle"), description: t("signupKineDescription") };
}

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ invitation?: string; demo?: string }> }) {
  // Avant le lancement : pas de création de compte (lib/launchFlags.ts).
  if (!SIGNUPS_OPEN) return <SignupClosed />;
  const params = await searchParams;
  // Arrivé par le lien d'invitation d'un collègue (/cabinet/<code>, migration
  // 0091) : le cabinet est déjà choisi, il le rejoindra directement.
  const token = String(params.invitation ?? "");
  const cabinet = INVITE_TOKEN.test(token) ? await cabinetByInvite(token).catch(() => null) : null;
  const invite = cabinet ? { token, ...cabinet } : null;
  return <KineSignupFlow invite={invite} demo={invite ? null : await demoWelcome(params.demo)} inApp={!!(await nativeAppPlatform())} />;
}

/** Ouvert depuis la démo (lib/demo/signupExit.ts) : le titre reprend ce qui vient d'y être fait. */
async function demoWelcome(moment: unknown): Promise<DemoWelcome | null> {
  if (!isDemoMoment(moment)) return null;
  const t = await getTranslations("demo");
  const other = demoOtherSide(moment);
  return {
    moment,
    title: t(DEMO_MOMENTS[moment]),
    close: t("invite.continue"),
    more: other ? t("shell.seeOtherSide", { side: other }) : null,
    // Déjà connecté (un kiné inscrit qui revoit la démo) : Clerk l'enverrait
    // aussitôt vers son espace, sans qu'il l'ait demandé.
    signedIn: (await auth()).userId ? { text: t("invite.signedIn"), open: t("invite.openSpace") } : null,
  };
}
