import { test } from "node:test";
import assert from "node:assert/strict";
import { IDLE_MS, isReading, readPercent, sectionReached } from "./reading.ts";

test("part lue : du début à la fin du texte, jamais hors de 0 à 100", () => {
  assert.equal(readPercent(800, 4800, 800), 0); // article juste sous l'écran
  assert.equal(readPercent(-1200, 2800, 800), 50);
  assert.equal(readPercent(-3200, 800, 800), 100); // fin du texte en bas de l'écran
  assert.equal(readPercent(-9000, -5000, 800), 100); // dans le pied de page
  assert.equal(readPercent(2000, 6000, 800), 0);
  assert.equal(readPercent(0, 0, 800), 0); // article pas encore affiché
});

test("partie atteinte", () => {
  assert.equal(sectionReached([900, 1800], 800), 0);
  assert.equal(sectionReached([-400, 300, 700], 800), 2);
  assert.equal(sectionReached([], 800), 0);
});

test("temps : onglet caché ou visiteur parti, on ne compte plus", () => {
  assert.equal(isReading(true, 10_000, 5_000), true);
  assert.equal(isReading(false, 10_000, 5_000), false);
  assert.equal(isReading(true, IDLE_MS + 5_000, 5_000), false);
});
