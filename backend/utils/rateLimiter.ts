interface RateBucket {
  count: number;
  resetAt: number;
}

export interface RateLimiter {
  isLimited: (key: string) => boolean;
}

/**
 * Limiteur de débit léger en mémoire par IP (aucun cookie).
 */
export function createRateLimiter(maxRequests: number, windowMs: number): RateLimiter {
  const buckets = new Map<string, RateBucket>();

  return {
    isLimited(key: string): boolean {
      const now = Date.now();
      const bucket = buckets.get(key);

      if (!bucket || now > bucket.resetAt) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return false;
      }

      bucket.count += 1;
      return bucket.count > maxRequests;
    },
  };
}
