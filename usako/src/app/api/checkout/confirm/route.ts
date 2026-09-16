import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "../../../../lib/prisma";
import { generateInvoicePdf } from "../../../../lib/generateInvoicePdf";
import { sendMail } from "../../../../lib/sendMail";
import { escapeHtml } from "../../../../lib/escapeHtml";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const { paymentIntentId } = (await request.json()) as {
    paymentIntentId: string;
  };

  if (!paymentIntentId) {
    return NextResponse.json({ error: "Missing paymentIntentId" }, { status: 400 });
  }

  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

  if (paymentIntent.status !== "succeeded") {
    return NextResponse.json({ error: "Payment not succeeded" }, { status: 400 });
  }

  // Consommation du lien de paiement, s'il y en a un.
  // L'updateMany conditionnel est atomique : meme si deux paiements aboutissaient
  // en meme temps sur le meme lien, un seul le marquerait comme utilise.
  // On poursuit dans tous les cas : l'argent est encaisse, la facture est due.
  const paymentLinkToken = paymentIntent.metadata.paymentLinkToken || "";
  if (paymentLinkToken) {
    await prisma.paymentLink.updateMany({
      where: { token: paymentLinkToken, usedAt: null },
      data: { usedAt: new Date(), usedByIntent: paymentIntent.id },
    });
  }

  const email = paymentIntent.receipt_email ?? "";
  const fullName = paymentIntent.metadata.fullName || null;
  const company = paymentIntent.metadata.company || null;
  const address = paymentIntent.metadata.address || null;

  // Find or create client
  const client = await prisma.client.upsert({
    where: { email },
    update: {
      stripeId: paymentIntent.customer as string,
      name: fullName || undefined,
      company: company || undefined,
      address: address || undefined,
    },
    create: {
      email,
      stripeId: paymentIntent.customer as string,
      name: fullName,
      company,
      address,
    },
  });

  // Record payment
  const payment = await prisma.payment.upsert({
    where: { stripePaymentId: paymentIntent.id },
    update: {},
    create: {
      amount: paymentIntent.amount,
      description:
        paymentIntent.description ?? "Prestation de développement web",
      stripePaymentId: paymentIntent.id,
      email,
      clientId: client.id,
    },
  });

  // Auto-create invoice
  const existingInvoice = await prisma.invoice.findFirst({
    where: {
      clientId: client.id,
      amount: payment.amount,
      paidAt: payment.createdAt,
    },
  });

  if (!existingInvoice) {
    const year = new Date().getFullYear();
    const count = await prisma.invoice.count({
      where: { number: { startsWith: `USAKO-${year}` } },
    });
    const invoiceNumber = `USAKO-${year}-${String(count + 1).padStart(3, "0")}`;
    const now = new Date();

    const invoice = await prisma.invoice.create({
      data: {
        number: invoiceNumber,
        amount: payment.amount,
        status: "PAID",
        description: payment.description,
        clientId: client.id,
        paidAt: now,
      },
    });

    // Generate PDF and send email
    const pdf = generateInvoicePdf({
      number: invoice.number,
      date: now.toLocaleDateString("fr-FR"),
      clientName: client.name ?? "",
      clientEmail: client.email,
      clientCompany: client.company ?? undefined,
      clientAddress: client.address ?? undefined,
      description: payment.description,
      amount: invoice.amount,
      paidAt: now.toLocaleDateString("fr-FR"),
    });

    try {
      const safeName = escapeHtml(client.name);
      const safeNumber = escapeHtml(invoice.number);
      const safeAmount = (invoice.amount / 100).toFixed(2);

      await sendMail({
        to: email,
        subject: `Facture ${invoice.number} - Usako`,
        html: `
          <div style="font-family: sans-serif; color: #333;">
            <h2>Votre facture</h2>
            <p>Bonjour${safeName ? ` ${safeName}` : ""},</p>
            <p>Veuillez trouver ci-joint votre facture <strong>${safeNumber}</strong>
            d'un montant de <strong>${safeAmount} €</strong>.</p>
            <p>Merci pour votre confiance.</p>
            <br>
            <p>Usako Bourdon<br>
            contact@usako.fr</p>
          </div>
        `,
        attachments: [
          { filename: `${invoice.number}.pdf`, content: pdf },
        ],
      });
    } catch {
      console.error("Failed to send invoice email");
    }
  }

  return NextResponse.json({ ok: true });
}
