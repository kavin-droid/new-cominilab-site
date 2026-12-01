"use client";

// The library as CominiTube has it right now, read in the browser (owner, 2026-12-01: the site shares CominiTube's
// database, so newly published videos appear and removed ones disappear without rebuilding the site).
// One read of library/current per visit: kept for the rest of the tab's visit so moving between video pages doesn't
// read it again. If Firestore can't be reached, the copy saved at the last build (public/data) stands in.
import { toVideos, type RawLibrary, type Video } from "./model";

const LIBRARY_URL =
  "https://firestore.googleapis.com/v1/projects/cominitube/databases/(default)/documents/library/current?key=AIzaSyAV3K5XTo85jUymamoDFLVUVHTqCDzBUYo";
const FALLBACK_URL = "/data/videos-library.json";
const KEY = "cl-videos-v1";

type FsValue = Record<string, unknown>;
function plain(value: FsValue): unknown {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("nullValue" in value) return null;
  if ("arrayValue" in value) return (((value.arrayValue as { values?: FsValue[] }).values) ?? []).map(plain);
  if ("mapValue" in value) {
    const fields = (value.mapValue as { fields?: Record<string, FsValue> }).fields ?? {};
    return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, plain(v)]));
  }
  return null;
}

export type LiveLibrary = { videos: Video[]; live: boolean };

async function fetchLibrary(): Promise<LiveLibrary> {
  try {
    const res = await fetch(LIBRARY_URL, { referrerPolicy: "strict-origin-when-cross-origin" });
    if (!res.ok) throw new Error(String(res.status));
    const doc = (await res.json()) as { fields: Record<string, FsValue> };
    const lib = plain({ mapValue: { fields: doc.fields } }) as RawLibrary;
    if (!lib.videos?.length) throw new Error("empty");
    return { videos: toVideos(lib), live: true };
  } catch {
    const res = await fetch(FALLBACK_URL);
    if (!res.ok) throw new Error(String(res.status));
    return { videos: toVideos((await res.json()) as RawLibrary), live: false };
  }
}

let pending: Promise<LiveLibrary> | null = null;

/** the library, read once per tab visit */
export function loadLiveLibrary(): Promise<LiveLibrary> {
  if (pending) return pending;
  pending = (async () => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) return JSON.parse(saved) as LiveLibrary;
    } catch {
      /* storage blocked: read it again */
    }
    const lib = await fetchLibrary();
    try {
      sessionStorage.setItem(KEY, JSON.stringify(lib));
    } catch {
      /* too big or blocked: fine, it's only a shortcut */
    }
    return lib;
  })();
  pending.catch(() => (pending = null));
  return pending;
}
