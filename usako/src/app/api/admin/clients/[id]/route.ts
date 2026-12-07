import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { isAuthenticated } from "../../../../../lib/auth";
import { OFFERS, isOfferCode } from "../../../../../lib/billing";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const client = await prisma.client.findUnique({
    where: { id: parseInt(id) },
    include: {
      projects: { orderBy: { createdAt: "desc" } },
      invoices: { orderBy: { createdAt: "desc" } },
      payments: { orderBy: { createdAt: "desc" } },
      quotes: { orderBy: { createdAt: "desc" } },
      subscriptions: { orderBy: { startDate: "desc" } },
      events: { orderBy: { createdAt: "desc" }, take: 100 },
    },
  });

  if (!client) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(client);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const clientId = parseInt(id);
  const { name, email, company, phone, address, notes, offer, domain, gaAccess, gscAccess } =
    (await request.json()) as {
      name?: string;
      email?: string;
      company?: string;
      phone?: string;
      address?: string;
      notes?: string;
      offer?: string | null;
      domain?: string;
      gaAccess?: boolean;
      gscAccess?: boolean;
    };

  const before = await prisma.client.findUnique({ where: { id: clientId } });
  if (!before) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const nextOffer = isOfferCode(offer) ? offer : null;
  const nextGa = gaAccess === undefined ? before.gaAccess : gaAccess === true;
  const nextGsc = gscAccess === undefined ? before.gscAccess : gscAccess === true;
  const nextDomain =
    domain === undefined ? before.domain : domain.trim().toLowerCase() || null;

  // Ce qui change et n'est visible nulle part ailleurs va dans l'historique.
  const events: { type: string; message: string }[] = [];
  if (offer !== undefined && nextOffer !== before.offer) {
    events.push({
      type: "OFFRE",
      message: nextOffer
        ? `Offre ${OFFERS[nextOffer].label} indiquée sur la fiche`
        : "Offre retirée de la fiche",
    });
  }
  if (nextGa !== before.gaAccess) {
    events.push({
      type: "ACCES",
      message: nextGa ? "Accès Google Analytics reçu" : "Accès Google Analytics retiré",
    });
  }
  if (nextGsc !== before.gscAccess) {
    events.push({
      type: "ACCES",
      message: nextGsc ? "Accès Search Console reçu" : "Accès Search Console retiré",
    });
  }
  if (nextDomain !== before.domain) {
    events.push({
      type: "NOTE",
      message: nextDomain ? `Domaine : ${nextDomain}` : "Domaine retiré",
    });
  }

  const client = await prisma.$transaction(async (tx) => {
    const updated = await tx.client.update({
      where: { id: clientId },
      data: {
        name: name || null,
        email,
        company: company || null,
        phone: phone || null,
        address: address || null,
        notes: notes || null,
        offer: offer === undefined ? before.offer : nextOffer,
        domain: nextDomain,
        gaAccess: nextGa,
        gscAccess: nextGsc,
      },
    });
    if (events.length > 0) {
      await tx.clientEvent.createMany({
        data: events.map((event) => ({ clientId, ...event })),
      });
    }
    return updated;
  });

  return NextResponse.json(client);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.client.delete({ where: { id: parseInt(id) } });

  return NextResponse.json({ ok: true });
}
