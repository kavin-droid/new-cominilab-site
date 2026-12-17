// /resources/videos (owner, 2026-12-01): CominiTube's videos, under Our Workshop in the menu, named CominiTube there and on the page (owner, 2026-12-17). Code in app/_lab/videos.
import CominiLabLayout from "../../_lab/layout";
import { VideosList } from "../../_lab/videos/pages";
import { withShare } from "@/lib/lab/meta";

export const metadata = withShare(
  {
    title: "CominiTube: free learning videos for children",
    description: "Short, free videos for children aged 2 to 12, on stories, numbers, shapes, science, nature and more. Hand-picked by the educators at Comini, and loved by the children in our classrooms.",
  },
  "/resources/videos/",
);

export default function Route() {
  return <CominiLabLayout><VideosList /></CominiLabLayout>;
}
