import { test } from "node:test";
import assert from "node:assert/strict";
import { clerkAcceptUrl, inviteUrl } from "./inviteLink.ts";

const KEY = `pk_live_${btoa("clerk.easyphysio.fr$")}`;
const TICKET = "eyJhbGciOiJSUzI1NiJ9.eyJleHAiOjF9.abc_DEF-123";
const CLERK = `https://clerk.easyphysio.fr/v1/tickets/accept?ticket=${TICKET}`;

test("le lien de l'e-mail est à nous, et redonne exactement celui de Clerk", () => {
  const ours = inviteUrl(CLERK, "https://easyphysio.fr", KEY);
  assert.equal(ours, `https://easyphysio.fr/invitation?invite=${TICKET}`);
  assert.equal(clerkAcceptUrl(new URL(ours).searchParams.get("invite")!, KEY), CLERK);
});

test("adresse de Clerk d'une autre forme : gardée telle quelle", () => {
  for (const u of ["https://autre.fr/v1/tickets/accept?ticket=" + TICKET, CLERK + "&x=1", "https://clerk.easyphysio.fr/v2?ticket=" + TICKET, "n'importe quoi"]) {
    assert.equal(inviteUrl(u, "https://easyphysio.fr", KEY), u);
  }
});

test("un ticket trafiqué ne mène nulle part", () => {
  assert.equal(clerkAcceptUrl("https://pirate.fr/aaaaaaaaaaaaaaaaaaaa", KEY), null);
  assert.equal(clerkAcceptUrl(`${TICKET}&redirect_url=x`, KEY), null);
  assert.equal(clerkAcceptUrl(undefined, KEY), null);
  assert.equal(clerkAcceptUrl(TICKET, undefined), null);
});
