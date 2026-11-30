import fs from "node:fs";
import path from "node:path";
import type { BlogPost } from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function readPost(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  return JSON.parse(raw) as BlogPost;
}

/** Every post, newest first (undated posts sort last). Read fresh each call - this only runs at
 *  build time under `output: "export"`, so there's no need to cache across requests. */
export function getAllBlogPosts(): BlogPost[] {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".json"));
  const posts = files.map(readPost);
  return posts.sort((a, b) => {
    if (!a.date && !b.date) return a.title.localeCompare(b.title);
    if (!a.date) return 1;
    if (!b.date) return -1;
    return b.date.localeCompare(a.date);
  });
}

export function getBlogPost(slug: string): BlogPost | null {
  const file = path.join(CONTENT_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  return readPost(`${slug}.json`);
}

export function getAllBlogSlugs(): string[] {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}
