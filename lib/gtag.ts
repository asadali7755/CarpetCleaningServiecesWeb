declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// GA4 events. They do nothing until a GA4 measurement ID is set in
// components/constants.ts (GA_ID); the click emails work without it.
export function trackEvent(action: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && window.gtag) window.gtag('event', action, params);
}
export const trackContactClick = (method: 'whatsapp' | 'phone', location: string) =>
  trackEvent('contact', { method, link_location: location });
export const trackLead = (source: string, service?: string) =>
  trackEvent('generate_lead', { event_label: source, service: service || 'general' });
export const trackEnquiryFailed = (source: string) => trackEvent('enquiry_failed', { event_label: source });
