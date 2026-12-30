// =============================================================================
// ExerciseIllustration — per-exercise demonstration.
//
// When the exercise name has an entry in EXERCISE_ILLUSTRATION_MAP, renders
// the matching vendored illustration (public/exercise-illustrations/<slug>/) —
// three real motion frames. That set is derived from Everkinetic (CC BY-SA
// 4.0, see mentions-légales for attribution), hand-matched exercise by
// exercise — never auto-matched — because a wrong illustration would show a
// patient the wrong movement.
//
// Every other exercise renders an honest empty state rather than a generic
// pictogram: a shared "standing figure" or "lying figure" reused across
// dozens of unrelated exercises doesn't actually show anyone how to do the
// movement. No exercise here has instructor-uploaded media yet either — that
// upload path is still to be built.
// =============================================================================

import { ImageOff } from "lucide-react";
import { useTranslations } from "next-intl";
import { EXERCISE_ILLUSTRATION_MAP } from "@/lib/exercise/illustrationMap";
import { platformExerciseName } from "@/lib/exercise/exerciseNames";
import { EIGHT_FRAME_LOOP_SLUGS, EIGHT_FRAME_SLOW_SLUGS, EIGHT_FRAME_SLUGS } from "@/lib/exercise/illustrationFrames";

/** Real 3-frame vendored illustration for exercises matched in EXERCISE_ILLUSTRATION_MAP.
 *  The cross-fade keyframes (.ei-frame-*) live once in app/globals.css rather
 *  than being injected per instance — a workout screen renders several of
 *  these at once. */
function VendoredIllustration({
  slug,
  name,
  className,
  animate,
  still = "start",
  eager = false,
}: {
  slug: string;
  name: string;
  className: string;
  animate: boolean;
  still?: "start" | "middle";
  eager?: boolean;
}) {
  const t = useTranslations("exercise.illustration");
  if (!animate) {
    // « middle » : le dessin en plein mouvement (cartes « Séances prévues »,
    // Philippe 2026-11-02) — image 4 sur 8, ou 2 sur 3.
    const eightStill = EIGHT_FRAME_SLUGS.has(slug);
    const stillSrc =
      still === "middle"
        ? eightStill
          ? `/exercise-illustrations/${slug}/anim-4.svg`
          : `/exercise-illustrations/${slug}/frame-2.svg`
        : `/exercise-illustrations/${slug}/frame-1.svg`;
    // A single fixed frame — used where the movement doesn't need to be
    // demonstrated in motion, just recognized at a glance (e.g. a séance
    // card in a list).
    return (
      <div className={`relative ${className}`} role="img" aria-label={t("aria", { name })}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static local SVG, no next/image benefit */}
        <img
          src={stillSrc}
          alt=""
          width={512}
          height={512}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  // 8 dessins anim-1..8.svg (animation aller-retour, lib/exercise/illustrationFrames.ts)
  // ou les 3 dessins d'origine frame-1..3.svg en fondu.
  const eight = EIGHT_FRAME_SLUGS.has(slug);
  if (eight) {
    // Les 8 dessins côte à côte, dans une fenêtre qui n'en montre qu'un : une
    // seule animation par exercice au lieu de 8 (.ei8-strip, app/globals.css).
    const strip = EIGHT_FRAME_LOOP_SLUGS.has(slug) ? "ei8l-strip" : EIGHT_FRAME_SLOW_SLUGS.has(slug) ? "ei8s-strip" : "ei8-strip";
    return (
      <div className={`relative ${className}`} role="img" aria-label={t("aria", { name })}>
        <div className="absolute inset-0 overflow-hidden">
          <div className={`${strip} flex h-full w-full`}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((frame) => (
              // eslint-disable-next-line @next/next/no-img-element -- static local SVG, no next/image benefit
              <img
                key={frame}
                // Le premier dessin d'abord, la suite du mouvement ensuite : chaque
                // exercice s'affiche sans attendre ses 8 images (Philippe, 2026-12-29).
                fetchPriority={frame === 1 ? undefined : "low"}
                src={`/exercise-illustrations/${slug}/anim-${frame}.svg`}
                alt=""
                width={512}
                height={512}
                loading={eager ? "eager" : "lazy"}
                decoding={eager ? "sync" : "async"}
                className="h-full w-full max-w-none shrink-0 object-contain"
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`relative ${className}`} role="img" aria-label={t("aria", { name })}>
      {[1, 2, 3].map((frame) => (
        // eslint-disable-next-line @next/next/no-img-element -- static local SVG, no next/image benefit
        <img
          key={frame}
          fetchPriority={frame === 1 ? undefined : "low"}
          src={`/exercise-illustrations/${slug}/frame-${frame}.svg`}
          alt=""
          width={512}
          height={512}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          className={`ei-frame-${frame} absolute inset-0 h-full w-full object-contain`}
        />
      ))}
    </div>
  );
}

/** Honest placeholder for exercises with no real demonstration yet. */
function NoIllustration({ name, className }: { name: string; className: string }) {
  // Petite vignette (hauteur Tailwind ≤ h-16, ex. listes d'exercices en
  // 28-40 px) : icône seule — le texte « Démonstration à venir » débordait de
  // la case (Philippe, 2026-10-02).
  const t = useTranslations("exercise.illustration");
  const h = className.match(/(?:^|\s)h-(\d+)(?:\s|$)/);
  const small = h !== null && Number(h[1]) <= 16;
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      role="img"
      aria-label={t("noneAria", { name })}
    >
      <div className="flex flex-col items-center gap-1.5 text-slate-300">
        <ImageOff className={small ? "h-4 w-4" : "h-6 w-6"} strokeWidth={1.75} />
        {!small && <span className="text-xs text-slate-400">{t("comingSoon")}</span>}
      </div>
    </div>
  );
}

export default function ExerciseIllustration({
  name,
  className = "h-28 w-full text-blue-600",
  animate = true,
  still,
  drawingOf,
  eager,
}: {
  name: string;
  /** Démo : nom de l'exercice de la banque dont on emprunte le dessin (sinon : `name`). */
  drawingOf?: string;
  className?: string;
  /** false renders a single fixed frame instead of the cross-fading 3-frame loop. */
  animate?: boolean;
  /** Image fixe montrée quand animate=false : début (défaut) ou plein mouvement. */
  still?: "start" | "middle";
  /** Image fixe déjà chargée d'avance (lib/exercise/preloadDrawings.ts) : affichée aussitôt. */
  eager?: boolean;
}) {
  // Nom affiché en français (lib/exercise/exerciseNames.ts) ou nom anglais en base.
  const lookup = drawingOf ?? name;
  const vendoredSlug = EXERCISE_ILLUSTRATION_MAP[lookup] ?? EXERCISE_ILLUSTRATION_MAP[platformExerciseName(lookup)];
  if (vendoredSlug) {
    return (
      <VendoredIllustration slug={vendoredSlug} name={name} className={className} animate={animate} still={still} eager={eager} />
    );
  }

  return <NoIllustration name={name} className={className} />;
}
