import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../../lib/auth";
import { nextInvoiceNumber } from "../../../../../../lib/numbering";
import {
  OFFERS,
  addOneMonth,
  dayFromInput,
  formatDateFr,
  formatEuros,
  formatMonthFr,
} from "../../../../../../lib/billing";
import {
  badRequest,
  isUniqueViolation,
  notFound,
  parseId,
  readJson,
  unauthorized,
} from "../../../../../../lib/adminApi";

export const runtime = "nodejs";

/**
 * Marquer payé : enregistre un paiement manuel (virement) pour l'echeance en
 * cours, cree la facture payee correspondante et avance l'echeance d'un mois.
 * Aucun email n'est envoye.
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) return unauthorized();

  const id = parseId((await params).id);
  if (!id) return notFound();

  const body = await readJson(request);
  const paidOn =
    typeof body.paidOn === "string" && body.paidOn
      ? dayFromInput(body.paidOn)
      : new Date();
  if (!paidOn) return badRequest("Date de paiement invalide.");

  const sub = await prisma.subscription.findUnique({
    where: { id },
    include: { client: true },
  });
  if (!sub) return notFound("Abonnement introuvable.");
  if (sub.status === "CANCELLED") {
    return badRequest("Cet abonnement est résilié.");
  }

  const { label } = OFFERS[sub.offer];
  const dueDate = sub.nextDueDate;
  const description = `Abonnement ${label}, ${formatMonthFr(dueDate)}`;

  for (let attempt = 0; attempt < 3; attempt++) {
    const number = await nextInvoiceNumber(paidOn);
    try {
      const result = await prisma.$transaction(async (tx) => {
        // Garde contre un double clic : l'echeance ne doit avancer qu'une fois.
        const moved = await tx.subscription.updateMany({
          where: { id, nextDueDate: dueDate },
          data: {
            nextDueDate: addOneMonth(dueDate, sub.startDate.getUTCDate()),
            lastPaidAt: paidOn,
          },
        });
        if (moved.count !== 1) throw new Error("ALREADY_PAID");

        const payment = await tx.payment.create({
          data: {
            amount: sub.monthlyAmount,
            description,
            stripePaymentId: `virement-${randomUUID()}`,
            method: "VIREMENT",
            email: sub.client.email,
            clientId: sub.clientId,
            subscriptionId: sub.id,
            createdAt: paidOn,
          },
        });
        const invoice = await tx.invoice.create({
          data: {
            number,
            status: "PAID",
            amount: sub.monthlyAmount,
            description,
            clientId: sub.clientId,
            paidAt: paidOn,
          },
        });
        await tx.clientEvent.create({
          data: {
            clientId: sub.clientId,
            type: "ABONNEMENT",
            message: `Échéance du ${formatDateFr(dueDate)} payée par virement (${formatEuros(sub.monthlyAmount)}), facture ${number}`,
          },
        });
        return { payment, invoice };
      });
      return NextResponse.json(result);
    } catch (error) {
      if (error instanceof Error && error.message === "ALREADY_PAID") {
        return badRequest("Cette échéance vient déjà d'être marquée payée.");
      }
      if (!isUniqueViolation(error)) throw error;
    }
  }

  return NextResponse.json(
    { error: "Numéro de facture déjà pris, réessaie." },
    { status: 409 },
  );
}
