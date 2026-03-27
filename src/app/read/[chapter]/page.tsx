import { chapters } from "@/data/chapters";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ChapterContent from "@/components/ChapterContent";

type Props = {
  params: Promise<{ chapter: string }>;
};

export async function generateStaticParams() {
  return chapters.map((c) => ({ chapter: String(c.chapter) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter } = await params;
  const num = parseInt(chapter, 10);
  const ch = chapters.find((c) => c.chapter === num);
  if (!ch) return {};
  return {
    title: `${ch.title} - ${ch.title_en}`,
    description:
      ch.content_cn.slice(0, 120) + "... " + ch.translation_en.slice(0, 120),
  };
}

export default async function ChapterPage({ params }: Props) {
  const { chapter } = await params;
  const num = parseInt(chapter, 10);
  const ch = chapters.find((c) => c.chapter === num);
  if (!ch) notFound();

  const prev = num > 1 ? num - 1 : null;
  const next = num < 81 ? num + 1 : null;

  return <ChapterContent chapter={ch} prevChapter={prev} nextChapter={next} />;
}
