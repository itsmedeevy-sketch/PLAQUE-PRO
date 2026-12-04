import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return ["", "/ar", "/mentions-legales", "/confidentialite", "/conditions-generales"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: now,
    changeFrequency: p ? "yearly" : "monthly",
    priority: p === "" || p === "/ar" ? 1 : 0.3,
  }));
}
