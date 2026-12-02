"use client";

import { useEffect, useState } from "react";

/**
 * A video's player, ready to play with one tap (owner, 2026-12-02: no autoplay).
 *
 * YouTube's rules (Developer Policies III.E.4.b and III.E.4.j) ask child-directed sites to turn off tracking for
 * made-for-kids videos and suggest not autoplaying, so no viewing data is shared before someone presses play; and
 * YouTube does not count autoplayed embeds as views, which costs the creator. So the player loads when the page runs,
 * without autoplay, and the person presses YouTube's own play button once.
 *
 * The built page carries the thumbnail (what search engines and link previews see, and the moment before the player
 * loads). The iframe is youtube-nocookie.com with referrerpolicy set (here.now sends no Referer, which YouTube
 * refuses with Error 153).
 */
export function AutoPlayer({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(true), []);
  return (
    <div className="bl-frame bl-video" data-no-reveal>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`}
          title={title}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <span className="bl-video-poster" aria-hidden="true">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fetchPriority="high" decoding="async" />
        </span>
      )}
    </div>
  );
}
