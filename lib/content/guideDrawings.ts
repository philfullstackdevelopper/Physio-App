// Un dessin de la banque d'exercices par guide : il sert de grande image en
// tête du guide et de vignette dans les listes. Chaque guide a le sien, pour
// que deux guides ne se ressemblent jamais (vérifié par guideDrawings.test.ts).
const DRAWINGS: Record<string, string> = {
  "logiciel-exercices-kine-gratuit": "squat",
  "programme-exercices-domicile-patient": "glute-bridge",
  "suivi-entre-seances-kine-remuneration": "step-up",
  "kine-du-sport-suivi-retour-au-sport": "running",
  "observance-exercices-domicile-chiffres": "jump-rope",
  "savoir-si-patient-fait-ses-exercices": "single-leg-stance",
  "envoyer-exercices-video-patient": "bird-dog",
  "fiche-exercices-kine-imprimer-pdf": "forward-lunge",
  "tableau-suivi-exercices-imprimer-pdf": "sit-to-stand",
  "carnet-douleur-imprimer-pdf": "mckenzie-cervical",
  "fiche-bilan-kine-pdf": "y-balance",
  "comparatif-logiciel-exercices-kine": "side-plank",
  "alternative-physitrack": "lateral-lunge",
  "alternative-medbridge": "single-leg-glute-bridge",
  "alternative-rehab-my-patient": "seated-spinal-roll-down",
  "alternative-hep2go": "hop-and-stick",
  "alternative-simpleset": "wall-sit",
  "alternative-axomove": "banded-monster-walk",
  "alternative-fullphysio": "band-pull-apart",
  "alternative-andrew-kinehub": "copenhagen-plank",
  "alternative-rehab-guru": "banded-woodchop",
  "kine-sans-ordonnance-acces-direct": "walking",
  "ordonnance-kine-validite-nombre-seances": "wall-push-up",
  "acte-hors-nomenclature-kine": "dowel-hip-hinge",
  "forfait-fami-kine": "banded-lateral-walk",
  "application-kine": "worlds-greatest-stretch",
  "appli-kine-hebergement-hds": "plank",
  "remboursement-seance-kine": "chin-tuck",
  "kine-tiers-payant": "tandem-walk",
  "exercices-kine-a-la-maison": "thoracic-extension-chair",
  "alternative-wibbi-physiotec": "russian-twist",
  "cotation-kine-ngap-2026": "straight-leg-raise",
  "prix-seance-kine": "calf-raise",
  "logiciel-facturation-kine-prix": "finger-extension-band",
  "cotisation-ordre-kine": "doorway-chest-stretch",
  "gestion-tiers-payant-kine": "obstacle-step-over",
  "salaire-kine": "bulgarian-split-squat",
  "physiotherapie-ou-kine-difference": "arm-circles",
  "cotisation-carpimko-kine": "hamstring-stretch",
  "lexique-kine-abreviations": "cervical-rotation",
  "nouveau-tarif-physiotherapie-2027-suisse": "hiking",
  "kine-sans-prescription-belgique": "cycling",
  "kine-mycarenet-2027-belgique": "thumb-opposition",
  "nombre-physiotherapeutes-dans-le-monde": "jumping-jack",
  "remboursement-kine-australie-medicare": "swimming",
  "tarifs-acc-kine-nouvelle-zelande": "step-drop-landing",
  "codes-suivi-a-distance-etats-unis": "high-knees",
  "remboursement-kine-canada": "leg-swings-stretch",
  "remboursement-kine-irlande-impots-assurance": "figure-four-stretch",
  "prix-logiciel-exercices-kine-royaume-uni": "split-squat",
  "cotisations-physiotherapeute-royaume-uni": "standing-side-bend-stretch",
  "envoyer-videos-patient-royaume-uni": "dead-bug",
  "frais-coru-physiotherapeute-irlande": "cross-body-shoulder-stretch",
  "logiciel-exercices-kine-inde": "childs-pose",
  "donnees-patients-physiotherapie-inde": "cat-cow-stretch",
  "enregistrement-ncahp-physiotherapeutes": "cossack-squat",
  "donnees-patients-hors-australie": "superman-hold",
  "donnees-patients-hors-canada": "bear-crawl",
  "alternative-movehealth": "curtsy-lunge",
  "acces-direct-kine-hong-kong": "step-down",
  "logiciel-exercices-hipaa-baa": "foam-ball-grip",
  "prix-seance-kine-prive-royaume-uni": "codman-pendulum",
  "reconnaissance-assureurs-physiotherapeute-royaume-uni": "torso-twist-stretch",
  "verifier-inscription-physiotherapeute-royaume-uni-irlande": "heel-toe-walk",
};

/** Dossier du dessin (dans public/exercise-illustrations/), « squat » par défaut. */
export function guideDrawing(slug: string): string {
  return DRAWINGS[slug] ?? "squat";
}

/** Adresse d'une des images du mouvement (1 à 8). La 3e montre le geste. */
export function guideDrawingSrc(slug: string, frame = 3): string {
  return `/exercise-illustrations/${guideDrawing(slug)}/anim-${frame}.svg`;
}
