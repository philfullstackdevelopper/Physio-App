"use server";

import { redirect } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import { getStripe } from "@/lib/billing/stripe";
import { requestOrigin } from "@/lib/requestOrigin";
import {
  billingTermsVersion,
  trialDaysFor,
  cancellationMode,
  trialGranted,
  commitmentEnd,
  commitmentEndOfSubscription,
  isPlatformOfferKey,
  isPlatformSubscription,
  moneyLabel,
  platformInvoiceFooter,
  platformOfferIn,
  soldOfferIn,
  pricingForCountry,
  type PlatformOfferKey,
  withKinePrice,
  subscriptionGivesAccess,
  type SubscriptionRow,
} from "@/lib/billing/patientPlans";
import { signedSubscriptionMetadata } from "@/lib/billing/subscriptionSignature";
import {
  PLATFORM_SIGNATURE_ACCOUNT,
  cardChangeMetadata,
  findPlatformCustomerId,
  openPlatformSubscriptions,
  patientPortalConfigurationId,
  refreshPatientSubscription,
} from "@/lib/billing/patientSubscription";
import { followUpForCharge, recordBillingAcceptance, trialAlreadyUsed } from "@/lib/db/admin";
import { createReviewPaymentCheckout, openReviewCheckoutUrl, syncSettledReviewPayment } from "@/lib/billing/followUp";
import { reviewPayableByPatient } from "@/lib/billing/reviewPayment";
import { reviewChargeDescription } from "@/lib/billing/autoReview";
import { periodLabel } from "@/lib/billing/reviewModel";

// Modèle définitif (Philippe, 2026-11-04 ; lib/billing/patientPlans.ts) : le
// patient choisit une offre d'accès à la plateforme (sans engagement, 3 mois
// ou 6 mois), payée chaque mois à EasyPhysio, sur le compte d'EasyPhysio
// (essai gratuit la première fois : trialDaysFor, lib/billing/patientPlans.ts). Sa carte y est enregistrée, puis copiée
// chez son kiné, qui prélève lui-même ses 6 € les mois où il met à jour le
// programme (lib/billing/autoReview.ts). L'engagement ne porte que sur
// l'accès : une résiliation pendant l'engagement prend effet à sa fin.

const fail = (msg: string): never => redirect(`/patient/suivi?error=${encodeURIComponent(msg)}`);
/** Sortie du bloc « paiement » de startPlan quand un abonnement en cours existe déjà chez Stripe. */
class AlreadySubscribed extends Error {}
// Messages d'erreur dans la langue du patient (cookie de langue).
const tr = () => getTranslations("billing.suiviActions");

/** Le patient connecté, l'état des paiements de son kiné et son abonnement actuel. */
async function context() {
  const supabase = await createClient();
  const user = await requireUser(supabase);
  const { data: patient } = await supabase.from("patients").select("id, instructor_id, full_name, trial_ends_at").eq("id", user.id).maybeSingle();
  if (!patient) fail((await tr())("patientNotFound"));
  const instructorId = patient!.instructor_id as string;
  const [{ data: kine }, { data: connect }, { data: sub, error: subError }] = await Promise.all([
    supabase.from("instructors").select("status, full_name, country, review_price_cents").eq("id", instructorId).maybeSingle(),
    supabase.from("instructor_connect_accounts").select("stripe_connect_account_id, status").eq("instructor_id", instructorId).maybeSingle(),
    supabase
      .from("subscriptions")
      .select("plan, status, current_period_end, cancel_at_period_end, stripe_subscription_id, stripe_customer_id, stripe_account_id")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);
  // Lecture de l'abonnement impossible (panne passagère) : on s'arrête. Sans
  // cela, « pas d'abonnement lu » serait pris pour « jamais abonné » et
  // ouvrirait un deuxième abonnement ou un nouvel essai (audit du 2026-11-10).
  if (subError) {
    console.error("[patient/suivi] lecture de l'abonnement impossible :", subError);
    fail((await tr())("paymentUnavailable"));
  }
  const accountId = connect?.status === "active" ? ((connect.stripe_connect_account_id as string | null) ?? null) : null;
  return { user, patient: patient!, kine, accountId, sub };
}

export async function startPlan(formData: FormData) {
  const t = await tr();
  if (formData.get("consent") !== "on") fail(t("consentRequired"));
  // L'accès est vendu par EasyPhysio : pas besoin que le kiné ait activé
  // Stripe. Sa part (6 €) démarre quand ses paiements sont actifs.
  const { user, patient, kine, sub } = await context();
  if (((kine?.status as string | null) ?? "approved") !== "approved") fail(t("kineUnavailable"));

  // Un seul abonnement à la fois (audit du 2026-11-08) : un abonnement en
  // essai ou actif — même résilié pour la fin de période — n'en ouvre pas un
  // deuxième (le patient annule plutôt sa résiliation).
  if (subscriptionGivesAccess((sub as unknown as SubscriptionRow | null) ?? null)) fail(t("alreadySubscribed"));

  // Monnaie et montants du pays du KINÉ (lib/billing/patientPlans.ts,
  // COUNTRY / CURRENCY_PRICES) : France = exactement les montants d'avant.
  // Tarif libre du kiné (2026-11-19) : son prix à la place du tarif par défaut.
  const countryPricing = pricingForCountry((kine?.country as string | null) ?? null);
  if (!countryPricing) fail(t("kineUnavailable"));
  const pricing = withKinePrice(countryPricing!, (kine?.review_price_cents as number | null) ?? null);
  const offer = soldOfferIn(pricing!);
  // Les deux montants affichés au patient doivent être ceux qu'il accepte : un
  // prix changé entre l'affichage et le clic (ou une ancienne page à trois
  // offres restée ouverte) est refusé, et la page se recharge à jour.
  if (Number(formData.get("platform_cents")) !== offer.platformCents || formData.get("kine_cents") !== String(pricing!.kineFollowUp)) fail(t("priceChanged"));
  const stripe = getStripe();
  // Langue de la page de paiement Stripe = celle du patient.
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  let url: string | null = null;
  let alreadyLive = false;
  try {
    const onPlatform = isPlatformSubscription((sub as unknown as SubscriptionRow | null) ?? null);
    // Même client Stripe chez EasyPhysio si possible : celui de l'abonnement
    // connu, sinon la fiche déjà créée pour ce patient (retrouvée par son
    // e-mail) — une seule fiche client par patient, pour voir tous ses
    // abonnements d'un coup.
    let customerId: string | null =
      (onPlatform ? ((sub?.stripe_customer_id as string | null) ?? null) : null) ?? (await findPlatformCustomerId(user.id, user.email ?? null));
    // Un seul abonnement par patient (audit du 2026-11-10, M5) : on regarde
    // chez Stripe, pas seulement dans notre base (qui peut être en retard —
    // deux onglets, webhook pas encore arrivé).
    //  - un abonnement actif ou en essai existe déjà : on le recopie et on
    //    n'en ouvre pas un deuxième ;
    //  - sinon, tout abonnement en échec de paiement est arrêté AVANT d'en
    //    créer un nouveau. Si l'arrêt échoue, on s'arrête là (erreur) : pas
    //    de nouvel abonnement tant que l'ancien peut encore prélever.
    //    Si Stripe annonce sa fin APRÈS la création du nouveau, la base
    //    l'ignore (migration 0086).
    if (customerId) {
      const open = await openPlatformSubscriptions(customerId, user.id);
      const live = open.find((s) => s.status === "active" || s.status === "trialing");
      if (live) {
        await refreshPatientSubscription(live.id, null);
        alreadyLive = true;
      } else {
        for (const s of open) await stripe.subscriptions.cancel(s.id);
      }
    }
    if (alreadyLive) throw new AlreadySubscribed();
    // Mention « TVA non applicable » sur chaque facture d'accès (micro-entreprise).
    const footer = platformInvoiceFooter(pricing!.country);
    if (customerId) {
      await stripe.customers.update(customerId, { invoice_settings: { footer } });
    } else {
      const c = await stripe.customers.create({
        email: user.email ?? undefined,
        name: (patient.full_name as string | null) ?? undefined,
        metadata: { patient_id: user.id },
        invoice_settings: { footer },
      });
      customerId = c.id;
    }
    // Essai gratuit seulement à la toute première souscription : pas
    // d'abonnement connu ET cet e-mail n'a jamais eu d'essai — même après une
    // suppression puis recréation du compte (empreinte de l'e-mail gardée côté
    // serveur, migration 0089). Si cette vérification échoue, on s'arrête
    // (erreur) plutôt que d'offrir un essai à tort.
    // L'engagement court à partir du premier mois payé. commit_until n'est
    // qu'une estimation : la résiliation et « Mon suivi » recalculent la fin
    // d'engagement sur l'abonnement réel (commitmentEndOfSubscription).
    const firstTime = trialGranted({
      hasSubscriptionRow: !!sub,
      trialAlreadyUsed: await trialAlreadyUsed(user.id, user.email ?? null),
    });
    // Calculé une seule fois : l'accord enregistré, l'engagement et Stripe
    // portent la même durée, même à minuit le 31 mars 2027.
    const freeDays = firstTime ? trialDaysFor(patient.trial_ends_at as string | null) : 0;
    // Preuve de l'accord écrit du patient (audit M4) : la case cochée, l'offre,
    // les deux montants, l'essai, la langue et la version des CGU, avec la
    // date ; le kiné nommé est lu sur la fiche du patient par la base. Sans
    // cet enregistrement, pas de paiement.
    await recordBillingAcceptance({
      patientId: user.id,
      offerKey: offer.key,
      platformCents: offer.platformCents,
      kineCents: pricing!.kineFollowUp,
      trialDays: freeDays,
      locale,
      // Hors euro, la monnaie est notée avec la version (« 2026-11-08/CHF ») :
      // pas de colonne monnaie dans l'accord enregistré (migration 0089).
      termsVersion: pricing!.currency === "eur" ? billingTermsVersion() : `${billingTermsVersion()}/${pricing!.currency.toUpperCase()}`,
    });
    const paidStart = new Date(Date.now() + freeDays * 86_400_000);
    const commitUntil = commitmentEnd(offer, paidStart);
    const base = await requestOrigin();
    const metadata = {
      ...signedSubscriptionMetadata(user.id, offer.key, PLATFORM_SIGNATURE_ACCOUNT),
      ...(commitUntil ? { commit_until: commitUntil } : {}),
    };
    const kineName = (kine?.full_name as string | null) ?? t("kineFallback");
    const tFormat = await getTranslations("billing.format");
    // Le nom et la description du produit restent en français : ils figurent
    // sur la facture d'EasyPhysio.
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      payment_method_collection: "always",
      // Carte seulement (audit du 2026-11-08) : la carte est ensuite copiée
      // chez le kiné pour ses 6 € ; un mandat SEPA ou un moyen Link ne peut
      // pas l'être.
      payment_method_types: ["card"],
      // Adaptive Pricing (Philippe, 2026-11-19) : prix en euros, mais le patient
      // voit et paie le montant dans SA monnaie (conversion par Stripe) ;
      // EasyPhysio reçoit des euros. Sans effet pour une carte en euros.
      adaptive_pricing: { enabled: true },
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: pricing!.currency,
            unit_amount: offer.platformCents,
            recurring: { interval: "month" },
            product_data: {
              name: "Accès à la plateforme EasyPhysio, au mois, sans engagement",
              description: "Application, vidéos, messagerie et hébergement sécurisé de vos données de santé.",
            },
          },
        },
      ],
      subscription_data: {
        metadata,
        ...(freeDays > 0 ? { trial_period_days: freeDays } : {}),
      },
      // Programme offert par le kiné (0) : aucune mention de ses honoraires.
      ...(pricing!.kineFollowUp > 0
        ? {
            custom_text: {
              submit: {
                message: t("checkoutNote", {
                  kineName,
                  amount: moneyLabel(pricing!.kineFollowUp, pricing!.currency, locale, (amount) => tFormat("eur", { amount })),
                }),
              },
            },
          }
        : {}),
      metadata,
      locale,
      // Page de paiement valable 30 min (minimum Stripe ; audit du 2026-11-13,
      // M-E) : une page oubliée ouverte ne peut pas être payée des heures plus
      // tard, par exemple après la suppression du compte.
      expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
      success_url: `${base}/patient/suivi/retour?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/patient/suivi?checkout=annule`,
    });
    url = session.url;
  } catch (e) {
    if (!(e instanceof AlreadySubscribed)) console.error("startPlan:", e);
  }
  if (alreadyLive) fail(t("alreadySubscribed"));
  if (!url) fail(t("paymentUnavailable"));
  redirect(url!);
}

/** Le compte Stripe où vit l'abonnement : celui du kiné pour une formule de l'ancien modèle, sinon EasyPhysio. */
function accountOf(sub: { stripe_account_id?: unknown } | null): string | null {
  return (sub?.stripe_account_id as string | null | undefined) ?? null;
}

/**
 * Résilier. Sans engagement (ou engagement terminé) : fin du mois en cours,
 * plus aucun prélèvement ensuite. Pendant un engagement : la résiliation prend
 * effet à la fin de l'engagement (les mois restants de l'accès sont dus ; les
 * honoraires du kiné, eux, ne sont jamais dus sans mise à jour du programme).
 */
export async function cancelPlan() {
  const t = await tr();
  const { sub } = await context();
  const id = sub?.stripe_subscription_id as string | undefined;
  if (!id) fail(t("noSubscription"));
  const account = accountOf(sub);
  const stripe = getStripe();
  try {
    const opts = account ? { stripeAccount: account } : undefined;
    const live = await stripe.subscriptions.retrieve(id!, undefined, opts);
    // Fin d'engagement calculée sur l'abonnement réel (fin de l'essai ou début).
    const commitUntil = !account
      ? commitmentEndOfSubscription({
          plan: live.metadata?.plan,
          trial_end: live.trial_end,
          start_date: live.start_date,
          commit_until: live.metadata?.commit_until,
        })
      : null;
    // proration_behavior "none" : jamais de remboursement ni de facture au
    // prorata — les mois engagés restent dus, le mois en cours va à son terme.
    // Résilier PENDANT l'essai gratuit (audit du 2026-11-10, M2) : fin à la
    // fin de l'essai, aucun prélèvement, même pour une offre 3 ou 6 mois —
    // avant, la fin était fixée à « fin d'essai + engagement » et le patient
    // était prélevé chaque mois. Règle : cancellationMode (patientPlans.ts).
    // NON traité ici, à décider avec un juriste : le droit de rétractation de
    // 14 jours promis par les CGU, et la sortie d'engagement par suppression
    // du compte ou carte refusée.
    const mode = cancellationMode({ status: live.status, commitUntil });
    if (mode.kind === "at") {
      await stripe.subscriptions.update(id!, {
        cancel_at: Math.floor(new Date(mode.at).getTime() / 1000),
        proration_behavior: "none",
      });
    } else {
      await stripe.subscriptions.update(id!, { cancel_at_period_end: true, proration_behavior: "none" }, opts);
    }
    await refreshPatientSubscription(id!, account);
  } catch (e) {
    console.error("cancelPlan:", e);
    fail(t("cancelFailed"));
  }
  redirect("/patient/suivi?arret=1");
}

/** Annuler la résiliation : l'abonnement d'accès continue. */
export async function resumePlan() {
  const t = await tr();
  const { sub } = await context();
  const id = sub?.stripe_subscription_id as string | undefined;
  if (!id || accountOf(sub)) fail(t("nothingToResume"));
  try {
    await getStripe().subscriptions.update(id!, { cancel_at_period_end: false, cancel_at: "", proration_behavior: "none" });
    await refreshPatientSubscription(id!, null);
  } catch (e) {
    console.error("resumePlan:", e);
    fail(t("resumeFailed"));
  }
  redirect("/patient/suivi?reprise=1");
}

/** Abonnement d'accès en cours sur le compte d'EasyPhysio (carte, factures), ou fin avec un message. */
async function platformSubOrFail(t: Awaited<ReturnType<typeof tr>>) {
  const ctx = await context();
  const sub = ctx.sub;
  if (!sub?.stripe_subscription_id || !sub.stripe_customer_id || accountOf(sub) || !isPlatformSubscription(sub as unknown as SubscriptionRow)) {
    fail(t("noSubscription"));
  }
  return { ...ctx, subscriptionId: sub!.stripe_subscription_id as string, customerId: sub!.stripe_customer_id as string };
}

/**
 * Changer de carte (audit du 2026-11-08) : page Stripe d'enregistrement de
 * carte (carte seulement, aucun prélèvement). Au retour, elle devient la carte
 * de l'abonnement d'accès, et la copie chez le kiné est refaite
 * (lib/billing/patientSubscription.ts finalizePatientCardChange).
 */
export async function changeCard() {
  const t = await tr();
  const { user, subscriptionId, customerId } = await platformSubOrFail(t);
  let url: string | null = null;
  try {
    const base = await requestOrigin();
    const session = await getStripe().checkout.sessions.create({
      mode: "setup",
      customer: customerId,
      payment_method_types: ["card"],
      metadata: cardChangeMetadata(user.id, subscriptionId),
      locale: (await getLocale()) === "fr" ? "fr" : "en",
      success_url: `${base}/patient/suivi/carte?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${base}/patient/suivi`,
    });
    url = session.url;
  } catch (e) {
    console.error("changeCard:", e);
  }
  if (!url) fail(t("paymentUnavailable"));
  redirect(url!);
}

/** Mes factures EasyPhysio : portail client Stripe, en lecture (factures seulement). */
export async function openInvoices() {
  const t = await tr();
  const { customerId } = await platformSubOrFail(t);
  let url: string | null = null;
  try {
    const base = await requestOrigin();
    const session = await getStripe().billingPortal.sessions.create({
      customer: customerId,
      configuration: await patientPortalConfigurationId(),
      locale: (await getLocale()) === "fr" ? "fr" : "en",
      return_url: `${base}/patient/suivi`,
    });
    url = session.url;
  } catch (e) {
    console.error("openInvoices:", e);
  }
  if (!url) fail(t("paymentUnavailable"));
  redirect(url!);
}

/**
 * Régler soi-même les honoraires d'un mois que la banque a refusés ou dont
 * elle demande la validation (3-D Secure). Page de paiement Stripe sur le
 * compte du KINÉ (ses honoraires, 0 % pour EasyPhysio), pour ce mois précis :
 * même note d'honoraires, même montant. Le webhook marque le mois payé.
 */
export async function payReview(formData: FormData) {
  const t = await tr();
  const reviewId = String(formData.get("review_id") ?? "");
  const supabase = await createClient();
  const user = await requireUser(supabase);
  // Lecture par la session du patient : la règle d'accès ne lui rend que SES mois.
  const { data: review } = reviewId
    ? await supabase
        .from("monthly_reviews")
        .select("id, patient_id, instructor_id, period, amount_cents, payment_status, stripe_payment_intent_id, fee_note_year, fee_note_seq")
        .eq("id", reviewId)
        .eq("patient_id", user.id)
        .maybeSingle()
    : { data: null };
  if (!review || !reviewPayableByPatient(review.payment_status as string)) fail(t("reviewNotPayable"));

  const [{ data: connect }, followUp, { data: reviewKine }] = await Promise.all([
    supabase
      .from("instructor_connect_accounts")
      .select("stripe_connect_account_id, status")
      .eq("instructor_id", review!.instructor_id as string)
      .maybeSingle(),
    followUpForCharge(user.id),
    supabase.from("instructors").select("country").eq("id", review!.instructor_id as string).maybeSingle(),
  ]);
  // Monnaie du pays du kiné qui a émis la note (France : euro, comme avant).
  const reviewPricing = pricingForCountry((reviewKine?.country as string | null) ?? null);
  if (!reviewPricing) fail(t("reviewKineUnavailable"));
  const accountId = connect?.status === "active" ? ((connect.stripe_connect_account_id as string | null) ?? null) : null;
  if (!accountId) fail(t("reviewKineUnavailable"));

  let url: string | null = null;
  let settled: "paid" | "pending" | null = null;
  try {
    const base = await requestOrigin();
    const locale = (await getLocale()) === "fr" ? "fr" : "en";
    const period = review!.period as string;
    const reviewId = review!.id as string;
    const amountCents = review!.amount_cents as number;
    // Client du patient chez le kiné (carte copiée), s'il vit bien sur ce compte.
    const customerId =
      followUp && followUp.instructor_id === review!.instructor_id && followUp.connect_account_id === accountId
        ? followUp.stripe_customer_id
        : null;
    // Jamais deux paiements pour le même mois (audit du 2026-11-10, M3) —
    // même si le webhook Connect n'est pas arrivé :
    //  1. on relit chez Stripe le paiement enregistré et ceux déjà faits pour
    //     ce mois ; s'il y en a un réussi (ou en cours), le mois est marqué
    //     payé et on n'ouvre PAS de nouvelle page de paiement. Si Stripe ne
    //     répond pas, on s'arrête (erreur) plutôt que de risquer un doublon ;
    //  2. une page de paiement déjà ouverte pour ce mois (autre onglet) est
    //     réutilisée au lieu d'en créer une deuxième.
    settled = await syncSettledReviewPayment({
      reviewId,
      accountId: accountId!,
      customerId,
      storedIntentId: (review!.stripe_payment_intent_id as string | null) ?? null,
    });
    if (!settled) url = await openReviewCheckoutUrl({ reviewId, amountCents, accountId: accountId!, customerId });
    if (!settled && !url) {
      url = await createReviewPaymentCheckout({
        reviewId,
        amountCents,
        currency: reviewPricing!.currency,
        accountId: accountId!,
        customerId,
        productName: t("reviewProductName", { period: periodLabel(period, locale) }),
        description: reviewChargeDescription(period, review!.fee_note_year as number, review!.fee_note_seq as number, amountCents, reviewPricing),
        receiptEmail: user.email ?? null,
        locale,
        // Au retour, le paiement est vérifié côté serveur (app/patient/suivi/paiement)
        // avant d'afficher « payé » : on ne dépend pas du seul webhook.
        successUrl: `${base}/patient/suivi/paiement?review=${reviewId}&session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${base}/patient/suivi`,
      });
    }
  } catch (e) {
    console.error("payReview:", e);
  }
  if (settled === "paid") redirect("/patient/suivi?paye=1");
  if (settled === "pending") fail(t("reviewNotPayable"));
  if (!url) fail(t("paymentUnavailable"));
  redirect(url!);
}

/**
 * Tarif libre (2026-11-19) : le kiné a AUGMENTÉ son tarif depuis l'accord du
 * patient. Tant que le patient n'accepte pas, on lui prélève l'ancien montant
 * (chargeableKineCents). Ici il accepte le nouveau : un nouvel accord écrit est
 * enregistré (mêmes champs qu'à la souscription), daté, avec le nouveau montant.
 */
export async function acceptKinePrice(formData: FormData) {
  const t = await tr();
  if (formData.get("consent") !== "on") fail(t("consentRequired"));
  const { user, kine, sub } = await context();
  const countryPricing = pricingForCountry((kine?.country as string | null) ?? null);
  const plan = (sub?.plan as string | null) ?? null;
  if (!countryPricing || !isPlatformOfferKey(plan)) fail(t("noSubscription"));
  const pricing = withKinePrice(countryPricing!, (kine?.review_price_cents as number | null) ?? null);
  // Le montant affiché au patient est revérifié ici : un tarif changé entre
  // l'affichage et le clic n'est pas accepté à sa place.
  if (Number(formData.get("kine_cents")) !== pricing.kineFollowUp) fail(t("priceChanged"));
  const locale = (await getLocale()) === "fr" ? "fr" : "en";
  await recordBillingAcceptance({
    patientId: user.id,
    offerKey: plan!,
    platformCents: platformOfferIn(plan as PlatformOfferKey, pricing).platformCents,
    kineCents: pricing.kineFollowUp,
    trialDays: 0,
    locale,
    termsVersion: pricing.currency === "eur" ? billingTermsVersion() : `${billingTermsVersion()}/${pricing.currency.toUpperCase()}`,
  });
  redirect("/patient/suivi?tarif=1");
}
