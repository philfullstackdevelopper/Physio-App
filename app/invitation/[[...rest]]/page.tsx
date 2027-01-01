import type { ReactNode } from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { clerkAcceptUrl } from "@/lib/app/inviteLink";
import { phoneFromUserAgent, storeLinks } from "@/lib/app/storeLinks";
import InstallStep from "./InstallStep";
import { ArrowLeft } from "lucide-react";
import { SignIn, SignUp } from "@clerk/nextjs";
import { brandedHeaderTitle } from "@/lib/clerk/brandedTitle";
import { compactClerkElements, nativeAppClerkElements } from "@/lib/clerk/compact";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { auth, currentUser } from "@clerk/nextjs/server";
import AfterHydration from "@/components/AfterHydration";
import PatientPriceLine from "@/components/PatientPriceLine";
import { asPriceLevel } from "@/lib/billing/firstPagePrice";
import Spinner from "@/components/Spinner";
import InvitationSignedInGate from "@/components/InvitationSignedInGate";
import LoginExerciseShowcase from "@/components/LoginExerciseShowcase";
import { getTranslations } from "next-intl/server";
// Page technique : rien à référencer dans les moteurs de recherche.
export const metadata = { robots: { index: false, follow: false } };

// Same split layout as /login and /signup (left: Clerk widget, right: sticky
// exercise showcase) — Philippe, 2026-09-09: a lone centered card here read as
// a different, lesser page than the rest of the auth flow. The welcome line
// used to sit in a bordered/icon "callout" box above the form; dropped in
// favor of plain heading copy in the right panel (same treatment /signup uses
// for its own headline) — a boxed, icon-led notice for a one-line greeting is
// exactly the generic-AI-assistant look he flagged, not a deliberate choice.
export default async function PatientInvitationPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string; kine?: string; p?: string; __clerk_status?: string; __clerk_ticket?: string }>;
}) {
  const params = await searchParams;
  const native = await nativeAppPlatform();
  // Lien de notre e-mail (lib/app/inviteLink.ts) : sur téléphone, l'appli
  // d'abord ; sinon Clerk, qui ramène ici avec son ticket.
  if (params.invite && !params.__clerk_ticket) {
    const next = clerkAcceptUrl(params.invite, process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);
    if (!next) redirect("/login");
    const phone = native ? null : phoneFromUserAgent((await headers()).get("user-agent"));
    const store = phone && storeLinks()[phone];
    if (!phone || !store) redirect(next);
    return <InstallStep store={{ phone, url: store }} ticket={params.invite} browserUrl={next} />;
  }
  // Le nom du kiné vient de l'adresse du lien, que n'importe qui peut écrire
  // (audit du 2026-10-08) : on ne l'affiche que s'il ressemble à un nom —
  // lettres, espaces, tirets, apostrophes, 60 caractères au plus, aucun
  // chiffre (pas de numéro de téléphone ni d'adresse glissés dans le texte).
  const rawKine = (params.kine ?? "").trim();
  const kine = /^[\p{L}][\p{L} .'’-]{0,59}$/u.test(rawKine) ? rawKine : undefined;

  // Déjà une session ouverte dans ce navigateur : ne PAS laisser le widget
  // consommer le ticket par-dessus (deux sessions -> boucle de
  // rafraîchissement, voir InvitationSignedInGate). On propose de continuer
  // ou de se déconnecter puis de revenir sur ce même lien.
  const { userId } = await auth();
  const signedInEmail = userId
    ? ((await currentUser())?.primaryEmailAddress?.emailAddress ?? null)
    : null;
  const invitationUrl = `/invitation?${new URLSearchParams(
    Object.entries(params).filter((e): e is [string, string] => typeof e[1] === "string"),
  ).toString()}`;

  // __clerk_status=sign_in : Clerk signale que le compte de cette invitation
  // EXISTE déjà (lien du mail recliqué après avoir créé son mot de passe).
  // Il faut alors le formulaire de connexion, pas celui d'inscription.
  const accountExists = params.__clerk_status === "sign_in";
  const appElements = native ? nativeAppClerkElements : {};
  const t = await getTranslations("auth.invitation");
  const tShared = await getTranslations("auth.shared");
  const tKine = await getTranslations("auth.signupKine");
  const kineTag = (c: ReactNode) => <span className="font-medium text-slate-700">{c}</span>;
  const kineHeadTag = (c: ReactNode) => <span className="text-blue-700">{c}</span>;

  return (
    <main className="relative min-h-dvh bg-[#f6f8fd]">
      <div className="absolute left-4 top-[calc(1rem+env(safe-area-inset-top))] z-10 flex items-center gap-4 lg:left-6 lg:top-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur transition-colors hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          {tShared("back")}
        </Link>
      </div>

      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col pt-[env(safe-area-inset-top)] lg:flex-row lg:items-stretch">
        {/* Left: invitation acceptance form */}
        <div className="flex flex-1 items-center justify-center p-4 py-16 short:pb-1 short:pt-14 lg:p-16 short:lg:py-3">
          <div className="w-full max-w-sm">
            <p className="mb-6 text-center text-sm leading-relaxed text-slate-500 short:mb-2 lg:hidden">
              {kine ? t.rich("invitesNamed", { kine, k: kineTag }) : t("invitesGeneric")}{" "}
              {accountExists ? t("accountExistsShort") : t("choosePasswordShort")}
            </p>

            {/* Le prix dès la première page (Philippe, 2027-01-01) ; absent des anciennes invitations. */}
            {!userId && !accountExists && <PatientPriceLine level={asPriceLevel(params.p)} className="mb-4 text-center short:mb-2 lg:hidden" />}

            {/* Ticket-based invitation: Clerk reads __clerk_ticket from the URL
                (appended to the invitation's redirectTo) and completes the
                invited identity instead of offering a normal open sign-up. */}
            {userId ? (
              <InvitationSignedInGate email={signedInEmail} invitationUrl={invitationUrl} />
            ) : accountExists ? (
              <AfterHydration fallback={<Spinner label={tKine("loading")} />}>
              <SignIn
                fallbackRedirectUrl="/apres-connexion"
                signUpUrl="/invitation"
                appearance={{
                  elements: {
                    ...compactClerkElements,
                    rootBox: "w-full",
                    cardBox: "w-full",
                    // Même réglage que /login : masque « pour continuer vers
                    // My Application » (nom d'appli Clerk par défaut, en anglais).
                    headerTitle: brandedHeaderTitle,
                    headerSubtitle: "hidden",
                    ...appElements,
                  },
                }}
              />
              </AfterHydration>
            ) : (
              <AfterHydration fallback={<Spinner label={tKine("loading")} />}>
              <SignUp
                fallbackRedirectUrl="/apres-connexion"
                signInUrl="/login"
                appearance={{
                  elements: { ...compactClerkElements, rootBox: "w-full", cardBox: "w-full", headerTitle: brandedHeaderTitle, ...appElements },
                }}
              />
              </AfterHydration>
            )}
          </div>
        </div>

        {/* Right: same sticky exercise showcase as /login, with the welcome
            message as the panel's headline instead of a boxed callout. */}
        <div className="hidden flex-1 flex-col px-16 py-6 lg:sticky lg:top-0 lg:flex lg:h-dvh">
          <h1 className="font-display max-w-sm text-3xl font-semibold leading-[1.15] tracking-tight text-slate-900">
            {kine ? t.rich("headingNamed", { kine, k: kineHeadTag }) : t("headingGeneric")}
          </h1>
          <p className="mt-3 max-w-sm text-base leading-relaxed text-slate-600">
            {accountExists ? t("accountExistsLong") : t("choosePasswordLong")}
          </p>
          {!userId && !accountExists && <PatientPriceLine level={asPriceLevel(params.p)} className="mt-3 max-w-sm" />}
          <div className="mt-8 min-h-0 flex-1">
            <LoginExerciseShowcase />
          </div>
        </div>
      </div>
    </main>
  );
}
