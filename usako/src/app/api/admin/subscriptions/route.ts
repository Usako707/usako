import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";
import {
  OFFERS,
  dayFromInput,
  formatDateFr,
  formatEuros,
  isOfferCode,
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
  const offer = body.offer;
  const startDate =
    typeof body.startDate === "string" ? dayFromInput(body.startDate) : null;
  const nextDueDate =
    typeof body.nextDueDate === "string" && body.nextDueDate
      ? dayFromInput(body.nextDueDate)
      : startDate;
  const stripeSubscriptionId =
    typeof body.stripeSubscriptionId === "string"
      ? body.stripeSubscriptionId.trim() || null
      : null;

  if (!Number.isInteger(clientId) || clientId <= 0) {
    return badRequest("Client requis.");
  }
  if (!isOfferCode(offer)) return badRequest("Offre invalide.");
  if (!startDate) return badRequest("Date de début invalide.");
  if (!nextDueDate) return badRequest("Date de première échéance invalide.");

  const client = await prisma.client.findUnique({ where: { id: clientId } });
  if (!client) return notFound("Client introuvable.");

  const { label, monthlyAmount } = OFFERS[offer];

  try {
    const subscription = await prisma.$transaction(async (tx) => {
      const created = await tx.subscription.create({
        data: {
          clientId,
          offer,
          monthlyAmount,
          startDate,
          nextDueDate,
          stripeSubscriptionId,
        },
      });
      await tx.client.update({ where: { id: clientId }, data: { offer } });
      await tx.clientEvent.create({
        data: {
          clientId,
          type: "ABONNEMENT",
          message: `Abonnement ${label} (${formatEuros(monthlyAmount)}/mois) démarré le ${formatDateFr(startDate)}, première échéance le ${formatDateFr(nextDueDate)}`,
        },
      });
      return created;
    });
    return NextResponse.json(subscription);
  } catch (error) {
    if (isUniqueViolation(error)) {
      return badRequest("Cet identifiant d'abonnement Stripe est déjà utilisé.");
    }
    throw error;
  }
}
