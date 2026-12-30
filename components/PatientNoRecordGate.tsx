import Link from "next/link";
import { AlertCircle, ChevronRight } from "lucide-react";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import { SignOutButton } from "@clerk/nextjs";
import { getTranslations } from "next-intl/server";
import LoginExerciseShowcase from "@/components/LoginExerciseShowcase";
import SubmitButton from "@/components/SubmitButton";
import UrlError from "@/components/UrlError";
import { deleteOrphanIdentity } from "@/app/patient/compte/actions";

// Shown in place of every /patient/* page (onboarding included) when this
// authenticated identity has NO row in `patients` at all — see
// app/patient/layout.tsx. Different from PatientWelcomeGate (CGU not yet
// accepted, but a real patients row exists): here there is nothing to attach
// a profile to. patient_profiles.id has a foreign key onto patients.id
// (0004_stage_pii_and_feedback.sql), so letting this identity reach
// /patient/onboarding would fail with a raw Postgres error instead of an
// explanation (Philippe, 2026-09-13: a test account hit exactly this — a
// Clerk account existed but no instructor had ever invited it, so
// resolveAppUserId() minted a brand-new app_users row with no matching
// patients row to go with it).
// 2026-12-21 : une patiente invitée sur son adresse Yahoo a cliqué
// « Continuer avec Google » (son Gmail) et est arrivée ici. Le cas le plus
// fréquent est donc « mauvaise adresse » : l'écran montre l'adresse connectée
// et met en premier le bouton pour se reconnecter avec une autre. Les deux
// autres cas (kiné passé par Google, ancien compte supprimé) restent dessous.
export default async function PatientNoRecordGate({ email }: { email: string }) {
  const t = await getTranslations("patient.noRecord");
  return (
    <main className="relative min-h-screen bg-[#f6f8fd]">
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col pt-[env(safe-area-inset-top)] lg:flex-row lg:items-stretch">
        <div className="flex flex-1 items-center justify-center p-4 py-16 max-sm:py-8 lg:p-16 short:py-6">
          <div className="w-full max-w-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 short:hidden">
              <AlertCircle className="h-6 w-6" strokeWidth={1.75} />
            </span>

            <h1 className="font-display mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl short:mt-0">
              <span className="text-blue-700">EasyPhysio ·</span>{" "}{t("title")}
            </h1>
            {/* Même présentation que PatientWelcomeGate : l'information dans
                la phrase, la donnée en gras, pas d'étiquette au-dessus. */}
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {t.rich("text", {
                email,
                b: (c) => <span className="ph-no-capture break-all font-medium text-slate-700">{c}</span>,
              })}
            </p>

            <UrlError />

            <SignOutButton redirectUrl="/login">
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-blue-600 py-2.5 text-sm font-medium text-white shadow-sm transition active:scale-[0.98] hover:bg-blue-700"
              >
                {t("otherAddress")}
              </button>
            </SignOutButton>
            <p className="mt-2 text-center text-xs text-slate-500">{t("askKine")}</p>

            {/* Les deux autres cas, en texte discret sous le bouton. */}
            <div className="mt-8 space-y-3 text-sm leading-relaxed text-slate-500 short:mt-5">
              {/* Kiné dont le compte a été créé par un autre chemin que
                  l'inscription kiné (ex. « Continuer avec Google » sur la page de
                  connexion) : il arrivait ici sans issue (audit 2026-11-08).
                  /signup/finalize crée sa fiche kiné puis demande son cabinet. */}
              {SIGNUPS_OPEN && (
                <p>
                  {t("kineTitle")}{" "}
                  <Link href="/signup/finalize" className="font-medium text-blue-700 underline underline-offset-2">
                    {t("kineText")}
                  </Link>
                </p>
              )}

              {/* Compte supprimé (par le patient ou par son kiné) dont l'identifiant
                  de connexion est resté : le supprimer libère l'adresse e-mail,
                  pour pouvoir être invité·e par un autre kinésithérapeute
                  (Philippe, 2026-10-10). N'agit que sur l'identifiant connecté.
                  Replié : action définitive, rarement le bon choix. */}
              <details className="group">
                {/* Même repli que les guides et la page Compte : flèche maison,
                    pas le triangle du navigateur. */}
                <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 font-medium text-blue-700 [&::-webkit-details-marker]:hidden">
                  <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" strokeWidth={2} />
                  {t("deletedTitle")}
                </summary>
                <p className="mt-2">{t("deletedText")}</p>
                <form action={deleteOrphanIdentity} className="mt-3">
                  <SubmitButton
                    pendingText={t("deleting")}
                    className="w-full rounded-full border border-slate-200 bg-white py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    {t("deleteLogin")}
                  </SubmitButton>
                </form>
              </details>
            </div>
          </div>
        </div>

        <div className="hidden flex-1 flex-col px-16 py-6 lg:sticky lg:top-0 lg:flex lg:h-screen">
          <div className="min-h-0 flex-1">
            <LoginExerciseShowcase />
          </div>
        </div>
      </div>
    </main>
  );
}
