// /resources/videos (owner, 2026-12-01): CominiTube's videos, under Resources in the menu. Code in app/_lab/videos.
import CominiLabLayout from "../../_lab/layout";
import { VideosList } from "../../_lab/videos/pages";
import { withShare } from "@/lib/lab/meta";

export const metadata = withShare(
  {
    title: "Free learning videos for children",
    description: "Short, free videos for children aged 2 to 12, on stories, numbers, shapes, science, nature and more. Recommended by teachers and parents and checked before they're listed. No sign-up.",
  },
  "/resources/videos/",
);

export default function Route() {
  return <CominiLabLayout><VideosList /></CominiLabLayout>;
}
