import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../../lib/auth";
import { generateInvoicePdf } from "../../../../../../lib/generateInvoicePdf";
import { parseQuoteLines } from "../../../../../../lib/billing";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const invoice = await prisma.invoice.findUnique({
    where: { id: parseInt(id) },
    include: { client: true, quote: true },
  });

  if (!invoice) {
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }

  const pdf = await generateInvoicePdf({
    number: invoice.number,
    date: invoice.createdAt.toLocaleDateString("fr-FR"),
    clientName: invoice.client.name ?? "",
    clientEmail: invoice.client.email,
    clientCompany: invoice.client.company ?? undefined,
    clientAddress: invoice.client.address ?? undefined,
    description: invoice.description ?? "Prestation web",
    amount: invoice.amount,
    paidAt: invoice.paidAt?.toLocaleDateString("fr-FR"),
    // Facture issue d'un devis : on reprend son detail ligne par ligne.
    lines: invoice.quote ? (parseQuoteLines(invoice.quote.lines) ?? undefined) : undefined,
    quoteNumber: invoice.quote?.number,
  });

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${invoice.number}.pdf"`,
    },
  });
}
