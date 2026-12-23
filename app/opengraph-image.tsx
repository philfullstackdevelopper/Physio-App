import { join } from "node:path";
import { readFile } from "node:fs/promises";

export const alt =
  "EasyPhysio : dessin d'un exercice de rééducation, une fente avant, en blanc sur fond bleu.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Image d'aperçu des liens partagés et des résultats de recherche (Google,
// LinkedIn, WhatsApp…). Refaite le 2026-12-23 (Philippe) : les moteurs de
// recherche la recadrent en carré au centre, ce qui coupait le texte de
// l'ancienne version. Le personnage tient donc entier dans le carré central
// (x de 285 à 915) et l'image n'a pas de texte hors logo : elle sert telle
// quelle aux pages françaises et anglaises.
const image = await readFile(join(process.cwd(), "public/brand/image-partage.png"));

export default function OpengraphImage() {
  return new Response(new Uint8Array(image), { headers: { "Content-Type": contentType } });
}
