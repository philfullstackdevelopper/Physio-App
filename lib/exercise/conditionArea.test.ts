import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { conditionAreaByName } from "./conditionArea.ts";

const json = (path: string) => JSON.parse(readFileSync(new URL(`../../${path}`, import.meta.url), "utf8"));

test("les 50 pathologies sont classées, sous leur nom exact, dans toutes les langues", () => {
  const zones = Object.keys(json("messages/fr/exercise.json").bodyParts);
  assert.equal(conditionAreaByName(new Map()).size, 50);
  const en = json("i18n/content/en.json");
  for (const name of conditionAreaByName(new Map()).keys()) assert.ok(en[name], `nom absent de en.json : ${name}`);
  for (const lang of ["en", "de", "nl", "ja"]) {
    const map = conditionAreaByName(new Map(Object.entries({ ...en, ...json(`i18n/content/${lang}.json`) })));
    assert.equal(map.size, 50, lang);
    for (const slug of map.values()) assert.ok(zones.includes(slug), slug);
  }
});

test("la sciatique est au dos, pas au genou", () => {
  assert.equal(conditionAreaByName(new Map()).get("Sciatique"), "dos-lombaires");
  assert.equal(conditionAreaByName(new Map([["Sciatique", "Sciatica"]])).get("Sciatica"), "dos-lombaires");
});
