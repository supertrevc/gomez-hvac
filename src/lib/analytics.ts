/**
 * Lightweight GA4 event helpers. No-ops if window or gtag isn't present
 * so SSR and missing-measurement-ID environments don't blow up.
 */

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      action: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";

export type AnalyticsEvent =
  | "cta_click_phone"
  | "cta_click_quote"
  | "form_submit_contact"
  | "service_card_click"
  | "language_toggle";

export function track(event: AnalyticsEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}
