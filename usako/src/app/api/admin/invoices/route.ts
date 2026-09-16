import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";
import { isAuthenticated } from "../../../../lib/auth";
import { generateInvoicePdf } from "../../../../lib/generateInvoicePdf";
import { sendMail } from "../../../../lib/sendMail";
import { escapeHtml } from "../../../../lib/escapeHtml";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { clientId, description, amount, status, paymentId, sendEmail } =
    (await request.json()) as {
      clientId?: number;
      description?: string;
      amount?: number;
      status?: string;
      paymentId?: number;
      sendEmail?: boolean;
    };

  let finalClientId = clientId;
  let finalAmount = amount;
  let finalDescription = description || "Prestation web";
  let paidAt: Date | null = null;

  // If created from a payment
  if (paymentId) {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { client: true },
    });

    if (!payment) {
      return NextResponse.json({ error: "Payment not found" }, { status: 404 });
    }

    finalClientId = payment.clientId!;
    finalAmount = payment.amount;
    finalDescription = payment.description || "Prestation de développement web";
    paidAt = payment.createdAt;
  }

  if (!finalClientId || !finalAmount) {
    return NextResponse.json(
      { error: "Client et montant requis." },
      { status: 400 },
    );
  }

  const client = await prisma.client.findUnique({
    where: { id: finalClientId },
  });

  if (!client) {
    return NextResponse.json({ error: "Client introuvable." }, { status: 404 });
  }

  // Generate invoice number
  const year = new Date().getFullYear();
  const count = await prisma.invoice.count({
    where: { number: { startsWith: `USAKO-${year}` } },
  });
  const number = `USAKO-${year}-${String(count + 1).padStart(3, "0")}`;

  const finalStatus =
    (status as "DRAFT" | "SENT" | "PAID") || (paymentId ? "PAID" : "SENT");
  const now = new Date();

  const invoice = await prisma.invoice.create({
    data: {
      number,
      amount: finalAmount,
      status: finalStatus,
      description: finalDescription,
      clientId: finalClientId,
      paidAt: finalStatus === "PAID" ? (paidAt || now) : null,
    },
  });

  // Send email if requested or if created from payment
  if (sendEmail !== false) {
    const pdf = generateInvoicePdf({
      number: invoice.number,
      date: now.toLocaleDateString("fr-FR"),
      clientName: client.name ?? "",
      clientEmail: client.email,
      clientCompany: client.company ?? undefined,
      clientAddress: client.address ?? undefined,
      description: finalDescription,
      amount: finalAmount,
      paidAt: invoice.paidAt?.toLocaleDateString("fr-FR"),
    });

    try {
      const safeName = escapeHtml(client.name);
      const safeNumber = escapeHtml(invoice.number);
      const safeAmount = (finalAmount / 100).toFixed(2);
      const paidLine =
        finalStatus === "PAID"
          ? "<p>Cette facture est marquée comme payée.</p>"
          : "<p>Merci de procéder au règlement selon les modalités convenues.</p>";

      await sendMail({
        to: client.email,
        subject: `Facture ${invoice.number} - Usako`,
        html: `
          <div style="font-family: sans-serif; color: #333;">
            <h2>Votre facture</h2>
            <p>Bonjour${safeName ? ` ${safeName}` : ""},</p>
            <p>Veuillez trouver ci-joint votre facture <strong>${safeNumber}</strong>
            d'un montant de <strong>${safeAmount} €</strong>.</p>
            ${paidLine}
            <br>
            <p>Usako Bourdon<br>
            contact@usako.fr</p>
          </div>
        `,
        attachments: [
          {
            filename: `${invoice.number}.pdf`,
            content: pdf,
          },
        ],
      });
    } catch {
      console.error("Failed to send invoice email");
    }
  }

  return NextResponse.json(invoice);
}
