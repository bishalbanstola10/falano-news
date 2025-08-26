"use client";

import StandardCard from "@/components/ui/StandardCard";
import type { News } from "@/types/news";

export default function NewsCard({ item }: { item: News }) {
  const thumb = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
  const date = new Date(item.publishedAt).toLocaleDateString();
  const desc = item.description?.[0] ?? "";

  return (
    <StandardCard
      href={`/news/${item.id}`}
      title={item.title}
      thumbnailUrl={thumb}
      dateLabel={date}
      description={desc}
    />
  );
}
