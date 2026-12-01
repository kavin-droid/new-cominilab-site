"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A video's page plays its video as the page opens (owner, 2026-12-01), instead of waiting for a second click.
 *
 * The built page carries the thumbnail and play button (what search engines and link previews see, and what shows
 * for the moment before the player loads). In the browser the player replaces it at once and starts.
 * Browsers only let a video start with sound on its own when the visitor has already interacted with the site, so
 * it tries with sound first; if the browser holds it back, it starts muted and YouTube's own unmute button shows.
 *
 * The iframe is ours, with referrerpolicy set (here.now sends no Referer, which YouTube refuses with Error 153), and
 * YouTube's player script attaches to it to start it and check it started.
 */
type YTPlayer = { playVideo(): void; mute(): void; getPlayerState(): number };
type YTNamespace = { Player: new (el: HTMLIFrameElement, opts: { events: { onReady?: (e: { target: YTPlayer }) => void } }) => YTPlayer };
declare global {
  interface Window { YT?: YTNamespace; onYouTubeIframeAPIReady?: () => void }
}

let api: Promise<YTNamespace> | null = null;
function loadApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (api) return api;
  api = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); if (window.YT) resolve(window.YT); };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => { api = null; reject(new Error("YouTube player script")); };
    document.head.appendChild(s);
  });
  return api;
}

export function AutoPlayer({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // swap in the player as soon as the page runs
  useEffect(() => setOn(true), []);

  useEffect(() => {
    if (!on || !frame.current) return;
    let gone = false;
    let timer = 0;
    loadApi()
      .then((YT) => {
        if (gone || !frame.current) return;
        new YT.Player(frame.current, {
          events: {
            onReady: ({ target }) => {
              target.playVideo();
              // still not playing a moment later: the browser wants it muted to start on its own
              timer = window.setTimeout(() => {
                const s = target.getPlayerState();
                if (s !== 1 && s !== 3) { target.mute(); target.playVideo(); }
              }, 1500);
            },
          },
        });
      })
      .catch(() => {}); // the player still shows; a tap on it plays
    return () => { gone = true; window.clearTimeout(timer); };
  }, [on]);

  const origin = typeof window !== "undefined" ? encodeURIComponent(window.location.origin) : "";
  return (
    <div className="bl-frame bl-video" data-no-reveal>
      {on ? (
        <iframe
          ref={frame}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${origin}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="bl-video-poster" onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fetchPriority="high" decoding="async" />
          <span className="bl-video-play" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
