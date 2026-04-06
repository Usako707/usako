import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

type SendMailOptions = {
  to: string;
  subject: string;
  html: string;
  attachments?: { filename: string; content: Buffer }[];
};

export async function sendMail({ to, subject, html, attachments }: SendMailOptions) {
  await transporter.sendMail({
    from: process.env.SMTP_FROM || "contact@usako.fr",
    to,
    subject,
    html,
    attachments,
  });
}
