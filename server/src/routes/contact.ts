import crypto from 'node:crypto';
import { Router } from 'express';
import { contactRateLimiter } from '../middleware/rateLimit';
import { sendContactEmail } from '../services/mailer';
import { contactSchema } from '../validation/contactSchema';

export const contactRouter = Router();

contactRouter.post('/', contactRateLimiter, async (req, res, next) => {
  try {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      const fields: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fields[key]) {
          fields[key] = issue.message;
        }
      }
      res.status(400).json({
        status: 400,
        ok: false,
        error: 'Validation failed. Please check the highlighted fields.',
        fields,
      });
      return;
    }

    const { website: _honeypot, ...payload } = parsed.data;
    const referenceId = `MSG-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

    const result = await sendContactEmail(payload, referenceId);

    res.status(201).json({
      status: 201,
      ok: true,
      referenceId,
      mode: result.mode,
      message:
        result.mode === 'smtp'
          ? 'Message transmitted successfully. Thank you for reaching out.'
          : 'Message received in local dry-run mode (configure SMTP in server/.env to deliver emails).',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
