import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const { amount, email } = (await request.json()) as {
    amount: number;
    email: string;
  };

  if (!amount || amount < 1) {
    return NextResponse.json(
      { error: "Le montant doit être d'au moins 1 €." },
      { status: 400 },
    );
  }

  if (!email) {
    return NextResponse.json(
      { error: "L'adresse email est requise." },
      { status: 400 },
    );
  }

  // Find or create Stripe customer by email
  const existing = await stripe.customers.list({ email, limit: 1 });
  const customer =
    existing.data[0] ??
    (await stripe.customers.create({ email }));

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: "eur",
    customer: customer.id,
    description: "Soutien libre — Usako",
    receipt_email: email,
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
