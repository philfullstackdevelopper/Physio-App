import "server-only";
import { getTranslations } from "next-intl/server";
import { patientFreeAccessUntil, patientMustSubscribe, type SubscriptionRow } from "@/lib/billing/patientPlans";
import { getLocaleByAppId } from "@/lib/db/locale";
import { getPool } from "@/lib/db/pool";
import { emailSendingConfigured, sendPlainEmail } from "@/lib/email/send";
import type { AdherenceAssignment } from "@/lib/exercise/adherence";
import { MAX_REMINDER_EMAILS_PER_WEEK, shouldRemindByEmail, weekKey } from "./reminderDecision";
import { reminderStopUrls } from "./reminderStop";

// E-mail de rappel de séance (Philippe, 2026-12-28), envoyé le soir par
// /api/cron/rappels. Il ne dit rien de la santé du patient : ni exercice, ni
// pathologie, ni nom du kiné. Il part seulement s'il reste une séance à faire
// cette semaine, au plus deux fois par semaine, et jamais aux patients qui
// reçoivent déjà la notification du téléphone. Migration 0108.

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

type Candidate = {
  out_patient_id: string;
  out_email: string;
  out_full_name: string | null;
  out_trial_ends_at: Date | string | null;
  out_subscription: SubscriptionRow | null;
  out_assignments: AdherenceAssignment[] | null;
  out_completed: string[] | null;
};

export type ReminderEmailResult = { candidates: number; sent: number; failed: number };

export async function sendReminderEmails(now: Date = new Date()): Promise<ReminderEmailResult> {
  const result: ReminderEmailResult = { candidates: 0, sent: 0, failed: 0 };
  // Interrupteur : rien ne part aux patients tant que PATIENT_REMINDER_EMAILS
  // ne vaut pas "on" sur Scalingo, même si la boîte mail (SMTP_URL) est réglée.
  if (process.env.PATIENT_REMINDER_EMAILS !== "on" || !emailSendingConfigured()) return result;

  const pool = getPool();
  const { rows } = await pool.query<Candidate>("select * from internal.reminder_email_candidates()");

  for (const c of rows) {
    const trialEndsAt = c.out_trial_ends_at ? new Date(c.out_trial_ends_at).toISOString() : null;
    const locked = patientMustSubscribe({
      kineSuspended: false,
      freeAccessUntil: patientFreeAccessUntil(trialEndsAt),
      subscription: c.out_subscription,
      now,
    });
    if (locked) continue;
    if (!shouldRemindByEmail({ assignments: c.out_assignments ?? [], completedAt: c.out_completed ?? [], now })) continue;
    result.candidates++;

    // Un patient en échec ne doit pas priver les suivants de leur rappel.
    try {
      const claimed = await pool.query<{ ok: boolean }>(
        "select internal.claim_patient_reminder_email($1, $2::date, $3) as ok",
        [c.out_patient_id, weekKey(now), MAX_REMINDER_EMAILS_PER_WEEK],
      );
      if (!claimed.rows[0]?.ok) continue;
      if (await sendOne(c)) {
        result.sent++;
      } else {
        result.failed++;
        await pool.query("select internal.release_patient_reminder_email($1)", [c.out_patient_id]);
      }
    } catch (e) {
      result.failed++;
      console.error("sendReminderEmails: rappel non envoyé", e instanceof Error ? e.message : e);
    }
  }
  return result;
}

async function sendOne(c: Candidate): Promise<boolean> {
  const t = await getTranslations({
    locale: await getLocaleByAppId(c.out_patient_id),
    namespace: "dashboard.sessionReminder",
  });
  const firstName = (c.out_full_name ?? "").trim().split(/\s+/)[0];
  const stop = reminderStopUrls(c.out_patient_id);
  return sendPlainEmail({
    to: c.out_email,
    subject: t("subject"),
    text: t("body", {
      greeting: firstName ? t("helloName", { name: firstName }) : t("hello"),
      url: `${ORIGIN}/patient`,
      stopUrl: stop.page,
    }),
    unsubscribeUrl: stop.oneClick,
  });
}
