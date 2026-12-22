import { test } from "node:test";
import assert from "node:assert/strict";
import { parseInviteCookie } from "./inviteCookie.ts";

test("code d'invitation : 32 caractères hexadécimaux, rien d'autre", () => {
  const ok = "0123456789abcdef0123456789abcdef";
  assert.equal(parseInviteCookie(ok), ok);
  assert.equal(parseInviteCookie(ok.toUpperCase()), null);
  assert.equal(parseInviteCookie(`${ok}0`), null);
  assert.equal(parseInviteCookie("' or 1=1"), null);
  assert.equal(parseInviteCookie(""), null);
  assert.equal(parseInviteCookie(undefined), null);
});
