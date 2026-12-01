// One video's page (owner-approved design, "option B", 2026-12-01): back link, topic · ages · length, the title, the
// video (the blog's click-to-play frame), the summary and channel, what it covers, why it's listed, the CominiLab
// card, then more like it. Plain markup apart from the player, so the build renders it for each video and the
// shared /resources/videos/watch/ page renders the same thing for a video newer than the build.
import { LAB_URL } from "@/lib/lab/site";
import { lengthWords, topicById, topicHref, VIDEOS_HREF, type Video } from "@/lib/videos/model";
import { AutoPlayer } from "./AutoPlayer";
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

/** the card's words for where it shows (owner, 2026-12-01): browsing the list leans on picking for the child, a
 *  topic page names its topic, a video's page keeps "pick up where they left off" */
export type CardPlace = { on: "list" } | { on: "topic"; topic: string } | { on: "video" };
function cardCopy(place: CardPlace) {
  if (place.on === "list") return { button: "Open CominiLab", title: "Too many to choose from?", body: "Sign in to CominiLab and we’ll pick the right videos for your child, based on their age and what they’re learning." };
  if (place.on === "topic") return { button: "Sign in to CominiLab", title: `The right ${place.topic} videos for your child`, body: `Sign in to CominiLab and we’ll choose ${place.topic} videos that fit their age and what they’re learning.` };
  return { button: "Sign in to CominiLab", title: "Pick up where they left off", body: "Sign in to CominiLab to save what your child has watched and get videos matched to their age and level, next to their daily maths plan." };
}

/** the way into the app: the blog's closing card, with Coco */
export function SignInCard({ place }: { place: CardPlace }) {
  const matchVideo = place.on === "video";
  const copy = cardCopy(place);
  return (
    <section className={`lab-wrap vd-cta-wrap${matchVideo ? " vd-cta-video" : ""}`} aria-labelledby="vd-cta-title">
      <div className="vd-cta">
        <div className="vd-cta-copy">
          <h2 id="vd-cta-title" className="lab-h3 vd-cta-title">{copy.title}</h2>
          <p className="lab-body">{copy.body}</p>
          <a className="lab-btn lab-btn-teal" href={LAB_URL}>
            {copy.button} <ArrowRight color="#FFFFFF" />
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
          <h1 className="vd-title">{v.title}</h1>
        </header>

        <div className="lab-wrap vd-player-wrap">
          <VideoGate id={v.id}>
            <AutoPlayer id={v.id} title={v.title} />
          </VideoGate>
        </div>

        <div className="lab-wrap vd-article-body">
          <div className="vd-article-col">
            <div className="vd-intro">
              {v.summary ? <p className="vd-dek">{v.summary}</p> : null}
              <p className="vd-from">From {v.channel}, on YouTube</p>
              {/* topic, ages and length under the channel line (owner, 2026-12-01) */}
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
            </div>

            {v.concepts.length ? (
              <div className="vd-covers">
                <h2 className="vd-h">What it covers</h2>
                <ul className="vd-tags">
                  {v.concepts.map((c) => <li key={c}>{c}</li>)}
                </ul>
              </div>
            ) : null}
            {/* owner, 2026-12-01: no "Why it's on this list" box or "Something wrong?" line */}
          </div>
        </div>
      </article>

      <SignInCard place={{ on: "video" }} />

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
