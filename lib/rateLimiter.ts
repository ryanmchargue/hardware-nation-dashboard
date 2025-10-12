// Rate limiting system for API protection
interface RateLimitEntry {
  count: number;
  resetTime: number;
  blocked: boolean;
}

class RateLimiter {
  private static instance: RateLimiter;
  private requests: Map<string, RateLimitEntry> = new Map();
  private blockedIPs: Set<string> = new Set();

  // Configuration
  private readonly WINDOW_SIZE = 15 * 60 * 1000; // 15 minutes
  private readonly MAX_REQUESTS = 100; // Max requests per window
  private readonly BLOCK_DURATION = 60 * 60 * 1000; // 1 hour block

  private constructor() {}

  static getInstance(): RateLimiter {
    if (!RateLimiter.instance) {
      RateLimiter.instance = new RateLimiter();
    }
    return RateLimiter.instance;
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now();
    
    // Check if IP is permanently blocked
    if (this.blockedIPs.has(identifier)) {
      return false;
    }

    const entry = this.requests.get(identifier);

    if (!entry) {
      // First request
      this.requests.set(identifier, {
        count: 1,
        resetTime: now + this.WINDOW_SIZE,
        blocked: false,
      });
      return true;
    }

    // Check if window has expired
    if (now > entry.resetTime) {
      // Reset window
      this.requests.set(identifier, {
        count: 1,
        resetTime: now + this.WINDOW_SIZE,
        blocked: false,
      });
      return true;
    }

    // Check if already blocked in this window
    if (entry.blocked) {
      return false;
    }

    // Increment count
    entry.count++;

    // Check if limit exceeded
    if (entry.count > this.MAX_REQUESTS) {
      entry.blocked = true;
      // Block for the duration
      setTimeout(() => {
        this.requests.delete(identifier);
      }, this.BLOCK_DURATION);
      return false;
    }

    return true;
  }

  blockIP(identifier: string): void {
    this.blockedIPs.add(identifier);
    // Auto-unblock after 24 hours
    setTimeout(() => {
      this.blockedIPs.delete(identifier);
    }, 24 * 60 * 60 * 1000);
  }

  getStats(identifier: string): RateLimitEntry | null {
    return this.requests.get(identifier) || null;
  }

  clearStats(): void {
    this.requests.clear();
    this.blockedIPs.clear();
  }
}

export const rateLimiter = RateLimiter.getInstance();

// Client-side rate limiting for form submissions
export function checkRateLimit(action: string): boolean {
  const key = `rate_limit_${action}`;
  const now = Date.now();
  const lastAction = localStorage.getItem(key);
  
  if (lastAction) {
    const timeDiff = now - parseInt(lastAction);
    const minInterval = 1000; // 1 second between actions
    
    if (timeDiff < minInterval) {
      return false;
    }
  }
  
  localStorage.setItem(key, now.toString());
  return true;
}
