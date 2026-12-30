import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { parse, TYPE, type MessageFormatElement } from "@formatjs/icu-messageformat-parser";
import { LOCALES, READY_LOCALES } from "../../i18n/locales.ts";

// Garde-fou des traductions : une langue peut être en cours (visible seulement
// en aperçu), mais jamais avec une clé inventée, une variable {perdue} ou une
// balise <cassée>. Une langue visible par tous doit être complète.

const AREAS = ["common", "home", "auth", "legal", "patient", "dashboard", "billing", "exercise", "admin", "demo"];
// L'espace d'administration n'est vu que par Philippe : pas à traduire.
const OPTIONAL_AREAS = new Set(["admin"]);
// Pages publiées en français et en anglais seulement (aucune adresse /de, /nl, /ja).
const FR_EN_ONLY = /^productHub\./;

const read = (p: string) => JSON.parse(readFileSync(new URL(`../../${p}`, import.meta.url), "utf8"));
const exists = (p: string) => existsSync(new URL(`../../${p}`, import.meta.url));

function flatten(o: unknown, prefix = "", out: Record<string, string> = {}): Record<string, string> {
  if (typeof o === "string") out[prefix] = o;
  else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) flatten(v, prefix ? `${prefix}.${k}` : k, out);
  return out;
}

/** Variables et balises d'un texte ICU, sans compter les répétitions. */
function parts(text: string): string {
  const found = new Set<string>();
  const walk = (els: MessageFormatElement[]) => {
    for (const e of els) {
      if (e.type === TYPE.literal || e.type === TYPE.pound) continue;
      found.add(e.type === TYPE.tag ? `<${e.value}>` : `{${e.value}}`);
      if (e.type === TYPE.tag) walk(e.children);
      if (e.type === TYPE.select || e.type === TYPE.plural) for (const o of Object.values(e.options)) walk(o.value);
    }
  };
  walk(parse(text));
  return [...found].sort().join(" ");
}

for (const locale of LOCALES.filter((l) => l !== "fr" && l !== "en")) {
  const ready = READY_LOCALES.includes(locale);
  test(`textes de l'interface : ${locale}`, () => {
    for (const area of AREAS) {
      const file = `messages/${locale}/${area}.json`;
      if (!exists(file)) {
        assert.ok(!ready || OPTIONAL_AREAS.has(area), `${file} manque alors que ${locale} est visible`);
        continue;
      }
      const en = flatten(read(`messages/en/${area}.json`));
      const own = flatten(read(file));
      for (const [key, text] of Object.entries(own)) {
        assert.ok(key in en, `${file} : clé inconnue ${key}`);
        assert.equal(parts(text), parts(en[key]), `${file} : variables ou balises différentes de l'anglais (${key})`);
      }
      if (ready && !OPTIONAL_AREAS.has(area)) {
        const missing = Object.keys(en).filter((k) => !(k in own) && !(area === "home" && FR_EN_ONLY.test(k)));
        assert.deepEqual(missing, [], `${file} : textes pas encore traduits`);
      }
    }
  });
  test(`contenu de la base : ${locale}`, () => {
    const file = `i18n/content/${locale}.json`;
    if (!exists(file)) return assert.ok(!ready, `${file} manque alors que ${locale} est visible`);
    const en = read("i18n/content/en.json");
    const own = read(file);
    assert.deepEqual(Object.keys(own).filter((k) => !(k in en)), [], `${file} : clés (texte français exact) inconnues`);
    if (ready) assert.deepEqual(Object.keys(en).filter((k) => !(k in own)), [], `${file} : incomplet`);
  });
}
