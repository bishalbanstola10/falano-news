"use client";

import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import { usePostNewsAndVideo } from "@/hooks/usePostNewsAndVideo";

type FormValues = {
  title: string;
  youtubeId: string;
  runtime: string;
  publishedAt?: string; // datetime-local string
  descriptionRaw: string; // textarea
};

export default function PostBothPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUserEmail(user?.email ?? null);
      setLoadingAuth(false);
    });
    return () => unsub();
  }, []);
  const handleLogin = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  // --- form ---
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: "",
      youtubeId: "",
      runtime: "",
      descriptionRaw: "",
    },
  });

  // --- hook (mutation) ---
  const postBoth = usePostNewsAndVideo();

  const onSubmit = async (data: FormValues) => {
    const description: string[] = data.descriptionRaw
      .split(/\r?\n\r?\n|[\r\n]+/g)
      .map((s) => s.trim())
      .filter(Boolean);

    const publishedAt =
      data.publishedAt && data.publishedAt.trim()
        ? new Date(data.publishedAt)
        : null;

    await postBoth.mutateAsync({
      title: data.title,
      youtubeId: data.youtubeId,
      runtime: data.runtime,
      description,
      publishedAt,
    });

    reset({
      title: "",
      youtubeId: "",
      runtime: "",
      descriptionRaw: "",
      publishedAt: "",
    });
  };

  if (loadingAuth) return <p className="p-6">Checking authentication…</p>;
  if (!userEmail)
    return (
      <div className="p-6">
        <p className="mb-4 text-red-600">
          You must log in to access this page.
        </p>
        <button
          onClick={handleLogin}
          className="rounded bg-black px-4 py-2 text-white"
        >
          Login with Google
        </button>
      </div>
    );
  if (userEmail !== "faceapil@gmail.com")
    return (
      <div className="p-6 text-red-600">
        Unauthorized: This page is restricted.
      </div>
    );

  return (
    <div className="mx-auto w-[80%] max-w-3xl px-4">
      <h1 className="mb-2 text-2xl font-bold">Post News + Video</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium">Title</label>
          <input
            type="text"
            {...register("title", { required: "Title is required" })}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.title && (
            <p className="text-sm text-red-600">{errors.title.message}</p>
          )}
        </div>

        {/* YouTube ID */}
        <div>
          <label className="block text-sm font-medium">YouTube ID</label>
          <input
            type="text"
            {...register("youtubeId", { required: "YouTube ID is required" })}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.youtubeId && (
            <p className="text-sm text-red-600">{errors.youtubeId.message}</p>
          )}
        </div>

        {/* Runtime */}
        <div>
          <label className="block text-sm font-medium">Runtime</label>
          <input
            type="text"
            {...register("runtime", { required: "Runtime is required" })}
            className="mt-1 w-full rounded border px-3 py-2"
            placeholder="e.g. 12:34"
          />
          {errors.runtime && (
            <p className="text-sm text-red-600">{errors.runtime.message}</p>
          )}
        </div>

        {/* Optional publish date */}
        <div>
          <label className="block text-sm font-medium">
            Publish Date/Time (optional)
          </label>
          <input
            type="datetime-local"
            {...register("publishedAt")}
            className="mt-1 w-full rounded border px-3 py-2"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium">News Description</label>
          <textarea
            rows={6}
            {...register("descriptionRaw", {
              required: "Description is required",
            })}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.descriptionRaw && (
            <p className="text-sm text-red-600">
              {errors.descriptionRaw.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={postBoth.isPending}
          className="rounded bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        >
          {postBoth.isPending ? "Posting…" : "Post to News + Videos"}
        </button>

        {postBoth.isSuccess && (
          <p className="text-sm text-green-600">
            Posted ✅ (news: {postBoth.data?.newsDocId}, video:{" "}
            {postBoth.data?.videoDocId})
          </p>
        )}
        {postBoth.isError && (
          <p className="text-sm text-red-600">
            Failed to post. {postBoth.error.message}
          </p>
        )}
      </form>
    </div>
  );
}
