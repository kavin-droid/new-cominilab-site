import type { Metadata } from "next";

/**
 * Share previews (owner, 2026-11-26): the meta images from cominilab-app-v3/design/meta-images-2026-11-26, copied to
 * public/og. Link previews need absolute image URLs, so they're built on SITE_URL.
 *  - og:image: the Facebook size (1200x630) first, which WhatsApp, LinkedIn, Slack and Facebook use; then the default
 *    (1200x700) and the square LinkedIn one (1200x1200) as alternatives for platforms that pick by shape.
 *  - twitter:image: the X/Twitter size (1200x675), with the large-image card.
 *  Updated images (owner, 2026-12-09): same file names, so the ?v= date changes with them; WhatsApp, Facebook and
 *  LinkedIn keep a preview by its address and would otherwise go on showing the old picture.
 */
/** The site's own address (owner, 2026-12-03: off the here.now review link). It drives canonical links, og:url and
 *  og:image, robots.txt, sitemap.xml, llms.txt and the blog's structured data. Production by default; a staging build
 *  sets it: NEXT_PUBLIC_SITE_URL=https://comini-lab-redesign-stagging.web.app npm run build */
export const PRODUCTION_URL = "https://comini-lab-redesign.web.app";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_URL).replace(/\/+$/, "");
/** only the production address is meant to be found in search; any other build (staging, a review link) asks search
 *  engines to stay away, so it can't compete with the real site */
export const IS_PRODUCTION = SITE_URL === PRODUCTION_URL;
export const SITE_TITLE = "CominiLab: a little maths every day, picked for your child";
export const SITE_DESCRIPTION =
  "Daily maths your child looks forward to. Start with a free level check, then get a fresh plan of stories, games and practice every day. Ages 5 to 7.";

const OG_IMAGES = [
  { url: "/og/cominilab-facebook.jpg?v=2026-12-09", width: 1200, height: 630, alt: "CominiLab: 15 minutes of maths your child will ask for" },
  { url: "/og/cominilab-default.jpg?v=2026-12-09", width: 1200, height: 700, alt: "CominiLab: 15 minutes of maths your child will ask for" },
  { url: "/og/cominilab-linkedin.jpg?v=2026-12-09", width: 1200, height: 1200, alt: "CominiLab: 15 minutes of maths your child will ask for" },
];
const TWITTER_IMAGE = { url: "/og/cominilab-twitter.jpg?v=2026-12-09", width: 1200, height: 675, alt: "CominiLab: 15 minutes of maths your child will ask for" };

/** a page's metadata plus its share preview. `path` is the page's own URL path; `shareTitle` overrides the title in
 *  previews (defaults to "<page title> | CominiLab", or the site title for the home page). */
type ShareImage = { url: string; width?: number; height?: number; alt: string };
/** a page that is an article or a video shares as one, with its own picture (owner, 2026-12-01: search and AI
 *  answers are the goal for the blog and the Videos pages) */
type ShareKind = { image?: ShareImage; type?: "article" | "video.other"; publishedTime?: string };

export function withShare(m: Metadata, path: string, shareTitle?: string, kind: ShareKind = {}): Metadata {
  const pageTitle = typeof m.title === "string" ? `${m.title} | CominiLab` : SITE_TITLE;
  const title = shareTitle ?? pageTitle;
  const description = (m.description as string | undefined) ?? SITE_DESCRIPTION;
  const og = { siteName: "CominiLab", locale: "en_IN", url: path, title, description, images: kind.image ? [kind.image] : OG_IMAGES };
  return {
    ...m,
    alternates: { canonical: path },
    openGraph:
      kind.type === "article"
        ? { ...og, type: "article", ...(kind.publishedTime ? { publishedTime: kind.publishedTime } : {}) }
        : { ...og, type: kind.type ?? "website" },
    twitter: { card: "summary_large_image", title, description, images: [kind.image ?? TWITTER_IMAGE] },
  };
}
