/**
 * Catalogue produits.
 * `confirmed: false` → le format est affiché comme « à confirmer » et aucune dimension n'est annoncée.
 * Renseigner `dimensions` et passer `confirmed` à true uniquement avec les formats réellement
 * fabriqués par le partenaire et légalement autorisés.
 */
export type Position = "avant" | "arrière";

export interface PlateFormat {
  id: string;
  label: string;
  position: Position;
  shape: "long" | "carre";
  /** ex. « 520 × 110 mm » — uniquement si confirmé */
  dimensions?: string;
  confirmed: boolean;
}

export interface Product {
  id: "auto";
  name: string;
  short: string;
  description: string;
  formats: PlateFormat[];
  /** Photo réelle optionnelle (public/media/...). Sinon : rendu illustratif. */
  image?: string;
  /** Tarif confirmé, ex. « 000 MAD ». Affiché UNIQUEMENT si TRUTH.pricingConfirmed est true. */
  price?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "auto",
    name: "Plaques automobiles",
    short: "Voitures particulières",
    description:
      "Le jeu avant et arrière pour votre voiture, fabriqué à partir des informations vérifiées de votre dossier.",
    formats: [
      { id: "auto-av", label: "Avant — format long", position: "avant", shape: "long", confirmed: false },
      { id: "auto-ar-long", label: "Arrière — format long", position: "arrière", shape: "long", confirmed: false },
      { id: "auto-ar-carre", label: "Arrière — format carré", position: "arrière", shape: "carre", confirmed: false },
    ],
  },
];

export function formatLabel(f: PlateFormat): string {
  return f.confirmed && f.dimensions ? `${f.label} (${f.dimensions})` : f.label;
}
