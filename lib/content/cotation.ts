// Données du calculateur de cotation kiné (guide /guides/cotation-kine-ngap-2026,
// composant CotationCalculator de components/GuideTools.tsx).
//
// Sources, lues le 15/12/2026 :
// - NGAP publiée par ameli.fr, version en vigueur au 06/11/2026 (Titre XIV) ;
// - tarifs conventionnels des masseurs-kinésithérapeutes (ameli.fr) ;
// - guide pratique NGAP masso-kinésithérapie, Assurance Maladie AURA, 28/05/2026 ;
// - franchise médicale (ameli.fr, mise à jour 03/12/2026 ; décret 2026-858).
// Facturation seulement, rien de clinique. Libellés anglais : traduction de
// Claude, à relire. À mettre à jour à chaque avenant (prochaine étape prévue
// le 01/07/2027 : +0,3 point sur les actes ex-AMS 7,5).

/** Valeur de toutes les lettres clés (AMK, RAM, RIC, NMI…) depuis le 22/02/2024. */
export const KEY_LETTER = { metro: 2.21, dom: 2.43 } as const;

/** Indemnités de déplacement (identiques en métropole et dans les DOM). */
export const IFD = 2.5;
export const IFS = 4;
/** Indemnités kilométriques par km, après abattement (4 km en plaine, 2 km en montagne). */
export const IK = { metro: { plain: 0.38, mountain: 0.61 }, dom: { plain: 0.43, mountain: 0.66 } } as const;
export const IK_DEDUCTION = { plain: 4, mountain: 2 } as const;
/** Majorations (non cumulables entre elles). */
export const SURCHARGE = { none: 0, sunday: 7.62, night: 9.15 } as const;
/** Franchise médicale sur un acte de kiné. */
export const FRANCHISE_PER_ACT = 1;

export interface CotationAct {
  id: string;
  code: string;
  coef: number;
  /** Déplacement facturé en IFS (TER, NMI, RPE, ARL 8,5 et ARL 10) au lieu de l'IFD. */
  ifs?: boolean;
  fr: string;
  en: string;
}

export const COTATION_ACTS: CotationAct[] = [
  { id: "bdk", code: "AMK", coef: 10.7, fr: "Bilan-diagnostic kinésithérapique (BDK)", en: "Physiotherapy diagnostic assessment (BDK)" },
  { id: "fragilite", code: "AMK", coef: 10, fr: "Bilan de repérage de la fragilité (70 ans et plus)", en: "Frailty screening assessment (aged 70 and over)" },
  { id: "lombalgie", code: "RAM", coef: 8.09, fr: "Lombalgie commune (référentiel)", en: "Common low back pain (protocol)" },
  { id: "cervicalgie", code: "RAM", coef: 8.07, fr: "Cervicalgie non spécifique (référentiel)", en: "Non-specific neck pain (protocol)" },
  { id: "lombaire-hr", code: "RAM", coef: 8.11, fr: "Rachis lombo-sacré, hors référentiel, sans chirurgie", en: "Lumbosacral spine, outside protocol, no surgery" },
  { id: "lombaire-op", code: "RAO", coef: 8.09, fr: "Rachis lombo-sacré, après chirurgie", en: "Lumbosacral spine, after surgery" },
  { id: "coiffe", code: "RSM", coef: 8.09, fr: "Tendinopathie de la coiffe non opérée (référentiel)", en: "Non-operated rotator cuff tendinopathy (protocol)" },
  { id: "coiffe-op", code: "RSC", coef: 8.11, fr: "Après réinsertion ou suture de la coiffe (référentiel)", en: "After rotator cuff repair (protocol)" },
  { id: "epaule", code: "VSM", coef: 8.08, fr: "Épaule ou bras, hors référentiel, non opéré", en: "Shoulder or arm, outside protocol, not operated" },
  { id: "epaule-op", code: "VSC", coef: 8.1, fr: "Épaule ou bras, hors référentiel, opéré", en: "Shoulder or arm, outside protocol, operated" },
  { id: "canal-carpien", code: "RSC", coef: 8.09, fr: "Après libération du nerf médian (canal carpien)", en: "After carpal tunnel release" },
  { id: "poignet", code: "RSM", coef: 8.11, fr: "Fracture du poignet (2 os de l'avant-bras) non opérée", en: "Wrist fracture (both forearm bones), not operated" },
  { id: "poignet-op", code: "RSC", coef: 8.1, fr: "Fracture du poignet (2 os de l'avant-bras) opérée", en: "Wrist fracture (both forearm bones), operated" },
  { id: "cheville", code: "RIM", coef: 8.1, fr: "Entorse externe récente de la cheville, non opérée", en: "Recent lateral ankle sprain, not operated" },
  { id: "lca", code: "RIC", coef: 8.08, fr: "Après reconstruction du LCA", en: "After ACL reconstruction" },
  { id: "menisque", code: "RIC", coef: 8.09, fr: "Après méniscectomie arthroscopique", en: "After arthroscopic meniscectomy" },
  { id: "ptg", code: "RIC", coef: 8.12, fr: "Après prothèse totale ou unicompartimentaire du genou", en: "After total or partial knee replacement" },
  { id: "pth", code: "RIC", coef: 8.1, fr: "Après prothèse totale de hanche", en: "After total hip replacement" },
  { id: "genou", code: "VIM", coef: 8.11, fr: "Genou ou jambe, hors référentiel, non opéré", en: "Knee or leg, outside protocol, not operated" },
  { id: "genou-op", code: "VIC", coef: 8.1, fr: "Genou ou jambe, hors référentiel, opéré", en: "Knee or leg, outside protocol, operated" },
  { id: "ter", code: "TER", coef: 9.79, ifs: true, fr: "Plusieurs territoires lésés, sans chirurgie", en: "Several injured areas, no surgery" },
  { id: "ter-op", code: "TER", coef: 9.81, ifs: true, fr: "Plusieurs territoires lésés, avec chirurgie", en: "Several injured areas, with surgery" },
  { id: "hemiplegie", code: "NMI", coef: 9, ifs: true, fr: "Hémiplégie", en: "Hemiplegia" },
  { id: "neuro", code: "NMI", coef: 11, ifs: true, fr: "Affection neurologique stable ou évolutive, plusieurs membres", en: "Stable or progressive neurological condition, several limbs" },
  { id: "radiculaire", code: "NMI", coef: 8.5, ifs: true, fr: "Atteinte radiculaire ou tronculaire, un membre ou la face", en: "Nerve root or trunk injury, one limb or the face" },
  { id: "paraplegie", code: "NMI", coef: 12.01, ifs: true, fr: "Paraplégie ou tétraplégie", en: "Paraplegia or tetraplegia" },
  { id: "bronchiolite", code: "ARL", coef: 8.49, fr: "Désencombrement urgent (bronchiolite du nourrisson, exacerbation)", en: "Urgent airway clearance (infant bronchiolitis, exacerbation)" },
  { id: "respiratoire", code: "ARL", coef: 8.5, ifs: true, fr: "Maladie respiratoire obstructive, restrictive ou mixte", en: "Obstructive, restrictive or mixed respiratory disease" },
  { id: "vestibulaire", code: "ARL", coef: 8, fr: "Rééducation vestibulaire et des troubles de l'équilibre", en: "Vestibular and balance rehabilitation" },
  { id: "perinee", code: "RAB", coef: 8.5, fr: "Rééducation périnéale active", en: "Active pelvic floor rehabilitation" },
  { id: "post-partum", code: "RAB", coef: 8, fr: "Rééducation abdominale du post-partum", en: "Postpartum abdominal rehabilitation" },
  { id: "lymphoedeme", code: "RAV", coef: 8, fr: "Lymphœdème, drainage manuel, un membre", en: "Lymphoedema, manual drainage, one limb" },
  { id: "deambulation", code: "RPE", coef: 8.5, ifs: true, fr: "Rééducation à la déambulation du sujet âgé", en: "Walking rehabilitation for older people" },
  { id: "palliatif", code: "PLL", coef: 12, fr: "Soins palliatifs (forfait par jour)", en: "Palliative care (daily flat fee)" },
];

/** Montant d'un acte : coefficient × lettre clé, arrondi au centime (16,575 → 16,58 comme ameli.fr). */
export function actAmount(coef: number, key: number): number {
  return Math.round(Number((coef * key * 100).toFixed(6))) / 100;
}
