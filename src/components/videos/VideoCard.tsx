"use client";

import StandardCard from "@/components/ui/StandardCard";
import type { Video } from "@/types/video";

export default function VideoCard({ item }: { item: Video }) {
  const thumb = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
  const date = new Date(item.datepublished).toLocaleDateString();

  return (
    <StandardCard
      href={`/videos/${item.id}`}
      title={item.title}
      thumbnailUrl={thumb}
      dateLabel={date}
      runtime={item.runtime}
    />
  );
}
