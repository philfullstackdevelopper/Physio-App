import { test } from "node:test";
import assert from "node:assert/strict";
import { NOTICE_METADATA_KEY, shouldNotifyFirstPayment, type NoticeSubscription } from "./firstPaymentNotice.ts";

const unix = (iso: string) => Date.parse(iso) / 1000;
const end = unix("2027-01-28T09:00:00Z");
const sub = (over: Partial<NoticeSubscription> = {}): NoticeSubscription => ({
  status: "trialing",
  trial_end: end,
  cancel_at_period_end: false,
  cancel_at: null,
  metadata: { plan: "plan_1m" },
  ...over,
});
const at = (iso: string) => new Date(iso);
const evening = at("2027-01-26T17:00:00Z");

test("prévient deux jours avant, pas plus tôt", () => {
  assert.equal(shouldNotifyFirstPayment(sub(), at("2027-01-25T17:00:00Z")), false);
  assert.equal(shouldNotifyFirstPayment(sub(), evening), true);
});

test("le bon jour, même si l'essai finit tard le soir", () => {
  const late = sub({ trial_end: unix("2027-01-28T21:30:00Z") });
  assert.equal(shouldNotifyFirstPayment(late, evening), true);
  assert.equal(shouldNotifyFirstPayment(late, at("2027-01-25T17:00:00Z")), false);
});

test("retente le lendemain, jamais après la fin de l'essai", () => {
  assert.equal(shouldNotifyFirstPayment(sub(), at("2027-01-27T17:00:00Z")), true);
  assert.equal(shouldNotifyFirstPayment(sub(), at("2027-01-28T09:00:00Z")), false);
});

test("un seul e-mail par essai", () => {
  assert.equal(shouldNotifyFirstPayment(sub({ metadata: { plan: "plan_1m", [NOTICE_METADATA_KEY]: String(end) } }), evening), false);
  assert.equal(shouldNotifyFirstPayment(sub({ metadata: { plan: "plan_1m", [NOTICE_METADATA_KEY]: "" } }), evening), true);
});

test("rien si le patient a résilié pendant l'essai", () => {
  assert.equal(shouldNotifyFirstPayment(sub({ cancel_at_period_end: true }), evening), false);
  assert.equal(shouldNotifyFirstPayment(sub({ cancel_at: end }), evening), false);
});

test("prévient quand la fin est fixée après le premier paiement", () => {
  assert.equal(shouldNotifyFirstPayment(sub({ cancel_at: end + 90 * 86_400 }), evening), true);
});

test("rien hors essai ni pour un abonnement étranger à EasyPhysio", () => {
  assert.equal(shouldNotifyFirstPayment(sub({ status: "active" }), evening), false);
  assert.equal(shouldNotifyFirstPayment(sub({ trial_end: null }), evening), false);
  assert.equal(shouldNotifyFirstPayment(sub({ metadata: { plan: "autre" } }), evening), false);
});
