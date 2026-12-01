"use client";

import { useEffect, useState } from "react";
import { loadLiveLibrary } from "@/lib/videos/live";
import { VIDEOS_HREF, WATCH_HREF, moreLike, type Video } from "@/lib/videos/model";
import { VideoPageBody } from "./VideoPage";

/**
 * /resources/videos/watch/?v=<id>: a video CominiTube published after this site was built, so it has no page of its
 * own yet (owner, 2026-12-01: "hybrid"). Reads it from the live library and shows the same page a built video gets.
 * A video that does have its own page is sent there.
 */
export function WatchNew() {
  const [state, setState] = useState<{ v: Video; more: Video[]; built: Record<string, string> } | "loading" | "missing">("loading");
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("v") ?? "";
    Promise.all([loadLiveLibrary(), fetch("/data/videos-built.json").then((r) => (r.ok ? r.json() : {})).catch(() => ({}))])
      .then(([lib, built]: [{ videos: Video[] }, Record<string, string>]) => {
        if (built[id]) {
          window.location.replace(`/resources/videos/${built[id]}/`);
          return;
        }
        const v = lib.videos.find((x) => x.id === id);
        if (!v) return setState("missing");
        document.title = `${v.title} | CominiLab`;
        setState({ v, more: moreLike(v, lib.videos), built });
      })
      .catch(() => setState("missing"));
  }, []);

  if (state === "loading") return <main className="vd-watch-wait" aria-busy="true" />;
  if (state === "missing") {
    return (
      <main className="lab-wrap vd-watch-missing">
        <h1 className="lab-h2">We couldn&rsquo;t find that video</h1>
        <p className="lab-lede">It may have been taken off the list. There are plenty of others to choose from.</p>
        <a className="lab-btn lab-btn-white" href={VIDEOS_HREF}>See all videos</a>
      </main>
    );
  }
  const { v, more, built } = state;
  const hrefOf = (x: Video) => (built[x.id] ? `/resources/videos/${built[x.id]}/` : `${WATCH_HREF}?v=${encodeURIComponent(x.id)}`);
  return <VideoPageBody v={v} more={more} hrefOf={hrefOf} />;
}
