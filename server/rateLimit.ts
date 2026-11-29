/**
 * Rate limiting for the AI routes.
 *
 * - Per-IP limit: AI_RATE_LIMIT_PER_MINUTE requests per 60s window (default 20).
 * - Global daily cap: AI_DAILY_GLOBAL_LIMIT requests per UTC day across all clients
 *   (default 500; set to 0 to disable). This bounds total Gemini spend even if callers
 *   rotate IPs.
 *
 * When UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN are set, counters live in
 * Upstash Redis and are shared by every serverless instance. Otherwise counters are
 * kept in process memory, which only works for a single long-running server
 * (`npm run dev` / `npm start`). On Vercel, in-memory counters are per instance.
 */

const WINDOW_MS = 60_000;
const DAY_MS = 86_400_000;
const UPSTASH_TIMEOUT_MS = 1_500;

export type RateLimitResult =
  | { limited: false }
  | { limited: true; scope: 'ip' | 'global'; retryAfterSeconds: number };

function readPositiveInt(name: string, fallback: number | null): number | null {
  const raw = process.env[name]?.trim();
  if (!raw) return fallback;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : fallback;
}

const DEFAULT_DAILY_GLOBAL_LIMIT = 500;

/** Daily cap: unset or invalid -> default, "0" -> disabled, positive integer -> that value. */
function readDailyGlobalLimit(): number | null {
  if (process.env.AI_DAILY_GLOBAL_LIMIT?.trim() === '0') return null;
  return readPositiveInt('AI_DAILY_GLOBAL_LIMIT', DEFAULT_DAILY_GLOBAL_LIMIT);
}

function getConfig() {
  return {
    perMinute: readPositiveInt('AI_RATE_LIMIT_PER_MINUTE', 20) ?? 20,
    dailyGlobal: readDailyGlobalLimit(),
    upstashUrl: process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, '') || null,
    upstashToken: process.env.UPSTASH_REDIS_REST_TOKEN?.trim() || null,
  };
}

// ---------- In-memory fixed-window counters ----------

const memoryCounters = new Map<string, { count: number; expiresAt: number }>();

function memoryIncrement(key: string, ttlMs: number): number {
  const now = Date.now();
  if (memoryCounters.size > 1000) {
    for (const [k, v] of memoryCounters) {
      if (v.expiresAt <= now) memoryCounters.delete(k);
    }
  }
  const existing = memoryCounters.get(key);
  if (!existing || existing.expiresAt <= now) {
    memoryCounters.set(key, { count: 1, expiresAt: now + ttlMs });
    return 1;
  }
  existing.count += 1;
  return existing.count;
}

// ---------- Upstash Redis (REST) fixed-window counters ----------

async function upstashIncrement(
  url: string,
  token: string,
  key: string,
  ttlMs: number
): Promise<number> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), UPSTASH_TIMEOUT_MS);
  try {
    // SET NX creates the counter with an expiry only if it does not exist yet,
    // then INCR bumps it. Both run in one pipeline round trip.
    const res = await fetch(`${url}/pipeline`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([
        ['SET', key, '0', 'PX', String(ttlMs), 'NX'],
        ['INCR', key],
      ]),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Upstash responded with HTTP ${res.status}`);
    }
    const body = (await res.json()) as { result?: unknown; error?: string }[];
    const incr = Array.isArray(body) ? body[1] : undefined;
    if (!incr || incr.error || typeof incr.result !== 'number') {
      throw new Error('Unexpected Upstash pipeline response');
    }
    return incr.result;
  } finally {
    clearTimeout(timeoutId);
  }
}

let warnedUpstashFailure = false;

async function increment(key: string, ttlMs: number): Promise<number> {
  const { upstashUrl, upstashToken } = getConfig();
  if (upstashUrl && upstashToken) {
    try {
      return await upstashIncrement(upstashUrl, upstashToken, key, ttlMs);
    } catch (err) {
      // Fail over to memory so an Upstash outage does not take the AI features down.
      if (!warnedUpstashFailure) {
        warnedUpstashFailure = true;
        console.warn(
          'Rate limiter: Upstash unavailable, falling back to in-memory counters.',
          err instanceof Error ? err.message : err
        );
      }
    }
  }
  return memoryIncrement(key, ttlMs);
}

export async function checkAiRateLimit(clientIp: string): Promise<RateLimitResult> {
  const { perMinute, dailyGlobal } = getConfig();
  const now = Date.now();

  const minuteBucket = Math.floor(now / WINDOW_MS);
  const ipCount = await increment(`ai-rl:ip:${clientIp}:${minuteBucket}`, WINDOW_MS);
  if (ipCount > perMinute) {
    const retryAfterSeconds = Math.max(1, Math.ceil(((minuteBucket + 1) * WINDOW_MS - now) / 1000));
    return { limited: true, scope: 'ip', retryAfterSeconds };
  }

  if (dailyGlobal !== null) {
    const dayBucket = Math.floor(now / DAY_MS);
    const globalCount = await increment(`ai-rl:global:${dayBucket}`, DAY_MS);
    if (globalCount > dailyGlobal) {
      const retryAfterSeconds = Math.max(1, Math.ceil(((dayBucket + 1) * DAY_MS - now) / 1000));
      return { limited: true, scope: 'global', retryAfterSeconds };
    }
  }

  return { limited: false };
}
