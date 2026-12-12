/**
 * Upstash Redis REST Client
 * =========================
 * Ultra-lightweight, zero-dependency distributed cache client utilizing Upstash REST API.
 * Uses persistent multi-day TTL (7 days by default) and supports tag/key invalidation
 * triggered on administrative content mutations.
 */

const DEFAULT_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days (604,800s)

interface UpstashCommandResponse<T = unknown> {
  result?: T;
  error?: string;
}

function getUpstashCredentials(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    return null;
  }

  return { url, token };
}

/**
 * Execute a raw Redis command over Upstash REST API.
 */
async function executeUpstashCommand<T = unknown>(
  command: Array<string | number>
): Promise<T | null> {
  const creds = getUpstashCredentials();
  if (!creds) return null;

  try {
    const res = await fetch(creds.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${creds.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(command),
      // Prevent Next.js from caching the Redis network request itself
      cache: 'no-store',
    });

    if (!res.ok) {
      console.warn(`[Upstash] HTTP ${res.status} on command:`, command[0]);
      return null;
    }

    const data: UpstashCommandResponse<T> = await res.json();
    if (data.error) {
      console.warn('[Upstash] Command error:', data.error);
      return null;
    }

    return (data.result as T) ?? null;
  } catch (err) {
    console.warn('[Upstash] Network connectivity notice:', err instanceof Error ? err.message : err);
    return null;
  }
}

/**
 * Get a parsed value from Upstash Redis.
 */
export async function upstashGet<T>(key: string): Promise<T | null> {
  const result = await executeUpstashCommand<string | null>(['GET', key]);
  if (!result) return null;

  try {
    return JSON.parse(result) as T;
  } catch {
    return result as unknown as T;
  }
}

/**
 * Set a key-value pair in Upstash Redis with expiration (defaults to 7 days).
 */
export async function upstashSet(
  key: string,
  value: unknown,
  ttlSeconds: number = DEFAULT_TTL_SECONDS
): Promise<boolean> {
  const serialized = typeof value === 'string' ? value : JSON.stringify(value);
  const result = await executeUpstashCommand<string>([
    'SET',
    key,
    serialized,
    'EX',
    ttlSeconds,
  ]);

  return result === 'OK';
}

/**
 * Delete one or more keys from Upstash Redis.
 */
export async function upstashDel(keys: string | string[]): Promise<boolean> {
  const keyList = Array.isArray(keys) ? keys : [keys];
  if (keyList.length === 0) return true;

  const result = await executeUpstashCommand<number>(['DEL', ...keyList]);
  return typeof result === 'number' && result > 0;
}

/**
 * Helper to cache an async fetcher with Upstash Redis for multiple days.
 * If Redis is unconfigured or fails, gracefully falls back to executing the fetcher.
 */
export async function cachedWithUpstash<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlSeconds: number = DEFAULT_TTL_SECONDS
): Promise<T> {
  // 1. Try to read from Upstash cache
  const cached = await upstashGet<T>(key);
  if (cached !== null && cached !== undefined) {
    return cached;
  }

  // 2. Fetch fresh data
  const data = await fetcher();

  // 3. Cache asynchronously in Upstash (non-blocking)
  if (data !== null && data !== undefined) {
    upstashSet(key, data, ttlSeconds).catch((err) => {
      console.warn(`[Upstash] Failed to write cache for key ${key}:`, err);
    });
  }

  return data;
}
