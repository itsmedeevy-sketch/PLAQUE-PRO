/**
 * Source du trafic : conservée pendant la session et ajoutée en dernière ligne du message WhatsApp
 * (« Réf : ig-bio »), pour savoir quelle publication ou annonce a amené la conversation.
 * Aucune donnée personnelle : uniquement des mots-clés UTM nettoyés (a-z, 0-9, tiret, souligné).
 */
export const REF_KEY = "pf_ref";
const REF_MAX = 40;

export function sanitizeRef(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 24);
}

/** « utm_source=instagram&utm_medium=bio » -> « instagram-bio » ; chaîne vide si rien d'exploitable. */
export function refFromSearch(search: string): string {
  const p = new URLSearchParams(search);
  const parts = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map((k) => sanitizeRef(p.get(k) ?? "")).filter(Boolean);
  return parts.join("-").slice(0, REF_MAX);
}

/** Ajoute « Réf : … » à la fin du texte d'un lien wa.me. Sans réf, le lien est renvoyé tel quel. */
export function withRef(href: string, ref: string, label: string): string {
  const clean = ref.replace(/[^a-z0-9_-]/g, "").slice(0, REF_MAX);
  if (!clean || !href.startsWith("https://wa.me")) return href;
  const [base, query = ""] = href.split("?");
  const p = new URLSearchParams(query);
  const text = p.get("text") ?? "";
  if (text.includes(`${label} : ${clean}`)) return href;
  return `${base}?text=${encodeURIComponent(`${text}\n\n${label} : ${clean}`)}`;
}
