// /blog (owner, 2026-11-30: the blog is back, in the More menu). The page's code lives in app/_lab/blog.
import CominiLabLayout from "../_lab/layout";
import Page from "../_lab/blog/page";

import { metadata as pageMeta } from "../_lab/blog/page";
import { withShare } from "@/lib/lab/meta";

export const metadata = withShare(pageMeta, "/blog/");

export default function Route() {
  return <CominiLabLayout><Page /></CominiLabLayout>;
}
