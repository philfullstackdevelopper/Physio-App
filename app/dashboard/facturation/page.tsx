import { after } from "next/server";
import { getLocale, getTranslations } from "next-intl/server";
import { createClient } from "@/lib/supabase/server";
import { isMissingStripeObject, refreshConnectStatus } from "@/lib/billing/connectStatus";
import { upsertConnectAccount } from "@/lib/db/admin";
import { FRANCE_PRICING, pricingForCountry, withKinePrice, isLegacySubscription, isPlatformOfferKey, isPlatformSubscription, firstMonthFreeLabel, firstMonthFreeActive, platformOffer, type SubscriptionRow } from "@/lib/billing/patientPlans";
import { nativeAppPlatform } from "@/lib/app/nativeAppServer";
import { periodLabel } from "@/lib/billing/reviewModel";
import { kinePayoutsAvailable } from "@/lib/billing/countries";
import FacturationView, { type ConnectStatus, type SubscriberRow } from "./FacturationView";
import { requireApprovedInstructor } from "@/lib/dashboard/requireApprovedInstructor";
import type { Locale } from "@/i18n/locales";

// « Suivi & facturation » du kiné (modèle définitif du 2026-11-04,
// lib/billing/patientPlans.ts) : ses patients abonnés, ce qu'il touche
// (6,00 € par patient, les mois où il met à jour le programme) et
// l'activation de ses paiements.
// L'affichage vit dans FacturationView.tsx.
export default async function FacturationPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; tarif?: string; prix?: string; paiements?: string }>;
}) {
  const { error, tarif, prix, paiements } = await searchParams;
  const supabase = await createClient();
  // Validation du compte vérifiée ICI aussi (audit du 2026-10-08) : le
  // layout ne se ré-exécute pas à chaque navigation (doc Next.js 16).
  const { user } = await requireApprovedInstructor(supabase);

  const [{ data: connect }, { data: patients }, { data: me }, { data: billed }] = await Promise.all([
    supabase.from("instructor_connect_accounts").select("status, stripe_connect_account_id").eq("instructor_id", user.id).maybeSingle(),
    supabase.from("patients").select("id, full_name").eq("instructor_id", user.id),
    supabase.from("instructors").select("country, review_price_cents").eq("id", user.id).maybeSingle(),
    // Mois facturés : récapitulatif, notes d'honoraires et tableur (/documents/honoraires).
    supabase.from("monthly_reviews").select("period").eq("instructor_id", user.id).order("period", { ascending: false }).limit(1000),
  ]);
  // Monnaie et montants du pays du kiné (2026-11-18) ; France = comme avant.
  // Avec SON tarif (2026-11-19, de 0 à 500) à la place du tarif par défaut.
  const pricing = withKinePrice(pricingForCountry((me?.country as string | null) ?? null) ?? FRANCE_PRICING, (me?.review_price_cents as number | null) ?? null);
  const ids = (patients ?? []).map((p) => p.id as string);
  // Abonnements de SES patients seulement (règle subscriptions_instructor_read).
  const { data: subs } = ids.length
    ? await supabase.from("subscriptions").select("user_id, plan, status, current_period_end, cancel_at_period_end, stripe_account_id").in("user_id", ids)
    : { data: [] };

  const t = await getTranslations("billing.facturation");
  const tOffer = await getTranslations("billing.offers");
  const locale = await getLocale();
  const nameOf = new Map((patients ?? []).map((p) => [p.id as string, (p.full_name as string | null) ?? t("patientFallback")]));
  const now = new Date();
  let monthlyCents = 0;
  const subscribers: SubscriberRow[] = [];
  for (const s of subs ?? []) {
    const legacy = isLegacySubscription(s as unknown as SubscriptionRow);
    if (!legacy && !isPlatformSubscription(s as unknown as SubscriptionRow)) continue;
    const live = (s.status === "active" || s.status === "trialing") && (!s.current_period_end || new Date(s.current_period_end as string) > now);
    const refused = ["past_due", "unpaid", "incomplete"].includes(s.status as string);
    if (!live && !refused) continue;
    // Ses honoraires : son tarif par patient abonné (hors essai), les mois où il met à jour le programme.
    if (live && !legacy && s.status === "active" && !s.cancel_at_period_end) monthlyCents += pricing.kineFollowUp;
    subscribers.push({
      patientId: s.user_id as string,
      name: nameOf.get(s.user_id as string) ?? t("patientFallback"),
      planLabel: legacy
        ? t("planLegacy")
        : s.status === "trialing"
          ? t("planTrial")
          : isPlatformOfferKey(s.plan)
            ? tOffer(platformOffer(s.plan).key)
            : t("planMonthly"),
      status: refused ? "refused" : s.cancel_at_period_end ? "cancelled" : "active",
      periodEnd: (s.current_period_end as string | null) ?? null,
    });
  }
  subscribers.sort((a, b) => a.name.localeCompare(b.name, locale));

  let connectStatus = ((connect?.status as string | null) ?? "not_started") as ConnectStatus;
  // Le statut stocké peut être en retard sur Stripe (webhook manqué), ou
  // viser un compte de test qui n'existe pas en mode réel : on le relit.
  const accountId = (connect?.stripe_connect_account_id as string | null) ?? null;
  const resync = async (accountId: string): Promise<ConnectStatus> => {
    const stored = connectStatus;
    try {
      return await refreshConnectStatus(user.id, accountId);
    } catch (err) {
      if (isMissingStripeObject(err)) {
        try {
          await upsertConnectAccount({ instructorId: user.id, stripeConnectAccountId: accountId, status: "not_started" });
        } catch (dbErr) {
          console.error("[facturation] statut Stripe non remis à zéro :", dbErr);
        }
        return "not_started";
      }
      console.error("[facturation] resynchronisation du compte Stripe impossible :", err);
      return stored;
    }
  };
  // Paiements déjà actifs (le cas courant) : on affiche tout de suite et on
  // vérifie auprès de Stripe APRÈS l'envoi de la page (vitesse, 2026-12-13) ;
  // un changement, rare, se voit à l'ouverture suivante. Tant que l'activation
  // n'est pas finie, le kiné attend une réponse exacte : on vérifie avant.
  if (accountId) {
    if (connectStatus === "active") after(() => resync(accountId).then(() => undefined));
    else connectStatus = await resync(accountId);
  }

  return (
    <FacturationView
      connectStatus={connectStatus}
      subscribers={subscribers}
      monthlyCents={monthlyCents}
      pricing={pricing}
      patientCount={ids.length}
      error={error}
      priceSaved={tarif === "ok"}
      focusPrice={prix === "1"}
      focusPayments={paiements === "1"}
      billedMonths={[...new Set((billed ?? []).map((b) => b.period as string))].slice(0, 12).map((p) => ({ period: p, label: periodLabel(p, locale as Locale) }))}
      inApp={!!(await nativeAppPlatform())}
      offerEnd={firstMonthFreeActive() ? firstMonthFreeLabel(locale as Locale) : null}
      payoutsAvailable={kinePayoutsAvailable((me?.country as string | null) ?? null)}
    />
  );
}
