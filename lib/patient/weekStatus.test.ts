import { test } from "node:test";
import assert from "node:assert/strict";
import { weekStatus, weekTargetsFor } from "./weekStatus.ts";

test("la semaine n'est faite que lorsque toutes les séances prévues le sont", () => {
  assert.equal(weekStatus(0, 3), "none");
  assert.equal(weekStatus(1, 3), "partial");
  assert.equal(weekStatus(2, 3), "partial");
  assert.equal(weekStatus(3, 3), "done");
  assert.equal(weekStatus(4, 3), "done");
});

test("sans nombre prévu, une séance suffit", () => {
  assert.equal(weekStatus(0, undefined), "none");
  assert.equal(weekStatus(1, undefined), "done");
});

test("chaque semaine prend le nombre de la séance en vigueur cette semaine-là", () => {
  const targets = weekTargetsFor(
    ["2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21", "2026-12-28"],
    [
      { workoutId: "a", weekStartDate: "2026-12-07", timesPerWeek: 2 },
      { workoutId: "b", weekStartDate: "2026-12-21", weekCount: 1, timesPerWeek: 4 },
    ],
  );
  assert.deepEqual(targets, { "2026-12-07": 2, "2026-12-14": 2, "2026-12-21": 4 });
});

test("un nombre vide ou nul est ignoré", () => {
  assert.deepEqual(weekTargetsFor(["2026-12-07"], [{ workoutId: "a", weekStartDate: "2026-12-07", timesPerWeek: null }]), {});
  assert.deepEqual(weekTargetsFor(["2026-12-07"], [{ workoutId: "a", weekStartDate: "2026-12-07", timesPerWeek: 0 }]), {});
});
