import test from "node:test";
import assert from "node:assert/strict";
import { GUIDES } from "./guides.ts";
import { GUIDE_FIGURES } from "./guideFigures.ts";

const flat = (s: string) => s.replace(/[\u00a0\u202f]/g, " ").toLowerCase();

test("chiffres clés : guide connu, FR = EN, et chaque nombre est écrit dans le guide", () => {
  const missing: string[] = [];
  for (const [slug, fig] of Object.entries(GUIDE_FIGURES)) {
    const guide = GUIDES.find((g) => g.slug === slug);
    assert.ok(guide, `guide inconnu : ${slug}`);
    assert.equal(fig.fr.length, fig.en.length, slug);
    for (const lang of ["fr", "en"] as const) {
      const text = flat(JSON.stringify(guide.text[lang]));
      for (const [value, label] of fig[lang]) {
        const numbers = flat(`${value} ${label}`).match(/\d+(?:[.,\s]\d+)*/g) ?? [];
        for (const n of numbers) if (!text.includes(n)) missing.push(`${lang} ${slug} : ${n} (${value})`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
