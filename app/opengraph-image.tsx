import { ImageResponse } from "next/og";

export const alt = "PLAQUE PRO — Plaques d'immatriculation au Maroc";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(120deg,#090B0E 45%,#1b2128)", padding: 72, color: "#ffffff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800 }}>PLAQUE <span style={{ color: "#C7F36B", marginLeft: 14 }}>PRO</span></div>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>Plaques d&apos;immatriculation <span style={{ color: "#C7F36B", marginLeft: 24 }}>au Maroc</span></div>
        <div style={{ display: "flex", fontSize: 32, color: "#A5AAB1" }}>Fabrication directe · Commande par WhatsApp</div>
      </div>
    ),
    size,
  );
}
