"use client";

export type TrackEvent =
  | "cta_click"
  | "whatsapp_click"
  | "model_select"
  | "view_content"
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

export interface MetaCall { kind: "track" | "trackCustom"; name: string; params: Record<string, string | number | boolean> }

/**
 * Événements Meta correspondant à un événement du site (fonction pure, testée).
 *  - view_content / model_select : ViewContent (offre consultée, avec valeur et devise si fournies)
 *  - whatsapp_click : Lead (intention de commande) + WhatsAppClick. JAMAIS Purchase : un clic n'est pas une vente.
 *  - quote_success : Lead (formulaire professionnel envoyé)
 * Les commandes réellement confirmées sont importées à part (hors ligne), jamais déclenchées par le navigateur.
 */
export function metaCalls(event: TrackEvent, params: Record<string, string | number | boolean> = {}): MetaCall[] {
  const commerce: Record<string, string | number | boolean> = {};
  if (typeof params.offer === "string") commerce.content_name = params.offer;
  if (typeof params.value === "number") { commerce.value = params.value; commerce.currency = typeof params.currency === "string" ? params.currency : "MAD"; }
  if (event === "view_content" || event === "model_select") return [{ kind: "track", name: "ViewContent", params: commerce }];
  if (event === "whatsapp_click") return [{ kind: "track", name: "Lead", params: commerce }, { kind: "trackCustom", name: "WhatsAppClick", params: { cta: String(params.cta ?? "") } }];
  if (event === "quote_success") return [{ kind: "track", name: "Lead", params: {} }];
  return [];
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
  for (const c of metaCalls(event, params)) window.fbq?.(c.kind, c.name, c.params);
}
