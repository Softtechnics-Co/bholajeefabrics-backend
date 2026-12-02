import nodemailer from "nodemailer";

// SMTP env vars: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM
// Agar SMTP set nahi hai to email skip hoti hai (order phir bhi place hota hai).
let transporter: nodemailer.Transporter | null = null;

function getTransporter() {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export async function sendMail(to: string, subject: string, html: string): Promise<boolean> {
  const t = getTransporter();
  if (!t) {
    console.warn("[mailer] SMTP not configured; email skipped");
    return false;
  }
  await t.sendMail({
    from: process.env.MAIL_FROM || `Bhola Jee Fabrics <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
  return true;
}
