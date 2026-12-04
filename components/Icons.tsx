import type { SVGProps } from "react";

const base = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
type P = SVGProps<SVGSVGElement>;

export const IconArrow = (p: P) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconCheck = (p: P) => (<svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
export const IconPlus = (p: P) => (<svg {...base} {...p}><path d="M5 12h14" /><path className="faq-icon-v" d="M12 5v14" /></svg>);
export const IconMenu = (p: P) => (<svg {...base} width={24} height={24} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>);
export const IconClose = (p: P) => (<svg {...base} width={24} height={24} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const IconAlert = (p: P) => (<svg {...base} width={16} height={16} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.01" /></svg>);
/**
 * Logo WhatsApp officiel (glyphe de la marque, paquet Simple Icons, licence CC0), viewBox 24×24.
 * Couleur officielle : #25D366. Ne pas redessiner.
 */
export const WHATSAPP_GREEN = "#25D366";
export const IconWhatsApp = (p: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

/**
 * Icône d'application WhatsApp : disque vert officiel #25D366 + logo blanc (glyphe officiel, proportions d'origine, aucun étirement).
 * Anneau blanc fin pour rester net sur le bouton lime, noir ou blanc. Centrée optiquement sur le texte du bouton.
 */
export const WhatsAppBadge = ({ size = 30 }: { size?: number }) => (
  <span aria-hidden="true" style={{ width: size, height: size, background: WHATSAPP_GREEN, color: "#fff" }} className="grid shrink-0 place-items-center rounded-full shadow-[0_0_0_2px_#fff,0_2px_6px_-1px_rgba(9,11,14,0.35)]">
    <IconWhatsApp width={Math.round(size * 0.62)} height={Math.round(size * 0.62)} style={{ display: "block", marginTop: -0.5 }} />
  </span>
);

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" } as const;
export const IconPin = (p: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke} {...p}><path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const IconTruck = (p: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke} {...p}><path d="M2.5 6.5h11.5V16H2.5zM14 10h4.2l3.3 3.2V16H14z" /><circle cx="7" cy="17.6" r="1.9" /><circle cx="17.2" cy="17.6" r="1.9" /></svg>
);
export const IconWrench = (p: P) => (
  <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...stroke} {...p}><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" /></svg>
);
