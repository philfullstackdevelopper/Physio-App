import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SignIn } from "@clerk/nextjs";
import { brandedHeaderTitle } from "@/lib/clerk/brandedTitle";
import LoginForm from "@/components/LoginForm";
import LoginExerciseShowcase from "@/components/LoginExerciseShowcase";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getTranslations } from "next-intl/server";
// Titre et description propres à la page (audit du 2026-11-10 : toutes les
// pages publiques portaient le titre de l'accueil).
export async function generateMetadata() {
  const t = await getTranslations("auth.meta");
  return { title: t("loginTitle"), description: t("loginDescription") };
}

type Props = {
  params: Promise<{ rest?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ params, searchParams }: Props) {
  // /login : notre formulaire, affiché tout de suite. Les étapes de Clerk
  // (/login/factor-one, /login/sso-callback…) et ses liens (?__clerk_…) : ses
  // propres écrans.
  const { rest } = await params;
  const clerkStep = !!rest?.length || Object.keys(await searchParams).some((k) => k.startsWith("__clerk"));
  const tShared = await getTranslations("auth.shared");
  const tLogin = await getTranslations("auth.login");
  // Doit tenir sur un seul écran, sans scroll, y compris sur le PC de Philippe
  // (zoom 150 % → ~1262×549) : padding vertical réduit, pas de doublon du lien
  // d'inscription (Clerk l'affiche déjà en pied de carte), sous-titre Clerk
  // masqué. min-h-dvh (et non h-dvh + overflow-hidden) : sur un écran vraiment
  // trop petit, la page défile au lieu d'être coupée.
  return (
    <main className="relative min-h-dvh bg-[#f6f8fd]">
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

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col lg:flex-row lg:items-stretch">
        {/* Left: login form */}
        <div className="flex flex-1 items-center justify-center px-4 pb-6 pt-16 lg:px-16 lg:py-4">
          <div className="w-full max-w-sm">
            {clerkStep ? (
              <SignIn
                fallbackRedirectUrl="/apres-connexion"
                signUpUrl="/signup/kine"
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    cardBox: "w-full",
                    // « pour continuer vers My Application » : nom d'appli Clerk
                    // par défaut, en anglais, et une ligne de hauteur en moins.
                    headerTitle: brandedHeaderTitle,
                    headerSubtitle: "hidden",
                    // Espacements Clerk resserrés (32px partout par défaut) pour
                    // que la carte, champ mot de passe compris, tienne en 549px.
                    card: { paddingTop: "1.5rem", paddingBottom: "1.5rem", gap: "1.25rem" },
                    main: { gap: "1rem" },
                    form: { gap: "1.25rem" },
                  },
                }}
              />
            ) : (
              <LoginForm />
            )}
            {/* Patient sans compte (audit du 2026-11-16) : il ne s'inscrit pas
                ici, son kiné l'invite. Une ligne, pour ne pas chercher. */}
            <p className="mt-1.5 text-center text-xs leading-snug text-slate-500">
              {tLogin("patientHint")}{" "}
              <Link href="/signup/patient" className="font-medium text-blue-700 hover:underline">
                {tLogin("patientHintLink")}
              </Link>
            </p>
          </div>
        </div>

        {/* Right: vertical reel of real exercise demonstrations (desktop only) */}
        <div className="hidden flex-1 flex-col px-16 py-6 lg:sticky lg:top-0 lg:flex lg:h-screen">
          <div className="min-h-0 flex-1">
            <LoginExerciseShowcase />
          </div>
        </div>
      </div>
    </main>
  );
}
