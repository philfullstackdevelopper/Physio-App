import { test } from "node:test";
import assert from "node:assert/strict";
import { clerkStepFor, internalRedirect, toLoginError } from "./loginErrors.ts";

const api = (code: string, meta = {}, status = 422) => ({ status, errors: [{ code, meta }] });

test("les refus courants ont leur message", () => {
  assert.deepEqual(toLoginError(api("form_identifier_not_found")), { key: "notFound" });
  assert.deepEqual(toLoginError(api("form_password_incorrect")), { key: "password" });
  assert.deepEqual(toLoginError(api("form_password_pwned")), { key: "compromised" });
  assert.deepEqual(toLoginError(api("too_many_requests", {}, 429)), { key: "tooMany" });
  assert.deepEqual(toLoginError(api("autre_chose")), { key: "generic" });
});

test("compte bloqué : durée en minutes, arrondie au-dessus", () => {
  assert.deepEqual(toLoginError(api("user_locked", { lockoutExpiresInSeconds: 3541 })), { key: "locked", minutes: 60 });
  assert.deepEqual(toLoginError(api("user_locked")), { key: "locked", minutes: 60 });
});

test("pas de réponse : problème de réseau", () => {
  assert.deepEqual(toLoginError(new TypeError("Failed to fetch")), { key: "network" });
});

test("chaque suite inhabituelle a son écran Clerk", () => {
  assert.equal(clerkStepFor("needs_client_trust"), "/login/client-trust");
  assert.equal(clerkStepFor("needs_second_factor"), "/login/factor-two");
  assert.equal(clerkStepFor(null), null);
});

test("redirect_url : jamais vers un autre site", () => {
  const o = "https://easyphysio.fr";
  assert.equal(internalRedirect("/cabinet/abc?x=1", o), "/cabinet/abc?x=1");
  assert.equal(internalRedirect("https://easyphysio.fr/cabinet/abc", o), "/cabinet/abc");
  for (const bad of ["https://evil.com/a", "//evil.com", "/\\evil.com", "javascript:alert(1)", "https://easyphysio.fr.evil.com/", "", null])
    assert.equal(internalRedirect(bad, o), null, String(bad));
});
