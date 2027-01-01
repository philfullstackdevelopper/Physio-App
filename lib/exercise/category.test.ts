import { test } from "node:test";
import assert from "node:assert/strict";
import { mainBodyPartId, seanceBodyPartIds } from "./category.ts";

const parts = [
  { id: "genou", position: 2 },
  { id: "cheville", position: 1 },
  { id: "equilibre", position: 9 },
];

test("zone la plus fréquente parmi les exercices de la condition", () => {
  assert.equal(mainBodyPartId([["genou"], ["genou", "equilibre"], ["cheville"]], parts), "genou");
});

test("à égalité, la première dans l'ordre des zones", () => {
  assert.equal(mainBodyPartId([["genou"], ["cheville"]], parts), "cheville");
});

test("une zone répétée sur le même exercice ne compte qu'une fois", () => {
  assert.equal(mainBodyPartId([["equilibre", "equilibre"], ["genou"]], parts), "genou");
});

test("aucun exercice ou zones inconnues : pas de zone", () => {
  assert.equal(mainBodyPartId([], parts), null);
  assert.equal(mainBodyPartId([["inconnue"]], parts), null);
});

test("zone d'une séance : celle de sa pathologie, pas celle d'un exercice isolé", () => {
  const zones = [
    { id: "d", slug: "dos-lombaires", position: 0 },
    { id: "h", slug: "hanche-fessiers", position: 1 },
  ];
  // Séance « Lombalgie » pleine d'exercices de hanche : elle reste au dos.
  assert.deepEqual(seanceBodyPartIds("dos-lombaires", [["h"], ["h"], ["d"]], zones), ["d"]);
  // Sans pathologie : au moins la moitié des exercices, sinon la plus présente.
  assert.deepEqual(seanceBodyPartIds(null, [["d"], ["d"], ["h"]], zones), ["d"]);
  assert.deepEqual(seanceBodyPartIds(undefined, [["d"], ["h"]], zones), ["d", "h"]);
  assert.deepEqual(seanceBodyPartIds(null, [["h"], [], []], zones), ["h"]);
  assert.deepEqual(seanceBodyPartIds(null, [], zones), []);
});
