import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../../lib/auth";
import { generateQuotePdf } from "../../../../../../lib/generateInvoicePdf";
import { formatDateFr, parseQuoteLines } from "../../../../../../lib/billing";
import { notFound, parseId, unauthorized } from "../../../../../../lib/adminApi";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) return unauthorized();

  const id = parseId((await params).id);
  if (!id) return notFound();

  const quote = await prisma.quote.findUnique({
    where: { id },
    include: { client: true },
  });
  if (!quote) return notFound("Devis introuvable.");

  const pdf = generateQuotePdf({
    number: quote.number,
    date: formatDateFr(quote.issuedAt),
    validUntil: quote.validUntil ? formatDateFr(quote.validUntil) : undefined,
    clientName: quote.client.name ?? "",
    clientEmail: quote.client.email,
    clientCompany: quote.client.company ?? undefined,
    clientAddress: quote.client.address ?? undefined,
    description: quote.description ?? "",
    lines: parseQuoteLines(quote.lines) ?? undefined,
    amount: quote.amount,
  });

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${quote.number}.pdf"`,
    },
  });
}
