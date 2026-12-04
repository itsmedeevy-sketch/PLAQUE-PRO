import { TRUTH } from "./config.ts";
import { getDict, type Lang } from "./i18n.ts";

export interface FaqItem {
  q: string;
  a: string;
}

/** FAQ dans la langue demandée ; les réponses tarifs/délais changent seulement quand TRUTH les confirme. */
export function getFaq(lang: Lang = "fr"): FaqItem[] {
  return getDict(lang).faq.items.map((it, i) => {
    const confirmed = (i === 3 && TRUTH.pricingConfirmed) || (i === 4 && TRUTH.leadTimesConfirmed);
    return { q: it.q, a: confirmed && it.aConfirmed ? it.aConfirmed : it.a };
  });
}
