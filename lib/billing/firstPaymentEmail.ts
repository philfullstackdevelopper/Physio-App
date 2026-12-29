import "server-only";
import type Stripe from "stripe";
import { getTranslations } from "next-intl/server";
import { getLocaleByAppId } from "@/lib/db/locale";
import { emailSendingConfigured, sendPlainEmail } from "@/lib/email/send";
import { NOTICE_METADATA_KEY, shouldNotifyFirstPayment } from "./firstPaymentNotice";
import { eurosFR, formatMoney, isPlatformOfferKey, parisDateLabel, platformOffer } from "./patientPlans";
import { PLATFORM_SIGNATURE_ACCOUNT } from "./patientSubscription";
import { getStripe } from "./stripe";
import { hasValidSubscriptionSignature } from "./subscriptionSignature";

// E-mail « premier paiement dans deux jours » (Philippe, 2026-12-29), promis par
// la page de paiement (billing … trialLine). Envoyé le soir par
// /api/cron/rappels. Message de facturation, pas un conseil : il part aussi aux
// patients qui ont arrêté les rappels de séance. Stripe fait foi pour la date, le
// montant et l'adresse ; l'envoi est noté sur l'abonnement Stripe (metadata).

const ORIGIN = process.env.NEXT_PUBLIC_SITE_URL || "https://easyphysio.fr";

export type FirstPaymentEmailResult = { candidates: number; sent: number; failed: number };

export async function sendFirstPaymentEmails(now: Date = new Date()): Promise<FirstPaymentEmailResult> {
  const result: FirstPaymentEmailResult = { candidates: 0, sent: 0, failed: 0 };
  if (!emailSendingConfigured()) return result;
  const stripe = getStripe();

  for await (const sub of stripe.subscriptions.list({ status: "trialing", limit: 100, expand: ["data.customer"] })) {
    if (!shouldNotifyFirstPayment(sub, now)) continue;
    if (!hasValidSubscriptionSignature(sub.metadata, PLATFORM_SIGNATURE_ACCOUNT)) continue;
    result.candidates++;

    // Un patient en échec ne doit pas priver les suivants de leur e-mail.
    try {
      // Noté AVANT l'envoi : jamais deux e-mails pour le même essai.
      await stripe.subscriptions.update(sub.id, { metadata: { [NOTICE_METADATA_KEY]: String(sub.trial_end) } });
      let ok = false;
      try {
        ok = await sendOne(sub);
      } finally {
        // Pas parti : on efface la note, nouvel essai le lendemain.
        if (!ok) await stripe.subscriptions.update(sub.id, { metadata: { [NOTICE_METADATA_KEY]: "" } });
      }
      if (ok) result.sent++;
      else result.failed++;
    } catch (e) {
      result.failed++;
      console.error(`[premier paiement] ${sub.id} : e-mail non envoyé`, e instanceof Error ? e.message : e);
    }
  }
  return result;
}

async function sendOne(sub: Stripe.Subscription): Promise<boolean> {
  const customer = typeof sub.customer === "string" || sub.customer.deleted ? null : sub.customer;
  const price = sub.items.data[0]?.price;
  if (!customer?.email || !sub.trial_end || price?.unit_amount == null) {
    console.error(`[premier paiement] ${sub.id} : adresse ou montant introuvable chez Stripe.`);
    return false;
  }
  const locale = await getLocaleByAppId(sub.metadata.user_id);
  const t = await getTranslations({ locale, namespace: "dashboard.firstPaymentReminder" });
  const tFormat = await getTranslations({ locale, namespace: "billing.format" });
  const amount =
    price.currency === "eur"
      ? tFormat("eur", { amount: eurosFR(price.unit_amount, locale) })
      : formatMoney(price.unit_amount, price.currency as Parameters<typeof formatMoney>[1], locale);
  const date = parisDateLabel(new Date(sub.trial_end * 1000).toISOString(), locale);
  // Adaptive Pricing : hors zone euro, Stripe prélève l'équivalent dans la monnaie du patient.
  const paidIn = sub.presentment_details?.presentment_currency;
  const converted = !!paidIn && paidIn !== price.currency;
  const plan = sub.metadata.plan;
  const months = isPlatformOfferKey(plan) ? platformOffer(plan).commitmentMonths : 0;
  const firstName = (customer.name ?? "").trim().split(/\s+/)[0];

  return sendPlainEmail({
    to: customer.email,
    subject: t("subject", { date }),
    text: t("body", {
      greeting: firstName ? t("helloName", { name: firstName }) : t("hello"),
      date,
      amount,
      after: [converted ? t("converted") : null, months ? t("commitment", { months }) : t("noCommitment")].filter(Boolean).join(" "),
      url: `${ORIGIN}/patient/suivi`,
    }),
  });
}
