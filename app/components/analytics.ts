/* GA4 event helper. Measurement ID G-CYPLVVSN8B is configured in
   app/layout.tsx. Events (clean GA4 names, suitable as key events):
   cv_download, contact_submit, project_click {project_slug},
   language_switch {language}, theme_switch {theme},
   outbound_click {destination}. No PII is sent. */

type GtagParams = Record<string, string>;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      params?: GtagParams
    ) => void;
  }
}

export function trackEvent(eventName: string, params?: GtagParams) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", eventName, params);
  } catch {
    /* analytics must never break the page */
  }
}
