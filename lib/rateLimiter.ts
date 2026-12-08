"use client";

export class AbortError extends Error {
  constructor(message: string = 'Operation aborted') {
    super(message);
    this.name = 'AbortError';
  }
}

export function isAbortError(error: unknown): boolean {
  if (error instanceof AbortError) return true;
  if (error instanceof DOMException && error.name === 'AbortError') return true;
  if (error instanceof Error && error.name === 'AbortError') return true;
  return false;
}

export function isRateLimitError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const err = error as { status?: unknown; statusCode?: unknown; message?: unknown };
  if (err.status === 429 || err.statusCode === 429) return true;
  if (typeof err.message === 'string') {
    const msg = err.message.toLowerCase();
    return (
      msg.includes('429') ||
      msg.includes('resource_exhausted') ||
      msg.includes('rate limit') ||
      msg.includes('too many requests')
    );
  }
  return false;
}

export function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) {
    return signal?.aborted ? Promise.reject(new AbortError()) : Promise.resolve();
  }
  if (signal?.aborted) {
    return Promise.reject(new AbortError());
  }

  return new Promise((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject(new AbortError());
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

const MAX_RETRY_DELAY_MS = 30_000;

/**
 * Extract a server-suggested retry delay (in milliseconds) from a 429 error message, if present.
 */
function extractRetryDelayMs(error: unknown): number | null {
  if (!error || typeof error !== 'object') return null;
  const msg = (error as { message?: unknown }).message;
  if (typeof msg !== 'string') return null;

  const retryInMatch = msg.match(/retry\s+in\s+(\d+(?:\.\d+)?)\s*s(?:econds?)?/i);
  if (retryInMatch) {
    const seconds = Number.parseFloat(retryInMatch[1]);
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(Math.ceil(seconds * 1000), MAX_RETRY_DELAY_MS);
    }
  }

  const retryDelayMatch = msg.match(/retryDelay["']?\s*:\s*["']?(\d+(?:\.\d+)?)s["']?/i);
  if (retryDelayMatch) {
    const seconds = Number.parseFloat(retryDelayMatch[1]);
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(Math.ceil(seconds * 1000), MAX_RETRY_DELAY_MS);
    }
  }

  return null;
}

/**
 * Rate limiter with a serialized slot-acquisition mutex so concurrent callers
 * are strictly spaced by minInterval and share 429 exponential backoff cooldowns.
 */
export class RateLimiter {
  private lastRequestTime: number = 0;
  private cooldownUntil: number = 0;
  private mutex: Promise<void> = Promise.resolve();
  private minInterval: number;
  private maxRetries: number;
  private retryBackoff: number;
  private baseRetryDelay: number;

  constructor(
    minInterval: number = 1000,
    maxRetries: number = 3,
    retryBackoff: number = 2,
    baseRetryDelay: number = 2500
  ) {
    this.minInterval = minInterval;
    this.maxRetries = maxRetries;
    this.retryBackoff = retryBackoff;
    this.baseRetryDelay = Math.max(0, baseRetryDelay);
  }

  private acquireSlot(signal?: AbortSignal): Promise<void> {
    const ticket = this.mutex.then(async () => {
      if (signal?.aborted) {
        throw new AbortError();
      }
      const now = Date.now();
      const nextAllowed = Math.max(this.lastRequestTime + this.minInterval, this.cooldownUntil);
      if (nextAllowed > now) {
        await sleep(nextAllowed - now, signal);
      }
      if (signal?.aborted) {
        throw new AbortError();
      }
      this.lastRequestTime = Date.now();
    });

    // Keep mutex chain healthy even if an individual caller aborts
    this.mutex = ticket.catch(() => {});
    return ticket;
  }

  /**
   * Execute a function with serialized rate limiting and automatic exponential backoff on 429 errors.
   */
  async execute<T>(fn: () => Promise<T>, signal?: AbortSignal): Promise<T> {
    let retryCount = 0;
    let lastError: unknown;

    while (retryCount <= this.maxRetries) {
      await this.acquireSlot(signal);

      try {
        return await fn();
      } catch (error: unknown) {
        lastError = error;

        if (signal?.aborted || isAbortError(error)) {
          throw error;
        }

        if (!isRateLimitError(error) || retryCount >= this.maxRetries) {
          throw error;
        }

        const expBackoff = Math.min(
          this.baseRetryDelay * Math.pow(this.retryBackoff, retryCount),
          MAX_RETRY_DELAY_MS
        );
        const hintedDelay = extractRetryDelayMs(error);
        const backoffTime =
          hintedDelay !== null
            ? Math.min(Math.max(expBackoff, hintedDelay), MAX_RETRY_DELAY_MS)
            : expBackoff;

        this.cooldownUntil = Math.max(this.cooldownUntil, Date.now() + backoffTime);
        retryCount++;
        await sleep(backoffTime, signal);
      }
    }

    throw lastError;
  }

  setMinInterval(interval: number): void {
    this.minInterval = interval;
  }
}
