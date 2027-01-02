import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEMO_MOMENTS, demoReturnHref, isDemoMoment, leaveDemo } from "./signupExit.ts";

test("inscription depuis la démo : un titre par moment, dans chaque langue", () => {
  for (const lang of ["fr", "en", "de", "nl", "ja"]) {
    const demo = JSON.parse(readFileSync(`messages/${lang}/demo.json`, "utf8"));
    for (const path of Object.values(DEMO_MOMENTS)) {
      const text = path.split(".").reduce((o, k) => o?.[k], demo);
      assert.equal(typeof text, "string", `${lang} ${path}`);
    }
  }
});

test("inscription depuis la démo : le retour ne sort jamais de la démo", () => {
  const store = new Map<string, string>();
  Object.assign(globalThis, {
    sessionStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) },
    window: { location: { pathname: "/en/demo/kine", search: "?ecran=fiche&patient=p8" } },
  });
  leaveDemo("hugo");
  assert.equal(store.get("inscription-suite"), "patient");
  assert.equal(demoReturnHref("hugo"), "/en/demo/kine?ecran=fiche&patient=p8");
  assert.equal(store.get("inscription-suite"), undefined);
  for (const bad of ["https://autre.com/demo/kine", "//autre.com", "/dashboard"]) {
    store.set("demo-retour", bad);
    assert.equal(demoReturnHref("hugo"), "/demo/kine");
  }
  assert.equal(demoReturnHref("finPatient"), "/demo/patient");
  assert.ok(!isDemoMoment("toString") && !isDemoMoment(["hugo"]) && isDemoMoment("hugo"));
});
