// Tests des CGV publiees : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { CGV_VERSION_DATE, cgvSections } from "../app/_content/cgv";
import { PAYMENT_MENTIONS } from "./billing";
import { generateInvoicePdf, generateQuotePdf } from "./generateInvoicePdf";

const texte = cgvSections
  .flatMap((s) => [s.title, ...s.paragraphs, ...(s.form?.lines ?? [])])
  .join("\n");

test("CGV : aucun emplacement ni note interne, aucun tiret long", () => {
  assert.doesNotMatch(texte, /À DÉCIDER|À CONFIRMER|À VALIDER|À PRÉPARER|brouillon|\[[A-ZÀ-Ý ]{4,}/i);
  assert.ok(!texte.includes("\u2014"), "tiret cadratin");
  assert.ok(!texte.includes("\u2013"), "tiret demi-cadratin");
  assert.match(CGV_VERSION_DATE, /\d{4}$/);
});

test("CGV : les mentions de retard entre professionnels sont celles des factures", () => {
  for (const mention of PAYMENT_MENTIONS) {
    assert.ok(texte.includes(mention), mention);
  }
  assert.match(texte, /L441-10/);
  assert.match(texte, /D441-5/);
  assert.match(texte, /40 €/);
});

test("CGV : decisions cles presentes", () => {
  for (const motif of [
    /valable un mois/,
    /acompte et non des arrhes/,
    /1590/,
    /L214-1/,
    /15 jours/,
    /réputé validé/,
    /30 jours/,
    /L112-2/,
    /L131-3/,
    /Site réalisé par Usako/,
    /70 € de l'heure/,
    /3 mois à compter de la date de son paiement/,
    /sans engagement/i,
    /fin de la période mensuelle en cours/,
    /2 jours ouvrés/,
    /R212-1, 6°/,
    /L221-18/,
    /L221-5/,
    /L221-25/,
    /tribunaux d'Annecy/,
    /CM2C/,
  ]) {
    assert.match(texte, motif);
  }
  assert.equal(
    cgvSections.filter((s) => s.form).length,
    1,
    "modele de formulaire de retractation",
  );
});

test("Devis : case d'execution anticipee pour un particulier, pas pour une societe", () => {
  const common = {
    number: "D-2026-020",
    date: "09/12/2026",
    clientName: "Camille Martin",
    clientEmail: "camille@exemple.fr",
    description: "Création de site vitrine",
    amount: 120000,
  };
  const particulier = generateQuotePdf(common).toString("latin1");
  assert.match(particulier, /avant la fin du d.lai de r.tractation/);
  assert.match(particulier, /Bon pour accord/);
  assert.equal(
    (particulier.match(/\/Type \/Page\b/g) ?? []).length,
    1,
    "un devis court tient sur une page",
  );
  const societe = generateQuotePdf({ ...common, clientCompany: "Atelier Exemple" }).toString("latin1");
  assert.doesNotMatch(societe, /r.tractation/);
  const facture = generateInvoicePdf(common).toString("latin1");
  assert.doesNotMatch(facture, /r.tractation/);
});
