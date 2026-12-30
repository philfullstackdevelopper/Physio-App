// D'où vient une inscription kiné (Philippe, 2026-12-30) : type de site
// d'origine + première page vue. Jamais de nom, d'e-mail ni d'adresse complète.
//
// Rien n'est stocké sur l'appareil (promis dans la politique de
// confidentialité) : le navigateur connaît déjà le site d'origine
// (document.referrer) et l'adresse d'arrivée tant que la page n'est pas
// rechargée. Le résultat accompagne la création du compte chez Clerk
// (unsafeMetadata, ce qui survit au passage par Google), puis /signup/finalize
// le compte dans PostHog et l'efface du compte.
import { isTrackedPath, scrubText } from "./privacy.ts";

const SOURCES = ["google", "autre_moteur", "ia", "email", "reseau_social", "autre_site", "direct", "interne"] as const;
export type SignupSource = { source: (typeof SOURCES)[number]; site: string; page: string };

/** Réponses à la question facultative « Comment nous avez-vous connus ? ». */
export const HEARD_FROM = ["collegue", "recherche", "ia", "article", "video", "email", "appel", "autre"] as const;

const KINDS: [SignupSource["source"], RegExp][] = [
  ["ia", /(^|\.)(chatgpt|openai|perplexity|claude|copilot\.microsoft|gemini\.google|mistral)(\.|$)/],
  ["email", /(^|\.)(mail|outlook|webmail|gmail|com\.google\.android\.gm)(\.|$)|^(e-?mail|newsletter)$/],
  ["google", /(^|\.)google(\.[a-z]{2,3}){1,2}$|^google$|^com\.google\.android\.googlequicksearchbox$/],
  ["autre_moteur", /(^|\.)(bing|duckduckgo|ecosia|qwant|yahoo|search\.brave|startpage)(\.|$)/],
  ["reseau_social", /(^|\.)(facebook|instagram|linkedin|lnkd|youtube|tiktok|reddit|whatsapp|threads|x\.com|t\.co)(\.|$)/],
];

const SITE = /^[a-z0-9.-]{1,60}$/;

function kindOf(host: string): SignupSource["source"] {
  return KINDS.find(([, re]) => re.test(host))?.[0] ?? "autre_site";
}

function cleanPage(pathname: string): string {
  return isTrackedPath(pathname) ? scrubText(pathname).slice(0, 120) : "/";
}

export function classifySource(referrer: string, entryUrl: string): SignupSource {
  if (!URL.canParse(entryUrl)) return { source: "direct", site: "", page: "/" };
  const entry = new URL(entryUrl);
  const page = cleanPage(entry.pathname);
  const from = URL.canParse(referrer) ? new URL(referrer) : null;
  const own = !!from && from.host === entry.host;
  // Lien marqué (ChatGPT ajoute « ?utm_source=chatgpt.com ») : plus sûr que le site d'origine.
  const tag = (entry.searchParams.get("utm_medium") === "email" ? "email" : (entry.searchParams.get("utm_source") ?? "")).toLowerCase();
  if (SITE.test(tag)) return { source: kindOf(tag), site: tag, page };
  // Page rechargée en cours de visite : l'origine est perdue, on le dit.
  if (own) return { source: "interne", site: "", page: cleanPage(from.pathname) };
  const host = from?.hostname.toLowerCase().replace(/^www\./, "") ?? "";
  if (!SITE.test(host)) return { source: "direct", site: "", page };
  return { source: kindOf(host), site: host, page };
}

/** Navigateur seulement. null si la personne refuse la mesure (« Do Not Track »). */
export function readSignupSource(): SignupSource | null {
  try {
    if (navigator.doNotTrack === "1") return null;
    const nav = performance.getEntriesByType("navigation")[0];
    return classifySource(document.referrer, nav?.name || window.location.href);
  } catch {
    return null;
  }
}

/** Relu par le serveur : la valeur vient du navigateur, on n'accepte que ce qui a la bonne forme. */
export function parseSignupSource(raw: unknown): SignupSource | null {
  if (!raw || typeof raw !== "object") return null;
  const { source, site, page } = raw as Record<string, unknown>;
  const known = SOURCES.find((s) => s === source);
  if (!known) return null;
  return {
    source: known,
    site: typeof site === "string" && SITE.test(site) ? site : "",
    page: typeof page === "string" && /^\/[\w\-/:]*$/.test(page) ? cleanPage(page) : "/",
  };
}

export function parseHeardFrom(raw: unknown): (typeof HEARD_FROM)[number] | "sans_reponse" {
  return HEARD_FROM.find((h) => h === raw) ?? "sans_reponse";
}
