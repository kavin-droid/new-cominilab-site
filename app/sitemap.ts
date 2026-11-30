import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/lab/meta";
import { getAllBlogPosts } from "@/lib/blog/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["/", "/approach/", "/curriculum/", "/our-story/", "/contact/", "/blog/"].map((p, i) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly", priority: i === 0 ? 1 : 0.7 }));
  // every post, a few slugs carry brackets or a dot, which are fine in a path
  const posts: MetadataRoute.Sitemap = getAllBlogPosts().map((p) => ({
    url: `${SITE_URL}/blog/${encodeURI(p.slug)}/`,
    ...(p.date ? { lastModified: p.date } : {}),
    changeFrequency: "yearly",
    priority: 0.5,
  }));
  return [...pages, ...posts];
}
