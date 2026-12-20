import test from "node:test";
import assert from "node:assert/strict";
import { parseDraft } from "./sessionDraft.ts";

const now = 1_000_000_000_000;
const draft = { signature: "a|b", savedAt: now - 1000, idx: 1, phase: "exercise", setsDone: 2, results: {} };
const read = (d: unknown, signature = "a|b") => parseDraft(JSON.stringify(d), signature, 2, now);

test("reprend une séance récente", () => {
  assert.equal(read(draft)?.idx, 1);
});

test("ignore une séance trop vieille, modifiée ou illisible", () => {
  assert.equal(read({ ...draft, savedAt: now - 13 * 3600 * 1000 }), null);
  assert.equal(read(draft, "a|c"), null);
  assert.equal(read({ ...draft, idx: 2 }), null);
  assert.equal(read({ ...draft, phase: "finished" }), null);
  assert.equal(parseDraft("{", "a|b", 2, now), null);
});
