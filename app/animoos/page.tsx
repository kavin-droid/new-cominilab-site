// /animoos (owner, 2026-12-17: in the Our Workshop menu). The page's code lives in app/_lab/animoos.
import CominiLabLayout from "../_lab/layout";
import Page, { metadata as pageMeta } from "../_lab/animoos/page";
import { withShare } from "@/lib/lab/meta";

export const metadata = withShare(pageMeta, "/animoos/", undefined, {
  image: { url: "/og/animoos.jpg", width: 1200, height: 630, alt: "Meet the Animoos, playful first steps towards reading: ants in the shape of an A, a butterfly in the shape of a B and a cat in the shape of a C" },
});

export default function Route() {
  return <CominiLabLayout><Page /></CominiLabLayout>;
}
