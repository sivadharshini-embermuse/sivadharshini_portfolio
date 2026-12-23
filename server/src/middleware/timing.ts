import type { NextFunction, Request, Response } from 'express';

export function responseTiming(_req: Request, res: Response, next: NextFunction): void {
  const start = process.hrtime.bigint();
  const originalSend = res.send.bind(res);

  res.send = ((body?: unknown) => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1_000_000;
    const rounded = durationMs.toFixed(2);
    if (!res.headersSent) {
      res.setHeader('X-Response-Time-Ms', rounded);
      res.setHeader('Server-Timing', `api;dur=${rounded}`);
    }
    return originalSend(body);
  }) as Response['send'];

  next();
}
