import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../lib/auth";
import {
  badRequest,
  notFound,
  parseId,
  readJson,
  unauthorized,
} from "../../../../../lib/adminApi";

export const runtime = "nodejs";

const STATUSES = ["DRAFT", "SENT", "ACCEPTED", "REFUSED"] as const;
type Status = (typeof STATUSES)[number];

const LABELS: Record<Status, string> = {
  DRAFT: "brouillon",
  SENT: "envoyé",
  ACCEPTED: "accepté",
  REFUSED: "refusé",
};

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) return unauthorized();

  const id = parseId((await params).id);
  if (!id) return notFound();

  const body = await readJson(request);
  const status = body.status as Status;
  if (!STATUSES.includes(status)) return badRequest("Statut invalide.");

  const quote = await prisma.quote.findUnique({ where: { id } });
  if (!quote) return notFound("Devis introuvable.");
  if (quote.invoiceId && status !== "ACCEPTED") {
    return badRequest("Ce devis a déjà été transformé en facture.");
  }
  if (quote.status === status) return NextResponse.json(quote);

  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.quote.update({ where: { id }, data: { status } });
    await tx.clientEvent.create({
      data: {
        clientId: quote.clientId,
        type: "DEVIS",
        message: `Devis ${quote.number} ${LABELS[status]}`,
      },
    });
    return result;
  });

  return NextResponse.json(updated);
}
