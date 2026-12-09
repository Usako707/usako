import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../../lib/auth";
import { OFFERS, formatDateFr } from "../../../../../../lib/billing";
import { notFound, parseId, unauthorized } from "../../../../../../lib/adminApi";

export const runtime = "nodejs";

/**
 * Note dans l'historique qu'une relance a ete preparee. Le mail lui-meme
 * s'ouvre dans la messagerie d'Usako (lien mailto) : rien n'est envoye ici.
 */
export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) return unauthorized();

  const id = parseId((await params).id);
  if (!id) return notFound();

  const sub = await prisma.subscription.findUnique({ where: { id } });
  if (!sub) return notFound("Abonnement introuvable.");

  await prisma.clientEvent.create({
    data: {
      clientId: sub.clientId,
      type: "RELANCE",
      message: `Relance préparée pour l'échéance ${OFFERS[sub.offer].label} du ${formatDateFr(sub.nextDueDate)}`,
    },
  });

  return NextResponse.json({ ok: true });
}
