import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export const runtime = "nodejs";

/**
 * Route publique : rend lisible un lien de paiement a partir de son jeton.
 *
 * Elle ne renvoie que ce qui doit s'afficher sur la page de paiement. L'id, la
 * date de creation et le jeton lui-meme ne sortent jamais d'ici.
 */
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("ref")?.trim();

  if (!token) {
    return NextResponse.json({ error: "Reference manquante." }, { status: 400 });
  }

  const link = await prisma.paymentLink.findUnique({ where: { token } });

  if (!link) {
    return NextResponse.json({ error: "Ce lien n'existe pas." }, { status: 404 });
  }

  if (link.usedAt) {
    return NextResponse.json(
      { error: "Ce lien a deja ete utilise." },
      { status: 410 },
    );
  }

  if (link.expiresAt && link.expiresAt.getTime() < Date.now()) {
    return NextResponse.json(
      { error: "Ce lien a expire. Demandez-en un nouveau." },
      { status: 410 },
    );
  }

  return NextResponse.json({
    description: link.description,
    clientName: link.clientName,
    amount: link.amount,
  });
}
