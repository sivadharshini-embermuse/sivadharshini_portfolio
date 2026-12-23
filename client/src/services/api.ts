import type { ApiEnvelope, ApiResult, ContactResponse } from '../types/portfolio';

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');
const CACHE_PREFIX = 'portfolio_cache_v1:';
const REQUEST_TIMEOUT_MS = 4500;

export function buildApiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

function readCache<T>(path: string): ApiEnvelope<T> | null {
  try {
    const raw = localStorage.getItem(`${CACHE_PREFIX}${path}`);
    if (!raw) return null;
    return JSON.parse(raw) as ApiEnvelope<T>;
  } catch {
    return null;
  }
}

function writeCache<T>(path: string, envelope: ApiEnvelope<T>): void {
  try {
    localStorage.setItem(`${CACHE_PREFIX}${path}`, JSON.stringify(envelope));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export async function fetchWithCache<T>(
  path: string,
  fallbackData: T,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<ApiResult<T>> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const start = performance.now();

  try {
    const res = await fetch(buildApiUrl(path), {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    const elapsed = Math.max(1, Math.round(performance.now() - start));
    const serverHeader = res.headers.get('X-Response-Time-Ms');
    const serverTimeMs = serverHeader ? Number.parseFloat(serverHeader) : null;

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const envelope = (await res.json()) as ApiEnvelope<T>;
    writeCache(path, envelope);

    return {
      data: envelope.data,
      raw: envelope,
      status: res.status,
      latencyMs: elapsed,
      serverTimeMs: Number.isFinite(serverTimeMs) ? serverTimeMs : null,
      source: 'live',
      endpoint: path,
    };
  } catch {
    const elapsed = Math.max(1, Math.round(performance.now() - start));
    const cached = readCache<T>(path);

    if (cached) {
      return {
        data: cached.data,
        raw: { ...cached, source: 'local-cache' },
        status: 200,
        latencyMs: elapsed,
        serverTimeMs: null,
        source: 'cache',
        endpoint: path,
      };
    }

    const fallbackEnvelope: ApiEnvelope<T> = {
      status: 200,
      endpoint: path,
      source: 'offline-snapshot',
      data: fallbackData,
      timestamp: new Date().toISOString(),
    };

    return {
      data: fallbackData,
      raw: fallbackEnvelope,
      status: 503,
      latencyMs: elapsed,
      serverTimeMs: null,
      source: 'fallback',
      endpoint: path,
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export async function submitContactForm(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}): Promise<{ response: ContactResponse; status: number; latencyMs: number }> {
  const start = performance.now();
  try {
    const res = await fetch(buildApiUrl('/api/contact'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const elapsed = Math.max(1, Math.round(performance.now() - start));
    const body = (await res.json()) as ContactResponse;
    return { response: body, status: res.status, latencyMs: elapsed };
  } catch {
    const elapsed = Math.max(1, Math.round(performance.now() - start));
    return {
      response: {
        status: 503,
        ok: false,
        error:
          'Unable to reach the server right now. Start the Node.js API or email directly using the link below.',
      },
      status: 503,
      latencyMs: elapsed,
    };
  }
}
