// /resources/videos/topic/<topic> (owner, 2026-12-01): one topic's videos, a page each so they can be found by search.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CominiLabLayout from "../../../../_lab/layout";
import { VideosTopic } from "../../../../_lab/videos/pages";
import { withShare } from "@/lib/lab/meta";
import { getAllVideos } from "@/lib/videos/data";
import { AGE_GROUPS, TOPICS, topicBySlug, topicHref } from "@/lib/videos/model";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = topicBySlug(slug);
  if (!topic) return { title: "Not found" };
  const mine = getAllVideos().filter((v) => v.topic === topic.id);
  const ages = mine.flatMap((v) => v.ages);
  const span = ages.length ? `aged ${AGE_GROUPS[Math.min(...ages)].from} to ${AGE_GROUPS[Math.max(...ages)].to}` : "";
  return withShare(
    {
      title: `${topic.name} videos for children`,
      description: `${mine.length} free ${topic.name.toLowerCase()} videos for children ${span}, hand-picked by the educators at Comini and loved by the children in our classrooms.`,
    },
    topicHref(topic),
  );
}

export default async function Route({ params }: { params: Promise<{ topic: string }> }) {
  const { topic: slug } = await params;
  const topic = topicBySlug(slug);
  if (!topic) notFound();
  return <CominiLabLayout><VideosTopic topic={topic} /></CominiLabLayout>;
}
