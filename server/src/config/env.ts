import dotenv from 'dotenv';

dotenv.config();

const parseOrigins = (raw: string | undefined): string[] => {
  if (!raw) {
    return ['http://localhost:5173', 'http://127.0.0.1:5173'];
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: (process.env.SMTP_SECURE ?? 'true') === 'true',
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
  },
  contactToEmail: process.env.CONTACT_TO_EMAIL ?? '',
  contactFromEmail: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio Contact <noreply@example.com>',
};
