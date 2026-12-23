import nodemailer from 'nodemailer';
import { env } from '../config/env';

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

const isSmtpConfigured = (): boolean =>
  Boolean(
    env.smtp.host &&
      env.smtp.user &&
      env.smtp.pass &&
      env.contactToEmail &&
      !env.smtp.user.includes('your-email@example.com')
  );

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });
  }
  return transporter;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendContactEmail(
  payload: ContactPayload,
  referenceId: string
): Promise<{ delivered: boolean; mode: 'smtp' | 'dry-run' }> {
  if (!isSmtpConfigured()) {
    console.info('[contact:dry-run]', {
      referenceId,
      name: payload.name,
      email: payload.email,
      subject: payload.subject ?? '(no subject)',
      messageLength: payload.message.length,
    });
    return { delivered: false, mode: 'dry-run' };
  }

  const mail = getTransporter();
  const safeSubject = payload.subject?.trim() || `Portfolio Inquiry from ${payload.name}`;

  await mail.sendMail({
    from: env.contactFromEmail,
    to: env.contactToEmail,
    replyTo: payload.email,
    subject: `[${referenceId}] ${safeSubject}`,
    text: [
      `Reference: ${referenceId}`,
      `From: ${payload.name} <${payload.email}>`,
      '',
      payload.message,
    ].join('\n'),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111;">
        <p style="font-size: 12px; color: #666;">Reference: <strong>${escapeHtml(referenceId)}</strong></p>
        <h2 style="margin: 0 0 12px;">New Portfolio Message</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    `,
  });

  return { delivered: true, mode: 'smtp' };
}
