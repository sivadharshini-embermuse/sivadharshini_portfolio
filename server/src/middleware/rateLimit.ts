import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    status: 429,
    ok: false,
    error: 'Too many requests. Please slow down and try again shortly.',
  },
});

export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    status: 429,
    ok: false,
    error: 'Contact rate limit reached (5 messages per 15 minutes). Please try again later.',
  },
});
