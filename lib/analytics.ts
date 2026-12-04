"use client";

export type TrackEvent =
  | "cta_click"
  | "whatsapp_click"
  | "model_select"
  | "quote_submit"
  | "quote_success"
  | "quote_error"
  | "faq_open";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const CONSENT_KEY = "pf_consent_v1";
export type Consent = "granted" | "denied" | null;

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Suit un événement. Aucune donnée personnelle ne doit être passée en paramètre.
 * Sans consentement : aucun envoi vers un tiers (le dataLayer local reste vide).
 */
export function track(event: TrackEvent, params: Record<string, string | number | boolean> = {}) {
  if (typeof window === "undefined" || readConsent() !== "granted") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
  window.gtag?.("event", event, params);
  if (event === "quote_success" || event === "model_select" || event === "whatsapp_click") {
    window.fbq?.("trackCustom", event, params);
  }
}
