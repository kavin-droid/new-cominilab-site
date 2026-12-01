"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { loadLiveLibrary } from "@/lib/videos/live";
import {
  AGE_GROUPS, LENGTHS, TOPICS, VIDEOS_HREF, WATCH_HREF, ageGroupLabel, lengthBand, topicById, topicBySlug, topicHref,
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

/** age: a person (owner, 2026-12-01: was a birthday cake) */
const AgeIcon = ({ color = "#0d0d0d" }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

/** length: a clock */
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2" stroke="#0d0d0d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GridIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" stroke="#0d0d0d" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export function VideoBrowser({ topic: startTopic, counts, children }: Props) {
  // the topic shown: a chip changes it in place (owner, 2026-12-01), and the address follows it so it can be shared
  const [topic, setTopic] = useState<TopicId | undefined>(startTopic);
  const [videos, setVideos] = useState<Video[] | null>(null);
  const [built, setBuilt] = useState<Record<string, string>>({});
  const [age, setAge] = useState<number | null>(null);
  const [len, setLen] = useState<LengthBand>("any");
  const [q, setQ] = useState("");
  // phones and tablets: topics, search and length open in a sheet from the bottom (owner, 2026-12-01)
  const [sheet, setSheet] = useState<null | "topic" | "age" | "search" | "filter">(null);
  const [shown, setShown] = useState(PAGE);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const edge = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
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
    // (sideways only: scrollIntoView would also scroll the page down to the row on phones)
    const chip = el?.querySelector<HTMLElement>("[aria-current='page']");
    if (el && chip) el.scrollLeft = chip.offsetLeft - (el.clientWidth - chip.offsetWidth) / 2;
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const nudge = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * Math.max(240, (scroller.current.clientWidth ?? 600) * 0.7), behavior: "smooth" });

  // an open sheet: the page behind holds still, Escape closes it, search's field is ready to type in
  useEffect(() => {
    if (!sheet) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => e.key === "Escape" && setSheet(null);
    window.addEventListener("keydown", key);
    if (sheet === "search") window.setTimeout(() => field.current?.focus(), 60);
    return () => { root.style.overflow = prev; window.removeEventListener("keydown", key); };
  }, [sheet]);

  // the bar holds under the menu once the page scrolls past it (videos.css): a marker just above it says when
  useEffect(() => {
    const el = edge.current;
    if (!el) return;
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 68;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < navH + 1), { rootMargin: `-${navH + 1}px 0px 0px 0px` });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // back and forward move between topics the same way
  useEffect(() => {
    const onPop = () => {
      const m = window.location.pathname.match(/\/resources\/videos\/topic\/([^/]+)/);
      setTopic(m ? topicBySlug(m[1])?.id : undefined);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  /** a chip shows its topic here, without opening a new page; the chip stays a real link for search engines and for
   *  opening in a new tab */
  const pickTopic = (e: MouseEvent<HTMLAnchorElement>, id: TopicId | undefined) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    showTopic(id);
  };
  const showTopic = (id: TopicId | undefined) => {
    setSheet(null);
    if (id === topic) return;
    setTopic(id);
    const t = id ? topicById(id) : undefined;
    window.history.pushState(null, "", `${t ? topicHref(t) : VIDEOS_HREF}${query}`);
    document.title = t ? `${t.name} videos for children | CominiLab` : "Free learning videos for children | CominiLab";
    // back to the top of the list if it had scrolled past
    const sec = bar.current?.closest("section");
    if (sec && sec.getBoundingClientRect().top < 0) sec.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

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

  // what goes in the results area: the build's copy until the live library arrives (only for the topic the page
  // opened on; another topic waits for the library, a moment at most)
  let results: ReactNode = topic === startTopic ? children : <div className="vd-wait" aria-busy="true" />;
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
      <div className="vd-edge" ref={edge} aria-hidden="true" />
      <div className="vd-bar" ref={bar} data-stuck={stuck || undefined}>
      <div className="vd-archive-head">
        <h2 className="lab-h2 vd-archive-title">{here ? here.name : "All videos"}</h2>
        <div className="vd-controls">
          <label className="vd-search">
            <span className="vd-sr">Search videos</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" stroke="#6b6b6b" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, like “fractions” or “volcano”" enterKeyHint="search" />
          </label>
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
          <a className="vd-chip" href={`${VIDEOS_HREF}${query}#all-videos`} aria-current={!here ? "page" : undefined} onClick={(e) => pickTopic(e, undefined)}>
            All topics <span className="vd-count">{allCount.toLocaleString("en-IN")}</span>
          </a>
          {TOPICS.map((t) => (
            <a key={t.id} className="vd-chip" href={`${topicHref(t)}${query}`} aria-current={here?.id === t.id ? "page" : undefined} data-empty={!perTopic[t.id] || undefined} onClick={(e) => pickTopic(e, t.id)}>
              <TopicIcon topic={t.id} size={18} />
              {t.name} <span className="vd-count">{(perTopic[t.id] ?? 0).toLocaleString("en-IN")}</span>
            </a>
          ))}
        </div>
        <button type="button" className="vd-iconbtn vd-topics-arrow" aria-label="More topics" onClick={() => nudge(1)} hidden={edges.end}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </nav>

      {/* phones and tablets: one row. Topic, search and length open a sheet; age stays a dropdown */}
      <div className="vd-mrow">
        <button type="button" className="vd-mbtn vd-mtopic" data-set={here ? true : undefined} onClick={() => setSheet("topic")} aria-haspopup="dialog">
          {here ? <TopicIcon topic={here.id} size={18} /> : <GridIcon />}
          <span>{here ? here.name : "All topics"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="vd-mbtn vd-mage" aria-label={age !== null ? `Age: ${ageGroupLabel(age)}` : "Age: all ages"} data-set={age !== null || undefined} onClick={() => setSheet("age")} aria-haspopup="dialog">
          <AgeIcon />
          <span>{age === null ? "All" : `${AGE_GROUPS[age].from}–${AGE_GROUPS[age].to}`}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="#0d0d0d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button type="button" className="vd-mbtn vd-micon" aria-label={needle ? `Search: ${q.trim()}` : "Search videos"} data-set={needle ? true : undefined} onClick={() => setSheet("search")} aria-haspopup="dialog">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
        <button type="button" className="vd-mbtn vd-micon" aria-label={len !== "any" ? `Length: ${LENGTHS.find((l) => l.id === len)!.label}` : "Filter by length"} data-set={len !== "any" || undefined} onClick={() => setSheet("filter")} aria-haspopup="dialog">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7h10M17 7h4M3 17h4M11 17h10M15 5v4M9 15v4" stroke="#0d0d0d" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
      </div>
      </div>

      {sheet ? (
        <>
          <div className="vd-sheet-scrim" onClick={() => setSheet(null)} aria-hidden="true" />
          <div className="vd-sheet" role="dialog" aria-modal="true" aria-labelledby="vd-sheet-title">
            <div className="vd-sheet-head">
              <h3 id="vd-sheet-title">
                {sheet === "age" ? <AgeIcon /> : sheet === "filter" ? <ClockIcon /> : null}
                {sheet === "topic" ? "Topics" : sheet === "age" ? "Age" : sheet === "search" ? "Search videos" : "Length"}
              </h3>
              <button type="button" className="vd-iconbtn" aria-label="Close" onClick={() => setSheet(null)}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="#0d0d0d" strokeWidth="2.4" strokeLinecap="round" /></svg>
              </button>
            </div>
            {sheet === "topic" ? (
              <div className="vd-sheet-list">
                <button type="button" className="vd-sheet-opt" aria-pressed={!here} onClick={() => showTopic(undefined)}>
                  <GridIcon /> <span>All topics</span> <span className="vd-count">{allCount.toLocaleString("en-IN")}</span>
                </button>
                {TOPICS.map((t) => (
                  <button key={t.id} type="button" className="vd-sheet-opt" aria-pressed={here?.id === t.id} data-empty={!perTopic[t.id] || undefined} onClick={() => showTopic(t.id)}>
                    <TopicIcon topic={t.id} size={20} /> <span>{t.name}</span> <span className="vd-count">{(perTopic[t.id] ?? 0).toLocaleString("en-IN")}</span>
                  </button>
                ))}
              </div>
            ) : sheet === "age" ? (
              <div className="vd-sheet-body">
                <div className="vd-sheet-list">
                  <button type="button" className="vd-sheet-opt" aria-pressed={age === null} onClick={() => setAge(null)}>
                    <span>All ages</span>
                  </button>
                  {AGE_GROUPS.map((g, i) => (
                    <button key={g.cohort} type="button" className="vd-sheet-opt" aria-pressed={age === i} onClick={() => setAge(i)}>
                      <span>{ageGroupLabel(i)}</span>
                    </button>
                  ))}
                </div>
                <div className="vd-sheet-actions">
                  {age !== null ? <button type="button" className="lab-link vd-clear" onClick={() => setAge(null)}>Clear</button> : <span />}
                  <button type="button" className="lab-btn lab-btn-teal" onClick={() => setSheet(null)}>Show {total.toLocaleString("en-IN")} video{total === 1 ? "" : "s"}</button>
                </div>
              </div>
            ) : sheet === "search" ? (
              <div className="vd-sheet-body">
                <label className="vd-search vd-sheet-search">
                  <span className="vd-sr">Search videos</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 20 20" stroke="#6b6b6b" strokeWidth="2.2" strokeLinecap="round" /></svg>
                  <input ref={field} type="search" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") setSheet(null); }} placeholder="Like “fractions” or “volcano”" enterKeyHint="search" />
                </label>
                <div className="vd-sheet-actions">
                  {needle ? <button type="button" className="lab-link vd-clear" onClick={() => setQ("")}>Clear</button> : <span />}
                  <button type="button" className="lab-btn lab-btn-teal" onClick={() => setSheet(null)}>Show {total.toLocaleString("en-IN")} video{total === 1 ? "" : "s"}</button>
                </div>
              </div>
            ) : (
              <div className="vd-sheet-body">
                <div className="vd-sheet-list">
                  {LENGTHS.map((l) => (
                    <button key={l.id} type="button" className="vd-sheet-opt" aria-pressed={len === l.id} onClick={() => setLen(l.id)}>
                      <span>{l.label}</span>
                    </button>
                  ))}
                </div>
                <div className="vd-sheet-actions">
                  {len !== "any" ? <button type="button" className="lab-link vd-clear" onClick={() => setLen("any")}>Clear</button> : <span />}
                  <button type="button" className="lab-btn lab-btn-teal" onClick={() => setSheet(null)}>Show {total.toLocaleString("en-IN")} video{total === 1 ? "" : "s"}</button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : null}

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
