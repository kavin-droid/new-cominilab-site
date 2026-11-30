export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; text: string }
  /** gone: the video was taken off YouTube (checked 2026-11-30), so the post shows nothing in its place */
  | { type: "embed"; embedType: "youtube"; url: string; gone?: boolean }
  | { type: "image"; src: string; alt: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD), or null if the source had no visible date. */
  date: string | null;
  /** Short standfirst shown under the title and on the landing card; null if the article has none. */
  dek: string | null;
  /** Local path under /public, e.g. "/images/blog/how-kids-actually-learn.webp"; null if none. */
  coverImage: string | null;
  /** Who the cover image is from, shown small and grey under it (the original posts' "Image credit" lines). */
  coverCredit?: { name: string; href: string } | null;
  body: BlogBlock[];
};
