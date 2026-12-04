/**
 * Plaque d'immatriculation de style marocain (SPÉCIMEN) : fond blanc, bandeau « MA », trois blocs
 * chiffres | lettre arabe | chiffres, bordure noire, fixations, reflet.
 * Numéro volontairement fictif « 00000 | أ | 00 » + filigrane SPÉCIMEN : ce n'est pas une immatriculation
 * réelle et rien ne permet d'en saisir une. À remplacer par une photo réelle dès qu'elle est fournie.
 * Le détail graphique exact (bandeau, proportions) est à valider avec une plaque réelle / le partenaire.
 */
export type PlateShape = "long" | "carre" | "moto";

export const PLATE_SIZES: Record<PlateShape, { w: number; h: number }> = {
  long: { w: 520, h: 112 },
  carre: { w: 340, h: 200 },
  moto: { w: 260, h: 180 },
};

const INK = "#0b0d10";

/** Lettre arabe « أ » dessinée (aucune dépendance à une police), centrée en (0,0), hauteur ≈ 1 unité = s. */
function AlefHamza({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK} stroke={INK}>
      <rect x="-5" y="-20" width="10" height="46" rx="3.5" stroke="none" />
      <path d="M9 -32 C4 -37 -4 -34 -1 -29 C1 -26 5 -27 7 -25 C5 -22 0 -22 -4 -24" fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Texte « embossé » : ombre claire décalée + caractère noir. */
function Chars({ x, y, size, width, children }: { x: number; y: number; size: number; width: number; children: string }) {
  const common = { fontFamily: "Manrope Variable, Arial, sans-serif", fontWeight: 800, fontSize: size, textLength: width, lengthAdjust: "spacing" as const };
  return (
    <>
      <text x={x + 1.4} y={y + 1.6} fill="#fff" opacity="0.9" {...common}>{children}</text>
      <text x={x} y={y} fill={INK} {...common}>{children}</text>
    </>
  );
}

/** Corps de la plaque (éléments SVG), dans son propre repère w×h : réutilisable dans une scène. */
export function PlateBody({ shape = "long", uid = "p", loop = false }: { shape?: PlateShape; uid?: string; loop?: boolean }) {
  const { w, h } = PLATE_SIZES[shape];
  const r = h * 0.09;
  const strip = shape === "long" ? 58 : shape === "carre" ? 46 : 40;
  const bx = strip + 10;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe2e6" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}><rect x="1.5" y="1.5" width={w - 3} height={h - 3} rx={r} /></clipPath>
      </defs>
      <rect x="1.5" y="1.5" width={w - 3} height={h - 3} rx={r} fill={`url(#${uid}-face)`} stroke={INK} strokeWidth="3.5" />
      <g clipPath={`url(#${uid}-clip)`}>
        <rect x="1.5" y="1.5" width={strip} height={h - 3} fill="#13171b" />
        <rect x={strip - 1} y="1.5" width="2" height={h - 3} fill="#2c333a" />
        <text x={strip / 2 + 1} y={h / 2 + 6} textAnchor="middle" fontSize={shape === "long" ? 19 : 16} fontWeight="800" fill="#fff" fontFamily="Manrope Variable, Arial, sans-serif" letterSpacing="1">MA</text>
        {/* filet intérieur */}
        <rect x={bx} y="8" width={w - bx - 8} height={h - 16} rx="5" fill="none" stroke={INK} strokeOpacity="0.22" strokeWidth="1.4" />
        {shape === "long" && (
          <>
            <Chars x={strip + 24} y={h / 2 + 22} size={62} width={236}>00000</Chars>
            <rect x={strip + 272} y={h * 0.2} width="3" height={h * 0.6} fill={INK} opacity="0.35" />
            <AlefHamza x={strip + 314} y={h / 2 + 2} s={1.05} />
            <rect x={strip + 356} y={h * 0.2} width="3" height={h * 0.6} fill={INK} opacity="0.35" />
            <Chars x={strip + 372} y={h / 2 + 22} size={60} width={84}>00</Chars>
          </>
        )}
        {shape === "carre" && (
          <>
            <Chars x={strip + 22} y={92} size={58} width={226}>00000</Chars>
            <rect x={strip + 22} y={104} width={w - strip - 44} height="3" fill={INK} opacity="0.3" />
            <AlefHamza x={strip + 70} y={152} s={0.95} />
            <rect x={strip + 108} y={122} width="3" height="56" fill={INK} opacity="0.3" />
            <Chars x={strip + 126} y={170} size={56} width={104}>00</Chars>
          </>
        )}
        {shape === "moto" && (
          <>
            <Chars x={strip + 16} y={78} size={44} width={158}>00000</Chars>
            <rect x={strip + 16} y={92} width={w - strip - 32} height="3" fill={INK} opacity="0.3" />
            <AlefHamza x={strip + 52} y={134} s={0.72} />
            <rect x={strip + 82} y={108} width="3" height="50" fill={INK} opacity="0.3" />
            <Chars x={strip + 98} y={152} size={42} width={84}>00</Chars>
          </>
        )}
        {/* filigrane SPÉCIMEN */}
        <text x={w - 14} y={h - 10} textAnchor="end" fontSize="8.5" fontWeight="800" letterSpacing="2.5" fill={INK} opacity="0.5" fontFamily="Manrope Variable, Arial, sans-serif">SPÉCIMEN</text>
        {/* fixations */}
        {[[strip + 16, 15], [strip + 16, h - 15], [w - 16, 15], [w - 16, h - 15]].map(([cx, cy], i) => (
          <g key={i}><circle cx={cx} cy={cy} r="3.6" fill="#c9ced4" stroke="#7d848c" strokeWidth="1" /><path d={`M${cx - 2} ${cy}h4`} stroke="#6b727a" strokeWidth="1" /></g>
        ))}
        {/* reflet de studio statique + balayage animé */}
        <rect x="0" y="0" width={w} height={h * 0.5} fill="#fff" opacity="0.1" />
        <rect className={loop ? "plate-sheen plate-sheen-loop" : "plate-sheen"} x="0" y="0" width={w * 0.32} height={h} fill={`url(#${uid}-sheen)`} opacity="0.55" />
      </g>
    </g>
  );
}

export default function Plate({ shape = "long", className = "", label = "Plaque d'immatriculation, spécimen illustratif non officiel", uid = "pl" }: { shape?: PlateShape; className?: string; label?: string; uid?: string }) {
  const { w, h } = PLATE_SIZES[shape];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} style={{ direction: "ltr", unicodeBidi: "isolate" }} role="img" aria-label={label}>
      <PlateBody shape={shape} uid={uid} />
    </svg>
  );
}
