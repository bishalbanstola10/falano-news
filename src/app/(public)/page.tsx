import Link from "next/link";
import Image from "next/image";
import { getNews, getVideos } from "@/lib/firestore";
import NewsCard from "@/components/news/NewsCard";
import type { News } from "@/types/news";
import type { Video } from "@/types/video";

// Home can change when you add new posts, so either:
// export const revalidate = 3600; // refresh hourly
export const revalidate = 3600;

export default async function HomePage() {
  // fetch a handful of items for each section
  const [{ items: newsItems }, { items: videoItems }] = await Promise.all([
    getNews(7), // latest + 6 trending
    getVideos(1), // latest video
  ]);

  const heroNews: News | undefined = newsItems?.[0];
  const trendingNews: News[] = (newsItems ?? []).slice(1, 7);
  const latestVideo: Video | undefined = videoItems?.[0];

  return (
    <div className="space-y-12">
      {/* Site hero text */}
      <section className="rounded-lg bg-gray-50 p-6 md:p-8">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          Falano News — Weekly stories & videos
        </h1>
        <p className="mt-3 max-w-3xl text-gray-600">
          Every Friday we publish one in-depth story and curate videos that
          matter. No fluff — just the essentials.
        </p>
      </section>

      {/* Hero News */}
      {heroNews && (
        <section className="grid items-start gap-6 md:grid-cols-[1.2fr,1fr]">
          <div>
            <div className="relative overflow-hidden rounded-lg">
              <div className="aspect-video">
                <Image
                  src={`https://i.ytimg.com/vi/${heroNews.youtubeId}/maxresdefault.jpg`}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              This Week’s Feature
            </h2>
            <Link
              href={`/news/${heroNews.id}`}
              className="block text-2xl font-bold leading-snug hover:underline"
            >
              {heroNews.title}
            </Link>
            <p className="text-sm text-gray-600">
              {new Date(heroNews.publishedAt).toLocaleDateString()}
            </p>
            <p className="text-gray-700">{heroNews.description?.[0] ?? ""}</p>
            <div>
              <Link
                href={`/news/${heroNews.id}`}
                className="inline-flex items-center rounded bg-black px-4 py-2 text-white hover:opacity-90 dark:bg-gray-900"
              >
                Read the story
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Trending News */}
      {trendingNews.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Trending</h3>
            <Link
              href="/news"
              className="text-sm text-blue-600 hover:underline"
            >
              View all news
            </Link>
          </div>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trendingNews.map((n) => (
              <li key={n.id}>
                <NewsCard item={n} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Latest Video */}
      {latestVideo && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold">Latest Video</h3>
            <Link
              href="/videos"
              className="text-sm text-blue-600 hover:underline"
            >
              Browse videos
            </Link>
          </div>

          <Link href={`/videos/${latestVideo.id}`} className="block group">
            <div className="relative overflow-hidden rounded-lg">
              <div className="aspect-video">
                <Image
                  src={`https://i.ytimg.com/vi/${latestVideo.youtubeId}/maxresdefault.jpg`}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              </div>
            </div>
            <div className="mt-3">
              <h4 className="text-lg font-semibold group-hover:underline">
                {latestVideo.title}
              </h4>
              <p className="text-sm text-gray-600">
                {new Date(latestVideo.datepublished).toLocaleDateString()} ·{" "}
                {latestVideo.runtime}
              </p>
            </div>
          </Link>
        </section>
      )}

      {/* About link */}
      <section className="rounded-lg border bg-white p-6">
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">About Falano News</h3>
            <p className="mt-1 max-w-2xl text-gray-600">
              Learn who we are, how we report, and what guides our weekly
              coverage.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center rounded border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            About us
          </Link>
        </div>
      </section>

      {/* Fallbacks */}
      {!heroNews && (
        <p className="text-sm text-gray-600">
          No articles yet — check back Friday for the latest story.
        </p>
      )}
    </div>
  );
}
