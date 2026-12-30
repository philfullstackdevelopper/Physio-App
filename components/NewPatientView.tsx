import Link from "@/components/AppLink";
import SubmitButton from "@/components/SubmitButton";
import type { ReactNode } from "react";
import { CreditCard, Gift, Info } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FRANCE_PRICING, eurosFR, moneyLabel, type CountryPricing } from "@/lib/billing/patientPlans";
import type { Locale } from "@/i18n/locales";

// « Ajouter un patient » : invitation par e-mail, ou QR code à faire scanner
// au cabinet. Partagé par la vraie page (app/dashboard/patients/new) et la
// démo (/demo/kine?ecran=nouveau).
export default function NewPatientView({
  open,
  error,
  draft = [],
  addPatientAction,
  qr,
  seanceGroups = [],
  connectMissing = false,
  pricing = FRANCE_PRICING,
  offerEnd = null,
  first = null,
}: {
  /** Aucun patient encore : « Comment ça se passe » et rappel du prix (Philippe, 2026-12-30). */
  first?: { price: string | null } | null;
  /** Offre « 1 mois gratuit » en cours : « 31 mars 2027 » (patients gratuits, rien à encaisser d'ici là). */
  offerEnd?: string | null;
  /** Monnaie et montant du pays du kiné (2026-11-18) ; défaut : France. */
  pricing?: CountryPricing;
  /** Paiements Stripe du kiné pas encore actifs : petit rappel, non bloquant. */
  connectMissing?: boolean;
  /** Séances proposées pour démarrer, groupées par pathologie (facultatif). */
  seanceGroups?: { condition: string; seances: { id: string; label: string }[] }[];
  open: boolean;
  error?: string;
  /** Nom, e-mail et séance déjà choisis, après une erreur. */
  draft?: string[];
  addPatientAction: (formData: FormData) => void | Promise<void>;
  /** La carte « QR code » (components/JoinQrCard). */
  qr: ReactNode;
}) {
  const t = useTranslations("dashboard.newPatient");
  const locale = useLocale() as Locale;
  return (
    <main className="min-h-screen p-8 short:sm:py-4 max-sm:min-h-0 max-sm:px-4 max-sm:pb-4 max-sm:pt-2">
      {/* Ordinateur et tablette (≥ 768 px) : invitation par e-mail et QR code
          côte à côte, de même hauteur (Philippe, 2026-11-17). Téléphone :
          l'un sous l'autre, inchangé. */}
      <div className="mx-auto max-w-sm md:max-w-none">
        <Link
          href="/dashboard/patients"
          className="animate-[pageIn_0.22s_ease-out_both] text-sm text-muted hover:underline max-sm:hidden"
        >
          {t("back")}
        </Link>

        {first && (
          <section aria-label={t("how.title")} className="animate-[pageIn_0.22s_ease-out_both] mt-4 rounded-xl border border-line bg-surface px-5 py-4 short:sm:mt-2 short:sm:py-3 max-sm:mb-3 max-sm:mt-1 max-sm:rounded-2xl max-sm:border-0 max-sm:py-3 max-sm:shadow-soft">
            <ol className="grid gap-x-6 gap-y-2.5 max-sm:gap-y-1.5 md:grid-cols-3">
              {(["invite", "signUp", "session"] as const).map((k, i) => (
                <li key={k} className="flex gap-2.5">
                  <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-xs font-semibold text-brand">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium leading-6 text-ink">{t(`how.${k}`)}</p>
                    {/* Téléphone : les titres suffisent, le formulaire reste à portée de pouce. */}
                    <p className="text-xs leading-snug text-muted max-sm:hidden">{t(`how.${k}Text`)}</p>
                  </div>
                </li>
              ))}
            </ol>
            {first.price && (
              <p className="mt-3 border-t border-line pt-2.5 text-xs text-muted short:sm:mt-2 short:sm:pt-2">
                {t("how.price", { price: first.price })}{" "}
                <Link href="/dashboard/facturation?prix=1" className="font-medium text-brand hover:underline">
                  {t("how.priceLink")}
                </Link>
              </p>
            )}
          </section>
        )}

        <div className="md:grid md:grid-cols-2 md:gap-4">
        <div className="animate-[pageIn_0.22s_ease-out_both] mt-4 rounded-xl border border-line bg-surface p-8 short:sm:mt-3 short:sm:p-5 max-sm:mt-1 max-sm:rounded-2xl max-sm:border-0 max-sm:p-5 max-sm:shadow-soft">
          <h1 className="mb-1 text-2xl font-semibold text-ink">
            {t("title")}
          </h1>
          <p className={`mb-6 text-sm text-muted short:sm:mb-5 ${first ? "short:md:sr-only" : ""}`}>
            {t("intro")}
          </p>

          {!open && (
            <p className="mb-4 flex items-start gap-2 rounded-lg bg-brand-soft p-3 text-sm text-ink">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={1.75} />
              <span>{t("invitationsClosed")}</span>
            </p>
          )}
          {/* Rappel sobre (audit du 2026-11-08) : vaut pour l'invitation par
              e-mail comme pour le QR code plus bas. N'empêche rien. */}
          {/* Programme offert (tarif 0) : rien à encaisser, pas de rappel Stripe. */}
          {/* Offre de lancement (2026-12-07) : le patient invité ne paie rien jusqu'au
              31 mars 2027 ; remplace le rappel Stripe, sans urgence d'ici là. */}
          {open && offerEnd && (
            <p className={`-mt-3 mb-3 flex items-start gap-2 rounded-lg bg-ok-soft px-3 py-2 text-xs text-ink ${first ? "short:md:mt-2" : ""}`}>
              <Gift className="mt-px h-3.5 w-3.5 shrink-0 text-ok" strokeWidth={1.75} />
              <span>
                {t("pilotNotice", { date: offerEnd })}
                {connectMissing && pricing.kineFollowUp > 0 && (
                  <>
                    {" "}
                    <Link href="/dashboard/facturation" className="font-medium text-brand hover:underline">
                      {t("connectLink")}
                    </Link>
                  </>
                )}
              </span>
            </p>
          )}
          {open && !offerEnd && connectMissing && pricing.kineFollowUp > 0 && (
            <p className="mb-4 flex items-start gap-2 rounded-lg bg-warn-soft p-3 text-sm text-ink">
              <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-warn" strokeWidth={1.75} />
              <span>
                {pricing.currency === "eur"
                  ? t("connectNotice", { amount: eurosFR(pricing.kineFollowUp, locale) })
                  : t("connectNoticeAmount", { amount: moneyLabel(pricing.kineFollowUp, pricing.currency, locale, (a) => a) })}{" "}
                <Link href="/dashboard/facturation" className="font-medium text-brand hover:underline">
                  {t("connectLink")}
                </Link>
              </span>
            </p>
          )}
          {open && error && (
            <p className="mb-4 rounded-lg border-line bg-danger-soft p-3 text-sm text-danger">
              {error}
            </p>
          )}

          <form action={addPatientAction} className="space-y-4">
            <fieldset disabled={!open} className="space-y-4 disabled:opacity-50 short:sm:space-y-3">
            {/* Écran peu haut : nom et e-mail côte à côte, pour tout voir sans défiler. */}
            <div className="space-y-4 short:lg:grid short:lg:grid-cols-2 short:lg:gap-3 short:lg:space-y-0">
            <div>
              <label htmlFor="full_name" className="mb-1 block text-sm font-medium text-ink">
                {t("fullName")}
              </label>
              <input
                id="full_name"
                name="full_name"
                type="text"
                required
                defaultValue={draft[0]}
                className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
                {t("email")}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={draft[1]}
                className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
              />
            </div>
            </div>
            {/* Proposition 4 (Philippe, 2026-11-05) : la première séance se
                choisit pendant la consultation ; le patient la trouve dès
                sa première connexion. Facultatif. */}
            {seanceGroups.length > 0 && (
              <div>
                <label htmlFor="workout_id" className="mb-1 block text-sm font-medium text-ink">
                  {t("firstSession")} <span className="font-normal text-muted">{t("optional")}</span>
                </label>
                <select
                  id="workout_id"
                  name="workout_id"
                  defaultValue={draft[2] ?? ""}
                  className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft"
                >
                  <option value="">{t("later")}</option>
                  {seanceGroups.map((g) => (
                    <optgroup key={g.condition} label={g.condition}>
                      {g.seances.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            )}
            <SubmitButton
              data-guide="invite-send"
              pendingText={t("sending")}
              className="w-full rounded-full bg-brand py-2.5 font-medium text-white transition-colors duration-150 hover:bg-brand-dark disabled:cursor-not-allowed"
            >
              {open ? t("send") : t("atLaunch")}
            </SubmitButton>
            </fieldset>
          </form>
        </div>

        {/* QR code personnel (2026-11-04) : le patient rejoint ce kiné seul. */}
        {qr}
        </div>
      </div>
    </main>
  );
}
