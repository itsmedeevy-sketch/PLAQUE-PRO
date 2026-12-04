import type { Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/cairo";
import "../../globals.css";
import SiteShell from "@/components/SiteShell";

// Layout racine arabe : lang="ar" et dir="rtl" dès le HTML serveur.
export const viewport: Viewport = { themeColor: "#090B0E", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function ArLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <SiteShell lang="ar">{children}</SiteShell>
      </body>
    </html>
  );
}
