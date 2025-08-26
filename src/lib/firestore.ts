import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  query,
  orderBy,
  limit,
  startAfter,
  Timestamp,
  DocumentSnapshot,
  writeBatch,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";
import { News } from "@/types/news";
import { Video } from "@/types/video";
/* eslint-disable @typescript-eslint/no-explicit-any */
export type PostBothPayload = {
  title: string;
  youtubeId: string; // will be saved as `id` in both docs
  runtime: string; // videos.runtime
  description: string[]; // news.description[]
  publishedAt?: Date | null; // optional; server time if not provided
};

export type PostBothResult = {
  newsDocId: string;
  videoDocId: string;
};

/** ---- MAPPERS ---- */
function mapNewsDoc(snap: DocumentSnapshot): News {
  const d = snap.data() as any;
  return {
    id: snap.id,
    title: d.title,
    description: d.description ?? [],
    publishedAt: d.publishedAt?.toDate?.() ?? new Date(0),
    youtubeId: d.id,
  };
}

function mapVideoDoc(snap: DocumentSnapshot): Video {
  const d = snap.data() as any;
  return {
    id: snap.id,
    youtubeId: d.id,
    title: d.title,
    runtime: d.runtime,
    datepublished: d.datepublished?.toDate?.() ?? new Date(0),
  };
}

export async function postNewsAndVideo(
  payload: PostBothPayload
): Promise<PostBothResult> {
  const batch = writeBatch(db);

  const newsRef = doc(collection(db, "news"));
  const videoRef = doc(collection(db, "videos"));

  const ts =
    payload.publishedAt instanceof Date
      ? Timestamp.fromDate(payload.publishedAt)
      : serverTimestamp();

  // news schema: { title, description: string[], publishedAt: Timestamp, id: youtubeId }
  batch.set(newsRef, {
    title: payload.title,
    description: payload.description,
    publishedAt: ts,
    id: payload.youtubeId,
  });

  // videos schema: { title, runtime, datepublished: Timestamp, id: youtubeId }
  batch.set(videoRef, {
    title: payload.title,
    runtime: payload.runtime,
    datepublished: ts,
    id: payload.youtubeId,
  });

  await batch.commit();

  return { newsDocId: newsRef.id, videoDocId: videoRef.id };
}

/** ---- NEWS ---- */
export async function getNews(limitCount = 10, cursor?: any) {
  const ref = collection(db, "news");
  const base = query(ref, orderBy("publishedAt", "desc"), limit(limitCount));
  const q = cursor
    ? query(
        ref,
        orderBy("publishedAt", "desc"),
        startAfter(cursor),
        limit(limitCount)
      )
    : base;

  const snapshot = await getDocs(q);
  return {
    items: snapshot.docs.map(mapNewsDoc),
    nextCursor: snapshot.docs.at(-1) ?? null,
  };
}

export async function getNewsById(docId: string): Promise<News | null> {
  const snap = await getDoc(doc(db, "news", docId));
  return snap.exists() ? mapNewsDoc(snap) : null;
}

export async function postNews(data: {
  title: string;
  description: string[];
  youtubeId: string;
  publishedAt?: Date;
}) {
  return addDoc(collection(db, "news"), {
    title: data.title,
    description: data.description,
    id: data.youtubeId,
    publishedAt: data.publishedAt
      ? Timestamp.fromDate(data.publishedAt)
      : Timestamp.now(),
  });
}

/** ---- VIDEOS ---- */
export async function getVideos(limitCount = 10, cursor?: any) {
  const ref = collection(db, "videos");
  const base = query(ref, orderBy("datepublished", "desc"), limit(limitCount));
  const q = cursor
    ? query(
        ref,
        orderBy("datepublished", "desc"),
        startAfter(cursor),
        limit(limitCount)
      )
    : base;

  const snapshot = await getDocs(q);
  return {
    items: snapshot.docs.map(mapVideoDoc),
    nextCursor: snapshot.docs.at(-1) ?? null,
  };
}

export async function getVideoById(docId: string): Promise<Video | null> {
  const snap = await getDoc(doc(db, "videos", docId));
  return snap.exists() ? mapVideoDoc(snap) : null;
}

export async function postVideo(data: {
  title: string;
  runtime: string;
  youtubeId: string;
  datepublished?: Date;
}) {
  return addDoc(collection(db, "videos"), {
    title: data.title,
    runtime: data.runtime,
    id: data.youtubeId,
    datepublished: data.datepublished
      ? Timestamp.fromDate(data.datepublished)
      : Timestamp.now(),
  });
}
/* eslint-enable @typescript-eslint/no-explicit-any */
