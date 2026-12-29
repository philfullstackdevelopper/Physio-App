import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { GUIDES } from "./guides.ts";
import { guideDrawing } from "./guideDrawings.ts";

test("chaque guide a son propre dessin, et les 8 images du mouvement existent", () => {
  const seen = new Map<string, string>();
  for (const { slug } of GUIDES) {
    const drawing = guideDrawing(slug);
    assert.ok(!seen.has(drawing), `${slug} et ${seen.get(drawing)} ont le même dessin (${drawing}) : en choisir un autre dans guideDrawings.ts`);
    seen.set(drawing, slug);
    for (let i = 1; i <= 8; i++) {
      assert.ok(existsSync(`public/exercise-illustrations/${drawing}/anim-${i}.svg`), `image manquante : ${drawing}/anim-${i}.svg`);
    }
  }
});
