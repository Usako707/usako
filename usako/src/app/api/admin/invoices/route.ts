import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "../../../../lib/prisma";

export const runtime = "nodejs";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin-token")?.value === process.env.ADMIN_SECRET;
}

// Create invoice from a payment
export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { paymentId, description } = (await request.json()) as {
    paymentId: number;
    description?: string;
  };

  const payment = await prisma.payment.findUnique({
    where: { id: paymentId },
    include: { client: true },
  });

  if (!payment) {
    return NextResponse.json({ error: "Payment not found" }, { status: 404 });
  }

  // Generate invoice number: USAKO-YYYY-NNN
  const year = new Date().getFullYear();
  const count = await prisma.invoice.count({
    where: {
      number: { startsWith: `USAKO-${year}` },
    },
  });
  const number = `USAKO-${year}-${String(count + 1).padStart(3, "0")}`;

  const invoice = await prisma.invoice.create({
    data: {
      number,
      amount: payment.amount,
      status: "PAID",
      description: description || "Soutien libre — Usako",
      clientId: payment.clientId!,
      paidAt: payment.createdAt,
    },
  });

  return NextResponse.json(invoice);
}
