// One video's page (owner-approved design, "option B", 2026-12-01): back link, topic · ages · length, the title, the
// video (the blog's click-to-play frame), the summary and channel, what it covers, why it's listed, the CominiLab
// card, then more like it. Plain markup apart from the player, so the build renders it for each video and the
// shared /resources/videos/watch/ page renders the same thing for a video newer than the build.
import { LAB_URL } from "@/lib/lab/site";
import { lengthWords, topicById, topicHref, VIDEOS_HREF, type Video } from "@/lib/videos/model";
import { AutoPlayer } from "./AutoPlayer";
import { Coco } from "../motion/CocoLive";
import { VideoGrid } from "./Shelves";
import { TopicIcon } from "./VideoCard";
import { ConceptIcon } from "@/components/curriculum/ConceptIcon";
import { conceptMark } from "@/lib/videos/concepts";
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

/** the card's words (owner, 2026-12-02): videos are not in the CominiLab app yet, so no card promises videos,
 *  saved watching or video picks inside it. List and topic pages: "There's more where that came from"; a video's
 *  page: "Liked this video? Try CominiLab" with the daily-plan line (owner-chosen wording) */
export type CardPlace = { on: "list" } | { on: "topic"; topic: string } | { on: "video" };
function cardCopy(place: CardPlace) {
  if (place.on === "video") return { button: "Open CominiLab", title: "Liked this video? Try CominiLab", body: "A daily plan built around what your child knows and what’s next, and you see how they’re doing." };
  return { button: "Open CominiLab", title: "There’s more where that came from", body: "CominiLab picks up from here, with stories, games and adventures made for your child." };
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
          {/* who made it, right under the title (owner, 2026-12-01) */}
          <p className="vd-from">From {v.channel}, on YouTube</p>
        </header>

        <div className="lab-wrap vd-player-wrap">
          <VideoGate id={v.id}>
            <AutoPlayer id={v.id} title={v.title} />
          </VideoGate>
        </div>

        <div className="lab-wrap vd-article-body">
          <div className="vd-article-col">
            {/* laid out like an activity's info page in the CominiLab app (owner, 2026-12-01): Description, Concepts
                covered (when the video lists them), then Details: chips for topic, ages and length */}
            {v.summary ? (
              <section className="vd-sec">
                <h2 className="vd-h">Description</h2>
                <p className="vd-dek">{v.summary}</p>
              </section>
            ) : null}

            {v.concepts.length ? (
              <section className="vd-sec">
                <h2 className="vd-h">Concepts covered</h2>
                <ul className="vd-concepts">
                  {v.concepts.map((c) => (
                    <li key={c}>
                      <span className="vd-concept-ic" aria-hidden="true">
                        {conceptMark(c) ? <ConceptIcon concept={c} mark={conceptMark(c)} className="vd-concept-glyph" /> : <TopicIcon topic={v.topic} size={20} />}
                      </span>
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {/* topic, ages and length, in their own section after the concepts (owner, 2026-12-01) */}
            <section className="vd-sec">
              <h2 className="vd-h">Details</h2>
              <ul className="vd-chips" aria-label="Details">
                <li>
                  <a className="vd-chip-i vd-chip-link" href={topicHref(topic)}>
                    <TopicIcon topic={v.topic} size={18} />
                    {topic.name}
                  </a>
                </li>
                <li className="vd-chip-i">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0M12 12V9M12 6.5c-.9-.9-.9-2 0-3 .9 1 .9 2.1 0 3z" stroke="#c23d7d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {v.agesLabel}
                </li>
                <li className="vd-chip-i">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" stroke="#2e8e8a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {lengthWords(v.seconds)}
                </li>
              </ul>
            </section>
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
