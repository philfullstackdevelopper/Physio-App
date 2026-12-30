// Tâche planifiée Scalingo (cron.json, chaque matin) : contrôle que le site reste
// visible dans Google et dans les IA. Lit toutes les pages du plan du site,
// robots.txt, et quelques pages en se présentant comme les robots des IA.
// Un problème confirmé deux fois part sur le Discord de Philippe
// (DISCORD_ALERTS_WEBHOOK_URL) ; sans problème, un seul message, le lundi, qui
// prouve que le contrôle tourne toujours. Ne lit que des pages publiques.
//
// Essai sans rien envoyer : node scripts/cron-seo.mjs --dry-run
// Autre adresse : CRON_BASE_URL (les adresses du plan du site y sont ramenées).
import { AI_BOTS, alertText, internalPaths, isNoindex, pageProblems, robotsProblems, sitemapUrls } from "../lib/seo/healthCheck.ts";

const SITE = "https://easyphysio.fr";
const base = (process.env.CRON_BASE_URL || SITE).replace(/\/$/, "");
const dryRun = process.argv.includes("--dry-run");
const GOOGLE = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
// Pages à contrôler même si elles sortaient du plan du site par erreur.
const KEY_PATHS = ["/", "/en", "/de", "/nl", "/ja", "/kine", "/tarifs", "/fonctionnalites", "/a-propos", "/guides", "/demo", "/signup/kine"];
const HIDDEN_PATHS = ["/demo/kine"]; // patients fictifs : doit rester hors de Google
const MIN_PAGES = 190; // 216 au 2026-12-30 (72 pages département retirées exprès) ; en dessous, des pages ont disparu

const pathOf = (url) => new URL(url).pathname;

async function read(path, agent = GOOGLE) {
  try {
    const res = await fetch(base + path, { headers: { "user-agent": agent }, signal: AbortSignal.timeout(20_000) });
    return {
      status: res.status,
      html: await res.text(),
      robotsHeader: res.headers.get("x-robots-tag"),
      finalUrl: res.url.replace(base, SITE),
    };
  } catch {
    return { status: 0, html: "" };
  }
}

/** Quatre lectures à la fois : le site reste rapide pour les visiteurs. */
async function each(items, fn) {
  const queue = [...items];
  const out = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) out.push(...(await fn(queue.shift())));
  }));
  return out;
}

/** Un lien du site qui redirige ou ne mène nulle part : à corriger dans la page qui le contient. */
async function checkLink(path, from) {
  try {
    const { status } = await fetch(base + path, { method: "HEAD", redirect: "manual", headers: { "user-agent": GOOGLE }, signal: AbortSignal.timeout(20_000) });
    if (status < 300) return [];
    return [{ where: from, what: status < 400 ? `a un lien qui passe par une redirection (${path})` : `a un lien cassé (${path}, code ${status})` }];
  } catch {
    return [{ where: from, what: `a un lien qui ne répond pas (${path})` }];
  }
}

async function checkSite() {
  const [robots, sitemap] = await Promise.all([read("/robots.txt"), read("/sitemap.xml")]);
  const general = robotsProblems(robots.status, robots.html).map((what) => ({ where: "Tout le site", what }));
  const listed = sitemap.status === 200 ? sitemapUrls(sitemap.html).map(pathOf) : [];
  if (sitemap.status !== 200) general.push({ where: "/sitemap.xml", what: `ne répond pas correctement (code ${sitemap.status})` });
  else if (listed.length < MIN_PAGES) general.push({ where: "/sitemap.xml", what: `ne liste plus que ${listed.length} pages` });
  const paths = [...new Set([...KEY_PATHS, ...listed])];

  const linked = new Map(); // adresse citée → première page qui la cite
  const pages = await each(paths, async (path) => {
    const a = await read(path);
    for (const p of a.status === 200 ? internalPaths(a.html) : []) if (!linked.has(p)) linked.set(p, path);
    return pageProblems(SITE + path, a).map((what) => ({ where: path, what }));
  });
  // Les pages du plan du site viennent d'être lues : restent les autres liens.
  const links = await each([...linked].filter(([p]) => !paths.includes(p)), ([p, from]) => checkLink(p, from));
  const hidden = await each(HIDDEN_PATHS, async (path) => {
    const a = await read(path);
    return a.status === 200 && !isNoindex(a) ? [{ where: path, what: "devrait rester cachée de Google (patients fictifs)" }] : [];
  });

  // Les IA doivent recevoir la même page que Google, pas un refus ni une page vide.
  const reference = await read("/");
  const bots = await each(AI_BOTS.filter((b) => b !== "Google-Extended"), async (bot) => {
    const a = await read("/", `Mozilla/5.0 (compatible; ${bot}/1.0)`);
    const ok = a.status === 200 && a.html.length > reference.html.length * 0.8;
    return ok ? [] : [{ where: "/", what: `n'est plus lisible par ${bot} (code ${a.status})` }];
  });
  return { count: paths.length, problems: [...general, ...pages, ...links, ...hidden, ...bots] };
}

async function discord(text) {
  const url = process.env.DISCORD_ALERTS_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: "EasyPhysio", content: text, allowed_mentions: { parse: [] } }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

let result = await checkSite();
if (result.problems.length) {
  // Une mise en ligne ou une coupure de quelques secondes ne doit pas alerter :
  // on ne garde que ce qui est encore là au second passage.
  await new Promise((r) => setTimeout(r, Number(process.env.SEO_RETRY_MS ?? 120_000)));
  const first = new Set(result.problems.map((p) => p.where + p.what));
  const second = await checkSite();
  result = { count: second.count, problems: second.problems.filter((p) => first.has(p.where + p.what)) };
}

const text = alertText(result.problems, result.count);
console.log(`[seo] ${text}`);
const monday = new Date().getUTCDay() === 1;
if (!dryRun && (result.problems.length || monday || process.argv.includes("--send"))) {
  if (!(await discord(text))) {
    console.error("[seo] message Discord impossible à envoyer");
    process.exitCode = 1;
  }
}
