// Interrupteurs d'avant-lancement (Philippe, 2026-10-12). Fichier sans aucune
// dépendance, pour pouvoir être lu aussi bien par le serveur que par les
// composants d'affichage (en-tête, page Tarifs…).
//
// Tant que le site n'est pas lancé, le lien circule pour faire tester la
// plateforme et remplir la liste d'attente — mais personne ne doit créer de
// compte ni inviter de vrais patients :
//
//   SIGNUPS_OPEN = false
//     - /signup, /signup/kine et /signup/patient affichent « les inscriptions
//       ouvriront au lancement » avec le formulaire de liste d'attente ;
//     - /signup/finalize ne crée plus de fiche kiné ;
//     - sur la page d'accueil, les boutons « Créer un compte » deviennent
//       « Rejoindre la liste d'attente ».
//     Se connecter reste possible pour les comptes qui existent déjà : celui
//     de Philippe et les comptes de test créés depuis /admin.
//
//   PATIENT_INVITATIONS_OPEN = false
//     - « Ajouter un patient » et « Réactiver » n'envoient aucune invitation
//       (sauf pour l'administrateur — voir lib/launch.ts).
//
// LE JOUR DU LANCEMENT : passer les deux à `true`, et c'est tout.
export const SIGNUPS_OPEN = true;
// Ouvert le 2026-11-19 après le premier vrai test de paiement réussi
// (accès EasyPhysio 6,99 € + suivi kiné 6 €, note d'honoraires n° 1).
export const PATIENT_INVITATIONS_OPEN = true;

/** Où mènent les boutons d'inscription tant que SIGNUPS_OPEN est faux. */
export const WAITLIST_HREF = "/#liste-attente";

// Bibliothèque d'exercices réduite aux exercices filmés (Philippe, 2026-10-31,
// « pour le moment ») : liste dans lib/exercise/filmedExercises.ts. Les autres
// exercices de la plateforme sont cachés aux kinés, pas supprimés. Passer à
// false pour tout réafficher.
export const ONLY_FILMED_EXERCISES = true;

// Abonnement des kinés à EasyPhysio : arrêté le 2026-11-02 (le kiné utilise
// l'appli gratuitement ; EasyPhysio se rémunère sur les formules payées par
// les patients, lib/billing/reviewModel.ts). L'ancien drapeau
// KINE_SUBSCRIPTION_BILLING, la facturation mensuelle (cron du 1er) et le
// bouton « Lancer la facturation » de /admin ont été retirés
// (Philippe, 2026-11-06 : audit, on allège).

// Offre de lancement (Philippe, 2026-12-28) : tout patient qui souscrit
// jusqu'au 31 mars 2027 à 23 h 59, heure de Paris (heure d'été depuis le
// 28 mars 2027, d'où +02:00), a son PREMIER MOIS GRATUIT, annulable à tout
// moment. La carte est demandée au départ et prélevée seulement après ce mois.
// But : savoir si les patients sont prêts à payer. Remplace l'accès gratuit
// pour tous sans carte du 2026-12-07 ; les patients inscrits avant le
// changement le gardent (patients.trial_ends_at, migration 0109).
// Le 1er avril 2027, l'essai normal (7 jours) revient TOUT SEUL.
export const FIRST_MONTH_FREE_UNTIL = "2027-03-31T23:59:59+02:00";
