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

  // Mise en page : rien n'est dessine sous CONTENT_BOTTOM, pour laisser la
  // place au pied de page (mentions legales) repete sur chaque page. Quand une
  // ligne du tableau ou le bloc des totaux ne tient plus, on ouvre une page.
  const pageHeight = doc.internal.pageSize.getHeight();
  const FOOTER_LINE_HEIGHT = 4.2;
  const FOOTER_BOTTOM = pageHeight - 13;
  const footerLines = [
    "Usako - contact@usako.fr - SIRET 989 210 521 00013",
    `${TVA_MENTION}.`,
    ...[...PAYMENT_MENTIONS].reverse(),
  ];
  const footerTop =
    FOOTER_BOTTOM - (footerLines.length - 1) * FOOTER_LINE_HEIGHT;
  const CONTENT_BOTTOM = footerTop - 10;
  const LINE_HEIGHT = 5;
  const ROW_GAP = 3;
  const CONTINUATION_ROWS_TOP = 50;

  const drawTableHeader = (top: number) => {
    doc.setFillColor(245, 245, 245);
    doc.rect(20, top, pageWidth - 40, 10, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text("DESCRIPTION", 25, top + 7);
    doc.text("MONTANT HT", pageWidth - 25, top + 7, { align: "right" });
  };

  // En-tete allege des pages suivantes : logo, type et numero du document.
  const drawContinuationHeader = (avecTableau = true): number => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);
    doc.setTextColor(92, 225, 255);
    doc.text("USAKO", 20, 22);
    doc.setFontSize(11);
    doc.setTextColor(60, 60, 60);
    doc.text(`${data.kind} N° ${data.number} (suite)`, pageWidth - 20, 22, {
      align: "right",
    });
    if (!avecTableau) return 40;
    drawTableHeader(30);
    return CONTINUATION_ROWS_TOP;
  };

  const newPage = (avecTableau = true): number => {
    doc.addPage();
    return drawContinuationHeader(avecTableau);
  };

  // Table header
  const tableTop = 120;
  drawTableHeader(tableTop);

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
    const title: string[] = doc.splitTextToSize(data.description, pageWidth - 90);
    doc.text(title, 25, y);
    y += title.length * LINE_HEIGHT + ROW_GAP;
    doc.setFont("helvetica", "normal");
  }

  for (const row of rows) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(60, 60, 60);
    const label: string[] = doc.splitTextToSize(row.label, pageWidth - 90);

    // La ligne entiere passe sur la page suivante si elle n'y tient pas.
    const rowHeight = label.length * LINE_HEIGHT;
    if (
      y + rowHeight > CONTENT_BOTTOM &&
      y > CONTINUATION_ROWS_TOP &&
      rowHeight <= CONTENT_BOTTOM - CONTINUATION_ROWS_TOP
    ) {
      y = newPage();
    }

    let firstChunk = true;
    let rest = label;
    while (rest.length > 0) {
      const available = Math.floor((CONTENT_BOTTOM - y) / LINE_HEIGHT);
      if (available < 1) {
        y = newPage();
        continue;
      }
      const chunk = rest.slice(0, available);
      rest = rest.slice(available);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(60, 60, 60);
      doc.text(chunk, 25, y);
      if (firstChunk) {
        doc.text(formatEurosPdf(row.amount), pageWidth - 25, y, {
          align: "right",
        });
        firstChunk = false;
      }
      y += chunk.length * LINE_HEIGHT;
      if (rest.length > 0) y = newPage();
    }
    y += ROW_GAP;
  }

  // Bloc de fin : trait, totaux, badge "payee" ou cadre "bon pour accord".
  // Il reste groupe : s'il ne tient pas au-dessus du pied de page, il passe
  // entier sur une nouvelle page.
  // Un devis pour un particulier (client sans societe) porte en plus la case
  // de demande d'execution anticipee (CGV article 15, art. L221-25 du Code de
  // la consommation).
  const withdrawalBox = isQuote && !data.clientCompany;
  const closingHeight = isQuote ? (withdrawalBox ? 93 : 87) : data.paidAt ? 54 : 42;
  if (y + closingHeight > CONTENT_BOTTOM) {
    y = newPage(false);
  }

  // Line
  y += 2;
  doc.setDrawColor(220, 220, 220);
  doc.line(20, y, pageWidth - 20, y);

  // Total section
  const totalsTop = y + 12;
  doc.setFont("helvetica", "normal");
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
    let signTop = totalsTop + 40;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(90, 90, 90);
    if (withdrawalBox) {
      const boxTop = totalsTop + 31;
      doc.setDrawColor(120, 120, 120);
      doc.rect(20, boxTop - 3.5, 4, 4, "S");
      doc.text(
        "Je demande que les travaux commencent avant la fin du délai de rétractation de 14 jours.",
        28,
        boxTop,
        { maxWidth: pageWidth - 48 },
      );
      signTop = totalsTop + 45;
    }
    doc.text(
      "Bon pour accord (date et signature du client) :",
      20,
      signTop,
      { maxWidth: pageWidth - 40 },
    );
    doc.setDrawColor(200, 200, 200);
    doc.roundedRect(20, signTop + 5, 90, 28, 2, 2, "S");
  }

  // Pied de page sur chaque page, construit du bas vers le haut :
  // coordonnees, mention TVA, mentions de paiement pour les clients
  // professionnels, puis numero de page si le document en a plusieurs.
  const pageCount = doc.getNumberOfPages();
  for (let page = 1; page <= pageCount; page++) {
    doc.setPage(page);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    footerLines.forEach((line, index) => {
      doc.text(line, pageWidth / 2, FOOTER_BOTTOM - index * FOOTER_LINE_HEIGHT, {
        align: "center",
        maxWidth: pageWidth - 30,
      });
    });
    if (pageCount > 1) {
      doc.text(`Page ${page} / ${pageCount}`, pageWidth - 20, pageHeight - 6, {
        align: "right",
      });
    }
  }

  return Buffer.from(doc.output("arraybuffer"));
}

export function generateInvoicePdf(data: InvoiceData): Buffer {
  return generateDocumentPdf({ ...data, kind: "FACTURE" });
}

export function generateQuotePdf(data: QuoteData): Buffer {
  return generateDocumentPdf({ ...data, kind: "DEVIS" });
}
