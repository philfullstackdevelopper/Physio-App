"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

// Right-panel centerpiece for the login page only. A "cinema reel" of real
// exercise demonstrations: vertical filmstrip columns glide continuously
// (outer columns downward, middle column upward) and loop forever. Only real
// vendored illustrations (Everkinetic, CC BY-SA 4.0) are used — see
// components/ExerciseIllustration.tsx — never invented artwork. Exercise
// names are the actual French clinical-library entries that have a matching
// illustration (lib/exercise/illustrationMap.ts), so every label is real.
// Seulement 8 entrées françaises de la bibliothèque ont une illustration
// correspondante (lib/exercise/illustrationMap.ts) — c'est tout ce qui existe
// à répartir. Réparties ci-dessous SANS chevauchement entre colonnes (3+3+2)
// pour qu'aucun exercice n'apparaisse deux fois à l'écran en même temps
// (Philippe, 2026-09-13 : « que des exercices différents, non pas des
// exercices communs dans chacune des lignes »). Utiliser aussi les 302
// entrées Everkinetic en anglais casserait la promesse du commentaire
// ci-dessus (« chaque nom est réel » = réel pour CE patient, en français).
const COLUMNS: { items: string[]; direction: "down" | "up"; duration: number }[] = [
  {
    direction: "down",
    duration: 34,
    items: [
      "Pont fessier (coxarthrose)",
      "Étirement des pectoraux à la porte",
      "Rotation lombaire allongée",
    ],
  },
  {
    direction: "up",
    duration: 42,
    items: [
      "Squat fonctionnel complet (hanche)",
      "Étirement des ischio-jambiers (genou arthrose)",
      "Renforcement léger des abducteurs, allongé",
    ],
  },
  {
    direction: "down",
    duration: 30,
    items: [
      "Étirement des ischio-jambiers assis (sciatique)",
      "Montée de marche contrôlée (genou arthrose)",
    ],
  },
];

// Libellé affiché (messages/<langue>/auth.json, « showcase ») ; le nom
// français reste la clé de recherche du dessin.
const LABEL_KEYS: Record<string, string> = {
  "Pont fessier (coxarthrose)": "gluteBridgeHip",
  "Étirement des pectoraux à la porte": "doorwayPecStretch",
  "Rotation lombaire allongée": "lyingLumbarRotation",
  "Squat fonctionnel complet (hanche)": "functionalSquatHip",
  "Étirement des ischio-jambiers (genou arthrose)": "hamstringStretchKnee",
  "Renforcement léger des abducteurs, allongé": "lyingAbductors",
  "Étirement des ischio-jambiers assis (sciatique)": "seatedHamstringSciatica",
  "Montée de marche contrôlée (genou arthrose)": "controlledStepUpKnee",
};

// Fichier des 8 dessins de chaque exercice, dans public/login-showcase/.
const STRIPS: Record<string, string> = {
  "Pont fessier (coxarthrose)": "glute-bridge",
  "Étirement des pectoraux à la porte": "doorway-chest-stretch",
  "Rotation lombaire allongée": "torso-twist-stretch",
  "Squat fonctionnel complet (hanche)": "bodyweight-squat",
  "Étirement des ischio-jambiers (genou arthrose)": "hamstring-stretch",
  "Renforcement léger des abducteurs, allongé": "side-lying-hip-abduction",
  "Étirement des ischio-jambiers assis (sciatique)": "seated-forward-fold-stretch",
  "Montée de marche contrôlée (genou arthrose)": "step-up",
};

// Cards per column loop, before the seamless-loop duplication below — high
// enough that even the shortest column (2 unique items) comfortably fills
// the panel's height with no visible gap.
const MIN_LOOP_LENGTH = 8;

function FilmCard({ name }: { name: string }) {
  const t = useTranslations("auth.showcase");
  return (
    <div className="flex w-full shrink-0 flex-col gap-2 rounded-2xl border border-slate-100 bg-white/90 p-3 shadow-sm">
      {/* Les 8 dessins du mouvement dans un seul fichier (scripts/bandes-connexion.mjs) :
          même animation (.ei8-strip, app/globals.css), 1 image par carte au lieu de 8. */}
      <div className="relative h-24 w-full overflow-hidden">
        <div className="ei8-strip h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- dessin SVG local */}
          <img src={`/login-showcase/${STRIPS[name]}.svg`} alt="" width={4096} height={512} loading="lazy" decoding="async" className="h-full w-[800%] max-w-none" />
        </div>
      </div>
      <p className="line-clamp-3 text-center text-xs font-medium leading-snug text-slate-600">
        {LABEL_KEYS[name] ? t(LABEL_KEYS[name]) : name}
      </p>
    </div>
  );
}

function MarqueeColumn({
  items,
  direction,
  duration,
}: {
  items: string[];
  direction: "down" | "up";
  duration: number;
}) {
  // Every column must reach the same total card count, whatever its number
  // of *unique* items — the 3/3/2 split (only 8 real French exercises exist
  // to share out, see COLUMNS above) otherwise gives the 2-item column a
  // visibly shorter, gappier filmstrip than its neighbors (Philippe,
  // 2026-09-13: "il manque clairement des exercices là", screenshot of the
  // 2-item column trailing off into blank space). Repeat this column's own
  // items enough times to reach MIN_LOOP_LENGTH before applying the usual
  // "duplicate once" trick for a seamless loop — repeating a column's own
  // items isn't the "same exercise in two columns at once" problem this was
  // fixed for earlier, since it's still only ever this column's cards.
  const loopUnit = Array.from({ length: Math.ceil(MIN_LOOP_LENGTH / items.length) }, () => items).flat();
  const track = [...loopUnit, ...loopUnit];

  return (
    <div
      // self-start: a CSS grid item stretches to match its tallest sibling by
      // default, which is exactly what produced the visible gap in the first
      // place — the 2-item column's own content ended well before the
      // stretched box did, leaving blank space at the bottom regardless of
      // how many cards it had. Sizing to its own content removes that
      // mismatch outright, on top of the loopUnit balancing above.
      // Défilement en CSS (app/globals.css, film-defile) : le navigateur
      // l'anime seul. Avec la bibliothèque motion, la page recalculait la
      // position à chaque image et la saisie du mot de passe en pâtissait
      // (vitesse, 2026-12-13).
      className="film-defile flex flex-col gap-4 self-start"
      style={{ animationDuration: `${duration}s`, animationDirection: direction === "up" ? "normal" : "reverse" }}
    >
      {track.map((name, i) => (
        // « Réduire les animations » : colonne fixe, chaque exercice une fois.
        <div key={`${name}-${i}`} className={`w-full shrink-0 ${i >= items.length ? "motion-reduce:hidden" : ""}`}>
          <FilmCard name={name} />
        </div>
      ))}
    </div>
  );
}

export default function LoginExerciseShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  // Le navigateur anime les colonnes sans recalculer la page : il remarque donc
  // trop tard qu'un dessin en attente (loading="lazy") arrive à l'écran, et la
  // carte passait vide. Panneau visible → tous les dessins tout de suite (8
  // exercices, répétés). Caché (téléphone) → rien n'est téléchargé.
  useEffect(() => {
    const el = ref.current;
    if (!el || el.getClientRects().length === 0) return;
    for (const img of el.querySelectorAll("img")) img.loading = "eager";
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="grid h-full min-h-0 grid-cols-3 gap-4 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
    >
      {COLUMNS.map((col, i) => (
        <MarqueeColumn key={i} {...col} />
      ))}
    </div>
  );
}
