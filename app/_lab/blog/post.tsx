import Link from "next/link";
import type { BlogPost } from "@/lib/blog/types";
import { getAllBlogPosts } from "@/lib/blog/data";
import { LAB_URL } from "@/lib/lab/site";
import { Coco } from "@/components/lab/motion/CocoLive";
import { ArrowRight } from "@/components/lab/Icons";
import { PostBody } from "@/components/lab/blog/PostBody";
import { PostCard, formatDate } from "@/components/lab/blog/PostCard";
import "./blog.css";

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** One post: title block, cover, the article, a short call to start, then three more posts. Route: app/blog/[slug]. */
export default function BlogPost({ post }: { post: BlogPost }) {
  const date = formatDate(post.date);
  // three neighbours in date order: the next older posts, wrapping round to the newest
  const all = getAllBlogPosts();
  const at = all.findIndex((p) => p.slug === post.slug);
  const more = [1, 2, 3].map((n) => all[(at + n) % all.length]).filter((p) => p.slug !== post.slug);

  return (
    <main>
      <article className="bl-article">
        <header className="lab-wrap bl-article-head">
          <Link href="/blog/" className="lab-link bl-back">
            <ArrowLeft /> All posts
          </Link>
          {date ? (
            <time className="bl-date" dateTime={post.date ?? undefined}>
              {date}
            </time>
          ) : null}
          <h1 className="bl-title">{post.title}</h1>
          {post.dek ? <p className="bl-dek">{post.dek}</p> : null}
        </header>

        {post.coverImage ? (
          <div className="lab-wrap bl-cover-wrap">
            <figure className="bl-cover">
              <img src={post.coverImage} alt="" fetchPriority="high" />
            </figure>
            {post.coverCredit ? (
              <p className="bl-credit">
                Image credit: <a href={post.coverCredit.href} target="_blank" rel="noopener noreferrer">{post.coverCredit.name}</a>
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="lab-wrap">
          <PostBody blocks={post.body} title={post.title} />
        </div>
      </article>

      <section className="lab-wrap bl-cta-wrap" aria-labelledby="bl-cta-title">
        <div className="bl-cta lab-rise">
          <div className="bl-cta-copy">
            <h2 id="bl-cta-title" className="lab-h3 bl-cta-title">
              A little maths every day, picked for your child
            </h2>
            <p className="lab-body">Start with a free level check. Then your child gets a fresh plan of stories, games and practice every day.</p>
            <a className="lab-btn lab-btn-teal" href={LAB_URL}>
              Start with your child <ArrowRight size={20} color="#FFFFFF" />
            </a>
          </div>
          <div className="bl-cta-art" aria-hidden="true">
            <Coco size={130} mood="happy" />
          </div>
        </div>
      </section>

      {more.length ? (
        <section className="bl-more" aria-labelledby="bl-more-title">
          <div className="lab-wrap">
            <div className="bl-more-head">
              <h2 id="bl-more-title" className="lab-h3">
                Keep reading
              </h2>
              <Link href="/blog/" className="lab-link">
                All posts <ArrowRight size={18} />
              </Link>
            </div>
            <ul className="bl-grid">
              {more.map((p) => (
                <li key={p.slug}>
                  <PostCard post={p} headingLevel={3} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
