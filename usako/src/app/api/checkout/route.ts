import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  const { amount } = (await request.json()) as { amount: number };

  if (!amount || amount < 1) {
    return NextResponse.json(
      { error: "Le montant doit être d'au moins 1 €." },
      { status: 400 },
    );
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(amount * 100),
    currency: "eur",
    description: "Soutien libre — Usako",
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
