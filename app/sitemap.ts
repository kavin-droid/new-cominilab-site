import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/lab/meta";
import { getAllBlogPosts } from "@/lib/blog/data";
import { getAllVideos, libraryUpdated } from "@/lib/videos/data";
import { TOPICS, VIDEOS_HREF, topicHref, videoHref } from "@/lib/videos/model";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = ["/", "/approach/", "/curriculum/", "/our-story/", "/contact/", "/animoos/", "/blog/", "/legal/terms/", "/legal/privacy/"].map((p, i) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly", priority: i === 0 ? 1 : 0.7 }));
  // every post, a few slugs carry brackets or a dot, which are fine in a path
  const posts: MetadataRoute.Sitemap = getAllBlogPosts().map((p) => ({
    url: `${SITE_URL}/blog/${encodeURI(p.slug)}/`,
    ...(p.date ? { lastModified: p.date } : {}),
    changeFrequency: "yearly",
    priority: 0.5,
  }));
  // the Videos pages (owner, 2026-12-01): the list, each topic, every video in this build
  const updated = libraryUpdated()?.slice(0, 10);
  const videos: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}${VIDEOS_HREF}`, changeFrequency: "weekly", priority: 0.7, ...(updated ? { lastModified: updated } : {}) },
    ...TOPICS.map((t) => ({ url: `${SITE_URL}${topicHref(t)}`, changeFrequency: "weekly" as const, priority: 0.6, ...(updated ? { lastModified: updated } : {}) })),
    ...getAllVideos().map((v) => ({ url: `${SITE_URL}${videoHref(v)}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
  return [...pages, ...posts, ...videos];
}
