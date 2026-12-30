import test from "node:test";
import assert from "node:assert/strict";
import { DEPS } from "./kineStats.ts";
import { FEES_NATIONAL, FEES_SORTED, KINE_FEES, feesGap, feesRank } from "./kineFees.ts";
import { GUIDES } from "./guides.ts";

test("honoraires : un montant plausible pour chaque département", () => {
  assert.deepEqual(Object.keys(KINE_FEES).sort(), DEPS.map((d) => d.code).sort());
  for (const [fees, extra] of Object.values(KINE_FEES)) assert.ok(fees > 55000 && fees < 125000 && extra >= 0 && extra < 35000);
  assert.equal(FEES_SORTED[0], "28");
  assert.equal(feesRank("05"), DEPS.length);
  assert.equal(feesGap("42"), 0);
});

test("honoraires : le guide du salaire cite les mêmes chiffres", () => {
  const text = JSON.stringify(GUIDES.find((g) => g.slug === "salaire-kine")?.text.fr).replace(/[\u00a0\u202f]/g, " ");
  const money = (n: number) => n.toLocaleString("fr-FR").replace(/[\u00a0\u202f]/g, " ");
  for (const n of [FEES_NATIONAL[0], ...FEES_SORTED.slice(0, 5).map((c) => KINE_FEES[c][0]), ...FEES_SORTED.slice(-5).map((c) => KINE_FEES[c][0])]) assert.ok(text.includes(money(n)), money(n));
});
