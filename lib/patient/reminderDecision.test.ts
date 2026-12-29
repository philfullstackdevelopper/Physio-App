import { test } from "node:test";
import assert from "node:assert/strict";
import { shouldRemindByEmail, weekKey } from "./reminderDecision.ts";

// Mercredi 6 janvier 2027, 17 h UTC ; la semaine commence le lundi 4.
const now = new Date("2027-01-06T17:00:00Z");
const plan = (weekStartDate: string, timesPerWeek: number | null = 2) => [{ workoutId: "w", weekStartDate, timesPerWeek }];

test("weekKey donne le lundi, dimanche compris", () => {
  assert.equal(weekKey(now), "2027-01-04");
  assert.equal(weekKey(new Date("2027-01-04T00:00:00Z")), "2027-01-04");
  assert.equal(weekKey(new Date("2027-01-10T23:59:00Z")), "2027-01-04");
});

test("rappel seulement s'il reste une séance cette semaine", () => {
  const assignments = plan("2027-01-04");
  assert.equal(shouldRemindByEmail({ assignments, completedAt: [], now }), true);
  assert.equal(shouldRemindByEmail({ assignments, completedAt: ["2027-01-04T10:00:00Z"], now }), true);
  assert.equal(shouldRemindByEmail({ assignments, completedAt: ["2027-01-04T10:00:00Z", "2027-01-05T10:00:00Z"], now }), false);
});

test("aucun rappel sans programme", () => {
  assert.equal(shouldRemindByEmail({ assignments: [], completedAt: ["2027-01-04T10:00:00Z"], now }), false);
});

test("silence après 28 jours sans activité", () => {
  const assignments = plan("2026-11-02");
  assert.equal(shouldRemindByEmail({ assignments, completedAt: [], now }), false);
  assert.equal(shouldRemindByEmail({ assignments, completedAt: ["2026-12-01T10:00:00Z"], now }), false);
  assert.equal(shouldRemindByEmail({ assignments, completedAt: ["2026-12-20T10:00:00Z"], now }), true);
});
