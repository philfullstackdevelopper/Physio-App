import { test } from "node:test";
import assert from "node:assert/strict";
import { nextKineReminder } from "./reminderDecision.ts";

const now = new Date("2026-12-30T17:00:00Z"); // mercredi
const ago = (days: number) => new Date(now.getTime() - days * 86_400_000).toISOString();
const base = { createdAt: ago(3), firstPatientAt: null, lastProgrammeAt: null, sentKinds: [], lastSentAt: null, now };

test("sans patient : on attend 2 jours, puis « premier patient », puis « aide », puis plus rien", () => {
  assert.equal(nextKineReminder({ ...base, createdAt: ago(1) }), null);
  assert.equal(nextKineReminder(base), "firstPatient");
  assert.equal(nextKineReminder({ ...base, sentKinds: ["firstPatient"], lastSentAt: ago(4) }), null);
  assert.equal(nextKineReminder({ ...base, sentKinds: ["firstPatient"], lastSentAt: ago(6) }), "help");
  assert.equal(nextKineReminder({ ...base, sentKinds: ["firstPatient", "help"], lastSentAt: ago(60) }), null);
});

test("patient sans programme : une seule fois, après 2 jours", () => {
  assert.equal(nextKineReminder({ ...base, firstPatientAt: ago(1) }), null);
  assert.equal(nextKineReminder({ ...base, firstPatientAt: ago(3) }), "firstProgramme");
  assert.equal(nextKineReminder({ ...base, firstPatientAt: ago(30), sentKinds: ["firstProgramme"], lastSentAt: ago(20) }), null);
});

test("un kiné actif ne reçoit rien ; après 30 jours, un seul point", () => {
  const active = { ...base, createdAt: ago(90), firstPatientAt: ago(80) };
  assert.equal(nextKineReminder({ ...active, lastProgrammeAt: ago(10) }), null);
  assert.equal(nextKineReminder({ ...active, lastProgrammeAt: ago(31) }), "checkIn");
  assert.equal(nextKineReminder({ ...active, lastProgrammeAt: ago(80), sentKinds: ["checkIn"], lastSentAt: ago(40) }), null);
});

test("rien le week-end", () => {
  for (const d of ["2027-01-02T17:00:00Z", "2027-01-03T17:00:00Z"]) assert.equal(nextKineReminder({ ...base, now: new Date(d) }), null);
});
