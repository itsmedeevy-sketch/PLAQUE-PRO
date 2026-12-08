import { PRICING } from "./config.ts";
import { getDict, type Lang } from "./i18n.ts";

/**
 * Configurateur : trois offres, toutes par paire complète.
 *  - plates   : paire de plaques (avant + arrière)           283 DH
 *  - supports : paire de supports de plaque allemande         87 DH
 *  - both     : paire de plaques + paire de supports         370 DH
 * Aucune valeur de prix n'est écrite ici : tout vient de PRICING (lib/config.ts).
 */
export type OfferChoice = "plates" | "supports" | "both";
export const OFFER_CHOICES: OfferChoice[] = ["plates", "supports", "both"];

export interface Quote {
  /** prix de la paire de plaques, null si non commandée */
  plates: number | null;
  /** prix de la paire de supports, null si non commandée */
  supports: number | null;
  total: number;
}

export function computeQuote(offer: OfferChoice): Quote {
  const plates = offer === "supports" ? null : PRICING.plates;
  const supports = offer === "plates" ? null : PRICING.supports;
  return { plates, supports, total: (plates ?? 0) + (supports ?? 0) };
}

const money = (n: number, cur: string) => `${n} ${cur}`;

/** Message WhatsApp prérempli, avec le choix et le prix exact. Aucune donnée personnelle. */
export function buildConfigMessage(lang: Lang, offer: OfferChoice): string {
  const t = getDict(lang);
  const w = t.whatsapp.config;
  const cur = t.offer.currency;
  const q = computeQuote(offer);
  const lines: string[] = [w.intro, ""];
  lines.push(`${w.optionLabel} : ${t.config.options[offer].name}`);
  if (q.plates !== null) lines.push(`${w.platesLabel} : ${money(q.plates, cur)}`);
  if (q.supports !== null) lines.push(`${w.supportsLabel} : ${money(q.supports, cur)}`);
  lines.push(`${w.totalLabel} : ${money(q.total, cur)}`);
  lines.push("", w.deliveryLine, w.outro);
  return lines.join("\n");
}
