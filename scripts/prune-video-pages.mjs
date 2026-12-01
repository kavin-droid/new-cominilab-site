// After the build: drops the in-app navigation files Next writes beside every video page (owner, 2026-12-01).
//
// Each of the ~1,300 pages under out/resources/videos/<video>/ gets its index.html plus three copies of the same
// content for Next's client-side navigation (index.txt, __next._full.txt, __next.*/...). Video pages are only ever
// opened with plain links (never next/link), so those copies are never read, and they would more than double the
// site's size. The list, topic and watch pages keep theirs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "out", "resources", "videos");
const KEEP = new Set(["topic", "watch"]);

if (!fs.existsSync(dir)) process.exit(0);
let pages = 0, bytes = 0;
const sizeOf = (p) => {
  const s = fs.statSync(p);
  return s.isDirectory() ? fs.readdirSync(p).reduce((n, f) => n + sizeOf(path.join(p, f)), 0) : s.size;
};
for (const name of fs.readdirSync(dir)) {
  const page = path.join(dir, name);
  if (KEEP.has(name) || !fs.statSync(page).isDirectory() || !fs.existsSync(path.join(page, "index.html"))) continue;
  for (const f of fs.readdirSync(page)) {
    if (f === "index.html") continue;
    if (f === "index.txt" || f.startsWith("__next")) {
      const p = path.join(page, f);
      bytes += sizeOf(p);
      fs.rmSync(p, { recursive: true, force: true });
    }
  }
  pages++;
}
console.log(`[videos] trimmed ${pages} video pages, ${(bytes / 1048576).toFixed(1)} MB of navigation copies removed`);
