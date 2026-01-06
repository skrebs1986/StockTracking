type QueuedRequest<T> = {
  fn: () => Promise<T>;
  resolve: (value: T) => void;
  reject: (error: Error) => void;
};

class RateLimiter {
  private queue: QueuedRequest<unknown>[] = [];
  private processing = false;
  private callsInWindow = 0;
  private windowStart = Date.now();
  private readonly maxCalls: number;
  private readonly windowMs: number;

  constructor(maxCalls = 55, windowMs = 60000) {
    // Leave buffer (55 of 60 allowed calls)
    this.maxCalls = maxCalls;
    this.windowMs = windowMs;
  }

  async enqueue<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push({
        fn,
        resolve: resolve as (value: unknown) => void,
        reject,
      });
      this.processQueue();
    });
  }

  private async processQueue(): Promise<void> {
    if (this.processing) return;
    this.processing = true;

    while (this.queue.length > 0) {
      const now = Date.now();

      // Reset window if expired
      if (now - this.windowStart >= this.windowMs) {
        this.callsInWindow = 0;
        this.windowStart = now;
      }

      // Wait if at rate limit
      if (this.callsInWindow >= this.maxCalls) {
        const waitTime = this.windowMs - (now - this.windowStart);
        await new Promise((r) => setTimeout(r, waitTime));
        continue;
      }

      const request = this.queue.shift();
      if (request) {
        this.callsInWindow++;
        try {
          const result = await request.fn();
          request.resolve(result);
        } catch (error) {
          request.reject(error instanceof Error ? error : new Error(String(error)));
        }
      }
    }

    this.processing = false;
  }

  getStatus(): { callsInWindow: number; maxCalls: number; windowMs: number } {
    return {
      callsInWindow: this.callsInWindow,
      maxCalls: this.maxCalls,
      windowMs: this.windowMs,
    };
  }
}

export const rateLimiter = new RateLimiter();
