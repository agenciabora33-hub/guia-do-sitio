export interface OutboundClickEvent {
  pagePath: string;
  itemId: string;
  itemType: 'product' | 'category';
  category: string;
  position: string;
  destination: string;
  timestamp: string;
}

declare global {
  interface Window {
    __gdsOutboundClicks?: OutboundClickEvent[];
  }
}

export function trackOutboundAffiliateClick(payload: Omit<OutboundClickEvent, 'timestamp'>): void {
  if (typeof window === 'undefined') return;

  const eventData: OutboundClickEvent = {
    ...payload,
    timestamp: new Date().toISOString(),
  };

  try {
    if (!Array.isArray(window.__gdsOutboundClicks)) {
      window.__gdsOutboundClicks = [];
    }
    window.__gdsOutboundClicks.push(eventData);

    window.dispatchEvent(
      new CustomEvent<OutboundClickEvent>('gds:affiliate-click', { detail: eventData })
    );

    const endpoint = import.meta.env.VITE_TRACKING_ENDPOINT as string | undefined;
    if (endpoint && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([JSON.stringify(eventData)], { type: 'application/json' });
      navigator.sendBeacon(endpoint, blob);
    }
  } catch {
    // Non-blocking measurement: never obstruct outbound navigation
  }
}
