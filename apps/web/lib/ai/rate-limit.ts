// Sliding-window rate limiter kept in server memory.
//
// Each server instance keeps its own counters, so on serverless hosting the real
// limit is "per warm instance". That is enough to stop accidental loops and casual
// abuse; for a hard, shared limit, back this with a store such as Upstash Redis.

const buckets = new Map<string, number[]>();
const MAX_TRACKED_KEYS = 5000;

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/** Records one request for `key` and reports whether it fits within `limit` per `windowMs`. */
export function checkRateLimit(key: string, limit: number, windowMs: number, now = Date.now()): RateLimitResult {
  const windowStart = now - windowMs;
  const hits = (buckets.get(key) ?? []).filter((time) => time > windowStart);

  if (hits.length >= limit) {
    buckets.set(key, hits);
    const oldest = hits[0] ?? now;
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)) };
  }

  hits.push(now);
  buckets.set(key, hits);

  if (buckets.size > MAX_TRACKED_KEYS) {
    for (const [bucketKey, times] of buckets) {
      if (times.every((time) => time <= windowStart)) buckets.delete(bucketKey);
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
