import type { Config } from "tailwindcss";

// Premium Automotive Technology : Midnight Black + Graphite, accent Electric Lime.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#090B0E", // fond principal
        graphite: { DEFAULT: "#171B20", 2: "#1F242B", 3: "#2A3038" }, // sections, cartes, bordures
        lime: { DEFAULT: "#C7F36B", dim: "#A9D452" }, // accent lumineux (CTA, états actifs)
        ash: "#A5AAB1", // texte secondaire
        line: "rgba(255,255,255,0.10)",
      },
      // Manrope pour le latin ; Cairo prend le relais pour les glyphes arabes (Manrope n'en a pas).
      fontFamily: { sans: ['"Manrope Variable"', '"Cairo Variable"', "Inter", "system-ui", "sans-serif"] },
      fontSize: {
        h2: ["clamp(2rem, 4.6vw, 3.5rem)", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
      },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
