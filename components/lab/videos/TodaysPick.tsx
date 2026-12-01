"use client";

import { useEffect, useState } from "react";
import { clock, dayIndex, indiaDay, thumbOf, topicById, videoHref, type DayPick } from "@/lib/videos/model";

/**
 * The list page's featured video, "Today's pick" (owner, 2026-12-01): a different one each day, the same for everyone
 * that day (the day in India). The page is built with the build day's pick, so search engines read a real video
 * there; in the browser the card shows the day's pick, held back for the moment it takes to choose so it never flips.
 */
export function TodaysPick({ pool, buildIndex }: { pool: DayPick[]; buildIndex: number }) {
  const [i, setI] = useState(buildIndex);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setI(dayIndex(indiaDay(), pool.length));
    setReady(true);
  }, [pool.length]);
  const v = pool[i];
  if (!v) return null;
  return (
    <div className="vd-featured" data-wait={!ready || undefined}>
      <span className="lab-note vd-featured-note">Today&rsquo;s pick</span>
      <a className="vd-card vd-card-big" href={videoHref(v)}>
        <span className="vd-card-pic">
          <img src={thumbOf(v.id, "hq")} alt="" width={480} height={270} fetchPriority="high" />
          <span className="vd-dur">{clock(v.seconds)}</span>
        </span>
        <span className="vd-card-text">
          <span className="vd-card-meta">{topicById(v.topic)?.name} · {v.agesLabel} · {v.channel}</span>
          <h2 className="vd-card-title" title={v.title}>{v.title}</h2>
          {v.summary ? <span className="vd-card-dek">{v.summary}</span> : null}
        </span>
      </a>
    </div>
  );
}
