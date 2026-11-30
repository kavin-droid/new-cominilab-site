import Link from "next/link";
import type { BlogPost } from "@/lib/blog/types";

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export const postHref = (slug: string) => `/blog/${slug}/`;

/** the small copy of a post's picture for cards (public/images/blog/thumb, 400px wide) */
export const thumbOf = (src: string) => src.replace(/^\/images\/blog\//, "/images/blog/thumb/");

/** A post in the app's library-card style: picture in a white margin, then date, title and a short excerpt. */
/** `large`: the full-size picture (the newest-post card, which can be shown wide) */
export function PostCard({ post, headingLevel = 3, large = false }: { post: BlogPost; headingLevel?: 2 | 3 | 4; large?: boolean }) {
  const date = formatDate(post.date);
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";
  return (
    <Link href={postHref(post.slug)} className="bl-card">
      <span className="bl-card-pic">{post.coverImage ? <img src={large ? post.coverImage : thumbOf(post.coverImage)} alt="" loading={large ? "eager" : "lazy"} decoding="async" /> : null}</span>
      <span className="bl-card-text">
        {date ? (
          <time className="bl-date" dateTime={post.date ?? undefined}>
            {date}
          </time>
        ) : null}
        <H className="bl-card-title">{post.title}</H>
        {post.dek ? <span className="bl-card-dek">{post.dek}</span> : null}
      </span>
    </Link>
  );
}
