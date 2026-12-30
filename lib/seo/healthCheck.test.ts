import { test } from "node:test";
import assert from "node:assert/strict";
import { alertText, blockedByRobots, internalPaths, isNoindex, pageProblems, robotsProblems, sitemapUrls } from "./healthCheck.ts";

const URL_ = "https://easyphysio.fr/kine";
const good = `<html><head><title>Kiné</title><meta name="description" content="Texte"/><link rel="canonical" href="${URL_}"/></head><body><h1>Bonjour <b>vous</b></h1></body></html>`;
const page = (html: string, extra = {}) => ({ status: 200, html, ...extra });

test("une page saine n'a aucun problème", () => {
  assert.deepEqual(pageProblems(URL_, page(good, { finalUrl: `${URL_}/` })), []);
});

test("chaque panne est repérée", () => {
  const one = (html: string, extra = {}) => pageProblems(URL_, page(html, extra)).join("|");
  assert.match(one(good.replace("Kiné</title>", "</title>")), /plus de titre$/);
  assert.match(one(good.replace('content="Texte"', 'content=""')), /description/);
  assert.match(one(good.replace(/<h1>.*<\/h1>/, "<h1> </h1>")), /h1/);
  assert.match(one(good.replace(/<link[^>]*>/, "")), /canonical/);
  assert.match(one(good.replace(`href="${URL_}"`, 'href="https://easyphysio.fr"')), /autre adresse/);
  assert.match(one(good.replace("<title>", '<meta content="noindex, nofollow" name="robots"><title>')), /noindex/);
  assert.match(one(good, { robotsHeader: "noindex" }), /noindex/);
  assert.match(one(good, { status: 500 }), /500/);
  assert.match(one(good.replace('content="Texte"', `content="${"a".repeat(161)}"`)), /trop longue/);
  assert.match(one(good.replace("<title>", '<link rel="alternate" hrefLang="fr" href="x"/><title>')), /x-default/);
  assert.match(one(`${good}{"@type":"SoftwareApplication"}`), /sans note/);
  assert.match(one(`${good}<a class="b" href="/signup/kine">x</a>`), /nofollow/);
  assert.equal(one(`${good}<a rel="nofollow" href="/login">x</a><a href="/tarifs">y</a>`), "");
  assert.match(one(`${good}<th>[Prix](/tarifs)</th>`), /lien en code/);
  assert.equal(one(`${good}<script>[Prix](/tarifs)</script>`), "");
  assert.match(one("", { status: 0 }), /ne répond pas/);
  assert.match(one(good, { finalUrl: "https://easyphysio.fr/login" }), /renvoie vers/);
});

test("liens internes d'une page : ni comptes, ni espaces privés, ni doublons", () => {
  const html = '<a href="/tarifs#x">a</a><a href="/tarifs">b</a><a href="/login">c</a><a href="/patient/compte">d</a><a href="//x.fr">e</a><a href="https://x.fr">f</a>';
  assert.deepEqual(internalPaths(html), ["/tarifs"]);
});

test("index, follow n'est pas une page cachée", () => {
  assert.equal(isNoindex(page('<meta name="robots" content="index, follow">')), false);
});

test("robots.txt : blocage général ou d'un seul robot", () => {
  const ok = "User-Agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: https://easyphysio.fr/sitemap.xml";
  assert.deepEqual(robotsProblems(200, ok), []);
  assert.equal(blockedByRobots("User-agent: *\nDisallow: /", "GPTBot"), true);
  const onlyGpt = `${ok}\nUser-agent: GPTBot\nUser-agent: ClaudeBot\nDisallow: /`;
  assert.equal(blockedByRobots(onlyGpt, "GPTBot"), true);
  assert.equal(blockedByRobots(onlyGpt, "ClaudeBot"), true);
  assert.equal(blockedByRobots(onlyGpt, "Googlebot"), false);
  assert.equal(robotsProblems(200, "User-agent: *\nAllow: /").length, 1);
  assert.equal(robotsProblems(500, "").length, 1);
});

test("plan du site et message", () => {
  assert.deepEqual(sitemapUrls("<url><loc>https://a.fr/</loc></url><url><loc> https://a.fr/b </loc></url>"), ["https://a.fr/", "https://a.fr/b"]);
  assert.match(alertText([], 288), /tout va bien. 288/);
  const text = alertText(["/a", "/b", "/c", "/d", "/e"].map((where) => ({ where, what: "n'a plus de titre" })), 5);
  assert.match(text, /\/a, \/b, \/c et 2 autres : n'a plus de titre/);
});
