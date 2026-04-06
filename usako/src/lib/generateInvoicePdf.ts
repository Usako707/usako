import { jsPDF } from "jspdf";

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
};

export function generateInvoicePdf(data: InvoiceData): Buffer {
  const doc = new jsPDF();
  const amountEur = (data.amount / 100).toFixed(2);
  const pageWidth = doc.internal.pageSize.getWidth();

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

  // Invoice title - right side
  doc.setFontSize(18);
  doc.setTextColor(30, 30, 30);
  doc.text("FACTURE", pageWidth - 20, 25, { align: "right" });

  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.text(`N° ${data.number}`, pageWidth - 20, 33, { align: "right" });
  doc.text(`Date : ${data.date}`, pageWidth - 20, 39, { align: "right" });
  if (data.paidAt) {
    doc.text(`Payée le : ${data.paidAt}`, pageWidth - 20, 45, {
      align: "right",
    });
  }

  // Client box
  doc.setDrawColor(220, 220, 220);
  doc.roundedRect(20, 72, 90, 32, 2, 2, "S");

  doc.setFontSize(8);
  doc.setTextColor(160, 160, 160);
  doc.text("FACTURÉ À", 25, 79);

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

  // Table row
  doc.setFontSize(10);
  doc.setTextColor(60, 60, 60);
  doc.text(data.description, 25, tableTop + 20);
  doc.text(`${amountEur} €`, pageWidth - 25, tableTop + 20, {
    align: "right",
  });

  // Line
  doc.setDrawColor(220, 220, 220);
  doc.line(20, tableTop + 28, pageWidth - 20, tableTop + 28);

  // Total section
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text("Total HT", 130, tableTop + 40);
  doc.setFont("helvetica", "bold");
  doc.text(`${amountEur} €`, pageWidth - 25, tableTop + 40, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 120, 120);
  doc.text("TVA", 130, tableTop + 48);
  doc.text("Non applicable", pageWidth - 25, tableTop + 48, {
    align: "right",
  });

  // Total TTC
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(30, 30, 30);
  doc.text("Total TTC", 130, tableTop + 62);
  doc.text(`${amountEur} €`, pageWidth - 25, tableTop + 62, {
    align: "right",
  });

  // Paid badge
  if (data.paidAt) {
    doc.setFillColor(230, 255, 245);
    doc.roundedRect(130, tableTop + 70, pageWidth - 155, 10, 2, 2, "F");
    doc.setFontSize(9);
    doc.setTextColor(0, 135, 90);
    doc.text("PAYÉE", pageWidth / 2 + 30, tableTop + 77, { align: "center" });
  }

  // Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(160, 160, 160);
  doc.text(
    "TVA non applicable, art. 293 B du CGI.",
    pageWidth / 2,
    275,
    { align: "center" },
  );
  doc.text(
    "Usako - contact@usako.fr - SIRET 989 210 521 00013",
    pageWidth / 2,
    280,
    { align: "center" },
  );

  return Buffer.from(doc.output("arraybuffer"));
}
