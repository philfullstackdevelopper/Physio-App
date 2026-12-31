import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { GUIDES_MESSAGES, HOME_MESSAGES, KINE_MESSAGES, LOGIN_MESSAGES, PRICING_MESSAGES, ROOT_MESSAGES, SIGNUP_MESSAGES, STATS_MESSAGES, pickMessages } from "./clientMessages.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const read = (f: string) => readFileSync(f, "utf8");

function resolveImport(from: string, spec: string): string | null {
  const base = spec.startsWith("@/") ? join(ROOT, spec.slice(2)) : spec.startsWith(".") ? join(dirname(from), spec) : null;
  if (!base) return null;
  for (const f of [base, `${base}.tsx`, `${base}.ts`, join(base, "index.tsx"), join(base, "index.ts")])
    if (/\.tsx?$/.test(f) && existsSync(f) && statSync(f).isFile()) return f;
  return null;
}

/** Zones de textes lues côté navigateur par tout ce que ces fichiers importent. */
function clientNamespaces(entries: string[]): Map<string, string> {
  const found = new Map<string, string>();
  const seen = new Set<string>();
  const visit = (file: string, client: boolean) => {
    const src = read(file);
    const isClient = client || /^\s*(\/\/[^\n]*\n|\/\*[\s\S]*?\*\/|\s)*["']use client["']/.test(src);
    if (/^\s*(\/\/[^\n]*\n|\/\*[\s\S]*?\*\/|\s)*["']use server["']/.test(src)) return;
    const key = `${file}|${isClient}`;
    if (seen.has(key)) return;
    seen.add(key);
    if (isClient) {
      for (const m of src.matchAll(/useTranslations\(\s*(?:["'`]([^"'`]+)["'`])?\s*[),]/g)) found.set(m[1] ?? "(tout)", file.slice(ROOT.length + 1));
      assert.ok(!/useMessages\(/.test(src), `${file} : useMessages() non géré par ce test`);
    }
    for (const m of src.matchAll(/(?:from\s+|import\s+|import\(\s*)["']([^"']+)["']/g)) {
      const next = resolveImport(file, m[1]);
      if (next) visit(next, isClient);
    }
  };
  for (const e of entries) visit(join(ROOT, e), false);
  return found;
}

function pagesUnder(dir: string): string[] {
  return readdirSync(join(ROOT, dir), { recursive: true, encoding: "utf8" })
    .filter((f) => /(^|[\\/])(page|layout|error|not-found|loading)\.tsx$/.test(f))
    .map((f) => join(dir, f));
}

function assertCovered(entries: string[], allowed: readonly string[]) {
  const missing = [...clientNamespaces(entries)].filter(([ns]) => !allowed.some((a) => ns === a || ns.startsWith(`${a}.`)));
  assert.deepEqual(missing, [], "zones à ajouter dans lib/i18n/clientMessages.ts");
}

test("cadre général et pages sans cadre propre", () =>
  assertCovered(
    ["app/layout.tsx", "app/error.tsx", "app/not-found.tsx", ...["cgu", "confidentialite", "mentions-legales", "praticiens", "forgot-password", "retour-appli"].flatMap((d) => pagesUnder(`app/${d}`))],
    ROOT_MESSAGES,
  ));
test("accueil", () => assertCovered(["app/page.tsx"], HOME_MESSAGES));
test("page premier appel", () => assertCovered(pagesUnder("app/kine"), KINE_MESSAGES));
test("guides", () => assertCovered(pagesUnder("app/guides"), GUIDES_MESSAGES));
test("calculateurs intégrés", () => assertCovered(pagesUnder("app/embed"), GUIDES_MESSAGES));
test("logiciel d'exercices", () => assertCovered(pagesUnder("app/logiciel-exercices-kine"), GUIDES_MESSAGES));
test("fonctionnalités", () => assertCovered(pagesUnder("app/fonctionnalites"), GUIDES_MESSAGES));
test("pages par pays", () => assertCovered(pagesUnder("app/home-exercise-software"), GUIDES_MESSAGES));
test("pages par pays (français)", () => assertCovered(pagesUnder("app/logiciel-exercices-kine"), GUIDES_MESSAGES));
test("à propos", () => assertCovered(pagesUnder("app/a-propos"), GUIDES_MESSAGES));
test("fiches d'exercices", () => assertCovered(pagesUnder("app/exercices"), GUIDES_MESSAGES));
test("fiches patients", () => assertCovered(pagesUnder("app/fiches-patients"), GUIDES_MESSAGES));
test("presse", () => assertCovered(pagesUnder("app/presse"), GUIDES_MESSAGES));
test("tarifs", () => assertCovered(pagesUnder("app/tarifs"), PRICING_MESSAGES));
test("chiffres", () => assertCovered(pagesUnder("app/chiffres-kinesitherapeutes"), STATS_MESSAGES));
test("arrêt des rappels", () => assertCovered(pagesUnder("app/rappels"), ROOT_MESSAGES));
test("connexion", () => assertCovered(pagesUnder("app/login"), LOGIN_MESSAGES));
test("inscription", () => assertCovered(pagesUnder("app/signup"), SIGNUP_MESSAGES));

// Toute autre partie du site doit recevoir tous les textes : par ClerkShell ou
// par <ClientMessages> dans son cadre.
test("chaque partie du site a ses textes", () => {
  const handled = new Set(["chiffres-kinesitherapeutes", "cgu", "confidentialite", "mentions-legales", "praticiens", "forgot-password", "retour-appli", "guides", "embed"]);
  for (const d of readdirSync(join(ROOT, "app"), { withFileTypes: true })) {
    if (!d.isDirectory() || handled.has(d.name) || !pagesUnder(`app/${d.name}`).some((f) => f.endsWith("page.tsx"))) continue;
    const layout = join(ROOT, "app", d.name, "layout.tsx");
    assert.ok(existsSync(layout) && /<(ClerkShell|ClientMessages)\b/.test(read(layout)), `app/${d.name} : cadre sans textes`);
  }
});

test("pickMessages garde les zones demandées et rien d'autre", () => {
  const all = { home: { faq: { a: 1 }, plans: { b: 2 } }, common: { c: 3 }, admin: { d: 4 } };
  assert.deepEqual(pickMessages(all, ["common", "home.faq", "home.absent"]), { common: { c: 3 }, home: { faq: { a: 1 } } });
});
