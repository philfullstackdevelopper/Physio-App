// Graphiques et écrans des guides qui n'avaient que du texte et des tableaux.
//
// Règle : un graphique ne montre QUE des chiffres déjà écrits dans le guide
// (vérifié par guideCharts.test.ts, dans les deux langues). Pour changer un
// chiffre, le changer dans le guide d'abord. Fichier séparé de
// guideVisuals.ts, parce que les guides de ce dernier ont aussi une vignette
// dans la liste, et pas ceux-ci.

import type { GuideVisual, GuideVisuals } from "./guideVisuals.ts";

type L = { fr: string; en: string };
type Row = [label: L, value: number, display: L, ours?: boolean];

const l = (fr: string, en: string = fr): L => ({ fr, en });
/** Montant en euros, écrit à la française et à l'anglaise. */
const eur = (n: number, decimals = Number.isInteger(n) ? 0 : 2): L => ({
  fr: `${n.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).replace(/\u202f/g, "\u00a0")}\u00a0€`,
  en: `€${n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`,
});
/** Nombre simple. */
const num = (n: number, decimals = 0): L => ({
  fr: n.toLocaleString("fr-FR", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).replace(/\u202f/g, "\u00a0"),
  en: n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
});
/** Montant dans une autre monnaie : symbole devant en anglais, derrière en français. */
const cur = (n: number, symbol: string, frSymbol = symbol, decimals = Number.isInteger(n) ? 0 : 2): L => ({
  fr: `${num(n, decimals).fr}\u00a0${frSymbol}`,
  en: `${symbol}${num(n, decimals).en}`,
});

const bars = (title: L, rows: Row[], note: L): GuideVisual => ({
  kind: "bars",
  title,
  bars: rows.map(([label, value, display, ours]) => ({ label, value, display, ...(ours ? { ours } : {}) })),
  note,
});
const split = (title: L, rows: Row[], note: L): GuideVisual => ({
  kind: "split",
  title,
  parts: rows.map(([label, value, display]) => ({ label, value, display })),
  note,
});

const SUIVI: GuideVisual = {
  kind: "phones",
  screens: [
    {
      screen: "seance",
      caption: l("Le patient suit sa séance en vidéo.", "The patient follows the session on video."),
    },
    {
      screen: "douleur",
      caption: l("Il note sa douleur à la fin.", "They rate their pain at the end."),
    },
  ],
};
const FICHE: GuideVisual = {
  kind: "app",
  screen: "fiche",
  caption: l(
    "Côté kiné : les séances faites, la douleur et les messages d'un patient fictif.",
    "On the physio's side: sessions done, pain and messages for a fictional patient.",
  ),
};

export const GUIDE_CHARTS: Record<string, GuideVisuals> = {
  "kine-sans-ordonnance-acces-direct": {
    sections: {
      3: split(
        l("Qui paie les 8 séances", "Who pays for the 8 sessions"),
        [
          [l("Versé par l'Assurance maladie", "Paid by the health insurance"), 71.6, eur(71.6)],
          [l("Reste avant mutuelle", "Left before top-up insurance"), 61.04, eur(61.04)],
        ],
        l("Total des 8 séances : 132,64 €.", "Total for the 8 sessions: €132.64."),
      ),
    },
  },
  "ordonnance-kine-validite-nombre-seances": {
    sections: {
      2: bars(
        l("La séance à partir de laquelle il faut un accord", "The session from which agreement is needed"),
        [
          [l("Entorse récente de la cheville", "Recent ankle sprain"), 11, l("11e", "11th")],
          [l("Lombalgie", "Low back pain"), 16, l("16e", "16th")],
          [l("Prothèse totale de genou", "Total knee replacement"), 26, l("26e", "26th")],
          [l("Ligament croisé opéré", "Operated ACL"), 41, l("41e", "41st")],
        ],
        l("Avant cette séance, aucune demande n'est à faire.", "Before that session, no request is needed."),
      ),
    },
  },
  "acte-hors-nomenclature-kine": { sections: { 6: SUIVI } },
  "forfait-fami-kine": {
    sections: {
      0: split(
        l("De quoi se compose le forfait", "What the payment is made of"),
        [
          [l("Aide de base", "Base payment"), 490, eur(490)],
          [l("Équipement de vidéotransmission", "Video consultation equipment"), 350, eur(350)],
          [l("Appareils connectés", "Connected devices"), 175, eur(175)],
          [l("Exercice coordonné", "Coordinated practice"), 100, eur(100)],
        ],
        l("Total possible : 1 115 € par an.", "Possible total: €1,115 a year."),
      ),
    },
  },
  "remboursement-seance-kine": {
    sections: {
      0: bars(
        l("Ce qui reste à payer sur 10 séances", "What is left to pay on 10 sessions"),
        [
          [l("Remboursé à 60 %", "Covered at 60%"), 81.6, eur(81.6)],
          [l("Mineur sans mutuelle", "Under 18, no top-up"), 71.6, eur(71.6)],
          [l("Remboursé à 80 %", "Covered at 80%"), 45.8, eur(45.8)],
          [l("Affection de longue durée", "Long-term illness (ALD)"), 10, eur(10)],
        ],
        l("Avant le remboursement de la mutuelle.", "Before any top-up insurance."),
      ),
    },
  },
  "kine-tiers-payant": {
    sections: {
      0: bars(
        l("Ce que le patient avance pour une séance", "What the patient pays upfront for a session"),
        [
          [l("Sans tiers payant", "No direct billing"), 17.88, eur(17.88)],
          [l("Tiers payant partiel", "Partial direct billing"), 7.15, eur(7.15)],
          [l("Tiers payant intégral", "Full direct billing"), 0, eur(0)],
        ],
        l("Pour une séance à 17,88 €.", "For a €17.88 session."),
      ),
    },
  },
  "cotation-kine-ngap-2026": {
    sections: {
      2: bars(
        l("Le tarif d'une séance selon le motif", "The fee per session by condition"),
        [
          [l("Bilan (BDK)", "Assessment (BDK)"), 23.65, eur(23.65)],
          [l("Hémiplégie", "Hemiplegia"), 19.89, eur(19.89)],
          [l("Prothèse totale de genou", "Total knee replacement"), 17.95, eur(17.95)],
          [l("Cheville", "Ankle"), 17.9, eur(17.9)],
          [l("Lombalgie", "Low back pain"), 17.88, eur(17.88)],
          [l("Ligament croisé", "ACL"), 17.86, eur(17.86)],
          [l("Cervicalgie", "Neck pain"), 17.83, eur(17.83)],
        ],
        l("Tarifs en métropole.", "Fees in mainland France."),
      ),
    },
  },
  "prix-seance-kine": {
    sections: {
      0: bars(
        l("Le tarif conventionnel d'une séance", "The standard fee for a session"),
        [
          [l("Paraplégie", "Paraplegia"), 26.54, eur(26.54)],
          [l("Bilan", "Assessment"), 23.65, eur(23.65)],
          [l("Plusieurs régions du corps", "Several body areas"), 21.64, eur(21.64)],
          [l("Hémiplégie", "Hemiplegia"), 19.89, eur(19.89)],
          [l("Cheville", "Ankle"), 17.9, eur(17.9)],
          [l("Dos", "Back"), 17.88, eur(17.88)],
        ],
        l("Tarifs en métropole.", "Fees in mainland France."),
      ),
      2: split(
        l("Qui paie une séance à 17,88 €", "Who pays for a €17.88 session"),
        [
          [l("Assurance maladie", "Health insurance"), 9.73, eur(9.73)],
          [l("Mutuelle", "Top-up insurance"), 7.15, eur(7.15)],
          [l("Vous", "You"), 1, eur(1)],
        ],
        l("Sans mutuelle, il vous reste 8,15 €.", "Without a top-up, you pay €8.15."),
      ),
    },
  },
  "logiciel-facturation-kine-prix": {
    sections: {
      3: bars(
        l("Le logiciel face à l'aide, par an", "Software cost against the aid, per year"),
        [
          [l("Topaze", "Topaze"), 420, eur(420)],
          [l("Vega, au minimum", "Vega, at least"), 540, eur(540)],
          [l("Aide FAMI de base", "FAMI aid, base"), 490, eur(490), true],
          [l("Aide FAMI maximale", "FAMI aid, maximum"), 1115, eur(1115), true],
        ],
        l("En bleu foncé, l'aide que vous pouvez recevoir.", "In dark blue, the aid you can receive."),
      ),
    },
  },
  "cotisation-ordre-kine": {
    sections: {
      0: bars(
        l("La cotisation 2026 selon l'exercice", "The 2026 fee by type of practice"),
        [
          [l("Société holding (SPFPL)", "Holding company (SPFPL)"), 450, eur(450)],
          [l("Libéral", "Self-employed"), 280, eur(280)],
          [l("Exercice mixte", "Mixed practice"), 280, eur(280)],
          [l("Société SEL, SCP ou SISA", "SEL, SCP or SISA company"), 90, eur(90)],
          [l("Salarié", "Employed"), 75, eur(75)],
          [l("Retraité inscrit", "Retired, still registered"), 50, eur(50)],
        ],
        l("Montants annuels.", "Yearly amounts."),
      ),
      5: split(
        l("Où va la cotisation", "Where the fee goes"),
        [
          [l("Conseil national", "National council"), 74, l("74 %", "74%")],
          [l("Conseils départementaux", "Département councils"), 20, l("20 %", "20%")],
          [l("Conseils régionaux", "Regional councils"), 6, l("6 %", "6%")],
        ],
        l("Répartition publiée par le conseil de l'Yonne.", "Split published by the Yonne council."),
      ),
    },
  },
  "salaire-kine": {
    sections: {
      1: bars(
        l("Le revenu annuel moyen, 2021", "Average yearly income, 2021"),
        [
          [l("Femmes", "Women"), 41900, eur(41900)],
          [l("Hommes", "Men"), 59700, eur(59700)],
          [l("Moins de 10 ans d'installation", "Under 10 years in practice"), 50000, eur(50000)],
          [l("De 10 à 29 ans", "10 to 29 years"), 51400, eur(51400)],
          [l("Au-delà", "Beyond"), 53600, eur(53600)],
        ],
        l("Kinés libéraux, charges déduites.", "Self-employed physios, after expenses."),
      ),
    },
  },
  "cotisation-carpimko-kine": {
    sections: {
      0: split(
        l("Ce que paient 40 000 € de revenu", "What €40,000 of income pays"),
        [
          [l("Retraite de base", "Basic pension"), 4240, eur(4240)],
          [l("Retraite complémentaire", "Supplementary pension"), 3480, eur(3480)],
          [l("Invalidité-décès", "Disability and death"), 1022, eur(1022)],
          [l("Avantage social vieillesse", "ASV pension"), 384, eur(384)],
        ],
        l("Total : 9 126 € par an.", "Total: €9,126 a year."),
      ),
      1: bars(
        l("La cotisation totale selon le revenu", "Total contribution by income"),
        [
          [l("Revenu de 30 000 €", "Income of €30,000"), 7156, eur(7156)],
          [l("Revenu de 40 000 €", "Income of €40,000"), 9126, eur(9126)],
          [l("Revenu de 60 000 €", "Income of €60,000"), 12024, eur(12024)],
        ],
        l("Montants par an.", "Amounts per year."),
      ),
    },
  },
  "kine-sans-prescription-belgique": {
    sections: {
      3: bars(
        l("Ce que vous payez pour une séance", "What you pay for one session"),
        [
          [l("Honoraire de la séance", "Session fee"), 32.27, eur(32.27)],
          [l("Votre part, sans BIM", "Your share, without BIM"), 6.25, eur(6.25), true],
          [l("Votre part, avec BIM", "Your share, with BIM"), 2.5, eur(2.5), true],
        ],
        l("BIM : bénéficiaire de l'intervention majorée.", "BIM: people entitled to increased reimbursement."),
      ),
    },
  },
  "nombre-physiotherapeutes-dans-le-monde": {
    sections: {
      0: bars(
        l("Combien ils sont", "How many there are"),
        [
          [l("États-Unis (emplois)", "United States (jobs)"), 283700, num(283700)],
          [l("France", "France"), 111384, num(111384), true],
          [l("Royaume-Uni", "United Kingdom"), 80224, num(80224)],
          [l("Australie", "Australia"), 51155, num(51155)],
          [l("Irlande", "Ireland"), 8157, num(8157)],
          [l("Singapour", "Singapore"), 2792, num(2792)],
        ],
        l(
          "Dernier chiffre officiel de chaque pays, de 2024 à 2026.",
          "Latest official figure for each country, from 2024 to 2026.",
        ),
      ),
      1: bars(
        l("Pour 100 000 habitants", "Per 100,000 people"),
        [
          [l("France", "France"), 161.2, num(161.2, 1), true],
          [l("Irlande", "Ireland"), 147.6, num(147.6, 1)],
          [l("Royaume-Uni", "United Kingdom"), 115.3, num(115.3, 1)],
          [l("États-Unis (emplois)", "United States (jobs)"), 82.6, num(82.6, 1)],
        ],
        l("Calculé avec la population officielle de chaque pays.", "Worked out with each country's official population."),
      ),
      3: bars(
        l("En Australie, État par État", "In Australia, state by state"),
        [
          [l("Nouvelle-Galles du Sud", "New South Wales"), 14155, num(14155)],
          [l("Victoria", "Victoria"), 12433, num(12433)],
          [l("Queensland", "Queensland"), 9757, num(9757)],
          [l("Australie-Occidentale", "Western Australia"), 5921, num(5921)],
          [l("Australie-Méridionale", "South Australia"), 3938, num(3938)],
          [l("Canberra (ACT)", "ACT"), 1032, num(1032)],
          [l("Tasmanie", "Tasmania"), 800, num(800)],
          [l("Territoire du Nord", "Northern Territory"), 314, num(314)],
        ],
        l("2 805 autres n'ont pas de lieu principal déclaré.", "Another 2,805 have no declared principal place."),
      ),
    },
  },
  "remboursement-kine-australie-medicare": {
    sections: {
      0: bars(
        l("Votre part selon le prix du cabinet", "Your share by clinic price"),
        [
          [l("Séance à 63,40 A$", "A$63.40 session"), 0, cur(0, "A$")],
          [l("Séance à 80 A$", "A$80 session"), 16.6, cur(16.6, "A$")],
          [l("Séance à 100 A$", "A$100 session"), 36.6, cur(36.6, "A$")],
          [l("Séance à 120 A$", "A$120 session"), 56.6, cur(56.6, "A$")],
        ],
        l("Medicare verse 63,40 A$ dans les quatre cas.", "Medicare pays A$63.40 in all four cases."),
      ),
    },
  },
  "tarifs-acc-kine-nouvelle-zelande": {
    sections: {
      0: bars(
        l("Ce que verse l'ACC par séance", "What ACC pays per session"),
        [
          [l("PT01", "PT01"), 65.97, cur(65.97, "$")],
          [l("PT02", "PT02"), 49.47, cur(49.47, "$")],
          [l("PT21", "PT21"), 46.61, cur(46.61, "$")],
          [l("PT22", "PT22"), 31.07, cur(31.07, "$")],
        ],
        l("En dollars néo-zélandais, hors taxe.", "In New Zealand dollars, excluding GST."),
      ),
    },
  },
  "remboursement-kine-canada": {
    sections: {
      1: bars(
        l("Après un accident de la route, première visite", "After a road accident, first visit"),
        [
          [l("Colombie-Britannique (ICBC)", "British Columbia (ICBC)"), 154, cur(154, "$")],
          [l("Manitoba (MPI)", "Manitoba (MPI)"), 101, cur(101, "$")],
          [l("Québec (SAAQ), au plus", "Quebec (SAAQ), at most"), 65, cur(65, "$")],
        ],
        l("En dollars canadiens.", "In Canadian dollars."),
      ),
    },
  },
  "remboursement-kine-irlande-impots-assurance": {
    sections: {
      1: split(
        l("Qui paie 480 € de séances", "Who pays for €480 of sessions"),
        [
          [l("Vous", "You"), 224, eur(224)],
          [l("Votre assurance", "Your insurer"), 200, eur(200)],
          [l("Les impôts (Revenue)", "Revenue (tax relief)"), 56, eur(56)],
        ],
        l("Exemple inventé : 8 séances à 60 €.", "Invented example: 8 sessions at €60."),
      ),
    },
  },
  "prix-logiciel-exercices-kine-royaume-uni": {
    sections: {
      0: bars(
        l("Ce que paie un kiné par an", "What one physio pays per year"),
        [
          [l("Physitrack", "Physitrack"), 252.59, cur(252.59, "£")],
          [l("Rehab Guru Pro", "Rehab Guru Pro"), 240, cur(240, "£")],
          [l("Rehab My Patient", "Rehab My Patient"), 123.34, cur(123.34, "£")],
          [l("Rehab Guru Basic", "Rehab Guru Basic"), 120, cur(120, "£")],
          [l("MoveHealth", "MoveHealth"), 0, cur(0, "£")],
          [l("EasyPhysio", "EasyPhysio"), 0, cur(0, "£"), true],
        ],
        l("Avec EasyPhysio, c'est le patient qui paie son accès.", "With EasyPhysio, the patient pays for access."),
      ),
    },
  },
  "cotisations-physiotherapeute-royaume-uni": {
    sections: {
      0: split(
        l("Les 604,18 £ d'une année", "The £604.18 of one year"),
        [
          [l("CSP, l'association", "CSP, the professional body"), 480.84, cur(480.84, "£")],
          [l("HCPC, l'inscription", "HCPC, the register"), 123.34, cur(123.34, "£")],
        ],
        l("Seule l'inscription au HCPC est obligatoire.", "Only HCPC registration is compulsory."),
      ),
      2: bars(
        l("La cotisation CSP selon la situation", "The CSP fee by situation"),
        [
          [l("En exercice", "Practising"), 480.84, cur(480.84, "£")],
          [l("À l'étranger", "Overseas"), 300.48, cur(300.48, "£")],
          [l("Sans exercer", "Non-practising"), 220.92, cur(220.92, "£")],
          [l("Associé", "Associate"), 149.52, cur(149.52, "£")],
          [l("Jeune diplômé", "New graduate"), 71.88, cur(71.88, "£")],
          [l("Étudiant", "Student"), 49.92, cur(49.92, "£")],
        ],
        l("Montants par an.", "Amounts per year."),
      ),
    },
  },
  "envoyer-videos-patient-royaume-uni": { sections: { 5: SUIVI } },
  "frais-coru-physiotherapeute-irlande": {
    sections: {
      1: bars(
        l("Total payé jusqu'en septembre 2029", "Total paid up to September 2029"),
        [
          [l("Diplôme français, juillet", "Foreign degree, July"), 810, eur(810)],
          [l("Diplôme français, octobre", "Foreign degree, October"), 710, eur(710)],
          [l("Diplôme irlandais, juillet", "Irish degree, July"), 400, eur(400)],
          [l("Diplôme irlandais, octobre", "Irish degree, October"), 300, eur(300)],
        ],
        l("Selon le mois d'inscription en 2027.", "By month of registration in 2027."),
      ),
    },
  },
  "logiciel-exercices-kine-inde": {
    sections: {
      2: bars(
        l("Ce que coûte une année", "What one year costs"),
        [
          [l("SmartPT, au mois", "SmartPT, monthly"), 13188, cur(13188, "₹")],
          [l("Adrine Clinic", "Adrine Clinic"), 11988, cur(11988, "₹")],
          [l("PlusPhysio Standard", "PlusPhysio Standard"), 9948, cur(9948, "₹")],
          [l("PhysioCare PMS", "PhysioCare PMS"), 8388, cur(8388, "₹")],
          [l("SmartPT, 12 mois", "SmartPT, 12 months"), 5999, cur(5999, "₹")],
        ],
        l("Prix affichés par chaque éditeur, en roupies.", "Prices shown by each company, in rupees."),
      ),
    },
  },
  "enregistrement-ncahp-physiotherapeutes": { sections: { 5: FICHE } },
  "donnees-patients-hors-australie": { sections: { 5: FICHE } },
  "donnees-patients-hors-canada": { sections: { 5: FICHE } },
  "logiciel-exercices-hipaa-baa": { sections: { 5: FICHE } },
  "alternative-movehealth": { sections: { 4: SUIVI } },
  "acces-direct-kine-hong-kong": { sections: { 5: SUIVI } },
  "prix-seance-kine-prive-royaume-uni": {
    sections: {
      0: bars(
        l("Le prix de la première séance", "The price of a first visit"),
        [
          [l("Complete Physio, Londres", "Complete Physio, London"), 125, cur(125, "£")],
          [l("Independent Physiotherapy Service", "Independent Physiotherapy Service"), 82.5, cur(82.5, "£")],
          [l("Edinburgh Sports + Spinal", "Edinburgh Sports + Spinal"), 80, cur(80, "£")],
          [l("Prime Sports Physio", "Prime Sports Physio"), 75, cur(75, "£")],
          [l("Nuffield, Cardiff", "Nuffield, Cardiff"), 72, cur(72, "£")],
          [l("Loughborough University", "Loughborough University"), 66, cur(66, "£")],
          [l("Kingsbridge, Belfast", "Kingsbridge, Belfast"), 59, cur(59, "£")],
        ],
        l("Prix affichés par chaque cabinet.", "Prices shown by each clinic."),
      ),
    },
  },
  "reconnaissance-assureurs-physiotherapeute-royaume-uni": { sections: { 5: SUIVI } },
};
