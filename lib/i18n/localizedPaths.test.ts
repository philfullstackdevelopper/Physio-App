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

test("chaque adresse anglaise de guide désigne un guide qui existe, sans collision", () => {
  const src = readFileSync("lib/i18n/localizedPaths.ts", "utf8");
  const pairs = [...src.match(/EN_GUIDE_SLUGS: Record<string, string> = \{([^}]*)\}/)![1].matchAll(/"([^"]+)": "([^"]+)"/g)];
  const guides = readFileSync("lib/content/guides.ts", "utf8") + readFileSync("lib/content/guidesOverseas.ts", "utf8") + readFileSync("lib/content/guidesAlternatives.ts", "utf8");
  const slugs = [...guides.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
  assert.ok(pairs.length > 10);
  assert.equal(new Set(pairs.map((p) => p[2])).size, pairs.length);
  for (const [, fr, en] of pairs) {
    assert.ok(slugs.includes(fr), fr);
    assert.ok(!slugs.includes(en), en);
  }
});

test("pages par pays anglophone : le lien porte /en avant tout test de langue", () => {
  const src = readFileSync("lib/i18n/localizedPaths.ts", "utf8");
  const body = src.slice(src.indexOf("export function localizedHref"));
  const rule = body.indexOf('if (href.startsWith("/home-exercise-software/")) return EN_PREFIX + href;');
  assert.ok(rule > 0 && rule < body.indexOf("if ((locale"));
});

// 2026-12-30 : avec « nextUrl.clone() », « /tarifs/ » se redirigeait vers « /tarifs/ » sans fin.
test("barre finale : la redirection la retire vraiment", () => {
  const proxy = readFileSync("proxy.ts", "utf8");
  const block = proxy.slice(proxy.indexOf("sans la barre finale"), proxy.indexOf("withHostRules(NextResponse.redirect(url, 301)"));
  assert.ok(block.includes("new URL(req.url)") && !block.includes("req.nextUrl.clone();"));
});
