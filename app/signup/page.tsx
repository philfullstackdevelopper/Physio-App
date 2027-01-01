import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import SignupClosed from "@/components/SignupClosed";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { getTranslations } from "next-intl/server";
import PatientAppOpening from "@/components/PatientAppOpening";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import LanguageSwitcher from "@/components/LanguageSwitcher";
// Titre et description propres à la page (audit du 2026-11-10 : toutes les
// pages publiques portaient le titre de l'accueil).
export async function generateMetadata() {
  const t = await getTranslations("auth.meta");
  return { title: t("signupTitle"), description: t("signupDescription") };
}

// Entry point for "Créer un compte" everywhere on the marketing site — a
// full-bleed, two-way split rather than a small in-page toggle: the whole
// half is one big link, so there's nothing to hunt for and no wrong click
// (Philippe, 2026-09-10, working from a reference mockup). Kiné-labelled
// CTAs elsewhere (SiteFooter, the homepage hero, /praticiens) already say
// "praticien" and skip straight to /signup/kine — this page is only for the
// genuinely ambiguous "Créer un compte" buttons and the /login "no account
// yet" link.
export default async function SignupChooserPage() {
  // Avant le lancement : pas de création de compte (lib/launchFlags.ts).
  if (!SIGNUPS_OPEN) return <SignupClosed />;
  const t = await getTranslations("auth.signupChooser");
  const tShared = await getTranslations("auth.shared");
  const tMeta = await getTranslations("auth.meta");
  const inApp = !!(await nativeAppPlatform());
  return (
    <main className="own-safe-top relative min-h-dvh bg-slate-950">
      {/* Appli ouverte sans être connecté : même ouverture que dans les espaces. */}
      {inApp && <PatientAppOpening inApp />}
      {/* Titre principal pour les moteurs et les lecteurs d'écran ; rien ne change à l'œil. */}
      <h1 className="sr-only">{tMeta("signupTitle")}</h1>
      <Link
        href="/"
        className="absolute left-4 top-[calc(1rem+env(safe-area-inset-top))] z-10 flex items-center gap-2.5 lg:left-8 lg:top-8"
      >
        <LogoLockup height={40} tone="light" />
      </Link>
      {/* Choix de la langue, en face du logo. */}
      <div className="absolute right-4 top-[calc(1.5rem+env(safe-area-inset-top))] z-10 lg:right-8 lg:top-10">
        <LanguageSwitcher tone="light" />
      </div>

      {/* Téléphone / tablette : les deux moitiés tiennent ensemble sur un
          écran, sans défiler (audit 2026-10-10) — marges et pastille réduites. */}
      <div className="flex min-h-dvh flex-col lg:flex-row phone-land:flex-row">
        <Link
          href="/signup/kine"
          className="group relative flex flex-1 flex-col items-start justify-center gap-5 bg-blue-900 px-8 py-24 transition-colors duration-200 hover:bg-blue-800 lg:pl-[10%] max-lg:gap-3 max-lg:pb-4 max-lg:pt-[calc(3.5rem+env(safe-area-inset-top))] phone-land:gap-2 phone-land:py-4"
        >
          <h2 className="font-display relative text-4xl font-semibold leading-[1.1] tracking-tight text-white max-sm:text-3xl lg:text-5xl phone-land:text-2xl">
            {t.rich("kineTitle", { br: () => <br /> })}
          </h2>
          <p className="relative max-w-xs text-base leading-relaxed lg:min-h-[4.9rem] text-blue-100">
            {t("kineDesc")}
          </p>
          <span className="relative mt-2 inline-flex items-center gap-2 rounded-full bg-white max-lg:mt-0 px-6 py-3 text-sm font-semibold text-blue-900">
            {tShared("continue")} <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </Link>

        <Link
          href="/signup/patient"
          className="group relative flex flex-1 flex-col items-start justify-center gap-5 bg-emerald-900 px-8 py-24 transition-colors duration-200 hover:bg-emerald-800 lg:pl-[10%] max-lg:gap-3 max-lg:pb-14 max-lg:pt-4 phone-land:gap-2 phone-land:py-4"
        >
          <h2 className="font-display relative text-4xl font-semibold leading-[1.1] tracking-tight text-white max-sm:text-3xl lg:text-5xl phone-land:text-2xl">
            {t.rich("patientTitle", { br: () => <br /> })}
          </h2>
          <p className="relative max-w-xs text-base leading-relaxed lg:min-h-[4.9rem] text-emerald-100">
            {t("patientDesc")}
          </p>
          <span className="relative mt-2 inline-flex items-center gap-2 rounded-full bg-white max-lg:mt-0 px-6 py-3 text-sm font-semibold text-emerald-900">
            {tShared("continue")} <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </span>
        </Link>
      </div>

      <p className="absolute bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-10 max-sm:w-max max-sm:max-w-full -translate-x-1/2 text-center text-sm text-white/80 lg:bottom-8">
        {tShared("haveAccount")}{" "}
        <Link href="/login" className="font-medium text-white underline underline-offset-2 hover:no-underline">
          {tShared("signIn")}
        </Link>
      </p>
    </main>
  );
}
