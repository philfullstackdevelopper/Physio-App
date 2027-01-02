"use client";

import { useEffect, useEffectEvent, useRef, useState, type SyntheticEvent } from "react";
import { SignUp, useAuth } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ShieldCheck } from "lucide-react";
import AfterHydration, { useHydrated } from "@/components/AfterHydration";
import AuthFrame from "@/components/AuthFrame";
import Spinner from "@/components/Spinner";
import { nativeAppClerkElements, plainClerkElements } from "@/lib/clerk/compact";
import { track } from "@/lib/analytics/track";
import { readSignupSource, type SignupSource } from "@/lib/analytics/signupSource";
import { CABINET_INVITE_COOKIE, CABINET_INVITE_MAX_AGE } from "@/lib/cabinet/inviteCookie";
import { firstMonthFreeLabel, firstMonthFreeActive } from "@/lib/billing/patientPlans";
import { demoOtherSide, demoReturnHref, type DemoWelcome } from "@/lib/demo/signupExit";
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
  demo = null,
  inApp = false,
}: {
  invite?: ({ token: string } & CabinetInviteInfo) | null;
  /** Ouvert par un clic dans la démo (lib/demo/signupExit.ts). */
  demo?: DemoWelcome | null;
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

  // Venu de la démo : le bouton du haut et Échap y ramènent.
  const router = useRouter();
  const fromDemo = start ? demo : null;
  const backToDemo = (other = false) => {
    if (!demo) return;
    const side = other ? demoOtherSide(demo.moment) : null;
    const back = demoReturnHref(demo.moment);
    track("demo_invitation", { espace: back.includes("/demo/patient") ? "patient" : "kine", moment: demo.moment, suite: side ? "autre_espace" : "fermee" });
    router.push(side ? back.replace(/\/demo\/.*/, `/demo/${side}`) : back);
  };
  const escape = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "Escape" && !e.defaultPrevented && fromDemo) backToDemo();
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => escape(e);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Déjà connecté (arrivé par un lien du site) : Clerk n'affiche plus rien et
  // renvoie vers l'espace ; on montre l'attente au lieu d'un titre sans formulaire.
  const hydrated = useHydrated();
  const isSignedIn = !!useAuth().isSignedIn && hydrated;
  const leaving = googleReturn || (start && isSignedIn && !fromDemo?.signedIn);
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
    track("inscription_commencee", { moyen, ...readSignupSource(), demo: demo?.moment ?? "non" });
    if (demo) track("demo_inscription", { espace: demo.moment === "finPatient" || demo.moment === "patientSide" ? "patient" : "kine", depuis: demo.moment });
  };

  // « Je certifie être kinésithérapeute » (Philippe, 2026-12-29) : à cocher avant
  // Google comme avant l'e-mail. Une déclaration, pas une vérification. Sa date
  // est gardée par Clerk avec le compte (unsafeMetadata), rien dans notre base.
  const [certifiedAt, setCertifiedAt] = useState<string | null>(null);
  // D'où vient le visiteur (lib/analytics/signupSource.ts) : voyage avec la
  // création du compte, compté puis effacé par /signup/finalize.
  const [source, setSource] = useState<SignupSource | null>(null);
  const [certifyMissing, setCertifyMissing] = useState(false);
  const certifyRef = useRef<HTMLInputElement>(null);
  /** Case non cochée : le clic n'atteint pas Clerk, on dit quoi faire. */
  const blockUntilCertified = (e: SyntheticEvent) => {
    if (!start || certifiedAt) return false;
    e.preventDefault();
    e.stopPropagation();
    setCertifyMissing(true);
    certifyRef.current?.focus();
    return true;
  };

  const waiting = start ? <FormSkeleton label={tKine("loading")} google={!inApp} /> : <Spinner label={tKine("loading")} />;

  if (fromDemo?.signedIn)
    return (
      <AuthFrame title={fromDemo.title} subtitle={fromDemo.signedIn.text} exit={{ label: fromDemo.close, onClick: () => backToDemo() }}>
        <Link href="/apres-connexion" className="mt-6 flex h-12 items-center justify-center rounded-xl bg-brand px-4 text-base font-semibold text-white hover:bg-brand-dark">
          {fromDemo.signedIn.open}
        </Link>
        {fromDemo.more && (
          <button type="button" onClick={() => backToDemo(true)} className="mx-auto mt-3 block py-2 text-[15px] font-medium text-blue-700 hover:underline">
            {fromDemo.more}
          </button>
        )}
      </AuthFrame>
    );

  return (
    <AuthFrame
      exit={fromDemo && !leaving ? { label: fromDemo.close, onClick: () => backToDemo() } : undefined}
      title={leaving ? tRedirect("preparing") : start ? (invite ? t("joinTitle", { name: invite.name }) : (fromDemo?.title ?? tKine("title"))) : undefined}
      subtitle={start && !leaving ? (invite ? t("joinInvitedHelp") : offer) : undefined}
    >
      {start && !leaving && (
        <div className="mt-5 short:mt-3 lg:short:mt-1">
          <label className="flex cursor-pointer items-center gap-2.5 py-1.5 text-[0.9375rem] leading-snug text-slate-800 short:py-1 lg:short:py-0">
            <input
              ref={certifyRef}
              type="checkbox"
              checked={!!certifiedAt}
              onChange={(e) => {
                setCertifiedAt(e.target.checked ? new Date().toISOString() : null);
                setSource(readSignupSource());
                setCertifyMissing(false);
              }}
              aria-required="true"
              aria-invalid={certifyMissing}
              aria-describedby={certifyMissing ? "certify-missing" : undefined}
              className={`h-5 w-5 shrink-0 cursor-pointer rounded accent-blue-600 ${certifyMissing ? "outline-2 outline-offset-2 outline-red-600" : ""}`}
            />
            <span>{tKine("certify")}</span>
          </label>
          {certifyMissing && (
            <p id="certify-missing" role="alert" className="pl-[1.875rem] text-sm text-red-700">
              {tKine("certifyMissing")}
            </p>
          )}
        </div>
      )}
      <div
        className={start && !leaving ? "mt-3 short:mt-2 lg:short:mt-1.5" : "mt-6 short:mt-4"}
        onInputCapture={() => begin("email")}
        onClickCapture={(e) => {
          const button = (e.target as Element).closest(".cl-socialButtonsBlockButton, .cl-socialButtonsIconButton, .cl-formButtonPrimary");
          if (!button || blockUntilCertified(e)) return;
          if (!button.matches(".cl-formButtonPrimary")) begin("google");
        }}
        onSubmitCapture={blockUntilCertified}
      >
        {start && isSignedIn && <Spinner label={tRedirect("preparing")} />}
        <AfterHydration fallback={waiting}>
        <SignUp
          fallbackRedirectUrl="/signup/finalize"
          signInUrl="/login"
          unsafeMetadata={certifiedAt ? { physioCertifiedAt: certifiedAt, ...(source ? { provenance: source } : {}) } : undefined}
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
      {fromDemo?.more && !leaving && (
        <button type="button" onClick={() => backToDemo(true)} className="mx-auto mt-2 block py-1.5 text-sm font-medium text-blue-700 hover:underline short:mt-0.5 short:py-1">
          {fromDemo.more}
        </button>
      )}
      {start && !leaving && !fromDemo && (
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
