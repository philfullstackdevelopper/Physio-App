import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getTranslations } from "next-intl/server";
import { reminderTargets } from "@/lib/push/db";
import { sendPush } from "@/lib/push/send";
import { getLocaleByAppId } from "@/lib/db/locale";
import { sendFirstPaymentEmails } from "@/lib/billing/firstPaymentEmail";
import { sendFreeAccessReminders } from "@/lib/billing/freeAccessReminderEmail";
import { sendReminderEmails } from "@/lib/patient/reminderEmail";
import { sendKineReminderEmails } from "@/lib/instructor/reminderEmail";
import type { Locale } from "@/i18n/locales";

// Rappel de séance, une fois par jour (cron.json → scripts/cron-rappels.mjs) :
// « votre séance du jour vous attend » aux patients qui ont un programme, pas
// de séance faite depuis hier, et l'appli installée. Protégé par CRON_SECRET
// (Authorization: Bearer …). Chaque rappel est écrit dans la langue du patient.
// Ensuite, un e-mail à ceux qui n'ont pas la notification et à qui il reste une
// séance cette semaine (lib/patient/reminderEmail.ts, au plus 2 par semaine),
// puis les e-mails aux kinés qui n'ont pas démarré (lib/instructor/reminderEmail.ts).
// Avant tout cela, l'annonce du premier paiement, deux jours avant la fin de
// l'essai gratuit (lib/billing/firstPaymentEmail.ts), et une seule fois, à partir du
// 29 janvier 2027, le rappel d'accès offert (lib/billing/freeAccessReminderEmail.ts).

/** Comparaison à durée constante : le temps de réponse ne révèle rien du secret. */
function sameSecret(given: string | null, expected: string): boolean {
  const a = Buffer.from(given ?? "");
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  // Secret absent = route fermée.
  if (!secret || !sameSecret(req.headers.get("authorization"), `Bearer ${secret}`)) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  // En premier : un problème plus bas ne doit pas bloquer l'annonce d'un prélèvement.
  let firstPaymentEmails: Awaited<ReturnType<typeof sendFirstPaymentEmails>> | { error: true };
  try {
    firstPaymentEmails = await sendFirstPaymentEmails();
  } catch (e) {
    console.error("e-mails de premier paiement impossibles", e instanceof Error ? e.message : e);
    firstPaymentEmails = { error: true };
  }
  const targets = await reminderTargets();
  const localeOf = new Map<string, Locale>();
  for (const { appUserId } of targets) {
    if (!localeOf.has(appUserId)) localeOf.set(appUserId, await getLocaleByAppId(appUserId));
  }
  const bodyFor = new Map<Locale, string>();
  for (const locale of new Set(localeOf.values())) {
    const t = await getTranslations({ locale, namespace: "dashboard.push" });
    bodyFor.set(locale, t("dailyReminder"));
  }
  const result = await sendPush(
    targets.map(({ appUserId, token }) => ({
      to: token,
      title: "EasyPhysio",
      body: bodyFor.get(localeOf.get(appUserId) ?? "fr") ?? "Votre séance du jour vous attend.",
      url: "/patient",
    })),
  );
  // Un problème d'e-mail ne doit pas masquer le résultat des notifications.
  let emails: Awaited<ReturnType<typeof sendReminderEmails>> | { error: true };
  try {
    emails = await sendReminderEmails();
  } catch (e) {
    console.error("rappels par e-mail impossibles", e instanceof Error ? e.message : e);
    emails = { error: true };
  }
  let kineEmails: Awaited<ReturnType<typeof sendKineReminderEmails>> | { error: true };
  try {
    kineEmails = await sendKineReminderEmails();
  } catch (e) {
    console.error("e-mails aux kinés impossibles", e instanceof Error ? e.message : e);
    kineEmails = { error: true };
  }
  // Une fois par patient en accès offert : jusqu'à quand, et la suite.
  let freeAccessEmails: Awaited<ReturnType<typeof sendFreeAccessReminders>> | { error: true };
  try {
    freeAccessEmails = await sendFreeAccessReminders();
  } catch (e) {
    console.error("[accès offert] envoi interrompu", e instanceof Error ? e.message : e);
    freeAccessEmails = { error: true };
  }

  return NextResponse.json({ targets: targets.length, ...result, emails, kineEmails, firstPaymentEmails, freeAccessEmails });
}
