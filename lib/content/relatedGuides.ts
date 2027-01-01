/**
 * « À lire aussi » : les guides proposés en bas de chaque guide parlent du même
 * sujet (2027-01-01). Avant, c'étaient les 3 suivants de la liste, quel que soit
 * leur thème, et 23 guides ne recevaient que 3 liens.
 *
 * - Chaque guide est dans UN seul groupe. Il propose les 4 suivants du groupe,
 *   en boucle : chacun reçoit donc au moins 4 liens, sans page oubliée.
 * - `boost` : guides proches de la première page de Google (places 5 à 15).
 *   Tout le groupe les cite en plus. À revoir avec les chiffres de Search Console.
 */
const GROUPS: { slugs: string[]; boost: string[] }[] = [
  {
    // Choisir son logiciel d'exercices
    slugs: [
      "logiciel-exercices-kine-gratuit", "comparatif-logiciel-exercices-kine", "alternative-physitrack",
      "alternative-wibbi-physiotec", "alternative-fullphysio", "alternative-axomove", "alternative-andrew-kinehub",
      "application-kine", "appli-kine-hebergement-hds", "alternative-simpleset", "alternative-medbridge",
      "alternative-hep2go", "alternative-rehab-my-patient", "alternative-rehab-guru", "alternative-movehealth",
    ],
    boost: ["alternative-wibbi-physiotec", "alternative-simpleset"],
  },
  {
    // Exercices à la maison et suivi
    slugs: [
      "exercices-kine-a-la-maison", "carnet-douleur-imprimer-pdf", "tableau-suivi-exercices-imprimer-pdf",
      "fiche-exercices-kine-imprimer-pdf", "programme-exercices-domicile-patient", "observance-exercices-domicile-chiffres",
      "savoir-si-patient-fait-ses-exercices", "envoyer-exercices-video-patient", "suivi-entre-seances-kine-remuneration",
      "kine-du-sport-suivi-retour-au-sport", "fiche-bilan-kine-pdf",
    ],
    boost: [],
  },
  {
    // Le cabinet en France : tarifs, cotisations, facturation
    slugs: [
      "cotation-kine-ngap-2026", "acte-hors-nomenclature-kine", "forfait-fami-kine", "gestion-tiers-payant-kine",
      "logiciel-facturation-kine-prix", "cotisation-ordre-kine", "cotisation-carpimko-kine", "salaire-kine",
      "lexique-kine-abreviations",
    ],
    boost: ["cotation-kine-ngap-2026", "forfait-fami-kine", "cotisation-ordre-kine"],
  },
  {
    // Patients en France : ordonnance, prix, remboursement
    slugs: [
      "kine-sans-ordonnance-acces-direct", "ordonnance-kine-validite-nombre-seances", "remboursement-seance-kine",
      "kine-tiers-payant", "prix-seance-kine",
    ],
    boost: ["exercices-kine-a-la-maison", "remboursement-kine-canada"],
  },
  {
    // Patients dans les autres pays
    slugs: [
      "prix-seance-kine-prive-royaume-uni", "verifier-inscription-physiotherapeute-royaume-uni-irlande",
      "remboursement-kine-irlande-impots-assurance", "remboursement-kine-canada", "acces-direct-kine-hong-kong",
    ],
    boost: [],
  },
  {
    // Exercer dans les autres pays, rangés par région
    slugs: [
      "kine-sans-prescription-belgique", "tarif-kine-2027-belgique", "kine-mycarenet-2027-belgique", "nouveau-tarif-physiotherapie-2027-suisse",
      "nombre-physiotherapeutes-dans-le-monde", "cotisations-physiotherapeute-royaume-uni",
      "reconnaissance-assureurs-physiotherapeute-royaume-uni", "prix-logiciel-exercices-kine-royaume-uni",
      "envoyer-videos-patient-royaume-uni", "frais-coru-physiotherapeute-irlande", "donnees-patients-hors-canada",
      "codes-suivi-a-distance-etats-unis", "logiciel-exercices-hipaa-baa", "remboursement-kine-australie-medicare",
      "donnees-patients-hors-australie", "tarifs-acc-kine-nouvelle-zelande", "logiciel-exercices-kine-inde",
      "donnees-patients-physiotherapie-inde", "enregistrement-ncahp-physiotherapeutes",
    ],
    boost: ["kine-sans-prescription-belgique"],
  },
];

export const RELATED_GROUPS = GROUPS;

/** Les guides à proposer sous `slug` : les 4 suivants du groupe, puis les guides à pousser. */
export function relatedGuides(slug: string): string[] {
  const group = GROUPS.find((g) => g.slugs.includes(slug));
  if (!group) return [];
  const i = group.slugs.indexOf(slug);
  const next = [...group.slugs.slice(i + 1), ...group.slugs.slice(0, i)].slice(0, 4);
  return [...new Set([...next, ...group.boost])].filter((s) => s !== slug);
}
