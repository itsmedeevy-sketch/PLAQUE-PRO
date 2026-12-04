import type { Viewport } from "next";
import "@fontsource-variable/manrope";
import "../globals.css";
import SiteShell from "@/components/SiteShell";
import { homeMetadata } from "@/lib/metadata";

// Layout racine français (langue par défaut). Métadonnées de base ; chaque page peut les surcharger.
export const metadata = homeMetadata("fr");

export const viewport: Viewport = { themeColor: "#090B0E", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" dir="ltr">
      <body>
        <SiteShell lang="fr">{children}</SiteShell>
      </body>
    </html>
  );
}
