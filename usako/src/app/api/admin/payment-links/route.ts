import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";

export const runtime = "nodejs";

const MAX_DESCRIPTION = 150;
const MAX_CLIENT_NAME = 100;
const DEFAULT_VALIDITY_DAYS = 30;
const MAX_VALIDITY_DAYS = 365;
const MIN_AMOUNT_EUR = 1;
const MAX_AMOUNT_EUR = 10000;

const trim = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const links = await prisma.paymentLink.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json(links);
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    description?: string;
    clientName?: string;
    amount?: number | string | null;
    validityDays?: number;
  };

  const description = trim(body.description, MAX_DESCRIPTION);
  const clientName = trim(body.clientName, MAX_CLIENT_NAME) || null;

  if (!description) {
    return NextResponse.json(
      { error: "La description est obligatoire, elle figurera sur la facture." },
      { status: 400 },
    );
  }

  // Montant facultatif : laisser vide signifie que le client choisit lui-meme
  // ce qu'il paie. C'est le cas d'usage principal de ces liens.
  let amount: number | null = null;
  if (body.amount !== undefined && body.amount !== null && body.amount !== "") {
    const euros = Number(body.amount);
    if (!Number.isFinite(euros) || euros < MIN_AMOUNT_EUR || euros > MAX_AMOUNT_EUR) {
      return NextResponse.json(
        { error: `Le montant doit etre compris entre ${MIN_AMOUNT_EUR} et ${MAX_AMOUNT_EUR} euros.` },
        { status: 400 },
      );
    }
    amount = Math.round(euros * 100);
  }

  const requestedDays = Number(body.validityDays);
  const validityDays =
    Number.isFinite(requestedDays) && requestedDays > 0
      ? Math.min(requestedDays, MAX_VALIDITY_DAYS)
      : DEFAULT_VALIDITY_DAYS;

  // 96 bits d'aleatoire : un jeton ne se devine pas et ne s'enumere pas.
  const token = randomBytes(12).toString("base64url");

  const link = await prisma.paymentLink.create({
    data: {
      token,
      description,
      clientName,
      amount,
      expiresAt: new Date(Date.now() + validityDays * 24 * 60 * 60 * 1000),
    },
  });

  return NextResponse.json(link, { status: 201 });
}
