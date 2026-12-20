import { test } from "node:test";
import assert from "node:assert/strict";
import { NGAP_TABLE } from "./ngapTable.ts";
import { PATIENT_PRICES } from "./patientPrices.ts";

test("chaque prix affiché aux patients existe dans la NGAP", () => {
  const rows = new Set(NGAP_TABLE.flatMap((g) => g.rows).map((r) => `${r.code} ${r.coef}`));
  assert.deepEqual(PATIENT_PRICES.filter((p) => !rows.has(`${p.code} ${p.coef}`)), []);
});
