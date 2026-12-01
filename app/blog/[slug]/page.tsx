// /blog/<slug> (owner, 2026-11-30): every post, built at export time. The page's code lives in app/_lab/blog/post.tsx.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CominiLabLayout from "../../_lab/layout";
import BlogPost from "../../_lab/blog/post";
import { getAllBlogSlugs, getBlogPost } from "@/lib/blog/data";
import { SITE_URL, withShare } from "@/lib/lab/meta";
import { JsonLd, PUBLISHER } from "@/components/lab/JsonLd";
import { inlineText } from "@/lib/blog/inline";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

/** the description: the post's standfirst, or else its opening paragraph cut to about 160 characters */
function excerpt(slug: string): string | undefined {
  const post = getBlogPost(slug);
  if (!post) return undefined;
  if (post.dek) return post.dek;
  const first = post.body.find((b) => b.type === "paragraph");
  if (!first || first.type !== "paragraph") return undefined;
  const t = inlineText(first.text).trim();
  return t.length <= 160 ? t : `${t.slice(0, t.lastIndexOf(" ", 157))}...`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Not found" };
  // shared as an article, with its own cover and date (owner, 2026-12-01: SEO and AIEO)
  return withShare({ title: post.title, description: excerpt(slug) }, `/blog/${slug}/`, undefined, {
    type: "article",
    ...(post.date ? { publishedTime: post.date } : {}),
    ...(post.coverImage ? { image: { url: post.coverImage, alt: post.title } } : {}),
  });
}

export default async function Route({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  // what search engines and AI tools read about the post: an article (headline, summary, picture, date, length,
  // publisher) and where it sits (Blog > post)
  const url = `${SITE_URL}/blog/${slug}/`;
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : "text" in b ? b.text : ""))
    .map((t) => inlineText(t))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return (
    <CominiLabLayout>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: excerpt(slug),
          url,
          mainEntityOfPage: url,
          ...(post.coverImage ? { image: `${SITE_URL}${post.coverImage}` } : {}),
          ...(post.date ? { datePublished: post.date, dateModified: post.date } : {}),
          author: PUBLISHER(SITE_URL),
          publisher: PUBLISHER(SITE_URL),
          inLanguage: "en",
          wordCount: words,
          isPartOf: { "@type": "Blog", name: "CominiLab blog", url: `${SITE_URL}/blog/` },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Blog", item: `${SITE_URL}/blog/` },
            { "@type": "ListItem", position: 2, name: post.title, item: url },
          ],
        }}
      />
      <BlogPost post={post} />
    </CominiLabLayout>
  );
}
