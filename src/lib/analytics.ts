// IDs are public by nature: they end up in the page. Leave one empty to switch that tool off.
export const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();
export const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
export const analyticsConfigured = Boolean(gaId || clarityId);

export const consentKey = "analytics-consent";
export const openConsentEvent = "open-analytics-consent";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

/** Records an event in both tools. Does nothing if the visitor has not agreed to analytics. */
export function track(event: string) {
  window.gtag?.("event", event);
  window.clarity?.("event", event);
}
