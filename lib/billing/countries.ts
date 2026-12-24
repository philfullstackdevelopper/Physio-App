// =============================================================================
// PAYS D'EXERCICE DU KINÉ — source unique, sans dépendance, lisible par le
// serveur comme par les écrans d'inscription.
//
// Depuis le 2026-11-19 (Philippe : « que des gens de partout puissent
// s'inscrire », modèle « une seule monnaie, conversion automatique ») :
//   - TOUS les pays du monde sont ouverts à l'inscription (WORLD_COUNTRIES,
//     sauf pays sous sanctions). Le kiné n'est payé que là où Stripe ouvre des
//     comptes Connect (STRIPE_CONNECT_COUNTRIES, vérifié le 2026-11-19 en
//     créant un compte de test par pays) ; ailleurs son programme est offert ;
//   - TOUT est facturé en EUROS, quel que soit le pays :
//       · l'accès EasyPhysio (le patient voit le montant dans sa monnaie à la
//         page de paiement grâce à l'« Adaptive Pricing » de Stripe) ;
//       · le programme du kiné (tarif libre de 0 à 500 €), que Stripe convertit
//         dans la monnaie du compte du kiné au moment de le payer.
//   - le pays décide encore : du pays du compte Stripe Connect, du numéro
//     professionnel demandé (lib/instructor/professionalId.ts) et des mentions
//     de la note d'honoraires (messages/<langue>/billing.json →
//     feeNoteCountry.<CODE>, brouillons hors France).
//
// Les obligations fiscales et juridiques propres à certains pays (TVA
// britannique dès la 1re livre, HIPAA aux États-Unis, TPS au Canada…) ne
// dépendent PAS de la monnaie : docs/international-billing.md les liste.
// Philippe a choisi d'ouvrir quand même (2026-11-19).
//
// Le pays est choisi à l'inscription et figé une fois le compte validé
// (migration 0101). La France reste exactement comme avant.
// =============================================================================

export type CurrencyCode = "eur" | "chf" | "gbp" | "cad" | "usd" | "aud" | "nzd";

export interface CountryConfig {
  /** Code ISO 3166-1 alpha-2 (aussi le `country` du compte Stripe Connect). */
  code: string;
  /** Monnaie de facturation : l'euro partout (conversion par Stripe). */
  currency: CurrencyCode;
  /** Ouvert à l'inscription (tous les pays de WORLD_COUNTRIES). */
  enabled: boolean;
  /**
   * Stripe peut payer un kiné de ce pays (compte Connect). Sinon le kiné
   * utilise l'appli normalement, mais son programme est forcément offert (0) :
   * ses patients ne paient que l'accès EasyPhysio.
   */
  kinePayouts: boolean;
}

/**
 * Pays où Stripe accepte un compte Connect créé par une plateforme française
 * (testé le 2026-11-19). Inde exclue : Stripe ne l'ouvre que sur invitation en
 * mode réel. Monaco, Maroc, Afrique… : refusés par Stripe.
 */
export const STRIPE_CONNECT_COUNTRIES: readonly string[] = [
  "FR",
  "AE", "AT", "AU", "BE", "BG", "BR", "CA", "CH", "CY", "CZ", "DE", "DK", "EE", "ES",
  "FI", "GB", "GI", "GR", "HK", "HR", "HU", "IE", "IT", "JP", "LI", "LT", "LU", "LV",
  "MT", "MX", "MY", "NL", "NO", "NZ", "PL", "PT", "RO", "SE", "SG", "SI", "SK", "TH", "US",
];

/**
 * Tous les pays du monde ouverts à l'inscription (Philippe, 2026-11-19 :
 * « au moins autant que possible »). Retirés : codes anciens ou en double,
 * territoires inhabités, et pays sous sanctions UE/US (Russie, Biélorussie,
 * Iran, Corée du Nord, Syrie, Cuba) — Stripe les refuse et les servir
 * mettrait en danger le compte Stripe d'EasyPhysio.
 */
export const WORLD_COUNTRIES: readonly string[] = [
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AS", "AT", "AU", "AW", "AX", "AZ", "BA",
  "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT",
  "BW", "BZ", "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CV",
  "CW", "CX", "CY", "CZ", "DE", "DJ", "DK", "DM", "DO", "DZ", "EC", "EE", "EG", "EH", "ER", "ES",
  "ET", "FI", "FJ", "FK", "FM", "FO", "FR", "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL",
  "GM", "GN", "GP", "GQ", "GR", "GT", "GU", "GW", "GY", "HK", "HN", "HR", "HT", "HU", "ID", "IE",
  "IL", "IM", "IN", "IQ", "IS", "IT", "JE", "JM", "JO", "JP", "KE", "KG", "KH", "KI", "KM", "KN",
  "KR", "KW", "KY", "KZ", "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY", "MA",
  "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT",
  "MU", "MV", "MW", "MX", "MY", "MZ", "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR",
  "NU", "NZ", "OM", "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PR", "PS", "PT", "PW", "PY",
  "QA", "RE", "RO", "RS", "RW", "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL",
  "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SZ", "TC", "TD", "TG", "TH", "TJ", "TK", "TL",
  "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ", "UA", "UG", "US", "UY", "UZ", "VA", "VC", "VE",
  "VG", "VI", "VN", "VU", "WF", "WS", "YE", "YT", "ZA", "ZM", "ZW",
];

/**
 * Territoires français traités comme la France (paiements, RPPS, SIRET, note
 * d'honoraires) : Guadeloupe, Martinique, Guyane, La Réunion, Mayotte,
 * Saint-Martin. Stripe les accepte à condition de créer le compte avec le pays
 * « France » (vérifié le 2026-12-25 :
 * support.stripe.com/questions/stripe-availability-for-outlying-territories-of-supported-countries).
 * Le code du territoire reste enregistré sur la fiche du kiné.
 * PAS dans la liste, car Stripe les refuse : Saint-Barthélemy (BL),
 * Saint-Pierre-et-Miquelon (PM), Polynésie (PF), Wallis-et-Futuna (WF),
 * Nouvelle-Calédonie (NC).
 * La TVA de ces territoires n'a pas été vérifiée par un comptable.
 */
export const FRENCH_TERRITORIES: readonly string[] = ["GP", "MQ", "GF", "RE", "YT", "MF"];

const STRIPE_SET = new Set([...STRIPE_CONNECT_COUNTRIES, ...FRENCH_TERRITORIES]);

/** France d'abord, puis les autres (l'écran les trie par nom dans la langue du visiteur). */
export const COUNTRIES: readonly CountryConfig[] = ["FR", ...WORLD_COUNTRIES.filter((c) => c !== "FR")].map((code) => ({
  code,
  currency: "eur",
  enabled: true,
  kinePayouts: STRIPE_SET.has(code),
}));

export const DEFAULT_COUNTRY = "FR";

export function countryConfig(code: string | null | undefined): CountryConfig | null {
  if (!code) return null;
  return COUNTRIES.find((x) => x.code === code.toUpperCase()) ?? null;
}

/** Pays ouvert ? (inconnu = non). */
export function isCountryEnabled(code: string | null | undefined): boolean {
  return countryConfig(code)?.enabled ?? false;
}

/**
 * Pays dont les règles s'appliquent au kiné (compte Stripe, RPPS, note
 * d'honoraires), à partir du code lu en base : vide (anciennes fiches) =
 * France ; territoire français de FRENCH_TERRITORIES = France.
 */
export function instructorCountry(code: string | null | undefined): string {
  const c = (code ?? DEFAULT_COUNTRY).toUpperCase();
  return FRENCH_TERRITORIES.includes(c) ? "FR" : c;
}

export const ENABLED_COUNTRY_CODES: readonly string[] = COUNTRIES.filter((x) => x.enabled).map((x) => x.code);

/** Stripe peut-il payer un kiné de ce pays ? (vide = France = oui). */
export function kinePayoutsAvailable(code: string | null | undefined): boolean {
  return countryConfig(instructorCountry(code))?.kinePayouts ?? false;
}
