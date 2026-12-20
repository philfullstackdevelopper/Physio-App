// Tableau complet des cotations kiné (guide /guides/cotation-kine-ngap-2026,
// composant components/CotationTable.tsx).
//
// Source : NGAP publiée par ameli.fr, version en vigueur au 06/11/2026, Titre XIV
// (pages 137 à 156), relue page par page le 20/12/2026. Libellés abrégés.
// Facturation seulement, rien de clinique. Anglais : traduction de Claude, à relire.
// À mettre à jour à chaque avenant (prochaine étape prévue le 01/07/2027).

export interface NgapRow {
  code: string;
  coef: number;
  fr: string;
  en: string;
  /** Accord préalable à partir de cette séance (1 = avant de commencer). */
  dap?: number;
}

export interface NgapGroup {
  id: string;
  fr: string;
  en: string;
  rows: NgapRow[];
}

export const NGAP_TABLE: NgapGroup[] = [
  {
    id: "bilans",
    fr: "Bilans",
    en: "Assessments",
    rows: [
      { code: "AMK", coef: 10.7, fr: "Bilan-diagnostic kinésithérapique (BDK) : au début (1 à 10 séances), à la 30e, puis toutes les 20 séances", en: "Physiotherapy diagnostic assessment (BDK): at the start (sessions 1 to 10), at the 30th, then every 20 sessions" },
      { code: "AMK", coef: 10.8, fr: "Bilan-diagnostic kinésithérapique, affections neurologiques et musculaires : au début (1 à 10 séances), à la 60e, puis toutes les 50 séances", en: "Physiotherapy diagnostic assessment, neurological and muscular conditions: at the start (sessions 1 to 10), at the 60th, then every 50 sessions" },
      { code: "AMK", coef: 5, fr: "Bilan ostéoarticulaire isolé, un membre", en: "Stand-alone joint and bone assessment, one limb" },
      { code: "AMK", coef: 8.5, fr: "Bilan ostéoarticulaire isolé, deux membres ou un membre et le tronc", en: "Stand-alone joint and bone assessment, two limbs or one limb and the trunk" },
      { code: "AMK", coef: 10, fr: "Bilan ostéoarticulaire isolé, tout le corps", en: "Stand-alone joint and bone assessment, whole body" },
      { code: "AMK", coef: 5, fr: "Bilan musculaire isolé (affections neurologiques), un membre", en: "Stand-alone muscle assessment (neurological conditions), one limb" },
      { code: "AMK", coef: 10, fr: "Bilan musculaire isolé (affections neurologiques), deux membres", en: "Stand-alone muscle assessment (neurological conditions), two limbs" },
      { code: "AMK", coef: 20, fr: "Bilan musculaire isolé (affections neurologiques), tout le corps", en: "Stand-alone muscle assessment (neurological conditions), whole body" },
      { code: "AMK", coef: 10, fr: "Bilan de repérage de la fragilité, 70 ans et plus (programme ICOPE)", en: "Frailty screening assessment, aged 70 and over (ICOPE programme)" },
    ],
  },
  {
    id: "rachis",
    fr: "Rachis (dos, cou)",
    en: "Spine (back, neck)",
    rows: [
      { code: "RAM", coef: 8.09, fr: "Lombalgie commune (référentiel)", en: "Common low back pain (protocol)", dap: 16 },
      { code: "RAM", coef: 8.11, fr: "Rachis lombo-sacré hors référentiel, sans chirurgie", en: "Lumbosacral spine outside protocol, no surgery" },
      { code: "RAO", coef: 8.09, fr: "Rachis lombo-sacré hors référentiel, avec chirurgie", en: "Lumbosacral spine outside protocol, with surgery" },
      { code: "RAM", coef: 8.1, fr: "Rachis dorsal, sans chirurgie", en: "Thoracic spine, no surgery" },
      { code: "RAO", coef: 8.08, fr: "Rachis dorsal, avec chirurgie", en: "Thoracic spine, with surgery" },
      { code: "RAM", coef: 8.07, fr: "Cervicalgie non spécifique sans atteinte neurologique (référentiel)", en: "Non-specific neck pain without neurological damage (protocol)", dap: 16 },
      { code: "RAM", coef: 8.08, fr: "Traumatisme récent du rachis cervical sans lésion neurologique (référentiel)", en: "Recent neck trauma without neurological injury (protocol)", dap: 16 },
      { code: "RAM", coef: 8.12, fr: "Rachis cervical hors référentiel, sans chirurgie", en: "Cervical spine outside protocol, no surgery" },
      { code: "RAO", coef: 8.1, fr: "Rachis cervical hors référentiel, avec chirurgie", en: "Cervical spine outside protocol, with surgery" },
      { code: "RAM", coef: 8.13, fr: "Au moins deux segments du rachis, sans chirurgie", en: "At least two spine segments, no surgery" },
      { code: "RAO", coef: 8.11, fr: "Au moins deux segments du rachis, avec chirurgie", en: "At least two spine segments, with surgery" },
      { code: "DRA", coef: 8.09, fr: "Déviation du rachis lombo-sacré, moins de 18 ans (scoliose, cyphose…)", en: "Lumbosacral spine deviation, under 18 (scoliosis, kyphosis…)" },
      { code: "DRA", coef: 8.08, fr: "Déviation du rachis dorsal, moins de 18 ans", en: "Thoracic spine deviation, under 18" },
      { code: "DRA", coef: 8.11, fr: "Déviation du rachis cervical, moins de 18 ans", en: "Cervical spine deviation, under 18" },
      { code: "DRA", coef: 8.1, fr: "Déviation d'au moins deux segments du rachis, moins de 18 ans", en: "Deviation of at least two spine segments, under 18" },
    ],
  },
  {
    id: "superieur",
    fr: "Épaule, coude, poignet, main",
    en: "Shoulder, elbow, wrist, hand",
    rows: [
      { code: "RSM", coef: 8.09, fr: "Tendinopathie de la coiffe des rotateurs non opérée (référentiel)", en: "Rotator cuff tendinopathy, not operated (protocol)", dap: 26 },
      { code: "RSC", coef: 8.11, fr: "Après réinsertion ou suture de la coiffe des rotateurs (référentiel)", en: "After rotator cuff repair (protocol)", dap: 51 },
      { code: "RSM", coef: 8.1, fr: "Fracture non opérée de l'extrémité proximale de l'humérus (référentiel)", en: "Proximal humerus fracture, not operated (protocol)", dap: 31 },
      { code: "VSM", coef: 8.08, fr: "Épaule ou bras hors référentiel, non opéré", en: "Shoulder or arm outside protocol, not operated" },
      { code: "VSC", coef: 8.1, fr: "Épaule ou bras hors référentiel, opéré", en: "Shoulder or arm outside protocol, operated" },
      { code: "RSM", coef: 8.12, fr: "Fracture du coude de l'adulte, avec ou sans luxation, non opérée (référentiel)", en: "Adult elbow fracture, with or without dislocation, not operated (protocol)", dap: 31 },
      { code: "RSC", coef: 8.12, fr: "Fracture du coude de l'adulte, avec ou sans luxation, opérée (référentiel)", en: "Adult elbow fracture, with or without dislocation, operated (protocol)", dap: 31 },
      { code: "VSM", coef: 8.09, fr: "Coude ou avant-bras hors référentiel, non opéré", en: "Elbow or forearm outside protocol, not operated" },
      { code: "VSC", coef: 8.09, fr: "Coude ou avant-bras hors référentiel, opéré", en: "Elbow or forearm outside protocol, operated" },
      { code: "RSM", coef: 8.11, fr: "Fracture du poignet (extrémité distale des deux os de l'avant-bras), non opérée (référentiel)", en: "Wrist fracture (distal end of both forearm bones), not operated (protocol)", dap: 26 },
      { code: "RSC", coef: 8.1, fr: "Fracture du poignet (extrémité distale des deux os de l'avant-bras), opérée (référentiel)", en: "Wrist fracture (distal end of both forearm bones), operated (protocol)", dap: 26 },
      { code: "RSC", coef: 8.09, fr: "Après libération du nerf médian au canal carpien (référentiel)", en: "After carpal tunnel release (protocol)", dap: 1 },
      { code: "VSM", coef: 8.1, fr: "Poignet ou main hors référentiel, non opéré", en: "Wrist or hand outside protocol, not operated" },
      { code: "VSC", coef: 8.11, fr: "Poignet ou main hors référentiel, opéré", en: "Wrist or hand outside protocol, operated" },
      { code: "VSM", coef: 8.11, fr: "Au moins deux segments du même membre supérieur, sans chirurgie", en: "At least two segments of the same upper limb, no surgery" },
      { code: "VSC", coef: 8.12, fr: "Au moins deux segments du même membre supérieur, avec chirurgie", en: "At least two segments of the same upper limb, with surgery" },
    ],
  },
  {
    id: "inferieur",
    fr: "Hanche, genou, cheville, pied",
    en: "Hip, knee, ankle, foot",
    rows: [
      { code: "RIC", coef: 8.1, fr: "Après prothèse totale de hanche (référentiel)", en: "After total hip replacement (protocol)", dap: 16 },
      { code: "VIM", coef: 8.09, fr: "Hanche ou cuisse hors référentiel, non opérée", en: "Hip or thigh outside protocol, not operated" },
      { code: "VIC", coef: 8.09, fr: "Hanche ou cuisse hors référentiel, opérée", en: "Hip or thigh outside protocol, operated" },
      { code: "RIC", coef: 8.12, fr: "Après prothèse du genou, totale ou unicompartimentaire (référentiel)", en: "After knee replacement, total or partial (protocol)", dap: 26 },
      { code: "RIC", coef: 8.08, fr: "Après reconstruction du ligament croisé antérieur, LCA (référentiel)", en: "After ACL reconstruction (protocol)", dap: 41 },
      { code: "RIC", coef: 8.09, fr: "Après méniscectomie isolée par arthroscopie (référentiel)", en: "After isolated arthroscopic meniscectomy (protocol)", dap: 16 },
      { code: "VIM", coef: 8.11, fr: "Genou ou jambe hors référentiel, non opéré", en: "Knee or leg outside protocol, not operated" },
      { code: "VIC", coef: 8.1, fr: "Genou ou jambe hors référentiel, opéré", en: "Knee or leg outside protocol, operated" },
      { code: "RIM", coef: 8.1, fr: "Entorse externe récente de la cheville, non opérée (référentiel)", en: "Recent lateral ankle sprain, not operated (protocol)", dap: 11 },
      { code: "RIC", coef: 8.11, fr: "Entorse externe récente de la cheville, opérée", en: "Recent lateral ankle sprain, operated" },
      { code: "VIM", coef: 8.1, fr: "Cheville ou pied hors référentiel, non opéré", en: "Ankle or foot outside protocol, not operated" },
      { code: "VIC", coef: 8.11, fr: "Cheville ou pied hors référentiel, opéré", en: "Ankle or foot outside protocol, operated" },
      { code: "VIM", coef: 8.12, fr: "Au moins deux segments du même membre inférieur, sans chirurgie", en: "At least two segments of the same lower limb, no surgery" },
      { code: "VIC", coef: 8.12, fr: "Au moins deux segments du même membre inférieur, avec chirurgie", en: "At least two segments of the same lower limb, with surgery" },
    ],
  },
  {
    id: "plusieurs",
    fr: "Plusieurs territoires, amputations, rhumatismes, brûlures",
    en: "Several areas, amputations, rheumatic disease, burns",
    rows: [
      { code: "TER", coef: 9.79, fr: "Au moins deux territoires lésés, sans chirurgie", en: "At least two injured areas, no surgery" },
      { code: "TER", coef: 9.81, fr: "Au moins deux territoires lésés, avec chirurgie", en: "At least two injured areas, with surgery" },
      { code: "APM", coef: 8.11, fr: "Après amputation d'un membre supérieur", en: "After upper limb amputation" },
      { code: "APM", coef: 8.1, fr: "Après amputation d'un membre inférieur", en: "After lower limb amputation" },
      { code: "APM", coef: 9.8, fr: "Après amputation d'au moins deux membres", en: "After amputation of at least two limbs" },
      { code: "NMI", coef: 8, fr: "Rhumatisme inflammatoire, un membre ou le tronc", en: "Inflammatory rheumatic disease, one limb or the trunk" },
      { code: "NMI", coef: 9.01, fr: "Rhumatisme inflammatoire, plusieurs membres, ou tronc et membres", en: "Inflammatory rheumatic disease, several limbs, or trunk and limbs" },
      { code: "RPB", coef: 8, fr: "Brûlures localisées à un membre ou un segment de membre", en: "Burns on one limb or limb segment" },
      { code: "RPB", coef: 9, fr: "Brûlures étendues à plusieurs membres ou au tronc", en: "Burns on several limbs or the trunk" },
    ],
  },
  {
    id: "neuro",
    fr: "Neurologie et muscles",
    en: "Neurology and muscles",
    rows: [
      { code: "NMI", coef: 8.5, fr: "Atteinte radiculaire ou tronculaire, un membre ou la face", en: "Nerve root or trunk injury, one limb or the face" },
      { code: "NMI", coef: 11.01, fr: "Atteinte radiculaire ou tronculaire, plusieurs membres", en: "Nerve root or trunk injury, several limbs" },
      { code: "NMI", coef: 9, fr: "Hémiplégie", en: "Hemiplegia" },
      { code: "NMI", coef: 12.01, fr: "Paraplégie et tétraplégie", en: "Paraplegia and tetraplegia" },
      { code: "NMI", coef: 8.51, fr: "Affection neurologique stable ou évolutive, un membre et sa racine", en: "Stable or progressive neurological condition, one limb and its root" },
      { code: "NMI", coef: 11, fr: "Affection neurologique stable ou évolutive, deux membres ou plus, ou un membre et le tronc ou la face", en: "Stable or progressive neurological condition, two limbs or more, or one limb and the trunk or face" },
      { code: "NMI", coef: 11.99, fr: "Myopathie", en: "Myopathy" },
      { code: "NMI", coef: 12, fr: "Encéphalopathie infantile, y compris ses conséquences à l'âge adulte", en: "Infantile encephalopathy, including its consequences in adulthood" },
      { code: "TER", coef: 16, fr: "Enfant avec paralysie cérébrale ou polyhandicap", en: "Child with cerebral palsy or multiple disabilities" },
      { code: "RPE", coef: 8.5, fr: "Déambulation du sujet âgé (membres inférieurs, posture, équilibre)", en: "Walking in older people (lower limbs, posture, balance)" },
    ],
  },
  {
    id: "respiratoire",
    fr: "Respiratoire, ORL, maxillo-facial",
    en: "Respiratory, ENT, jaw and face",
    rows: [
      { code: "ARL", coef: 8.49, fr: "Désencombrement urgent (bronchiolite du nourrisson, poussée aiguë)", en: "Urgent airway clearance (infant bronchiolitis, acute flare-up)" },
      { code: "ARL", coef: 8.5, fr: "Maladie respiratoire obstructive, restrictive ou mixte, hors urgence", en: "Obstructive, restrictive or mixed respiratory disease, non-urgent" },
      { code: "ARL", coef: 8.51, fr: "Rééducation respiratoire avant ou après une opération", en: "Respiratory rehabilitation before or after surgery" },
      { code: "ARL", coef: 10, fr: "Mucoviscidose", en: "Cystic fibrosis" },
      { code: "ARL", coef: 28, fr: "Réadaptation respiratoire individuelle, ALD pour BPCO (séance d'environ 1 h 30)", en: "Individual respiratory rehabilitation, COPD under ALD (session of about 1.5 hours)" },
      { code: "ARL", coef: 20, fr: "Réadaptation respiratoire en groupe de 2 à 4, ALD pour BPCO (séance d'environ 1 h 30)", en: "Group respiratory rehabilitation, 2 to 4 people, COPD under ALD (session of about 1.5 hours)" },
      { code: "ARL", coef: 7.99, fr: "Rééducation maxillo-faciale, hors paralysie faciale", en: "Jaw and face rehabilitation, excluding facial palsy" },
      { code: "ARL", coef: 8, fr: "Rééducation vestibulaire et des troubles de l'équilibre", en: "Vestibular and balance rehabilitation" },
      { code: "ARL", coef: 8.01, fr: "Troubles de la déglutition isolés", en: "Isolated swallowing disorders" },
    ],
  },
  {
    id: "vasculaire",
    fr: "Vasculaire et lymphœdème",
    en: "Vascular conditions and lymphoedema",
    rows: [
      { code: "RAV", coef: 8.01, fr: "Artériopathie des membres inférieurs", en: "Lower limb arterial disease" },
      { code: "RAV", coef: 7.99, fr: "Insuffisance veineuse des membres inférieurs, avec retentissement articulaire ou troubles trophiques", en: "Lower limb venous insufficiency, with joint effects or trophic disorders" },
      { code: "RAV", coef: 8, fr: "Lymphœdème, drainage manuel : un membre, ou cou et face", en: "Lymphoedema, manual drainage: one limb, or neck and face" },
      { code: "RAV", coef: 9, fr: "Lymphœdème, drainage manuel : deux membres", en: "Lymphoedema, manual drainage: two limbs" },
      { code: "RAV", coef: 15.5, fr: "Lymphœdème du bras après cancer du sein, avec rééducation de l'épaule (phase intensive, environ 60 min)", en: "Arm lymphoedema after breast cancer, with shoulder rehabilitation (intensive phase, about 60 min)" },
      { code: "RAV", coef: 1, fr: "Supplément pour bandage multicouche, un membre", en: "Multilayer bandage supplement, one limb" },
      { code: "RAV", coef: 2, fr: "Supplément pour bandage multicouche, deux membres", en: "Multilayer bandage supplement, two limbs" },
    ],
  },
  {
    id: "autres",
    fr: "Abdomen, périnée, soins palliatifs, balnéothérapie",
    en: "Abdomen, pelvic floor, palliative care, pool therapy",
    rows: [
      { code: "RAB", coef: 8.01, fr: "Rééducation abdominale avant ou après une opération (césarienne comprise)", en: "Abdominal rehabilitation before or after surgery (including caesarean)" },
      { code: "RAB", coef: 8, fr: "Rééducation abdominale du post-partum", en: "Postpartum abdominal rehabilitation" },
      { code: "RAB", coef: 8.5, fr: "Rééducation périnéale active", en: "Active pelvic floor rehabilitation" },
      { code: "PLL", coef: 12, fr: "Soins palliatifs, forfait par jour", en: "Palliative care, flat fee per day" },
      { code: "AMK", coef: 2.5, fr: "Supplément kinébalnéothérapie en bassin", en: "Pool therapy supplement, small pool" },
      { code: "AMK", coef: 3.5, fr: "Supplément kinébalnéothérapie en piscine", en: "Pool therapy supplement, swimming pool" },
    ],
  },
];
