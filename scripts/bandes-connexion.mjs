// Page de connexion (components/LoginExerciseShowcase.tsx) : regroupe les 8
// dessins de chaque exercice dans UN seul fichier, les dessins côte à côte.
// Avant, la page contenait 417 images et en demandait 128 au serveur (audit
// vitesse du 2026-12-21). À relancer si l'un de ces dessins change :
//   node scripts/bandes-connexion.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SLUGS = [
  "glute-bridge",
  "doorway-chest-stretch",
  "torso-twist-stretch",
  "bodyweight-squat",
  "hamstring-stretch",
  "side-lying-hip-abduction",
  "seated-forward-fold-stretch",
  "step-up",
];

mkdirSync("public/login-showcase", { recursive: true });
for (const slug of SLUGS) {
  const frames = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
    const svg = readFileSync(`public/exercise-illustrations/${slug}/anim-${n}.svg`, "utf8");
    const viewBox = svg.match(/viewBox="([^"]+)"/)[1];
    const inner = svg.slice(svg.indexOf(">", svg.indexOf("<svg")) + 1, svg.lastIndexOf("</svg>"));
    if (/\bid="/.test(inner)) throw new Error(`${slug} : identifiants internes, risque de collision`);
    return `<svg x="${(n - 1) * 12.5}%" width="12.5%" height="100%" viewBox="${viewBox}">${inner}</svg>`;
  });
  // Pas de viewBox sur l'ensemble : chaque dessin garde ses proportions dans sa case.
  writeFileSync(`public/login-showcase/${slug}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">${frames.join("")}</svg>\n`);
}
