import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "../../../lib/prisma";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const MIN_AMOUNT_EUR = 1;
const MAX_AMOUNT_EUR = 10000;
const MAX_FIELD_LENGTH = 200;

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1h
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

async function verifyTurnstile(
  token: string | undefined,
  ip: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return false; // secret manquant : on bloque (fail-closed)
  if (!token) return false;
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: ip,
        }),
      },
    );
    const data = (await res.json()) as { success: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

const isEmailValid = (email: string) => /.+@.+\..+/.test(email);

const trim = (value: unknown, max = MAX_FIELD_LENGTH) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Trop de tentatives. Réessayez plus tard." },
      { status: 429 },
    );
  }

  const body = (await request.json()) as {
    amount?: number;
    email?: string;
    fullName?: string;
    company?: string;
    address?: string;
    documentRef?: string;
    turnstileToken?: string;
    ref?: string;
  };

  const requestedAmount = Number(body.amount);
  const email = trim(body.email);
  const fullName = trim(body.fullName);
  const company = trim(body.company);
  const address = trim(body.address, MAX_FIELD_LENGTH * 2);
  // Reference libre saisie par le client (numero de devis ou de facture).
  const documentRef = trim(body.documentRef, 60);

  // Lien de paiement a usage unique : la description de la facture vient de la
  // base, jamais de la requete. Sans cela, n'importe qui pourrait faire emettre
  // une facture a l'en-tete d'Usako portant un libelle arbitraire.
  const ref = trim(body.ref, 64);
  let linkDescription: string | null = null;
  let imposedAmountCents: number | null = null;

  if (ref) {
    const link = await prisma.paymentLink.findUnique({ where: { token: ref } });

    if (!link) {
      return NextResponse.json({ error: "Ce lien n'existe pas." }, { status: 404 });
    }
    if (link.usedAt) {
      return NextResponse.json({ error: "Ce lien a deja ete utilise." }, { status: 410 });
    }
    if (link.expiresAt && link.expiresAt.getTime() < Date.now()) {
      return NextResponse.json({ error: "Ce lien a expire." }, { status: 410 });
    }

    linkDescription = link.description;
    imposedAmountCents = link.amount;
  }

  // Un lien peut imposer son montant ; sinon le client choisit librement.
  const amountCents = imposedAmountCents ?? Math.round(requestedAmount * 100);

  if (
    !Number.isFinite(amountCents) ||
    amountCents < MIN_AMOUNT_EUR * 100 ||
    amountCents > MAX_AMOUNT_EUR * 100
  ) {
    return NextResponse.json(
      {
        error: `Le montant doit être compris entre ${MIN_AMOUNT_EUR} € et ${MAX_AMOUNT_EUR} €.`,
      },
      { status: 400 },
    );
  }

  if (!email || !isEmailValid(email)) {
    return NextResponse.json(
      { error: "Adresse email invalide." },
      { status: 400 },
    );
  }

  const humanVerified = await verifyTurnstile(body.turnstileToken, ip);
  if (!humanVerified) {
    return NextResponse.json(
      { error: "Vérification anti-bot échouée." },
      { status: 403 },
    );
  }

  // SECURITY: never update existing Stripe customers based on user input.
  // Reusing an existing customer prevents abuse where someone could overwrite
  // another client's name/company/address simply by knowing their email.
  const existing = await stripe.customers.list({ email, limit: 1 });

  let customer: Stripe.Customer;
  if (existing.data[0]) {
    customer = existing.data[0];
  } else {
    customer = await stripe.customers.create({
      email,
      name: fullName || undefined,
      metadata: {
        company,
        address,
      },
    });
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: "eur",
    customer: customer.id,
    description: linkDescription ?? "Prestation Usako",
    receipt_email: email,
    metadata: {
      fullName,
      company,
      address,
      // Repris par /api/checkout/confirm pour marquer le lien consomme.
      paymentLinkToken: ref,
      ...(documentRef ? { documentReference: documentRef } : {}),
    },
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
