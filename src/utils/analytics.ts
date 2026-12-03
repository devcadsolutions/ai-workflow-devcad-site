import { isAllowlistedEvent, type AnalyticsEventName } from './workflowLogic';

export function trackWorkflowEvent(event: AnalyticsEventName, category?: string): void {
  if (import.meta.env.VITE_STATIC_SITE === 'true' || !isAllowlistedEvent(event)) return;

  const payload = JSON.stringify({
    event,
    category: category ? category.slice(0, 64) : undefined,
  });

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
