// /resources/videos/watch/?v=<id> (owner, 2026-12-01: "hybrid"): videos CominiTube published after this build.
// Not for search engines (each video gets a page of its own at the next build), so it is left out of the index.
import CominiLabLayout from "../../../_lab/layout";
import { WatchNew } from "@/components/lab/videos/WatchNew";
import { withShare } from "@/lib/lab/meta";
import "../../../_lab/blog/blog.css";
import "../../../_lab/videos/videos.css";

export const metadata = {
  ...withShare({ title: "Video", description: "A free video for children, hand-picked by the educators at Comini." }, "/resources/videos/watch/"),
  robots: { index: false, follow: true },
};

export default function Route() {
  return <CominiLabLayout><WatchNew /></CominiLabLayout>;
}
