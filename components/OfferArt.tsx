"use client";
import { m } from "framer-motion";

/** Trait « route » inspiré du logo : se dessine une seule fois à l'entrée dans l'écran (respecte prefers-reduced-motion via MotionConfig). */
export function Swoosh({ className = "", stroke = "#B7F000", width = 8 }: { className?: string; stroke?: string; width?: number }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 400 60" preserveAspectRatio="none" className={className}>
      <m.path
        d="M4 54 C 90 40, 200 14, 396 6"
        fill="none"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        initial={{ strokeDashoffset: 1 }}
        whileInView={{ strokeDashoffset: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </svg>
  );
}

/** Plaque stylisée (décor) : cadre graphite, rivets, trait lime du logo. Aucun numéro ni texte : purement illustratif. */
export function PlateGlyph({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 220 64" className={className}>
      <rect x="2" y="2" width="216" height="60" rx="12" fill="#fff" stroke="#20252B" strokeWidth="4" />
      {[[16, 14], [204, 14], [16, 50], [204, 50]].map(([x, y]) => (<rect key={`${x}-${y}`} x={x - 6} y={y - 2.5} width="12" height="5" rx="2.5" fill="#20252B" />))}
      <path d="M28 52 C 80 34, 130 20, 192 16" fill="none" stroke="#B7F000" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
