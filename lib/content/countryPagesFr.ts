import type { CountryPage } from "@/lib/content/countryPages";

// Pages « par pays » en français (2026-12-24) : /logiciel-exercices-kine/{belgique,suisse,maroc}.
// Même règle que les pages anglaises (countryPages.ts) : des faits propres au
// pays, lus dans les textes officiels, sinon Google y voit des pages satellites.
// Brouillon à relire par un juriste du pays. Tarifs INAMI : à revoir chaque
// année en janvier ; structure tarifaire suisse : décision attendue début 2027.
// Marqueurs {low} {high} {kine} {trial} {pilot} : lib/billing/patientPlans.ts.

const READ = "lu le 24/12/2026";

export const COUNTRY_PATH_FR = "/logiciel-exercices-kine";

export const COUNTRY_PAGES_FR: readonly CountryPage[] = [
  {
    slug: "belgique",
    country: "Belgique",
    checked: "2026-12-25",
    metaTitle: "Logiciel d'exercices kiné en Belgique : prix et règles 2027",
    description: "Prix des logiciels d'exercices pour kinés belges, tarifs INAMI 2026 et 2027, 18 séances par pathologie, dossier patient : ce qu'il faut savoir avant de choisir.",
    title: "Logiciel d'exercices pour kinés en Belgique : prix et règles",
    answer: "Pour un kiné belge, un logiciel d'exercices à domicile coûte 14,24 $ US par mois (SimpleSet), 22,95 € hors taxes (Physitrack) ou 30 € (Axomove, prix affiché en France). EasyPhysio est gratuit pour le kiné : vous composez un programme avec des exercices en vidéo, le patient le suit sur son téléphone, et vous voyez les séances faites et la douleur notée. Il ne remplace ni votre logiciel de cabinet ni l'attestation de soins.",
    sections: [
      {
        heading: "Combien coûte un logiciel d'exercices en Belgique ?",
        paragraphs: ["Prix pour un seul kiné, lus sur le site de chaque éditeur en décembre 2026. « HT » veut dire que la TVA s'ajoute."],
        table: {
          columns: ["Logiciel", "Prix pour le kiné", "Essai et conditions"],
          rows: [
            ["SimpleSet", "14,24 $ US par mois", "14 jours, carte bancaire demandée. Éditeur canadien"],
            ["Physitrack", "22,95 € HT par mois", "2 semaines. Plus de 18 000 exercices"],
            ["Axomove", "30 € TTC par mois (prix affiché en France)", "15 jours. Patients illimités"],
            ["EasyPhysio (le nôtre)", "0 €, sans abonnement", "Patients illimités. Le patient paie son accès : voir les [tarifs](/tarifs)"],
          ],
        },
      },
      {
        heading: "Et les logiciels de cabinet belges ?",
        paragraphs: ["Ils font un autre travail. Crossuite gère l'agenda, le dossier et la facturation, à partir de 6,45 € HT par mois plus 0,29 € par traitement. Rosa propose un agenda en ligne gratuit. Aucun des deux ne présente une bibliothèque d'exercices à prescrire sur son site : un outil d'exercices vient en plus."],
      },
      {
        heading: "Pourquoi suivre les exercices entre les séances ?",
        paragraphs: ["Parce que le nombre de séances mieux remboursées est limité : 18 par pathologie, pour 3 pathologies par an au maximum, dans le cas courant. Une partie de la rééducation se fait donc à la maison, sans vous. Voici ce que vaut une séance de 30 minutes au cabinet (code 560011). Les autres codes sont dans [les tarifs kiné 2027 en Belgique](/guides/tarif-kine-2027-belgique) :"],
        table: {
          columns: ["Kiné conventionné, code 560011", "2026", "Dès le 1er janvier 2027"],
          rows: [
            ["Honoraires", "31,64 €", "32,27 €"],
            ["Part du patient", "6,25 €", "6,25 €"],
            ["Part du patient, intervention majorée", "2,50 €", "2,50 €"],
          ],
        },
      },
      {
        heading: "EasyPhysio permet-il les séances à distance de l'INAMI ?",
        paragraphs: ["Non. Depuis le 1er juillet 2026, vous pouvez attester des séances individuelles en vidéo (codes 568035 à 568293), après une première séance en présence du patient, et jamais plus de deux séances à distance de suite. EasyPhysio ne fait pas d'appel vidéo. Un programme suivi à la maison n'est pas une séance : n'attestez rien pour lui."],
      },
      {
        heading: "Que demande la loi pour les données des patients ?",
        paragraphs: ["Le RGPD s'applique en Belgique comme en France, et les données peuvent circuler entre les deux pays. EasyPhysio stocke les données de santé en France, chez un [hébergeur certifié pour les données de santé](/guides/appli-kine-hebergement-hds). Il vous reste vos propres obligations :"],
        bullets: [
          "Signer un contrat de sous-traitance avec l'éditeur (RGPD, article 28). Nous n'en publions pas encore de modèle : écrivez à contact@easyphysio.fr avant d'inviter un vrai patient.",
          "Tenir la liste des catégories de personnes qui ont accès aux données de santé (loi du 30 juillet 2018, article 9).",
          "Garder le dossier du patient au moins 30 ans après le dernier contact (loi qualité du 22 avril 2019, article 35). EasyPhysio n'est pas ce dossier : gardez vos bilans et vos notes dans votre logiciel habituel.",
        ],
      },
      {
        heading: "Comment s'inscrire depuis la Belgique ?",
        paragraphs: ["Choisissez Belgique, puis entrez votre numéro INAMI. Si vous fixez un prix pour votre programme, Stripe le verse sur votre compte bancaire belge. Vous êtes conventionné ? Demandez d'abord à votre union professionnelle ou à l'INAMI si vous pouvez facturer ce suivi. Vous pouvez aussi laisser le prix à 0 €."],
      },
      {
        heading: "Quand choisir autre chose ?",
        bullets: [
          "Vos patients parlent une autre langue que le français, le néerlandais, l'allemand ou l'anglais.",
          "Vous cherchez un seul outil pour l'agenda, l'attestation et les exercices.",
          "Vous voulez des milliers d'exercices : notre bibliothèque est bien plus petite que celle de Physitrack.",
        ],
      },
    ],
    faq: [
      { q: "Existe-t-il un logiciel d'exercices gratuit pour les kinés belges ?", a: "Oui. EasyPhysio ne coûte rien au kiné. Le premier mois est offert au patient inscrit jusqu'au {pilot}. Ensuite, il paie {low} à {high} € par mois pour son accès, plus le prix que vous fixez pour votre programme." },
      { q: "La mutualité rembourse-t-elle EasyPhysio ?", a: "Non. L'accès à l'application n'est pas une prestation de l'INAMI. Dites-le au patient avant de l'inviter." },
      { q: "Le patient doit-il installer une application ?", a: "Non. Il ouvre votre lien ou votre QR code dans le navigateur de son téléphone." },
      { q: "Un patient peut-il venir sans prescription ?", a: "Pas encore sous le nouveau régime. Le projet d'arrêté royal de septembre 2026 n'était pas publié au 25 décembre, à notre connaissance. Détails : [kiné sans prescription en Belgique](/guides/kine-sans-prescription-belgique)." },
      { q: "Combien de kinés belges sont conventionnés ?", a: "64,34 % ont adhéré à la convention 2025-2026, selon l'INAMI. Le tarif non conventionné peut être plus élevé et le remboursement plus bas." },
    ],
    sources: [
      { label: `INAMI : tarifs des kinésithérapeutes au 1er janvier 2026, PDF (${READ})`, url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20260101.pdf" },
      { label: "INAMI : tarifs des kinésithérapeutes au 1er janvier 2027, PDF (lu le 25/12/2026)", url: "https://www.inami.fgov.be/SiteCollectionDocuments/tarif_kinesitherapeutes_20270701.pdf" },
      { label: `INAMI : honoraires, prix et remboursements, dont les tarifs 2027 (${READ})`, url: "https://www.inami.fgov.be/fr/themes/soins-de-sante-cout-et-remboursement/les-prestations-de-sante-que-vous-rembourse-votre-mutualite/prestations-de-soins-individuelles/honoraires-prix-et-remboursements/honoraires-prix-et-remboursements-des-kinesitherapeutes" },
      { label: `INAMI : prestations à distance (${READ})`, url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/kinesitherapeutes-prestations-a-distance" },
      { label: `INAMI : convention 2025-2026 (${READ})`, url: "https://www.inami.fgov.be/fr/professionnels/professionnels-de-la-sante/kinesitherapeutes/convention-2025-2026-pour-les-kinesitherapeutes" },
      { label: `Partenamut : droit au remboursement de la kiné, 18 séances (${READ})`, url: "https://www.partenamut.be/fr/faq/kine-droit-remboursement" },
      { label: `Loi qualité du 22 avril 2019 (${READ})`, url: "https://www.ejustice.just.fgov.be/eli/loi/2019/04/22/2019041141/justel" },
      { label: `Loi du 30 juillet 2018 sur les données personnelles (${READ})`, url: "https://www.ejustice.just.fgov.be/cgi_loi/change_lg.pl?language=fr&la=F&cn=2018073046&table_name=loi" },
    ],
  },
  {
    slug: "suisse",
    country: "Suisse",
    checked: "2026-12-25",
    metaTitle: "Logiciel d'exercices physio en Suisse : prix et règles 2027",
    description: "Logiciels d'exercices pour physiothérapeutes en Suisse : prix, 9 séances par ordonnance, nouveau tarif en attente et protection des données des patients (LPD).",
    title: "Logiciel d'exercices pour physiothérapeutes en Suisse : prix et règles",
    answer: "Pour un physiothérapeute en Suisse, un logiciel d'exercices à domicile coûte 14,24 $ US par mois (SimpleSet) ou 23,99 $ US hors taxes (Physitrack). EasyPhysio est gratuit pour le physio : vous composez un programme avec des exercices en vidéo, le patient le suit sur son téléphone, et vous voyez les séances faites et la douleur notée. Il ne remplace pas votre logiciel de cabinet.",
    sections: [
      {
        heading: "Combien coûte un logiciel d'exercices en Suisse ?",
        paragraphs: ["Prix pour un seul physio, lus sur le site de chaque éditeur le 24 décembre 2026."],
        table: {
          columns: ["Logiciel", "Prix pour le physio", "Essai et conditions"],
          rows: [
            ["SimpleSet", "14,24 $ US par mois", "14 jours, carte bancaire demandée"],
            ["Physitrack", "23,99 $ US par mois, hors taxes", "2 semaines. Plus de 18 000 exercices"],
            ["Wibbi", "Sur devis", "30 jours"],
            ["EasyPhysio (le nôtre)", "0, sans abonnement", "Patients illimités. Le patient paie son accès, en euros : voir les [tarifs](/tarifs)"],
          ],
        },
      },
      {
        heading: "PhysioApp fait-il la même chose ?",
        paragraphs: ["Non, malgré le nom. PhysioApp est un logiciel suisse de gestion de cabinet : agenda, dossiers, facturation. Il coûte 39.90 ou 59.90 CHF par mois et par utilisateur selon la formule. Sa page de tarifs ne mentionne pas de bibliothèque d'exercices à envoyer au patient."],
      },
      {
        heading: "Pourquoi suivre les exercices entre les séances ?",
        paragraphs: ["Parce que chaque ordonnance est courte, et que le patient en paie souvent une partie. Trois règles de l'assurance de base à garder en tête :"],
        bullets: [
          "9 séances au plus par ordonnance, et la première dans les 5 semaines.",
          "Au-delà de 36 séances, le médecin traitant doit envoyer un rapport et une proposition motivée au médecin-conseil de l'assureur.",
          "L'adulte paie d'abord sa franchise, de 300 à 2500 CHF par an, puis 10 % des coûts, jusqu'à 700 CHF par an.",
        ],
      },
      {
        heading: "Le tarif de la physiothérapie change-t-il en 2027 ?",
        paragraphs: ["Pas encore au 1er janvier. La nouvelle structure tarifaire, en unités de 5 minutes, a été déposée le 2 avril 2026. Physioswiss attend la décision du Conseil fédéral au premier trimestre 2027, donc une entrée en vigueur repoussée de quelques mois. En attendant, la structure de 2018 continue de s'appliquer, avec une valeur du point propre à chaque canton. Dans le projet, la position de téléconsultation exclut le contrôle des séquences d'exercice. Le détail : [nouveau tarif de la physiothérapie en 2027](/guides/nouveau-tarif-physiotherapie-2027-suisse)."],
      },
      {
        heading: "Puis-je confier les données de mes patients à un hébergeur en France ?",
        paragraphs: ["Oui, la loi sur la protection des données (LPD) le permet. La France figure sur la liste des États au niveau de protection adéquat (annexe 1 de l'ordonnance, OPDo). EasyPhysio stocke les données de santé en France, chez un [hébergeur certifié pour les données de santé](/guides/appli-kine-hebergement-hds). Il vous reste vos propres obligations :"],
        bullets: [
          "Les données de santé sont des « données sensibles » (LPD, article 5) : la douleur notée et l'historique des séances en font partie.",
          "Signer un contrat avec l'éditeur et vérifier qu'il protège les données (LPD, article 9). Vous restez responsable. Nous n'en publions pas encore de modèle : écrivez à contact@easyphysio.fr avant d'inviter un vrai patient.",
          "Vérifier qu'aucune règle de secret, légale ou signée avec un employeur, n'interdit de passer par un prestataire (même article). Certains cantons ont leurs propres règles : en cas de doute, demandez à votre association cantonale.",
        ],
      },
      {
        heading: "Comment s'inscrire depuis la Suisse ?",
        paragraphs: ["Choisissez Suisse, puis entrez votre numéro GLN : 13 chiffres qui commencent par 76. Si vous fixez un prix pour votre programme, il est en euros et Stripe le verse sur votre compte bancaire. Vous facturez à l'assurance de base ? Demandez d'abord à votre association si vous pouvez facturer ce suivi à part. Vous pouvez aussi laisser le prix à 0."],
      },
      {
        heading: "Quand choisir autre chose ?",
        bullets: [
          "Vos patients parlent italien : l'application existe en français, en allemand, en anglais et en néerlandais seulement.",
          "Vous exigez un hébergement en Suisse : le nôtre est en France.",
          "Vous voulez des prix en francs suisses : les nôtres sont en euros.",
          "Vous voulez des milliers d'exercices : notre bibliothèque est bien plus petite que celle de Physitrack.",
        ],
      },
    ],
    faq: [
      { q: "Existe-t-il un logiciel d'exercices gratuit pour les physios suisses ?", a: "Oui. EasyPhysio ne coûte rien au physio. Le premier mois est offert au patient inscrit jusqu'au {pilot}. Ensuite, il paie {low} à {high} € par mois pour son accès, plus le prix que vous fixez pour votre programme." },
      { q: "La caisse maladie rembourse-t-elle EasyPhysio ?", a: "Non, ne comptez pas dessus : l'accès à l'application est un achat du patient, pas une séance. Dites-le-lui avant de l'inviter." },
      { q: "Le patient doit-il installer une application ?", a: "Non. Il ouvre votre lien ou votre QR code dans le navigateur de son téléphone." },
    ],
    sources: [
      { label: `OPAS, article 5 : 9 séances par ordonnance (${READ})`, url: "https://www.fedlex.admin.ch/eli/cc/1995/4964_4964_4964/fr#art_5" },
      { label: `FMH : questions sur la physiothérapie, PDF (${READ})`, url: "https://contens30.fmh.ch/files/pdf27/faq_physiotherapie_fr.pdf" },
      { label: `ch.ch : franchise et quote-part (${READ})`, url: "https://www.ch.ch/fr/assurances/assurance-maladie/couts-de-l-assurance-maladie/" },
      { label: `Physioswiss, 10 décembre 2026 : nouvelle structure tarifaire, en allemand (${READ})`, url: "https://physioswiss.ch/beitraege/neue-tarifstruktur-fuer-physiotherapie-auf-kurs/" },
      { label: "OFSP : examen de la structure tarifaire (lu le 25/12/2026)", url: "https://www.bag.admin.ch/fr/modification-de-lordonnance-sur-la-fixation-et-ladaptation-de-structures-tarifaires-dans-lassurance-maladie-prestations-de-physiotherapie" },
      { label: "Document explicatif de la structure tarifaire, PDF (lu le 25/12/2026)", url: "https://physioswiss.ch/fr/wp-content/uploads/sites/1/260225_fr_a01b_erlaeuterungsdokument_zur_tarifstruktur_v1.pdf" },
      { label: `Physioswiss : valeurs du point par canton, PDF en allemand (${READ})`, url: "https://physioswiss.ch/wp-content/uploads/sites/1/260309_de-liste-tpw.pdf" },
      { label: `LPD, articles 5 et 9 (${READ})`, url: "https://www.fedlex.admin.ch/eli/cc/2022/491/fr" },
      { label: `OPDo, annexe 1 : États au niveau de protection adéquat (${READ})`, url: "https://www.fedlex.admin.ch/eli/cc/2022/568/fr#annex_1" },
      { label: `PhysioApp : tarifs (${READ})`, url: "https://www.physioapp.ch/fr/tarifs" },
    ],
  },
  {
    slug: "maroc",
    country: "Maroc",
    code: "MA",
    checked: "2026-12-25",
    metaTitle: "Logiciel d'exercices kiné au Maroc : prix et règles CNDP",
    description: "Prix des logiciels pour kinés au Maroc, formalités CNDP pour les données de santé et l'envoi en France, et ce qu'EasyPhysio fait et ne fait pas, en clair.",
    title: "Logiciel d'exercices pour kinés au Maroc : prix et règles",
    answer: "EasyPhysio est gratuit pour le kiné au Maroc : vous composez un programme d'exercices en vidéo, le patient le suit sur son téléphone, et vous voyez les séances faites et la douleur notée. Les données sont stockées en France : avant d'inviter un vrai patient, des formalités auprès de la CNDP sont nécessaires, y compris pour ce transfert.",
    sections: [
      {
        heading: "Combien coûte un logiciel pour kiné au Maroc ?",
        paragraphs: ["Prix lus sur le site de chaque éditeur le 25 décembre 2026. Les trois premiers gèrent le cabinet (agenda, dossiers, paiements) et ajoutent des fiches ou un envoi d'exercices. EasyPhysio ne fait que le programme à domicile."],
        table: {
          columns: ["Logiciel", "Prix pour le kiné", "Conditions affichées"],
          rows: [
            ["ClicGest", "à partir de 199 DH par mois", "Réglé à l'année, installé sur ordinateur"],
            ["KineSuite", "349 DH par mois ou 3 490 DH par an", "Premier mois offert"],
            ["KineDoc", "2 000 DH, une seule fois", "Licence à vie"],
            ["EasyPhysio (le nôtre)", "0 DH, sans abonnement", "Patients illimités"],
          ],
        },
      },
      {
        heading: "Que paie le patient ?",
        paragraphs: ["Le premier mois est offert pour toute inscription jusqu'au {pilot} ({trial} jours offerts après cette date), annulable à tout moment. Ensuite, il paie son accès à l'application, {low} à {high} € par mois selon la durée choisie. Le paiement se fait en euros : il faut une carte bancaire qui permet de payer à l'étranger.", "Vous ne pouvez pas faire payer votre programme par EasyPhysio : notre prestataire de paiement ne verse pas d'argent au Maroc. Le programme que vous composez est donc gratuit sur l'application."],
      },
      {
        heading: "Que demande la loi 09-08 pour les données de santé ?",
        paragraphs: ["La santé fait partie des données sensibles (article 1). Le kiné qui suit ses patients est, à notre lecture, le responsable du traitement : les démarches lui reviennent."],
        bullets: [
          "Informer le patient et obtenir son consentement.",
          "Faire les formalités auprès de la CNDP avant de commencer. La loi prévoit une déclaration pour les soins assurés par un praticien tenu au secret (article 22) ; le modèle CNDP de novembre 2025 pour le suivi des patients est une demande d'autorisation. Demandez à la CNDP quel régime s'applique à vous.",
          "Déclarer le transfert vers la France. La France figure sur la liste des pays à protection suffisante (délibération 236-2015), mais le transfert doit être notifié, et le modèle de 2025 exige une autorisation préalable.",
          "Signer un contrat avec l'éditeur en tant que sous-traitant (article 23). Nous n'en publions pas encore de modèle : écrivez à contact@easyphysio.fr avant d'inviter un patient.",
        ],
      },
      {
        heading: "Ce qu'EasyPhysio ne fait pas",
        bullets: [
          "Pas d'appel vidéo, pas d'agenda, pas de dossier patient ni de facturation.",
          "Aucune démarche n'a été faite par nous auprès de la CNDP.",
          "L'application existe en français, en anglais, en allemand et en néerlandais, pas en arabe.",
          "La bibliothèque compte une centaine d'exercices filmés à choisir : c'est peu comparé aux grands logiciels.",
          "Elle ne remplace pas la prescription médicale sur laquelle se fait la kinésithérapie.",
        ],
      },
      {
        heading: "Comment l'essayer ?",
        paragraphs: ["La [démo](/demo) s'ouvre sans compte et sans vraies données. Pour vous inscrire, choisissez Maroc et indiquez votre numéro professionnel."],
      },
    ],
    faq: [
      { q: "Existe-t-il un logiciel d'exercices gratuit pour les kinés au Maroc ?", a: "Oui. EasyPhysio ne coûte rien au kiné. Le premier mois est offert au patient inscrit jusqu'au {pilot}. Ensuite, son accès coûte {low} à {high} € par mois." },
      { q: "Les données de mes patients restent-elles au Maroc ?", a: "Non. Elles sont stockées en France, chez un hébergeur certifié pour les données de santé en droit français. Cette certification française ne remplace pas les formalités CNDP." },
      { q: "Le patient doit-il installer une application ?", a: "Non. Il ouvre votre lien ou votre QR code dans le navigateur de son téléphone." },
    ],
    sources: [
      { label: `Loi 09-08 sur la protection des données personnelles, PDF (lu le 25/12/2026)`, url: "https://adala.justice.gov.ma/api/uploads/2024/04/30/Protection%20des%20personnes%20physiques-1714464099884.pdf" },
      { label: `CNDP : délibération 236-2015, pays à protection suffisante (lu le 25/12/2026)`, url: "https://www.cndp.ma/wp-content/uploads/2023/12/deliberation-n-236-2015-18-12-2015.pdf" },
      { label: `CNDP : délibération D-941-2025, suivi des patients (lu le 25/12/2026)`, url: "https://www.cndp.ma/wp-content/uploads/2025/12/Deliberation-n%C2%B0-D-941-2025-du-28112025-relative-au-modele-de-demande-dautorisation-type-pour-les-traitements-de-suivi-des-patients-20251203.pdf" },
      { label: `CNDP : notifier un transfert à l'étranger (lu le 25/12/2026)`, url: "https://www.cndp.ma/notifier-une-demande-de-transfert-a-letranger/" },
      { label: `World Physiotherapy : la kinésithérapie au Maroc (lu le 25/12/2026)`, url: "https://world.physio/membership/morocco" },
      { label: `ClicGest (lu le 25/12/2026)`, url: "https://www.clicgest.ma/" },
      { label: `KineSuite : tarifs (lu le 25/12/2026)`, url: "https://www.kinesuite.com/en/pricing" },
      { label: `KineDoc (lu le 25/12/2026)`, url: "https://www.kinedoc.com/" },
    ],
  },
];

export const findCountryPageFr = (slug: string) => COUNTRY_PAGES_FR.find((c) => c.slug === slug);
