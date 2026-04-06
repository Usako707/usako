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
