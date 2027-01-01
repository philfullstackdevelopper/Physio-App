import { getLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { accessCentsForLevel } from "@/lib/billing/firstPagePrice";
import { eurosFR, firstMonthFreeActive, trialDays } from "@/lib/billing/patientPlans";
import type { PriceLevel } from "@/lib/billing/priceLevels";

/** Le prix, avant de créer le compte. Jamais dans l'appli mobile (règles d'Apple / Google). */
export default async function PatientPriceLine({ level, className = "" }: { level: PriceLevel | null; className?: string }) {
  if (!level || (await nativeAppPlatform())) return null;
  const t = await getTranslations("auth.shared");
  const tf = await getTranslations("billing.format");
  const price = tf("eur", { amount: eurosFR(accessCentsForLevel(level), (await getLocale()) as Locale) });
  return (
    <p className={`text-sm leading-relaxed text-slate-700 ${className}`}>
      {firstMonthFreeActive() ? t("patientPriceMonth", { price }) : t("patientPriceDays", { price, days: trialDays() })}
    </p>
  );
}
