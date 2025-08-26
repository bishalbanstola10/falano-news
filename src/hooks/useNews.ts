"use client";

import { useInfiniteQuery, useQuery, useMutation } from "@tanstack/react-query";
import { getNews, getNewsById, postNews } from "@/lib/firestore";
import type { News } from "@/types/news";

// List (paged with Firestore cursor)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useNewsPage(limit = 5) {
  return useInfiniteQuery({
    queryKey: ["news", limit],
    queryFn: ({ pageParam }) => getNews(limit, pageParam),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    initialPageParam: undefined as any,
  });
}

// Single by docId
export function useNewsById(docId: string) {
  return useQuery({
    queryKey: ["newsById", docId],
    queryFn: () => getNewsById(docId),
    enabled: !!docId,
  });
}

// Create (posts directly to Firestore via helper)
export function useCreateNews() {
  return useMutation({
    mutationFn: (data: {
      title: string;
      description: string[];
      youtubeId: string;
      publishedAt?: Date;
    }) => postNews(data),
  });
}
