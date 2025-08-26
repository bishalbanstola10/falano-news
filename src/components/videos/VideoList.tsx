"use client";

import { useVideosPage } from "@/hooks/useVideo";
import Image from "next/image";
import VideoCard from "./VideoCard";
import { Video } from "@/types/video";

export default function VideoList({ pageSize = 8 }: { pageSize?: number }) {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useVideosPage(pageSize);

  if (isLoading) return <p>Loading videos…</p>;
  if (isError) return <p>Failed to load videos.</p>;

  const items: Video[] = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="space-y-6">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((v) => (
          <li key={v.id}>
            <VideoCard item={v} />
          </li>
        ))}
      </ul>

      {hasNextPage && (
        <div className="flex justify-center">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded bg-black px-4 py-2 text-white disabled:opacity-60 dark:bg-white dark:text-black"
          >
            {isFetchingNextPage ? "Loading…" : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}
