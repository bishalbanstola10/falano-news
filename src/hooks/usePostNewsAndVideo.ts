"use client";

import {
  PostBothPayload,
  PostBothResult,
  postNewsAndVideo,
} from "@/lib/firestore";
import { useMutation } from "@tanstack/react-query";

export function usePostNewsAndVideo() {
  return useMutation<PostBothResult, Error, PostBothPayload>({
    mutationFn: (payload) => postNewsAndVideo(payload),
  });
}
