// Honoraires du kiné, prélevés AUTOMATIQUEMENT (modèle définitif, Philippe
// 2026-11-04 ; montants : lib/billing/patientPlans.ts). Le programme du mois
// compte comme « fait » la première fois dans le mois que le kiné travaille
// dessus : séance attribuée, séance ajustée, ou séance personnelle du patient
// enregistrée. Aucun bouton.
// (Dans le code et la base, ce mois facturé s'appelle encore « review ».)
//
// Ce qui se passe alors (une seule fois par patient et par mois) : le mois est
// enregistré avec son numéro de note d'honoraires, puis la carte du patient
// (copiée chez le kiné à la souscription) est prélevée de 6,00 € sur le compte
// Stripe du KINÉ, sans aucune part pour EasyPhysio (lib/billing/followUp.ts).
// Conditions : abonnement d'accès du patient actif et hors essai, kiné non
// suspendu, paiements du kiné actifs. Pendant l'essai, rien n'est prélevé.
//
// Ne bloque JAMAIS l'action du kiné : toute erreur est seulement journalisée.
import type { SupabaseClient } from "@supabase/supabase-js";
import { followUpForCharge, kineFeesAcceptance, kineFeesAcceptedCents, recordMonthlyReview } from "@/lib/db/admin";
import { chargeReview } from "./followUp";
import { feeNoteNumber, periodLabel, periodOf } from "./reviewModel";
import { reviewNeedsChargeRetry } from "./reviewPayment";
import {
  KINE_FOLLOW_UP_CENTS,
  eurosFR,
  formatMoney,
  kineFeesAccepted,
  kineFollowUpChargeable,
  pilotFreeAccessActive,
  chargeableKineCents,
  kinePriceCents,
  pricingForCountry,
  type CountryPricing,
  type SubscriptionRow,
} from "./patientPlans";
import { ensureKineCard } from "./patientSubscription";

/** Libellé du paiement chez Stripe (relevé du kiné, reçu du patient). */
export function reviewChargeDescription(
  period: string,
  feeNoteYear: number,
  feeNoteSeq: number,
  amountCents: number = KINE_FOLLOW_UP_CENTS,
  pricing: Pick<CountryPricing, "country" | "currency"> | null = null,
): string {
  const country = pricing?.country ?? "FR";
  // France : libellé d'origine, inchangé (« hors nomenclature » n'existe qu'en France).
  if (country === "FR") return `Programme mensuel hors nomenclature - ${periodLabel(period)} - note n° ${feeNoteNumber(feeNoteYear, feeNoteSeq)} (${eurosFR(amountCents)} €)`;
  // Hors France : BROUILLON à faire relire (docs/international-billing.md).
  return `Monthly exercise programme follow-up - ${periodLabel(period, "en")} - fee note no. ${feeNoteNumber(feeNoteYear, feeNoteSeq)} (${formatMoney(amountCents, pricing!.currency, "en")})`;
}

export async function recordMonthlyReviewIfDue(p: {
  supabase: SupabaseClient;
  instructorId: string;
  patientId: string;
  /** Ce que le kiné a fait, gardé dans le dossier (ex. « Séance ajustée : Genou, renforcement »). */
  note: string;
}): Promise<void> {
  // Phase pilote (Philippe, 2026-12-07) : gratuit pour les patients jusqu'au
  // 31 mars 2027 — aucune note d'honoraires, aucun prélèvement du kiné, même
  // pour un patient qui aurait un abonnement d'accès.
  if (pilotFreeAccessActive()) return;
  try {
    const period = periodOf(new Date());
    // Déjà un mois facturé ce mois-ci : rien à faire (cas le plus fréquent, une seule lecture).
    const { data: existing, error: existingError } = await p.supabase
      .from("monthly_reviews")
      .select("id, payment_status, stripe_payment_intent_id, fee_note_year, fee_note_seq, amount_cents")
      .eq("patient_id", p.patientId)
      .eq("period", period)
      .maybeSingle();
    // Lecture impossible : on ne sait pas si le mois est déjà facturé, on ne fait rien.
    if (existingError) {
      console.error("[autoReview] lecture du mois impossible", existingError);
      return;
    }
    // Exception (audit du 2026-11-10) : un mois enregistré mais resté « en
    // cours » SANS aucun paiement connu — plantage ou coupure réseau entre
    // l'enregistrement de la note et le prélèvement. On retente alors le
    // prélèvement de cette même note (même numéro) ; chargeReview relit
    // d'abord chez Stripe si le paiement existe déjà.
    const retry = !!existing && reviewNeedsChargeRetry(existing as { payment_status: string; stripe_payment_intent_id: string | null });
    if (existing && !retry) return;

    const [{ data: sub }, { data: connect }, { data: kine }, { data: patient }] = await Promise.all([
      p.supabase
        .from("subscriptions")
        .select("plan, status, current_period_end, cancel_at_period_end, stripe_subscription_id, stripe_account_id")
        .eq("user_id", p.patientId)
        .maybeSingle(),
      p.supabase.from("instructor_connect_accounts").select("status, stripe_connect_account_id").eq("instructor_id", p.instructorId).maybeSingle(),
      p.supabase.from("instructors").select("status, country, review_price_cents").eq("id", p.instructorId).maybeSingle(),
      p.supabase.from("patients").select("full_name, email").eq("id", p.patientId).maybeSingle(),
    ]);
    // Patient sans abonnement d'accès actif, ou encore en essai : rien à prélever.
    if (!kineFollowUpChargeable((sub as unknown as SubscriptionRow | null) ?? null)) return;
    if ((kine?.status as string | null) === "suspended") return;
    const accountId = connect?.status === "active" ? ((connect.stripe_connect_account_id as string | null) ?? null) : null;
    if (!accountId) return;
    // Monnaie et montant du pays du kiné (France : 6,00 € comme avant). Pays
    // fermé entre-temps : rien n'est prélevé.
    const pricing = pricingForCountry((kine?.country as string | null) ?? null);
    if (!pricing) return;
    // Accord écrit du patient (audit M4) : donné pour un AUTRE kiné (le
    // patient a changé de kiné) → ni copie de carte ni prélèvement tant qu'il
    // n'a pas redonné son accord. Le mois n'est pas enregistré non plus.
    if (!kineFeesAccepted(await kineFeesAcceptance(p.patientId, p.instructorId))) {
      console.warn(`[autoReview] patient ${p.patientId} : pas d'accord pour le kiné ${p.instructorId}, aucun prélèvement.`);
      return;
    }
    // Tarif libre du kiné (2026-11-19) : le moins élevé entre le montant
    // accepté par le patient et le tarif actuel. 0 = programme offert : ni
    // carte copiée, ni mois facturé, ni prélèvement.
    const currentCents = kinePriceCents((kine?.review_price_cents as number | null) ?? null, pricing);
    const chargeCents = chargeableKineCents(await kineFeesAcceptedCents(p.patientId, p.instructorId), currentCents);
    if (chargeCents === 0 && !retry) return;

    // Carte du patient chez le kiné : copiée à la souscription ; sinon (ou si
    // le kiné a changé de compte Stripe), on la copie maintenant.
    let followUp = await followUpForCharge(p.patientId);
    const cardReady = (f: typeof followUp) =>
      !!f && f.instructor_id === p.instructorId && f.status === "active" && !!f.stripe_customer_id && !!f.stripe_payment_method_id && f.connect_account_id === accountId;
    if (!cardReady(followUp)) {
      const copied = await ensureKineCard({
        patientId: p.patientId,
        instructorId: p.instructorId,
        connectAccountId: accountId,
        platformSubscriptionId: sub!.stripe_subscription_id as string,
        email: (patient?.email as string | null) ?? null,
        name: (patient?.full_name as string | null) ?? null,
        priceCents: chargeCents,
      });
      if (!copied) return;
      followUp = await followUpForCharge(p.patientId);
      if (!cardReady(followUp)) return;
    }

    let review: { review_id: string; fee_note_year: number; fee_note_seq: number };
    let amountCents = chargeCents;
    if (retry) {
      // La note existe déjà : même numéro, même montant.
      review = {
        review_id: existing!.id as string,
        fee_note_year: existing!.fee_note_year as number,
        fee_note_seq: existing!.fee_note_seq as number,
      };
      amountCents = existing!.amount_cents as number;
    } else {
      try {
        review = await recordMonthlyReview({
          patientId: p.patientId,
          instructorId: p.instructorId,
          period,
          feedback: p.note.slice(0, 2000) || "Programme mis à jour",
          amountCents: chargeCents,
        });
      } catch (e) {
        // 23505 = un autre onglet vient d'enregistrer le mois : rien à faire.
        if ((e as { code?: string }).code !== "23505") console.error("[autoReview] mois non enregistré", e);
        return;
      }
    }

    // Même clé anti-doublon Stripe qu'au premier essai (review-charge-<id>) :
    // un nouvel essai ne prélève jamais deux fois le même mois.
    await chargeReview({
      reviewId: review.review_id,
      amountCents,
      currency: pricing.currency,
      accountId,
      customerId: followUp!.stripe_customer_id!,
      paymentMethodId: followUp!.stripe_payment_method_id!,
      description: reviewChargeDescription(period, review.fee_note_year, review.fee_note_seq, amountCents, pricing),
      receiptEmail: (patient?.email as string | null) ?? null,
      recheck: retry,
    });
    // Refus ou validation demandée par la banque : le patient voit un bouton
    // « Payer » sur son appli (app/patient/suivi, ReviewPaymentNotice).
  } catch (e) {
    console.error("[autoReview] prélèvement automatique impossible", e);
  }
}
