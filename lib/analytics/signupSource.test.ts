import { test } from "node:test";
import assert from "node:assert/strict";
import { classifySource, parseHeardFrom, parseSignupSource } from "./signupSource.ts";
import { scrubEvent } from "./privacy.ts";

const SITE = "https://easyphysio.fr";

test("origine : le type de site, son nom et la première page", () => {
  const cases: [string, string, string, string, string][] = [
    ["https://www.google.com/", "/guides/salaire-kine", "google", "google.com", "/guides/salaire-kine"],
    ["https://www.google.co.uk/", "/en", "google", "google.co.uk", "/en"],
    ["https://mail.google.com/", "/", "email", "mail.google.com", "/"],
    ["https://gemini.google.com/", "/", "ia", "gemini.google.com", "/"],
    ["", "/?utm_source=chatgpt.com", "ia", "chatgpt.com", "/"],
    ["https://www.bing.com/search?q=x", "/tarifs", "autre_moteur", "bing.com", "/tarifs"],
    ["https://appines.fr/guide/x", "/", "autre_site", "appines.fr", "/"],
    ["https://t.co/x", "/", "reseau_social", "t.co", "/"],
    ["https://netflix.com/", "/", "autre_site", "netflix.com", "/"],
    ["", "/demo", "direct", "", "/demo"],
    [`${SITE}/tarifs?x=1`, "/signup/kine", "interne", "", "/tarifs"],
  ];
  for (const [ref, entry, source, site, page] of cases) assert.deepEqual(classifySource(ref, SITE + entry), { source, site, page }, `${ref} ${entry}`);
});

test("origine : jamais une adresse privée ni un e-mail", () => {
  assert.equal(classifySource(`${SITE}/invitation/secret`, `${SITE}/signup/kine`).page, "/");
  assert.equal(classifySource("", `${SITE}/?utm_source=marie@exemple.fr`).site, "");
});

test("valeur reçue du navigateur : refusée si la forme n'est pas la bonne", () => {
  assert.equal(parseSignupSource(undefined), null);
  assert.equal(parseSignupSource({ source: "pirate" }), null);
  assert.deepEqual(parseSignupSource({ source: "google", site: "<b>", page: "/patient/x" }), { source: "google", site: "", page: "/" });
  assert.equal(parseHeardFrom("collegue"), "collegue");
  assert.equal(parseHeardFrom("n'importe quoi"), "sans_reponse");
});

test("vitesse : chiffres seulement, pages publiques seulement", () => {
  const props = (path: string) => ({ properties: { $current_url: SITE + path, $web_vitals_LCP_value: 1200, $web_vitals_LCP_event: { $current_url: SITE + path } } });
  const e = scrubEvent(props("/guides"), "/guides")!;
  assert.equal(e.properties.$web_vitals_LCP_value, 1200);
  assert.equal("$web_vitals_LCP_event" in e.properties, false);
  assert.equal(scrubEvent(props("/dashboard"), "/guides"), null);
  assert.equal(scrubEvent(props("/patient"), "/guides"), null);
});
