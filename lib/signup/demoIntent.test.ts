import { test } from "node:test";
import assert from "node:assert/strict";
import { destinationAfterSignup, isDemoIntent } from "./demoIntent.ts";

test("intention connue : l'écran correspondant", () => {
  assert.equal(destinationAfterSignup("seance"), "/dashboard/seances?nouvelle=1");
  assert.equal(destinationAfterSignup("patient"), "/dashboard/patients/new");
});

test("tout le reste mène à l'accueil, jamais à une adresse reçue", () => {
  for (const v of [undefined, null, "", "revenus", "https://exemple.fr", "//exemple.fr", "toString", "__proto__", ["seance"]]) {
    assert.equal(isDemoIntent(v), false);
    assert.equal(destinationAfterSignup(v), "/dashboard");
  }
});
