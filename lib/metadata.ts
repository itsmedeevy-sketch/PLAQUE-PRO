import type { Metadata } from "next";
import { SITE } from "./config";
import { getDict, type Lang } from "./i18n";

const indexable = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Métadonnées d'une page d'accueil localisée (titre, description, Open Graph, hreflang, robots). */
export function homeMetadata(lang: Lang): Metadata {
  const t = getDict(lang);
  const path = lang === "ar" ? "/ar" : "/";
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.title, template: "%s | PLAQUE PRO" },
    description: t.meta.description,
    applicationName: "PLAQUE PRO",
    alternates: { canonical: path, languages: { fr: "/", ar: "/ar", "x-default": "/" } },
    openGraph: { type: "website", siteName: "PLAQUE PRO", title: t.meta.title, description: t.meta.description, locale: t.ogLocale, alternateLocale: [lang === "ar" ? "fr_MA" : "ar_MA"], url: path },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
