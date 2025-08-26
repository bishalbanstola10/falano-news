"use client";

import { useInfiniteQuery, useQuery, useMutation } from "@tanstack/react-query";
import { getVideos, getVideoById, postVideo } from "@/lib/firestore";

// List (paged)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useVideosPage(limit = 10) {
  return useInfiniteQuery({
    queryKey: ["videos", limit],
    queryFn: ({ pageParam }) => getVideos(limit, pageParam),
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
    initialPageParam: undefined as any,
  });
}

// Single by docId
export function useVideoById(docId: string) {
  return useQuery({
    queryKey: ["videoById", docId],
    queryFn: () => getVideoById(docId),
    enabled: !!docId,
  });
}

// Create
export function useCreateVideo() {
  return useMutation({
    mutationFn: (data: {
      title: string;
      runtime: string;
      youtubeId: string;
      datepublished?: Date;
    }) => postVideo(data),
  });
}
