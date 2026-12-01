// The build's copy of CominiTube's library (content/videos/library.json, saved by scripts/fetch-videos.mjs before
// every build). Build time only: the pages made from it are plain files under output: "export".
import fs from "node:fs";
import path from "node:path";
import { toVideos, type RawLibrary, type Video } from "./model";

const FILE = path.join(process.cwd(), "content", "videos", "library.json");

let cache: { videos: Video[]; updateTime: string | null } | null = null;

function load() {
  if (cache) return cache;
  let raw: RawLibrary = { videos: [] };
  try {
    raw = JSON.parse(fs.readFileSync(FILE, "utf8")) as RawLibrary;
  } catch {
    /* no copy yet: no video pages */
  }
  cache = { videos: toVideos(raw), updateTime: raw.updateTime ?? null };
  return cache;
}

export const getAllVideos = (): Video[] => load().videos;
export const getVideo = (slug: string): Video | undefined => load().videos.find((v) => v.slug === slug);
export const libraryUpdated = (): string | null => load().updateTime;
