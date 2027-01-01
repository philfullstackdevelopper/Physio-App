import { KINE_FOLLOW_UP_CENTS, trialDays, firstMonthFreeLabel, firstMonthFreeActive, PLATFORM_CENTS, MONTHLY_TOTAL_CENTS } from "@/lib/billing/patientPlans";
import { SIGNUPS_OPEN } from "@/lib/launchFlags";
import type { Locale } from "@/i18n/locales";

// Questions et réponses de la FAQ de l'accueil (messages/<langue>/home.json,
// home.faq). Une seule fonction pour l'affichage (components/FaqSection.tsx)
// et pour les données lues par Google (FAQPage, app/page.tsx) : les deux
// disent toujours la même chose.

type Translate = (key: string, values?: Record<string, string | number>) => string;

export function buildFaq(t: Translate, intlTag: string): { question: string; answer: string }[] {
  const euros = (cents: number) =>
    (cents / 100).toLocaleString(intlTag, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Offre de lancement (2026-12-07) : « Accès gratuit … Ensuite : après 7 jours offerts… ».
  const withPilot = (answer: string) =>
    firstMonthFreeActive()
      ? `${t("a6Pilot", { date: firstMonthFreeLabel(intlTag.slice(0, 2) as Locale) })} ${answer.charAt(0).toLowerCase()}${answer.slice(1)}`
      : answer;
  return [
    { question: t("q1"), answer: t("a1") },
    { question: t("q2"), answer: t("a2") },
    { question: t("q3"), answer: t("a3") },
    { question: t("q4"), answer: t("a4") },
    { question: t("q5"), answer: t("a5") },
    {
      question: t("q6"),
      // Offre de lancement (2026-12-07) : la réponse commence par la gratuité.
      answer: withPilot(t("a6", {
        trialDays: trialDays(),
        total: euros(MONTHLY_TOTAL_CENTS),
        access: euros(PLATFORM_CENTS),
        kine: euros(KINE_FOLLOW_UP_CENTS),
      })),
    },
    {
      question: t("q7"),
      // Avant le lancement (lib/launchFlags.ts), la première phrase annonce la
      // liste d'attente ; la suite décrit ce qui se passera à l'ouverture.
      answer: SIGNUPS_OPEN ? t("a7Open") : t("a7Waitlist"),
    },
    { question: t("q8"), answer: t("a8") },
  ];
}
