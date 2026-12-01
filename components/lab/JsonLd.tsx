// Structured data (schema.org) in a script tag, read by search engines and AI tools (owner, 2026-12-01: SEO and AIEO
// for the blog and the Videos pages). "<" is escaped so no text can ever close the tag.
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/** who publishes the site, for articles and pages */
export const PUBLISHER = (siteUrl: string) => ({
  "@type": "Organization",
  name: "Comini",
  url: "https://comini.in",
  logo: { "@type": "ImageObject", url: `${siteUrl}/lab/logo.png` },
});
