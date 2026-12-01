// The Videos pages' data (owner, 2026-12-01): CominiTube's published library, read as it is and tidied here for the
// site. Shared by the build (lib/videos/data.ts, from the saved copy) and the browser (lib/videos/live.ts, from
// Firestore), so a video looks and links the same either way. No Node or browser APIs in this file.

/** one video as CominiTube publishes it (its short keys; see cominiTube web/src/types.ts) */
export type RawVideo = {
  id: string;
  t: string; // title
  c: string; // channel
  cid?: string;
  d: number; // seconds
  topic: string;
  cohorts: string[];
  summary?: string;
  pub?: string; // upload date, YYYY-MM-DD
  m?: number; // how many times it was recommended
  con?: string[]; // concepts it supports
  tp?: boolean; // recommended by a real teacher or parent
  rank?: number;
};
export type RawLibrary = { updateTime?: string | null; generatedAt?: string | null; videos: RawVideo[] };

export type Video = {
  id: string;
  slug: string;
  title: string;
  channel: string;
  seconds: number;
  topic: TopicId;
  ages: number[]; // age-group indexes into AGE_GROUPS, ascending
  agesLabel: string; // "Ages 4–7"
  summary: string;
  pub: string | null;
  recs: number;
  concepts: string[];
  teacherPick: boolean;
  rank: number;
};

// ---------- topics: CominiTube's eleven, in its order, with the site's address and colours ----------
export type TopicId = "reading" | "writing" | "numbers" | "shapes" | "living" | "science" | "space" | "make" | "art" | "world" | "body";
export type Topic = { id: TopicId; slug: string; name: string; tint: string; ink: string; icon: string };
export const TOPICS: Topic[] = [
  { id: "reading", slug: "stories", name: "Stories", tint: "#f0ecff", ink: "#6a4fd6", icon: "M3 5.5h6.5A2.5 2.5 0 0 1 12 8v12a2 2 0 0 0-2-2H3zM21 5.5h-6.5A2.5 2.5 0 0 0 12 8v12a2 2 0 0 1 2-2h7z" },
  { id: "writing", slug: "words", name: "Words", tint: "#fff1e0", ink: "#b8621b", icon: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3" },
  { id: "numbers", slug: "numbers", name: "Numbers", tint: "#e8f7f6", ink: "#2e8e8a", icon: "M9 4 7 20M17 4l-2 16M4 9h16M3 15h16" },
  { id: "shapes", slug: "shapes", name: "Shapes", tint: "#ffeef6", ink: "#c23d7d", icon: "M7 3l4.5 7.5h-9zM17.5 14.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM4 14h7v7H4z" },
  { id: "living", slug: "living-things", name: "Living things", tint: "#e9f3d6", ink: "#4c7a24", icon: "M5 20c0-9 6-15 15-15 0 9-6 15-15 15zM5 20l8-8" },
  { id: "science", slug: "science", name: "Science", tint: "#fff9db", ink: "#8a6d00", icon: "M9 3h6M10 3v6.5L4.8 18.2A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.8L14 9.5V3M7.2 15h9.6" },
  { id: "space", slug: "earth-and-space", name: "Earth & space", tint: "#e6f1fb", ink: "#2f6fa8", icon: "M12 18.5a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM2.5 15.5c1.5 2.5 17-3.5 19-8" },
  { id: "make", slug: "make-and-build", name: "Make & build", tint: "#f3ede4", ink: "#8a5a2b", icon: "M3.5 13.5h7v7h-7zM13.5 13.5h7v7h-7zM8.5 3.5h7v7h-7z" },
  { id: "art", slug: "art-and-music", name: "Art & music", tint: "#fde8e4", ink: "#c0492f", icon: "M9 18V5.5l11-2V16M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" },
  { id: "world", slug: "people-and-places", name: "People & places", tint: "#eaf4ec", ink: "#2f7a4f", icon: "M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" },
  { id: "body", slug: "my-body", name: "My body", tint: "#fdebf0", ink: "#b03a5b", icon: "M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z" },
];
export const topicById = (id: string) => TOPICS.find((t) => t.id === id);
export const topicBySlug = (slug: string) => TOPICS.find((t) => t.slug === slug);

// ---------- age groups: CominiTube's six groups, shown by age only (the school names stay in CominiTube) ----------
export const AGE_GROUPS = [
  { cohort: "bombils", from: 2, to: 4 },
  { cohort: "batatas", from: 4, to: 5 },
  { cohort: "3b1", from: 5, to: 6 },
  { cohort: "bigkids1", from: 6, to: 7 },
  { cohort: "bigkids2", from: 7, to: 9 },
  { cohort: "bigkids3", from: 9, to: 12 },
];
export const ageGroupLabel = (i: number) => `Ages ${AGE_GROUPS[i].from}–${AGE_GROUPS[i].to}`;

// ---------- length bands, as the filter offers them ----------
export type LengthBand = "any" | "short" | "medium" | "long" | "xl";
export const LENGTHS: { id: LengthBand; label: string }[] = [
  { id: "any", label: "Any length" },
  { id: "short", label: "Under 4 min" },
  { id: "medium", label: "4 to 10 min" },
  { id: "long", label: "10 to 20 min" },
  { id: "xl", label: "Over 20 min" },
];
export function lengthBand(seconds: number): Exclude<LengthBand, "any"> {
  const m = seconds / 60;
  return m < 4 ? "short" : m < 10 ? "medium" : m < 20 ? "long" : "xl";
}

// ---------- tidying ----------
const LANGS = "hindi|italian|nepali|english|bengali|bangla|marathi|tamil|telugu|kannada|gujarati|punjabi|urdu|spanish|french|german";

/**
 * A title fit for the site. CominiTube keeps YouTube's titles as they are, e.g. "How Does A Seed Become A Plant? |
 * Backyard Science | SciShow Kids"; the site drops the series and channel tails, emoji, TED-Ed's speaker names,
 * Arvind Gupta's language tags and Crash Course episode numbers.
 */
export function tidyTitle(title: string, channel: string): string {
  let t = title.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, "");
  t = t.split(/\s+\|\|?\s+/)[0];
  if (/ted-?ed/i.test(channel)) t = t.replace(/\s+-\s+[^-]+$/, "");
  t = t.replace(new RegExp(`\\s+-\\s+(${LANGS})(\\s+-\\s+arvind gupta)?$`, "i"), "");
  t = t.replace(/\s+-\s+arvind gupta$/i, "");
  t = t.replace(/:?\s*Crash Course Kids\s*#[\d.]+$/i, "");
  // the channel's own name at the end ("… - FreeSchool", "…: Crash Course Kids Literature #4"; owner, 2026-12-01)
  const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]/g, "");
  const ch = norm(channel);
  for (let k = 0; k < 2 && ch.length >= 3; k++) {
    const m = t.match(/^(.*\S)\s*(?:\s[-–]\s|:\s)\s*([^-–:]+?)\s*$/);
    if (!m || m[1].length < 3) break;
    const tail = norm(m[2]);
    if (tail && (tail === ch || (ch.length >= 4 && tail.includes(ch)) || (tail.length >= 5 && ch.includes(tail)))) t = m[1];
    else break;
  }
  t = t.replace(/\s+/g, " ").trim().replace(/[\s:,-]+$/, "");
  if (t && t === t.toLowerCase()) t = t[0].toUpperCase() + t.slice(1);
  return t || title.trim();
}

/** the page address of a video: its title in plain words, then its YouTube id so it never changes or clashes */
export function videoSlug(title: string, id: string): string {
  const words = title
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const short = words.length > 60 ? words.slice(0, words.lastIndexOf("-", 60) > 20 ? words.lastIndexOf("-", 60) : 60) : words;
  return `${short || "video"}-${id}`;
}

export function toVideo(r: RawVideo): Video | null {
  const topic = topicById(r.topic);
  if (!r.id || !r.t || !topic) return null;
  const ages = (r.cohorts ?? []).map((c) => AGE_GROUPS.findIndex((g) => g.cohort === c)).filter((i) => i >= 0).sort((a, b) => a - b);
  if (!ages.length) return null;
  const title = tidyTitle(r.t, r.c ?? "");
  return {
    id: r.id,
    slug: videoSlug(title, r.id),
    title,
    channel: (r.c ?? "").replace(/\s+-\s+Kids Songs$/i, "").trim(),
    seconds: Math.max(0, Math.round(r.d ?? 0)),
    topic: topic.id,
    ages,
    agesLabel: `Ages ${AGE_GROUPS[ages[0]].from}–${AGE_GROUPS[ages[ages.length - 1]].to}`,
    summary: (r.summary ?? "").trim(),
    pub: r.pub ?? null,
    recs: r.m ?? 0,
    concepts: r.con ?? [],
    teacherPick: !!r.tp,
    rank: r.rank ?? 0,
  };
}

/** every video the site can show, best first (CominiTube's rank) */
export function toVideos(lib: RawLibrary): Video[] {
  const seen = new Set<string>();
  const out: Video[] = [];
  for (const r of lib.videos ?? []) {
    if (seen.has(r.id)) continue;
    const v = toVideo(r);
    if (v) {
      seen.add(r.id);
      out.push(v);
    }
  }
  return out.sort((a, b) => b.rank - a.rank || a.title.localeCompare(b.title));
}

// ---------- labels ----------
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
export function lengthWords(s: number) {
  const m = Math.floor(s / 60), r = s % 60;
  return m ? (r ? `${m} min ${r} s` : `${m} min`) : `${r} s`;
}
/** ISO 8601 duration for structured data, e.g. PT7M44S */
export const isoDuration = (s: number) => `PT${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}H` : ""}${Math.floor((s % 3600) / 60)}M${s % 60}S`;
export const thumbOf = (id: string, size: "hq" | "mq" = "hq") => `https://i.ytimg.com/vi/${id}/${size}default.jpg`;
export const videoHref = (v: Pick<Video, "slug">) => `/resources/videos/${v.slug}/`;
export const topicHref = (t: Pick<Topic, "slug">) => `/resources/videos/topic/${t.slug}/`;
export const VIDEOS_HREF = "/resources/videos/";
export const WATCH_HREF = "/resources/videos/watch/";

/** the closest videos to this one: same topic, ages that overlap, best first */
export function moreLike(v: Video, all: Video[], n = 4): Video[] {
  const overlap = (o: Video) => o.ages.some((a) => v.ages.includes(a));
  const same = all.filter((o) => o.id !== v.id && o.topic === v.topic);
  return [...same.filter(overlap), ...same.filter((o) => !overlap(o))].slice(0, n);
}

/** a small number from a string, the same everywhere (for the daily pick) */
function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

/**
 * Today's pick on the list page (owner, 2026-12-01): a different video each day, the same for everyone that day.
 * Drawn from a pool of well-liked videos that have a summary and suit ages 4 to 7 (CominiLab's children), up to twelve
 * per topic, in a fixed shuffled order so the topics take turns.
 */
export type DayPick = Pick<Video, "id" | "slug" | "title" | "channel" | "seconds" | "topic" | "agesLabel" | "summary">;
export function dailyPool(all: Video[]): DayPick[] {
  const pool = TOPICS.flatMap((t) => all.filter((v) => v.topic === t.id && v.summary && v.ages.some((a) => a >= 1 && a <= 3)).slice(0, 12));
  return pool
    .sort((a, b) => hash(a.id) - hash(b.id))
    .map(({ id, slug, title, channel, seconds, topic, agesLabel, summary }) => ({ id, slug, title, channel, seconds, topic, agesLabel, summary }));
}
/** the day in India, as YYYY-MM-DD */
export const indiaDay = (d = new Date()) => new Date(d.getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
/** which of the pool is today's: one step through it per day */
export const dayIndex = (day: string, n: number) => (n ? Math.floor(Date.parse(`${day}T00:00:00Z`) / 86400000) % n : 0);

/** the featured video on the list page: the best teacher pick for CominiLab's ages (5 to 7), else the best video */
export function featured(all: Video[]): Video | undefined {
  return all.find((v) => v.teacherPick && v.ages.some((a) => a === 2 || a === 3) && v.summary) ?? all[0];
}
