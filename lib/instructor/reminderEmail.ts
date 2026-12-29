import "server-only";
import { getTranslations } from "next-intl/server";
import { isAdminEmail } from "@/lib/admin";
import { listInstructorActivity } from "@/lib/db/activity";
import { getLocaleByAppId } from "@/lib/db/locale";
import { getPool } from "@/lib/db/pool";
import { emailSendingConfigured, sendPlainEmail } from "@/lib/email/send";
import { canInvitePatients } from "@/lib/launch";
import { kineReminderStopUrls } from "@/lib/patient/reminderStop";
import { MIN_GAP_DAYS, nextKineReminder, type KineReminderKind } from "./reminderDecision";

// E-mails automatiques aux kinés (Philippe, 2026-12-29) : ajouter un premier
// patient, lui donner un programme, faire le point. Envoyés en semaine par
// /api/cron/rappels ; règles dans reminderDecision.ts, migration 0110. Ils ne
// citent jamais un patient.

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

const PATH: Record<KineReminderKind, string> = {
  firstPatient: "/dashboard/patients/new",
  help: "/dashboard/patients/new",
  firstProgramme: "/dashboard/patients",
  checkIn: "/dashboard",
};

type State = { out_instructor_id: string; out_sent_kinds: string[]; out_last_sent_at: Date | null; out_stopped: boolean };

export type KineReminderResult = { candidates: number; sent: number; failed: number };

export async function sendKineReminderEmails(now: Date = new Date()): Promise<KineReminderResult> {
  const result: KineReminderResult = { candidates: 0, sent: 0, failed: 0 };
  // Interrupteur : rien ne part tant que KINE_REMINDER_EMAILS ne vaut pas "on"
  // sur Scalingo, même si la boîte mail est réglée.
  if (process.env.KINE_REMINDER_EMAILS !== "on" || !emailSendingConfigured()) return result;

  const pool = getPool();
  const { rows } = await pool.query<State>("select * from internal.kine_reminder_states()");
  const states = new Map(rows.map((s) => [s.out_instructor_id, s]));

  for (const k of await listInstructorActivity()) {
    const state = states.get(k.instructor_id);
    if (k.is_test || k.status !== "approved" || !k.email || isAdminEmail(k.email)) continue;
    if (state?.out_stopped || !canInvitePatients(k.email)) continue;
    const kind = nextKineReminder({
      createdAt: k.created_at,
      firstPatientAt: k.first_patient_at,
      lastProgrammeAt: k.last_programme_at,
      sentKinds: state?.out_sent_kinds ?? [],
      lastSentAt: state?.out_last_sent_at ?? null,
      now,
    });
    if (!kind) continue;
    result.candidates++;

    // Un kiné en échec ne doit pas priver les suivants de leur e-mail.
    try {
      const claimed = await pool.query<{ ok: boolean }>(
        "select internal.claim_kine_reminder_email($1, $2, $3) as ok",
        [k.instructor_id, kind, MIN_GAP_DAYS],
      );
      if (!claimed.rows[0]?.ok) continue;
      if (await sendOne(k.instructor_id, k.email, kind)) {
        result.sent++;
      } else {
        result.failed++;
        await pool.query("select internal.release_kine_reminder_email($1, $2)", [k.instructor_id, kind]);
      }
    } catch (e) {
      result.failed++;
      console.error("sendKineReminderEmails: e-mail non envoyé", e instanceof Error ? e.message : e);
    }
  }
  return result;
}

async function sendOne(id: string, email: string, kind: KineReminderKind): Promise<boolean> {
  const t = await getTranslations({ locale: await getLocaleByAppId(id), namespace: "dashboard.kineReminder" });
  const stop = kineReminderStopUrls(id);
  const body = t(`${kind}Body`, { url: `${ORIGIN}${PATH[kind]}` });
  return sendPlainEmail({
    to: email,
    subject: t(`${kind}Subject`),
    text: `${t("hello")}\n\n${body}\n\nPhilippe, EasyPhysio\nhttps://easyphysio.fr\n\n${t("footer", { stopUrl: stop.page })}`,
    unsubscribeUrl: stop.oneClick,
  });
}
