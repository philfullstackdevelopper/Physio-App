import assert from "node:assert/strict";
import { test } from "node:test";
import { GUIDES } from "./guides.ts";
import { RELATED_GROUPS, relatedGuides } from "./relatedGuides.ts";

const all = GUIDES.map((g) => g.slug);

test("chaque guide est dans un groupe, et un seul", () => {
  const grouped = RELATED_GROUPS.flatMap((g) => g.slugs);
  assert.deepEqual([...grouped].sort(), [...all].sort());
});

test("chaque guide propose et reçoit au moins 4 liens, jamais vers lui-même", () => {
  const received = new Map<string, number>();
  for (const s of all) {
    const r = relatedGuides(s);
    assert.ok(r.length >= 4, `${s} : ${r.length}`);
    assert.equal(new Set(r).size, r.length);
    assert.ok(!r.includes(s));
    for (const x of r) received.set(x, (received.get(x) ?? 0) + 1);
  }
  for (const s of all) assert.ok((received.get(s) ?? 0) >= 4, `${s} reçoit ${received.get(s)}`);
});
