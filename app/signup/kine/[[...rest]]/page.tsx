import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import RandomLine from "@/components/RandomLine";
import DotCanvas from "@/components/DotCanvas";
import KineSignupFlow from "@/components/KineSignupFlow";
import LoginExerciseShowcase from "@/components/LoginExerciseShowcase";
import SignupClosed from "@/components/SignupClosed";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { cabinetByInvite, INVITE_TOKEN } from "@/lib/db/cabinets";
import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "@/components/LanguageSwitcher";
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
  const t = await getTranslations("auth.signupKine");
  const tShared = await getTranslations("auth.shared");
  const encouragements = [t("encouragement1"), t("encouragement2"), t("encouragement3"), t("encouragement4")];
  return (
    <main className="relative min-h-dvh overflow-hidden bg-[#f6f8fd]">
      <DotCanvas />

      <div className="absolute left-4 top-4 z-10 flex items-center gap-4 lg:left-6 lg:top-6">
        <Link
          href="/"
          prefetch
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          {tShared("back")}
        </Link>
      </div>
      {/* Choix de la langue, en face du bouton Retour. */}
      <div className="absolute right-4 top-4 z-10 lg:right-6 lg:top-6">
        <LanguageSwitcher />
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col lg:flex-row lg:items-center">
        {/* Left: signup form */}
        <div className="flex flex-1 items-center justify-center p-4 py-16 max-sm:pb-6 max-sm:pt-14 short:pb-3 short:pt-14 lg:px-16 lg:py-6 short:lg:py-0">
          <div className="w-full max-w-sm">
            {/* Cabinet details first, Clerk account creation last — the
                order a professional signup on a real B2B site follows
                (Philippe, 2026-09-10): a visitor sees they're on the kiné
                page, with kiné-specific fields (cabinet, RPPS...) right
                away, instead of Clerk's generic "Créez votre compte" card.
                See components/KineSignupFlow.tsx for how the cabinet fields
                survive into the account that gets created after them. */}
            {/* « Déjà un compte ? » est dans KineSignupFlow (1re étape) : à la
                2e, la carte Clerk a déjà son propre lien — deux fois le même
                faisait défiler la page (audit 2026-10-10). */}
            <KineSignupFlow invite={invite} />
          </div>
        </div>

        {/* Right: same vertical exercise reel as the login/patient-onboarding
            pages (components/LoginExerciseShowcase.tsx) — Philippe,
            2026-09-10: keep the moving exercise filmstrip here too, instead
            of a static feature list. */}
        <div className="hidden flex-1 flex-col px-16 py-6 lg:sticky lg:top-0 lg:flex lg:h-dvh">
          <p className="mb-6 max-w-sm text-base leading-relaxed text-slate-600">
            <RandomLine options={encouragements} />
          </p>
          <div className="min-h-0 flex-1">
            <LoginExerciseShowcase />
          </div>
        </div>
      </div>
    </main>
  );
}
