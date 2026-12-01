// /data/videos-built.json: which videos have their own page in this build, id -> page address part. The Videos pages
// read CominiTube's library live in the browser; a video published after this build has no page of its own yet, so
// its card opens the shared /resources/videos/watch/?v=<id> page instead (owner, 2026-12-01: "hybrid").
import { getAllVideos } from "@/lib/videos/data";

export const dynamic = "force-static";

export function GET() {
  const built = Object.fromEntries(getAllVideos().map((v) => [v.id, v.slug]));
  return Response.json(built);
}
