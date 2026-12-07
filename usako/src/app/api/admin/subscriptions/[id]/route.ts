import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../lib/auth";
import { OFFERS } from "../../../../../lib/billing";
import {
  badRequest,
  notFound,
  parseId,
  readJson,
  unauthorized,
} from "../../../../../lib/adminApi";

export const runtime = "nodejs";

const STATUSES = ["ACTIVE", "PAUSED", "CANCELLED"] as const;
type Status = (typeof STATUSES)[number];

const LABELS: Record<Status, string> = {
  ACTIVE: "réactivé",
  PAUSED: "suspendu",
  CANCELLED: "résilié",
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

  const sub = await prisma.subscription.findUnique({ where: { id } });
  if (!sub) return notFound("Abonnement introuvable.");
  if (sub.status === status) return NextResponse.json(sub);

  const updated = await prisma.$transaction(async (tx) => {
    const result = await tx.subscription.update({
      where: { id },
      data: { status },
    });

    // L'offre affichee sur la fiche suit les abonnements encore actifs.
    const active = await tx.subscription.findFirst({
      where: { clientId: sub.clientId, status: "ACTIVE" },
      orderBy: { startDate: "desc" },
    });
    await tx.client.update({
      where: { id: sub.clientId },
      data: { offer: active?.offer ?? null },
    });

    await tx.clientEvent.create({
      data: {
        clientId: sub.clientId,
        type: "ABONNEMENT",
        message: `Abonnement ${OFFERS[sub.offer].label} ${LABELS[status]}`,
      },
    });
    return result;
  });

  return NextResponse.json(updated);
}
