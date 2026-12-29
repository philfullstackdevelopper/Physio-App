import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import LoginForm from "@/components/LoginForm";
import AfterHydration from "@/components/AfterHydration";
import Spinner from "@/components/Spinner";
import AuthFrame from "@/components/AuthFrame";
import { nativeAppClerkElements, plainClerkElements } from "@/lib/clerk/compact";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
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
  const inApp = !!(await nativeAppPlatform());
  const tLogin = await getTranslations("auth.login");
  // Doit tenir sur un seul écran, sans scroll, y compris sur le PC de Philippe
  // (zoom 150 % → ~1262×549).
  // Retour de Google : dire que la connexion se fait, pas seulement un rond qui tourne.
  const googleReturn = rest?.[0] === "sso-callback";
  const tRedirect = await getTranslations("auth.redirect");
  return (
    <AuthFrame title={googleReturn ? tRedirect("signingIn") : undefined}>
      {clerkStep ? (
        <AfterHydration fallback={<Spinner label={tRedirect("signingIn")} />}>
        <SignIn
          fallbackRedirectUrl="/apres-connexion"
          signUpUrl="/signup/kine"
          appearance={{
            // Sous-titre masqué : « pour continuer vers My Application » (nom
            // d'appli Clerk par défaut).
            elements: { ...plainClerkElements, headerSubtitle: "hidden", ...(googleReturn ? { footer: { display: "none" } } : {}), ...(inApp ? nativeAppClerkElements : {}) },
          }}
        />
        </AfterHydration>
      ) : (
        <LoginForm showGoogle={!inApp} />
      )}
      {/* Patient sans compte (audit du 2026-11-16) : il ne s'inscrit pas
          ici, son kiné l'invite. Une ligne, pour ne pas chercher. */}
      <p className="mt-4 text-center text-xs leading-snug text-slate-500">
        {tLogin("patientHint")}{" "}
        <Link href="/signup/patient" className="font-medium text-blue-700 hover:underline">
          {tLogin("patientHintLink")}
        </Link>
      </p>
    </AuthFrame>
  );
}
