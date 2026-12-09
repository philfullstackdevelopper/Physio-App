import { test } from "node:test";
import assert from "node:assert/strict";
import { kineSignupText, plain, whoLine } from "./discordText.ts";

test("nom et ville du cabinet", () => {
  assert.equal(whoLine("Marie Dupont", "12 rue de la Paix, 69003 Lyon"), "Marie Dupont · 69003 Lyon");
  assert.equal(whoLine("Marie Dupont", ""), "Marie Dupont");
  assert.equal(whoLine("", null), "Nom non renseigné");
});

test("mise en forme Discord neutralisée", () => {
  assert.equal(plain("**Jean** @everyone"), "\\*\\*Jean\\*\\* \\@everyone");
  assert.equal(plain("a_b"), "a\\_b");
  assert.equal(plain("  Jean   Paul  "), "Jean Paul");
});

test("texte de l'alerte", () => {
  assert.equal(kineSignupText("directe", "Marie Dupont · 69003 Lyon"), "✅ Nouveau kiné inscrit : **Marie Dupont · 69003 Lyon** — il est dans l'appli");
  assert.match(kineSignupText("compte_cree", "Marie"), /cabinet pas encore renseigné/);
});

test("alertes d'argent : montant lisible, préfixe en mode test", async () => {
  const { moneyAlertText, formatAmount } = await import("./discordText.ts");
  assert.equal(formatAmount(699, "eur"), "6,99 €");
  assert.equal(formatAmount(1200, "gbp"), "12,00 GBP");
  assert.match(moneyAlertText("access_paid", { cents: 699, currency: "eur" }), /6,99 €/);
  assert.match(moneyAlertText("kine_paid", { cents: 600 }, false), /^\[test\] /);
});

test("alertes patients : nom du kiné seulement", async () => {
  const { patientAlertText } = await import("./discordText.ts");
  assert.equal(patientAlertText("invite_email", "Marie Dupont"), "📨 **Marie Dupont** a invité un patient (e-mail envoyé)");
  assert.match(patientAlertText("invite_lien", "Marie"), /lien \/ QR code/);
  assert.equal(patientAlertText("inscrit", "Marie Dupont"), "🙋 Un patient de **Marie Dupont** a créé son compte");
  assert.match(patientAlertText("inscrit", null), /un kiné/);
  assert.match(patientAlertText("inscrit", "**x** @everyone"), /\\*\\*x/);
});
