import { test } from "node:test";
import assert from "node:assert/strict";
import { signReminderStopCode, verifyReminderStopCode } from "./reminderStopCode.ts";

const ID = "3f2b8c1a-1111-4222-8333-abcdefabcdef";
const OTHER = "3f2b8c1a-1111-4222-8333-abcdefabcdee";

test("un code signé redonne le bon patient", () => {
  assert.equal(verifyReminderStopCode(["cle"], signReminderStopCode("cle", ID)), ID);
  assert.equal(verifyReminderStopCode(["neuve", "cle"], signReminderStopCode("cle", ID)), ID);
});

test("un code modifié, d'un autre patient ou d'une autre clé est refusé", () => {
  const code = signReminderStopCode("cle", ID);
  assert.equal(verifyReminderStopCode(["cle"], code.replace(ID, OTHER)), null);
  assert.equal(verifyReminderStopCode(["autre"], code), null);
  for (const bad of ["", ID, `${ID}.`, `${code}.x`, "%E0%A4%A", `pas-un-id.${code.split(".")[1]}`]) {
    assert.equal(verifyReminderStopCode(["cle"], bad), null);
  }
});

test("un code de kiné ne vaut rien côté patient, et inversement", () => {
  const kine = signReminderStopCode("cle", ID, "kine");
  assert.equal(verifyReminderStopCode(["cle"], kine, "kine"), ID);
  assert.equal(verifyReminderStopCode(["cle"], kine), null);
  assert.equal(verifyReminderStopCode(["cle"], signReminderStopCode("cle", ID), "kine"), null);
});
