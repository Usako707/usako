// Tests des regles de facturation : npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  addOneMonth,
  dayFromInput,
  formatEurosPdf,
  linesTotal,
  nextNumber,
  parisDayKey,
  parseQuoteLines,
  reminderMailto,
  subscriptionBadge,
} from "./billing";
import { generateInvoicePdf, generateQuotePdf } from "./generateInvoicePdf";

test("numerotation annuelle a partir du plus grand numero", () => {
  assert.equal(nextNumber("D", 2026, []), "D-2026-001");
  assert.equal(
    nextNumber("D", 2026, ["D-2026-001", "D-2026-007", "D-2025-099"]),
    "D-2026-008",
  );
  assert.equal(nextNumber("D", 2027, ["D-2026-012"]), "D-2027-001");
  assert.equal(
    nextNumber("USAKO", 2026, ["USAKO-2026-002", "USAKO-2026-010"]),
    "USAKO-2026-011",
  );
});

test("echeance mensuelle sur le jour d'ancrage", () => {
  const jan31 = dayFromInput("2027-01-31")!;
  const feb = addOneMonth(jan31, 31);
  assert.equal(parisDayKey(feb), "2027-02-28");
  assert.equal(parisDayKey(addOneMonth(feb, 31)), "2027-03-31");
  assert.equal(parisDayKey(addOneMonth(dayFromInput("2026-12-15")!, 15)), "2027-01-15");
});

test("dates de formulaire", () => {
  assert.equal(dayFromInput("2026-02-30"), null);
  assert.equal(dayFromInput("abc"), null);
  assert.equal(parisDayKey(dayFromInput("2026-07-01")!), "2026-07-01");
});

test("badge abonnement", () => {
  const now = new Date("2026-12-07T10:00:00Z");
  const base = { status: "ACTIVE" as const, lastPaidAt: null };
  assert.equal(
    subscriptionBadge({ ...base, nextDueDate: dayFromInput("2026-12-01")! }, now),
    "LATE",
  );
  assert.equal(
    subscriptionBadge({ ...base, nextDueDate: dayFromInput("2026-12-07")! }, now),
    "UPCOMING",
  );
  assert.equal(
    subscriptionBadge(
      {
        ...base,
        nextDueDate: dayFromInput("2027-01-01")!,
        lastPaidAt: new Date("2026-12-02T09:00:00Z"),
      },
      now,
    ),
    "PAID",
  );
  assert.equal(
    subscriptionBadge(
      { status: "CANCELLED", lastPaidAt: null, nextDueDate: dayFromInput("2026-01-01")! },
      now,
    ),
    "CANCELLED",
  );
});

test("lignes de devis", () => {
  assert.equal(parseQuoteLines([]), null);
  assert.equal(parseQuoteLines([{ label: "", amount: 100 }]), null);
  assert.equal(parseQuoteLines([{ label: "Site", amount: -1 }]), null);
  const lines = parseQuoteLines([
    { label: " Maquette ", amount: 40000 },
    { label: "Intégration", amount: 80000 },
  ]);
  assert.deepEqual(lines, [
    { label: "Maquette", amount: 40000 },
    { label: "Intégration", amount: 80000 },
  ]);
  assert.equal(linesTotal(lines!), 120000);
});

test("montants PDF", () => {
  assert.equal(formatEurosPdf(3500), "35,00 €");
  assert.equal(formatEurosPdf(123456789), "1 234 567,89 €");
});

test("relance : mailto pre-rempli, sans envoi", () => {
  const href = reminderMailto({
    email: "marie@boulangerie-exemple.fr",
    name: "Marie",
    offerLabel: "Essentiel",
    amount: 3500,
    dueDate: dayFromInput("2026-12-01")!,
  });
  assert.ok(href.startsWith("mailto:marie%40boulangerie-exemple.fr?subject="));
  const body = decodeURIComponent(href.split("&body=")[1]);
  assert.match(body, /Bonjour Marie,/);
  assert.match(body, /01\/12\/2026/);
  assert.ok(!body.includes("\u2014"));
});

function pdfText(buffer: Buffer): string {
  return buffer.toString("latin1");
}

test("PDF facture et devis : mention TVA", () => {
  const common = {
    number: "D-2026-001",
    date: "07/12/2026",
    clientName: "Marie Dupont",
    clientEmail: "marie@boulangerie-exemple.fr",
    description: "Création de site vitrine",
    amount: 120000,
  };
  const quote = pdfText(
    generateQuotePdf({
      ...common,
      validUntil: "06/01/2027",
      lines: [
        { label: "Maquette", amount: 40000 },
        { label: "Intégration", amount: 80000 },
      ],
    }),
  );
  assert.ok(quote.startsWith("%PDF"));
  assert.match(quote, /293 B du CGI/);
  assert.match(quote, /DEVIS/);
  assert.match(quote, /SIRET/);

  const invoice = pdfText(
    generateInvoicePdf({ ...common, number: "USAKO-2026-003", quoteNumber: "D-2026-001" }),
  );
  assert.match(invoice, /293 B du CGI/);
  assert.match(invoice, /FACTURE/);
  assert.match(invoice, /D-2026-001/);
});

test("PDF facture et devis : mentions de paiement B2B, TVA conservee, sans doublon", () => {
  const common = {
    number: "USAKO-2026-012",
    date: "09/12/2026",
    clientName: "Camille Martin",
    clientEmail: "camille@atelier-exemple.fr",
    description: "Création de site vitrine",
    amount: 150000,
  };
  for (const pdf of [
    pdfText(generateInvoicePdf(common)),
    pdfText(generateQuotePdf(common)),
  ]) {
    assert.match(pdf, /trois fois le taux d'int/);
    assert.match(pdf, /Indemnit/);
    assert.match(pdf, /40/);
    assert.match(pdf, /Pas d'escompte pour paiement anticip/);
    assert.equal(pdf.split("293 B du CGI").length - 1, 1);
    assert.equal(pdf.split("Pas d'escompte").length - 1, 1);
  }
});

function pdfPageCount(buffer: Buffer): number {
  return (buffer.toString("latin1").match(/\/Type \/Page\b/g) ?? []).length;
}

test("PDF longs : sauts de page, pied de page sur chaque page", () => {
  const common = {
    number: "D-2026-099",
    date: "09/12/2026",
    clientName: "Camille Martin",
    clientEmail: "camille@atelier-exemple.fr",
    description: "Refonte complète du site",
    amount: 400000,
  };
  const court = generateInvoicePdf({ ...common, lines: [{ label: "Site", amount: 400000 }] });
  assert.equal(pdfPageCount(court), 1);

  for (const n of [14, 40]) {
    const lines = Array.from({ length: n }, (_, i) => ({
      label: `Prestation numéro ${i + 1}`,
      amount: 10000,
    }));
    const devis = generateQuotePdf({ ...common, lines });
    const pages = pdfPageCount(devis);
    assert.ok(pages >= 2, `${n} lignes : ${pages} page(s)`);
    const texte = pdfText(devis);
    assert.equal(texte.split("Pas d'escompte").length - 1, pages);
    assert.equal(texte.split("293 B du CGI").length - 1, pages);
    assert.match(texte, /Bon pour accord/);
    assert.match(texte, new RegExp(`Page ${pages} / ${pages}`));
  }
});
