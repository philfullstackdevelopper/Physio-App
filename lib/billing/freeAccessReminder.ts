import { ownFreeAccessActive } from "./patientPlans.ts";

// Rappel « votre accès offert continue jusqu'au … » (Philippe, 2026-12-29) : les
// premiers patients gardent leur accès gratuit jusqu'au 31 mars 2027. Un seul
// e-mail, à partir du 29 janvier, leur explique la suite : s'ils veulent
// continuer, ils auront encore un mois gratuit avant de payer.
// Décision pure, testée ; l'envoi est dans freeAccessReminderEmail.ts.

/** 29 janvier 2027, minuit à Paris. */
export const FREE_ACCESS_REMINDER_FROM = new Date("2027-01-29T00:00:00+01:00");

export function freeAccessReminderOpen(now: Date = new Date()): boolean {
  return now >= FREE_ACCESS_REMINDER_FROM;
}

export function shouldRemindFreeAccess(trialEndsAt: string | null | undefined, now: Date = new Date()): boolean {
  return freeAccessReminderOpen(now) && ownFreeAccessActive(trialEndsAt, now);
}
