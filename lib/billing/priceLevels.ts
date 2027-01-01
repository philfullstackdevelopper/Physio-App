// =============================================================================
// NIVEAU DE PRIX PAR PAYS (Philippe, 2026-12-25 : « fine tune price to make it
// consistent relative to a specific country, without making differences too
// outrageous between close countries »).
//
// Le modèle ne change pas : gratuit pour le kiné partout, le patient paie
// l'accès, le kiné fixe son propre tarif s'il le souhaite. Seul le montant suit
// le revenu du pays du KINÉ. Toujours en euros (Stripe affiche la monnaie du
// patient). Rien n'est facturé pendant l'offre de lancement.
//
// Règle : revenu par habitant (Banque mondiale, RNB par habitant, 2025 ou
// dernière année publiée, lu le 2026-12-25) comparé à la France.
//   standard : 65 % et plus, territoires français et pays sans donnée
//   medium   : 28 à 65 % ; un pays de l'Union européenne n'est jamais plus bas
//   low      : 13 à 28 % ; un pays d'Europe n'est jamais plus bas
//   lowest   : moins de 13 %
// Un pays absent des listes est au niveau standard.
// =============================================================================

export type PriceLevel = "standard" | "medium" | "low" | "lowest";

const COUNTRIES_BY_LEVEL: Record<Exclude<PriceLevel, "standard">, readonly string[]> = {
  medium: [
    "AG", "AR", "BB", "BG", "BH", "CL", "CN", "CR", "CW", "GR", "GY", "HR", "HU", "KN", "KZ", "LT", "LV", "ME",
    "MU", "MX", "NR", "OM", "PA", "PL", "PT", "PW", "RO", "SC", "SK", "TR", "TT", "UY",
  ],
  low: [
    "AL", "AM", "AZ", "BA", "BR", "BW", "BZ", "CO", "DM", "DO", "EC", "GA", "GD", "GE", "GT", "JM", "LC", "LY",
    "MD", "MH", "MK", "MV", "MY", "PE", "PY", "RS", "TH", "TM", "TO", "TV", "UA", "VC", "ZA",
  ],
  lowest: [
    "AF", "AO", "BD", "BF", "BI", "BJ", "BO", "BT", "CD", "CF", "CG", "CI", "CM", "CV", "DJ", "DZ", "EG", "ER",
    "ET", "FJ", "FM", "GH", "GM", "GN", "GQ", "GW", "HN", "HT", "ID", "IN", "IQ", "JO", "KE", "KG", "KH", "KI",
    "KM", "LA", "LB", "LK", "LR", "LS", "MA", "MG", "ML", "MM", "MN", "MR", "MW", "MZ", "NA", "NE", "NG", "NI",
    "NP", "PG", "PH", "PK", "PS", "RW", "SB", "SD", "SL", "SN", "SO", "SR", "SS", "ST", "SV", "SZ", "TD", "TG",
    "TJ", "TL", "TN", "TZ", "UG", "UZ", "VE", "VN", "VU", "WS", "YE", "ZM", "ZW",
  ],
};

/**
 * Centimes d'euro par mois : accès et tarif conseillé du kiné. Seul plan_1m est
 * vendu depuis le 2027-01-01 (un seul prix par pays, sans engagement) ;
 * plan_3m et plan_6m : anciennes offres, pour les abonnements déjà pris.
 */
export const LEVEL_PRICES: Record<Exclude<PriceLevel, "standard">, { platform: { plan_1m: number; plan_3m: number; plan_6m: number }; kineFollowUp: number }> = {
  medium: { platform: { plan_1m: 349, plan_3m: 349, plan_6m: 269 }, kineFollowUp: 500 },
  low: { platform: { plan_1m: 299, plan_3m: 299, plan_6m: 229 }, kineFollowUp: 400 },
  lowest: { platform: { plan_1m: 199, plan_3m: 199, plan_6m: 149 }, kineFollowUp: 200 },
};

/** Fourchette proposée au kiné pour son tarif (Philippe, 2027-01-01), en
 *  centimes. Un conseil affiché sous le champ : il reste libre, 0 € compris. */
export const KINE_PRICE_RANGE: Record<PriceLevel, readonly [number, number]> = {
  standard: [500, 1500],
  medium: [400, 1200],
  low: [300, 800],
  lowest: [200, 500],
};

const LEVEL_OF = new Map(Object.entries(COUNTRIES_BY_LEVEL).flatMap(([level, codes]) => codes.map((c) => [c, level as Exclude<PriceLevel, "standard">] as const)));

export function priceLevel(country: string): PriceLevel {
  return LEVEL_OF.get(country) ?? "standard";
}
