import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_FIELD_LENGTH = 200;
const MAX_MESSAGE_LENGTH = 3000;

const sanitize = (value: FormDataEntryValue | null, max: number) => {
  if (!value || typeof value !== "string") return "";
  return value.trim().slice(0, max);
};

const isEmailValid = (email: string) =>
  /.+@.+\..+/.test(email);

const getEnv = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 0);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM ?? user;
  const to = process.env.CONTACT_TO ?? from;
  const secure =
    process.env.SMTP_SECURE === "true" || port === 465;

  return {
    host,
    port,
    user,
    pass,
    from,
    to,
    secure,
  };
};

const isConfigValid = (config: ReturnType<typeof getEnv>) =>
  Boolean(
    config.host &&
      config.port &&
      config.user &&
      config.pass &&
      config.from &&
      config.to,
  );

// Rate limit en mémoire : max 3 messages par IP par heure
const MIN_FILL_TIME_MS = 3000; // un humain met > 3s à remplir
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // 1 heure
const submissions = new Map<string, number[]>();

const isRateLimited = (ip: string) => {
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
};

// Vérification Cloudflare Turnstile
const verifyTurnstile = async (token: string, ip: string) => {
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
};

export async function POST(request: Request) {
  const config = getEnv();
  const baseUrl = new URL(process.env.SITE_URL || "https://usako.fr");

  if (!isConfigValid(config)) {
    return NextResponse.redirect(
      new URL("/contact?error=config", baseUrl),
      303,
    );
  }

  const formData = await request.formData();

  // Honeypot: bots remplissent ce champ caché, humains non
  const honeypot = sanitize(formData.get("website"), MAX_FIELD_LENGTH);
  if (honeypot) {
    // Silent success pour ne pas alerter le bot
    return NextResponse.redirect(new URL("/contact?sent=1", baseUrl), 303);
  }

  // Timestamp: rejet si le formulaire est soumis trop vite (bot)
  const renderedAt = Number(formData.get("renderedAt"));
  if (!renderedAt || Date.now() - renderedAt < MIN_FILL_TIME_MS) {
    return NextResponse.redirect(new URL("/contact?sent=1", baseUrl), 303);
  }

  // Rate limit par IP
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.redirect(
      new URL("/contact?error=ratelimit", baseUrl),
      303,
    );
  }

  // Vérification Turnstile
  const turnstileToken = sanitize(
    formData.get("cf-turnstile-response"),
    MAX_MESSAGE_LENGTH,
  );
  const humanVerified = await verifyTurnstile(turnstileToken, ip);
  if (!humanVerified) {
    return NextResponse.redirect(
      new URL("/contact?error=captcha", baseUrl),
      303,
    );
  }

  const name = sanitize(formData.get("name"), MAX_FIELD_LENGTH);
  const email = sanitize(formData.get("email"), MAX_FIELD_LENGTH);
  const company = sanitize(formData.get("company"), MAX_FIELD_LENGTH);
  const budget = sanitize(formData.get("budget"), MAX_FIELD_LENGTH);
  const timeline = sanitize(formData.get("timeline"), MAX_FIELD_LENGTH);
  const message = sanitize(formData.get("message"), MAX_MESSAGE_LENGTH);

  if (!name || !email || !message || !isEmailValid(email)) {
    return NextResponse.redirect(
      new URL("/contact?error=invalid", baseUrl),
      303,
    );
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const subject = `Nouveau contact - ${name}`;
  const text = [
    `Nom: ${name}`,
    `Email: ${email}`,
    company ? `Societe: ${company}` : null,
    budget ? `Budget: ${budget}` : null,
    timeline ? `Delais: ${timeline}` : null,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    await transporter.sendMail({
      from: config.from,
      to: config.to,
      replyTo: email,
      subject,
      text,
    });
  } catch (error) {
    console.error("Contact email failed", error);
    return NextResponse.redirect(
      new URL("/contact?error=send", baseUrl),
      303,
    );
  }

  return NextResponse.redirect(new URL("/contact?sent=1", baseUrl), 303);
}
