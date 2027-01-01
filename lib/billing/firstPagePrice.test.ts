import { test } from "node:test";
import assert from "node:assert/strict";
import { accessCentsForLevel, asPriceLevel, patientPriceLevel } from "./firstPagePrice.ts";
import { pricingForCountry, soldOfferIn } from "./patientPlans.ts";

test("prix de la première page = prix de l'écran de paiement, à chaque niveau", () => {
  for (const country of [null, "FR", "BE", "PL", "BR", "MA"]) {
    const level = patientPriceLevel(country)!;
    assert.equal(accessCentsForLevel(level), soldOfferIn(pricingForCountry(country)!).platformCents);
  }
});

test("une valeur inventée dans l'adresse est ignorée", () => {
  assert.equal(asPriceLevel("low"), "low");
  for (const v of ["gratuit", "", undefined, ["low"], "constructor"]) assert.equal(asPriceLevel(v), null);
});
