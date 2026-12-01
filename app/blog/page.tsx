// /blog (owner, 2026-11-30: the blog is back; 2026-12-01: in the Resources menu). The page's code lives in app/_lab/blog.
import CominiLabLayout from "../_lab/layout";
import Page from "../_lab/blog/page";

import { metadata as pageMeta } from "../_lab/blog/page";
import { SITE_URL, withShare } from "@/lib/lab/meta";
import { getAllBlogPosts } from "@/lib/blog/data";
import { JsonLd, PUBLISHER } from "@/components/lab/JsonLd";

export const metadata = withShare(pageMeta, "/blog/");

export default function Route() {
  // the blog as a whole, with every post, for search engines and AI tools (owner, 2026-12-01: SEO and AIEO)
  const posts = getAllBlogPosts();
  return (
    <CominiLabLayout>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "CominiLab blog",
          description: "Notes on alternative schooling, homeschooling, and microschooling for parents figuring out what's next.",
          url: `${SITE_URL}/blog/`,
          inLanguage: "en",
          publisher: PUBLISHER(SITE_URL),
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blog/${encodeURI(p.slug)}/`,
            ...(p.date ? { datePublished: p.date } : {}),
            ...(p.coverImage ? { image: `${SITE_URL}${p.coverImage}` } : {}),
          })),
        }}
      />
      <Page />
    </CominiLabLayout>
  );
}
