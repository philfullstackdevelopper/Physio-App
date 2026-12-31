import { test } from "node:test";
import assert from "node:assert/strict";
import { homeCookieValue, homeFromCookie } from "./homeCookie.ts";

test("l'espace retenu ne vaut que pour le même compte", () => {
  const patient = homeCookieValue("user_a", "/patient")!;
  assert.equal(homeFromCookie(patient, "user_a"), "/patient");
  assert.equal(homeFromCookie(patient, "user_b"), null);
  assert.equal(homeFromCookie(homeCookieValue("user_b", "/dashboard")!, "user_b"), "/dashboard");
});

test("rien n'est retenu hors des deux accueils, ni accepté s'il est inventé", () => {
  assert.equal(homeCookieValue("user_a", "/connection-error?next=/apres-connexion"), null);
  assert.equal(homeCookieValue(null, "/patient"), null);
  assert.equal(homeFromCookie("//autre-site.com.user_a", "user_a"), null);
  assert.equal(homeFromCookie(undefined, "user_a"), null);
});
