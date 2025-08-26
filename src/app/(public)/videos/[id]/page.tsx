import Link from "next/link";
import Image from "next/image";
import { getVideoById, getVideos } from "@/lib/firestore";
import type { Video } from "@/types/video";

export const revalidate = false;

export default async function VideoPlayerPage({
  params,
}: {
  params: { id: string };
}) {
  const current = await getVideoById(params.id);
  if (!current) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold">Video not found</h1>
        <p className="mt-2">
          <Link href="/videos">समाचारमा फर्किनुहोस्</Link>
        </p>
      </div>
    );
  }

  const { items: others } = await getVideos(12);

  return (
    <div className="mx-auto max-w-6xl">
      {/* Main player */}
      <section className="mb-8">
        <h1 className="mb-2 text-2xl font-bold">{current.title}</h1>
        <p className="mb-4 text-sm text-muted-foreground">
          {new Date(current.datepublished).toLocaleDateString()} ·{" "}
          {current.runtime} मिनेट
        </p>
        <div className="overflow-hidden rounded">
          <div className="aspect-video">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${current.youtubeId}`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold">थप भिडियोहरू</h2>
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {others
            .filter((v: Video) => v.id !== current.id)
            .map((v: Video) => (
              <li key={v.id}>
                <Link href={`/videos/${v.id}`}>
                  <div className="overflow-hidden rounded-lg border hover:shadow">
                    <div className="relative aspect-video">
                      <Image
                        src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                        alt=""
                        fill
                        className="object-cover"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                    <div className="p-3">
                      <div className="line-clamp-2 text-lg font-">
                        {v.title}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {new Date(v.datepublished).toLocaleDateString()} ·{" "}
                        {v.runtime} मिनेट
                      </div>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
