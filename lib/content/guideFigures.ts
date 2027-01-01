/**
 * Chiffres clés affichés sous le titre de chaque guide (components/GuideKeyFigures).
 * Règle : uniquement des nombres déjà écrits, et sourcés, dans le texte du guide.
 * guideFigures.test.ts le vérifie. Un guide sans vrai chiffre n'a pas de rangée.
 */
export type KeyFigure = [value: string, label: string];

export const GUIDE_FIGURES: Record<string, { fr: KeyFigure[]; en: KeyFigure[] }> = {
  "programme-exercices-domicile-patient": {
    fr: [["70 %", "de non-observance, au plus haut, dans une revue de 30 études"], ["2 exercices", "mieux réalisés que 8 dans un petit essai"], ["15", "personnes de 67 à 82 ans dans cet essai de 1999"]],
    en: [["70%", "non-adherence at its highest, in a review of 30 studies"], ["2 exercises", "performed better than 8 in a small trial"], ["15", "people aged 67 to 82 in that 1999 trial"]],
  },
  "kine-du-sport-suivi-retour-au-sport": {
    fr: [["220", "exercices notés dans le carnet"], ["176", "comptés par le capteur"], ["54", "adultes suivis, étude de 2018"]],
    en: [["220", "exercises written in the diary"], ["176", "counted by the sensor"], ["54", "adults followed in the 2018 study"]],
  },
  "observance-exercices-domicile-chiffres": {
    fr: [["21 à 71 %", "des patients observants, selon l'étude et la définition"], ["173", "patients lombalgiques suivis aux Pays-Bas"], ["61", "outils de mesure différents dans 58 études"]],
    en: [["21 to 71%", "of patients adherent, depending on study and definition"], ["173", "back pain patients followed in the Netherlands"], ["61", "different measuring tools across 58 studies"]],
  },
  "savoir-si-patient-fait-ses-exercices": {
    fr: [["220", "exercices notés dans le carnet"], ["176", "comptés par un capteur caché"], ["12 semaines", "de suivi chez 54 adultes"]],
    en: [["220", "exercises written in the diary"], ["176", "counted by a hidden sensor"], ["12 weeks", "of follow-up in 54 adults"]],
  },
  "fiche-exercices-kine-imprimer-pdf": {
    fr: [["80", "patients dans l'essai de 2017"], ["4 semaines", "de suivi, application contre papier"], ["1,3 point", "sur 11 d'écart en faveur de l'application"]],
    en: [["80", "patients in the 2017 trial"], ["4 weeks", "of follow-up, app against paper"], ["1.3 points", "out of 11 in favour of the app"]],
  },
  "tableau-suivi-exercices-imprimer-pdf": {
    fr: [["28 jours", "à cocher sur une page"], ["7", "exercices au plus par feuille"], ["0 à 10", "une note de douleur par jour"]],
    en: [["28 days", "to tick on one page"], ["7", "exercises at most per sheet"], ["0 to 10", "one pain score a day"]],
  },
  "comparatif-logiciel-exercices-kine": {
    fr: [["19 à 50 €", "par mois le plus souvent, payés par le kiné"], ["18 000", "exercices chez Physitrack, la plus grande bibliothèque citée"], ["3 patients", "la limite des versions gratuites de FullPhysio et Kinedo"]],
    en: [["$134", "a year at Exercise Pro Live, one therapist"], ["20,000", "exercise videos at Wibbi, the largest library listed"], ["6 clients", "the limit of Rehab Guru's free plan"]],
  },
  "alternative-physitrack": {
    fr: [["22,95 €", "HT par praticien et par mois chez Physitrack"], ["10 %", "de moins en paiement annuel"], ["0 €", "pour le kiné chez EasyPhysio"]],
    en: [["$23.99", "a month at Physitrack in the US, £19.49 in the UK"], ["$134", "a year at Exercise Pro Live"], ["€0", "for the physio at EasyPhysio"]],
  },
  "alternative-axomove": {
    fr: [["30 €", "par mois pour les exercices chez Axomove"], ["60 €", "par mois avec la vidéo et la messagerie"], ["0 €", "pour le kiné chez EasyPhysio"]],
    en: [["€30", "a month for exercises at Axomove"], ["€60", "a month with video calls and messaging"], ["€0", "for the physio at EasyPhysio"]],
  },
  "alternative-fullphysio": {
    fr: [["3 patients", "au maximum dans la version gratuite"], ["249 €", "par an pour Fullphysio Illimité"], ["0 €", "pour le kiné chez EasyPhysio"]],
    en: [["3 patients", "at most on the free plan"], ["€249", "a year for Fullphysio Unlimited"], ["€0", "for the physio at EasyPhysio"]],
  },
  "alternative-andrew-kinehub": {
    fr: [["39,90 €", "par mois pour Andrew Lite"], ["19 €", "par mois pour les exercices chez KineHub"], ["0 €", "pour le kiné chez EasyPhysio"]],
    en: [["€39.90", "a month for Andrew Lite"], ["€19", "a month for exercises at KineHub"], ["€0", "for the physio at EasyPhysio"]],
  },
  "alternative-rehab-guru": {
    fr: [["12 £", "par mois hors taxes, un praticien"], ["6 clients", "au maximum dans la version gratuite"], ["0 €", "pour le kiné chez EasyPhysio"]],
    en: [["£12", "a month before VAT, one clinician"], ["6 clients", "at most on the free plan"], ["€0", "for the physio at EasyPhysio"]],
  },
  "alternative-medbridge": {
    fr: [["169 $", "par praticien et par an chez MedBridge, première formule"], ["100", "programmes inclus par praticien et par an"], ["1,50 $", "par programme supplémentaire"]],
    en: [["$169", "per provider a year at MedBridge, entry plan"], ["100", "programs included per provider a year"], ["$1.50", "for each extra program"]],
  },
  "alternative-rehab-my-patient": {
    fr: [["11,42 £", "par mois pour un praticien"], ["123,34 £", "en payant l'année d'avance"], ["14 jours", "d'essai sans carte"]],
    en: [["£11.42", "a month for one practitioner"], ["£123.34", "paying the year up front"], ["14 days", "of trial without a card"]],
  },
  "alternative-hep2go": {
    fr: [["7 $", "par mois pour HEP2go Pro"], ["70 $", "pour une année de HEP2go Pro"]],
    en: [["$7", "a month for HEP2go Pro"], ["$70", "for a year of HEP2go Pro"]],
  },
  "alternative-simpleset": {
    fr: [["14,24 $ US", "par praticien et par mois"], ["10 %", "de remise en annuel"]],
    en: [["US$14.24", "per practitioner a month"], ["10%", "off with annual payment"]],
  },
  "kine-sans-ordonnance-acces-direct": {
    fr: [["8 séances", "au plus sans diagnostic médical préalable"], ["19 mai 2023", "la loi Rist, base de l'accès direct"], ["20", "départements dans l'expérimentation CPTS"]],
    en: [["8 sessions", "at most without a prior medical diagnosis"], ["19 May 2023", "the Rist law, basis for direct access"], ["20", "départements in the CPTS pilot"]],
  },
  "remboursement-kine-irlande-impots-assurance": {
    fr: [["20 %", "du coût resté à votre charge, rendus par le fisc"], ["quatre ans", "pour faire la demande"]],
    en: [["20%", "of the cost left to you, refunded by Revenue"], ["four years", "to make the claim"]],
  },
  "suivi-entre-seances-kine-remuneration": {
    fr: [["120 €", "par mois pour 20 patients suivis"]],
    en: [["€120", "a month for 20 patients followed"]],
  },
  "donnees-patients-physiotherapie-inde": {
    fr: [["2011", "les règles qui s'appliquent aujourd'hui"], ["2023", "la loi qui prend le relais"], ["mi-mai 2027", "date attendue des principales obligations"]],
    en: [["2011", "the rules that apply today"], ["2023", "the Act taking over"], ["mid-May 2027", "when the main duties are expected"]],
  },
  "acte-hors-nomenclature-kine": {
    fr: [["70 €", "de dépassement : l'information écrite devient obligatoire"], ["25 €", "une note est due à partir de ce montant"]],
    en: [["€70", "of extra fees: written information becomes mandatory"], ["€25", "a bill is due from this amount"]],
  },
  "forfait-fami-kine": {
    fr: [["490 €", "l'aide de base, cinq prérequis remplis"], ["1 115 €", "par an au maximum"], ["1er mars 2027", "fin de la déclaration pour 2026"]],
    en: [["€490", "basic payment, all five prerequisites met"], ["€1,115", "a year at most"], ["1 March 2027", "last day to declare for 2026"]],
  },
  "appli-kine-hebergement-hds": {
    fr: [["HDS 2.0", "la seule version valable aujourd'hui"], ["16 mai 2026", "fin de la période de transition"]],
    en: [["HDS 2.0", "the only version that counts today"], ["16 May 2026", "end of the transition period"]],
  },
  "remboursement-seance-kine": {
    fr: [["17,90 €", "la séance prise en exemple"], ["60 %", "remboursés, soit 10,74 €"], ["1 €", "de franchise par séance"], ["100 %", "en ALD"]],
    en: [["€17.90", "the session used as an example"], ["60%", "reimbursed, or €10.74"], ["€1", "deductible per session"], ["100%", "for a long-term condition (ALD)"]],
  },
  "exercices-kine-a-la-maison": {
    fr: [["70 %", "des patients, au plus, ne suivent pas tout leur programme"], ["220", "exercices notés dans le carnet"], ["176", "comptés par le capteur"]],
    en: [["70%", "of patients, at most, do not follow the full programme"], ["220", "exercises written in the diary"], ["176", "counted by the sensor"]],
  },
  "alternative-wibbi-physiotec": {
    fr: [["30 jours", "d'essai, puis un prix sur devis"], ["20 000", "vidéos d'exercices annoncées"], ["1993", "création de Physiotec, devenu Wibbi"]],
    en: [["30 days", "of trial, then a quoted price"], ["20,000", "exercise videos claimed"], ["1993", "Physiotec founded, now Wibbi"]],
  },
  "cotation-kine-ngap-2026": {
    fr: [["2,21 €", "la lettre clé en métropole"], ["2,43 €", "dans les DOM"], ["17,88 €", "une lombalgie, RAM 8,09"], ["95", "cotations dans le tableau complet"]],
    en: [["€2.21", "key letter in mainland France"], ["€2.43", "in the overseas departments"], ["€17.88", "low back pain, RAM 8.09"], ["95", "codes in the full table"]],
  },
  "prix-seance-kine": {
    fr: [["17,66 à 17,97 €", "le tarif de la plupart des séances"], ["60 %", "remboursés par l'Assurance Maladie"], ["1 €", "à votre charge en général"]],
    en: [["€17.66 to €17.97", "the rate for most sessions"], ["60%", "reimbursed by the state scheme"], ["€1", "usually left for you to pay"]],
  },
  "logiciel-facturation-kine-prix": {
    fr: [["45 €", "par mois, à partir de, pour Vega"], ["35 €", "TTC par mois pour Topaze Air Kiné"], ["490 €", "par an, l'aide de base du FAMI"]],
    en: [["€45", "a month and up for Vega"], ["€35", "a month incl. VAT for Topaze Air Kiné"], ["€490", "a year, the basic FAMI payment"]],
  },
  "kine-tiers-payant": {
    fr: [["60 %", "du tarif payés par la caisse"], ["1 €", "de franchise par séance"], ["70 €", "de franchise au plus par an"]],
    en: [["60%", "of the rate paid by the state scheme"], ["€1", "deducted per session"], ["€70", "deducted at most per year"]],
  },
  "ordonnance-kine-validite-nombre-seances": {
    fr: [["1 an", "au plus avant de commencer, conseil de l'Assurance maladie"], ["10 séances", "le seuil de la fiche de synthèse au médecin"], ["16e séance", "accord préalable pour une lombalgie"]],
    en: [["1 year", "at most before starting, as the state scheme advises"], ["10 sessions", "from which the doctor gets a summary"], ["Session 16", "prior approval for low back pain"]],
  },
  "cotisation-ordre-kine": {
    fr: [["280 €", "kiné libéral ou mixte"], ["75 €", "kiné salarié"], ["50 €", "kiné retraité"], ["90 €", "société d'exercice"]],
    en: [["€280", "self-employed or mixed practice"], ["€75", "salaried physio"], ["€50", "retired physio"], ["€90", "practice company"]],
  },
  "gestion-tiers-payant-kine": {
    fr: [["7 jours", "ouvrés au plus pour être payé"], ["1 €", "de pénalité au 8e ou 9e jour ouvré"], ["10 %", "de la part due à partir du 10e"]],
    en: [["7 working days", "at most to be paid"], ["€1", "penalty on the 8th or 9th working day"], ["10%", "of the share due from the 10th"]],
  },
  "salaire-kine": {
    fr: [["51 100 €", "revenu moyen par an en libéral"], ["43 500 €", "revenu médian en libéral"], ["2 102 €", "brut par mois à l'hôpital, au début"], ["85 729 €", "d'honoraires en 2025, avant charges"]],
    en: [["€51,100", "average self-employed income a year"], ["€43,500", "median self-employed income"], ["€2,102", "gross a month to start in a hospital"], ["€85,729", "in fees in 2025, before expenses"]],
  },
  "cotisation-carpimko-kine": {
    fr: [["9 126 €", "à payer pour 40 000 € de revenu"], ["4 240 €", "de régime de base"], ["3 480 €", "de complémentaire"], ["1 022 €", "d'invalidité-décès"]],
    en: [["€9,126", "to pay on €40,000 of income"], ["€4,240", "basic pension"], ["€3,480", "supplementary pension"], ["€1,022", "disability and death cover"]],
  },
  "lexique-kine-abreviations": {
    fr: [["2,21 €", "la lettre clé en métropole"], ["2,43 €", "la lettre clé dans les DOM"], ["2,50 €", "l'IFD, le déplacement à domicile"], ["4 €", "l'IFS, le déplacement spécifique"]],
    en: [["€2.21", "key letter in mainland France"], ["€2.43", "key letter overseas"], ["€2.50", "IFD, the home visit fee"], ["€4", "IFS, the specific travel fee"]],
  },
  "nouveau-tarif-physiotherapie-2027-suisse": {
    fr: [["1er trimestre 2027", "décision attendue du Conseil fédéral"], ["70 %", "et plus jugent le tarif négatif"], ["2800", "physiothérapeutes interrogés"]],
    en: [["Early 2027", "Federal Council decision expected"], ["70%", "and more see the tariff as negative"], ["2,800", "physiotherapists surveyed"]],
  },
  "kine-sans-prescription-belgique": {
    fr: [["18 séances", "par an et par pathologie courante"], ["32,27 €", "la séance de 30 minutes au 1er janvier 2027"], ["6,25 €", "à charge du patient sans BIM"]],
    en: [["18 sessions", "a year for one common condition"], ["€32.27", "a 30-minute session from 1 January 2027"], ["€6.25", "patient share, ordinary rate"]],
  },
  "tarif-kine-2027-belgique": {
    fr: [["32,27 €", "la séance de 30 minutes au cabinet"], ["6,25 €", "à charge du patient sans BIM"], ["2,50 €", "à charge du patient avec BIM"]],
    en: [["€32.27", "a 30-minute session at the practice"], ["€6.25", "patient share without BIM status"], ["€2.50", "patient share with BIM status"]],
  },
  "kine-mycarenet-2027-belgique": {
    fr: [["1er janvier 2027", "début de l'obligation"], ["Quatre", "services MyCareNet à utiliser"], ["67 ans", "l'âge à partir duquel on est dispensé"]],
    en: [["1 January 2027", "start of the obligation"], ["Four", "MyCareNet services to use"], ["67", "the age from which you are exempt"]],
  },
  "nombre-physiotherapeutes-dans-le-monde": {
    fr: [["111 384", "kinés en activité en France"], ["80 224", "au Royaume-Uni"], ["51 155", "en Australie"], ["8 157", "en Irlande"]],
    en: [["111,384", "practising physios in France"], ["80,224", "in the United Kingdom"], ["51,155", "in Australia"], ["8,157", "in Ireland"]],
  },
  "remboursement-kine-australie-medicare": {
    fr: [["74,55 AUD", "le tarif de l'item 10960"], ["63,40 AUD", "remboursés, soit 85 %"], ["5", "séances au plus par année civile"], ["20 minutes", "au moins par séance"]],
    en: [["A$74.55", "the schedule fee for item 10960"], ["A$63.40", "paid back, or 85%"], ["5", "sessions at most per calendar year"], ["20 minutes", "at least per session"]],
  },
  "tarifs-acc-kine-nouvelle-zelande": {
    fr: [["65,97 NZD", "la première consultation, hors taxe"], ["49,47 NZD", "la consultation de suivi, hors taxe"]],
    en: [["NZ$65.97", "first consultation, before GST"], ["NZ$49.47", "follow-up, before GST"]],
  },
  "remboursement-kine-canada": {
    fr: [["65 ans", "ou plus : l'Ontario paie"], ["19 ans", "ou moins : l'Ontario paie aussi"], ["23 $", "par visite en Colombie-Britannique"]],
    en: [["65", "or older: Ontario pays"], ["19", "or younger: Ontario pays too"], ["$23", "a visit in British Columbia"]],
  },
  "prix-logiciel-exercices-kine-royaume-uni": {
    fr: [["0 à 250 £", "par an pour un seul kiné"], ["20 %", "de TVA en plus chez certains"], ["14 jours", "d'essai sans carte chez Rehab My Patient"]],
    en: [["£0 to £250", "a year for a single physio"], ["20%", "VAT on top with some vendors"], ["14 days", "of trial without a card at Rehab My Patient"]],
  },
  "cotisations-physiotherapeute-royaume-uni": {
    fr: [["604,18 £", "par an au total"], ["123,34 £", "par an pour le HCPC"], ["480,84 £", "par an pour la CSP en 2027"]],
    en: [["£604.18", "a year in total"], ["£123.34", "a year for the HCPC"], ["£480.84", "a year for the CSP in 2027"]],
  },
  "frais-coru-physiotherapeute-irlande": {
    fr: [["100 €", "de frais annuels"], ["30 septembre", "date limite de renouvellement"]],
    en: [["€100", "annual fee"], ["30 September", "renewal deadline"]],
  },
  "logiciel-exercices-kine-inde": {
    fr: [["699 roupies", "par mois chez PhysioCare PMS, GST comprise"], ["1 099 roupies", "par mois chez SmartPT"]],
    en: [["₹699", "a month at PhysioCare PMS, GST included"], ["₹1,099", "a month at SmartPT"]],
  },
  "enregistrement-ncahp-physiotherapeutes": {
    fr: [["7 décembre 2026", "ouverture du portail"], ["Trois États", "concernés au départ"], ["Cinq ans", "de validité"]],
    en: [["7 December 2026", "portal opened"], ["Three states", "to begin with"], ["Five years", "of validity"]],
  },
  "prix-seance-kine-prive-royaume-uni": {
    fr: [["65 à 82,50 £", "le premier rendez-vous de 45 minutes"], ["49 à 60 £", "le suivi de 30 minutes"]],
    en: [["£65 to £82.50", "a first 45-minute appointment"], ["£49 to £60", "a 30-minute follow-up"]],
  },
  "codes-suivi-a-distance-etats-unis": {
    fr: [["2 540 $", "le seuil 2027, kinésithérapie et orthophonie réunies"], ["2027", "l'année où Medicare resserre la règle"]],
    en: [["$2,540", "the 2027 threshold, PT and speech therapy combined"], ["2027", "the year Medicare tightens the rule"]],
  },
  "acces-direct-kine-hong-kong": {
    fr: [["25 juillet 2025", "date d'entrée en vigueur de la nouvelle loi"], ["12 mois", "de validité pour un diagnostic écrit"], ["2 000 heures", "de pratique pour un kiné de premier contact"]],
    en: [["25 July 2025", "the date the new law took effect"], ["12 months", "a written diagnosis stays valid"], ["2,000 hours", "of practice for a first-contact physio"]],
  },
  "carnet-douleur-imprimer-pdf": {
    fr: [["14 jours", "sur une seule feuille"], ["0 à 10", "une note le matin, une note le soir"], ["11 %", "des notes papier écrites à l'heure, étude de 2003"]],
    en: [["14 days", "on a single sheet"], ["0 to 10", "one score in the morning, one in the evening"], ["11%", "of paper notes written on time, 2003 study"]],
  },
  "reconnaissance-assureurs-physiotherapeute-royaume-uni": {
    fr: [["1 an", "d'inscription HCPC pour AXA Health"], ["5 ans", "pour le responsable d'un cabinet Bupa"], ["6 mois", "pour facturer WPA"]],
    en: [["1 year", "of HCPC registration for AXA Health"], ["5 years", "for a Bupa lead clinician"], ["6 months", "to invoice WPA"]],
  },
  "envoyer-videos-patient-royaume-uni": {
    fr: [["Article 9", "condition pour les données de santé"], ["Article 28", "contrat écrit avec le prestataire"]],
    en: [["Article 9", "extra condition for health data"], ["Article 28", "written contract with your provider"]],
  },
  "alternative-movehealth": {
    fr: [["7 000", "exercices annoncés par MoveHealth, au moins"], ["130", "sujets d'éducation du patient, au moins"]],
    en: [["7,000", "exercises advertised by MoveHealth, at least"], ["130", "patient education topics, at least"]],
  },
  "envoyer-exercices-video-patient": {
    fr: [["25 Mo", "maximum par message"], ["150 Mo", "cinq vidéos de 30 s, dans l'exemple"]],
    en: [["25 MB", "maximum per message"], ["150 MB", "five 30-second videos, in the example"]],
  },
  "logiciel-exercices-kine-gratuit": {
    fr: [["0 €", "pour le kiné chez EasyPhysio, sans limite de patients"], ["3 patients", "au maximum dans les versions gratuites de FullPhysio et Kinedo"], ["19 à 50 €", "par mois, l'abonnement courant des logiciels payants"]],
    en: [["€0", "for the physio at EasyPhysio, with no patient limit"], ["6 clients", "the limit of Rehab Guru's free plan"], ["€19 to €50", "a month, the usual subscription for paid software"]],
  },
  "application-kine": {
    fr: [["4,8", "la meilleure note : Rempleo, App'Ines et FullPhysio"], ["24 décembre 2026", "notes lues sur l'App Store français"], ["31 janvier 2027", "arrêt de Kobus, l'appli de bilans"]],
    en: [["4.8", "the best rating: Rempleo, App'Ines and FullPhysio"], ["24 December 2026", "ratings read on the French App Store"], ["31 January 2027", "Kobus, the assessment app, closes"]],
  },
};
