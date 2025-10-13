"use client";

import Image from "next/image";
import { useNewsPage } from "@/hooks/useNews";
import NewsCard from "./NewsCard";
import { News } from "@/types/news";

export default function NewsList({ pageSize = 6 }: { pageSize?: number }) {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useNewsPage(pageSize);

  if (isLoading) return <p>कृपया पर्खनुहोस्…</p>;
  if (isError) return <p>Failed to load news.</p>;

  const items: News[] = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div className="space-y-6">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((n) => (
          <li key={n.id}>
            <NewsCard item={n} />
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
