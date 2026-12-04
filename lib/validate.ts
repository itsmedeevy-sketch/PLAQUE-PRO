/**
 * Validation partagée client/serveur du formulaire professionnel.
 * Loi 09-08 : on ne collecte que le strict nécessaire et on refuse les pièces d'identité.
 */
export const QUOTE_KINDS = ["devis", "partenariat"] as const;
export type QuoteKind = (typeof QUOTE_KINDS)[number];

export const COMPANY_TYPES = [
  "Garage",
  "Concessionnaire",
  "Agence de location",
  "Carrosserie",
  "Entreprise (flotte)",
  "Autre",
] as const;

export interface QuoteInput {
  kind: QuoteKind;
  company: string;
  contactName: string;
  companyType: string;
  phone: string;
  email: string;
  city: string;
  vehicles: string;
  message: string;
  consent: boolean;
  /** honeypot : doit rester vide */
  website?: string;
}

export type FieldErrors = Partial<Record<keyof QuoteInput, string>>;

/** Messages d'erreur localisables. Le français est la langue par défaut (serveur compris). */
export interface ValidationMessages {
  kind: string; company: string; contactName: string; companyType: string; phone: string;
  email: string; city: string; vehicles: string; messageTooLong: string; sensitive: string; consent: string;
}

export const FR_MESSAGES: ValidationMessages = {
  kind: "Type de demande invalide.",
  company: "Indiquez le nom de votre structure.",
  contactName: "Indiquez votre nom.",
  companyType: "Choisissez votre activité.",
  phone: "Numéro de téléphone invalide.",
  email: "Adresse e-mail invalide.",
  city: "Indiquez votre ville.",
  vehicles: "Indiquez un nombre estimé de véhicules.",
  messageTooLong: "Message trop long (1500 caractères max).",
  sensitive:
    "Ce message semble contenir un numéro de CIN, de carte grise ou d'immatriculation. Retirez-le : ces informations se transmettent via un canal sécurisé, jamais ici.",
  consent: "Votre accord est nécessaire pour traiter votre demande.",
};

// Motifs ressemblant à une CIN marocaine (1-2 lettres + 5-6 chiffres), un n° de carte grise
// ou un numéro d'immatriculation complet : ne doivent pas transiter par ce formulaire public.
const CIN_LIKE = /\b[A-Za-z]{1,2}\s?\d{5,7}\b/;
const PLATE_LIKE = /\b\d{1,5}\s?[|\-–/]\s?[A-Za-zأ-ي]\s?[|\-–/]\s?\d{1,2}\b/;
const DOC_WORDS = /\b(cin|carte nationale|carte grise|permis de conduire|passeport)\b[^.\n]{0,20}\d/i;

export function looksSensitive(text: string): boolean {
  return CIN_LIKE.test(text) || PLATE_LIKE.test(text) || DOC_WORDS.test(text);
}

const PHONE = /^(\+|00)?[\d\s().-]{8,18}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateQuote(i: QuoteInput, m: ValidationMessages = FR_MESSAGES): FieldErrors {
  const e: FieldErrors = {};
  if (!QUOTE_KINDS.includes(i.kind)) e.kind = m.kind;
  if (i.company.trim().length < 2) e.company = m.company;
  if (i.contactName.trim().length < 2) e.contactName = m.contactName;
  if (!COMPANY_TYPES.includes(i.companyType as (typeof COMPANY_TYPES)[number])) e.companyType = m.companyType;
  if (!PHONE.test(i.phone.trim())) e.phone = m.phone;
  if (i.email.trim() && !EMAIL.test(i.email.trim())) e.email = m.email;
  if (i.city.trim().length < 2) e.city = m.city;
  if (i.kind === "devis" && i.vehicles.trim().length < 1) e.vehicles = m.vehicles;
  if (i.message.length > 1500) e.message = m.messageTooLong;
  if (looksSensitive(`${i.message} ${i.vehicles} ${i.company}`)) e.message = m.sensitive;
  if (!i.consent) e.consent = m.consent;
  return e;
}
