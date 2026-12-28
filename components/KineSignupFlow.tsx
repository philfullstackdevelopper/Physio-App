"use client";

import { useEffect, useRef } from "react";
import { SignUp, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";
import AfterHydration, { useHydrated } from "@/components/AfterHydration";
import AuthFrame from "@/components/AuthFrame";
import Spinner from "@/components/Spinner";
import { nativeAppClerkElements, plainClerkElements } from "@/lib/clerk/compact";
import { track } from "@/lib/analytics/track";
import { CABINET_INVITE_COOKIE, CABINET_INVITE_MAX_AGE } from "@/lib/cabinet/inviteCookie";
import { firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import type { Locale } from "@/i18n/locales";
import type { CabinetInviteInfo } from "@/lib/db/cabinets";

// Inscription courte (Philippe, 2026-12-22, audit des inscriptions) : le compte
// D'ABORD (Google ou e-mail), puis un seul petit écran — prénom, nom, pays
// (app/signup/onboarding). Avant, le kiné devait d'abord chercher ou inscrire
// son cabinet (adresse, téléphone, RPPS, SIRET) : la plupart des visiteurs de
// la page s'arrêtaient là. Ces coordonnées sont demandées plus tard, avant
// d'activer ses paiements donc avant sa première note d'honoraires
// (app/dashboard/facturation/coordonnees) ; ses collègues se retrouvent dans
// « Mon cabinet ».
//
// Arrivé par le lien d'invitation d'un collègue (/cabinet/<code>) : le code
// est gardé dans un cookie le temps de créer le compte, puis confirmé sur
// l'écran suivant.
export default function KineSignupFlow({
  invite = null,
  inApp = false,
}: {
  invite?: ({ token: string } & CabinetInviteInfo) | null;
  /** Dans l'appli mobile : pas de bouton « Google » (lib/clerk/compact.ts). */
  inApp?: boolean;
}) {
  const t = useTranslations("auth.cabinet");
  const tKine = useTranslations("auth.signupKine");
  const tShared = useTranslations("auth.shared");
  const tRedirect = useTranslations("auth.redirect");
  const token = invite?.token ?? null;

  useEffect(() => {
    // Sans invitation, on ne touche à rien : Clerk change l'adresse pendant
    // l'inscription (code reçu par e-mail…) et « ?invitation= » disparaît.
    if (token) document.cookie = `${CABINET_INVITE_COOKIE}=${token}; path=/; max-age=${CABINET_INVITE_MAX_AGE}; samesite=lax`;
  }, [token]);

  // Premier écran : notre titre remplace celui de Clerk. Aux étapes suivantes
  // (code reçu par e-mail…), Clerk change l'adresse et son titre, qui dit quoi
  // faire, revient à la place du nôtre.
  const pathname = usePathname() ?? "";
  const start = pathname === "/signup/kine";
  // Retour de Google : la page se recharge ici le temps que Clerk ouvre le
  // compte. On le dit, au lieu de remontrer un formulaire vide (2026-12-28).
  const googleReturn = pathname.endsWith("/sso-callback");
  // Déjà connecté (arrivé par un lien du site) : Clerk n'affiche plus rien et
  // renvoie vers l'espace ; on montre l'attente au lieu d'un titre sans formulaire.
  const hydrated = useHydrated();
  const isSignedIn = !!useAuth().isSignedIn && hydrated;
  const leaving = googleReturn || (start && isSignedIn);
  // L'offre, redite au moment de s'inscrire (Philippe, 2026-12-28) : même
  // promesse que dans la démo. Disparaît seule à la fin de l'offre de lancement.
  const locale = useLocale() as Locale;
  const offer = firstMonthFreeActive() ? tKine("offerPilot", { date: firstMonthFreeLabel(locale) }) : tKine("steps");

  // Combien commencent vraiment le formulaire (2026-12-28 : on ne savait pas si
  // les visiteurs partaient avant ou pendant). Une fois, sans rien de saisi.
  const started = useRef(false);
  const begin = (moyen: "email" | "google") => {
    if (started.current || !start) return;
    started.current = true;
    track("inscription_commencee", { moyen });
  };

  const waiting = start ? <FormSkeleton label={tKine("loading")} google={!inApp} /> : <Spinner label={tKine("loading")} />;

  return (
    <AuthFrame
      title={leaving ? tRedirect("preparing") : start ? (invite ? t("joinTitle", { name: invite.name }) : tKine("title")) : undefined}
      subtitle={start && !leaving ? (invite ? t("joinInvitedHelp") : offer) : undefined}
    >
      <div
        className="mt-6 short:mt-4"
        onInputCapture={() => begin("email")}
        onClickCapture={(e) => {
          if ((e.target as Element).closest(".cl-socialButtonsBlockButton, .cl-socialButtonsIconButton")) begin("google");
        }}
      >
        {start && isSignedIn && <Spinner label={tRedirect("preparing")} />}
        <AfterHydration fallback={waiting}>
        <SignUp
          fallbackRedirectUrl="/signup/finalize"
          signInUrl="/login"
          appearance={{ elements: { ...plainClerkElements, ...(start ? { header: { display: "none" } } : {}), ...(googleReturn ? { footer: { display: "none" } } : {}), ...(inApp ? nativeAppClerkElements : {}) } }}
          fallback={waiting}
        />
        </AfterHydration>
      </div>
      {start && !leaving && (
        <p className="mt-2 text-balance text-center text-xs leading-snug text-slate-600 short:mt-1">
          <ShieldCheck aria-hidden className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" strokeWidth={1.75} />
          {tKine("hosting")}
        </p>
      )}
      {/* Un patient arrivé ici par erreur : même ligne que sur /login. */}
      {start && !leaving && (
        <p className="mt-2 text-center text-xs leading-snug text-slate-500 lg:short:hidden">
          {tShared("patientHere")}{" "}
          <Link href="/signup/patient" className="font-medium text-blue-700 hover:underline">
            {tShared("patientHereLink")}
          </Link>
        </p>
      )}
    </AuthFrame>
  );
}

/** Mêmes champs, aux mêmes places que le formulaire de Clerk pendant qu'il se charge : rien ne saute. */
function FormSkeleton({ label, google }: { label: string; google: boolean }) {
  const control = "h-[2.875rem] rounded-xl short:h-10";
  return (
    <div role="status" aria-label={label} className="p-0.5 motion-safe:animate-pulse">
      {google && (
        <>
          <div className={`${control} border border-slate-200 bg-white`} />
          <div className="mt-[1.125rem] h-[18px] short:mt-3" />
        </>
      )}
      {[0, 1].map((i) => (
        <div key={i} className="mt-[1.125rem] short:mt-3">
          <div className="h-3.5 w-28 rounded bg-slate-200/70" />
          <div className={`${control} mt-2 border border-slate-200 bg-white`} />
        </div>
      ))}
      <div className={`${control} mt-7 bg-brand/25 short:mt-5`} />
    </div>
  );
}
