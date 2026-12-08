import { PlateBody } from "./Plate";
import type { OfferChoice } from "@/lib/pricing";

/**
 * Aperçu illustratif de l'offre choisie : plaque seule, plaque dans son support, ou plaque dans son
 * support personnalisé (le texte saisi figure sur le bandeau du support, jamais sur la plaque).
 * Numéro fictif « 00000 », spécimen.
 */
export default function SupportPreview({ offer, text = "", uid, label }: { offer: OfferChoice; text?: string; uid: string; label: string }) {
  const name = text.trim().toUpperCase();
  const size = name.length > 16 ? 15 : name.length > 11 ? 18 : 23;
  const framed = offer !== "plates";
  return (
    <svg viewBox="0 0 600 200" className="h-auto w-full" style={{ direction: "ltr", unicodeBidi: "isolate" }} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3038" />
          <stop offset="1" stopColor="#12161b" />
        </linearGradient>
      </defs>
      {framed ? (
        <g>
          <rect x="6" y="6" width="588" height="188" rx="26" fill={`url(#${uid}-frame)`} stroke="#4a535d" strokeWidth="2" />
          <rect x="16" y="14" width="568" height="172" rx="20" fill="none" stroke="#ffffff" strokeOpacity="0.07" />
          <g transform="translate(40 22)"><PlateBody shape="long" uid={uid} /></g>
          <rect x="40" y="146" width="520" height="38" rx="10" fill="#0b0d10" stroke="#3a424b" />
          {offer === "custom" && name ? (
            <text x="300" y="172" textAnchor="middle" fontSize={size} fontWeight="800" letterSpacing={name.length > 11 ? 3 : 6} fill="#C7F36B" fontFamily="Manrope Variable, Arial, sans-serif">{name}</text>
          ) : offer === "custom" ? (
            <text x="300" y="171" textAnchor="middle" fontSize="16" fontWeight="700" letterSpacing="4" fill="#ffffff" fillOpacity="0.35" fontFamily="Manrope Variable, Arial, sans-serif">· · · · ·</text>
          ) : (
            <rect x="270" y="163" width="60" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.18" />
          )}
          {[[22, 24], [578, 24], [22, 176], [578, 176]].map(([cx, cy]) => (<circle key={`${cx}${cy}`} cx={cx} cy={cy} r="4.5" fill="#8a929b" stroke="#2a3038" strokeWidth="1.5" />))}
        </g>
      ) : (
        <g transform="translate(40 44)"><PlateBody shape="long" uid={uid} /></g>
      )}
      <ellipse cx="300" cy="196" rx="230" ry="3.5" fill="#000" opacity="0.5" />
    </svg>
  );
}
