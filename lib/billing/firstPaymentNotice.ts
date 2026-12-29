import {
  EARLY_ACCESS_PLAN_KEY,
  FIRST_PAYMENT_NOTICE_DAYS,
  isPlatformOfferKey,
} from "./patientPlans.ts";

// Faut-il prévenir ce soir ce patient de son premier paiement ? Règles pures, testées.

/** Metadata Stripe qui note la fin d'essai déjà annoncée (un seul e-mail par essai). */
export const NOTICE_METADATA_KEY = "first_payment_notice";

const DAY = 86_400;

/** Jour de Paris, au format AAAA-MM-JJ (comparable comme du texte). */
function parisDay(unixSeconds: number): string {
  return new Date(unixSeconds * 1000).toLocaleDateString("sv-SE", { timeZone: "Europe/Paris" });
}

export type NoticeSubscription = {
  status: string;
  trial_end: number | null;
  cancel_at_period_end: boolean;
  cancel_at: number | null;
  metadata: Record<string, string> | null;
};

/**
 * Vrai à partir du jour annoncé sur la page de paiement (deux jours avant la
 * fin de l'essai) et jusqu'à la fin de l'essai : si l'envoi échoue un soir, il
 * est retenté le lendemain. Jamais à un patient qui a déjà résilié pendant l'essai.
 */
export function shouldNotifyFirstPayment(sub: NoticeSubscription, now: Date): boolean {
  if (sub.status !== "trialing" || !sub.trial_end) return false;
  const plan = sub.metadata?.plan;
  if (!isPlatformOfferKey(plan) && plan !== EARLY_ACCESS_PLAN_KEY) return false;
  if (sub.cancel_at_period_end || (sub.cancel_at !== null && sub.cancel_at <= sub.trial_end)) return false;
  if (sub.metadata?.[NOTICE_METADATA_KEY] === String(sub.trial_end)) return false;
  const nowUnix = Math.floor(now.getTime() / 1000);
  if (nowUnix >= sub.trial_end) return false;
  return parisDay(nowUnix) >= parisDay(sub.trial_end - FIRST_PAYMENT_NOTICE_DAYS * DAY);
}
