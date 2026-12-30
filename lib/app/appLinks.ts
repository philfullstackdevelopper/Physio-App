// Liens qui ouvrent directement l'appli mobile (« universal links » chez Apple,
// « App Links » chez Google) au lieu du navigateur, quand elle est installée :
// connexion, espaces kiné et patient, et depuis le 2026-12-30 l'invitation et
// le QR code du kiné (/invitation, /rejoindre) : le patient crée son compte dans
// l'appli. Les pages vitrine restent dans le navigateur, ainsi que les offres
// (/activer, /patient/suivi) : jamais de paiement dans l'appli (règles d'Apple).
// Même liste pour Android dans mobile/app.json (intentFilters).
//
// Les deux fichiers publiés sous /.well-known/ ont besoin d'identifiants que
// Philippe obtient en créant ses comptes développeur :
//   - APPLE_TEAM_ID : identifiant d'équipe Apple (10 caractères) ;
//   - ANDROID_CERT_SHA256 : empreinte(s) SHA-256 du certificat de l'appli
//     Android (Google Play Console → Intégrité de l'appli), séparées par des
//     virgules.
// Tant qu'ils manquent, les fichiers renvoient 404 et les liens s'ouvrent
// simplement dans le navigateur.

export const APP_BUNDLE_ID = "fr.easyphysio.app";

/** Restent dans le navigateur ; lus avant la liste suivante. */
export const BROWSER_ONLY_PATHS = ["/patient/suivi*", "/patient/appli*"];
export const APP_LINK_PATHS = ["/login*", "/patient*", "/dashboard*", "/apres-connexion", "/invitation*", "/rejoindre/*"];
