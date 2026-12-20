// Prix d'une séance par motif, en mots de patient (guide /guides/prix-seance-kine,
// composant components/PatientPriceTable.tsx). Code et coefficient viennent de la NGAP
// en vigueur au 06/11/2026 (lib/content/ngapTable.ts) : patientPrices.test.ts vérifie
// que chaque ligne y existe. Anglais : traduction de Claude, à relire.

export interface PatientPrice {
  code: string;
  coef: number;
  fr: string;
  en: string;
}

export const PATIENT_PRICES: PatientPrice[] = [
  { code: "AMK", coef: 10.7, fr: "Bilan du kiné (en début de traitement)", en: "Physio assessment (at the start of treatment)" },
  { code: "RAM", coef: 8.09, fr: "Mal de dos (lombalgie)", en: "Low back pain" },
  { code: "RAM", coef: 8.07, fr: "Mal de cou (cervicalgie)", en: "Neck pain" },
  { code: "RSM", coef: 8.09, fr: "Tendinopathie de l'épaule, sans opération", en: "Shoulder tendinopathy, no surgery" },
  { code: "RSC", coef: 8.11, fr: "Épaule opérée (coiffe des rotateurs)", en: "Shoulder surgery (rotator cuff)" },
  { code: "RSC", coef: 8.09, fr: "Canal carpien opéré", en: "Carpal tunnel surgery" },
  { code: "RIC", coef: 8.1, fr: "Prothèse de hanche", en: "Hip replacement" },
  { code: "RIC", coef: 8.12, fr: "Prothèse du genou", en: "Knee replacement" },
  { code: "RIC", coef: 8.08, fr: "Ligament croisé du genou opéré (LCA)", en: "Knee ligament (ACL) surgery" },
  { code: "RIM", coef: 8.1, fr: "Entorse de la cheville", en: "Ankle sprain" },
  { code: "TER", coef: 9.79, fr: "Plusieurs régions du corps, sans opération", en: "Several body areas, no surgery" },
  { code: "RPE", coef: 8.5, fr: "Marche et équilibre de la personne âgée", en: "Walking and balance in older people" },
  { code: "NMI", coef: 9, fr: "Après un AVC (hémiplégie)", en: "After a stroke (hemiplegia)" },
  { code: "ARL", coef: 8, fr: "Vertiges et troubles de l'équilibre", en: "Vertigo and balance disorders" },
  { code: "RAB", coef: 8.5, fr: "Rééducation du périnée", en: "Pelvic floor rehabilitation" },
  { code: "RAV", coef: 8, fr: "Drainage d'un lymphœdème, un membre", en: "Lymphoedema drainage, one limb" },
];
