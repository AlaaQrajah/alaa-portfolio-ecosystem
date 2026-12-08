import { HttpError } from './verifyAdmin.js';

const rateStore = new Map();

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown';
}

function pruneExpiredEntries(now) {
  if (rateStore.size < 500) return;
  for (const [key, entry] of rateStore.entries()) {
    if (entry.resetAt <= now) {
      rateStore.delete(key);
    }
  }
}

/**
 * Enforces an in-memory per-IP fixed-window rate limit for public endpoints.
 * Throws HttpError(429) when the request threshold is exceeded.
 */
export function checkRateLimit(
  request,
  {
    keyPrefix = 'default',
    maxRequests = 10,
    windowMs = 15 * 60 * 1000,
    message = 'Too many requests. Please try again later.',
  } = {}
) {
  const now = Date.now();
  pruneExpiredEntries(now);

  const clientKey = `${keyPrefix}:${getClientIp(request)}`;
  const existing = rateStore.get(clientKey);

  if (!existing || existing.resetAt <= now) {
    rateStore.set(clientKey, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (existing.count >= maxRequests) {
    throw new HttpError(message, 429);
  }

  existing.count += 1;
}
