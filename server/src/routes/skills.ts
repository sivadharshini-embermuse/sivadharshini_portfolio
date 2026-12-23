import { Router } from 'express';
import { readJsonData } from '../services/dataStore';

interface SkillRecord {
  slug: string;
  name: string;
  category: string;
  method: string;
  endpoint: string;
  summary: string;
  tools: string[];
  usedIn: Array<{ projectId: string; projectName: string; context: string }>;
  highlights: string[];
}

export const skillsRouter = Router();

skillsRouter.get('/', async (_req, res, next) => {
  try {
    const skills = await readJsonData<SkillRecord[]>('skills.json');
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(200).json({
      status: 200,
      endpoint: '/api/skills',
      source: 'live-api',
      count: skills.length,
      data: skills,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

skillsRouter.get('/:name', async (req, res, next) => {
  try {
    const raw = req.params.name.toLowerCase().trim();
    const skills = await readJsonData<SkillRecord[]>('skills.json');
    const found = skills.find(
      (skill) => skill.slug.toLowerCase() === raw || skill.name.toLowerCase() === raw
    );

    if (!found) {
      res.status(404).json({
        status: 404,
        ok: false,
        endpoint: `/api/skills/${raw}`,
        error: `Skill endpoint "${raw}" not found.`,
        available: skills.map((s) => s.slug),
      });
      return;
    }

    res.setHeader('Cache-Control', 'public, max-age=60');
    res.status(200).json({
      status: 200,
      endpoint: `/api/skills/${found.slug}`,
      source: 'live-api',
      data: {
        ...found,
        meta: {
          version: '1.0',
          servedFrom: 'live-api',
        },
      },
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});
