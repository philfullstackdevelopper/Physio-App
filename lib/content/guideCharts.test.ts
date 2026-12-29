// Un graphique ne doit montrer que des chiffres écrits dans son guide : ce test
// relit chaque nombre affiché et le cherche dans le texte de la même langue.

import assert from "node:assert/strict";
import { test } from "node:test";
import { GUIDE_CHARTS } from "./guideCharts.ts";
import { GUIDE_VISUALS, type GuideVisual } from "./guideVisuals.ts";
import { GUIDES } from "./guides.ts";

type Lang = "fr" | "en";

/** « 1 115 », « 1,115 » et « 1115 » deviennent tous « 1115 ». */
const numbers = (text: string): string[] =>
  (text.match(/\d+(?:[ \u00a0\u202f.,]\d+)*/g) ?? []).map((n) =>
    n.replace(/[ \u00a0\u202f]/g, "").replace(/[.,](\d{3})(?!\d)/g, "$1").replace(",", ".").replace(/\.(\d)0$/, ".$1").replace(/\.0+$/, ""),
  );

function shown(visual: GuideVisual, lang: Lang): { texts: string[]; labels: string[] } {
  switch (visual.kind) {
    case "bars":
      return {
        texts: [visual.title[lang], visual.note[lang], ...visual.bars.flatMap((b) => [b.label[lang], b.display[lang]])],
        labels: visual.bars.map((b) => b.label[lang]),
      };
    case "split":
      return {
        texts: [visual.title[lang], visual.note[lang], ...visual.parts.flatMap((p) => [p.label[lang], p.display[lang]])],
        labels: visual.parts.map((p) => p.label[lang]),
      };
    case "timeline":
      return {
        texts: [visual.title[lang], ...visual.events.flatMap((e) => [e.date[lang], e.text[lang]])],
        labels: visual.events.map((e) => e.date[lang]),
      };
    case "steps":
      return { texts: visual.steps.flatMap((s) => [s.title[lang], s.text[lang]]), labels: visual.steps.map((s) => s.title[lang]) };
    default:
      return { texts: [], labels: [] };
  }
}

for (const [slug, { hero, sections = {} }] of Object.entries(GUIDE_CHARTS)) {
  test(`graphiques de ${slug}`, () => {
    const guide = GUIDES.find((g) => g.slug === slug);
    assert.ok(guide, "guide introuvable");
    assert.ok(!GUIDE_VISUALS[slug], "déjà illustré dans guideVisuals.ts");
    for (const lang of ["fr", "en"] as const) {
      const known: Set<string> = new Set(numbers(JSON.stringify(guide.text[lang])));
      for (const index of Object.keys(sections)) assert.ok(guide.text[lang].sections[Number(index)], `${lang} : pas de section ${index}`);
      for (const visual of [hero, ...Object.values(sections)]) {
        if (!visual) continue;
        const { texts, labels } = shown(visual, lang);
        assert.ok(texts.every((t) => t.trim() !== ""), `${lang} : texte vide`);
        assert.equal(new Set(labels).size, labels.length, `${lang} : libellés en double`);
        const unknown: string[] = texts.flatMap(numbers).filter((n) => n !== "0" && !known.has(n));
        assert.deepEqual(unknown, [], `${lang} : chiffres absents du guide`);
      }
    }
  });
}
