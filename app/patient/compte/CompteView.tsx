import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ChevronRight, CreditCard, Download, LogOut, ShieldCheck, Trash2, User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import SignOutOrExitDemo from "@/components/SignOutOrExitDemo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import InstallAppButton from "@/components/InstallAppButton";
import KineReferralLink from "@/components/KineReferralLink";
import type { Locale } from "@/i18n/locales";
import { deleteMyAccount } from "./actions";
import { FRANCE_PRICING, eurosFR, moneyLabel, type CountryPricing } from "@/lib/billing/patientPlans";

// Affichage seul de « Paramètres » du patient (les données viennent de
// page.tsx) — séparé pour pouvoir le prévisualiser avec des données fictives
// sans connexion (/prototypes/patient-ecrans?ecran=compte), audit des formats
// d'écran du 2026-10-10. Les formulaires gardent leurs vraies actions.

export type FollowUpSummary = {
  status: "none" | "pending_card" | "active";
  /** Texte de la carte, calculé par page.tsx (modèle du 2026-11-04). */
  line: string;
};

export interface CompteViewProps {
  fullName: string | null;
  error?: string;
  notice?: string | null;
  followUp: FollowUpSummary;
  /** Appli mobile : pas de carte « Mon suivi » (prix et paiement interdits dans l'appli). */
  inApp?: boolean;
  /** Monnaie et montants du pays du kiné (2026-11-18) ; défaut : France. */
  pricing?: CountryPricing;
}

// La carte « Mon suivi » résume l'abonnement (modèle du 2026-11-04,
// lib/billing/patientPlans.ts) et mène à /patient/suivi. Les cas des anciens
// modèles (suivi offert, carte à terminer, suivi arrêté), que page.tsx ne
// produit plus, sont retirés (Philippe, 2026-11-06 : audit, on allège).
function followUpText(
  f: FollowUpSummary,
  t: (key: string) => string,
): { title: string; line: string; badge: string; badgeClass: string; cta: string } {
  if (f.status === "active") return { title: t("fuTitle"), line: f.line, badge: t("fuActiveBadge"), badgeClass: "bg-ok-soft text-ok", cta: t("fuActiveCta") };
  if (f.status === "pending_card") return { title: t("fuTitle"), line: f.line, badge: t("fuRefusedBadge"), badgeClass: "bg-danger-soft text-danger", cta: t("fuRefusedCta") };
  return { title: t("fuTitle"), line: f.line, badge: t("fuNoneBadge"), badgeClass: "bg-app-bg text-muted", cta: t("fuNoneCta") };
}

export default function CompteView({
  fullName,
  error,
  notice,
  followUp,
  inApp = false,
  pricing = FRANCE_PRICING,
}: CompteViewProps) {
  const t = useTranslations("patient.compte");
  const tFormat = useTranslations("billing.format");
  const locale = useLocale() as Locale;
  const lowestPlatform = Math.min(...Object.values(pricing.platform));
  // En euros : phrase et format d'origine ; autre monnaie : montants avec leur symbole.
  const twoPayments =
    pricing.kineFollowUp === 0
      ? t("twoPaymentsFree", { platform: moneyLabel(lowestPlatform, pricing.currency, locale, (a) => tFormat("eur", { amount: a })) })
      : pricing.currency === "eur"
      ? t("twoPayments", { platform: eurosFR(lowestPlatform, locale), kine: eurosFR(pricing.kineFollowUp, locale) })
      : t("twoPaymentsAmounts", {
          platform: moneyLabel(lowestPlatform, pricing.currency, locale, (a) => a),
          kine: moneyLabel(pricing.kineFollowUp, pricing.currency, locale, (a) => a),
        });
  const f = followUpText(followUp, t);
  return (
    // Téléphone (Philippe, 2026-10-04 : tout sur un écran, plus efficace) :
    // cartes resserrées, textes secondaires masqués. Dès sm : deux cartes.
    <main className="bg-app-bg p-4 pt-5 max-sm:bg-transparent max-sm:pt-2 max-sm:flex max-sm:min-h-[calc(100dvh-var(--phone-chrome))] max-sm:flex-col sm:min-h-dvh sm:p-8 short:sm:py-4">
      <PhoneSettings fullName={fullName} error={error} notice={notice ?? null} f={f} inApp={inApp} />

      <div className="mx-auto max-w-7xl max-sm:hidden max-sm:flex max-sm:w-full max-sm:flex-1 max-sm:flex-col max-sm:justify-between">
        <h1 className="text-xl font-semibold text-ink sm:text-2xl">{t("title")}</h1>
        <p className="mt-1 hidden text-sm text-muted sm:block short:sm:hidden">{t("subtitle")}</p>

        {error && <p className="mt-4 rounded-xl bg-danger-soft p-3 text-sm text-danger">{error}</p>}
        {notice && (
          <p className="mt-4 flex items-center gap-1.5 rounded-xl bg-ok-soft p-3 text-sm text-ok">
            <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            {notice}
          </p>
        )}

        <div className="mt-4 grid gap-3 sm:mt-6 sm:gap-5 short:sm:mt-3 short:sm:gap-3 lg:grid-cols-[3fr_2fr]">
          {/* Mon suivi (modèle du 2026-11-04) */}
          {!inApp && (
          <section className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6 short:sm:p-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-medium text-ink">
                <CreditCard className="h-4 w-4 text-brand" strokeWidth={1.75} />
                {f.title}
              </h2>
              <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${f.badgeClass}`}>{f.badge}</span>
            </div>
            <p className="mt-3 text-sm text-muted sm:mt-4">{f.line}</p>
            {/* Modèle du 2026-11-04 : deux paiements distincts (l'ancienne phrase
                « EasyPhysio ne prend rien » était fausse — Philippe, 2026-11-06). */}
            <p className="mt-2 text-sm text-muted">
              {twoPayments}
            </p>
            <Link
              href="/patient/suivi"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              {f.cta}
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </section>
          )}

          {/* Mon compte */}
          <section className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-6 short:sm:p-4">
            <h2 className="hidden items-center gap-2 font-medium text-ink sm:flex">
              <User className="h-4 w-4 text-brand" strokeWidth={1.75} />
              {t("myAccount")}
            </h2>
            <Link
              href="/patient/compte/informations"
              className="flex items-center justify-between gap-3 border-t border-line py-0 first:border-t-0 first:pt-0 hover:opacity-80 max-sm:border-t-0 sm:mt-4 sm:py-4"
            >
              <div>
                <p className="text-sm font-medium text-ink">{t("myInfo")}</p>
                <p className="text-xs text-muted">{fullName ?? t("myInfoHint")}</p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted" strokeWidth={1.75} />
            </Link>
            <LanguageSwitcher variant="row" className="border-t border-line pt-4" />
          </section>
        </div>

        {/* Zone de danger */}
        <section className="mt-3 rounded-2xl border border-danger/30 bg-danger-soft p-4 sm:mt-5 sm:p-6 short:sm:mt-3 short:sm:p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" strokeWidth={1.75} />
            <div className="min-w-0 flex-1">
              <h2 className="font-medium text-danger">{t("dangerZone")}</h2>
              <p className="mt-1 text-xs text-muted sm:text-sm">
                {t("deleteWarning")}
              </p>
              <form action={deleteMyAccount} className="mt-3 flex gap-2 sm:mt-4 sm:flex-row sm:items-center short:sm:mt-2">
                <input
                  type="text"
                  name="confirmation"
                  placeholder={t("confirmPlaceholder")}
                  required
                  className="w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-base text-ink sm:text-sm focus:border-danger focus:outline-none focus:ring-2 focus:ring-danger-soft sm:max-w-xs"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-danger px-4 py-2 text-sm font-medium text-white hover:brightness-95"
                >
                  <span className="sm:hidden">{t("delete")}</span>
                  <span className="hidden sm:inline">{t("deleteAccount")}</span>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Actions secondaires — pas le même poids que résilier ou supprimer,
            un simple lien suffit (Philippe, 2026-09-11 : "pas forcément vital"). */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted sm:mt-6 sm:gap-x-6 sm:text-sm short:sm:mt-3">
          <Link href="/patient/compte/export" prefetch={false} className="inline-flex items-center gap-1.5 hover:text-ink">
            <Download className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            {t("downloadData")}
          </Link>
          <Link href="/confidentialite" className="hover:text-ink hover:underline">
            <span className="sm:hidden">{t("privacyShort")}</span>
            <span className="hidden sm:inline">{t("privacyPolicy")}</span>
          </Link>
          <SignOutOrExitDemo className="hover:text-ink" />
        </div>

        {/* « Vous êtes kiné ? » (2026-12-07) : une ligne discrète, tout en bas. */}
        <KineReferralLink inApp={inApp} className="mt-3 short:sm:mt-2" />
      </div>
    </main>
  );
}

// Téléphone uniquement (Philippe, 2026-10-06, maquette fournie) : la page en
// liste façon réglages d'appli — carte profil, puis sections étiquetées avec
// des lignes icône + texte + chevron. Exactement les mêmes actions que la
// version ordinateur ci-dessus (rien d'ajouté) ; la suppression du compte se
// déplie depuis sa ligne pour que tout tienne sur un écran.
const ROW = "flex w-full items-center gap-3 px-4 py-3 text-left short:py-2";
const ROW_ICON = "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-app-bg text-ink short:h-8 short:w-8";

function PhoneSettings({
  fullName,
  error,
  notice,
  f,
  inApp,
}: {
  fullName: string | null;
  error?: string;
  notice: string | null;
  f: ReturnType<typeof followUpText>;
  inApp: boolean;
}) {
  const t = useTranslations("patient.compte");
  return (
    <div className="flex flex-1 flex-col gap-3 short:gap-2 sm:hidden">
      {/* « Vous êtes kiné ? » (2026-12-07) à droite du titre : l'écran tient
          déjà pile sur un téléphone, une ligne de plus en bas le ferait défiler. */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-ink">{t("title")}</h1>
          <KineReferralLink inApp={inApp} variant="stacked" />
        </div>
        <p className="mt-0.5 text-sm text-muted short:hidden">{t("subtitle")}</p>
      </div>

      {error && <p className="rounded-xl bg-danger-soft p-3 text-sm text-danger">{error}</p>}
      {notice && (
        <p className="flex items-center gap-1.5 rounded-xl bg-ok-soft p-3 text-sm text-ok">
          <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          {notice}
        </p>
      )}

      <Link href="/patient/compte/informations" className="flex items-center gap-3 rounded-2xl bg-surface p-3.5 shadow-soft short:p-2.5">
        <span className="flex h-11 w-11 shrink-0 short:h-9 short:w-9 items-center justify-center rounded-full bg-brand-soft text-brand">
          <User className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-semibold text-ink">{fullName ?? t("myInfo")}</span>
          <span className="block truncate text-xs text-muted">{t("myInfoPhoneHint")}</span>
        </span>
        <ChevronRight className="h-4 w-4 shrink-0 text-muted" strokeWidth={2} />
      </Link>

      {!inApp && (
      <section>
        <h2 className="mb-1.5 px-1 text-sm font-semibold text-ink short:hidden">{t("fuSection")}</h2>
        <Link href="/patient/suivi" className="flex items-center gap-3 rounded-2xl bg-surface p-3.5 shadow-soft short:p-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
            <CreditCard className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-ink">{f.title}</span>
            <span className="block truncate text-xs text-muted">{f.line}</span>
          </span>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${f.badgeClass}`}>{f.badge}</span>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted" strokeWidth={2} />
        </Link>
      </section>
      )}

      <section>
        <h2 className="mb-1.5 px-1 text-sm font-semibold text-ink short:hidden">{t("myData")}</h2>
        <div className="divide-y divide-line overflow-hidden rounded-2xl bg-surface shadow-soft">
          <Link href="/patient/compte/export" prefetch={false} className={ROW}>
            <span className={ROW_ICON}>
              <Download className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <span className="flex-1 text-sm font-medium text-ink">{t("downloadData")}</span>
            <ChevronRight className="h-4 w-4 text-muted" strokeWidth={2} />
          </Link>
          <Link href="/confidentialite" className={ROW}>
            <span className={ROW_ICON}>
              <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <span className="flex-1 text-sm font-medium text-ink">{t("privacyPolicy")}</span>
            <ChevronRight className="h-4 w-4 text-muted" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <div className="divide-y divide-line overflow-hidden rounded-2xl bg-surface shadow-soft">
        {/* Installer l'appli sur l'écran d'accueil (Philippe, 2026-11-16) —
            ligne absente quand l'appli est déjà ouverte depuis son icône. */}
        <InstallAppButton className={ROW} iconClassName={ROW_ICON} />
        <LanguageSwitcher variant="row" className="px-4 py-3 short:py-2" />
        <SignOutOrExitDemo
          className={ROW}
          labelClassName="flex-1 text-sm font-medium text-ink"
          before={
            <span className={ROW_ICON}>
              <LogOut className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
          }
          after={<ChevronRight className="h-4 w-4 text-muted" strokeWidth={2} />}
        />
        <details className="group">
          <summary className={`${ROW} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger">
              <Trash2 className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </span>
            <span className="flex-1 text-sm font-medium text-danger">{t("deleteAccount")}</span>
            <ChevronRight className="h-4 w-4 text-muted transition-transform group-open:rotate-90" strokeWidth={2} />
          </summary>
          <div className="px-4 pb-4">
            <p className="flex items-start gap-1.5 text-xs text-muted">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger" strokeWidth={1.75} />
              {t("deleteWarningShort")}
            </p>
            <form action={deleteMyAccount} className="mt-2 flex gap-2">
              <input
                type="text"
                name="confirmation"
                placeholder={t("confirmPlaceholderShort")}
                required
                className="w-full min-w-0 rounded-lg border border-line bg-surface px-3 py-2 text-base text-ink focus:border-danger focus:outline-none focus:ring-2 focus:ring-danger-soft"
              />
              <button type="submit" className="shrink-0 rounded-full bg-danger px-4 py-2 text-sm font-medium text-white">
                {t("delete")}
              </button>
            </form>
          </div>
        </details>
      </div>
    </div>
  );
}
