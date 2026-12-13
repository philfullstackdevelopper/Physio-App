import test from "node:test";
import assert from "node:assert/strict";
import { ignoreRedirect } from "./ignoreRedirect.ts";

test("un redirect n'est pas une erreur", async () => {
  await ignoreRedirect(Promise.reject(Object.assign(new Error("NEXT_REDIRECT"), { digest: "NEXT_REDIRECT;push;/dashboard;307;" })));
  await ignoreRedirect(undefined);
});
test("une vraie erreur remonte toujours", async () => {
  await assert.rejects(ignoreRedirect(Promise.reject(new Error("base de données"))), /base de données/);
  await assert.rejects(ignoreRedirect(Promise.reject(Object.assign(new Error("404"), { digest: "NEXT_HTTP_ERROR_FALLBACK;404" }))));
});
