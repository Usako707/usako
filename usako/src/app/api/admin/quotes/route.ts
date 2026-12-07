import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";
import { nextQuoteNumber } from "../../../../lib/numbering";
import {
  dayFromInput,
  formatEuros,
  linesTotal,
  parseQuoteLines,
} from "../../../../lib/billing";
import {
  badRequest,
  isUniqueViolation,
  notFound,
  readJson,
  unauthorized,
} from "../../../../lib/adminApi";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) return unauthorized();

  const body = await readJson(request);
  const clientId = Number(body.clientId);
  const lines = parseQuoteLines(body.lines);
  const description =
    typeof body.description === "string" ? body.description.trim() : "";
  const status = body.status === "SENT" ? "SENT" : "DRAFT";
  const validUntil =
    typeof body.validUntil === "string" && body.validUntil
      ? dayFromInput(body.validUntil)
      : null;

  if (!Number.isInteger(clientId) || clientId <= 0) {
    return badRequest("Client requis.");
  }
  if (!lines) {
    return badRequest("Ajoute au moins une ligne avec un libellé et un montant.");
  }
  if (typeof body.validUntil === "string" && body.validUntil && !validUntil) {
    return badRequest("Date de validité invalide.");
  }

  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) return notFound("Client introuvable.");

  const amount = linesTotal(lines);

  // Deux devis crees au meme instant pourraient viser le meme numero :
  // l'index unique refuse le second, on recalcule alors le numero.
  for (let attempt = 0; attempt < 3; attempt++) {
    const number = await nextQuoteNumber();
    try {
      const quote = await prisma.$transaction(async (tx) => {
        const created = await tx.quote.create({
          data: {
            number,
            status,
            amount,
            description: description || null,
            lines,
            validUntil,
            clientId,
          },
        });
        await tx.clientEvent.create({
          data: {
            clientId,
            type: "DEVIS",
            message: `Devis ${number} créé (${formatEuros(amount)})${status === "SENT" ? ", marqué envoyé" : ""}`,
          },
        });
        return created;
      });
      return NextResponse.json(quote);
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
    }
  }

  return NextResponse.json(
    { error: "Numéro de devis déjà pris, réessaie." },
    { status: 409 },
  );
}
