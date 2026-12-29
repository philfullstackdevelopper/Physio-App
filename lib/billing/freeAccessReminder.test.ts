import assert from "node:assert/strict";
import { test } from "node:test";
import { freeAccessReminderOpen, shouldRemindFreeAccess } from "./freeAccessReminder.ts";

const END = "2027-03-31T21:59:59Z";

test("rappel d'accès offert : rien avant le 29 janvier 2027, heure de Paris", () => {
  assert.equal(freeAccessReminderOpen(new Date("2027-01-28T22:59:59Z")), false);
  assert.equal(freeAccessReminderOpen(new Date("2027-01-28T23:00:00Z")), true);
  assert.equal(shouldRemindFreeAccess(END, new Date("2027-01-28T17:00:00Z")), false);
  assert.equal(shouldRemindFreeAccess(END, new Date("2027-01-29T17:00:00Z")), true);
});

test("rappel d'accès offert : seulement un accès offert encore actif", () => {
  const now = new Date("2027-04-01T17:00:00Z");
  assert.equal(shouldRemindFreeAccess(END, now), false);
  assert.equal(shouldRemindFreeAccess(null, new Date("2027-02-01T17:00:00Z")), false);
});
