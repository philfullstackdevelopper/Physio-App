import { guideDrawingSrc } from "@/lib/content/guideDrawings";

// Dessins de la banque d'exercices utilisés comme images des guides.
// Décoratifs : le sujet du guide est dit par son titre, d'où alt="".

const FRAMES = [1, 2, 3, 4, 5, 6, 7, 8];

/** Dessin bleu en tête d'un guide ; le mouvement est joué deux fois, puis s'arrête. */
export function GuideFigure({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <div aria-hidden className={`guide-figure relative aspect-square ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={guideDrawingSrc(slug)} alt="" width={512} height={512} className="guide-figure-still absolute inset-0 h-full w-full" />
      {FRAMES.map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          src={guideDrawingSrc(slug, n)}
          alt=""
          width={512}
          height={512}
          fetchPriority="low"
          className="guide-figure-frame absolute inset-0 h-full w-full"
          style={{ animationDelay: `${1.2 + (n - 1) * 0.22}s` }}
        />
      ))}
    </div>
  );
}

/** Vignette d'un guide dans une liste : le même dessin, en bleu sur un aplat bleu clair. */
export function GuideTile({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <span aria-hidden className={`flex items-center justify-center overflow-hidden bg-[#dde8ff] ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={guideDrawingSrc(slug)} alt="" width={512} height={512} loading="lazy" className="h-[86%] w-auto" />
    </span>
  );
}
