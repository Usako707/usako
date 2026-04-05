import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const clients = await prisma.client.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });

  return NextResponse.json(clients);
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, email, company, phone, notes } = (await request.json()) as {
    name: string;
    email: string;
    company?: string;
    phone?: string;
    notes?: string;
  };

  if (!name || !email) {
    return NextResponse.json(
      { error: "Le nom et l'email sont requis." },
      { status: 400 },
    );
  }

  const existing = await prisma.client.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "Un client avec cet email existe déjà." },
      { status: 409 },
    );
  }

  const client = await prisma.client.create({
    data: {
      name,
      email,
      company: company || null,
      phone: phone || null,
      notes: notes || null,
    },
  });

  return NextResponse.json(client);
}
