import { isAllowlistedEvent, type AnalyticsEventName } from './workflowLogic';
import { IS_STATIC_SITE, PLAUSIBLE_DOMAIN, PLAUSIBLE_SRC } from './env';

type PlausibleFn = ((event: string, options?: { props?: Record<string, string> }) => void) & {
  q?: unknown[][];
};

declare global {
  interface Window {
    plausible?: PlausibleFn;
  }
}

/**
 * Load Plausible (cookie-free, no consent banner needed) when
 * VITE_PLAUSIBLE_DOMAIN is set. Page views, including in-app section changes
 * via history.pushState, are tracked automatically by the script.
 */
export function initAnalytics(): void {
  if (!PLAUSIBLE_DOMAIN || typeof document === 'undefined') return;
  if (document.querySelector('script[data-domain]')) return;

  // Queue events fired before the script finishes loading.
  window.plausible =
    window.plausible ||
    (Object.assign((...args: unknown[]) => {
      (window.plausible!.q = window.plausible!.q || []).push(args);
    }, {}) as PlausibleFn);

  const script = document.createElement('script');
  script.defer = true;
  script.src = PLAUSIBLE_SRC;
  script.dataset.domain = PLAUSIBLE_DOMAIN;
  document.head.appendChild(script);
}

export function trackWorkflowEvent(event: AnalyticsEventName, category?: string): void {
  if (!isAllowlistedEvent(event)) return;
  const trimmedCategory = category ? category.slice(0, 64) : undefined;

  if (PLAUSIBLE_DOMAIN && typeof window !== 'undefined' && window.plausible) {
    window.plausible(event, trimmedCategory ? { props: { category: trimmedCategory } } : undefined);
  }

  // The static build has no /api/events endpoint.
  if (IS_STATIC_SITE) return;

  const payload = JSON.stringify({ event, category: trimmedCategory });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/events', blob);
      return;
    }

    fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking analytics
  }
}
