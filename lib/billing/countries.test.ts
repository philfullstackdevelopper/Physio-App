import { test } from "node:test";
import assert from "node:assert/strict";
import { COUNTRIES, ENABLED_COUNTRY_CODES, FRENCH_TERRITORIES, STRIPE_CONNECT_COUNTRIES, instructorCountry, isCountryEnabled, kinePayoutsAvailable } from "./countries.ts";
import {
  CURRENCY_PRICES,
  FRANCE_PRICING,
  KINE_FOLLOW_UP_CENTS,
  PLATFORM_INVOICE_FOOTER,
  PLATFORM_OFFERS,
  formatMoney,
  monthlyTotalCents,
  monthlyTotalIn,
  platformInvoiceFooter,
  platformOfferIn,
  soldOfferIn,
  pricingForCountry,
} from "./patientPlans.ts";
import { checkProfessionalId, gs1CheckDigitOk, professionalIdAutoApproves } from "../instructor/professionalId.ts";
import { parsePendingCabinet } from "../cabinet/pendingCabinet.ts";

test("France : mêmes montants, même monnaie, même mention TVA qu'avant", () => {
  const fr = pricingForCountry("FR")!;
  assert.equal(fr.currency, "eur");
  assert.equal(fr.kineFollowUp, KINE_FOLLOW_UP_CENTS);
  for (const o of PLATFORM_OFFERS) {
    assert.equal(monthlyTotalIn(o, fr), monthlyTotalCents(o));
    assert.deepEqual(platformOfferIn(o.key, fr), o);
  }
  assert.deepEqual(pricingForCountry(null), FRANCE_PRICING);
  assert.equal(platformInvoiceFooter("FR"), PLATFORM_INVOICE_FOOTER);
  assert.equal(instructorCountry(null), "FR");
});

test("chaque pays ouvert a une monnaie avec des montants", () => {
  for (const code of ENABLED_COUNTRY_CODES) {
    const p = pricingForCountry(code);
    assert.ok(p, code);
    // Programme par défaut là où Stripe paie le kiné ; offert (0) ailleurs.
    const recommended = { standard: 600, medium: 500, low: 400, lowest: 200 }[priceLevel(code)];
    assert.equal(p!.kineFollowUp, kinePayoutsAvailable(code) ? recommended : 0, code);
    for (const v of Object.values(p!.platform)) assert.ok(v >= 100, code);
  }
});

test("tous les pays ouverts (hors sanctions), en euros ; kiné payé là où Stripe le permet (2026-11-19)", () => {
  assert.ok(ENABLED_COUNTRY_CODES.length > 200);
  assert.equal(ENABLED_COUNTRY_CODES[0], "FR");
  for (const code of ["CH", "GB", "US", "DE", "JP", "BR", "AU", "MA", "MC", "SN", "IN"]) assert.equal(pricingForCountry(code)?.currency, "eur", code);
  assert.deepEqual(pricingForCountry("US")!.platform, FRANCE_PRICING.platform);
  // Sanctions UE/US et codes inconnus : refusés.
  for (const code of ["RU", "BY", "IR", "KP", "SY", "CU", "XX"]) assert.equal(pricingForCountry(code), null, code);
  // Stripe paie le kiné : 44 pays (Inde : sur invitation seulement).
  assert.equal(STRIPE_CONNECT_COUNTRIES.length, 44);
  for (const code of ["FR", "US", "JP", "BR"]) assert.equal(kinePayoutsAvailable(code), true, code);
  for (const code of ["MA", "MC", "SN", "IN"]) assert.equal(kinePayoutsAvailable(code), false, code);
  // Sans versement possible, le programme est offert, même si le kiné a fixé un tarif.
  assert.equal(pricingForCountry("MA")!.kineFollowUp, 0);
  assert.equal(withKinePrice(pricingForCountry("MA")!, 2500).kineFollowUp, 0);
  assert.equal(withKinePrice(pricingForCountry("US")!, 2500).kineFollowUp, 2500);
  assert.ok(COUNTRIES.every((c) => /^[A-Z]{2}$/.test(c.code)));
  assert.equal(new Set(COUNTRIES.map((c) => c.code)).size, COUNTRIES.length);
  assert.deepEqual(Object.keys(CURRENCY_PRICES), ["eur"]);
});

test("territoires français payés par Stripe : traités comme la France", () => {
  assert.deepEqual([...FRENCH_TERRITORIES].sort(), ["GF", "GP", "MF", "MQ", "RE", "YT"]);
  const cabinet = { mode: "create", cabinetName: "Kiné", cabinetAddress: "1 rue X, 97400 Saint-Denis", phone: "0262000000" };
  for (const code of FRENCH_TERRITORIES) {
    assert.ok(ENABLED_COUNTRY_CODES.includes(code), code); // toujours proposé sous son nom
    assert.equal(instructorCountry(code), "FR", code); // compte Stripe, note, RPPS
    assert.equal(instructorCountry(code.toLowerCase()), "FR", code);
    assert.equal(countryConfig(code)?.kinePayouts, true, code);
    assert.equal(kinePayoutsAvailable(code), true, code);
    assert.deepEqual(pricingForCountry(code), FRANCE_PRICING, code);
    assert.equal(withKinePrice(pricingForCountry(code)!, 2500).kineFollowUp, 2500, code);
    // RPPS facultatif, aucun numéro étranger demandé.
    assert.equal(professionalIdRule(code).key, "FR", code);
    assert.deepEqual(checkProfessionalId(code, ""), { ok: true, value: null, formatChecked: false }, code);
    assert.equal(professionalIdAutoApproves(code, null), true, code);
    // Le territoire reste enregistré ; RPPS et SIRET gardés, comme en France.
    const p = parsePendingCabinet({ ...cabinet, country: code, rppsNumber: "10001234567", siret: "12345678901234" });
    assert.equal(p?.country, code);
    assert.equal(p?.rppsNumber, "10001234567", code);
    assert.equal(p?.siret, "12345678901234", code);
    assert.equal(p?.professionalId, null, code);
  }
  // Refusés par Stripe : inchangés.
  for (const code of ["BL", "PM", "PF", "WF", "NC"]) {
    assert.equal(instructorCountry(code), code);
    assert.equal(kinePayoutsAvailable(code), false, code);
    assert.equal(professionalIdAutoApproves(code, ""), false, code);
  }
});

test("GLN suisse : chiffre de contrôle GS1", () => {
  assert.equal(gs1CheckDigitOk("7601003000382"), true); // exemple publié par Refdata
  assert.equal(gs1CheckDigitOk("7601003000383"), false);
  const ok = checkProfessionalId("CH", "7601 0030 0038 2");
  assert.deepEqual(ok, { ok: true, value: "7601003000382", formatChecked: true });
  assert.deepEqual(checkProfessionalId("CH", "123"), { ok: false, reason: "format" });
  assert.deepEqual(checkProfessionalId("CH", ""), { ok: false, reason: "required" });
  // Suisse : validée d'office depuis le 2026-12-08 (vérification NAREG après coup, dans /admin).
  assert.equal(professionalIdAutoApproves("CH", "7601003000382"), true);
  assert.equal(professionalIdAutoApproves("CH", "123"), false);
});

test("France : RPPS facultatif, validation d'office comme avant", () => {
  assert.deepEqual(checkProfessionalId("FR", ""), { ok: true, value: null, formatChecked: false });
  assert.equal(professionalIdAutoApproves("FR", null), true);
});

test("validation d'office dans tous les pays ouverts dès que le numéro est accepté", () => {
  assert.equal(professionalIdAutoApproves("GB", "PH123456"), true);
  assert.deepEqual(checkProfessionalId("GB", "AB123"), { ok: false, reason: "format" });
  assert.deepEqual(checkProfessionalId("IE", "PT012345"), { ok: true, value: "PT012345", formatChecked: false });
  assert.equal(professionalIdAutoApproves("IE", "PT012345"), true);
  assert.equal(professionalIdAutoApproves("BE", "5-12345-67-890"), true);
  assert.equal(professionalIdAutoApproves("BE", ""), false); // numéro obligatoire
  assert.equal(professionalIdAutoApproves("GB", "AB123"), false); // mauvais format
  assert.equal(professionalIdAutoApproves("DE", ""), false); // numéro obligatoire hors France
});

test("cookie d'inscription : pays et numéro", () => {
  const base = { mode: "create", cabinetName: "Physio Lac", cabinetAddress: "1 rue du Lac, 1200 Genève", phone: "+41 22 000 00 00" };
  // Ancien cookie sans pays = France, RPPS gardé.
  assert.equal(parsePendingCabinet({ ...base, rppsNumber: "10001234567" })?.country, "FR");
  assert.equal(parsePendingCabinet({ ...base, rppsNumber: "10001234567" })?.rppsNumber, "10001234567");
  const ch = parsePendingCabinet({ ...base, country: "CH", professionalId: "7601003000382", rppsNumber: "10001234567", siret: "12345678901234" });
  assert.equal(ch?.country, "CH");
  assert.equal(ch?.professionalId, "7601003000382");
  assert.equal(ch?.rppsNumber, null);
  assert.equal(ch?.siret, null);
  // Pays fermé, ou numéro manquant hors France : refusé.
  assert.equal(parsePendingCabinet({ ...base, country: "RU", professionalId: "123456" }), null);
  assert.equal(parsePendingCabinet({ ...base, country: "MA", professionalId: "123456" })?.country, "MA");
  assert.equal(parsePendingCabinet({ ...base, country: "DE", professionalId: "123456" })?.country, "DE");
  assert.equal(parsePendingCabinet({ ...base, country: "CH" }), null);
});

// Cohérence (2026-11-18) : pour un patient donné, TOUT découle du pays de son
// kiné. Chaque pays ouvert doit donc avoir sa monnaie, ses montants, sa mention
// de facture, son numéro professionnel et ses mentions de note, dans les deux
// langues — sinon un patient verrait un mélange de France et de son pays.
import { readFileSync } from "node:fs";
import { PLATFORM_INVOICE_FOOTERS, stripeFeeCents } from "./patientPlans.ts";
import { priceLevel } from "./priceLevels.ts";
import { countryConfig } from "./countries.ts";
import { professionalIdRule } from "../instructor/professionalId.ts";

const json = (p: string) => JSON.parse(readFileSync(new URL(`../../messages/${p}`, import.meta.url), "utf8"));
const msgs = { fr: { auth: json("fr/auth.json"), billing: json("fr/billing.json") }, en: { auth: json("en/auth.json"), billing: json("en/billing.json") } };

test("chaque pays ouvert est complet (montants, facture, numéro, note) en FR et EN", () => {
  for (const code of ENABLED_COUNTRY_CODES) {
    const p = pricingForCountry(code)!;
    assert.equal(p.currency, countryConfig(code)!.currency, code);
    assert.ok(platformInvoiceFooter(code), `${code} : mention de facture`);
    if (instructorCountry(code) === "FR") continue; // France et territoires : textes français, pas ceux de l'étranger
    const key = professionalIdRule(code).key;
    for (const lang of ["fr", "en"] as const) {
      assert.ok(msgs[lang].auth.cabinet.proId[key]?.label, `${code}/${lang} : libellé du numéro`);
      const note = msgs[lang].billing.feeNoteCountry[code] ?? msgs[lang].billing.feeNoteCountry.default;
      assert.ok(note?.line && note?.legal && note?.id, `${code}/${lang} : mentions de la note`);
    }
  }
});

test("prix par niveau de pays (2026-12-25) : jamais plus cher qu'en France, écarts doux en Europe", () => {
  for (const code of ENABLED_COUNTRY_CODES) {
    const p = pricingForCountry(code)!.platform;
    for (const key of ["plan_1m", "plan_3m", "plan_6m"] as const) assert.ok(p[key] <= FRANCE_PRICING.platform[key], code);
    // Un seul prix vendu (2027-01-01), sans engagement, au prix de l'ancienne offre 3 mois :
    // personne ne paie plus que l'offre proposée avant par défaut.
    const sold = soldOfferIn(pricingForCountry(code)!);
    assert.equal(sold.commitmentMonths, 0, code);
    assert.equal(sold.platformCents, { standard: 399, medium: 349, low: 299, lowest: 199 }[priceLevel(code)], code);
    assert.ok(sold.platformCents <= p.plan_3m, code);
    // Après frais de carte, il reste toujours l'essentiel du montant.
    assert.ok(sold.platformCents - stripeFeeCents(sold.platformCents) >= 150, code);
  }
  for (const code of ["FR", "GP", "MQ", "GF", "RE", "YT", "MF", "NC", "PF"]) assert.deepEqual(pricingForCountry(code)!.platform, FRANCE_PRICING.platform, code);
  const EU = "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE".split(" ");
  for (const code of EU) assert.ok(["standard", "medium"].includes(priceLevel(code)), code);
  for (const code of ["UA", "MD", "AL", "BA", "MK", "RS", "ME", "TR"]) assert.notEqual(priceLevel(code), "lowest", code);
  for (const code of ["DE", "GB", "ES", "JP", "KR", "SG", "HK", "TW", "US"]) assert.equal(priceLevel(code), "standard", code);
  assert.equal(pricingForCountry("PL")!.platform.plan_1m, 349);
  assert.equal(pricingForCountry("TH")!.platform.plan_1m, 299);
  assert.equal(pricingForCountry("IN")!.platform.plan_1m, 199);
});

test("même mention partout que la France", () => {
  for (const code of ENABLED_COUNTRY_CODES) {
    assert.equal(platformInvoiceFooter(code), PLATFORM_INVOICE_FOOTER, code);
  }
  assert.equal(platformInvoiceFooter(null), PLATFORM_INVOICE_FOOTER);
  assert.ok(PLATFORM_INVOICE_FOOTERS.FR);
});

// Tarif libre du kiné (2026-11-19).
import { chargeableKineCents, kinePriceCents, kinePriceRaisePending, kinePriceValid, parseKinePrice, withKinePrice } from "./patientPlans.ts";

test("tarif du kiné : 0 ou de 1,00 à 500,00, saisie souple", () => {
  assert.equal(parseKinePrice("0"), 0);
  assert.equal(parseKinePrice("12"), 1200);
  assert.equal(parseKinePrice("12,5"), 1250);
  assert.equal(parseKinePrice(" 7.90 "), 790);
  assert.equal(parseKinePrice("500"), 50_000);
  assert.equal(parseKinePrice("500,01"), null);
  assert.equal(parseKinePrice("0,50"), null); // sous 1,00 : refusé (frais de carte)
  assert.equal(parseKinePrice("-3"), null);
  assert.equal(parseKinePrice("abc"), null);
  assert.equal(kinePriceValid(0), true);
  assert.equal(kinePriceValid(99), false);
});

test("tarif du kiné : 6 € par défaut, sinon le sien, toujours en euros", () => {
  const ch = pricingForCountry("CH")!;
  assert.equal(kinePriceCents(null, ch), 600);
  assert.equal(withKinePrice(ch, 2500).kineFollowUp, 2500);
  assert.equal(withKinePrice(ch, 0).kineFollowUp, 0);
  assert.equal(withKinePrice(ch, 2500).currency, "eur");
  assert.equal(withKinePrice(FRANCE_PRICING, null).kineFollowUp, KINE_FOLLOW_UP_CENTS); // France inchangée
});

test("prélèvement : jamais plus que le montant accepté par le patient", () => {
  assert.equal(chargeableKineCents(600, 1200), 600); // hausse non acceptée : ancien prix
  assert.equal(chargeableKineCents(1200, 800), 800); // baisse : tout de suite
  assert.equal(chargeableKineCents(600, 0), 0); // passé à « offert » : rien
  assert.equal(chargeableKineCents(null, 900), 900); // abonné avant les accords enregistrés
  assert.equal(kinePriceRaisePending(600, 1200), true);
  assert.equal(kinePriceRaisePending(1200, 800), false);
  assert.equal(kinePriceRaisePending(null, 1200), false);
});
