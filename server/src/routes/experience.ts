import { Router } from 'express';
import { readJsonData } from '../services/dataStore';

export const experienceRouter = Router();

experienceRouter.get('/', async (_req, res, next) => {
  try {
    const experience = await readJsonData<unknown[]>('experience.json');
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(200).json({
      status: 200,
      endpoint: '/api/experience',
      source: 'live-api',
      count: experience.length,
      data: experience,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
