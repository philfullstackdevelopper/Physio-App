// « Alternative à… » (audit du 2026-12-30) : les outils que les kinés comparent
// avant de choisir. Chaque prix a été lu sur la page de l'éditeur le 30/12/2026.
// Règles : dire ce que l'autre outil fait mieux, dire que la page est publiée par
// EasyPhysio, n'écrire que ce qui est sur la page de l'éditeur.
import type { Guide } from "./guides.ts";

const DAY = "2026-12-30";

export const ALTERNATIVE_GUIDES: Guide[] = [
  {
    slug: "alternative-axomove",
    audience: "kine",
    published: DAY,
    updated: DAY,
    text: {
      fr: {
        title: "Alternative à Axomove : prix 2026, limites et option gratuite pour le kiné",
        seoTitle: "Alternative à Axomove : prix 2026 et option gratuite",
        seoDescription: "Axomove coûte 30 ou 60 € par mois au kiné. Ce que chaque pack contient, le vrai reste à charge avec le FAMI, et une alternative gratuite pour le cabinet.",
        description: "Prix des deux packs d'Axomove, reste à charge avec le FAMI, comparaison avec EasyPhysio, et les cas où Axomove reste le meilleur choix.",
        summary: "Axomove coûte 30 € TTC par mois au kiné pour les exercices, ou 60 € avec la vidéo et la messagerie. EasyPhysio, que nous éditons, est gratuit pour le kiné, sans limite de patients : c'est le patient qui paie l'accès. Pour le télésoin ou un grand catalogue, gardez Axomove.",
        faq: [
          { q: "Axomove est-il gratuit pour les kinés ?", a: "Non. Axomove propose 15 jours d'essai, puis un abonnement à 30 € ou 60 € par mois. Sa page pour les kinés n'affiche aucune formule gratuite dans la durée." },
          { q: "Axomove est-il hébergé en France ?", a: "Oui. Axomove écrit que sa base de données est hébergée en France chez un prestataire certifié HDS et ISO 27001. EasyPhysio est aussi hébergé en France, chez Scalingo, certifié HDS." },
          { q: "Peut-on ajouter ses propres vidéos ?", a: "Oui, dans les deux outils. Axomove permet de créer vos exercices et de les ajouter au catalogue. EasyPhysio accepte vos vidéos à côté de sa bibliothèque." },
          { q: "Axomove a-t-il un engagement ?", a: "Non. Sa page indique un abonnement mensuel ou annuel, annulable à tout moment. L'année revient à dix mois payés." },
        ],
        sections: [
          {
            heading: "Combien coûte Axomove en 2026 ?",
            paragraphs: [
              "Axomove vend deux packs aux kinés. Le premier sert à prescrire des exercices. Le second ajoute la vidéo et la messagerie cryptée. Les prix sont TTC, lus sur sa page le 30 décembre 2026, avec 15 jours d'essai et un nombre de patients illimité.",
              "À noter avant de choisir : la messagerie avec le patient n'apparaît que dans le pack à 60 €.",
            ],
            table: {
              columns: ["", "Pack Exercices", "Pack Télésoin"],
              rows: [
                ["Par mois", "30 €", "60 €"],
                ["Par an", "300 €", "600 €"],
                ["Catalogue d'exercices", "Oui", "Oui"],
                ["Suivi d'activité du patient", "Oui", "Oui"],
                ["Messagerie cryptée", "Non listée", "Oui"],
                ["Rendez-vous en vidéo", "Non listés", "Oui, illimités"],
              ],
            },
          },
          {
            heading: "Le FAMI paie-t-il Axomove en entier ?",
            paragraphs: [
              "Pas pour le pack Télésoin. L'aide de 350 € concerne l'équipement de vidéotransmission. Le pack coûte 600 € par an : il reste 250 € à votre charge, une fois l'aide versée.",
              "Vous avancez la somme, puis l'Assurance maladie verse l'aide l'année suivante si les conditions sont remplies. Le détail et le calculateur sont dans [le guide du FAMI 2026](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Axomove et EasyPhysio, point par point",
            paragraphs: [
              "La différence principale est la personne qui paie. Avec Axomove, le cabinet paie chaque mois, quel que soit le nombre de patients. Avec EasyPhysio, le cabinet ne paie rien et le patient qui choisit le suivi paie son accès : {low} € à {high} € par mois après {trial} jours d'essai.",
              "Le programme du kiné s'ajoute, au prix qu'il fixe : {kine} € par mois par défaut, ou zéro. Cette somme lui revient sans commission.",
            ],
            table: {
              columns: ["", "Axomove", "EasyPhysio (nous)"],
              rows: [
                ["Prix pour le kiné", "300 € ou 600 € par an", "0 €"],
                ["Prix pour le patient", "Aucun prix patient sur la page kiné", "{low} à {high} € par mois, plus le programme du kiné"],
                ["Exercices en vidéo", "Plus de 1 800", "Une centaine, plus vos vidéos"],
                ["Rendez-vous en vidéo", "Oui, à 60 € par mois", "Non"],
                ["Douleur et séances faites", "Oui", "Oui"],
                ["Export PDF", "Oui", "Non, [fiches vierges à imprimer](/fiches-patients)"],
                ["Hébergement", "France, HDS", "France, HDS"],
              ],
            },
          },
          {
            heading: "Quand garder Axomove ?",
            paragraphs: ["Restez chez Axomove si l'un de ces points compte pour vous. Nous ne les couvrons pas."],
            bullets: [
              "Vous faites du télésoin, ou vous voulez utiliser l'aide FAMI pour la vidéotransmission.",
              "Vous prescrivez en neurologie, en post-partum ou à des patients amputés : son catalogue cite ces domaines.",
              "Vous utilisez ses quiz, ses fiches de pathologie et ses 50 programmes modèles.",
              "Vous ne voulez pas que vos patients paient un accès.",
              "Vous travaillez dans un établissement de santé : Axomove a une offre pour cela.",
            ],
          },
          {
            heading: "Quand EasyPhysio convient-il mieux ?",
            paragraphs: [
              "Prenons un kiné qui suit huit patients entre les séances, sans télésoin. Le pack Exercices lui coûte 300 € par an, même les mois creux. Avec EasyPhysio, il ne paie rien et peut arrêter sans démarche.",
              "Le patient ouvre un lien ou un QR code dans le navigateur de son téléphone, sans rien installer. Avant le rendez-vous, vous voyez les séances faites et la douleur notée. [La démo](/demo) montre les deux côtés, avec des patients fictifs et sans inscription.",
            ],
          },
          {
            heading: "Comment essayer les deux sans déranger vos patients",
            paragraphs: ["L'essai d'Axomove dure 15 jours. C'est assez pour comparer, si vous préparez les choses avant de le commencer."],
            bullets: [
              "Notez les dix exercices que vous donnez le plus.",
              "Cherchez-les dans les deux bibliothèques et comptez ceux qui manquent.",
              "Construisez la même séance dans les deux outils, avec un chronomètre.",
              "Ouvrez-la sur votre propre téléphone, comme le ferait un patient.",
              "Gardez les patients en cours où ils sont. Commencez avec un seul nouveau patient.",
            ],
          },
          {
            heading: "D'autres logiciels à regarder",
            paragraphs: [
              "Pour moins cher qu'Axomove, avec un abonnement : [Fullphysio](/guides/alternative-fullphysio) à 25 € par mois et [KineHub](/guides/alternative-andrew-kinehub) à 19 €. Pour tous les prix au même endroit : [le comparatif des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine). Pour savoir ce que fait un outil de ce type avant d'en choisir un : [notre logiciel d'exercices pour kinés](/logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "Axomove : offre et prix pour les kinés (page lue le 30/12/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Axomove : page d'accueil, hébergement des données (lue le 30/12/2026)", url: "https://www.axomove.com/" },
          { label: "Fullphysio : tarifs (page lue le 30/12/2026)", url: "https://www.fullphysio.com/tarification" },
          { label: "KineHub : tarifs (page lue le 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
      en: {
        title: "Axomove alternative: 2026 prices, limits and a free option for physios",
        seoTitle: "Axomove alternative: 2026 prices and a free option",
        seoDescription: "Axomove costs physios in France €30 or €60 a month. What each pack includes, what the FAMI aid leaves you to pay, and an alternative that is free for you.",
        description: "What Axomove's two packs cost, what is left to pay after the French FAMI aid, how it compares with EasyPhysio, and when to stay with Axomove.",
        summary: "Axomove, a French tool, costs the physio €30 a month for exercises, or €60 with video calls and messaging, tax included. EasyPhysio, which we make, is free for the physio with no patient limit, because the patient pays for access. For video consultations or a large catalogue, stay with Axomove.",
        faq: [
          { q: "Is Axomove free for physios?", a: "No. There is a 15-day trial, then a subscription at €30 or €60 a month. Its page for physios shows no lasting free plan." },
          { q: "Is Axomove hosted in France?", a: "Yes. Axomove says its database is hosted in France by a provider with HDS and ISO 27001 certification. EasyPhysio is hosted in France too, with Scalingo, certified HDS." },
          { q: "Can I add my own videos?", a: "Yes, in both tools. Axomove lets you create exercises and add them to the catalogue. EasyPhysio takes your videos alongside its library." },
          { q: "Does Axomove tie you to a contract?", a: "No. Its page describes a monthly or yearly subscription you can cancel at any time. A year costs the same as ten months." },
        ],
        sections: [
          {
            heading: "How much does Axomove cost in 2026?",
            paragraphs: [
              "Axomove sells two packs to physios. The first is for prescribing exercises. The second adds video calls and encrypted messaging. Prices include tax and were read on its page on 30 December 2026, with a 15-day trial and unlimited patients.",
              "One detail to check before you choose: messaging with the patient is only listed in the €60 pack.",
            ],
            table: {
              columns: ["", "Exercises pack", "Telehealth pack"],
              rows: [
                ["Per month", "€30", "€60"],
                ["Per year", "€300", "€600"],
                ["Exercise catalogue", "Yes", "Yes"],
                ["Patient activity tracking", "Yes", "Yes"],
                ["Encrypted messaging", "Not listed", "Yes"],
                ["Video appointments", "Not listed", "Yes, unlimited"],
              ],
            },
          },
          {
            heading: "Does the FAMI aid cover the whole price?",
            paragraphs: [
              "Not for the telehealth pack. FAMI is a yearly payment from the French health insurance, and its €350 option is for video consultation equipment. The pack costs €600 a year, so €250 is left to pay once the aid arrives.",
              "You pay first, and the aid comes the following year if you meet the conditions. Amounts and dates are in [our FAMI 2026 guide](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Axomove and EasyPhysio, point by point",
            paragraphs: [
              "The main difference is who pays. With Axomove, the practice pays every month, however many patients use it. With EasyPhysio, the practice pays nothing and a patient who chooses follow-up pays for access: €{low} to €{high} a month after a {trial}-day trial.",
              "The physio's own programme is added, at the price they set: €{kine} a month by default, or zero. That money goes to the physio with no commission.",
            ],
            table: {
              columns: ["", "Axomove", "EasyPhysio (ours)"],
              rows: [
                ["Price for the physio", "€300 or €600 a year", "€0"],
                ["Price for the patient", "No patient price on the physio page", "€{low} to €{high} a month, plus the physio's programme"],
                ["Filmed exercises", "More than 1,800", "About 100, plus your own"],
                ["Video appointments", "Yes, at €60 a month", "No"],
                ["Pain and sessions done", "Yes", "Yes"],
                ["PDF export", "Yes", "No, [blank sheets to print](/fiches-patients)"],
                ["Hosting", "France, HDS", "France, HDS"],
              ],
            },
          },
          {
            heading: "When should you stay with Axomove?",
            paragraphs: ["Stay if one of these matters to you. We don't cover them."],
            bullets: [
              "You run video consultations, or want to use the FAMI aid for them.",
              "You treat neurological, postnatal or amputee patients: its catalogue names these areas.",
              "You use its quizzes, condition sheets and 50 template programmes.",
              "You don't want patients to pay for access.",
              "You work in a hospital or rehab centre: Axomove has an offer for that.",
            ],
          },
          {
            heading: "When does EasyPhysio fit better?",
            paragraphs: [
              "Take a physio who follows eight patients between appointments and does no video calls. The exercises pack costs them €300 a year, quiet months included. With EasyPhysio they pay nothing and can stop whenever they like.",
              "The patient opens a link or QR code in their phone's browser, with nothing to install. Before the appointment you see sessions done and pain ratings. [The demo](/demo) shows both sides with fictional patients and no sign-up.",
            ],
          },
          {
            heading: "How to try both without disturbing patients",
            paragraphs: ["Axomove's trial lasts 15 days. That is enough to compare, if you prepare before you start it."],
            bullets: [
              "Write down the ten exercises you give most.",
              "Search for them in both libraries and count what is missing.",
              "Build the same session in both tools, against the clock.",
              "Open it on your own phone, as a patient would.",
              "Leave current patients where they are. Start with one new patient.",
            ],
          },
          {
            heading: "Other tools to look at",
            paragraphs: [
              "Cheaper French subscriptions include [Fullphysio](/guides/alternative-fullphysio) at €25 a month and [KineHub](/guides/alternative-andrew-kinehub) at €19. Practising outside France? Start with [the comparison of home exercise software](/guides/comparatif-logiciel-exercices-kine), or see what [our own exercise software](/logiciel-exercices-kine) does.",
            ],
          },
        ],
        sources: [
          { label: "Axomove: offer and prices for physios (in French, read 30/12/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "Axomove: home page, data hosting (in French, read 30/12/2026)", url: "https://www.axomove.com/" },
          { label: "Fullphysio: pricing (in French, read 30/12/2026)", url: "https://www.fullphysio.com/tarification" },
          { label: "KineHub: pricing (in French, read 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
    },
  },
  {
    slug: "alternative-fullphysio",
    audience: "kine",
    published: DAY,
    updated: DAY,
    text: {
      fr: {
        title: "Alternative à Fullphysio : prescrire au-delà de 3 patients sans abonnement",
        seoTitle: "Alternative à Fullphysio : prix et limite des 3 patients",
        seoDescription: "La version gratuite de Fullphysio s'arrête à 3 patients, puis 25 € par mois. Prix étudiant et jeune diplômé, comparaison, et une alternative sans limite.",
        description: "Ce que contient la version gratuite de Fullphysio, ce que coûtent les autres, et à qui convient une alternative sans limite de patients.",
        summary: "La version gratuite de Fullphysio permet de prescrire à 3 patients. Ensuite, comptez 25 € par mois ou 249 € par an. EasyPhysio, que nous éditons, est gratuit pour le kiné sans limite de patients, car le patient paie son accès. Pour la veille scientifique et la formation, Fullphysio n'a pas d'équivalent chez nous.",
        faq: [
          { q: "Fullphysio est-il gratuit ?", a: "En partie. La formule Découverte coûte 0 € mais limite la prescription d'exercices à 3 patients, avec un accès réduit aux ressources et à l'IA." },
          { q: "Combien coûte Fullphysio pour un étudiant ?", a: "88,80 € par an, affichés 89 € sur sa page de tarifs. La réduction vaut pendant toutes les années d'études." },
          { q: "Comment le patient reçoit-il ses exercices avec Fullphysio ?", a: "Par un e-mail avec un lien vers son programme en vidéo, à ouvrir sur ordinateur ou téléphone. Il indique ensuite sa douleur et la difficulté ressentie. Le PDF est aussi possible." },
          { q: "Où sont hébergées les données ?", a: "Fullphysio écrit que les données sont dans l'Union européenne, avec la certification HDS. Celles d'EasyPhysio sont en France, chez Scalingo, certifié HDS." },
        ],
        sections: [
          {
            heading: "Combien coûte Fullphysio en 2026 ?",
            paragraphs: [
              "La page de tarifs, lue le 30 décembre 2026, affiche une formule gratuite et une formule payante. Deux réductions existent : pour les étudiants et pour les kinés diplômés depuis moins de deux ans. Tout est TTC et sans engagement de durée au mois.",
              "Pour un jeune diplômé, la réduction vaut un an. La deuxième année passe à 249 €.",
            ],
            table: {
              columns: ["Formule", "Prix", "À savoir"],
              rows: [
                ["Découverte", "0 €", "3 patients au maximum, ressources limitées"],
                ["Illimité, au mois", "25 € par mois", "Résiliable à tout moment"],
                ["Illimité, à l'année", "249 € par an", "Soit 20,75 € par mois"],
                ["Étudiant", "88,80 € par an", "Pendant toutes les études"],
                ["Jeune diplômé", "124,50 € la première année", "Puis 249 €"],
                ["Groupe", "Sur devis", "Selon la taille du cabinet"],
              ],
            },
          },
          {
            heading: "À partir de quand la limite des 3 patients gêne-t-elle ?",
            paragraphs: [
              "Dès la première semaine, dans un cabinet ordinaire. Trois patients suffisent pour tester l'outil, pas pour travailler avec. Au quatrième, il faut choisir : prendre l'abonnement, ou retirer quelqu'un.",
              "Avec EasyPhysio, il n'y a pas de quatrième patient payant pour vous. Le nombre de patients et de programmes est libre.",
            ],
          },
          {
            heading: "Fullphysio et EasyPhysio, point par point",
            paragraphs: [
              "Les deux envoient des exercices en vidéo et ramènent la douleur du patient au kiné. Le reste diffère beaucoup. Fullphysio est une plateforme de connaissances avec la prescription dedans. EasyPhysio fait une seule chose : le suivi des exercices à la maison.",
              "Le patient d'EasyPhysio paie {low} € à {high} € par mois après {trial} jours d'essai, plus le programme de son kiné si celui-ci le fait payer ({kine} € par défaut, versés sans commission). Si vos patients ne peuvent pas payer, Fullphysio est le meilleur choix des deux.",
            ],
            table: {
              columns: ["", "Fullphysio Découverte", "Fullphysio Illimité", "EasyPhysio (nous)"],
              rows: [
                ["Prix pour le kiné", "0 €", "249 € par an", "0 €"],
                ["Patients", "3", "Sans limite", "Sans limite"],
                ["Douleur notée par le patient", "Oui", "Oui", "Oui"],
                ["Veille, tests cliniques, formation", "Accès limité", "Oui", "Non"],
                ["Bilan", "Voir l'éditeur", "Oui", "Non"],
                ["Hébergement", "Union européenne, HDS", "Union européenne, HDS", "France, HDS"],
              ],
            },
          },
          {
            heading: "Quand garder Fullphysio ?",
            paragraphs: ["Beaucoup de kinés paient Fullphysio pour ses contenus autant que pour ses exercices. Dans ces cas, ne changez pas :"],
            bullets: [
              "Vous lisez ses synthèses scientifiques et ses fiches de tests cliniques.",
              "Vous suivez ses modules, ses webinaires ou ses formations.",
              "Vous rédigez vos bilans dans l'outil.",
              "Vous voulez une application iOS et Android pour vous, au cabinet.",
            ],
          },
          {
            heading: "Peut-on utiliser les deux ?",
            paragraphs: [
              "Oui, et c'est une solution honnête à petit budget : la formule gratuite de Fullphysio pour jeter un œil aux ressources, EasyPhysio pour les exercices de tous vos patients. Rien n'est relié entre les deux, donc choisissez un seul outil par patient.",
              "Vous êtes étudiant ? [La démo d'EasyPhysio](/demo) est ouverte sans inscription, mais un vrai compte demande un numéro professionnel. Pour vos années d'études, le tarif à 88,80 € de Fullphysio est fait pour vous.",
            ],
          },
          {
            heading: "Les autres logiciels à comparer",
            paragraphs: [
              "[Axomove](/guides/alternative-axomove) coûte 30 € par mois, avec la vidéo en option. [KineHub](/guides/alternative-andrew-kinehub) ouvre les exercices à 19 € par mois. [Les logiciels vraiment gratuits](/guides/logiciel-exercices-kine-gratuit) ont leur propre page, et [le comparatif complet](/guides/comparatif-logiciel-exercices-kine) réunit tous les prix. Pour voir ce que nous proposons : [EasyPhysio, logiciel d'exercices pour kinés](/logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "Fullphysio : tarifs et questions fréquentes (page lue le 30/12/2026)", url: "https://www.fullphysio.com/tarification" },
          { label: "Axomove : offre et prix pour les kinés (page lue le 30/12/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "KineHub : tarifs (page lue le 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
      en: {
        title: "Fullphysio alternative: go past 3 patients without a subscription",
        seoTitle: "Fullphysio alternative: prices and the 3-patient limit",
        seoDescription: "Fullphysio's free plan stops at 3 patients, then costs €25 a month. Student and new graduate prices, a comparison, and an option with no patient limit.",
        description: "What Fullphysio's free plan includes, what the paid ones cost, and who an alternative with no patient limit is for.",
        summary: "Fullphysio, a French platform, lets you prescribe to 3 patients for free. After that it costs €25 a month or €249 a year. EasyPhysio, which we make, is free for the physio with no patient limit, because the patient pays for access. For research summaries and training, we have nothing like Fullphysio.",
        faq: [
          { q: "Is Fullphysio free?", a: "Partly. The Discovery plan costs €0 but limits exercise prescription to 3 patients, with reduced access to resources and the AI assistant." },
          { q: "How much is Fullphysio for students?", a: "€88.80 a year, shown as €89 on its pricing page. The discount lasts for all your years of study." },
          { q: "How do patients get their exercises with Fullphysio?", a: "By e-mail, with a link to their video programme that opens on a computer or phone. They then report pain and difficulty. A PDF is possible too." },
          { q: "Where is the data hosted?", a: "Fullphysio says its data is in the European Union with HDS certification. EasyPhysio's is in France, with Scalingo, certified HDS." },
        ],
        sections: [
          {
            heading: "How much does Fullphysio cost in 2026?",
            paragraphs: [
              "Its pricing page, read on 30 December 2026, shows one free plan and one paid plan. There are two discounts: for students, and for physios who qualified less than two years ago. Prices include tax and the monthly plan has no minimum term.",
              "For a new graduate the discount lasts one year. The second year costs €249.",
            ],
            table: {
              columns: ["Plan", "Price", "Good to know"],
              rows: [
                ["Discovery", "€0", "3 patients at most, limited resources"],
                ["Unlimited, monthly", "€25 a month", "Cancel at any time"],
                ["Unlimited, yearly", "€249 a year", "That is €20.75 a month"],
                ["Student", "€88.80 a year", "For all your years of study"],
                ["New graduate", "€124.50 the first year", "Then €249"],
                ["Group", "On quote", "Depends on practice size"],
              ],
            },
          },
          {
            heading: "When does the 3-patient limit become a problem?",
            paragraphs: [
              "In an ordinary practice, within the first week. Three patients are enough to test the tool, not to work with it. At the fourth you either subscribe or remove someone.",
              "With EasyPhysio there is no fourth patient that costs you money. You can add as many patients and programmes as you like.",
            ],
          },
          {
            heading: "Fullphysio and EasyPhysio, point by point",
            paragraphs: [
              "Both send exercise videos and bring the patient's pain rating back to the physio. The rest is quite different. Fullphysio is a knowledge platform with prescription inside it. EasyPhysio does one thing: following exercises at home.",
              "An EasyPhysio patient pays €{low} to €{high} a month after a {trial}-day trial, plus their physio's programme if the physio charges for it (€{kine} by default, paid with no commission). If your patients can't pay, Fullphysio is the better choice of the two.",
            ],
            table: {
              columns: ["", "Fullphysio Discovery", "Fullphysio Unlimited", "EasyPhysio (ours)"],
              rows: [
                ["Price for the physio", "€0", "€249 a year", "€0"],
                ["Patients", "3", "No limit", "No limit"],
                ["Pain rated by the patient", "Yes", "Yes", "Yes"],
                ["Research, clinical tests, training", "Limited access", "Yes", "No"],
                ["Assessment", "Ask the vendor", "Yes", "No"],
                ["Hosting", "European Union, HDS", "European Union, HDS", "France, HDS"],
              ],
            },
          },
          {
            heading: "When should you stay with Fullphysio?",
            paragraphs: ["Many physios pay for Fullphysio's content as much as its exercises. In these cases, don't switch:"],
            bullets: [
              "You read its research summaries and clinical test sheets.",
              "You take its modules, webinars or courses.",
              "You write your assessments in the tool.",
              "You want an iOS and Android app for yourself at the practice.",
            ],
          },
          {
            heading: "Can you use both?",
            paragraphs: [
              "Yes, and on a small budget it makes sense: Fullphysio's free plan to look at the resources, EasyPhysio for the exercises of all your patients. Nothing links the two, so pick one tool per patient.",
              "Still studying? [The EasyPhysio demo](/demo) is open without sign-up, but a real account needs a professional number. For your student years, Fullphysio's €88.80 rate is made for you.",
            ],
          },
          {
            heading: "Other tools to compare",
            paragraphs: [
              "[Axomove](/guides/alternative-axomove) costs €30 a month, with video calls in a second pack. [KineHub](/guides/alternative-andrew-kinehub) opens exercises at €19 a month. [Free exercise software](/guides/logiciel-exercices-kine-gratuit) has its own page, and [the full comparison](/guides/comparatif-logiciel-exercices-kine) covers tools outside France. To see ours: [EasyPhysio home exercise software](/logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "Fullphysio: pricing and questions (in French, read 30/12/2026)", url: "https://www.fullphysio.com/tarification" },
          { label: "Axomove: offer and prices for physios (in French, read 30/12/2026)", url: "https://www.axomove.com/kinesitherapeute" },
          { label: "KineHub: pricing (in French, read 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
    },
  },
  {
    slug: "alternative-andrew-kinehub",
    audience: "kine",
    published: DAY,
    updated: DAY,
    text: {
      fr: {
        title: "Alternative à Andrew et KineHub : les prix, et une option sans abonnement",
        seoTitle: "Alternative à Andrew et KineHub : prix 2026 comparés",
        seoDescription: "Andrew coûte 39,90 ou 59,90 € par mois, KineHub 19 € pour les exercices. Ce que chaque formule contient, et une alternative gratuite pour le kiné.",
        description: "Andrew et KineHub : prix des formules, contenu, conditions d'essai, et à qui convient un outil d'exercices sans abonnement.",
        summary: "Andrew coûte 39,90 € ou 59,90 € par mois et par praticien. KineHub a un agenda gratuit, mais ses exercices commencent à 19 € par mois. EasyPhysio, que nous éditons, est gratuit pour le kiné car le patient paie l'accès. Pour un agenda ou des bilans dictés dans le même outil, KineHub est plus complet.",
        faq: [
          { q: "Andrew a-t-il une version gratuite ?", a: "Non. Il propose 15 jours d'essai, et demande une carte bancaire à l'inscription." },
          { q: "Que contient la version gratuite de KineHub ?", a: "L'agenda, le dossier patient et un nombre de patients illimité, sans limite de durée. La prescription d'exercices et l'application patient commencent avec Hub Essentiel, à 19 € par mois." },
          { q: "Les données sont-elles hébergées en France ?", a: "Oui pour les trois. Andrew, KineHub et EasyPhysio indiquent un hébergement en France certifié pour les données de santé (HDS)." },
          { q: "Peut-on faire du télésoin ?", a: "Avec Andrew Coach et avec KineHub à partir de Hub Distance. EasyPhysio n'a pas de rendez-vous en vidéo." },
        ],
        sections: [
          {
            heading: "Combien coûtent Andrew et KineHub ?",
            paragraphs: [
              "Prix par praticien, relevés sur les pages des deux éditeurs en décembre 2026. Chez Andrew, l'essai de 15 jours demande une carte bancaire. Chez KineHub, vous essayez Hub Pro 14 jours sans carte ; la carte est demandée pour démarrer une formule payante.",
            ],
            table: {
              columns: ["Formule", "Au mois", "À l'année", "Pour quoi faire"],
              rows: [
                ["Andrew Lite", "39,90 €", "34,90 € par mois", "Exercices, suivi, messagerie"],
                ["Andrew Coach", "59,90 €", "49,90 € par mois", "Le même, avec la téléconsultation"],
                ["HubFree (KineHub)", "0 €", "0 €", "Agenda et dossier, sans exercices"],
                ["Hub Essentiel", "19 €", "199 € par an", "Exercices, application patient, 3 bilans IA par mois"],
                ["Hub Distance", "35 €", "350 € par an", "Le télésoin en plus"],
                ["EasyPhysio (nous)", "0 €", "0 €", "Exercices et suivi seulement"],
              ],
            },
          },
          {
            heading: "Sur un an, que paie un kiné seul ?",
            paragraphs: [
              "Pour prescrire des exercices et suivre ses patients, sans télésoin : 418,80 € avec Andrew Lite en paiement annuel, 199 € avec Hub Essentiel, 0 € avec EasyPhysio. Andrew et KineHub ne limitent pas le nombre de patients.",
              "L'aide FAMI de 350 € vise l'équipement de vidéotransmission. Elle peut couvrir Hub Distance, si vous remplissez les conditions. Voir [le guide du FAMI](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Outil complet ou outil d'exercices : comment choisir ?",
            paragraphs: [
              "Regardez ce que vous avez déjà. Un cabinet équipé de Vega, Topaze ou Doctolib a son agenda et sa facturation. Il lui manque les exercices à la maison, et un second agenda ne lui sert à rien.",
              "Un kiné qui s'installe est dans le cas inverse. Un agenda gratuit et des bilans dictés lui feront gagner plus de temps qu'un outil d'exercices seul.",
            ],
            table: {
              columns: ["Votre situation", "À regarder d'abord"],
              rows: [
                ["Vous cherchez aussi un agenda", "KineHub"],
                ["Vous dictez vos bilans", "KineHub"],
                ["Vous vendez un suivi à distance avec téléconsultation", "Andrew Coach"],
                ["Vous voulez seulement les exercices, sans facture", "EasyPhysio"],
                ["Vous préférez payer vous-même, pas votre patient", "KineHub ou Andrew Lite"],
              ],
            },
          },
          {
            heading: "Qui paie avec EasyPhysio ?",
            paragraphs: [
              "Le patient qui choisit le suivi : {low} € à {high} € par mois selon la durée, après {trial} jours d'essai. Vous pouvez faire payer votre programme en plus, {kine} € par mois par défaut, ou le laisser à zéro. Cette somme arrive sur votre compte sans commission.",
              "Andrew Coach permet aussi de vendre un abonnement au patient, à un prix que vous fixez. Son site précise que des frais de plateforme s'appliquent sur ce montant.",
            ],
          },
          {
            heading: "Quand choisir Andrew ou KineHub ?",
            paragraphs: ["Nous vous conseillons l'un des deux dans ces cas :"],
            bullets: [
              "Vous voulez la vidéo : Andrew Coach ou Hub Distance.",
              "Vous voulez un algorithme qui propose des exercices : Andrew Lite en a un. EasyPhysio ne choisit jamais à votre place.",
              "Vous êtes plusieurs et voulez une bibliothèque commune : Andrew Centre, sur devis.",
              "Vous voulez l'agenda, le dossier et les exercices au même endroit : KineHub.",
            ],
          },
          {
            heading: "Essayer EasyPhysio en deux minutes",
            paragraphs: [
              "[La démo](/demo) s'ouvre sans compte ni carte : composez une séance, puis passez du côté du patient. Le patient reçoit un lien ou un QR code et n'installe rien. La bibliothèque compte une centaine d'exercices filmés, et vous ajoutez vos vidéos.",
              "Pour comparer plus large : [Axomove](/guides/alternative-axomove), [Fullphysio](/guides/alternative-fullphysio), [Physitrack](/guides/alternative-physitrack), ou [tous les prix des logiciels d'exercices](/guides/comparatif-logiciel-exercices-kine). Le détail de notre outil est sur la page [logiciel d'exercices pour kinés](/logiciel-exercices-kine).",
            ],
          },
        ],
        sources: [
          { label: "Andrew : formules, essai et hébergement (page lue le 30/12/2026 ; prix au mois lus le 24/12/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "KineHub : tarifs et comparatif des offres (page lue le 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
      en: {
        title: "Andrew and KineHub alternative: prices, and an option with no subscription",
        seoTitle: "Andrew and KineHub alternative: 2026 prices compared",
        seoDescription: "Andrew costs €39.90 or €59.90 a month, KineHub €19 for exercises. What each plan includes, and an alternative that is free for the physio.",
        description: "Andrew and KineHub, two French physio tools: plan prices, contents, trial terms, and who an exercise tool with no subscription is for.",
        summary: "Andrew costs €39.90 or €59.90 a month per practitioner. KineHub has a free calendar, but its exercises start at €19 a month. EasyPhysio, which we make, is free for the physio because the patient pays for access. If you want a calendar or dictated assessments in the same tool, KineHub does more.",
        faq: [
          { q: "Does Andrew have a free version?", a: "No. It has a 15-day trial and asks for a bank card when you sign up." },
          { q: "What is in KineHub's free version?", a: "The calendar, the patient file and unlimited patients, with no time limit. Exercise prescription and the patient app start with Hub Essentiel, at €19 a month." },
          { q: "Is the data hosted in France?", a: "Yes for all three. Andrew, KineHub and EasyPhysio state hosting in France with health data certification (HDS)." },
          { q: "Can you run video appointments?", a: "With Andrew Coach, and with KineHub from Hub Distance. EasyPhysio has no video appointments." },
        ],
        sections: [
          {
            heading: "How much do Andrew and KineHub cost?",
            paragraphs: [
              "Prices per practitioner, read on both vendors' pages in December 2026. Andrew's 15-day trial needs a bank card. KineHub lets you try Hub Pro for 14 days without one, and asks for a card when you start a paid plan.",
            ],
            table: {
              columns: ["Plan", "Paid monthly", "Paid yearly", "What it is for"],
              rows: [
                ["Andrew Lite", "€39.90", "€34.90 a month", "Exercises, follow-up, messaging"],
                ["Andrew Coach", "€59.90", "€49.90 a month", "The same, with video consultations"],
                ["HubFree (KineHub)", "€0", "€0", "Calendar and patient file, no exercises"],
                ["Hub Essentiel", "€19", "€199 a year", "Exercises, patient app, 3 AI assessments a month"],
                ["Hub Distance", "€35", "€350 a year", "Adds video appointments"],
                ["EasyPhysio (ours)", "€0", "€0", "Exercises and follow-up only"],
              ],
            },
          },
          {
            heading: "What does one physio pay over a year?",
            paragraphs: [
              "To prescribe exercises and follow patients, without video calls: €418.80 with Andrew Lite paid yearly, €199 with Hub Essentiel, €0 with EasyPhysio. Neither Andrew nor KineHub limits the number of patients.",
              "In France, the €350 FAMI option is for video consultation equipment. It can cover Hub Distance if you meet the conditions. See [the FAMI guide](/guides/forfait-fami-kine).",
            ],
          },
          {
            heading: "Full practice tool or exercise tool: how do you choose?",
            paragraphs: [
              "Look at what you already have. A practice running Vega, Topaze or Doctolib has its calendar and billing. What it lacks is exercises at home, and a second calendar is no use.",
              "A physio who is just setting up is in the opposite position. A free calendar and dictated assessments will save them more time than an exercise tool alone.",
            ],
            table: {
              columns: ["Your situation", "Look at first"],
              rows: [
                ["You also need a calendar", "KineHub"],
                ["You dictate your assessments", "KineHub"],
                ["You sell remote follow-up with video calls", "Andrew Coach"],
                ["You only want exercises, with no bill", "EasyPhysio"],
                ["You would rather pay yourself than have patients pay", "KineHub or Andrew Lite"],
              ],
            },
          },
          {
            heading: "Who pays with EasyPhysio?",
            paragraphs: [
              "The patient who chooses follow-up: €{low} to €{high} a month depending on the length, after a {trial}-day trial. You can charge for your programme on top, €{kine} a month by default, or leave it at zero. That money reaches your account with no commission.",
              "Andrew Coach also lets you sell patients a subscription at a price you set. Its site says platform fees apply to that amount.",
            ],
          },
          {
            heading: "When should you choose Andrew or KineHub?",
            paragraphs: ["We would point you to one of them in these cases:"],
            bullets: [
              "You want video calls: Andrew Coach or Hub Distance.",
              "You want an algorithm that suggests exercises: Andrew Lite has one. EasyPhysio never chooses for you.",
              "You are a team and want a shared library: Andrew Centre, on quote.",
              "You want calendar, patient file and exercises in one place: KineHub.",
            ],
          },
          {
            heading: "Try EasyPhysio in two minutes",
            paragraphs: [
              "[The demo](/demo) opens with no account and no card: build a session, then switch to the patient's side. The patient gets a link or QR code and installs nothing. The library has about 100 filmed exercises, and you add your own videos.",
              "To compare more tools: [Axomove](/guides/alternative-axomove), [Fullphysio](/guides/alternative-fullphysio), [Physitrack](/guides/alternative-physitrack), or [all home exercise software prices](/guides/comparatif-logiciel-exercices-kine). Our own tool is described on the [home exercise software](/logiciel-exercices-kine) page.",
            ],
          },
        ],
        sources: [
          { label: "Andrew: plans, trial and hosting (in French, read 30/12/2026; monthly prices read 24/12/2026)", url: "https://www.andrewapp.com/#tarifs" },
          { label: "KineHub: pricing and plan comparison (in French, read 30/12/2026)", url: "https://www.kinehub.fr/tarifs" },
        ],
      },
    },
  },
  {
    slug: "alternative-rehab-guru",
    audience: "kine",
    published: DAY,
    updated: DAY,
    text: {
      fr: {
        title: "Alternative à Rehab Guru : prix 2026 et option gratuite pour le kiné",
        seoTitle: "Alternative à Rehab Guru : prix 2026 et option gratuite",
        seoDescription: "Rehab Guru coûte 12 £ par mois hors taxes, avec une version gratuite limitée à 6 clients. Le calcul sur un an et une alternative en français.",
        description: "Ce que coûte Rehab Guru, ce que permet sa version gratuite, et quand un outil français gratuit pour le kiné convient mieux.",
        summary: "Rehab Guru, un outil britannique, coûte 12 £ par mois hors taxes pour un praticien, avec une version gratuite limitée à 6 clients. EasyPhysio, que nous éditons, est gratuit pour le kiné sans limite de patients : le patient paie l'accès. Pour les notes, les rendez-vous et une grande bibliothèque, Rehab Guru va plus loin.",
        faq: [
          { q: "Rehab Guru est-il gratuit ?", a: "Il a une version gratuite avec tous les exercices, limitée à 6 clients, sans personnalisation ni modules. Chaque nouveau compte commence par un essai de la formule Pro." },
          { q: "Rehab Guru est-il en français ?", a: "Sa page de prix est en anglais. Vérifiez la langue des consignes pendant l'essai. EasyPhysio existe en français, anglais, allemand, néerlandais et japonais." },
          { q: "Les patients paient-ils avec Rehab Guru ?", a: "Non, l'application du patient est comprise. C'est l'inverse d'EasyPhysio, gratuit pour le kiné et payant pour le patient." },
        ],
        sections: [
          {
            heading: "Combien coûte Rehab Guru en 2026 ?",
            paragraphs: [
              "Le calculateur de sa page de prix, lu le 30 décembre 2026, part de 12 £ par mois ou 120 £ par an pour un praticien. La TVA britannique de 20 % s'ajoute. Plus bas, la même page montre encore des cartes Basic à 10 £ et Pro à 20 £ : demandez à l'éditeur quel prix s'applique à vous.",
            ],
            table: {
              columns: ["Ligne", "Prix hors taxes", "À savoir"],
              rows: [
                ["Version gratuite", "0 £", "6 clients, tous les exercices"],
                ["Prescription d'exercices", "12 £ par mois ou 120 £ par an", "Clients illimités, un praticien"],
                ["Notes, rendez-vous et autres modules", "En supplément", "Chaque module s'ajoute à la facture"],
                ["Assistant IA", "100 jetons compris par mois", "Dès 8 £ les 1 000 jetons en plus"],
              ],
            },
          },
          {
            heading: "Rehab Guru et EasyPhysio, point par point",
            paragraphs: [
              "Rehab Guru vend un abonnement au praticien et comprend l'application du patient. EasyPhysio ne facture rien au kiné : le patient paie {low} € à {high} € par mois après {trial} jours d'essai, plus le programme de son kiné ({kine} € par défaut, ou zéro).",
              "Les données d'EasyPhysio sont en France, chez un [hébergeur certifié HDS](/guides/appli-kine-hebergement-hds). En France, cette certification est obligatoire : posez la question à tout éditeur étranger.",
            ],
            table: {
              columns: ["", "Rehab Guru", "EasyPhysio (nous)"],
              rows: [
                ["Prix pour le kiné", "120 £ par an hors taxes", "0 €"],
                ["Version gratuite", "6 clients", "Sans limite de patients"],
                ["Exercices", "Plus de 6 000", "Une centaine, plus vos vidéos"],
                ["Notes et rendez-vous", "En supplément", "Non"],
                ["Application à installer", "Application patient gratuite", "Rien à installer, lien ou QR code"],
              ],
            },
          },
          {
            heading: "Quand garder Rehab Guru ?",
            paragraphs: ["Ces points sont sur sa page, et nous ne les avons pas :"],
            bullets: [
              "les notes de traitement, les rendez-vous et la facturation dans le même outil ;",
              "les liaisons avec des logiciels de cabinet ;",
              "une bibliothèque de plus de 6 000 exercices ;",
              "un portail et des e-mails aux couleurs de votre cabinet ;",
              "aucun paiement demandé au patient.",
            ],
          },
          {
            heading: "Vous exercez en France ?",
            paragraphs: [
              "Regardez d'abord les outils pensés pour votre pays : consignes en français, prix en euros, hébergement HDS annoncé. [Axomove](/guides/alternative-axomove), [Fullphysio](/guides/alternative-fullphysio) et [KineHub](/guides/alternative-andrew-kinehub) en font partie, comme [EasyPhysio](/logiciel-exercices-kine). [Le comparatif](/guides/comparatif-logiciel-exercices-kine) donne tous les prix.",
              "[Notre démo](/demo) s'essaie sans inscription, côté kiné et côté patient.",
            ],
          },
        ],
        sources: [
          { label: "Rehab Guru : prix et calculateur (en anglais, page lue le 30/12/2026)", url: "https://www.rehabguru.com/pricing" },
        ],
      },
      en: {
        title: "Rehab Guru alternative: what it costs in 2026, and a free option",
        seoTitle: "Rehab Guru alternative: 2026 pricing and a free option",
        seoDescription: "Rehab Guru costs £12 a month plus VAT, and its free plan stops at 6 clients. The yearly cost, what sits in paid modules, and a free option for physios.",
        description: "What Rehab Guru costs for a year, what its free plan allows, when to keep it, and an alternative that is free for the physio.",
        summary: "Rehab Guru costs £12 a month plus VAT for one clinician, and its free plan is limited to 6 clients. EasyPhysio, which we make, is free for the physio with no patient limit, because the patient pays for access. Keep Rehab Guru if you want notes, bookings and a 6,000-exercise library in one place.",
        faq: [
          { q: "Is Rehab Guru free?", a: "There is a free plan with all the exercises and templates, limited to 6 clients, with no customisation and no add-ons. Every new account starts with a trial of the Pro plan." },
          { q: "How much is Rehab Guru with VAT?", a: "£12 a month becomes £14.40 with 20% VAT. Paid yearly, £120 becomes £144." },
          { q: "Do patients pay for Rehab Guru?", a: "No, the client app is free. EasyPhysio works the other way round: free for the physio, paid by the patient." },
          { q: "Can I use EasyPhysio in the UK?", a: "Yes. Health data is hosted in France under the GDPR, and prices are in euros. See [exercise software in the UK](/home-exercise-software/uk) for the local rules." },
        ],
        sections: [
          {
            heading: "How much does Rehab Guru cost in 2026?",
            paragraphs: [
              "The calculator on its pricing page, read on 30 December 2026, starts at £12 a month or £120 a year for one clinician. VAT at 20% is added. Further down, the same page still shows a Basic card at £10 and a Pro card at £20, so ask which price applies to you before you pay.",
              "Extra clinicians are charged per user, with a lower rate as the team grows. Admin users who don't write notes or send exercises are free.",
            ],
            table: {
              columns: ["Item", "Price before VAT", "Good to know"],
              rows: [
                ["Free plan", "£0", "6 clients, all exercises and templates"],
                ["Exercise prescription", "£12 a month or £120 a year", "Unlimited clients, one clinician"],
                ["Notes, bookings, extra sites", "Added per module", "Each one raises the bill"],
                ["AI assistant (RGai)", "100 tokens a month included", "Top-ups from £8 for 1,000 tokens"],
              ],
            },
          },
          {
            heading: "What do you pay over a year?",
            paragraphs: [
              "One clinician who only prescribes exercises pays £144 with VAT on the yearly plan, or £172.80 paying month by month. That is one of the lower prices among UK tools: [Rehab My Patient](/guides/alternative-rehab-my-patient) lists £123.34 a year for one practitioner.",
              "The bill grows when you add notes and bookings. If your practice already runs Cliniko, Jane or WriteUpp, you have those, and you only need the exercise part.",
            ],
          },
          {
            heading: "Rehab Guru and EasyPhysio, side by side",
            paragraphs: [
              "Rehab Guru charges the clinician and includes the client app. EasyPhysio charges the clinician nothing: a patient who chooses follow-up pays €{low} to €{high} a month after a {trial}-day trial, plus the physio's own programme if they charge for it (€{kine} by default, or zero, with no commission).",
            ],
            table: {
              columns: ["", "Rehab Guru", "EasyPhysio (ours)"],
              rows: [
                ["Price for the clinician", "£120 a year before VAT", "€0"],
                ["Free plan", "6 clients", "No patient limit"],
                ["Exercises", "More than 6,000", "About 100, plus your own videos"],
                ["Notes and bookings", "Paid modules", "No"],
                ["Links to practice software", "Yes", "No"],
                ["What the patient installs", "Free client app", "Nothing: a link or QR code"],
              ],
            },
          },
          {
            heading: "When should you keep Rehab Guru?",
            paragraphs: ["All of this is on its page, and we have none of it:"],
            bullets: [
              "treatment notes, bookings and invoicing in the same tool",
              "integrations with practice management systems",
              "a library of more than 6,000 exercises",
              "a portal, e-mails and PDFs in your clinic's colours",
              "enterprise contracts for the NHS and other large employers",
              "no charge of any kind to the patient",
            ],
          },
          {
            heading: "When is EasyPhysio the better fit?",
            paragraphs: [
              "When you see more than six patients who need exercises, already have software for everything else, and don't want another monthly bill. You need to be comfortable telling patients that the app costs them a few euros a month.",
              "Before the next appointment you see which sessions were done and how much it hurt. [The demo](/demo) shows both sides with fictional patients, with no sign-up.",
            ],
          },
          {
            heading: "What else could you look at?",
            paragraphs: [
              "For UK prices side by side, see [exercise prescription software prices in the UK](/guides/prix-logiciel-exercices-kine-royaume-uni). For a larger library, [Physitrack](/guides/alternative-physitrack) costs £19.49 a month. For everything else, [the full comparison](/guides/comparatif-logiciel-exercices-kine) lists each tool with its price, and [our home exercise software page](/logiciel-exercices-kine) explains what we do and don't do.",
            ],
          },
        ],
        sources: [
          { label: "Rehab Guru: pricing page and calculator (read 30/12/2026)", url: "https://www.rehabguru.com/pricing" },
          { label: "Rehab My Patient: pricing (read 26/12/2026)", url: "https://www.rehabmypatient.com/pricing" },
          { label: "Physitrack: pricing (read 26/12/2026)", url: "https://www.physitrack.com/pricing" },
        ],
      },
    },
  },
];
