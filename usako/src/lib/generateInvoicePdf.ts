import { jsPDF } from "jspdf";
import {
  PAYMENT_MENTIONS,
  TVA_MENTION,
  formatEurosPdf,
  type QuoteLine,
} from "./billing";

type InvoiceData = {
  number: string;
  date: string;
  clientName: string;
  clientEmail: string;
  clientCompany?: string;
  clientAddress?: string;
  description: string;
  amount: number; // in cents
  paidAt?: string;
  /** Detail facultatif. Sans lignes, la description fait une seule ligne. */
  lines?: QuoteLine[];
  /** Numero du devis d'origine, affiche sous la date. */
  quoteNumber?: string;
};

type QuoteData = Omit<InvoiceData, "paidAt" | "quoteNumber"> & {
  validUntil?: string;
};

type DocumentData = InvoiceData & {
  kind: "FACTURE" | "DEVIS";
  validUntil?: string;
};

function generateDocumentPdf(data: DocumentData): Buffer {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const isQuote = data.kind === "DEVIS";
  const total = formatEurosPdf(data.amount);

  // Header - Usako
  doc.setFontSize(24);
  doc.setTextColor(92, 225, 255);
  doc.text("USAKO", 20, 25);

  doc.setFontSize(9);
  doc.setTextColor(120, 120, 120);
  doc.text("Création de sites web sur mesure", 20, 32);

  // Seller info
  doc.setFontSize(9);
  doc.setTextColor(80, 80, 80);
  doc.text("Usako Bourdon", 20, 45);
  doc.text("Micro-entreprise", 20, 50);
  doc.text("SIRET : 989 210 521 00013", 20, 55);
  doc.text("Email : contact@usako.fr", 20, 60);

  // Title - right side
  doc.setFontSize(18);
  doc.setTextColor(30, 30, 30);
  doc.text(data.kind, pageWidth - 20, 25, { align: "right" });

  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  let headerY = 33;
  const headerLine = (text: string) => {
    doc.text(text, pageWidth - 20, headerY, { align: "right" });
    headerY += 6;
  };
  headerLine(`N° ${data.number}`);
  headerLine(`Date : ${data.date}`);
  if (isQuote && data.validUntil) headerLine(`Valable jusqu'au : ${data.validUntil}`);
  if (!isQuote && data.quoteNumber) headerLine(`Devis : ${data.quoteNumber}`);
  if (!isQuote && data.paidAt) headerLine(`Payée le : ${data.paidAt}`);

  // Client box
  doc.setDrawColor(220, 220, 220);
  doc.roundedRect(20, 72, 90, 32, 2, 2, "S");

  doc.setFontSize(8);
  doc.setTextColor(160, 160, 160);
  doc.text(isQuote ? "DESTINATAIRE" : "FACTURÉ À", 25, 79);

  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  let clientY = 85;
  if (data.clientCompany) {
    doc.text(data.clientCompany, 25, clientY);
    clientY += 5;
  }
  if (data.clientName) {
    doc.text(data.clientName, 25, clientY);
    clientY += 5;
  }
  doc.text(data.clientEmail, 25, clientY);
  if (data.clientAddress) {
    clientY += 5;
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.text(data.clientAddress, 25, clientY, { maxWidth: 80 });
  }

  // Table header
  const tableTop = 120;
  doc.setFillColor(245, 245, 245);
  doc.rect(20, tableTop, pageWidth - 40, 10, "F");

  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  doc.text("DESCRIPTION", 25, tableTop + 7);
  doc.text("MONTANT HT", pageWidth - 25, tableTop + 7, { align: "right" });

  // Rows
  const rows: QuoteLine[] =
    data.lines && data.lines.length > 0
      ? data.lines
      : [{ label: data.description, amount: data.amount }];

  let y = tableTop + 20;
  if (data.lines && data.lines.length > 0 && data.description) {
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(40, 40, 40);
    const title = doc.splitTextToSize(data.description, pageWidth - 90);
    doc.text(title, 25, y);
    y += title.length * 5 + 3;
    doc.setFont("helvetica", "normal");
  }

  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  for (const row of rows) {
    const label = doc.splitTextToSize(row.label, pageWidth - 90);
    doc.text(label, 25, y);
    doc.text(formatEurosPdf(row.amount), pageWidth - 25, y, { align: "right" });
    y += label.length * 5 + 3;
  }

  // Line
  y += 2;
  doc.setDrawColor(220, 220, 220);
  doc.line(20, y, pageWidth - 20, y);

  // Total section
  const totalsTop = y + 12;
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text("Total HT", 130, totalsTop);
  doc.setFont("helvetica", "bold");
  doc.text(total, pageWidth - 25, totalsTop, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);
  doc.text("TVA", 130, totalsTop + 8);
  doc.text("Non applicable", pageWidth - 25, totalsTop + 8, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(30, 30, 30);
  doc.text("Total TTC", 130, totalsTop + 22);
  doc.text(total, pageWidth - 25, totalsTop + 22, { align: "right" });

  // Paid badge
  if (!isQuote && data.paidAt) {
    doc.setFillColor(230, 255, 245);
    doc.roundedRect(130, totalsTop + 30, pageWidth - 155, 10, 2, 2, "F");
    doc.setFontSize(9);
    doc.setTextColor(0, 135, 90);
    doc.text("PAYÉE", pageWidth / 2 + 30, totalsTop + 37, { align: "center" });
  }

  // Acceptance block on quotes
  if (isQuote) {
    const signTop = totalsTop + 40;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(90, 90, 90);
    doc.text(
      "Bon pour accord (date et signature du client) :",
      20,
      signTop,
      { maxWidth: pageWidth - 40 },
    );
    doc.setDrawColor(200, 200, 200);
    doc.roundedRect(20, signTop + 5, 90, 28, 2, 2, "S");
  }

  // Pied de page, construit du bas vers le haut : coordonnees, mention TVA,
  // puis les mentions de paiement pour les clients professionnels (factures
  // et devis).
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  const footerLines = [
    "Usako - contact@usako.fr - SIRET 989 210 521 00013",
    `${TVA_MENTION}.`,
    ...[...PAYMENT_MENTIONS].reverse(),
  ];
  const lineHeight = 4.2;
  const footerBottom = 284;
  footerLines.forEach((line, index) => {
    doc.setTextColor(150, 150, 150);
    doc.text(line, pageWidth / 2, footerBottom - index * lineHeight, {
      align: "center",
      maxWidth: pageWidth - 30,
    });
  });

  return Buffer.from(doc.output("arraybuffer"));
}

export function generateInvoicePdf(data: InvoiceData): Buffer {
  return generateDocumentPdf({ ...data, kind: "FACTURE" });
}

export function generateQuotePdf(data: QuoteData): Buffer {
  return generateDocumentPdf({ ...data, kind: "DEVIS" });
}
