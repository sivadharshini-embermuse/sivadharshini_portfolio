import { Router } from 'express';
import { readJsonData } from '../services/dataStore';

export const profileRouter = Router();

profileRouter.get('/', async (_req, res, next) => {
  try {
    const profile = await readJsonData<Record<string, unknown>>('profile.json');
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(200).json({
      status: 200,
      endpoint: '/api/profile',
      source: 'live-api',
      data: profile,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
