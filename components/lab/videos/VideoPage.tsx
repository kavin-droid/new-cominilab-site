// One video's page (owner-approved design, "option B", 2026-12-01): back link, topic · ages · length, the title, the
// video (the blog's click-to-play frame), the summary and channel, what it covers, why it's listed, the CominiLab
// card, then more like it. Plain markup apart from the player, so the build renders it for each video and the
// shared /resources/videos/watch/ page renders the same thing for a video newer than the build.
import { LAB_URL } from "@/lib/lab/site";
import { lengthWords, topicById, topicHref, VIDEOS_HREF, whyLines, type Video } from "@/lib/videos/model";
import { YouTube } from "../blog/YouTube";
import { Coco } from "../motion/CocoLive";
import { VideoGrid } from "./Shelves";
import { TopicBadge } from "./VideoCard";
import { VideoGate } from "./VideoGate";

const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowRight = ({ color = "currentColor" }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** the way into the app: the blog's closing card, with Coco */
export function SignInCard() {
  return (
    <section className="lab-wrap vd-cta-wrap" aria-labelledby="vd-cta-title">
      <div className="vd-cta">
        <div className="vd-cta-copy">
          <h2 id="vd-cta-title" className="lab-h3 vd-cta-title">Pick up where they left off</h2>
          <p className="lab-body">Sign in to CominiLab to save what your child has watched and get videos matched to their age and level, next to their daily maths plan.</p>
          <a className="lab-btn lab-btn-teal" href={LAB_URL}>
            Sign in to CominiLab <ArrowRight color="#FFFFFF" />
          </a>
        </div>
        <div className="vd-cta-art" aria-hidden="true">
          <Coco size={130} mood="happy" />
        </div>
      </div>
    </section>
  );
}

export function VideoPageBody({ v, more, hrefOf }: { v: Video; more: Video[]; hrefOf: (v: Video) => string }) {
  const topic = topicById(v.topic)!;
  return (
    <main>
      <article className="vd-article">
        <header className="lab-wrap vd-article-head">
          <a href={VIDEOS_HREF} className="lab-link vd-back">
            <ArrowLeft /> All videos
          </a>
          <p className="vd-article-meta">
            <a className="vd-article-topic" href={topicHref(topic)}>
              <TopicBadge topic={v.topic} size={28} />
              {topic.name}
            </a>
            <span aria-hidden="true">·</span>
            <span>{v.agesLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{lengthWords(v.seconds)}</span>
          </p>
          <h1 className="vd-title">{v.title}</h1>
        </header>

        <div className="lab-wrap vd-player-wrap">
          <VideoGate id={v.id}>
            <YouTube url={`https://www.youtube.com/watch?v=${v.id}`} title={v.title} />
          </VideoGate>
        </div>

        <div className="lab-wrap vd-article-body">
          <div className="vd-article-col">
            <div className="vd-intro">
              {v.summary ? <p className="vd-dek">{v.summary}</p> : null}
              <p className="vd-from">From {v.channel}, on YouTube</p>
            </div>

            {v.concepts.length ? (
              <div className="vd-covers">
                <h2 className="vd-h">What it covers</h2>
                <ul className="vd-tags">
                  {v.concepts.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ) : null}

            <div className="vd-why">
              <h2 className="vd-h">Why it&rsquo;s on this list</h2>
              <ul>
                {whyLines(v).map((w) => (
                  <li key={w}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" stroke="#2e8e8a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="vd-report">
              Something wrong with this video? <a className="lab-link-inline" href="/contact/">Tell us</a> and we&rsquo;ll take a look.
            </p>
          </div>
        </div>
      </article>

      <SignInCard />

      {more.length ? (
        <section className="vd-morelike" aria-labelledby="vd-more-title">
          <div className="lab-wrap">
            <div className="vd-shelf-head">
              <h2 id="vd-more-title" className="lab-h3">More like this</h2>
              <a className="lab-link" href={topicHref(topic)}>All {topic.name} videos <ArrowRight /></a>
            </div>
            <VideoGrid videos={more} hrefOf={hrefOf} />
          </div>
        </section>
      ) : null}
    </main>
  );
}
