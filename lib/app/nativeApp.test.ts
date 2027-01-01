import { test } from "node:test";
import assert from "node:assert/strict";
import { appPlaysOwnOpening, isAppPath, nativePlatformFromUserAgent, printModeFromUserAgent } from "./nativeApp.ts";

test("reconnaît l'appli iPhone et Android", () => {
  const base = "Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148";
  assert.equal(nativePlatformFromUserAgent(`${base} EasyPhysioApp/1.0.0 (ios)`), "ios");
  assert.equal(nativePlatformFromUserAgent(`Mozilla/5.0 (Linux; Android 16) EasyPhysioApp/1.2.3 (android)`), "android");
});

test("impression : navigateur, appli à partir de la 1.0.1, sinon rien", () => {
  assert.equal(printModeFromUserAgent("Mozilla/5.0 (iPhone) Safari/604.1"), "browser");
  assert.equal(printModeFromUserAgent("EasyPhysioApp/1.0.0 (ios)"), "none");
  assert.equal(printModeFromUserAgent("EasyPhysioApp/1.0.1 (ios)"), "app");
  assert.equal(printModeFromUserAgent("EasyPhysioApp/1.1.0 (android)"), "app");
  assert.equal(printModeFromUserAgent("EasyPhysioApp/2.0.0 (ios)"), "app");
});

test("un navigateur ordinaire n'est pas l'appli", () => {
  assert.equal(nativePlatformFromUserAgent("Mozilla/5.0 (iPhone) Safari/604.1"), null);
  assert.equal(nativePlatformFromUserAgent(null), null);
  assert.equal(nativePlatformFromUserAgent("EasyPhysioApp/1.0.0 (windows)"), null);
});

test("pages gardées dans l'appli, vitrine renvoyée vers l'espace", () => {
  assert.equal(isAppPath("/patient"), true);
  assert.equal(isAppPath("/patient/messages"), true);
  assert.equal(isAppPath("/dashboard/patients/abc"), true);
  assert.equal(isAppPath("/rejoindre/xyz"), true);
  assert.equal(isAppPath("/"), false);
  assert.equal(isAppPath("/demo"), false);
  assert.equal(isAppPath("/patientele"), false);
});

test("ouverture bleue jouée par l'appli à partir de la 1.0.2, par le site avant", () => {
  assert.equal(appPlaysOwnOpening("Mozilla/5.0 (iPhone) Safari/604.1"), false);
  assert.equal(appPlaysOwnOpening("EasyPhysioApp/1.0.1 (ios)"), false);
  assert.equal(appPlaysOwnOpening("EasyPhysioApp/1.0.2 (ios)"), true);
  assert.equal(appPlaysOwnOpening("EasyPhysioApp/1.1.0 (android)"), true);
});
