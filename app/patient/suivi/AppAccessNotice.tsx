import Link from "next/link";
import { CheckCircle2, Lock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { intlTag } from "@/lib/i18n/translator";
import type { Locale } from "@/i18n/locales";
import AccessEmailStep from "./AccessEmailStep";

// « Mon suivi » dans l'appli mobile (Philippe, 2026-11-07 : aucun paiement
// dans l'appli). Règles d'Apple et de Google : dans l'appli, ni prix, ni
// bouton ou lien de paiement. L'accès s'active sur le site, par un lien envoyé
// par e-mail (accessEmail.ts, 2026-12-30) ; l'appli dit s'il est actif.
export default function AppAccessNotice({
  active,
  programmeReady,
  email,
  kineName,
  until,
}: {
  active: boolean;
  /** Le kiné a attribué une séance : sinon, rien à activer encore. */
  programmeReady: boolean;
  email: string;
  kineName: string;
  /** Fin de la période en cours, si l'accès a été arrêté. */
  until: string | null;
}) {
  const t = useTranslations("billing.appAccess");
  const tSuivi = useTranslations("billing.suivi");
  const locale = useLocale() as Locale;
  return (
    <main className="flex min-h-dvh items-center justify-center bg-app-bg p-6 max-sm:min-h-[calc(100dvh-var(--phone-chrome))]">
      <div className="w-full max-w-sm rounded-2xl bg-surface p-6 text-center shadow-soft">
        <span
          className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${active ? "bg-ok-soft text-ok" : "bg-brand-soft text-brand"}`}
        >
          {active ? <CheckCircle2 className="h-6 w-6" strokeWidth={1.75} /> : <Lock className="h-6 w-6" strokeWidth={1.75} />}
        </span>
        <h1 className="mt-4 text-xl font-semibold text-ink">{active ? t("activeTitle") : programmeReady ? t("emailTitle") : tSuivi("preparingTitle", { kineName })}</h1>
        <p className="mt-2 text-sm text-muted">
          {active
            ? until
              ? t("activeUntil", { kineName, date: new Date(until).toLocaleDateString(intlTag(locale), { day: "numeric", month: "long" }) })
              : t("activeText", { kineName })
            : programmeReady
              ? t("emailText", { email })
              : t("waitText")}
        </p>
        {!active && programmeReady && (
          <AccessEmailStep email={email} labels={{ sent: t("emailSent"), failed: t("emailFailed"), limited: t("emailLimited"), notYet: t("emailNotYet"), resend: t("emailResend"), sending: t("emailSending"), done: t("emailDone") }} />
        )}
        <div className={`flex flex-col gap-2 ${!active && programmeReady ? "mt-2" : "mt-5"}`}>
          {(active || !programmeReady) && (
            <Link href="/patient" className="rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
              {active ? t("myProgramme") : tSuivi("preparingRefresh")}
            </Link>
          )}
          <Link href="/patient/compte" className="rounded-full border border-line px-4 py-2.5 text-sm font-medium text-ink hover:bg-app-bg">
            {t("settings")}
            </Link>
        </div>
      </div>
    </main>
  );
}
