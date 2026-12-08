import { PRICING } from "./config.ts";
import { getDict, type Lang } from "./i18n.ts";

/**
 * Configurateur : trois offres, toutes par paire complète. Les supports ne se vendent jamais seuls.
 *  - plates  : paire de plaques (avant + arrière)                              283 DH
 *  - support : paire de plaques + paire de supports                            370 DH
 *  - custom  : paire de plaques + paire de supports personnalisés (+35 DH)     405 DH
 * Aucune valeur de prix n'est écrite ici : tout vient de PRICING (lib/config.ts).
 * La personnalisation concerne uniquement le texte des supports, jamais les plaques d'immatriculation.
 */
export type OfferChoice = "plates" | "support" | "custom";
export const OFFER_CHOICES: OfferChoice[] = ["plates", "support", "custom"];

export const TEXT_MAX = 24;

/** Nettoie le texte saisi : lettres (latines ou arabes), chiffres, espace, tiret, point, apostrophe, &. */
export function sanitizeText(raw: string): string {
  return raw
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\s.\-'’&]/gu, "")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, TEXT_MAX);
}

/** Texte valide : au moins 2 caractères utiles dont une lettre, et ne ressemble pas à une immatriculation. */
export function isTextValid(raw: string): boolean {
  const b = sanitizeText(raw).trim();
  if (b.length < 2 || !/\p{L}/u.test(b)) return false;
  return !/\d{3,}/.test(b);
}

export interface Quote {
  /** prix de base : paire de plaques seule (283) ou paire de plaques + paire de supports (370) */
  base: number;
  /** "plates" : plaques seules ; "bundle" : plaques + supports */
  baseKind: "plates" | "bundle";
  /** supplément de personnalisation, null si l'offre n'est pas personnalisée */
  customFee: number | null;
  total: number;
}

export function computeQuote(offer: OfferChoice): Quote {
  if (offer === "plates") return { base: PRICING.plates, baseKind: "plates", customFee: null, total: PRICING.plates };
  const base = PRICING.plates + PRICING.supports;
  if (offer === "support") return { base, baseKind: "bundle", customFee: null, total: base };
  return { base, baseKind: "bundle", customFee: PRICING.customFee, total: base + PRICING.customFee };
}

const money = (n: number, cur: string) => `${n} ${cur}`;

/** Message WhatsApp prérempli : offre, texte choisi (offre personnalisée) et prix exact. */
export function buildConfigMessage(lang: Lang, offer: OfferChoice, text = ""): string {
  const t = getDict(lang);
  const w = t.whatsapp.config;
  const cur = t.offer.currency;
  const q = computeQuote(offer);
  const lines: string[] = [w.intro, "", `${w.optionLabel} : ${t.config.options[offer].name}`];
  if (q.baseKind === "plates") lines.push(`${w.platesLabel} : ${money(q.base, cur)}`);
  else {
    lines.push(`${w.bundleLabel} : ${money(q.base, cur)}`, t.german.name, t.german.mention);
  }
  if (q.customFee !== null) {
    lines.push(`${w.feeLabel} : +${money(q.customFee, cur)}`, `${w.textLabel} : « ${sanitizeText(text).trim()} »`);
  }
  lines.push(`${w.totalLabel} : ${money(q.total, cur)}`, "", w.deliveryLine, w.outro);
  return lines.join("\n");
}
