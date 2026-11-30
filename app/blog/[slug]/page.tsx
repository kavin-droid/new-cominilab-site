// /blog/<slug> (owner, 2026-11-30): every post, built at export time. The page's code lives in app/_lab/blog/post.tsx.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CominiLabLayout from "../../_lab/layout";
import BlogPost from "../../_lab/blog/post";
import { getAllBlogSlugs, getBlogPost } from "@/lib/blog/data";
import { withShare } from "@/lib/lab/meta";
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
  return withShare({ title: post.title, description: excerpt(slug) }, `/blog/${slug}/`);
}

export default async function Route({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return (
    <CominiLabLayout>
      <BlogPost post={post} />
    </CominiLabLayout>
  );
}
