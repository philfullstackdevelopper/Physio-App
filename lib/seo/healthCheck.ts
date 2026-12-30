// Contrôle quotidien du référencement (2026-12-29) : règles pures, sans réseau,
// testées dans healthCheck.test.ts. Le passage lui-même (lecture des pages,
// alerte Discord) est dans scripts/cron-seo.mjs, lancé par cron.json.

import { isAccountPath } from "./links.ts";

export type PageAnswer = { status: number; html: string; robotsHeader?: string | null; finalUrl?: string };

const decode = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&[a-z0-9#]+;/gi, "x").replace(/\s+/g, " ").trim();
const sameUrl = (a: string, b: string) => a.replace(/\/$/, "") === b.replace(/\/$/, "");

/** Balises <meta name="…"> et <link rel="…">, quel que soit l'ordre des attributs. */
function tagValue(html: string, tag: string, key: string, name: string, value: string): string | null {
  for (const [t] of html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))) {
    if (!new RegExp(`\\b${key}="${name}"`, "i").test(t)) continue;
    return t.match(new RegExp(`\\b${value}="([^"]*)"`, "i"))?.[1] ?? "";
  }
  return null;
}

export function isNoindex(a: PageAnswer): boolean {
  const metas = ["robots", "googlebot"].map((n) => tagValue(a.html, "meta", "name", n, "content") ?? "");
  return /\b(noindex|none)\b/i.test([...metas, a.robotsHeader ?? ""].join(","));
}

/** Problèmes d'une page qui doit être visible dans Google (toutes celles du plan du site). */
export function pageProblems(url: string, a: PageAnswer): string[] {
  if (a.status !== 200) return [a.status ? `ne répond pas correctement (code ${a.status})` : "ne répond pas"];
  if (a.finalUrl && !sameUrl(a.finalUrl, url)) return [`renvoie vers ${a.finalUrl}`];
  const out: string[] = [];
  if (isNoindex(a)) out.push("est cachée de Google (noindex)");
  const head = a.html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  if (!decode(head)) out.push("n'a plus de titre");
  const description = decode(tagValue(a.html, "meta", "name", "description", "content") ?? "");
  if (!description) out.push("n'a plus de description");
  else if (description.length > 160) out.push("a une description trop longue (plus de 160 caractères)");
  if (![...a.html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].some((m) => decode(m[1]))) out.push("n'a plus de titre principal (h1)");
  const canonical = tagValue(a.html, "link", "rel", "canonical", "href");
  if (!canonical) out.push("n'a plus d'adresse de référence (canonical)");
  else if (!sameUrl(canonical, url)) out.push(`désigne une autre adresse de référence : ${canonical}`);
  if (/<link\b[^>]*\bhreflang=/i.test(a.html) && !/<link\b[^>]*\bhreflang="x-default"/i.test(a.html)) out.push("n'indique plus la page à montrer aux autres pays (x-default)");
  if (/"@type":"(?:SoftwareApplication|MobileApplication|WebApplication)"/.test(a.html) && !/"aggregateRating"/.test(a.html)) out.push("se déclare comme application sans note d'utilisateurs");
  // Un lien resté en code (« [texte](/adresse) ») se voit tel quel par le visiteur.
  const raw = a.html.replace(/<script\b[\s\S]*?<\/script>/gi, "").match(/\[[^\]<>]{1,120}\]\(\/[^)\s<>]*\)/);
  if (raw) out.push(`montre un lien en code : ${raw[0]}`);
  // Les pages de connexion et d'inscription peuvent se citer entre elles.
  if (!isAccountPath(new URL(url).pathname) && anchors(a.html).some((l) => isAccountPath(l.href) && !/\bnofollow\b/.test(l.rel))) out.push("a un lien de connexion ou d'inscription sans « nofollow »");
  return out;
}

/** Liens <a> d'une page : adresse et « rel ». */
function anchors(html: string): { href: string; rel: string }[] {
  return [...html.matchAll(/<a\b[^>]*>/gi)].flatMap(([t]) => {
    const href = t.match(/\bhref="([^"]*)"/i)?.[1];
    return href ? [{ href: href.replace(/&amp;/g, "&"), rel: t.match(/\brel="([^"]*)"/i)?.[1] ?? "" }] : [];
  });
}

/** Adresses du site citées par une page, sans les espaces privés ni les comptes. */
export function internalPaths(html: string): string[] {
  const paths = anchors(html).map((l) => l.href.split(/[#?]/)[0]).filter((h) => h.startsWith("/") && !h.startsWith("//"));
  return [...new Set(paths)].filter((p) => !isAccountPath(p) && !/^\/(?:patient|dashboard|admin|api|forgot-password)(?:\/|$)/.test(p));
}

export const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"];

/** Un groupe de robots.txt interdit-il tout le site à ce robot ? */
export function blockedByRobots(robots: string, bot: string): boolean {
  const groups: { agents: string[]; rules: string[] }[] = [];
  let open = false;
  for (const raw of robots.split(/\r?\n/)) {
    const m = raw.replace(/#.*/, "").match(/^\s*(user-agent|allow|disallow)\s*:\s*(.*?)\s*$/i);
    if (!m) continue;
    const key = m[1].toLowerCase();
    if (key === "user-agent") {
      if (!open) groups.push({ agents: [], rules: [] });
      groups[groups.length - 1].agents.push(m[2].toLowerCase());
      open = true;
    } else {
      open = false;
      groups[groups.length - 1]?.rules.push(`${key}:${m[2]}`);
    }
  }
  const own = groups.filter((g) => g.agents.includes(bot.toLowerCase()));
  const used = own.length ? own : groups.filter((g) => g.agents.includes("*"));
  const rules = used.flatMap((g) => g.rules);
  return rules.some((r) => r === "disallow:/" || r === "disallow:/*") && !rules.includes("allow:/");
}

export function robotsProblems(status: number, robots: string): string[] {
  if (status !== 200) return [`robots.txt ne répond pas correctement (code ${status})`];
  const out = ["Googlebot", "Bingbot", ...AI_BOTS]
    .filter((b) => blockedByRobots(robots, b))
    .map((b) => `robots.txt interdit le site à ${b}`);
  if (!/^\s*sitemap\s*:/im.test(robots)) out.push("robots.txt n'indique plus le plan du site");
  return out;
}

export const sitemapUrls = (xml: string) => [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

/** Message pour Philippe : regroupe les pages qui ont le même problème. */
export function alertText(problems: { where: string; what: string }[], pages: number): string {
  if (!problems.length) return `Référencement : tout va bien. ${pages} pages contrôlées, visibles par Google et par les IA.`;
  const groups = new Map<string, string[]>();
  for (const { where, what } of problems) groups.set(what, [...(groups.get(what) ?? []), where]);
  const lines = [...groups].slice(0, 8).map(([what, where]) => {
    const more = where.length > 3 ? ` et ${where.length - 3} autres` : "";
    return `- ${where.slice(0, 3).join(", ")}${more} : ${what}`;
  });
  if (groups.size > 8) lines.push(`- et ${groups.size - 8} autres types de problèmes`);
  return `Référencement : problème à regarder (${pages} pages contrôlées)\n${lines.join("\n")}`.slice(0, 1800);
}
