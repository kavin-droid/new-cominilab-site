// The two ways the Videos pages lay out videos (plain markup, used by the build and by the browser alike):
//  - Shelves: with no topic picked, one shelf per topic, four videos each and a "See all" link to the topic's page.
//  - VideoGrid: one topic's videos (or search results) in a grid.
import { TOPICS, topicHref, type Topic, type Video } from "@/lib/videos/model";
import { TopicBadge, VideoCard } from "./VideoCard";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export type Shelf = { topic: Topic; total: number; videos: Video[] };

/** shelves from a list of videos (already filtered), four per topic */
export function shelvesOf(videos: Video[], per = 4): Shelf[] {
  return TOPICS.map((topic) => {
    const all = videos.filter((v) => v.topic === topic.id);
    return { topic, total: all.length, videos: all.slice(0, per) };
  }).filter((s) => s.total > 0);
}

export function Shelves({ shelves, hrefOf, query = "" }: { shelves: Shelf[]; hrefOf: (v: Video) => string; query?: string }) {
  return (
    <div className="vd-shelves">
      {shelves.map((s) => (
        <section key={s.topic.id} className="vd-shelf" aria-labelledby={`vd-shelf-${s.topic.id}`}>
          <div className="vd-shelf-head">
            <h3 id={`vd-shelf-${s.topic.id}`} className="vd-shelf-title">
              <TopicBadge topic={s.topic.id} />
              {s.topic.name}
            </h3>
            <a className="lab-link vd-seeall" href={`${topicHref(s.topic)}${query}`}>
              {/* one text run, so the underline runs unbroken under "See all 166" */}
              <span>See all<span className="vd-seeall-n"> {s.total.toLocaleString("en-IN")}</span></span> <Arrow />
            </a>
          </div>
          <ul className="vd-grid">
            {s.videos.map((v) => (
              <li key={v.id}>
                <VideoCard v={v} href={hrefOf(v)} heading={4} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function VideoGrid({ videos, hrefOf, capped = false, showTopic = false }: { videos: Video[]; hrefOf: (v: Video) => string; capped?: boolean; showTopic?: boolean }) {
  return (
    <ul className={`vd-grid vd-grid-list${capped ? " vd-grid-capped" : ""}`}>
      {videos.map((v) => (
        <li key={v.id}>
          <VideoCard v={v} href={hrefOf(v)} showTopic={showTopic} />
        </li>
      ))}
    </ul>
  );
}
