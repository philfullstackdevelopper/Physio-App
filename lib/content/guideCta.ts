// Quel bouton montrer sur quel guide (textes : home.guides.cta.<sujet>).
// « screen » = écran de la démo kiné qui répond au sujet (components/DemoShell.tsx).

export type GuideTopic = "software" | "followUp" | "video" | "paid" | "office" | "patient";

const SCREENS: Record<GuideTopic, string | null> = {
  software: null,
  followUp: "fiche",
  video: "seances",
  paid: "revenus",
  office: null,
  patient: null,
};

const TOPICS: Record<string, GuideTopic> = {
  "programme-exercices-domicile-patient": "followUp",
  "savoir-si-patient-fait-ses-exercices": "followUp",
  "observance-exercices-domicile-chiffres": "followUp",
  "kine-du-sport-suivi-retour-au-sport": "followUp",
  "envoyer-exercices-video-patient": "video",
  "fiche-exercices-kine-imprimer-pdf": "video",
  "tableau-suivi-exercices-imprimer-pdf": "followUp",
  "fiche-bilan-kine-pdf": "followUp",
  "suivi-entre-seances-kine-remuneration": "paid",
  "acte-hors-nomenclature-kine": "paid",
  "forfait-fami-kine": "office",
  "cotation-kine-ngap-2026": "office",
  "cotisation-ordre-kine": "office",
  "salaire-kine": "paid",
  "cotisation-carpimko-kine": "office",
  "gestion-tiers-payant-kine": "office",
  "logiciel-facturation-kine-prix": "office",
  "lexique-kine-abreviations": "office",
  "nouveau-tarif-physiotherapie-2027-suisse": "followUp",
  "kine-sans-prescription-belgique": "followUp",
  "tarif-kine-2027-belgique": "followUp",
  "kine-mycarenet-2027-belgique": "office",
  "nombre-physiotherapeutes-dans-le-monde": "software",
  "remboursement-kine-australie-medicare": "followUp",
  "tarifs-acc-kine-nouvelle-zelande": "followUp",
  "codes-suivi-a-distance-etats-unis": "followUp",
};

/** Guide absent de la liste : « software » pour un kiné. */
export function guideCta(slug: string, audience: "kine" | "patient"): { topic: GuideTopic; screen: string | null } {
  const topic = audience === "patient" ? "patient" : (TOPICS[slug] ?? "software");
  return { topic, screen: SCREENS[topic] };
}
