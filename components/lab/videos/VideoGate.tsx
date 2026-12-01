"use client";

import { useEffect, useState, type ReactNode } from "react";
import { loadLiveLibrary } from "@/lib/videos/live";
import { VIDEOS_HREF } from "@/lib/videos/model";

/**
 * The player, unless CominiTube has taken the video down since this page was built (an admin can remove a video at
 * any time; children shouldn't be able to play it from an old page). Checked against the live library once it
 * arrives; until then, and if it can't be read, the player stands.
 */
export function VideoGate({ id, children }: { id: string; children: ReactNode }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    let on = true;
    loadLiveLibrary()
      .then((lib) => { if (on && lib.live && !lib.videos.some((v) => v.id === id)) setGone(true); })
      .catch(() => {});
    return () => { on = false; };
  }, [id]);
  if (!gone) return <>{children}</>;
  return (
    <div className="vd-gone">
      <h2>This video isn&rsquo;t on the list any more</h2>
      <p>It was taken off after a check. There are plenty of others to choose from.</p>
      <a className="lab-btn lab-btn-white" href={VIDEOS_HREF}>See all videos</a>
    </div>
  );
}
