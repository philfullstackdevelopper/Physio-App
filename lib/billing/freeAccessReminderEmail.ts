import "server-only";
import { getTranslations } from "next-intl/server";
import { getLocaleByAppId } from "@/lib/db/locale";
import { getPool } from "@/lib/db/pool";
import { emailSendingConfigured, sendPlainEmail } from "@/lib/email/send";
import { freeAccessReminderOpen, shouldRemindFreeAccess } from "./freeAccessReminder";
import { moneyLabel, parisDateLabel, platformOffersIn, pricingForCountry, withKinePrice } from "./patientPlans";

// Envoi du rappel d'accès offert (voir freeAccessReminder.ts), le soir, par
// /api/cron/rappels. Une seule fois par patient : noté dans
// internal.free_access_reminders (migration 0111) AVANT l'envoi, effacé si
// l'e-mail n'est pas parti. Aucun paiement, aucune carte, rien chez Stripe.

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

type Candidate = {
  out_patient_id: string;
  out_email: string;
  out_full_name: string | null;
  out_trial_ends_at: Date;
  out_country: string;
  out_review_price_cents: number | null;
};

export type FreeAccessReminderResult = { candidates: number; sent: number; failed: number };

export async function sendFreeAccessReminders(now: Date = new Date()): Promise<FreeAccessReminderResult> {
  const result: FreeAccessReminderResult = { candidates: 0, sent: 0, failed: 0 };
  // Avant la date, on n'interroge même pas la base.
  if (!emailSendingConfigured() || !freeAccessReminderOpen(now)) return result;
  const pool = getPool();
  const { rows } = await pool.query<Candidate>("select * from internal.free_access_reminder_candidates()");

  for (const c of rows) {
    if (!shouldRemindFreeAccess(c.out_trial_ends_at.toISOString(), now)) continue;
    result.candidates++;
    // Un patient en échec ne doit pas priver les suivants de leur e-mail.
    try {
      const claim = await pool.query<{ ok: boolean }>("select internal.claim_free_access_reminder($1) as ok", [c.out_patient_id]);
      if (!claim.rows[0]?.ok) continue;
      let ok = false;
      try {
        ok = await sendOne(c);
      } finally {
        if (!ok) await pool.query("select internal.release_free_access_reminder($1)", [c.out_patient_id]);
      }
      if (ok) result.sent++;
      else result.failed++;
    } catch (e) {
      result.failed++;
      console.error(`[accès offert] ${c.out_patient_id} : e-mail non envoyé`, e instanceof Error ? e.message : e);
    }
  }
  return result;
}

async function sendOne(c: Candidate): Promise<boolean> {
  const base = pricingForCountry(c.out_country);
  if (!base) {
    console.error(`[accès offert] ${c.out_patient_id} : pas de tarif pour le pays ${c.out_country}.`);
    return false;
  }
  const pricing = withKinePrice(base, c.out_review_price_cents);
  const locale = await getLocaleByAppId(c.out_patient_id);
  const t = await getTranslations({ locale, namespace: "dashboard.freeAccessReminder" });
  const tFormat = await getTranslations({ locale, namespace: "billing.format" });
  const money = (cents: number) => moneyLabel(cents, pricing.currency, locale, (amount) => tFormat("eur", { amount }));
  const monthly = platformOffersIn(pricing).map((o) => o.platformCents);
  const date = parisDateLabel(c.out_trial_ends_at.toISOString(), locale);
  const firstName = (c.out_full_name ?? "").trim().split(/\s+/)[0];

  return sendPlainEmail({
    to: c.out_email,
    subject: t("subject", { date }),
    text: t("body", {
      greeting: firstName ? t("helloName", { name: firstName }) : t("hello"),
      date,
      low: money(Math.min(...monthly)),
      high: money(Math.max(...monthly)),
      kineFee: pricing.kineFollowUp > 0 ? t("kineFee", { fee: money(pricing.kineFollowUp) }) : t("noKineFee"),
      url: `${ORIGIN}/patient`,
    }),
  });
}
