"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { loadLiveLibrary } from "@/lib/videos/live";
import {
  AGE_GROUPS, LENGTHS, TOPICS, VIDEOS_HREF, WATCH_HREF, ageGroupLabel, lengthBand, topicById, topicHref,
  type LengthBand, type TopicId, type Video,
} from "@/lib/videos/model";
import { Shelves, VideoGrid, shelvesOf } from "./Shelves";
import { TopicIcon } from "./VideoCard";
import { Coco } from "../motion/CocoLive";

/**
 * The "All videos" section (owner-approved design, 2026-12-01): search, then Age and Length dropdowns in one row,
 * the topics as one sideways-scrolling row of chips (arrows on desktop, a swipe on phones), what's showing, then the
 * videos. On phones search is a button that opens a full-width field and hides the dropdowns until it's closed.
 *
 * The build's copy of the videos is in the page (`children`), so search engines and AI tools read every link; once
 * the live library arrives from CominiTube's Firestore, the section shows that instead, with the filters applied.
 * Topic chips are links to each topic's own page. Age and length ride along in the address (?age=2&len=short) so they
 * stay set from one page to the next; nothing is stored.
 */
type Props = {
  topic?: TopicId; // a topic's page; none = the main list
  counts: Record<string, number>; // the build's totals per topic, for the chips before the live library arrives
  children: ReactNode;
};

const PAGE = 24;

export function VideoBrowser({ topic, counts, children }: Props) {
  const [videos, setVideos] = useState<Video[] | null>(null);
  const [built, setBuilt] = useState<Record<string, string>>({});
  const [age, setAge] = useState<number | null>(null);
  const [len, setLen] = useState<LengthBand>("any");
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // the filters from the address, then the live library
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const a = Number(p.get("age"));
    if (p.get("age") !== null && a >= 0 && a < AGE_GROUPS.length) setAge(a);
    const l = p.get("len") as LengthBand | null;
    if (l && LENGTHS.some((x) => x.id === l)) setLen(l);
    loadLiveLibrary().then((lib) => setVideos(lib.videos)).catch(() => {}); // unreachable both ways: the build's copy stays
    fetch("/data/videos-built.json").then((r) => (r.ok ? r.json() : {})).then(setBuilt).catch(() => {});
  }, []);

  // keep age and length in the address so topic links carry them
  const query = useMemo(() => {
    const p = new URLSearchParams();
    if (age !== null) p.set("age", String(age));
    if (len !== "any") p.set("len", len);
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [age, len]);
  useEffect(() => {
    const url = `${window.location.pathname}${query}${window.location.hash}`;
    if (url !== `${window.location.pathname}${window.location.search}${window.location.hash}`) window.history.replaceState(null, "", url);
  }, [query]);
  useEffect(() => setShown(PAGE), [age, len, q, topic]);

  // the chip row's arrows show only where there's more to scroll to
  const measure = () => {
    const el = scroller.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  };
  useEffect(() => {
    measure();
    const el = scroller.current;
    // the current topic's chip starts in view
    el?.querySelector<HTMLElement>("[aria-current='page']")?.scrollIntoView({ block: "nearest", inline: "center" });
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const nudge = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * Math.max(240, (scroller.current.clientWidth ?? 600) * 0.7), behavior: "smooth" });

  useEffect(() => {
    if (searchOpen) field.current?.focus();
  }, [searchOpen]);

  const needle = q.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!videos) return null;
    return videos.filter(
      (v) =>
        (age === null || v.ages.includes(age)) &&
        (len === "any" || lengthBand(v.seconds) === len) &&
        (!needle || `${v.title} ${v.channel} ${v.summary} ${v.concepts.join(" ")} ${topicById(v.topic)?.name ?? ""}`.toLowerCase().includes(needle)),
    );
  }, [videos, age, len, needle]);

  const perTopic = useMemo(() => {
    if (!matches) return counts;
    const c: Record<string, number> = {};
    for (const v of matches) c[v.topic] = (c[v.topic] ?? 0) + 1;
    return c;
  }, [matches, counts]);
  const allCount = TOPICS.reduce((s, t) => s + (perTopic[t.id] ?? 0), 0);

  const hrefOf = (v: Video) => (built[v.id] ? `/resources/videos/${built[v.id]}/` : videos && Object.keys(built).length ? `${WATCH_HREF}?v=${encodeURIComponent(v.id)}` : `/resources/videos/${v.slug}/`);
  const here = topic ? topicById(topic) : undefined;
  const inTopic = matches && topic ? matches.filter((v) => v.topic === topic) : null;
  const total = here ? (perTopic[here.id] ?? 0) : allCount;

  const filtersOn = age !== null || len !== "any" || !!needle;
  const parts = [
    age !== null ? ` for ${ageGroupLabel(age).toLowerCase()}` : "",
    here ? ` in ${here.name}` : "",
    len !== "any" ? `, ${LENGTHS.find((l) => l.id === len)!.label.toLowerCase().replace(" min", " minutes")}` : "",
    needle ? ` matching “${q.trim()}”` : "",
  ].join("");
  const summary = total ? `Showing ${total.toLocaleString("en-IN")} video${total === 1 ? "" : "s"}${parts}` : `No videos${parts}`;

  // what goes in the results area
  let results: ReactNode = children;
  if (matches) {
    const list = here ? inTopic! : needle ? matches : null;
    if (!total) {
      results = (
        <div className="vd-empty">
          <Coco size={96} mood="happy" />
          <h3>No videos match all of these yet</h3>
          <p>Try another age or length{needle ? ", or other words" : ""}{here ? ", or see every topic" : ""}.</p>
          <button type="button" className="lab-btn lab-btn-white" onClick={() => { setAge(null); setLen("any"); setQ(""); }}>Clear filters</button>
        </div>
      );
    } else if (list) {
      results = (
        <>
          <VideoGrid videos={list.slice(0, shown)} hrefOf={hrefOf} showTopic={!here} />
          {list.length > shown ? (
            <div className="vd-more">
              <button type="button" className="lab-btn lab-btn-white" onClick={() => setShown((n) => n + PAGE)}>Show more videos</button>
              <span>Showing {shown} of {list.length.toLocaleString("en-IN")}</span>
            </div>
          ) : null}
        </>
      );
    } else {
      results = <Shelves shelves={shelvesOf(matches)} hrefOf={hrefOf} query={query} />;
    }
  }

  const Chevron = () => (
    <svg className="vd-select-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 9l6 6 6-6" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  return (
    <>
      <div className="vd-archive-head">
        <h2 className="lab-h2 vd-archive-title">{here ? here.name : "All videos"}</h2>
        <div className="vd-controls" data-open={searchOpen || undefined}>
          <button type="button" className="vd-iconbtn vd-search-open" aria-label="Search videos" onClick={() => setSearchOpen(true)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
          <label className="vd-search">
            <span className="vd-sr">Search videos</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" stroke="#6b6b6b" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <input ref={field} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, like “fractions” or “volcano”" enterKeyHint="search" />
          </label>
          <button type="button" className="vd-iconbtn vd-search-close" aria-label="Close search" onClick={() => { setSearchOpen(false); setQ(""); }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
          <label className="vd-select">
            <span className="vd-sr">Age</span>
            <select value={age === null ? "" : String(age)} onChange={(e) => setAge(e.target.value === "" ? null : Number(e.target.value))} data-set={age !== null || undefined}>
              <option value="">All ages</option>
              {AGE_GROUPS.map((g, i) => <option key={g.cohort} value={i}>{ageGroupLabel(i)}</option>)}
            </select>
            <Chevron />
          </label>
          <label className="vd-select">
            <span className="vd-sr">Length</span>
            <select value={len} onChange={(e) => setLen(e.target.value as LengthBand)} data-set={len !== "any" || undefined}>
              {LENGTHS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
            </select>
            <Chevron />
          </label>
        </div>
      </div>

      <nav className="vd-topics" aria-label="Topics">
        <button type="button" className="vd-iconbtn vd-topics-arrow" aria-label="Earlier topics" onClick={() => nudge(-1)} hidden={edges.start}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="vd-topics-row" ref={scroller} onScroll={measure} data-start={edges.start || undefined} data-end={edges.end || undefined}>
          <a className="vd-chip" href={`${VIDEOS_HREF}${query}#all-videos`} aria-current={!here ? "page" : undefined}>
            All topics <span className="vd-count">{allCount.toLocaleString("en-IN")}</span>
          </a>
          {TOPICS.map((t) => (
            <a key={t.id} className="vd-chip" href={`${topicHref(t)}${query}`} aria-current={here?.id === t.id ? "page" : undefined} data-empty={!perTopic[t.id] || undefined}>
              <TopicIcon topic={t.id} size={18} />
              {t.name} <span className="vd-count">{(perTopic[t.id] ?? 0).toLocaleString("en-IN")}</span>
            </a>
          ))}
        </div>
        <button type="button" className="vd-iconbtn vd-topics-arrow" aria-label="More topics" onClick={() => nudge(1)} hidden={edges.end}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </nav>

      <div className="vd-summary">
        <p aria-live="polite">{summary}</p>
        {filtersOn ? (
          <button type="button" className="lab-link vd-clear" onClick={() => { setAge(null); setLen("any"); setQ(""); }}>Clear filters</button>
        ) : null}
      </div>

      {/* no rise-in here: the cards are swapped for the live ones as the library arrives */}
      <div className="vd-results" data-no-reveal>{results}</div>
    </>
  );
}
