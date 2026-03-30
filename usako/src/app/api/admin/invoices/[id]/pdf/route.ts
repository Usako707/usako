import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "../../../../../../lib/prisma";
import { generateInvoicePdf } from "../../../../../../lib/generateInvoicePdf";

export const runtime = "nodejs";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("admin-token")?.value === process.env.ADMIN_SECRET;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const invoice = await prisma.invoice.findUnique({
    where: { id: parseInt(id) },
    include: { client: true },
  });

  if (!invoice) {
    return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
  }

  const pdf = await generateInvoicePdf({
    number: invoice.number,
    date: invoice.createdAt.toLocaleDateString("fr-FR"),
    clientName: invoice.client.name ?? "",
    clientEmail: invoice.client.email,
    clientCompany: invoice.client.company ?? undefined,
    description: invoice.description ?? "Prestation web",
    amount: invoice.amount,
    paidAt: invoice.paidAt?.toLocaleDateString("fr-FR"),
  });

  return new NextResponse(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${invoice.number}.pdf"`,
    },
  });
}
