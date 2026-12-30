import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GUIDE, guideCount, guideHasNext, type GuideSide } from "./guide.ts";

const SIDES: GuideSide[] = ["kine", "patient"];

test("visite de la démo : 4 à 6 étapes par chapitre", () => {
  for (const side of SIDES)
    for (let i = 0; i < GUIDE[side].length; i++) {
      const { n, total } = guideCount(side, i);
      assert.ok(total >= 4 && total <= 6, `${side} ${GUIDE[side][i].id} : ${total}`);
      assert.ok(n >= 1 && n <= total);
    }
});

test("visite de la démo : le compteur repart à 1 au deuxième chapitre", () => {
  const watch = GUIDE.kine.findIndex((s) => s.id === "watch");
  assert.deepEqual(guideCount("kine", watch), { n: 1, total: 5 });
  assert.ok(guideHasNext("kine", watch - 1));
  assert.ok(!guideHasNext("kine", GUIDE.kine.length - 1));
});

test("visite de la démo : un texte par étape, dans chaque langue", () => {
  for (const lang of ["fr", "en", "de", "nl", "ja"]) {
    const { guide } = JSON.parse(readFileSync(`messages/${lang}/demo.json`, "utf8"));
    for (const side of SIDES)
      for (const s of GUIDE[side]) {
        assert.ok(guide[side][s.id], `${lang} ${side}.${s.id}`);
        if (s.detour) assert.ok(guide[side][s.detour], `${lang} ${side}.${s.detour}`);
      }
    assert.ok(guide.end.kineFirst.title && guide.end.kineFirst.text && guide.end.kineFirst.next, lang);
  }
});
