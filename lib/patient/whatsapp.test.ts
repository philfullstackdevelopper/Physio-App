import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { whatsappShareUrl } from "./whatsapp.ts";

test("le texte arrive intact dans WhatsApp (accents, &, retours à la ligne)", () => {
  const text = "Bonjour Zoé & co,\nvoici : https://easyphysio.fr/patient?a=1#b";
  const url = new URL(whatsappShareUrl(text));
  assert.equal(url.host, "wa.me");
  assert.equal(url.pathname, "/");
  assert.equal(url.searchParams.get("text"), text);
});

// Ces messages sortent de l'hébergement de santé : seulement le prénom et le lien.
test("e-mail et WhatsApp ne contiennent que le prénom et le lien, en français et en anglais", () => {
  for (const locale of ["fr", "en"]) {
    const n = JSON.parse(readFileSync(new URL(`../../messages/${locale}/dashboard.json`, import.meta.url), "utf8")).seanceNotice;
    const vars = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    assert.deepEqual(vars(n.subject), []);
    assert.deepEqual(vars(n.body), ["greeting", "url"]);
    assert.deepEqual(vars(n.helloName), ["name"]);
    assert.deepEqual(vars(n.whatsapp), ["greeting", "url"]);
  }
});
