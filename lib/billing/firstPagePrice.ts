// Prix annoncé au patient dès la première page (/rejoindre et /invitation),
// avant la création du compte (Philippe, 2027-01-01). Montants : patientPlans.ts.
import { CURRENCY_PRICES, SOLD_OFFER_KEY, pricingForCountry } from "./patientPlans.ts";
import { LEVEL_PRICES, priceLevel, type PriceLevel } from "./priceLevels.ts";

const LEVELS: readonly PriceLevel[] = ["standard", "medium", "low", "lowest"];

/** Niveau de prix des patients d'un kiné de ce pays (vide = France) ; null si le pays n'est pas ouvert. */
export function patientPriceLevel(country: string | null): PriceLevel | null {
  const pricing = pricingForCountry(country);
  return pricing ? priceLevel(pricing.country) : null;
}

/** Valeur lue dans une adresse : tout ce qui n'est pas un niveau connu est ignoré. */
export function asPriceLevel(v: unknown): PriceLevel | null {
  return LEVELS.find((l) => l === v) ?? null;
}

/** Accès par mois, en centimes d'euro. */
export function accessCentsForLevel(level: PriceLevel): number {
  return (level === "standard" ? CURRENCY_PRICES.eur! : LEVEL_PRICES[level]).platform[SOLD_OFFER_KEY];
}
