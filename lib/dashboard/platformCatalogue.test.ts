import test from "node:test";
import assert from "node:assert/strict";
import { cachedCatalogue, isPublicCatalogue } from "./platformCatalogue.ts";

const ex = (over = {}) => ({ exercises: { created_by: null, patient_id: null, ...over } });
const w = (over = {}) => ({ created_by: null, patient_id: null, workout_exercises: [ex()], ...over });

test("seul un catalogue entièrement « plateforme » est gardable", () => {
  assert.equal(isPublicCatalogue([w()]), true);
  assert.equal(isPublicCatalogue([]), false);
  assert.equal(isPublicCatalogue([w(), w({ created_by: "kine" })]), false);
  assert.equal(isPublicCatalogue([w({ patient_id: "patient" })]), false);
  assert.equal(isPublicCatalogue([w({ workout_exercises: [ex({ created_by: "kine" })] })]), false);
  assert.equal(isPublicCatalogue([w({ workout_exercises: [ex({ patient_id: "patient" })] })]), false);
  assert.equal(isPublicCatalogue([w({ workout_exercises: [{ exercises: null }] })]), false);
  // Colonne oubliée dans la requête : on ne suppose rien, on ne garde pas.
  assert.equal(isPublicCatalogue([w({ workout_exercises: [{ exercises: {} }] })]), false);
});

test("une seule lecture tant que le catalogue est gardé, par langue, puis relu", async () => {
  let reads = 0;
  let t = 0;
  const read = async () => ({ data: [w({ id: ++reads })] });
  const now = () => t;
  await cachedCatalogue("fr-test", read, now);
  await cachedCatalogue("fr-test", read, now);
  assert.equal(reads, 1);
  await cachedCatalogue("en-test", read, now);
  assert.equal(reads, 2);
  t = 61 * 60_000;
  await cachedCatalogue("fr-test", read, now);
  assert.equal(reads, 3);
});

test("une ligne privée n'est jamais servie à la demande suivante", async () => {
  let reads = 0;
  const read = async () => ({ data: [w({ created_by: "kine-" + ++reads })] });
  const a = await cachedCatalogue("prive-test", read);
  const b = await cachedCatalogue("prive-test", read);
  assert.equal(a[0].created_by, "kine-1");
  assert.equal(b[0].created_by, "kine-2");
});

test("une lecture en erreur n'est pas gardée", async () => {
  assert.deepEqual(await cachedCatalogue("erreur-test", async () => ({ data: null })), []);
  assert.equal((await cachedCatalogue("erreur-test", async () => ({ data: [w()] }))).length, 1);
});
