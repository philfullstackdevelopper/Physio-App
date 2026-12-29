// Charge les dessins d'exercices AVANT qu'on en ait besoin : la fenêtre
// « Choisir une séance » doit s'ouvrir avec toutes ses images déjà là
// (Philippe, 2026-12-29). File d'attente : quelques fichiers à la fois, pour ne
// jamais ralentir le reste de la page.
import { EXERCISE_ILLUSTRATION_MAP } from "@/lib/exercise/illustrationMap";
import { platformExerciseName } from "@/lib/exercise/exerciseNames";
import { EIGHT_FRAME_SLUGS } from "@/lib/exercise/illustrationFrames";

const AT_ONCE = 6;
const asked = new Set<string>();
// Images gardées en mémoire : le navigateur les réaffiche sans attendre.
const kept: HTMLImageElement[] = [];
const queue: string[] = [];
let running = 0;

function next() {
  while (running < AT_ONCE && queue.length) {
    const img = new Image();
    const done = () => {
      running--;
      next();
    };
    running++;
    img.onload = done;
    img.onerror = done;
    img.src = queue.shift()!;
    kept.push(img);
  }
}

/** `moving` : les images de l'animation ; sinon la seule image fixe. */
export function preloadDrawings(names: Iterable<string>, moving = false) {
  const wanted: string[] = [];
  for (const name of names) {
    const slug = EXERCISE_ILLUSTRATION_MAP[name] ?? EXERCISE_ILLUSTRATION_MAP[platformExerciseName(name)];
    if (!slug) continue;
    const files = !moving ? ["frame-1"] : EIGHT_FRAME_SLUGS.has(slug) ? [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `anim-${n}`) : ["frame-1", "frame-2", "frame-3"];
    for (const file of files) {
      const src = `/exercise-illustrations/${slug}/${file}.svg`;
      if (asked.has(src)) continue;
      asked.add(src);
      wanted.push(src);
    }
  }
  // La dernière demande passe devant : c'est ce qui est à l'écran.
  queue.unshift(...wanted);
  next();
}
