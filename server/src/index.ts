import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { apiRateLimiter } from './middleware/rateLimit';
import { responseTiming } from './middleware/timing';
import { contactRouter } from './routes/contact';
import { experienceRouter } from './routes/experience';
import { healthRouter } from './routes/health';
import { profileRouter } from './routes/profile';
import { projectsRouter } from './routes/projects';
import { skillsRouter } from './routes/skills';

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.clientOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    exposedHeaders: ['X-Response-Time-Ms', 'Server-Timing'],
  })
);

app.use(responseTiming);
app.use(express.json({ limit: '16kb' }));
app.use('/api', apiRateLimiter);

app.use('/api/health', healthRouter);
app.use('/api/profile', profileRouter);
app.use('/api/skills', skillsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/experience', experienceRouter);
app.use('/api/contact', contactRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(
    `[follow-the-request-api] listening on http://localhost:${env.port} (${env.nodeEnv})`
  );
  console.log(`[cors] allowed origins: ${env.clientOrigins.join(', ')}`);
});
