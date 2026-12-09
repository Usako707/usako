import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../../lib/auth";
import { nextInvoiceNumber } from "../../../../../../lib/numbering";
import { formatEuros, parseQuoteLines } from "../../../../../../lib/billing";
import {
  badRequest,
  isUniqueViolation,
  notFound,
  parseId,
  unauthorized,
} from "../../../../../../lib/adminApi";

export const runtime = "nodejs";

/**
 * Transformer en facture : cree une facture "Envoyée" (non payée) reprenant
 * le montant et le detail du devis, et marque le devis accepte.
 * Aucun email n'est envoye : le PDF se telecharge depuis la liste.
 */
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) return unauthorized();

  const id = parseId((await params).id);
  if (!id) return notFound();

  const quote = await prisma.quote.findUnique({ where: { id } });
  if (!quote) return notFound("Devis introuvable.");
  if (quote.invoiceId) return badRequest("Ce devis a déjà une facture.");
  if (quote.status === "REFUSED") {
    return badRequest("Un devis refusé ne peut pas devenir une facture.");
  }

  const lines = parseQuoteLines(quote.lines) ?? [];
  const description =
    quote.description || lines.map((l) => l.label).join(", ") || "Prestation web";

  for (let attempt = 0; attempt < 3; attempt++) {
    const number = await nextInvoiceNumber();
    try {
      const invoice = await prisma.$transaction(async (tx) => {
        // Garde contre un double clic : seul le premier passage trouve
        // encore invoiceId vide.
        const fresh = await tx.quote.findUnique({ where: { id } });
        if (!fresh || fresh.invoiceId) throw new Error("ALREADY_INVOICED");

        const created = await tx.invoice.create({
          data: {
            number,
            status: "SENT",
            amount: quote.amount,
            description,
            clientId: quote.clientId,
          },
        });
        await tx.quote.update({
          where: { id },
          data: { invoiceId: created.id, status: "ACCEPTED" },
        });
        await tx.clientEvent.create({
          data: {
            clientId: quote.clientId,
            type: "DEVIS",
            message: `Devis ${quote.number} transformé en facture ${number} (${formatEuros(quote.amount)})`,
          },
        });
        return created;
      });
      return NextResponse.json(invoice);
    } catch (error) {
      if (error instanceof Error && error.message === "ALREADY_INVOICED") {
        return badRequest("Ce devis a déjà une facture.");
      }
      if (!isUniqueViolation(error)) throw error;
    }
  }

  return NextResponse.json(
    { error: "Numéro de facture déjà pris, réessaie." },
    { status: 409 },
  );
}
