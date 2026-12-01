// A video in the blog's library-card style (owner-approved design, 2026-12-01): the thumbnail in a white margin with
// its length, then ages and channel, then the title. Desktop: picture on top, a "Top pick" note (owner, 2026-12-01: was "Teacher pick") stuck on the
// corner. Phones and tablets: picture on the left, the note as a small tag beside the ages (videos.css).
// Plain markup: the build renders it into the page, and the browser renders the same card from the live library.
import { clock, thumbOf, topicById, type Video } from "@/lib/videos/model";

export function TopicIcon({ topic, size = 22, stroke = 2 }: { topic: string; size?: number; stroke?: number }) {
  const t = topicById(topic);
  if (!t) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={t.icon} stroke={t.ink} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TopicBadge({ topic, size = 40 }: { topic: string; size?: number }) {
  const t = topicById(topic);
  if (!t) return null;
  return (
    <span className="vd-badge" style={{ width: size, height: size, background: t.tint }}>
      <TopicIcon topic={topic} size={Math.round(size * 0.55)} />
    </span>
  );
}

export function VideoCard({ v, href, heading = 3, showTopic = false }: { v: Video; href: string; heading?: 2 | 3 | 4; showTopic?: boolean }) {
  const H = `h${heading}` as "h2" | "h3" | "h4";
  const topic = topicById(v.topic);
  return (
    <a className="vd-card" href={href}>
      <span className="vd-card-pic">
        <img src={thumbOf(v.id, "mq")} alt="" width={320} height={180} loading="lazy" decoding="async" />
        <span className="vd-dur">{clock(v.seconds)}</span>
      </span>
      {v.teacherPick ? <span className="vd-card-note" aria-hidden="true">Top pick</span> : null}
      <span className="vd-card-text">
        <span className="vd-card-meta">
          {v.teacherPick ? <span className="vd-card-tag">Top pick</span> : null}
          {showTopic && topic ? `${topic.name} · ` : ""}
          {v.agesLabel}
          <span className="vd-card-ch"> · {v.channel}</span>
        </span>
        <H className="vd-card-title" title={v.title}>{v.title}</H>
        <span className="vd-card-ch2">{v.channel}</span>
      </span>
    </a>
  );
}
