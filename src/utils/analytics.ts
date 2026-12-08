interface GoatCounterOptions {
  path: string;
  title?: string;
  event?: boolean;
  referrer?: string;
}

declare global {
  interface Window {
    goatcounter?: {
      count?: (opts: GoatCounterOptions) => void;
    };
  }
}

export function trackEvent(eventName: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const safePath = eventName.replace(/^\/+/, '').trim();
  if (!safePath) return;

  try {
    window.goatcounter?.count?.({
      path: safePath,
      title: title?.trim() || safePath,
      event: true,
    });
  } catch {
    // Ignore tracking errors when analytics is blocked by privacy extensions.
  }
}
