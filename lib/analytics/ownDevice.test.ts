import { test } from "node:test";
import assert from "node:assert/strict";
import { isTestBrowser, requestedChoice } from "./ownDevice.ts";

test("navigateurs de test reconnus, vrais visiteurs comptés", () => {
  const chrome = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36";
  assert.equal(isTestBrowser(chrome, false), false);
  assert.equal(isTestBrowser(chrome, undefined), false);
  assert.equal(isTestBrowser(chrome, true), true);
  assert.equal(isTestBrowser(chrome.replace("Chrome/", "Claude/20.1 Chrome/"), false), true);
});

test("choix dans l'adresse", () => {
  assert.equal(requestedChoice("?mesure=non"), true);
  assert.equal(requestedChoice("?a=1&mesure=oui"), false);
  assert.equal(requestedChoice(""), null);
});
