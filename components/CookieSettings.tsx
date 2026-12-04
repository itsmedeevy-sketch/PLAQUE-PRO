"use client";
import { SITE } from "@/lib/config";
import { useI18n } from "./I18n";

/** Lien « Gérer mes cookies » : affiché uniquement si des traceurs sont configurés. */
export default function CookieSettings() {
  const { t } = useI18n();
  if (!SITE.gaId && !SITE.metaPixelId) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("pf:open-consent"))} className="inline-block py-1.5 text-start text-ash transition-colors hover:text-lime">
      {t.footer.manageCookies}
    </button>
  );
}
