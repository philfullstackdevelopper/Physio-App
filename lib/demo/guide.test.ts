import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { GUIDE, guideCount, guideHasNext, type GuideSide } from "./guide.ts";

const SIDES: GuideSide[] = ["kine", "patient"];

test("visite de la démo : 6 étapes au plus par chapitre", () => {
  for (const side of SIDES)
    for (let i = 0; i < GUIDE[side].length; i++) {
      const { n, total } = guideCount(side, i);
      assert.ok(total >= 2 && total <= 6, `${side} ${GUIDE[side][i].id} : ${total}`);
      assert.ok(n >= 1 && n <= total);
    }
});

test("visite de la démo : le compteur repart à 1 au deuxième chapitre", () => {
  const watch = GUIDE.kine.findIndex((s) => s.id === "watch");
  assert.deepEqual(guideCount("kine", watch), { n: 1, total: 5 });
  assert.ok(guideHasNext("kine", watch - 1));
  const invite = GUIDE.kine.findIndex((s) => s.id === "invite");
  assert.deepEqual(guideCount("kine", invite), { n: 1, total: 2 });
  assert.ok(guideHasNext("kine", invite - 1));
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
    for (const card of ["kineFirst", "kineSecond"])
      for (const k of ["title", "text", "next"]) assert.ok(guide.end[card][k], `${lang} ${card}.${k}`);
  }
});
