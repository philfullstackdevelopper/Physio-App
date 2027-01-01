import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Info } from "lucide-react";
import { headers } from "next/headers";
import { getLocale, getTranslations } from "next-intl/server";
import { parisDateLabel } from "@/lib/billing/patientPlans";
import type { Locale } from "@/i18n/locales";
import PatientNav from "@/components/PatientNav";
import PatientAppOpening from "@/components/PatientAppOpening";
import PatientWelcomeGate from "@/components/PatientWelcomeGate";
import PatientNoRecordGate from "@/components/PatientNoRecordGate";
import { createClient } from "@/lib/supabase/server";
import { loadPatientGate } from "@/lib/patient/patientGate";
import { nativeAppPlatform, openingMode } from "@/lib/app/nativeAppServer";
import ClerkShell from "@/components/ClerkShell";

const ONBOARDING_PATH = "/patient/onboarding";
// Suivi mensuel à accepter quand le kiné a fixé un tarif au-dessus de 0 €.
const SUIVI_PATH = "/patient/suivi";

// The one shared gate for every /patient/* route, mirroring how
// app/dashboard/layout.tsx gates instructors on approval status: a freshly
// invited patient (see app/dashboard/patients/actions.ts's addPatient) has a
// Clerk account and a `patients` row, but nothing beyond that. Two things
// must happen, in order, before the real app shows:
//  1. Accept the CGU (patients.terms_accepted_at) — asked once, standalone,
//     per RGPD (see supabase/migrations/0019's own comment on why this is
//     separate from health-data consent).
//  2. Complete /patient/onboarding (condition, profile, health-data consent)
//     — that page already existed but had no enforcement, so patients could
//     reach the rest of the app with an empty profile.
//
// Les barrières elles-mêmes (fiche patient, CGU, accès payé, consentement
// santé) sont calculées par lib/patient/patientGate.ts — le même calcul que
// dans les pages (requirePatientAccess) et les actions du patient, pour qu'ils
// ne puissent pas diverger (audit du 2026-11-10, B4). cache() : la page qui
// suit ne refait pas les lectures.
async function PatientLayoutInner({ children }: { children: React.ReactNode }) {
  const gate = await loadPatientGate();
  const { user } = gate;

  // Lecture impossible (PostgREST qui redémarre, souci de clés…) : on ne sait
  // PAS si la fiche existe. Surtout ne pas afficher « compte non associé », qui
  // propose de supprimer l'identifiant (audit du 2026-11-10, A1) : erreur,
  // rattrapée par app/error.tsx (« Réessayer »).
  if (gate.readFailed) {
    throw new Error("Lecture du dossier patient impossible.");
  }

  // No `patients` row at all for this identity — not "hasn't onboarded yet",
  // genuinely nothing to attach a profile to (e.g. this Clerk account was
  // never actually invited by an instructor). Block here, before any
  // /patient/* page — including onboarding, whose patient_profiles insert
  // has a foreign key onto patients.id and would otherwise fail with a raw
  // Postgres error instead of an explanation (Philippe, 2026-09-13).
  if (!gate.hasPatient) {
    return <PatientNoRecordGate email={user.email} />;
  }

  if (!gate.termsAccepted) {
    return <PatientWelcomeGate instructorName={gate.kineName} />;
  }

  // Kiné suspendu ou refusé par l'administrateur : ses patients gardent l'accès
  // GRATUIT, sans écran de paiement (règle détaillée dans patientGate.ts).
  const kineSuspended = gate.kineSuspended;

  const pathname = (await headers()).get("x-pathname") ?? "";
  const onOnboardingPath = pathname.startsWith(ONBOARDING_PATH);
  const onSuiviPath = pathname.startsWith(SUIVI_PATH);
  const fullBleed = onOnboardingPath;

  // Le compte reste ouvert (RGPD) : exporter ou supprimer ses données ne
  // dépend jamais d'un paiement ni du questionnaire.
  const onAccountPage = pathname === "/patient/compte";

  // D'abord le questionnaire (profil, matériel, consentement données de santé)
  // — Philippe, 2026-11-16 : le patient fait toute son inscription, PUIS met
  // sa carte, qui démarre l'essai gratuit (avant, la carte venait juste après
  // les CGU).
  if (!gate.healthConsent && !onOnboardingPath && !onAccountPage) {
    redirect(ONBOARDING_PATH);
  }

  // Puis l'accès (lib/billing/patientPlans.ts) : carte bancaire → essai
  // gratuit, sur /patient/suivi. Tant que le kiné n'a attribué aucune séance,
  // cette même page affiche une attente, sans demander la carte. Pas d'écran
  // de paiement si le kiné est suspendu ou si l'accès est offert (comptes de
  // test). Le questionnaire reste modifiable.
  const mustAcceptFollowUp = gate.mustSubscribe;
  if (mustAcceptFollowUp && gate.healthConsent && !onSuiviPath && !onAccountPage && !onOnboardingPath) redirect(SUIVI_PATH);
  // Écran de suivi ou questionnaire avant l'accès : plein écran, sans la barre d'onglets.
  if (mustAcceptFollowUp) {
    if (!onAccountPage) return <>{children}</>;
    // Paramètres ouverts avant l'accès : sans barre d'onglets, l'appli n'avait
    // aucun moyen d'en sortir (audit du 2026-12-30).
    const tBack = await getTranslations("patient.compte");
    return (
      <div className="min-h-dvh bg-app-bg max-sm:bg-phone-bg">
        <Link href={SUIVI_PATH} className="inline-flex items-center gap-1.5 px-4 pb-1 pt-[calc(0.75rem+env(safe-area-inset-top))] text-sm font-medium text-brand sm:px-8">
          <ArrowLeft className="h-4 w-4" strokeWidth={2} />
          {tBack("backBeforeAccess")}
        </Link>
        {children}
      </div>
    );
  }

  // Onboarding renders full-bleed, its own step-wizard layout — the real nav
  // only makes sense once there's a real profile to navigate around
  // (Philippe, 2026-09-09: "sans les trucs sur la barre latérale pour le début").
  if (fullBleed) return <>{children}</>;

  // Messages FROM the instructor this patient hasn't opened yet — mirrors
  // lib/dashboard/unreadMessages.ts's loadUnreadCount, sender flipped.
  const supabase = await createClient();
  const { count: unreadCount } = await supabase
    .from("patient_messages")
    .select("id", { count: "exact", head: true })
    .eq("patient_id", user.id)
    .eq("sender", "instructor")
    .is("read_at", null);

  // Séance guidée (…/seance) : PatientNav n'affiche rien (pas de barre
  // d'onglets), donc pas de marge du bas non plus — sinon bande vide en bas
  // du téléphone (Philippe, 2026-10-07). Même test que PatientNav.
  const inGuidedSession = pathname.endsWith("/seance");
  const t = await getTranslations("patient");
  const tPilot = await getTranslations("billing.pilot");
  const locale = (await getLocale()) as Locale;
  // Appli mobile : aucun lien vers des offres payantes (règles d'Apple / Google).
  const inApp = !!(await nativeAppPlatform());
  const opening = await openingMode();

  return (
    <div className="flex min-h-screen flex-col bg-app-bg text-ink max-sm:bg-phone-bg sm:flex-row">
      {/* Téléphone : ouverture douce de l'appli, une fois par visite. */}
      {opening !== "none" && <PatientAppOpening inApp={inApp} />}
      <PatientNav patientName={gate.patientName} unreadCount={unreadCount ?? 0} />
      {/* Téléphone : la marge du bas suit la vraie hauteur de la barre d'onglets,
          zone de la « home bar » des iPhone comprise (env(safe-area-inset-bottom)). */}
      <div
        className={`relative min-w-0 flex-1 ${
          inGuidedSession ? "" : "pb-20 max-sm:pb-[calc(5rem+env(safe-area-inset-bottom))] sm:pb-0"
        }`}
      >
        {kineSuspended && !inGuidedSession && (
          <p className="m-4 mb-0 flex items-start gap-2 rounded-2xl border border-warn/30 bg-warn-soft p-3 text-sm text-warn sm:mx-8 sm:mt-6">
            <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} />
            <span>{t("layout.kineSuspended", { name: gate.kineName ?? t("common.yourKineCap") })}</span>
          </p>
        )}
        {/* Dernier mois du pilote gratuit (Philippe, 2026-12-07) : une ligne
            sobre, à partir du 1er mars 2027, avec un lien vers les offres. */}
        {gate.freeAccessEndsAt && !inGuidedSession && !onSuiviPath && (
          <p className="mx-4 mt-2 flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-1.5 text-xs text-ink sm:mx-8 sm:mt-3">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-brand" strokeWidth={2} />
            <span className="min-w-0 flex-1">{tPilot("bannerText", { date: parisDateLabel(gate.freeAccessEndsAt, locale, false) })}</span>
            {!inApp && (
              <Link href={SUIVI_PATH} className="shrink-0 font-semibold text-brand underline-offset-2 hover:underline">
                {tPilot("bannerLink")}
              </Link>
            )}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

// Clerk (connexion) chargé seulement dans les parties qui en ont besoin
// (audit vitesse du 2026-11-25, components/ClerkShell.tsx).
export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkShell>
      <PatientLayoutInner>{children}</PatientLayoutInner>
    </ClerkShell>
  );
}
