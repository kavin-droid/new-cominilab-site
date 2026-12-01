// The Videos pages (owner, 2026-12-01): CominiTube's library in the CominiLab look, under Resources in the menu.
// Routes: app/resources/videos (the list), .../topic/[topic] (one topic), .../[slug] (one video), .../watch (videos
// newer than the build). Every page is built from the saved copy of the library, so search engines and AI tools read
// it whole; in the browser the live library takes over (components/lab/videos/VideoBrowser.tsx, VideoGate.tsx).
import { getAllVideos } from "@/lib/videos/data";
import { AGE_GROUPS, TOPICS, VIDEOS_HREF, clock, featured, isoDuration, moreLike, thumbOf, topicById, topicHref, videoHref, type Topic, type Video } from "@/lib/videos/model";
import { SITE_URL } from "@/lib/lab/meta";
import { JsonLd } from "@/components/lab/JsonLd";
import { Shelves, VideoGrid, shelvesOf } from "@/components/lab/videos/Shelves";
import { VideoBrowser } from "@/components/lab/videos/VideoBrowser";
import { SignInCard, VideoPageBody } from "@/components/lab/videos/VideoPage";
import "../blog/blog.css";
import "./videos.css";

const ArrowDown = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 4v15M5 12l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="square" />
  </svg>
);
const ArrowLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const fmt = (n: number) => n.toLocaleString("en-IN");
const countsOf = (videos: Video[]) => Object.fromEntries(TOPICS.map((t) => [t.id, videos.filter((v) => v.topic === t.id).length]));
/** "ages 2 to 12" for a set of videos */
function agesSpan(videos: Video[]) {
  const all = videos.flatMap((v) => v.ages);
  if (!all.length) return "";
  return `ages ${AGE_GROUPS[Math.min(...all)].from} to ${AGE_GROUPS[Math.max(...all)].to}`;
}


const abs = (p: string) => `${SITE_URL}${p}`;

/** /resources/videos */
export function VideosList() {
  const all = getAllVideos();
  const top = featured(all);
  const picks = all.filter((v) => v.teacherPick).length;
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Videos worth watching",
          description: `Short videos for children, ${agesSpan(all)}, hand-picked by the educators at Comini and loved by the children in our classrooms. Free to watch.`,
          url: abs(VIDEOS_HREF),
          isPartOf: { "@type": "WebSite", name: "CominiLab", url: abs("/") },
          hasPart: TOPICS.map((t) => ({ "@type": "CollectionPage", name: `${t.name} videos`, url: abs(topicHref(t)) })),
        }}
      />
      {/* the opening: heading beside one featured video, like the blog's newest post */}
      <section className="vd-hero">
        <div className="lab-wrap vd-hero-in">
          <div className="vd-hero-copy">
            <h1 className="lab-h1">
              Videos worth <span className="lab-mark">watching</span>
            </h1>
            <p className="lab-lede">Hand-picked by the educators at Comini, and loved by the children in our classrooms. Short videos for {agesSpan(all)}, free to watch.</p>
            <p className="vd-stats">
              <span><b>{fmt(all.length)}</b> videos</span>
              <span><b>{TOPICS.length}</b> topics</span>
              <span><b>{fmt(picks)}</b> top picks</span>
            </p>
            <a href="#all-videos" className="lab-btn lab-btn-white vd-browse vd-browse-wide">Browse all videos <ArrowDown /></a>
          </div>
          {top ? (
            <div className="vd-featured">
              {top.teacherPick ? <span className="lab-note vd-featured-note">Top pick</span> : null}
              <a className="vd-card vd-card-big" href={videoHref(top)}>
                <span className="vd-card-pic">
                  <img src={thumbOf(top.id, "hq")} alt="" width={480} height={270} fetchPriority="high" />
                  <span className="vd-dur">{clock(top.seconds)}</span>
                </span>
                <span className="vd-card-text">
                  <span className="vd-card-meta">{topicById(top.topic)?.name} · {top.agesLabel} · {top.channel}</span>
                  <h2 className="vd-card-title">{top.title}</h2>
                  {top.summary ? <span className="vd-card-dek">{top.summary}</span> : null}
                </span>
              </a>
            </div>
          ) : null}
          <a href="#all-videos" className="lab-btn lab-btn-white vd-browse vd-browse-narrow">Browse all videos <ArrowDown /></a>
        </div>
      </section>

      <section className="vd-archive" id="all-videos">
        <div className="lab-wrap">
          <VideoBrowser counts={countsOf(all)}>
            <Shelves shelves={shelvesOf(all)} hrefOf={videoHref} />
          </VideoBrowser>
        </div>
      </section>

      <SignInCard />
    </main>
  );
}

/** /resources/videos/topic/<topic> */
export function VideosTopic({ topic }: { topic: Topic }) {
  const all = getAllVideos();
  const mine = all.filter((v) => v.topic === topic.id);
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${topic.name} videos for children`,
          url: abs(topicHref(topic)),
          isPartOf: { "@type": "CollectionPage", name: "Videos worth watching", url: abs(VIDEOS_HREF) },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: mine.length,
            itemListElement: mine.slice(0, 100).map((v, i) => ({ "@type": "ListItem", position: i + 1, url: abs(videoHref(v)), name: v.title })),
          },
        }}
      />
      <section className="vd-topic-hero">
        <div className="lab-wrap vd-topic-hero-in">
          <a href={VIDEOS_HREF} className="lab-link vd-back"><ArrowLeft /> All videos</a>
          <h1 className="lab-h1 vd-topic-h1">
            {topic.name} <span className="lab-mark">videos</span>
          </h1>
          <p className="lab-lede">
            {fmt(mine.length)} short videos for children, {agesSpan(mine)}, hand-picked by the educators at Comini and loved by the children in our classrooms. Free to watch.
          </p>
        </div>
      </section>
      <section className="vd-archive" id="all-videos">
        <div className="lab-wrap">
          <VideoBrowser topic={topic.id} counts={countsOf(all)}>
            <VideoGrid videos={mine} hrefOf={videoHref} capped />
          </VideoBrowser>
        </div>
      </section>
      <SignInCard />
    </main>
  );
}

/** /resources/videos/<slug> */
export function VideosVideo({ v }: { v: Video }) {
  const all = getAllVideos();
  const topic = topicById(v.topic)!;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: v.title,
          description: v.summary || `${v.title}, from ${v.channel}. A video about ${topic.name.toLowerCase()} for children, ${v.agesLabel.toLowerCase()}.`,
          thumbnailUrl: [thumbOf(v.id, "hq"), thumbOf(v.id, "mq")],
          ...(v.pub ? { uploadDate: v.pub } : {}),
          duration: isoDuration(v.seconds),
          embedUrl: `https://www.youtube.com/embed/${v.id}`,
          url: abs(videoHref(v)),
          isFamilyFriendly: true,
          inLanguage: "en",
          genre: topic.name,
          ...(v.concepts.length ? { keywords: v.concepts.join(", ") } : {}),
          author: { "@type": "Organization", name: v.channel },
          typicalAgeRange: v.agesLabel.replace(/^Ages /, "").replace("–", "-"),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Videos", item: abs(VIDEOS_HREF) },
            { "@type": "ListItem", position: 2, name: topic.name, item: abs(topicHref(topic)) },
            { "@type": "ListItem", position: 3, name: v.title, item: abs(videoHref(v)) },
          ],
        }}
      />
      <VideoPageBody v={v} more={moreLike(v, all)} hrefOf={videoHref} />
    </>
  );
}
