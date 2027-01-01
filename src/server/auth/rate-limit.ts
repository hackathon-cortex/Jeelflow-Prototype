interface RateLimitBucket {
  timestamps: number[];
}

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;

const globalRateStore = globalThis as unknown as {
  __jfLoginRateMap?: Map<string, RateLimitBucket>;
};

const loginBuckets =
  globalRateStore.__jfLoginRateMap ?? new Map<string, RateLimitBucket>();

if (!globalRateStore.__jfLoginRateMap) {
  globalRateStore.__jfLoginRateMap = loginBuckets;
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

export function checkLoginRateLimit(
  ip: string,
  email: string
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const key = `${ip}|${email.trim().toLowerCase()}`;
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  const bucket = loginBuckets.get(key) ?? { timestamps: [] };
  const recent = bucket.timestamps.filter((ts) => ts > windowStart);

  if (recent.length >= MAX_ATTEMPTS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + WINDOW_MS - now) / 1000)
    );
    loginBuckets.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  loginBuckets.set(key, { timestamps: recent });
  return { allowed: true };
}
