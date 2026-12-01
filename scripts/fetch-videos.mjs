// Takes a copy of CominiTube's published video library for the site's Videos pages (owner, 2026-12-01).
//
// CominiTube (CominiLearning/cominiTube, its own Firebase project "cominitube") publishes its whole library as one
// Firestore document, library/current, which anyone may read. The site never writes to it. This script reads it and
// saves the videos part, so the build can make one page per video (for search and link previews) and the browser has
// a fallback copy if Firestore can't be reached. In the browser the pages read the live document again, so videos
// published after this copy still show up (lib/videos/live.ts).
//
// Runs before every build (package.json "prebuild"). Offline or on any error it keeps the copy it already has.
//
//   node scripts/fetch-videos.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// the public web settings CominiTube's own site ships (not secrets)
const PROJECT = "cominitube";
const API_KEY = "AIzaSyAV3K5XTo85jUymamoDFLVUVHTqCDzBUYo";
const LIBRARY_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/library/current?key=${API_KEY}`;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_CONTENT = path.join(root, "content", "videos", "library.json");
const OUT_PUBLIC = path.join(root, "public", "data", "videos-library.json");

/** a Firestore REST value as plain JSON */
function plain(value) {
  if ("stringValue" in value) return value.stringValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("nullValue" in value) return null;
  if ("arrayValue" in value) return (value.arrayValue.values ?? []).map(plain);
  if ("mapValue" in value) return Object.fromEntries(Object.entries(value.mapValue.fields ?? {}).map(([k, v]) => [k, plain(v)]));
  return null;
}

async function main() {
  let doc;
  try {
    const res = await fetch(LIBRARY_URL, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error(`Firestore answered ${res.status}`);
    doc = await res.json();
  } catch (err) {
    const have = fs.existsSync(OUT_CONTENT);
    console.warn(`[videos] couldn't read CominiTube's library (${err.message}); ${have ? "keeping the copy we have" : "no copy yet, the Videos pages will be empty"}`);
    if (!have) {
      fs.mkdirSync(path.dirname(OUT_CONTENT), { recursive: true });
      fs.writeFileSync(OUT_CONTENT, JSON.stringify({ updateTime: null, generatedAt: null, topics: [], videos: [] }));
    }
    return;
  }
  const lib = plain({ mapValue: { fields: doc.fields } });
  const videos = Array.isArray(lib.videos) ? lib.videos : [];
  if (!videos.length) {
    console.warn("[videos] the library came back with no videos; keeping the copy we have");
    return;
  }
  // only what the pages use: the videos and the topic list (rhymes, games, books and articles are not on the site)
  const out = { updateTime: doc.updateTime ?? null, generatedAt: lib.generatedAt ?? null, topics: lib.topics ?? [], videos };
  const json = JSON.stringify(out);
  for (const file of [OUT_CONTENT, OUT_PUBLIC]) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, json);
  }
  console.log(`[videos] ${videos.length} videos from CominiTube (published ${out.updateTime ?? "unknown"})`);
}

main();
