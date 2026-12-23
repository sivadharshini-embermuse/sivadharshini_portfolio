import { Router } from 'express';
import { readJsonData } from '../services/dataStore';

export const projectsRouter = Router();

projectsRouter.get('/', async (_req, res, next) => {
  try {
    const projects = await readJsonData<unknown[]>('projects.json');
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(200).json({
      status: 200,
      endpoint: '/api/projects',
      source: 'live-api',
      count: projects.length,
      data: projects,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
