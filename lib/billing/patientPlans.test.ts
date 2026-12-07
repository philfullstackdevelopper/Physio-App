import { test } from "node:test";
import assert from "node:assert/strict";
import {
  BILLING_TERMS_VERSION,
  BILLING_TERMS_VERSION_AFTER_PILOT,
  billingTermsVersion,
  EARLY_ACCESS_PLAN_KEY,
  KINE_FOLLOW_UP_CENTS,
  KINE_NET_CENTS,
  PLATFORM_OFFERS,
  TRIAL_DAYS,
  cancellationMode,
  commitmentEnd,
  commitmentEndOfSubscription,
  duplicateSubscriptionIds,
  kineFeesAccepted,
  kineFollowUpChargeable,
  legacySubscriptionAccepted,
  trialGranted,
  monthlyTotalCents,
  offersSummaryFR,
  patientFreeAccessUntil,
  patientMustSubscribe,
  pilotEndLabel,
  pilotEndingNoticeFor,
  pilotEndingSoon,
  pilotFreeAccessActive,
  platformNetCents,
  platformOffer,
  stripeFeeCents,
  subscriptionGivesAccess,
  subscriptionNeedsRefresh,
} from "./patientPlans.ts";

// Modèle définitif (Philippe, 2026-11-04) : trois offres d'accès + 6 € du kiné.

test("trois offres : 12,99 / 9,99 / 8,99 € = accès 6,99 / 3,99 / 2,99 € + 6,00 € pour le kiné", () => {
  assert.deepEqual(PLATFORM_OFFERS.map((o) => o.platformCents), [699, 399, 299]);
  assert.deepEqual(PLATFORM_OFFERS.map(monthlyTotalCents), [1299, 999, 899]);
  assert.deepEqual(PLATFORM_OFFERS.map((o) => o.commitmentMonths), [0, 3, 6]);
  assert.equal(KINE_FOLLOW_UP_CENTS, 600);
  assert.equal(TRIAL_DAYS, 10);
  assert.equal(offersSummaryFR(), "12,99 € sans engagement, 9,99 € avec un engagement de 3 mois ou 8,99 € avec 6 mois");
});

test("ce que chacun garde : kiné ≈ 5,66 € quelle que soit l'offre ; EasyPhysio selon l'offre", () => {
  assert.equal(stripeFeeCents(600), 34);
  assert.equal(KINE_NET_CENTS, 566);
  // Sans TVA (micro-entreprise) : EasyPhysio garde le prix moins les frais de carte.
  assert.deepEqual(PLATFORM_OFFERS.map(platformNetCents), [664, 368, 270]);
});

test("engagement : compté à partir du premier mois payé (après l'essai)", () => {
  const start = new Date("2026-12-14T12:00:00Z");
  assert.equal(commitmentEnd(platformOffer("plan_1m"), start), null);
  assert.equal(commitmentEnd(platformOffer("plan_3m"), start)?.slice(0, 10), "2027-03-14");
  assert.equal(commitmentEnd(platformOffer("plan_6m"), start)?.slice(0, 10), "2027-06-14");
});

const now = new Date("2026-12-10T12:00:00Z");
const later = "2027-01-10T12:00:00Z";
const past = "2026-12-01T12:00:00Z";
const platform = (plan: string, status: string, end = later, cancel = false) => ({
  plan,
  status,
  current_period_end: end,
  cancel_at_period_end: cancel,
  stripe_account_id: null,
});

test("accès : abonnement d'accès actif ou en essai = accès, même résilié jusqu'à la fin du mois", () => {
  assert.equal(subscriptionGivesAccess(platform("plan_3m", "trialing"), now), true);
  assert.equal(subscriptionGivesAccess(platform("plan_6m", "active", later, true), now), true);
  assert.equal(subscriptionGivesAccess(platform("plan_1m", "active", past, true), now), false);
  assert.equal(subscriptionGivesAccess(platform("plan_1m", "past_due"), now), false);
  assert.equal(subscriptionGivesAccess(platform(EARLY_ACCESS_PLAN_KEY, "active"), now), true);
});

test("ancien modèle : une formule sur le compte du kiné reste valable jusqu'à sa fin, puis plus jamais", () => {
  const legacy = (end: string) => ({ plan: "plan_3m", status: "active", current_period_end: end, cancel_at_period_end: false, stripe_account_id: "acct_kine" });
  assert.equal(subscriptionGivesAccess(legacy(later), now), true);
  assert.equal(subscriptionGivesAccess(legacy(past), now), false);
  assert.equal(subscriptionGivesAccess({ ...platform("kine_pro", "active") }, now), false);
});

test("les 6 € du kiné : jamais pendant l'essai, jamais sans abonnement d'accès actif", () => {
  assert.equal(kineFollowUpChargeable(platform("plan_1m", "active"), now), true);
  assert.equal(kineFollowUpChargeable(platform("plan_6m", "trialing"), now), false);
  assert.equal(kineFollowUpChargeable(platform("plan_3m", "past_due"), now), false);
  assert.equal(kineFollowUpChargeable({ ...platform("plan_1m", "active"), stripe_account_id: "acct_kine" }, now), false);
  assert.equal(kineFollowUpChargeable(null, now), false);
});

// ---- Audit du 2026-11-10 ---------------------------------------------------

test("M6 — résilier arrête les deux paiements : plus de 6 € dès que l'accès est résilié, même s'il court encore", () => {
  // Résilié pour la fin du mois ou de l'engagement : l'accès continue, le kiné ne prélève plus.
  const cancelled = platform("plan_6m", "active", later, true);
  assert.equal(subscriptionGivesAccess(cancelled, now), true);
  assert.equal(kineFollowUpChargeable(cancelled, now), false);
  // Résiliation annulée : le kiné peut de nouveau prélever.
  assert.equal(kineFollowUpChargeable(platform("plan_6m", "active", later, false), now), true);
});

test("M1 — essai gratuit : seulement sans abonnement connu ET si l'e-mail n'a jamais eu d'essai", () => {
  assert.equal(trialGranted({ hasSubscriptionRow: false, trialAlreadyUsed: false }), true);
  // Compte supprimé puis recréé avec le même e-mail : pas de nouvel essai.
  assert.equal(trialGranted({ hasSubscriptionRow: false, trialAlreadyUsed: true }), false);
  assert.equal(trialGranted({ hasSubscriptionRow: true, trialAlreadyUsed: false }), false);
});

test("M2 — résilier pendant l'essai : fin à la fin de l'essai, jamais « essai + engagement »", () => {
  const commitUntil = "2027-06-20T12:00:00Z";
  assert.deepEqual(cancellationMode({ status: "trialing", commitUntil, now }), { kind: "period_end" });
  // Après l'essai, pendant l'engagement : fin à la fin de l'engagement.
  assert.deepEqual(cancellationMode({ status: "active", commitUntil, now }), { kind: "at", at: commitUntil });
  // Engagement terminé, ou offre sans engagement : fin de la période en cours.
  assert.deepEqual(cancellationMode({ status: "active", commitUntil: past, now }), { kind: "period_end" });
  assert.deepEqual(cancellationMode({ status: "active", commitUntil: null, now }), { kind: "period_end" });
});

test("ancien modèle : une formule sur le compte d'un kiné créée après le 4 novembre 2026 est refusée", () => {
  assert.equal(legacySubscriptionAccepted(Date.UTC(2026, 10, 3, 10) / 1000), true);
  assert.equal(legacySubscriptionAccepted(Date.UTC(2026, 10, 4, 22, 59) / 1000), true); // 4 nov. 23 h 59 à Paris
  assert.equal(legacySubscriptionAccepted(Date.UTC(2026, 10, 5, 8) / 1000), false);
  assert.equal(legacySubscriptionAccepted(null), false);
});

test("M5 — abonnements en double : on garde le plus récent qui donne accès, on arrête les autres", () => {
  const a = { id: "sub_a", status: "trialing", created: 100 };
  const b = { id: "sub_b", status: "trialing", created: 200 };
  assert.deepEqual(duplicateSubscriptionIds([a, b]), ["sub_a"]);
  assert.deepEqual(duplicateSubscriptionIds([b, a]), ["sub_a"]); // même choix quel que soit l'ordre
  // Un ancien abonnement en échec de paiement à côté d'un actif : arrêté.
  assert.deepEqual(duplicateSubscriptionIds([{ id: "sub_old", status: "past_due", created: 50 }, b]), ["sub_old"]);
  // Un seul abonnement, ou aucun qui donne accès : rien à arrêter ici.
  assert.deepEqual(duplicateSubscriptionIds([b]), []);
  assert.deepEqual(duplicateSubscriptionIds([{ id: "sub_old", status: "past_due", created: 50 }]), []);
  // Terminé ou premier paiement en cours : jamais arrêté ici.
  assert.deepEqual(duplicateSubscriptionIds([b, { id: "sub_x", status: "canceled", created: 10 }, { id: "sub_y", status: "incomplete", created: 300 }]), []);
});

test("M4 — accord du patient : pas de prélèvement si l'accord nomme un autre kiné", () => {
  assert.equal(kineFeesAccepted("yes"), true);
  assert.equal(kineFeesAccepted("other"), false);
  assert.equal(kineFeesAccepted("none"), true); // abonné avant l'enregistrement des accords
  assert.match(BILLING_TERMS_VERSION, /^\d{4}-\d{2}-\d{2}$/);
});

test("paywall : obligatoire sauf kiné suspendu, accès offert (test) ou abonnement valide", () => {
  const base = { kineSuspended: false, freeAccessUntil: null, subscription: null, now };
  assert.equal(patientMustSubscribe(base), true);
  assert.equal(patientMustSubscribe({ ...base, kineSuspended: true }), false);
  assert.equal(patientMustSubscribe({ ...base, freeAccessUntil: later }), false);
  assert.equal(patientMustSubscribe({ ...base, subscription: platform("plan_3m", "trialing") }), false);
});

test("relecture chez Stripe quand la période est dépassée", () => {
  assert.equal(subscriptionNeedsRefresh(platform("plan_1m", "active", past), now), true);
  assert.equal(subscriptionNeedsRefresh(platform("plan_1m", "active", later), now), false);
});

test("fin d'engagement : calculée depuis la fin réelle de l'essai, ou le début de l'abonnement", () => {
  const trialEnd = Date.UTC(2026, 10, 18, 12) / 1000; // 18 novembre 2026
  const start = Date.UTC(2026, 10, 8, 12) / 1000;
  const sixMonths = commitmentEndOfSubscription({ plan: "plan_6m", trial_end: trialEnd, start_date: start });
  assert.equal(sixMonths, commitmentEnd(platformOffer("plan_6m"), new Date(trialEnd * 1000)));
  assert.equal(new Date(sixMonths!).getUTCMonth(), 4); // mai 2027
  // Sans essai : depuis le début.
  const threeMonths = commitmentEndOfSubscription({ plan: "plan_3m", trial_end: null, start_date: start });
  assert.equal(new Date(threeMonths!).getUTCMonth(), 1); // février 2027
  // Sans engagement, ou formule inconnue : pas de fin d'engagement.
  assert.equal(commitmentEndOfSubscription({ plan: "plan_1m", trial_end: trialEnd, start_date: start }), null);
  assert.equal(commitmentEndOfSubscription({ plan: "patient_monthly", start_date: start, commit_until: "x" }), null);
  // Dates absentes : la metadata posée à l'ouverture du paiement sert de secours.
  assert.equal(commitmentEndOfSubscription({ plan: "plan_3m", commit_until: "2027-02-18T00:00:00.000Z" }), "2027-02-18T00:00:00.000Z");
});

test("un seul abonnement : un abonnement en essai ou actif (même résilié) bloque une nouvelle souscription", () => {
  const future = "2099-01-01T00:00:00Z";
  const base = { plan: "plan_3m", current_period_end: future, cancel_at_period_end: false, stripe_account_id: null };
  assert.equal(subscriptionGivesAccess({ ...base, status: "trialing" }), true);
  assert.equal(subscriptionGivesAccess({ ...base, status: "active", cancel_at_period_end: true }), true);
  assert.equal(subscriptionGivesAccess({ ...base, status: "past_due" }), false);
  assert.equal(subscriptionGivesAccess({ ...base, status: "canceled" }), false);
});

test("pilote : accès gratuit pour tous les patients jusqu'au 31 mars 2027 (heure de Paris), puis l'écran des offres revient", () => {
  const pilot = "2027-03-31T23:59:59+02:00";
  const before = new Date("2027-03-31T21:00:00Z"); // 23 h, heure de Paris
  const after = new Date("2027-03-31T22:00:00Z"); // minuit le 1er avril, heure de Paris
  const until = patientFreeAccessUntil(null, pilot);
  const base = { kineSuspended: false, subscription: null };
  assert.equal(patientMustSubscribe({ ...base, freeAccessUntil: until, now: new Date("2026-12-07T12:00:00Z") }), false);
  assert.equal(patientMustSubscribe({ ...base, freeAccessUntil: until, now: before }), false);
  assert.equal(patientMustSubscribe({ ...base, freeAccessUntil: until, now: after }), true);
  // Un accès offert plus long (compte de test) l'emporte ; un plus court ne raccourcit pas le pilote.
  assert.equal(patientFreeAccessUntil("2027-06-01T00:00:00Z", pilot), "2027-06-01T00:00:00Z");
  assert.equal(patientFreeAccessUntil("2026-12-31T00:00:00Z", pilot), pilot);
  assert.equal(patientMustSubscribe({ ...base, freeAccessUntil: patientFreeAccessUntil("2027-06-01T00:00:00Z", pilot), now: after }), false);
  // Bandeau de fin : seulement à partir du 1er mars 2027, et plus après la fin.
  assert.equal(pilotFreeAccessActive(before, pilot), true);
  assert.equal(pilotFreeAccessActive(after, pilot), false);
  assert.equal(pilotEndingSoon(new Date("2027-02-28T12:00:00Z"), pilot), false);
  assert.equal(pilotEndingSoon(new Date("2027-03-01T12:00:00Z"), pilot), true);
  assert.equal(pilotEndingSoon(after, pilot), false);
  const march = new Date("2027-03-10T12:00:00Z");
  const p = { kineSuspended: false, trialEndsAt: null, subscription: null };
  assert.equal(pilotEndingNoticeFor(p, march, pilot), true);
  assert.equal(pilotEndingNoticeFor(p, new Date("2027-02-10T12:00:00Z"), pilot), false);
  assert.equal(pilotEndingNoticeFor({ ...p, kineSuspended: true }, march, pilot), false);
  assert.equal(pilotEndingNoticeFor({ ...p, trialEndsAt: "2027-06-01T00:00:00Z" }, march, pilot), false);
  assert.equal(pilotEndLabel("fr", true, pilot), "31 mars 2027");
  assert.equal(pilotEndLabel("en", false, pilot), "31 March");
});

test("billingTermsVersion : version du pilote jusqu'au 31 mars 2027, puis celle d'après", () => {
  assert.equal(billingTermsVersion(new Date("2026-12-08T12:00:00Z")), BILLING_TERMS_VERSION);
  assert.equal(billingTermsVersion(new Date("2027-04-01T08:00:00+02:00")), BILLING_TERMS_VERSION_AFTER_PILOT);
});
