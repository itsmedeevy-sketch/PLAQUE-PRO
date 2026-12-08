import { PRICING } from "./config.ts";
import { getDict, type Lang } from "./i18n.ts";

/**
 * Configurateur : choix du support et calcul du prix.
 * Aucune valeur de prix n'est écrite ici : tout vient de PRICING (lib/config.ts).
 */
export type SupportChoice = "none" | "standard" | "custom";
export const SUPPORT_CHOICES: SupportChoice[] = ["none", "standard", "custom"];

export interface Selection {
  support: SupportChoice;
  /** nom de marque (support personnalisé uniquement) */
  brand: string;
}

/** Marques proposées en un clic. La saisie libre reste possible. */
export const BRANDS = ["SEAT", "DACIA", "BMW", "Mercedes-Benz", "Volkswagen", "Renault", "Peugeot", "Audi"] as const;
export const BRAND_MAX = 24;

/** Nettoie un nom de marque saisi : lettres (latines ou arabes), chiffres, espace, tiret, point, apostrophe, &. */
export function sanitizeBrand(raw: string): string {
  return raw
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\s.\-'’&]/gu, "")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, BRAND_MAX);
}

/** Une marque est valide si elle contient au moins 2 caractères utiles et ne ressemble pas à une immatriculation. */
export function isBrandValid(raw: string): boolean {
  const b = sanitizeBrand(raw).trim();
  if (b.length < 2 || !/\p{L}/u.test(b)) return false;
  return !/\d{3,}/.test(b);
}

export interface Quote {
  plate: number;
  /** supplément du support ; null = pas de support, ou tarif du support personnalisé non défini */
  supportExtra: number | null;
  /** total ; null tant que le tarif du support personnalisé n'est pas défini */
  total: number | null;
  /** true si le tarif du support personnalisé reste à confirmer */
  pending: boolean;
}

export function computeQuote(sel: Pick<Selection, "support">): Quote {
  const plate = PRICING.plate;
  if (sel.support === "none") return { plate, supportExtra: null, total: plate, pending: false };
  if (sel.support === "standard") return { plate, supportExtra: PRICING.standardSupportExtra, total: plate + PRICING.standardSupportExtra, pending: false };
  const extra = PRICING.customSupportExtra;
  return extra === null ? { plate, supportExtra: null, total: null, pending: true } : { plate, supportExtra: extra, total: plate + extra, pending: false };
}

const money = (n: number, cur: string) => `${n} ${cur}`;

/** Message WhatsApp prérempli, avec les choix et le prix exact. Aucune donnée personnelle. */
export function buildConfigMessage(lang: Lang, sel: Selection): string {
  const t = getDict(lang);
  const w = t.whatsapp.config;
  const cur = t.offer.currency;
  const q = computeQuote(sel);
  const lines: string[] = [w.intro, ""];
  lines.push(`${w.optionLabel} : ${t.config.options[sel.support].name}`);
  lines.push(`${w.plateLabel} : ${money(q.plate, cur)}`);
  if (sel.support === "standard") lines.push(`${w.standardLabel} : +${money(q.supportExtra!, cur)}`);
  if (sel.support === "custom") {
    const brand = sanitizeBrand(sel.brand).trim();
    lines.push(`${w.customLabel} : « ${brand} »`);
    lines.push(q.pending ? `${w.customPending}` : `${w.customLabel} : +${money(q.supportExtra!, cur)}`);
  }
  lines.push(q.total === null ? `${w.totalLabel} : ${money(q.plate, cur)} + ${w.pendingTotal}` : `${w.totalLabel} : ${money(q.total, cur)}`);
  lines.push("", w.deliveryLine, w.outro);
  return lines.join("\n");
}
