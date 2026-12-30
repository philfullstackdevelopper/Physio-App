import assert from "node:assert/strict";
import { test } from "node:test";
import { accountRel, outboundRel } from "./links.ts";

test("nofollow : connexion et inscription seulement", () => {
  for (const p of ["/login", "/login?x=1", "/signup", "/signup/kine", "/signup/patient", "/signup/kine#/?redirect_url=x"]) assert.equal(accountRel(p), "nofollow", p);
  for (const p of ["/", "/demo", "/demo/kine", "/tarifs", "/en/pricing", "/guides", "/guides/login-kine", "/signups", "/#liste-attente", "/kine?s=login"]) assert.equal(accountRel(p), undefined, p);
});

test("liens sortants : nofollow vers les concurrents, pas vers les sources", () => {
  assert.match(outboundRel("https://www.physitrack.com/pricing"), /nofollow/);
  assert.match(outboundRel("https://support.physitrack.com/x"), /nofollow/);
  for (const u of ["https://www.ameli.fr/x", "https://appines.fr/cabinet-liberal/remplacant", "https://pubmed.ncbi.nlm.nih.gov/1", "https://notphysitrack.com", "pas une adresse"]) assert.doesNotMatch(outboundRel(u), /nofollow/);
});
