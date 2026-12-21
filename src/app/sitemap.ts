import type { MetadataRoute } from "next";

import { liveServices } from "@/data/services";
import { niches } from "@/demo/niches";
import { langs, localePath } from "@/i18n/config";
import { siteUpdated as updated, siteUrl } from "@/lib/site";

const siteUpdated = new Date(updated);

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...liveServices("en").map((s) => `/services/${s.slug}`),
    "/build",
    "/ai",
    "/grow",
    "/advise",
    "/products/hospital-management",
    "/website-builder",
    ...niches.map((n) => `/website-builder/${n.slug}`),
    "/work",
    "/about",
    "/contact",
    "/impressum",
    "/privacy",
  ];
  // The home page canonical has no trailing slash; keep the sitemap identical.
  const abs = (p: string) => (p === "/" ? siteUrl.origin : new URL(p, siteUrl).toString());
  // Bump when page content changes; Google uses lastmod only when it is accurate.
  const lastModified = siteUpdated;
  // Pricing is in rupees for Indian businesses, so it has no German version.
  const englishOnly = ["/pricing", "/website-cost-india", "/free-website", "/lifetime-hosting"].map((p) => ({ url: abs(p), lastModified }));
  return [
    ...englishOnly,
    ...paths.flatMap((p) =>
      langs.map((lang) => ({
        url: abs(localePath(lang, p)),
        lastModified,
        alternates: { languages: { en: abs(p), de: abs(localePath("de", p)), "x-default": abs(p) } },
      })),
    ),
  ];
}
