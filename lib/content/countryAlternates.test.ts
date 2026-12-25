import { test } from "node:test";
import assert from "node:assert/strict";
import { COUNTRY_HREFLANG } from "./countryHreflang.ts";
import { COUNTRY_PAGES } from "./countryPages.ts";
import { COUNTRY_PAGES_FR } from "./countryPagesFr.ts";

test("chaque page pays a son propre code langue-pays, et aucun code n'est orphelin", () => {
  const slugs = [...COUNTRY_PAGES, ...COUNTRY_PAGES_FR].map((c) => c.slug);
  assert.deepEqual(Object.keys(COUNTRY_HREFLANG).sort(), slugs.sort());
  assert.equal(new Set(Object.values(COUNTRY_HREFLANG)).size, slugs.length);
});
