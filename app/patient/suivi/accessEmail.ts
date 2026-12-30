"use server";

import { getLocale, getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { loadPatientGate } from "@/lib/patient/patientGate";
import { trialDaysFor, trialGranted } from "@/lib/billing/patientPlans";
import { trialAlreadyUsed } from "@/lib/db/admin";
import { sendPlainEmail } from "@/lib/email/send";
import { createRateLimiter } from "@/lib/rateLimit";

// Appli mobile : les offres ne s'affichent pas dans l'appli (règles d'Apple et
// de Google), leur lien part par e-mail à la personne connectée, et à elle
// seule. Comme les autres e-mails : ni nom du kiné, ni rien sur la santé.
const limiter = createRateLimiter({ limit: 3, windowMs: 60 * 60_000 });
const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

export async function sendAccessEmail(): Promise<{ ok: boolean; limited?: boolean }> {
  const gate = await loadPatientGate();
  if (gate.readFailed || !gate.healthConsent || !gate.mustSubscribe || !gate.programmeReady) return { ok: false };
  if (!limiter.allow(gate.user.id)) return { ok: false, limited: true };

  const supabase = await createClient();
  const [{ data: patient }, { data: sub, error }, used] = await Promise.all([
    supabase.from("patients").select("trial_ends_at").eq("id", gate.user.id).maybeSingle(),
    supabase.from("subscriptions").select("plan").eq("user_id", gate.user.id).maybeSingle(),
    // Dans le doute, on ne promet pas d'essai gratuit.
    trialAlreadyUsed(gate.user.id, gate.user.email).catch(() => true),
  ]);
  const free = !error && trialGranted({ hasSubscriptionRow: !!sub, trialAlreadyUsed: used });
  const t = await getTranslations({ locale: await getLocale(), namespace: "billing.appAccess" });
  const name = (gate.patientName ?? "").trim().split(/\s+/)[0] ?? "";
  const ok = await sendPlainEmail({
    to: gate.user.email,
    subject: t("mailSubject"),
    text: t("mailBody", {
      name: name ? ` ${name}` : "",
      url: `${ORIGIN}/activer`,
      trial: free ? `${t("mailTrial", { days: trialDaysFor((patient?.trial_ends_at as string | null) ?? null) })}\n\n` : "",
    }),
  });
  return { ok };
}
