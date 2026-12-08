/**
 * Configuration centrale PLAQUE PRO.
 * Tout ce qui est « à confirmer avec le partenaire » est piloté ici :
 * tant qu'un drapeau reste à `false`, le site n'affiche AUCUN prix, délai ou promesse.
 */
export const SITE = {
  name: "PLAQUE PRO",
  legalName: "PLAQUE PRO (nom provisoire)",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "fr_MA",
  description:
    "Fabrication de plaques d'immatriculation marocaines : commandez directement auprès de PLAQUE PRO, qui fabrique vos plaques avec soin après vérification de vos informations.",
  /** Numéro WhatsApp officiel, format international sans « + » ni espaces : 212600989109 (lien https://wa.me/212600989109) */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "212600989109").replace(/\D/g, ""),
  /** Affichage du numéro officiel (+212600989109) */
  whatsappDisplay: "+212 6 00 98 91 09",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL ?? "",
  },
  /** Identifiants de tracking : chargés uniquement après consentement. */
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
} as const;

/** Drapeaux de véracité : ne passer à `true` qu'après validation réelle. */
export const TRUTH = {
  /** Les tarifs sont-ils validés ? (sinon : « sur devis ») */
  pricingConfirmed: false,
  /** Les délais sont-ils validés ? */
  leadTimesConfirmed: false,
  /** Chiffres réels et vérifiables (non affichés dans la version actuelle du site). */
  stats: [] as { value: string; label: string }[],
} as const;

/** Ancres de navigation (les libellés viennent de lib/i18n.ts, dans le même ordre). */
export const NAV_HREFS = ["#accueil", "#offre", "#modeles", "#commander", "#faq", "#contact"] as const;
/** Index du lien « Contact » dans la navigation (CTA de l'en-tête). */
export const NAV_CONTACT = NAV_HREFS.length - 1;

/**
 * TARIFS : UNE SEULE SOURCE DE VÉRITÉ. Tout prix affiché (accueil, FAQ, configurateur, résumé,
 * message WhatsApp, données structurées) est calculé à partir de ces valeurs.
 * Le supplément du support personnalisé n'est PAS défini : tant qu'il vaut `null`, aucun prix n'est
 * affiché pour cette option (« tarif confirmé avant fabrication »). Le renseigner ici, après validation.
 */
export const PRICING = {
  currency: "DH",
  /** Plaque seule */
  plate: 283,
  /** Supplément du support standard (plaque + support = 370 DH au total) */
  standardSupportExtra: 87,
  /** Supplément du support personnalisé (nom de la marque) : EN ATTENTE DE VALIDATION */
  customSupportExtra: null as number | null,
} as const;

/**
 * OFFRE PRINCIPALE CONFIRMÉE : la paire de plaques (1 avant + 1 arrière).
 * Casablanca : livraison à l'adresse du client ET installation professionnelle, gratuites, incluses dans le prix.
 * Hors Casablanca : livraison gratuite UNIQUEMENT. Ne JAMAIS mentionner l'installation hors Casablanca (ni disponible, ni indisponible).
 * N'ajouter ici aucun service, délai ou garantie qui n'ait pas été confirmé.
 */
export const OFFER = {
  price: PRICING.plate,
  currency: "DH",
  /** modèles de la grille sur lesquels le prix de la paire est rappelé (la paire = plaque avant + arrière) */
  appliesTo: ["auto"],
} as const;

/**
 * Retrait et livraison : n'afficher QUE ce qui est réellement confirmé.
 * Tant que `confirmed` vaut false (ou que le texte est vide), le site indique seulement que les
 * modalités sont confirmées dans le devis. Renseigner un texte par langue, vérifié avec le partenaire.
 */
export const LOGISTICS = {
  pickup: { confirmed: false, details: { fr: "", ar: "" } },
  delivery: {
    confirmed: true,
    details: {
      fr: `Casablanca : livraison à l'adresse du client et installation professionnelle, gratuites et incluses dans le prix de ${OFFER.price} ${OFFER.currency} la paire. Hors Casablanca : livraison gratuite.`,
      ar: `الدار البيضاء: التوصيل إلى عنوان الزبون والتركيب الاحترافي مجانيان ومشمولان في ثمن ${OFFER.price} درهم للزوج. خارج الدار البيضاء: التوصيل مجاني.`,
    },
    zones: { fr: [] as string[], ar: [] as string[] },
  },
} as const;
