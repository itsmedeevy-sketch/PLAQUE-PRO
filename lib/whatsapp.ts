import { SITE } from "./config";
import { getDict, type Lang } from "./i18n";

/** Construit un lien WhatsApp avec message prérempli (sans donnée personnelle). */
export function whatsappUrl(message: string): string {
  const base = SITE.whatsappNumber ? `https://wa.me/${SITE.whatsappNumber}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Messages préremplis dans la langue du visiteur. */
export const waMessages = (lang: Lang) => getDict(lang).whatsapp;
