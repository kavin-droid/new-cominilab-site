import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog/data";
import type { BlogPost } from "@/lib/blog/types";
import { PostCard } from "@/components/lab/blog/PostCard";
import "./blog.css";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on alternative schooling, homeschooling, and microschooling from the Comini team.",
};

/** Posts are newest first; group the rest by year so the archive has somewhere to rest. */
function byYear(posts: BlogPost[]) {
  const groups: { id: string; label: string; posts: BlogPost[] }[] = [];
  for (const p of posts) {
    const label = p.date ? p.date.slice(0, 4) : "Undated";
    let g = groups.find((x) => x.label === label);
    if (!g) {
      g = { id: `y-${label.toLowerCase()}`, label, posts: [] };
      groups.push(g);
    }
    g.posts.push(p);
  }
  return groups;
}

export default function BlogPage() {
  const all = getAllBlogPosts();
  const [latest, ...rest] = all;
  const groups = byYear(rest);

  return (
    <main>
      {/* the heading and, beside it, the newest post as one of the cards below (with a "Newest" note) */}
      <section className="bl-hero">
        <div className="lab-wrap bl-hero-in">
          <div className="bl-hero-copy">
            <h1 className="lab-h1">
              Our <span className="lab-mark">Blog</span>
            </h1>
            <p className="lab-lede">Notes on alternative schooling, homeschooling, and microschooling for parents figuring out what&rsquo;s next.</p>
            <a href="#all-posts" className="lab-btn lab-btn-white bl-viewall">
              View all posts
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" /></svg>
            </a>
          </div>
          <div className="bl-newest" aria-label="Newest post">
            <span className="lab-note bl-newest-note">Newest</span>
            <PostCard post={latest} headingLevel={2} large />
          </div>
        </div>
      </section>

      <section className="bl-archive" id="all-posts">
        <div className="lab-wrap">
          <div className="bl-archive-head">
            <h2 className="lab-h2">All posts</h2>
            <nav className="bl-years" aria-label="Jump to a year">
              {groups.map((g) => (
                <a key={g.id} href={`#${g.id}`}>
                  {g.label}
                  <span>{g.posts.length}</span>
                </a>
              ))}
            </nav>
          </div>

          {groups.map((g) => (
            <div key={g.id} id={g.id} className="bl-year">
              <h3 className="bl-year-label">{g.label}</h3>
              <ul className="bl-grid">
                {g.posts.map((p) => (
                  <li key={p.slug}>
                    <PostCard post={p} headingLevel={4} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
