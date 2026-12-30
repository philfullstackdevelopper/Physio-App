// Lumière et bulle posées sur un vrai bouton : visite de la démo
// (components/DemoGuide.tsx) et premiers conseils du patient (components/FirstTip.tsx).

/** Marge du cadre autour du bouton, puis entre le cadre et la bulle (px). */
export const PAD = 6;
const GAP = 14;

const center = (r: DOMRect) => [r.left + r.width / 2, r.top + r.height / 2] as const;

/** Le bouton est-il vraiment sous le doigt (à l'écran, pas sous une fenêtre) ? */
export function reachable(el: Element) {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const hit = document.elementFromPoint(...center(r));
  return !!hit && el.contains(hit);
}

/** Place la bulle `b` et sa flèche `tip` près de `el`. `lowBottom` : bulle posée
 *  en bas de la fenêtre, à cette hauteur, pour laisser lire la liste. */
export function placeBubble(b: HTMLElement, tip: HTMLElement | null, el: Element, lowBottom: number | null = null) {
  const r = el.getBoundingClientRect();
  // Bulle : dessous, sinon dessus, sinon à côté ; toujours dans l'écran.
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const w = b.offsetWidth;
  const bh = b.offsetHeight;
  const clamp = (v: number, max: number) => Math.max(10, Math.min(v, max - 10));
  let x = clamp(r.left + r.width / 2 - w / 2, vw - w);
  let y: number;
  if (r.bottom + PAD + GAP + bh < vh - 10) y = r.bottom + PAD + GAP;
  else if (r.top - PAD - GAP - bh > 10) y = r.top - PAD - GAP - bh;
  else {
    y = clamp(r.top + r.height / 2 - bh / 2, vh - bh);
    x = r.left - PAD - GAP - w > 10 ? r.left - PAD - GAP - w : clamp(r.right + PAD + GAP, vw - w);
  }
  // Menu de gauche : à côté, pour ne pas cacher les autres rubriques.
  if (el.closest("aside,nav") && r.right < vw / 3 && r.right + PAD + GAP + w < vw - 10 && r.height < vh / 3) {
    x = r.right + PAD + GAP;
    y = clamp(r.top + r.height / 2 - bh / 2, vh - bh);
  }
  if (lowBottom !== null) y = clamp(lowBottom - bh - 12, vh - bh);
  b.style.transform = `translate(${x}px, ${y}px)`;
  // Flèche : sur le bord de la bulle tourné vers le bouton, si elle est juste à côté.
  if (!tip) return;
  const [cx, cy] = center(r);
  const near = (d: number) => d >= 0 && d <= PAD + GAP + 4;
  const along = (v: number, size: number) => Math.max(20, Math.min(v, size - 20)) - 6;
  const inX = cx > x + 10 && cx < x + w - 10;
  const inY = cy > y + 10 && cy < y + bh - 10;
  const spot = inX && near(y - r.bottom) ? [along(cx - x, w), -6]
    : inX && near(r.top - y - bh) ? [along(cx - x, w), bh - 6]
    : inY && near(r.left - x - w) ? [w - 6, along(cy - y, bh)]
    : inY && near(x - r.right) ? [-6, along(cy - y, bh)]
    : null;
  tip.style.display = spot ? "" : "none";
  if (spot) tip.style.transform = `translate(${spot[0]}px, ${spot[1]}px) rotate(45deg)`;
}
