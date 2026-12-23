import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env';

const DATA_DIR = path.resolve(__dirname, '../../data');
const cache = new Map<string, unknown>();

export async function readJsonData<T>(filename: string): Promise<T> {
  if (env.isProd && cache.has(filename)) {
    return cache.get(filename) as T;
  }

  const filePath = path.join(DATA_DIR, filename);
  const raw = await fs.readFile(filePath, 'utf-8');
  const parsed = JSON.parse(raw) as T;

  if (env.isProd) {
    cache.set(filename, parsed);
  }
  return parsed;
}
