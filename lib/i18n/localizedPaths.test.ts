import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// localizedPaths.ts importe « @/lib/site » (alias non lu par node:test) : on
// vérifie donc que chaque adresse traduite a bien sa page.
test("chaque adresse anglaise traduite mène à une page", () => {
  const src = readFileSync("lib/i18n/localizedPaths.ts", "utf8");
  const slugs = [...src.match(/EN_SLUGS: Record<string, string> = \{([^}]*)\}/)![1].matchAll(/"(\/[^"]+)": "(\/[^"]+)"/g)];
  assert.ok(slugs.length >= 2);
  for (const [, fr] of slugs) assert.ok(readFileSync(`app${fr}/page.tsx`, "utf8").length > 0);
});
