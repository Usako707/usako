import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "../../../../lib/prisma";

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

  const email = paymentIntent.receipt_email ?? "";
  const fullName = paymentIntent.metadata.fullName || null;
  const company = paymentIntent.metadata.company || null;
  const address = paymentIntent.metadata.address || null;

  // Find or create client in our DB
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

  // Record payment (idempotent)
  await prisma.payment.upsert({
    where: { stripePaymentId: paymentIntent.id },
    update: {},
    create: {
      amount: paymentIntent.amount,
      stripePaymentId: paymentIntent.id,
      email,
      clientId: client.id,
    },
  });

  return NextResponse.json({ ok: true });
}
