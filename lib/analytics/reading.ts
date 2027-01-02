// Lecture des articles (Philippe, 2027-01-02 : « keep them reading »). Calculs
// purs de components/ReadingTracker.tsx, testés dans reading.test.ts.

/** Sans geste pendant ce temps, on considère que le visiteur n'est plus là. */
export const IDLE_MS = 45_000;

/** Part de l'article déjà passée à l'écran, de 0 à 100. `top` et `end` : haut
 *  et fin du texte, par rapport au haut de l'écran. */
export function readPercent(top: number, end: number, viewport: number): number {
  const height = end - top;
  if (height <= 0) return 0;
  return Math.round(Math.min(1, Math.max(0, (viewport - top) / height)) * 100);
}

/** Numéro de la partie atteinte : intertitres passés au-dessus des deux tiers de l'écran. */
export function sectionReached(headingTops: number[], viewport: number): number {
  return headingTops.filter((y) => y < viewport * 0.66).length;
}

/** Vrai si cette seconde compte comme du temps de lecture. */
export function isReading(visible: boolean, now: number, lastGesture: number): boolean {
  return visible && now - lastGesture < IDLE_MS;
}
