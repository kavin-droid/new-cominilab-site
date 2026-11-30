"use client";

import { useState } from "react";

/** the 11-character video id from any YouTube link (watch?v=, youtu.be/, /embed/, /shorts/) */
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}

/**
 * A YouTube video that loads only when asked: the video's own thumbnail with a play button, swapped for the player on
 * click, so a post with four videos doesn't pull in YouTube's player four times for every reader.
 *
 * Why referrerPolicy: the host (here.now) serves every page with "Referrer-Policy: no-referrer". An embed that sends
 * no Referer is refused by YouTube with "Error 153: video player configuration error", which is what the old blog
 * showed. The iframe's own referrerpolicy overrides the page policy for that one request, so YouTube sees our origin.
 */
export function YouTube({ url, title }: { url: string; title?: string }) {
  const id = youtubeId(url);
  const [on, setOn] = useState(false);
  if (!id) return null;
  const label = title || "YouTube video";
  return (
    <div className="bl-frame bl-video" data-no-reveal>
      {on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="bl-video-poster" onClick={() => setOn(true)} aria-label={`Play video: ${label}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
          <span className="bl-video-play" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          </span>
          <span className="bl-video-tag" aria-hidden="true">Play video</span>
        </button>
      )}
    </div>
  );
}
