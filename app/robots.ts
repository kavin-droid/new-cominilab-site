import type { MetadataRoute } from "next";
import { IS_PRODUCTION, SITE_URL } from "@/lib/lab/meta";

export const dynamic = "force-static";

// production: search engines may crawl everything, and the sitemap lists every page (owner, 2026-11-26: searchable).
// Any other address (staging, a review link): crawl nothing, so it never competes with the real site in search.
export default function robots(): MetadataRoute.Robots {
  if (!IS_PRODUCTION) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
