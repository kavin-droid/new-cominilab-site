// /llms.txt (owner, 2026-12-01: AIEO): a plain guide to the site for AI tools, in the llmstxt.org format: what
// CominiLab is, its main pages, every blog post with its one-line summary, and the video topics.
import { SITE_URL } from "@/lib/lab/meta";
import { getAllBlogPosts } from "@/lib/blog/data";
import { getAllVideos } from "@/lib/videos/data";
import { TOPICS, VIDEOS_HREF, topicHref } from "@/lib/videos/model";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllBlogPosts();
  const videos = getAllVideos();
  const lines = [
    "# CominiLab",
    "",
    "> CominiLab is a daily maths app for children aged 5 to 7, from Comini (comini.in). A child starts with a free level check, then gets a fresh plan of explainers, stories, games and practice every day, matched to where they are. This site also has free learning videos for children aged 2 to 12 and a blog for parents on alternative schooling, homeschooling and microschooling.",
    "",
    "## Main pages",
    "",
    `- [Home](${SITE_URL}/): what CominiLab is and how a day in the app works`,
    `- [Our approach](${SITE_URL}/approach/): how children learn with CominiLab, and why it starts from what they care about`,
    `- [Curriculum](${SITE_URL}/curriculum/): the full CominiLab curriculum by age, what a child can do now and what comes next, across maths, reading, language and science`,
    `- [Our story](${SITE_URL}/our-story/): from Comini Microschool's classroom to the learning app it became`,
    `- [Contact](${SITE_URL}/contact/): parents, educators and schools can write to the Comini team`,
    `- [Animoos](${SITE_URL}/animoos/): a printed card game for children learning letters, where each animal takes the shape of its letter, with three free games to try on the page`,
    "",
    "## Free videos for children",
    "",
    `- [CominiTube](${SITE_URL}${VIDEOS_HREF}): ${videos.length} short videos for ages 2 to 12, hand-picked by the educators at Comini and loved by the children in our classrooms. Free to watch, no sign-up.`,
    ...TOPICS.map((t) => `- [${t.name} videos](${SITE_URL}${topicHref(t)}): ${videos.filter((v) => v.topic === t.id).length} videos`),
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${encodeURI(p.slug)}/)${p.dek ? `: ${p.dek.replace(/\s+/g, " ").trim()}` : ""}`),
    "",
    "## Optional",
    "",
    `- [Sitemap](${SITE_URL}/sitemap.xml): every page, including one page per video`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
