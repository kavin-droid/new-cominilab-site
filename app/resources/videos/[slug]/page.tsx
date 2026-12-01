// /resources/videos/<slug> (owner, 2026-12-01: "hybrid"): a page for every video in CominiTube's library when the
// site was built, for search and link previews. Videos published later open on /resources/videos/watch/?v=<id>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CominiLabLayout from "../../../_lab/layout";
import { VideosVideo } from "../../../_lab/videos/pages";
import { withShare } from "@/lib/lab/meta";
import { getAllVideos, getVideo } from "@/lib/videos/data";
import { thumbOf, topicById, videoHref } from "@/lib/videos/model";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllVideos().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) return { title: "Not found" };
  const topic = topicById(v.topic)!;
  const lead = v.summary || `A ${topic.name.toLowerCase()} video from ${v.channel}.`;
  return withShare(
    { title: v.title, description: `${lead} For children ${v.agesLabel.replace(/^Ages /, "aged ").replace("–", " to ")}. Free to watch on CominiLab.` },
    videoHref(v),
    undefined,
    { type: "video.other", image: { url: thumbOf(v.id, "hq"), width: 480, height: 360, alt: v.title } },
  );
}

export default async function Route({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const v = getVideo(slug);
  if (!v) notFound();
  return <CominiLabLayout><VideosVideo v={v} /></CominiLabLayout>;
}
