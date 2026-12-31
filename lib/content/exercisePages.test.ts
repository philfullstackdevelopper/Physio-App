import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { test } from "node:test";
import { EXERCISE_PAGES, EXERCISES_HUB } from "./exercisePages.ts";

const slugs = new Set(EXERCISE_PAGES.map((e) => e.slug));

test("fiches d'exercices : adresses et titres uniques", () => {
  assert.equal(slugs.size, EXERCISE_PAGES.length);
  assert.equal(new Set(EXERCISE_PAGES.map((e) => e.seoTitle)).size, EXERCISE_PAGES.length);
});

for (const e of [...EXERCISE_PAGES]) {
  test(`fiche ${e.slug}`, () => {
    // Google coupe un titre vers 60 signes et une description vers 160.
    assert.ok(e.seoTitle.length <= 60, `titre : ${e.seoTitle.length}`);
    assert.ok(e.description.length <= 160, `description : ${e.description.length}`);
    const file = `public/exercices-video/${e.video}`;
    assert.ok(existsSync(`${file}.jpg`));
    assert.ok(statSync(`${file}.mp4`).size < 1_600_000, "vidéo trop lourde");
    assert.equal(e.related.length, 3);
    for (const r of e.related) assert.ok(slugs.has(r) && r !== e.slug, r);
    // Aucune relecture par un kiné n'a eu lieu : la page ne doit pas le laisser croire.
    assert.doesNotMatch(JSON.stringify(e), /(relu|validé|vérifié) par/i);
  });
}

test("liste : titre et description à la bonne longueur", () => {
  assert.ok(EXERCISES_HUB.seoTitle.length <= 60 && EXERCISES_HUB.description.length <= 160);
});

test("chaque fiche est citée par au moins une autre", () => {
  const cited = new Set(EXERCISE_PAGES.flatMap((e) => e.related));
  assert.deepEqual([...slugs].filter((s) => !cited.has(s)), []);
});
