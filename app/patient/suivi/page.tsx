import { periodLabel } from "@/lib/billing/reviewModel";
import { getTranslations } from "next-intl/server";
import { FRANCE_PRICING, chargeableKineCents, kinePriceRaisePending, moneyLabel, pricingForCountry, withKinePrice } from "@/lib/billing/patientPlans";
import { kineFeesAcceptedCents } from "@/lib/db/admin";
import PriceRaiseNotice from "./PriceRaiseNotice";
import { getLocale } from "next-intl/server";
import type { Locale } from "@/i18n/locales";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/supabase/require-user";
import {
  commitmentEndOfSubscription,
  isLegacySubscription,
  isPlatformSubscription,
  patientMustSubscribe,
  ownFreeAccessActive,
  trialDaysFor,
  subscriptionNeedsRefresh,
  type SubscriptionRow,
} from "@/lib/billing/patientPlans";
import { getStripe } from "@/lib/billing/stripe";
import { refreshPatientSubscription } from "@/lib/billing/patientSubscription";
import { loadUnpaidReviews } from "@/lib/billing/feeNotes";
import SuiviView from "./SuiviView";
import AppAccessNotice from "./AppAccessNotice";
import ReviewPaymentNotice from "./ReviewPaymentNotice";
import { cookies, headers } from "next/headers";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { phoneFromUserAgent, storeLinks } from "@/lib/app/storeLinks";

// « Mon suivi » côté patient : choisir, voir ou résilier sa formule
// (modèle définitif du 2026-11-04 : accès 6,99 / 3,99 / 2,99 € selon l'engagement
// + 6 € du kiné, montants dans lib/billing/patientPlans.ts). C'est aussi l'écran où
// app/patient/layout.tsx envoie un patient qui n'a pas encore accès.
export default async function SuiviPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; ok?: string; attente?: string; arret?: string; reprise?: string; carte?: string; paye?: string; tarif?: string }>;
}) {
  const sp = await searchParams;
  const supabase = await createClient();
  const user = await requireUser(supabase);

  const { data: patient } = await supabase.from("patients").select("instructor_id, trial_ends_at").eq("id", user.id).maybeSingle();
  const instructorId = (patient?.instructor_id as string | null) ?? null;
  const loadSub = () =>
    supabase
      .from("subscriptions")
      .select("plan, status, current_period_end, cancel_at_period_end, stripe_subscription_id, stripe_account_id")
      .eq("user_id", user.id)
      .maybeSingle();
  // (Philippe, 2026-11-06 : audit, on allège) « Votre programme est prêt » ne
  // s'affiche que si le kiné a déjà attribué une séance (une ligne dans
  // patient_recommended_workouts, lisible par le patient pour lui-même).
  const [{ data: kine }, subRes, { count: assignedCount }] = await Promise.all([
    instructorId
      ? supabase.from("instructors").select("full_name, status, country, review_price_cents").eq("id", instructorId).maybeSingle()
      : Promise.resolve({ data: null }),
    loadSub(),
    supabase.from("patient_recommended_workouts").select("workout_id", { count: "exact", head: true }).eq("patient_id", user.id),
  ]);
  let sub = subRes.data;
  // Période payée dépassée sans nouvelles de Stripe : on relit l'abonnement.
  if (sub && subscriptionNeedsRefresh(sub as unknown as SubscriptionRow) && sub.stripe_subscription_id) {
    await refreshPatientSubscription(sub.stripe_subscription_id as string, (sub.stripe_account_id as string | null) ?? null);
    sub = (await loadSub()).data;
  }

  // Engagement et date de fin (si résilié) : lus chez Stripe pour l'abonnement d'accès en cours.
  let commitUntil: string | null = null;
  let endsAt: string | null = null;
  const row = (sub as unknown as SubscriptionRow | null) ?? null;
  if (row && isPlatformSubscription(row) && (row.status === "active" || row.status === "trialing") && sub?.stripe_subscription_id) {
    try {
      const live = await getStripe().subscriptions.retrieve(sub.stripe_subscription_id as string);
      // Calculée sur l'abonnement réel (fin de l'essai ou début), metadata en secours.
      commitUntil = commitmentEndOfSubscription({
        plan: live.metadata?.plan,
        trial_end: live.trial_end,
        start_date: live.start_date,
        commit_until: live.metadata?.commit_until,
      });
      endsAt = live.cancel_at ? new Date(live.cancel_at * 1000).toISOString() : null;
    } catch (e) {
      console.error("[patient/suivi] lecture de l'abonnement chez Stripe impossible :", e);
    }
  }

  const kineReady = ((kine?.status as string | null) ?? "approved") === "approved";
  // Accès offert à ce patient (inscrit pendant le pilote, ou compte de test).
  const freeUntil = (patient?.trial_ends_at as string | null) ?? null;
  const required = patientMustSubscribe({
    kineSuspended: (kine?.status as string | null) === "suspended",
    freeAccessUntil: freeUntil,
    subscription: (sub as unknown as SubscriptionRow | null) ?? null,
  });

  const t = await getTranslations("billing.suivi");
  // Appli mobile : ni prix ni paiement (règles d'Apple / Google), seulement l'état de l'accès.
  if (await nativeAppPlatform()) {
    return (
      <AppAccessNotice
        active={!required}
        programmeReady={(assignedCount ?? 0) > 0}
        email={user.email}
        kineName={(kine?.full_name as string | null) ?? t("kineFallbackCap")}
        until={endsAt}
      />
    );
  }

  const notesLocale = (await getLocale()) as Locale;
  const appPhone = phoneFromUserAgent((await headers()).get("user-agent"));
  // Honoraires du kiné refusés ou à valider par la banque : bouton « Payer ».
  const unpaid = await loadUnpaidReviews(supabase, user.id);
  const { data: billed } = await supabase.from("monthly_reviews").select("id, period").eq("patient_id", user.id).order("period", { ascending: false }).limit(12);
  const feeNotes = (billed ?? []).map((b) => ({ id: b.id as string, label: periodLabel(b.period as string, notesLocale) }));
  const kineName = (kine?.full_name as string | null) ?? t("kineFallback");
  // Monnaie du pays du kiné + SON tarif (2026-11-19, de 0 à 500).
  const countryPricing = pricingForCountry((kine?.country as string | null) ?? null);
  let pricing = countryPricing ? withKinePrice(countryPricing, (kine?.review_price_cents as number | null) ?? null) : undefined;
  // Hausse de tarif pas encore acceptée : petite carte « Accepter ».
  let raise: { old: string; next: string; cents: number } | null = null;
  if (pricing && instructorId && row && isPlatformSubscription(row) && (row.status === "active" || row.status === "trialing")) {
    let accepted: number | null = null;
    try {
      accepted = await kineFeesAcceptedCents(user.id, instructorId);
    } catch (e) {
      console.error("[patient/suivi] lecture du tarif accepté impossible :", e);
    }
    const current = pricing.kineFollowUp;
    // « Mon offre » affiche ce que le patient paie VRAIMENT : le moins élevé
    // entre son tarif accepté et le tarif actuel (même règle que le prélèvement).
    pricing = { ...pricing, kineFollowUp: chargeableKineCents(accepted, current) };
    if (kinePriceRaisePending(accepted, current)) {
      const locale = (await getLocale()) as Locale;
      const tf = await getTranslations("billing.format");
      const currency = pricing.currency;
      const money = (c: number) => moneyLabel(c, currency, locale, (amount) => tf("eur", { amount }));
      raise = { old: money(accepted!), next: money(current), cents: current };
    }
  }
  const priceNotice = raise ? <PriceRaiseNotice kineName={kineName} oldLabel={raise.old} newLabel={raise.next} newCents={raise.cents} /> : null;

  return (
    <SuiviView
      sp={sp}
      kineName={kineName}
      kineReady={kineReady}
      required={required}
      feeNotes={feeNotes}
      programmeReady={(assignedCount ?? 0) > 0}
      appStep={(await cookies()).has("ep_from_app") ? "return" : appPhone && storeLinks()[appPhone] ? "install" : null}
      paymentNotice={
        unpaid.length > 0 || priceNotice ? (
          <div className="space-y-3">
            {priceNotice}
            {unpaid.length > 0 && <ReviewPaymentNotice reviews={unpaid} kineName={kineName} pricing={countryPricing ?? FRANCE_PRICING} />}
          </div>
        ) : null
      }
      canManageCard={!!row && isPlatformSubscription(row) && !!sub?.stripe_subscription_id}
      pricing={pricing}
      trialLength={trialDaysFor(freeUntil)}
      // Kiné suspendu : pas d'écran « accès offert », le message habituel reste.
      freeUntil={ownFreeAccessActive(freeUntil) && kineReady ? freeUntil : null}
      subscription={
        sub
          ? {
              plan: sub.plan as string,
              status: sub.status as string,
              periodEnd: (sub.current_period_end as string | null) ?? null,
              cancelAtPeriodEnd: !!sub.cancel_at_period_end,
              legacy: isLegacySubscription(row),
              commitUntil,
              endsAt,
            }
          : null
      }
    />
  );
}
