import { LOGO } from "@/lib/logoPaths";

/**
 * Logo PLAQUE PRO (tracés vectoriels, fond transparent) avec révélation cinématographique :
 * le symbole se dessine, PLAQUE (blanc) puis PRO (Electric Lime) apparaissent en fondu net,
 * un reflet lime balaie les lettres et un halo lumineux s'allume. `on` déclenche la révélation ;
 * `staticMode` affiche le logo fixe (repli sans vidéo / mouvement réduit).
 */
export default function HeroLogo({ on, staticMode = false, className = "" }: { on: boolean; staticMode?: boolean; className?: string }) {
  return (
    <svg
      viewBox={LOGO.viewBox}
      className={`hero-logo ${className}`}
      data-on={on || staticMode ? "true" : "false"}
      data-static={staticMode ? "true" : "false"}
      aria-hidden="true"
      focusable="false"
      style={{ direction: "ltr" }}
    >
      <defs>
        <clipPath id="hl-clip">
          <path d={LOGO.plaque} />
          <path d={LOGO.pro} />
          <path d={LOGO.symBand} clipRule="evenodd" />
        </clipPath>
        <linearGradient id="hl-sweep-g" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F4FFD9" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="hl-blur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
      {/* halo lime (s'allume une fois, puis reste discret) */}
      <g className="hl-glow" filter="url(#hl-blur)">
        <path d={LOGO.pro} fill="#C7F36B" />
        <path d={LOGO.symBand} fill="#C7F36B" fillRule="evenodd" />
        <path d={LOGO.symOutline} fill="none" stroke="#C7F36B" strokeWidth="7" strokeLinejoin="round" />
      </g>
      <g className="hl-part hl-sym">
        <path className="hl-outline" pathLength={1} d={LOGO.symOutline} fill="none" stroke="#C7F36B" strokeWidth="7" strokeLinejoin="round" />
        <path d={LOGO.symBand} fill="#C7F36B" fillRule="evenodd" />
      </g>
      <path className="hl-part hl-plaque" d={LOGO.plaque} fill="#FFFFFF" />
      <path className="hl-part hl-pro" d={LOGO.pro} fill="#C7F36B" />
      <g clipPath="url(#hl-clip)">
        <rect className="hl-sweep" x="0" y="-10" width="150" height={LOGO.h + 20} fill="url(#hl-sweep-g)" />
      </g>
    </svg>
  );
}
