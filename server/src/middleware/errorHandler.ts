import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    status: 404,
    ok: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (!env.isProd) {
    console.error('[server error]', err);
  }
  res.status(500).json({
    status: 500,
    ok: false,
    error: env.isProd ? 'Internal server error.' : err.message || 'Internal server error.',
  });
}
